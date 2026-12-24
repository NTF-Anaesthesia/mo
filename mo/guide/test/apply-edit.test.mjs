import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { after, beforeEach, test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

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
      { t: 'table', rows: [["A", "Yes"], ["B", "Yes"], ["C", "Yes"]], rowHead: true },
      { t: 'details', title: 'More', blocks: [
        { t: 'p', text: 'Another paragraph.' },
        { t: 'p', text: "A \"quote\", a \\ and a line break.\r\nNext line." },
      ] },
      { t: 'quiz', id: 'sample-quiz', items: [
        { q: 'Which option?', options: ['First', 'Second'], answer: 0, explain: 'The first option.' },
      ] },
      { t: 'links', items: [{ text: 'Related page', href: '#/learn/sample/example' }] },
      { t: 'p', text: '[Example](https://example.test/guide?x=1&y=2)' },
      { t: 'p', text: 23, dose: { text: 'Sample dose.' } },
      { t: 'p', text: TEMPLATE },
      { t: 'p', text: '[Example](https://a.test)' },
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
