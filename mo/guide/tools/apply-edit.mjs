// node mo/guide/tools/apply-edit.mjs [request.json|-]
import { isUtf8 } from 'node:buffer';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { HTML_TAG } from '../js/content-rules.js';
import { md } from '../js/md.js';
import { blocksToMarkdown, markdownToBlocks, proseStrings } from '../js/topic-md.js';

const guide = fileURLToPath(new URL('../', import.meta.url));
const index = '(?:0|[1-9][0-9]*)';
const srcPattern = new RegExp(
  `^([a-z0-9-]+)/([a-z0-9-]+)#(${index}(?:\\.blocks\\.${index})*)/([a-zA-Z]+(?:\\.(?:[a-zA-Z]+|${index}))*)$`,
);

const topicPattern = /^([a-z0-9-]+)\/([a-z0-9-]+)$/;
const maxTopicText = 64000;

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
    return take(end).end;
  }

  function value() {
    const node = take();
    if (node.text === '{') {
      node.children = new Map();
      node.close = members('}', () => {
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
      node.close = members(']', () => node.children.set(String(node.children.size), value()));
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

// Why a check failed, in at most 300 characters: its first FAIL lines, or else the line that names the error.
function failureReason(output) {
  const lines = output.replaceAll(guide, '').replace(/\x1b\[[\d;]*m/g, '').split('\n')
    .map(line => line.replace(/[\s\p{Cc}]+/gu, ' ').trim()).filter(Boolean);
  const failed = lines.filter(line => line.startsWith('FAIL ')).map(line => line.slice(5));
  const reason = failed.length ? failed.join('; ') : lines.find(line => /^\w*Error\b/.test(line)) ?? lines[0] ?? '';
  const chars = Array.from(reason);
  return chars.length > 300 ? chars.slice(0, 299).join('') + '…' : reason;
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
    child = spawn(process.execPath, [path.join(guide, script)], { stdio: ['ignore', 'pipe', 'pipe'] });
    const output = { stdout: '', stderr: '' };
    for (const name of ['stdout', 'stderr']) child[name].setEncoding('utf8').on('data', data => { output[name] += data; });
    const [status] = await once(child, 'close').catch(() => [null]);
    child = undefined;
    if (interrupted) fail('interrupted', 'The edit was interrupted and rolled back.');
    if (status !== 0) {
      const reason = failureReason(output.stderr + '\n' + output.stdout);
      fail('check_failed', `${script} failed. The edit was rolled back.${reason && ' ' + reason}`);
    }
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

// Read one module and find the topic. literalTree rejects executable syntax before the import.
async function loadTopic(moduleId, topicId) {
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
  return { file, original, root, before, topicIndex };
}

function hasMarkupOrControls(text) {
  // Line breaks are allowed. All other control characters are not.
  return HTML_TAG.test(text) || /\p{Cc}/u.test(normalise(text).replaceAll('\n', ''));
}

// Write a blocks array in the module's own style. A block that did not change keeps its source text.
function formatBlocks(blocks, literal, originalBlocks, source) {
  const eol = source.includes('\r\n') ? '\r\n' : '\n';
  const column = start => {
    const line = source.slice(source.lastIndexOf('\n', start - 1) + 1, start);
    return /^ *$/.test(line) ? line.length : -1;
  };
  const kept = [];
  (function collect(list, node) {
    list.forEach((value, i) => {
      const child = node.children.get(String(i));
      kept.push({ value, column: column(child.start), text: source.slice(child.start, child.close) });
      if (value?.t === 'details' && Array.isArray(value.blocks)) collect(value.blocks, child.children.get('blocks'));
    });
  })(originalBlocks, literal);

  const json = /^\s*"t":/m.test(source.slice(literal.start, literal.close));
  const string = text => json || (text.includes("'") && !text.includes('"')) ? JSON.stringify(text) : quote(text, "'");
  const wrap = (open, lines, close, indent) => open + eol +
    lines.map((line, i) => ' '.repeat(indent + 2) + line + (json && i === lines.length - 1 ? '' : ',') + eol).join('') +
    ' '.repeat(indent) + close;

  function format(value, indent, used = 0) {
    if (typeof value === 'string') return string(value);
    if (!value || typeof value !== 'object') return JSON.stringify(value);
    if (Array.isArray(value)) {
      if (!value.length) return '[]';
      const flat = !json && value.every(x => !x || typeof x !== 'object') && `[${value.map(x => format(x)).join(', ')}]`;
      if (flat && indent + used + flat.length < 120) return flat;
      return wrap('[', value.map(x => format(x, indent + 2)), ']', indent);
    }
    return wrap('{', Object.entries(value).map(([key, x]) => {
      const name = json || !/^[a-zA-Z_$][\w$]*$/.test(key) ? JSON.stringify(key) : key;
      return `${name}: ${key === 'blocks' && value.t === 'details' ? array(x, indent + 2) : format(x, indent + 2, name.length + 2)}`;
    }), '}', indent);
  }
  function array(list, indent) {
    return wrap('[', list.map(b =>
      kept.find(k => k.column === indent + 2 && isDeepStrictEqual(k.value, b))?.text ?? format(b, indent + 2)), ']', indent);
  }

  const line = source.slice(source.lastIndexOf('\n', literal.start - 1) + 1, literal.start);
  return array(blocks, /^ */.exec(line)[0].length);
}

async function applyTopicEdit({ src, oldText, newText, dryRun = false }) {
  const match = typeof src === 'string' && topicPattern.exec(src);
  if (!match || match[0] !== src || typeof oldText !== 'string' || typeof newText !== 'string' ||
      typeof dryRun !== 'boolean') {
    fail('invalid_input', 'Expected {mode: "topic", src: "module/topic", oldText, newText, dryRun?}.');
  }

  const { file, original, root, before, topicIndex } = await loadTopic(match[1], match[2]);
  const blocks = before.topics[topicIndex].blocks;
  const literal = ['topics', String(topicIndex), 'blocks'].reduce((node, key) => node?.children?.get(key), root);
  if (!Array.isArray(blocks) || literal?.text !== '[') fail('rejected', 'Topic blocks must be an array literal.');

  const current = blocksToMarkdown(blocks);
  const comparable = text => normalise(text).split('\n').map(line => line.trimEnd()).join('\n').trimEnd();
  if (comparable(current) !== comparable(oldText)) fail('stale', 'Topic no longer matches oldText.');

  if (newText.length > maxTopicText) fail('rejected', `newText is longer than ${maxTopicText} characters.`);
  if (hasMarkupOrControls(newText)) fail('rejected', 'newText contains an HTML tag or control character.');
  const newBlocks = markdownToBlocks(newText, blocks);

  // Backslash escapes can hide a tag or address in the Markdown, so check the resulting strings as well.
  const oldStrings = [current, ...proseStrings(blocks)];
  const newStrings = proseStrings(newBlocks);
  if (newStrings.some(text => hasMarkupOrControls(text) && !oldStrings.includes(text))) {
    fail('rejected', 'newText contains an HTML tag or control character.');
  }
  for (const urls of [rawUrls, renderedUrls]) {
    const known = new Set(oldStrings.flatMap(urls));
    if ([newText, ...newStrings].flatMap(urls).some(url => !known.has(url))) {
      fail('rejected', 'newText contains a new HTTP or HTTPS URL.');
    }
  }

  const changed = !isDeepStrictEqual(newBlocks, blocks);
  const updated = changed
    ? original.slice(0, literal.start) + formatBlocks(newBlocks, literal, blocks, original) + original.slice(literal.close)
    : original;
  literalTree(updated);
  const expected = structuredClone(before);
  expected.topics[topicIndex].blocks = newBlocks;
  if (!isDeepStrictEqual(await snapshot(updated), expected)) fail('verification_failed', 'Unexpected module changes.');

  if (!dryRun) await saveEdit(file, original, updated);
  return { ok: true, mode: 'topic', src, dryRun, changed, checks: dryRun ? [] : ['stamp', 'content'] };
}

async function applyEdit(input) {
  const { mode = 'field' } = input ?? {};
  if (mode === 'topic') return applyTopicEdit(input);
  if (mode !== 'field') fail('invalid_input', 'mode must be "field" or "topic".');
  const { src, oldText, newText, dryRun = false } = input ?? {};
  const match = typeof src === 'string' && srcPattern.exec(src);
  if (!match || match[0] !== src || typeof oldText !== 'string' || typeof newText !== 'string' ||
      typeof dryRun !== 'boolean') {
    fail('invalid_input', 'Expected {src: "module/topic#0/field", oldText, newText, dryRun?}.');
  }

  const [, moduleId, topicId, blockPath, field] = match;
  const { file, original, root, before, topicIndex } = await loadTopic(moduleId, topicId);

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

  const replacement = newText;
  if (hasMarkupOrControls(replacement)) {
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
