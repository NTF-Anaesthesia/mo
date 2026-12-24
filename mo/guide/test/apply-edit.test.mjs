import assert from 'node:assert/strict';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { after, beforeEach, test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkProseText, checkTopicBlocks } from '../js/content-rules.js';
import { MODULES } from '../js/content/index.js';
import { md as inline } from '../js/md.js';
import { markQuiz, readEditText, renderBlocks } from '../js/render.js';
import { blocksToMarkdown, markdownToBlocks } from '../js/topic-md.js';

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
  for (const newText of ['< 5 mL/kg', '> 30 min', 'MAP <baseline', 'pH <7.2', 'MAP <baseline and HR >100']) {
    const result = run({ src: src + '1/text', oldText, newText });
    assert.equal(result.status, 0, JSON.stringify(result.body));
    assert.equal((await loadModule()).topics[0].blocks[1].text, newText);
    oldText = newText;
  }
});

test('rejects HTML tags, control characters and new HTTP or HTTPS URLs', () => {
  const invalid = ['<script>', '<b>bold</b>', '<b>', '<img src="x">', '<img src=x', '<br/>', '<x-tag y=1>', '</a>', '<details open>', '<details open >5', '<img src=x>', '<custom-tag foo>', '<custom-tag foo>5', '<!-- note', '<!DOCTYPE html>', 'NUL\0',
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
  const reason = newText => run({ src: src + '1/text', oldText: 'Original paragraph.', newText }).body.error.message;
  assert.equal(reason('Unpaired **'),
    'test/content.test.mjs failed. The edit was rolled back. sample/example#1(p).text: unpaired **: "Unpaired **"');
  assert.match(reason('Call 91234567.'), /looks like a phone number: "91234567"/);
  assert.match(reason('Give ~~5 mg~~ now.'), /strikethrough/);
  const long = reason('The color, center, liter, edema, behavior, favor, program and hemoglobin. '.repeat(3));
  assert.match(long, /…$/);
  assert.ok(long.length < 370 && !long.includes('\n') && !long.includes(fixture));
  assertUnchanged();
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

// ---------------------------------------------------------------- whole topics (mode: "topic")
const PROSE = ['h', 'p', 'list', 'key', 'callout', 'steps', 'details', 'table'];
const everyBlock = blocks => blocks.flatMap(b => [b, ...(b.t === 'details' ? everyBlock(b.blocks) : [])]);
const embeds = md => md.match(/^:{3,}embed /gm)?.length ?? 0;
const roundTrip = blocks => markdownToBlocks(blocksToMarkdown(blocks), blocks);
const parse = (md, blocks = [{ t: 'p', text: 'Start.' }]) => markdownToBlocks(md, blocks);

test('every real topic round-trips, with only the special blocks locked', () => {
  const topics = MODULES.flatMap(m => m.topics.map(t => [m.id + '/' + t.id, t.blocks]));
  assert.ok(topics.length > 0);
  for (const [name, blocks] of topics) {
    const md = blocksToMarkdown(blocks);
    // stringify also compares the order of the keys, which keeps the source diffs small
    assert.equal(JSON.stringify(markdownToBlocks(md, blocks)), JSON.stringify(blocks), name);
    assert.equal(embeds(md), everyBlock(blocks).filter(b => !PROSE.includes(b.t)).length, name + ' locks a prose block');
    assert.ok(md.length < 64000, name);
  }
});

test('every real prose block survives without the original to copy from', () => {
  // Only what Markdown cannot say is left out of the comparison: row headings.
  const bare = b => b.t === 'details' ? { ...b, blocks: b.blocks.map(bare) } : (({ rowHead, ...rest }) => rest)(b);
  const seen = {};
  for (const b of MODULES.flatMap(m => m.topics.flatMap(t => everyBlock(t.blocks)))) {
    if (!PROSE.includes(b.t) || (b.t === 'details' && b.blocks.some(x => !PROSE.includes(x.t)))) continue;
    seen[b.t] = (seen[b.t] ?? 0) + 1;
    assert.deepEqual(parse(blocksToMarkdown([b])), [bare(b)]);
  }
  assert.deepEqual(Object.keys(seen).sort(), [...PROSE].sort());
});

test('all round-tripped modules pass the content checks', () => {
  const files = MODULES.map(m => path.join(guide, 'js', 'content', m.id + '.js'));
  const sources = files.map(f => fs.readFileSync(f));
  try {
    MODULES.forEach((m, i) => {
      const topics = m.topics.map(t => ({ ...t, blocks: roundTrip(t.blocks) }));
      fs.writeFileSync(files[i], 'export default ' + JSON.stringify({ ...m, topics }) + ';\n');
    });
    assert.match(check('test/content.test.mjs'), /^ok +content/);
  } finally {
    files.forEach((f, i) => fs.writeFileSync(f, sources[i]));
  }
});

test('every real topic takes an edit through the command', async () => {
  const queue = MODULES.flatMap(m => m.topics.map(t => [m.id + '/' + t.id, blocksToMarkdown(t.blocks)]));
  const next = async () => {
    for (let job; (job = queue.shift());) {
      const [topic, oldText] = job;
      const child = spawn(process.execPath, [cli]);
      child.stdin.end(JSON.stringify({ mode: 'topic', src: topic, oldText, newText: oldText + '\n\nA made-up last line.', dryRun: true }));
      let output = '';
      for (const stream of [child.stdout, child.stderr]) stream.on('data', data => { output += data; });
      const [status] = await once(child, 'close');
      assert.equal(status, 0, topic + output);
      assert.equal(JSON.parse(output).changed, true, topic);
    }
  };
  await Promise.all([next(), next(), next(), next()]);
});

test('an edit to a real module adds its lines and leaves every other line alone', () => {
  for (const [id, line] of [['induction', "text: 'A made-up last line.',"], ['preop', '"text": "A made-up last line."']]) {
    const file = path.join(guide, 'js', 'content', id + '.js');
    const source = fs.readFileSync(file, 'utf8');
    try {
      const topic = MODULES.find(m => m.id === id).topics[0];
      const oldText = blocksToMarkdown(topic.blocks);
      const result = run({ mode: 'topic', src: id + '/' + topic.id, oldText, newText: oldText + '\n\nA made-up last line.' });
      assert.equal(result.status, 0, JSON.stringify(result.body));
      const lines = fs.readFileSync(file, 'utf8').split('\n'), before = source.split('\n');
      const at = lines.findIndex(l => l.trim() === line);
      assert.ok(at > 0, id);
      lines.splice(at - 2, 4);
      // JSON-style modules also gain a comma after the block before
      assert.equal(lines.map(l => l.replace(/,$/, '')).join('\n'), before.map(l => l.replace(/,$/, '')).join('\n'));
    } finally {
      fs.writeFileSync(file, source);
    }
  }
});

test('text that looks like Markdown is escaped and comes back', () => {
  const blocks = [
    { t: 'p', text: '# not a heading\n- not a list\n2. not a list\n::: not a card\n> 30 min' },
    { t: 'p', text: 'A \\* star, a \\ slash, `a \\* value` and 5 * 3_2.' },
    { t: 'h', text: '1. Heading' },
    { t: 'list', items: ['- dash', '1) number', 'two\nlines'] },
    { t: 'list', items: ['another list'] },
    { t: 'list', items: ['one', 'two'], ordered: true },
    { t: 'table', caption: 'A | B', head: ['a|b', ''], rows: [['`x|y`', '\\|'], ['', 'z']] },
    { t: 'table', rows: [['no', 'heading']], rowHead: true },
    { t: 'steps', items: ['Plain.', '**Bold** start.', { title: 'Title', text: 'Text.' }, { title: 'Only a title' }, '**Looks** — titled'] },
    { t: 'details', title: 'Outer', blocks: [{ t: 'details', title: 'Inner', blocks: [{ t: 'callout', kind: 'tip', text: 'Deep.' }, { t: 'drug', id: 'propofol' }] }] },
  ];
  const md = blocksToMarkdown(blocks);
  assert.equal(embeds(md), 1);
  assert.match(md, /^:{5}details Outer$/m);
  assert.match(md, /^:::embed mo-block-9-0-1-[0-9a-f]{8} Drug: Propofol$/m);
  assert.deepEqual(markdownToBlocks(md, blocks), blocks);
});

test('prose that Markdown cannot hold exactly is locked, not changed', () => {
  const blocks = [
    { t: 'p', text: '\nblank line first' }, { t: 'p', text: ' spaces ' }, { t: 'p', text: 23 }, { t: 'p', text: 'x', extra: 1 },
    { t: 'p', text: 'Table: not a caption' }, { t: 'table', head: ['a'], rows: [['b']] },
    { t: 'mystery', value: [1] }, { t: 'callout', kind: 'odd', text: 'x' },
  ];
  assert.equal(embeds(blocksToMarkdown(blocks)), 7);
  assert.deepEqual(roundTrip(blocks), blocks);
});

test('step titles, cards and headings are read in the forms the visual editor writes', () => {
  assert.deepEqual(parse(':::steps\n1. **One** — first\n1. **Two**: second\n2. Plain\n:::'),
    [{ t: 'steps', items: [{ title: 'One', text: 'first' }, { title: 'Two', text: 'second' }, 'Plain'] }]);
  assert.deepEqual(parse(':::card My title\nSome text.\n\n* One\n\n* Two\n:::\n\n:::card\nText\n:::'),
    [{ t: 'callout', kind: 'note', title: 'My title', text: 'Some text.', items: ['One', 'Two'] }, { t: 'callout', kind: 'note', text: 'Text' }]);
  assert.deepEqual(parse('### Three\n#### Four ##\r\nText'), [{ t: 'h', text: 'Three' }, { t: 'h', text: 'Four' }, { t: 'p', text: 'Text' }]);
  // cards inside a folded section, with equal fences
  assert.deepEqual(parse(':::details More\n:::callout tip\nHi\n:::\n:::'),
    [{ t: 'details', title: 'More', blocks: [{ t: 'callout', kind: 'tip', text: 'Hi' }] }]);
});

test('a table keeps its row headings when its words change', () => {
  const table = { t: 'table', head: ['Key', 'Result'], rows: [['A', 'Yes'], ['B', 'No']], rowHead: true };
  const md = blocksToMarkdown([table]).replace('Result', 'Outcome').replace('| No |', '| Maybe |');
  assert.deepEqual(markdownToBlocks(md, [table]), [{ ...table, head: ['Key', 'Outcome'], rows: [['A', 'Yes'], ['B', 'Maybe']] }]);
});

test('content that would be lost or misplaced is refused with a reason', () => {
  const refused = [
    ['', /at least one block/], [':::callout tip\nOpen', /closing :::/], ['Text\n\n:::', /no card to close/],
    [':::callout tip\n:::', /empty/], [':::callout odd Title\nText\n:::', /Unknown card kind/], [':::video x\n:::', /Unknown card type/],
    [':::callout tip\nOne\n\n- Two\n\nThree\n:::', /paragraphs, then one bullet list/], [':::callout tip\n1. One\n:::', /bullet list/],
    [':::callout key My title\n- One\n:::', /fixed title/], [':::callout key\nText\n:::', /one bullet list/],
    [':::steps\nText\n:::', /one list/], [':::steps\n- One\n\nText\n:::', /one list/],
    ['- One\n  - Two', /inside lists/], ['- One\n\n  Two', /one paragraph/], ['- ', /empty item/], ['Text\n---', /not supported/],
    ['```\ncode\n```', /not supported/], ['| a | b |\n| --- | --- |\n| 1 | 2 | 3 |', /more cells/],
    ['| a | b |\n| --- | --- |\n| 1 | 2 |\nText', /blank line/], [':::details More\n:::callout key\n- One\n:::\n:::', /cannot go inside/],
  ];
  for (const [md, reason] of refused) assert.throws(() => parse(md), reason, md);
  assert.throws(() => markdownToBlocks('Text', [{ t: 'key', items: ['One'] }]), /first/);
});

const topicSrc = 'sample/example';
const topicMd = async () => blocksToMarkdown((await loadModule()).topics[0].blocks);
const topicEdit = async change => {
  const oldText = await topicMd();
  const newText = change(oldText);
  assert.notEqual(newText, oldText, 'the change must match something');
  return { mode: 'topic', src: topicSrc, oldText, newText };
};
/** Moves the text of one block to the end of the topic. */
const toEnd = (md, block) => md.replace(block + '\n\n', '') + '\n\n' + block;

test('applies card edits to one topic and stamps valid content', async () => {
  const expected = await loadModule();
  const quizCard = /^:::embed mo-block-4-.*\n:::/m;
  const input = await topicEdit(md => {
    const quiz = quizCard.exec(md)[0];
    return toEnd(md, quiz) // reorder a locked card past everything else
      .replace('Original paragraph.', ':::card Wrapped\nOriginal paragraph.\n:::') // wrap
      .replace(':::callout note Sample callout', ':::callout stop Sample callout') // change the kind
      .replace('\n\n- Callout item.\n:::', '\n:::\n\nCallout item.') // pull an item out
      .replace('## Sample heading\n\n', ''); // delete
  });
  const result = run(input, true);
  assert.equal(result.status, 0, JSON.stringify(result.body));
  assert.deepEqual(result.body, { ok: true, mode: 'topic', src: topicSrc, dryRun: false, changed: true, checks: ['stamp', 'content'] });

  const blocks = expected.topics[0].blocks;
  const find = t => blocks.findIndex(b => b.t === t);
  blocks[1] = { t: 'callout', kind: 'note', title: 'Wrapped', text: 'Original paragraph.' };
  blocks.push(...blocks.splice(find('quiz'), 1));
  blocks.splice(find('h'), 1);
  const callout = blocks.findIndex(b => b.title === 'Sample callout');
  blocks.splice(callout, 1, { t: 'callout', kind: 'stop', title: 'Sample callout', text: 'Callout text.' }, { t: 'p', text: 'Callout item.' });
  assert.deepEqual(await loadModule(), expected);

  const source = fs.readFileSync(moduleFile, 'utf8');
  const start = original.indexOf('blocks: ['), tail = '\r\n    ],\r\n  }],\r\n};\r\n';
  assert.equal(source.slice(0, start), original.slice(0, start));
  assert.ok(source.endsWith(tail) && original.endsWith(tail));
  assert.ok(!/[^\r]\n/.test(source.replace('`Template line.\nSecond', '')), 'line endings are kept');
  // untouched blocks keep their source, here a table in the module's own layout
  assert.ok(source.includes(original.split('\r\n').find(l => l.includes("t: 'table'"))));
  assert.match(check('test/version.test.mjs'), /VERSION ok/);
  assert.ok(!fs.existsSync(path.join(guide, 'tools', '.apply-edit-lock')));
});

test('edits a card inside a folded section', async () => {
  const expected = await loadModule();
  expected.topics[0].blocks[3].blocks[0] = { t: 'callout', kind: 'tip', text: 'It\'s "nested" now.' };
  const result = run(await topicEdit(md => md.replace('Another paragraph.', ':::callout tip\nIt\'s "nested" now.\n:::')));
  assert.equal(result.status, 0, JSON.stringify(result.body));
  assert.deepEqual(await loadModule(), expected);
});

test('a topic no-op ignores line endings and trailing space, and keeps the source', async () => {
  const oldText = (await topicMd()).replaceAll('\n', ' \r\n') + '\r\n\r\n';
  const result = run({ mode: 'topic', src: topicSrc, oldText, newText: oldText });
  assert.equal(result.status, 0, JSON.stringify(result.body));
  assert.equal(result.body.changed, false);
  assertUnchanged();
});

test('a stale topic is refused', async () => {
  const input = await topicEdit(md => md + '\n\nMore.');
  assertError({ ...input, oldText: input.oldText.replace('Original', 'Older') }, 'stale');
});

const quiz = (id, answer) => ({ t: 'quiz', id, items: [{ q: 'Which option?', options: ['First', 'Second'], answer }] });

test('a locked id changes with the content of its block, not with the order of its keys', () => {
  const id = block => /^:::embed (\S+)/.exec(blocksToMarkdown([block]))[1];
  const { t, id: name, items } = quiz('one', 0);
  assert.match(id(quiz('one', 0)), /^mo-block-0-[0-9a-f]{8}$/);
  assert.equal(id({ items, id: name, t }), id(quiz('one', 0)));
  const others = [quiz('one', 1), quiz('two', 0), { ...quiz('one', 0), extra: null }, { t: 'drug', id: 'a' }, { t: 'drug', id: '\u0161' }];
  assert.equal(new Set([quiz('one', 0), ...others].map(id)).size, others.length + 1);
});

test('a topic is stale once its locked blocks swap or change, even when their labels do not', () => {
  const source = blocks => 'export default ' + JSON.stringify({ id: 'sample', topics: [{ id: 'example', blocks }] }) + ';\n';
  const intro = { t: 'p', text: 'Intro.' };
  const opened = [intro, quiz('one', 0), quiz('two', 0)];
  const oldText = blocksToMarkdown(opened);
  const input = { mode: 'topic', src: 'sample/example', oldText, newText: oldText + '\n\nMore.', dryRun: true };
  for (const [blocks, code] of [
    [opened, undefined], [[intro, opened[2], opened[1]], 'stale'], [[intro, quiz('one', 1), opened[2]], 'stale'],
  ]) {
    fs.writeFileSync(moduleFile, source(blocks));
    const labels = md => md.replace(/-[0-9a-f]{8} /g, ' ');
    assert.equal(labels(blocksToMarkdown(blocks)), labels(oldText));
    assert.equal(run(input).body.error?.code, code);
  }
});

test('topic mode rejects HTML, control characters, long text and new addresses, escaped or not', async () => {
  const added = ['<b>bold</b>', 'Hidden <\\/b>', 'NUL\0', 'https://new.test/', 'https\\://new.test/', '[x](http://new.test/)',
    '[`]`](https://example.test/guide?x=1&y=2`@evil.test)', 'x'.repeat(64000)];
  for (const text of added) assertError(await topicEdit(md => md + '\n\n' + text), 'rejected');
  // an address already in the topic may move
  const result = run(await topicEdit(md => toEnd(md, '[Example](https://a.test)')));
  assert.equal(result.status, 0, JSON.stringify(result.body));
});

test('topic mode rejects forged and repeated locked cards', async () => {
  const [, hash] = /^:::embed mo-block-5-(\S+)/m.exec(await topicMd());
  for (const id of ['mo-block-99', 'mo-block-4', 'mo-block-5-00000000', `mo-block-0-${hash}`, `mo-block-05-${hash}`, `mo-block-5-${hash}0`, 'quiz']) {
    assertError(await topicEdit(md => md + `\n\n:::embed ${id} Quiz\n:::`), 'rejected');
  }
  assertError(await topicEdit(md => md + `\n\n:::embed mo-block-5-${hash} Links\n:::`), 'rejected');
  assertError(await topicEdit(md => md.replace(/^(:::embed mo-block-4-.*)$/m, '$1\nExtra text')), 'rejected');
});

test('topic mode keeps every locked block, whatever the request says', async () => {
  const ids = [...(await topicMd()).matchAll(/^:::embed (\S+)/gm)].map(m => m[1]);
  assert.ok(ids.length > 5);
  for (const id of ids) {
    const input = await topicEdit(md => md.replace(new RegExp(`(?:^|\\n\\n):::embed ${id} .*\\n:::`), ''));
    assertError(input, 'rejected');
    assert.match(run(input).body.error.message, /Keep existing locked blocks/);
    assertError({ ...input, allowDropInteractive: true, dryRun: true }, 'rejected');
  }
  for (const t of ['tool', 'drug', 'crisis', 'scenario']) {
    assert.throws(() => markdownToBlocks('Text', [{ t: 'p', text: 'Text' }, { t, id: 'sample' }]), /Keep existing locked blocks/, t);
  }
});

test('topic mode rolls back when content checks fail, and refuses bad requests', async () => {
  assertError(await topicEdit(md => md + '\n\nUnpaired **'), 'check_failed');
  assert.ok(!fs.existsSync(path.join(guide, 'tools', '.apply-edit-lock')));
  const input = await topicEdit(md => md + '\n\nMore.');
  for (const bad of [{ src: topicSrc + '#1/text' }, { src: '../sample/example' }, { mode: 'page' }, { newText: 1 }]) {
    assertError({ ...input, ...bad }, 'invalid_input');
  }
  assertError({ ...input, src: 'sample/missing' }, 'rejected');
});

// ---------------------------------------------------------------- edge cases found in QA
test('numeric entities from the wiki editor become the characters they stand for', () => {
  const text = md => parse(md)[0].text;
  assert.equal(text('Fo&#x72;**bold**'), 'For**bold**');
  assert.equal(text('Fo&#114;**bold**&#xA0;'), 'For**bold**');
  assert.equal(text('Give&#xa0;**now**&#x20;\nthen&#x20;stop'), 'Give **now**\nthen stop');
  assert.deepEqual(parse('- Fo&#x72;**b**\n\n| a&#x62; |\n| --- |\n| c&#x64; |').slice(1), [{ t: 'table', head: ['ab'], rows: [['cd']] }]);
  assert.deepEqual(parse(':::steps\n1. **One**&#x20;— first\n:::'), [{ t: 'steps', items: [{ title: 'One', text: 'first' }] }]);
  for (const bad of ['&#0;', '&#x7;', '&#x1b;', '&#x85;', '&#xd800;', '&#x110000;', '&#99999999999;']) {
    assert.throws(() => parse('A' + bad), /hidden control character/, bad);
  }
  // text that really has an entity in it, and an entity in a value, stay as they are
  const blocks = [{ t: 'p', text: 'Type &#x72; or &#114; here, `&#x72;` too.' }];
  assert.equal(embeds(blocksToMarkdown(blocks)), 0);
  assert.match(blocksToMarkdown(blocks), /Type \\&#x72;/);
  assert.deepEqual(roundTrip(blocks), blocks);
  assert.deepEqual(parse(blocksToMarkdown(blocks)), blocks);
});

test('an entity cannot hide a tag or a new address', async () => {
  for (const text of ['&#x3c;b>bold', '&#60;/b>', 'https&#x3a;//new.test/', 'A&#0;']) {
    assertError({ ...await topicEdit(md => md + '\n\n' + text), dryRun: true }, 'rejected');
  }
});

test('strikethrough, italics and quotes are refused wherever they are', () => {
  const places = [x => x, x => '## ' + x, x => '- ' + x, x => `| a |\n| --- |\n| ${x} |`, x => `:::callout tip ${x}\nText\n:::`,
    x => `:::callout tip\n${x}\n:::`, x => `:::steps\n1. **Title** — ${x}\n:::`, x => `:::details ${x}\nText\n:::`];
  for (const place of places) {
    for (const x of ['~~old dose~~', 'Give ~~5 mg~~ 10 mg', '~~`5 mg`~~', '~5 mg~']) assert.throws(() => parse(place(x)), /Remove strikethrough/, place(x));
    for (const x of ['*italic*', 'an *italic phrase*, here', '_italic_', '***both***', '**bold *and* more**', 'Fo*od* x', '*`5 mg`*', '*5*10', 'Give *5*10 mL']) {
      assert.throws(() => parse(place(x)), /Remove italics/, place(x));
    }
  }
  for (const md of ['> quote', '>quote', 'Text\n> quote', '- > quote', '- One\n  > quote', ':::callout tip\n> quote\n:::']) {
    assert.throws(() => parse(md), /Quote blocks are not supported/, md);
  }
});

test('sums, names and marks that are not formatting are kept', () => {
  const kept = ['a * b * c', '2*3*4', '5*3 and 2*4', '2*3 mL, BMI 30* noted', 'mg*kg*h', 'BMI 30* and 35*', '*A footnote', 'snake_case_name', 'some_id and other_id',
    'Name ____ and ____', '~5 to ~10 mL', '~5–~10 mL', '**bold** and **more**', '**5*** and **6***', '`~~x~~ *y* _z_`', '[a](#/learn/_x_)', 'MAP >65 and <90'];
  for (const text of kept) assert.deepEqual(parse(text), [{ t: 'p', text }], text);
  // written with backslashes, or already in the guide, they are plain characters
  assert.deepEqual(parse('\\*a\\* \\~\\~b\\~\\~ \\_c\\_ \\> d'), [{ t: 'p', text: '*a* ~~b~~ _c_ > d' }]);
  const blocks = ['*a* ~~b~~ _c_ ~d~', '***e***', '*5*10', '> 30 min', ...kept].map(text => ({ t: 'p', text }));
  assert.equal(embeds(blocksToMarkdown(blocks)), 0);
  assert.deepEqual(blocks.flatMap(b => parse(blocksToMarkdown([b]))), blocks);
});

test('line breaks are drawn, after the text is escaped', () => {
  assert.equal(inline('One\nTwo\r\n**Three**'), 'One<br>Two<br><strong>Three</strong>');
  assert.equal(inline('<br>\n<b>'), '&lt;br&gt;<br>&lt;b&gt;');
  assert.equal(inline('`a\nb`'), '<span class="v nw">a<br>b</span>');
  assert.match(renderBlocks([{ t: 'callout', kind: 'tip', text: 'One\nTwo' }]), /<p>One<br>Two<\/p>/);
});

test('a card keeps its paragraphs as lines', () => {
  const card = { t: 'callout', kind: 'warn', title: 'Title', text: 'One\nTwo\nThree', items: ['Item'] };
  assert.deepEqual(parse(':::callout warn Title\nOne\n\nTwo\\\nThree\n\n- Item\n:::'), [card]);
  assert.deepEqual(parse(blocksToMarkdown([card])), [card]);
  const gap = [{ t: 'p', text: 'One\n\nTwo' }];
  assert.deepEqual(parse(blocksToMarkdown(gap)), gap);
  assert.match(blocksToMarkdown([card]), /One\\\nTwo\\\nThree/); // hard breaks, which no editor joins up
  assert.throws(() => parse(':::callout key\nText\n\nMore\n\n- One\n:::'), /one bullet list/);
});

test('a card with bullets can be turned into steps', () => {
  const steps = { t: 'steps', items: [{ title: 'One', text: 'first' }, 'Two'] };
  assert.deepEqual(parse(':::steps\n- **One** — first\n- Two\n:::'), [steps]);
  const titled = [{ t: 'h', text: 'Before you start' }, steps];
  assert.deepEqual(parse(':::steps Before you start\n- **One** — first\n- Two\n:::'), titled);
  assert.deepEqual(parse(':::details More\n:::steps Before you start\n1. **One** — first\n2. Two\n:::\n:::'), [{ t: 'details', title: 'More', blocks: titled }]);
  assert.deepEqual(checkTopicBlocks(titled), []);
});

test('the shared rules catch each kind of mistake and pass clinical text', () => {
  const wrong = [
    ['The color', /colour/], ['5 mL/hr', /\/h not \/hr/], ['5 µg', /mcg/], ['Ask Dr Sample', /personal name/], ['Good 👍', /emoji/], ['Go ↔', /arrow/, 2],
    ['Fo&#x72;**bold**', /garbled character "&#x72;"/], ['A&#160;b', /garbled/], ['`5 mg', /backtick/], ['**bold', /unpaired \*\*/], ['~~5 mg~~', /strikethrough/],
    ['<b>x</b>', /HTML/], ['< b >', /HTML/], ['<a href=x>', /HTML/], ['<b>', /HTML/], ['<img src=x>', /HTML/],
    ['<details open>', /HTML/], ['<details open >5', /HTML/], ['<custom-tag foo>', /HTML/], ['<custom-tag foo >', /HTML/], ['<custom-tag foo>5', /HTML/],
    ['Call 91234567.', /phone number: "91234567"/], ['Call 9123 4567, then wait', /phone/], ['(+65 61234567)', /phone/], ['Tel.91234567', /phone/], ['91234567!', /phone/],
    ['[x](/guides)', /link format not allowed: \/guides/], ['[x](mailto:a@example.test)', /link format/], ['[x](http://example.test)', /link format/], ['[x](#/nowhere/a)', /link format/],
  ];
  for (const [text, reason, count = 1] of wrong) {
    assert.equal(checkProseText(text).length, count, text);
    assert.match(checkProseText(text)[0], reason);
  }
  for (const text of ['MAP <baseline', 'pH <7.2', 'MAP <baseline and HR >100', '1.91234567', '91234567.5', '91,234,567', '123456789', '600 mg', 'A&E', '© 2026',
    '[a](#/drugs/propofol) [b](../spinal/#x) [c](https://example.test/)', '#/practice/drawers']) assert.deepEqual(checkProseText(text), [], text);

  const cells = n => Array.from({ length: n }, (_, i) => 'c' + i);
  assert.deepEqual(checkTopicBlocks([{ t: 'table', head: cells(5), rows: [cells(5)] }]), ['#0(table): 5 columns: keep tables to 4 or fewer for phones']);
  assert.deepEqual(checkTopicBlocks([{ t: 'table', head: cells(4), rows: [cells(4), cells(3)] }]), ['#0(table): row 1 has 3 cells, expected 4']);
  assert.deepEqual(checkTopicBlocks([{ t: 'details', title: 'More', blocks: [{ t: 'key', items: ['`x'] }] }]),
    ['#0(details)#0(key): key is not allowed inside details', '#0(details)#0(key).items[0]: unpaired backtick: "`x"']);
  assert.equal(checkTopicBlocks([{ t: 'links', items: [{ text: 'x', href: '/guides' }] }]).length, 1);
  assert.equal(checkTopicBlocks([null, { t: 'odd' }, { t: 'constructor' }]).length, 3);
  assert.equal(checkTopicBlocks([]).length, 1);
  for (const m of MODULES) for (const t of m.topics) assert.deepEqual(checkTopicBlocks(t.blocks), [], t.id);
  assert.doesNotMatch(fs.readFileSync(path.join(guide, 'js', 'content-rules.js'), 'utf8'), /^\s*import\b|\bimport\(|\bprocess\b|\brequire\(/m);
});

test('a topic edit with every fix in it is saved', async () => {
  const input = await topicEdit(md => md.replace('Original paragraph.', 'Fo&#x72;**bold** and MAP <baseline.')
    .replace('Callout text.', 'Callout text.\n\nSecond paragraph.').replace(':::steps\n1. A simple', ':::steps\n- A simple').replace('\n2. **Step', '\n- **Step'));
  const expected = await loadModule();
  const { blocks } = expected.topics[0];
  blocks[1].text = 'For**bold** and MAP <baseline.';
  blocks.find(b => b.t === 'callout').text = 'Callout text.\nSecond paragraph.';
  const result = run(input);
  assert.equal(result.status, 0, JSON.stringify(result.body));
  assert.deepEqual(await loadModule(), expected);
});
