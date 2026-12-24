// node mo/guide/tools/apply-edit.mjs [request.json|-]
import { isUtf8 } from 'node:buffer';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { md } from '../js/md.js';

const guide = fileURLToPath(new URL('../', import.meta.url));
const index = '(?:0|[1-9][0-9]*)';
const srcPattern = new RegExp(
  `^([a-z0-9-]+)/([a-z0-9-]+)#(${index}(?:\\.blocks\\.${index})*)/([a-zA-Z]+(?:\\.(?:[a-zA-Z]+|${index}))*)$`,
);

// The prose fields displayed by render.js, grouped by block type.
const item = `items\\.${index}`;
const prose = new Map(Object.entries({
  key: item, p: 'text', h: 'text', list: item,
  steps: `${item}(?:\\.(?:title|text))?`,
  table: `caption|head\\.${index}|rows\\.${index}\\.${index}`,
  callout: `title|text|${item}`,
  dl: `${item}\\.(?:term|def)`,
  script: `title|lines\\.${index}`,
  compare: `cols\\.${index}\\.(?:title|${item})`,
  check: `title|${item}`,
  quiz: `${item}\\.(?:q|explain|options\\.${index})`,
  drugs: 'title', figure: 'caption', details: 'title',
  links: `title|${item}\\.(?:text|note)`,
}).map(([type, fields]) => [type, new RegExp(`^(?:${fields})$`)]));

function fail(code, message) {
  throw Object.assign(new Error(message), { code });
}

// Parse only the data syntax used by the guide's modules. Retain source spans,
// and reject executable syntax before importing either snapshot.
function literalTree(source) {
  const token = /\s+|\/\/[^\r\n\u2028\u2029]*|\/\*[\s\S]*?\*\/|(?<string>"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*'|`(?:\\[\s\S]|\$(?!\{)|[^`\\$])*`)|(?<word>[a-zA-Z_$][\w$]*)|(?<number>-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|[{}\[\]:,;]/y;
  let offset = 0;

  function read() {
    while (offset < source.length) {
      token.lastIndex = offset;
      const match = token.exec(source);
      if (!match) fail('rejected', 'Content module must use plain object, array and scalar literals.');
      offset = token.lastIndex;
      if (!/^(?:\s|\/)/.test(match[0])) {
        return { text: match[0], start: match.index, end: offset, ...match.groups };
      }
    }
    return { text: '' };
  }

  let next = read();
  function take(text) {
    const current = next;
    if (!current.text || (text !== undefined && current.text !== text)) {
      fail('rejected', 'Unexpected token in content module.');
    }
    next = read();
    return current;
  }

  function members(end, readMember) {
    while (next.text !== end) {
      readMember();
      if (next.text !== ',') break;
      take(',');
    }
    take(end);
  }

  function value() {
    const node = take();
    if (node.text === '{') {
      node.children = new Map();
      members('}', () => {
        const keyToken = take();
        // Guide keys are identifiers, optionally quoted. No computed or escaped keys.
        const key = keyToken.word ?? /^(['"])([\w$]+)\1$/.exec(keyToken.text)?.[2];
        if (!key || key === '__proto__' || node.children.has(key)) {
          fail('rejected', 'Content module has an unsupported or duplicate property key.');
        }
        take(':');
        node.children.set(key, value());
      });
    } else if (node.text === '[') {
      node.children = new Map();
      members(']', () => node.children.set(String(node.children.size), value()));
    } else if (!node.string && !node.number && !['true', 'false', 'null'].includes(node.text)) {
      fail('rejected', 'Content module must use plain object, array and scalar literals.');
    }
    return node;
  }

  take('export');
  take('default');
  const root = value();
  if (next.text === ';') take(';');
  if (root.text !== '{' || next.text) fail('rejected', 'Expected one default-exported object literal.');
  return root;
}

const normalise = text => text.replace(/\r\n/g, '\n');
const snapshot = async source =>
  (await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'))).default;

function property(object, key) {
  const numeric = /^[0-9]/.test(key);
  return object && typeof object === 'object' && Array.isArray(object) === numeric && Object.hasOwn(object, key)
    ? object[key]
    : undefined;
}

function rawUrls(text) {
  return text.match(/https?:\/\/[^)\s`]*/gi) ?? [];
}

function renderedUrls(text) {
  return Array.from(md(text).matchAll(/<a href="(https?:\/\/[^"]*)"/gi), match => match[1]);
}

function quote(text, delimiter) {
  let escaped = JSON.stringify(text).slice(1, -1);
  if (delimiter !== '"') escaped = escaped.replaceAll('\\"', '"').replaceAll(delimiter, '\\' + delimiter);
  if (delimiter === '`') escaped = escaped.replaceAll('${', '\\${');
  return delimiter + escaped + delimiter;
}

async function saveEdit(file, original, updated) {
  // The service worker stamp is shared across modules. Serialize writes and use
  // the same filesystem for atomic replacement and rollback.
  const lock = path.join(guide, 'tools', '.apply-edit-lock');
  try {
    fs.mkdirSync(lock);
  } catch (error) {
    if (error.code === 'EEXIST') fail('busy', 'Another apply-edit write is in progress.');
    throw error;
  }
  const sw = path.join(guide, 'sw.js');
  let child;
  let interrupted = false;
  function onSignal(signal) {
    // Keep the lock until the check exits and rollback is complete.
    interrupted = true;
    process.exitCode = signal === 'SIGINT' ? 130 : 143;
    child?.kill();
  }
  process.on('SIGINT', onSignal);
  process.on('SIGTERM', onSignal);

  async function runCheck(script) {
    child = spawn(process.execPath, [path.join(guide, script)], { stdio: 'ignore' });
    const [status] = await once(child, 'exit').catch(() => [null]);
    child = undefined;
    if (interrupted) fail('interrupted', 'The edit was interrupted and rolled back.');
    if (status !== 0) fail('check_failed', `${script} failed. The edit was rolled back.`);
  }

  const replace = (target, contents) => {
    const staged = path.join(lock, 'staged');
    fs.writeFileSync(staged, contents, { mode: fs.statSync(target).mode });
    fs.renameSync(staged, target);
  };

  try {
    if (fs.readFileSync(file, 'utf8') !== original) fail('stale', 'Content module changed before writing.');
    const originalStamp = fs.readFileSync(sw);
    if (updated !== original) replace(file, updated);
    try {
      await runCheck('tools/stamp.mjs');
      await runCheck('test/content.test.mjs');
    } catch (error) {
      if (updated !== original) replace(file, original);
      if (!fs.readFileSync(sw).equals(originalStamp)) replace(sw, originalStamp);
      throw error;
    }
  } finally {
    process.off('SIGINT', onSignal);
    process.off('SIGTERM', onSignal);
    fs.rmSync(lock, { recursive: true, force: true });
  }
}

async function applyEdit(input) {
  const { src, oldText, newText, dryRun = false } = input ?? {};
  const match = typeof src === 'string' && srcPattern.exec(src);
  if (!match || match[0] !== src || typeof oldText !== 'string' || typeof newText !== 'string' ||
      typeof dryRun !== 'boolean') {
    fail('invalid_input', 'Expected {src: "module/topic#0/field", oldText, newText, dryRun?}.');
  }

  const [, moduleId, topicId, blockPath, field] = match;
  const file = path.join(guide, 'js', 'content', moduleId + '.js');
  if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) fail('rejected', 'Content module not found.');
  const bytes = fs.readFileSync(file);
  if (!isUtf8(bytes)) fail('rejected', 'Content module must be UTF-8.');
  const original = bytes.toString('utf8');
  const root = literalTree(original);
  const before = await snapshot(original);
  const topics = before.topics;
  const topicIndex = Array.isArray(topics) ? topics.findIndex(topic => topic?.id === topicId) : -1;
  if (before.id !== moduleId || topicIndex < 0 || topics.findLastIndex(topic => topic?.id === topicId) !== topicIndex) {
    fail('rejected', 'No unique matching module and topic.');
  }

  const blockKeys = ['topics', String(topicIndex), 'blocks', ...blockPath.split('.')];
  let block = before;
  for (const [i, key] of blockKeys.entries()) {
    if (i > 2 && key === 'blocks' && block?.t !== 'details') fail('rejected', 'Nested blocks must be inside details.');
    block = property(block, key);
  }
  if (!prose.get(block?.t)?.test(field)) fail('rejected', 'Target is outside the editable prose fields.');

  const keys = [...blockKeys, ...field.split('.')];
  const parentKeys = keys.slice(0, -1);
  const fieldKey = keys.at(-1);
  const current = property(parentKeys.reduce(property, before), fieldKey);
  const literal = keys.reduce((node, key) => node?.children?.get(key), root);
  if (typeof current !== 'string' || !literal?.string) fail('rejected', 'Target must be a string literal.');
  if (normalise(current) !== normalise(oldText)) fail('stale', 'Target no longer matches oldText.');

  // Allow line breaks for multiline prose. Reject all other control characters.
  const replacement = newText;
  if (/<\/?[a-zA-Z!]/.test(replacement) || /\p{Cc}/u.test(normalise(replacement).replaceAll('\n', ''))) {
    fail('rejected', 'newText contains an HTML tag or control character.');
  }

  // Check URLs in the source and destinations produced by the guide's renderer.
  const oldRawUrls = new Set(rawUrls(current));
  const oldRenderedUrls = new Set(renderedUrls(current));
  if (rawUrls(replacement).some(url => !oldRawUrls.has(url)) ||
      renderedUrls(replacement).some(url => !oldRenderedUrls.has(url))) {
    fail('rejected', 'newText contains a new HTTP or HTTPS URL.');
  }

  const changed = current !== replacement;
  const updated = changed
    ? original.slice(0, literal.start) + quote(replacement, literal.string[0]) + original.slice(literal.end)
    : original;
  const expected = structuredClone(before);
  parentKeys.reduce(property, expected)[fieldKey] = replacement;
  if (!isDeepStrictEqual(await snapshot(updated), expected)) fail('verification_failed', 'Unexpected module changes.');

  if (!dryRun) await saveEdit(file, original, updated);
  return { ok: true, src, dryRun, changed, checks: dryRun ? [] : ['stamp', 'content'] };
}

try {
  if (process.argv.length > 3) fail('invalid_input', 'Supply one JSON file or use stdin.');
  const filename = process.argv[2];
  const json = fs.readFileSync(filename && filename !== '-' ? filename : 0, 'utf8');
  let input;
  try {
    input = JSON.parse(json);
  } catch {
    fail('invalid_input', 'Input must be valid JSON.');
  }
  console.log(JSON.stringify(await applyEdit(input)));
} catch (error) {
  const known = ['invalid_input', 'rejected', 'stale', 'verification_failed', 'busy', 'check_failed', 'interrupted'].includes(error.code);
  console.error(JSON.stringify({
    ok: false,
    error: known ? { code: error.code, message: error.message } : { code: 'failed', message: 'Could not read, verify or save the edit.' },
  }));
  process.exitCode ||= 1;
}
