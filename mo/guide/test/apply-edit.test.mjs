import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { after, beforeEach, test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MODULES } from '../js/content/index.js';
import { markQuiz, readEditText, renderBlocks } from '../js/render.js';

const repo = fileURLToPath(new URL('../../..', import.meta.url));
const scratch = process.env.STEPRUN_SCRATCH || repo;
const fixture = fs.mkdtempSync(path.join(scratch, '.apply-edit-test-'));
after(() => fs.rmSync(fixture, { recursive: true }));
for (const entry of ['mo', 'assets', 'tools', 'package.json']) {
  fs.cpSync(path.join(repo, entry), path.join(fixture, entry), { recursive: true });
}

// The guide's content validation follows a relative link to the Baby MO landing page.
fs.mkdirSync(path.join(fixture, 'babymo'));
fs.copyFileSync(path.join(repo, 'babymo', 'index.html'), path.join(fixture, 'babymo', 'index.html'));

const guide = path.join(fixture, 'mo', 'guide');
const cli = path.join(guide, 'tools', 'apply-edit.mjs');
const sw = path.join(guide, 'sw.js');
const moduleFile = path.join(guide, 'js', 'content', 'sample.js');
const moduleIndex = path.join(guide, 'js', 'content', 'index.js');
const requestFile = path.join(fixture, 'request.json');
const src = 'sample/example#';
const original = String.raw`// Fixture only. This comment repeats 'Original paragraph.' and "Yes".
export default {
  id: 'sample',
  title: 'Sample module',
  group: 'workflow',
  summary: 'Synthetic content for checking the editor.',
  topics: [{
    id: 'example', title: 'Sample topic', level: 'core', summary: 'Synthetic topic.',
    blocks: [
      { t: 'key', items: ['A sample key point.'] },
      { t: 'p', text: 'Original paragraph.' },
      { t: 'table', caption: 'Sample table', head: ['Key', 'Result'], rows: [["A", "Yes"], ["B", "Yes"], ["C", "Yes"]], rowHead: true },
      { t: 'details', title: 'More', blocks: [
        { t: 'p', text: 'Another paragraph.' },
        { t: 'p', text: "A \"quote\", a \\ and a line break.\r\nNext line." },
      ] },
      { t: 'quiz', id: 'sample-quiz', items: [
        { q: 'Which option?', options: ['First', 'Second'], answer: 0, explain: 'The first option.' },
      ] },
      { t: 'links', title: 'Sample links', items: [{ text: 'Related page', note: 'Sample note', href: '#/learn/sample/example' }] },
      { t: 'p', text: '[Example](https://example.test/guide?x=1&y=2)' },
      { t: 'p', text: 23, dose: { text: 'Sample dose.' } },
      { t: 'p', text: TEMPLATE },
      { t: 'p', text: '[Example](https://a.test)' },
      { t: 'h', text: 'Sample heading' },
      { t: 'list', items: ['A sample item.'] },
      { t: 'steps', items: ['A simple step.', { title: 'Step title', text: 'Step detail.' }] },
      { t: 'callout', kind: 'note', title: 'Sample callout', text: 'Callout text.', items: ['Callout item.'] },
      { t: 'dl', items: [{ term: 'Sample term', def: 'Sample definition.' }] },
      { t: 'script', title: 'Sample script', lines: ['A sample line.'] },
      { t: 'compare', cols: [{ title: 'First', items: ['First item.'] }, { title: 'Second', items: ['Second item.'] }] },
      { t: 'check', id: 'sample-check', title: 'Sample checklist', items: ['Sample check.'] },
      { t: 'drugs', ids: ['propofol'], title: 'Sample dose table' },
      { t: 'figure', id: 'airway-tests', caption: 'Sample caption' },
    ],
  }],
};
`.replace('TEMPLATE', '`Template line.\nSecond line.`').replaceAll('\n', '\r\n');

const indexText = fs.readFileSync(moduleIndex, 'utf8');
fs.writeFileSync(moduleIndex, "import sample from './sample.js';\n" +
  indexText.replace('export const MODULES = [', 'export const MODULES = [sample, '));
fs.writeFileSync(moduleFile, original);
function check(script, args = []) {
  return execFileSync(process.execPath, [path.join(guide, script), ...args], { encoding: 'utf8' });
}
check('tools/stamp.mjs');
check('test/content.test.mjs');
const originalStamp = fs.readFileSync(sw, 'utf8');
beforeEach(() => {
  fs.writeFileSync(moduleFile, original);
  fs.writeFileSync(sw, originalStamp);
});

function run(input, fromFile = false) {
  const json = JSON.stringify(input);
  if (fromFile) fs.writeFileSync(requestFile, json);
  const result = spawnSync(process.execPath, [cli, ...(fromFile ? [requestFile] : [])], {
    cwd: fixture,
    input: fromFile ? undefined : json,
    encoding: 'utf8',
  });
  assert.ifError(result.error);
  return { status: result.status, body: JSON.parse(result.status === 0 ? result.stdout : result.stderr) };
}

let imports = 0;
async function loadModule() {
  return (await import(pathToFileURL(moduleFile).href + '?check=' + ++imports)).default;
}

function assertUnchanged() {
  assert.equal(fs.readFileSync(moduleFile, 'utf8'), original);
  assert.equal(fs.readFileSync(sw, 'utf8'), originalStamp);
}

function assertError(input, code) {
  const result = run(input);
  assert.equal(result.status, 1);
  assert.equal(result.body.ok, false);
  assert.equal(result.body.error.code, code);
  assertUnchanged();
}

test('updates exactly one field from a request file and stamps valid content', async () => {
  const expected = await loadModule();
  expected.topics[0].blocks[1].text = 'Updated paragraph.';
  const result = run({ src: src + '1/text', oldText: 'Original paragraph.', newText: 'Updated paragraph.' }, true);
  assert.equal(result.status, 0, JSON.stringify(result.body));
  assert.deepEqual(result.body.checks, ['stamp', 'content']);
  assert.deepEqual(await loadModule(), expected);
  assert.equal(fs.readFileSync(moduleFile, 'utf8'), original.replace("text: 'Original paragraph.'", "text: 'Updated paragraph.'"));
  assert.notEqual(fs.readFileSync(sw, 'utf8'), originalStamp);
  assert.match(check('test/content.test.mjs'), /^ok +content/);
  assert.match(check('test/version.test.mjs'), /VERSION ok/);
});

test('targets a repeated table cell by row and column', async () => {
  const expected = await loadModule();
  expected.topics[0].blocks[2].rows[1][1] = 'No';
  const result = run({ src: src + '2/rows.1.1', oldText: 'Yes', newText: 'No' });
  assert.equal(result.status, 0, JSON.stringify(result.body));
  assert.deepEqual(await loadModule(), expected);
  assert.equal(fs.readFileSync(moduleFile, 'utf8'), original.replace('["B", "Yes"]', '["B", "No"]'));
});

test('handles nested blocks, quotes, backslashes and CRLF', async () => {
  const oldText = 'A "quote", a \\ and a line break.\nNext line.';
  const newText = 'A "new quote", an apostrophe\'s place and a \\.\r\nSecond line.';
  const result = run({ src: src + '3.blocks.1/text', oldText, newText });
  assert.equal(result.status, 0, JSON.stringify(result.body));
  assert.equal((await loadModule()).topics[0].blocks[3].blocks[1].text, newText);
  const oldLiteral = String.raw`"A \"quote\", a \\ and a line break.\r\nNext line."`;
  assert.equal(fs.readFileSync(moduleFile, 'utf8'), original.replace(oldLiteral, JSON.stringify(newText)));
});

test('keeps single quotes and safely encodes template text', async () => {
  const single = "It's a new paragraph.";
  const singleResult = run({ src: src + '1/text', oldText: 'Original paragraph.', newText: single });
  assert.equal(singleResult.status, 0, JSON.stringify(singleResult.body));
  assert.ok(fs.readFileSync(moduleFile, 'utf8').includes(String.raw`text: 'It\'s a new paragraph.'`));

  const newText = 'A literal ${value} and `code`.\nNext line.';
  const result = run({ src: src + '8/text', oldText: 'Template line.\nSecond line.', newText });
  assert.equal(result.status, 0, JSON.stringify(result.body));
  assert.equal((await loadModule()).topics[0].blocks[8].text, newText);
  assert.ok(fs.readFileSync(moduleFile, 'utf8').includes('text: `A literal \\${value}'));
});

test('dry run verifies a valid edit without writing or running checks', () => {
  const result = run({ src: src + '0/items.0', oldText: 'A sample key point.', newText: 'Revised key point.', dryRun: true });
  assert.deepEqual(result, { status: 0, body: { ok: true, src: src + '0/items.0', dryRun: true, changed: true, checks: [] } });
  assertUnchanged();
});

const addresses = html => [...html.matchAll(/data-src="([^"]+)" data-f="([^"]+)"/g)]
  .map(([, source, field]) => [source, field]);

test('rendered Learn prose addresses survive the apply-edit dry run', async () => {
  const sample = await loadModule();
  const topic = sample.topics[0];
  const html = renderBlocks(topic.blocks, { module: sample.id, topic: topic.id });
  const actual = addresses(html);
  const feedback = {};
  const form = {
    dataset: { q: '0' },
    querySelectorAll: selector => selector === 'input:checked' ? [{ value: '0' }] : [],
    querySelector: selector => selector === '.qtext' ? { dataset: { src: src + '4' } } : feedback,
  };
  markQuiz(form, topic.blocks[4].items[0]);
  actual.push(...addresses(feedback.innerHTML));

  const expectedFields = [
    ['items.0'], ['text'], ['caption', 'head.0', 'head.1', 'rows.0.0', 'rows.0.1', 'rows.1.0', 'rows.1.1', 'rows.2.0', 'rows.2.1'],
    ['title'], ['items.0.q', 'items.0.options.0', 'items.0.options.1', 'items.0.explain'],
    ['title', 'items.0.text', 'items.0.note'], ['text'], [], ['text'], ['text'], ['text'], ['items.0'],
    ['items.0', 'items.1.title', 'items.1.text'], ['title', 'text', 'items.0'], ['items.0.term', 'items.0.def'],
    ['title', 'lines.0'], ['cols.0.title', 'cols.0.items.0', 'cols.1.title', 'cols.1.items.0'],
    ['title', 'items.0'], ['title'], ['caption'],
  ];
  const expected = expectedFields.flatMap((fields, i) => fields.map(field => src + i + '/' + field));
  expected.push(src + '3.blocks.0/text', src + '3.blocks.1/text');
  assert.deepEqual(actual.map(([source, field]) => source + '/' + field).sort(), expected.sort());
  assert.equal(readEditText([sample], src + '6', 'text'), '[Example](https://example.test/guide?x=1&y=2)');
  assert.equal(readEditText([sample], src + '7', 'text'), undefined);

  for (const [source, field] of actual) {
    const oldText = readEditText([sample], source, field);
    const fullSrc = source + '/' + field;
    const result = run({ src: fullSrc, oldText, newText: 'Revised sample prose.', dryRun: true });
    assert.deepEqual(result, { status: 0, body: { ok: true, src: fullSrc, dryRun: true, changed: true, checks: [] } });
  }
  assertUnchanged();
});

test('addresses rendered across Learn point to strings in their own module and topic', () => {
  for (const module of MODULES) {
    for (const topic of module.topics) {
      const actual = addresses(renderBlocks(topic.blocks, { module: module.id, topic: topic.id }));
      assert.ok(actual.length > 0, topic.id);
      for (const [source, field] of actual) {
        const [key, block] = source.split('#');
        assert.equal(key, module.id + '/' + topic.id);
        const stored = [...block.split('.'), ...field.split('.')].reduce((value, part) => value[part], topic.blocks);
        assert.equal(typeof stored, 'string', source + '/' + field);
        assert.equal(readEditText(MODULES, source, field), stored);
      }
    }
  }
});

test('an exact no-op keeps the source and stamp byte-for-byte', () => {
  const result = run({ src: src + '1/text', oldText: 'Original paragraph.', newText: 'Original paragraph.' });
  assert.equal(result.status, 0, JSON.stringify(result.body));
  assert.equal(result.body.changed, false);
  assertUnchanged();
});

test('stale text, including whitespace differences, leaves files intact', () => {
  assertError({ src: src + '1/text', oldText: 'Original paragraph. ', newText: 'Updated paragraph.' }, 'stale');
});

test('allows clinical comparisons with angle brackets', async () => {
  let oldText = 'Original paragraph.';
  for (const newText of ['< 5 mL/kg', '> 30 min']) {
    const result = run({ src: src + '1/text', oldText, newText });
    assert.equal(result.status, 0, JSON.stringify(result.body));
    assert.equal((await loadModule()).topics[0].blocks[1].text, newText);
    oldText = newText;
  }
});

test('rejects HTML tags, control characters and new HTTP or HTTPS URLs', () => {
  const invalid = ['<script>', '<b>bold</b>', 'NUL\0',
    'Tab\t', 'Bare CR\r', 'DEL\x7f', 'C1\x85', '[Example](https://example.test/)',
    'HTTPS://example.test/', 'Plain https://example.test/', 'Plain http://example.test/'];
  for (const newText of invalid) {
    assertError({ src: src + '1/text', oldText: 'Original paragraph.', newText }, 'rejected');
  }
});

test('rejects a new rendered destination after parsing a code span in a link label', () => {
  assertError({
    src: src + '9/text',
    oldText: '[Example](https://a.test)',
    newText: '[`]`](https://a.test`@evil.test)',
    dryRun: true,
  }, 'rejected');
});

test('allows a retained HTTPS destination and rejects a changed address', () => {
  const oldText = '[Example](https://example.test/guide?x=1&y=2)';
  assertError({ src: src + '6/text', oldText, newText: '[Example](https://example.test/guide?x=1&y=3)' }, 'rejected');
  assertError({ src: src + '6/text', oldText, newText: oldText.replace('Example', 'https://new.test/') }, 'rejected');
  const result = run({ src: src + '6/text', oldText, newText: oldText.replace('Example', 'Guide') });
  assert.equal(result.status, 0, JSON.stringify(result.body));
});

test('rejects non-prose targets, missing fields and path traversal', () => {
  const targets = [
    ['4/items.0.answer', '0'], ['4/id', 'sample-quiz'], ['2/rowHead', 'true'],
    ['5/items.0.href', '#/learn/sample/example'], ['1/t', 'p'], ['7/text', '23'],
    ['7/dose.text', 'Sample dose.'], ['2/rows.1', 'B'], ['2/rows.9.1', 'Yes'],
  ];
  for (const [field, oldText] of targets) {
    assertError({ src: src + field, oldText, newText: 'Replacement' }, 'rejected');
  }
  assertError({ src: '../sample/example#1/text', oldText: '', newText: '' }, 'invalid_input');
});

test('rolls back the content and stamp when content checks fail', () => {
  assertError({ src: src + '1/text', oldText: 'Original paragraph.', newText: 'Unpaired **' }, 'check_failed');
  assert.match(check('tools/stamp.mjs', ['--check']), /VERSION ok/);
});

test('rejects a write while another editor holds the stamp lock', () => {
  const lock = path.join(guide, 'tools', '.apply-edit-lock');
  fs.mkdirSync(lock);
  try {
    assertError({ src: src + '1/text', oldText: 'Original paragraph.', newText: 'Updated paragraph.' }, 'busy');
  } finally {
    fs.rmdirSync(lock);
  }
});

test('rejects an expression where prose must be a literal', () => {
  const computed = original.replace("text: 'Original paragraph.'", "text: 'Original ' + 'paragraph.'");
  fs.writeFileSync(moduleFile, computed);
  const result = run({ src: src + '1/text', oldText: 'Original paragraph.', newText: 'Replacement' });
  assert.equal(result.status, 1);
  assert.equal(result.body.error.code, 'rejected');
  assert.equal(fs.readFileSync(moduleFile, 'utf8'), computed);
  assert.equal(fs.readFileSync(sw, 'utf8'), originalStamp);
});
