// Run from the repo root. Pass a different base revision as the first argument if needed.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const base = process.argv[2] ?? '7e5a0ce1d2868e60c9b901650bd5d96c6a4429ea';
const folder = 'mo/guide/js/content';
const { MODULES } = await import(pathToFileURL(resolve(folder, 'index.js')));
const functional = new Set(['check', 'script', 'quiz', 'drug', 'drugs', 'tool', 'crisis', 'scenario', 'table', 'figure', 'compare']);
const prose = ['h', 'p', 'list', 'steps', 'dl'];
const kinds = ['local', 'tip', 'note', 'stop', 'warn'];
const reviewedEdits = {
  'start/drug-safety': { count: 2, reason: 'Separated syringe handling, the KCl bolus prohibition and the response to accidental paralysis.' },
  'setup/airway-kit': { count: 1, reason: 'Joined the pressure risk and the steps that prevent air entering the line.' },
  'induction/rsi': { count: 1, reason: 'Moved the supervision rule into prose and kept the immediate response to regurgitation in the red box.' },
  'pacu/analgesics': { count: 2, reason: 'Separated routine intervals, dose limits and observation from the urgent opioid response.' },
  'pacu/regional-pain': { count: 1, reason: 'Separated urgent dyspnoea reporting from the explanation of diaphragmatic weakness.' },
  'regional/spinal-regional': { count: 1, reason: 'Moved skin preparation into prose and kept the neurotoxicity warning in amber.' },
};

function flatten(blocks) {
  return blocks.flatMap(block => [block, ...flatten(block.blocks ?? [])]);
}

function strings(value) {
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

function references(topic) {
  const text = strings(topic);
  const values = text.flatMap(s => Array.from(s.matchAll(/`([^`]+)`/g), m => m[1]));
  const links = [
    ...text.flatMap(s => Array.from(s.matchAll(/\]\(([^)]+)\)/g), m => m[1])),
    ...flatten(topic.blocks).filter(b => b.t === 'links').flatMap(b => b.items.map(item => item.href)),
  ];
  const cards = flatten(topic.blocks).filter(b => functional.has(b.t));
  return {
    values: values.sort(),
    links: links.sort(),
    cards,
  };
}

function count(blocks) {
  return Object.fromEntries([
    ...kinds.map(kind => [kind, blocks.filter(b => b.t === 'callout' && b.kind === kind).length]),
    ['details', blocks.filter(b => b.t === 'details').length],
    ['prose', blocks.filter(b => prose.includes(b.t)).length],
    ['boxed', blocks.filter(b => ['key', 'details', 'callout'].includes(b.t)).length],
    ['functional', blocks.filter(b => functional.has(b.t)).length],
    ['related links', blocks.filter(b => b.t === 'links').length],
  ]);
}

const before = [];
const after = [];
const opened = [];
const overTwo = [];
const normalise = text => text.toLowerCase().replaceAll('**', '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

for (const module of MODULES) {
  const source = execFileSync('git', ['show', `${base}:${folder}/${module.id}.js`], { encoding: 'utf8' });
  const { default: original } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
  assert.deepEqual(module.topics.map(t => t.id), original.topics.map(t => t.id), module.id);
  for (const [i, topic] of module.topics.entries()) {
    const label = `${module.id}/${topic.id}`;
    const oldTopic = original.topics[i];
    const oldBlocks = flatten(oldTopic.blocks);
    const newBlocks = flatten(topic.blocks);
    before.push(...oldBlocks);
    after.push(...newBlocks);
    const oldRefs = references(oldTopic);
    const newRefs = references(topic);
    assert.deepEqual(newRefs, oldRefs, label + ' values, links and functional blocks');
    assert.equal(topic.blocks[0].t, 'key', label);
    assert.equal(newBlocks.filter(b => b.t === 'key').length, 1, label);
    assert.ok([3, 4].includes(topic.blocks[0].items.length), label);
    const counts = count(newBlocks);
    for (const kind of ['local', 'tip', 'note']) assert.equal(counts[kind], 0, label);
    assert.ok(counts.warn <= 1, label);
    const headings = topic.blocks.filter(b => b.t === 'h').map(b => b.text);
    assert.equal(new Set(headings.map(normalise)).size, headings.length, label + ' headings');
    const retainedDetails = new Set(newBlocks.filter(b => b.t === 'details').map(b => b.title));
    for (const detail of oldBlocks.filter(b => b.t === 'details' && !retainedDetails.has(b.title))) {
      assert.ok(headings.includes(detail.title), `${label} lost the section title ${detail.title}`);
      for (const child of detail.blocks) {
        assert.ok(topic.blocks.some(b => JSON.stringify(b) === JSON.stringify(child)),
          `${label} did not preserve the visible contents of ${detail.title}`);
      }
      opened.push(`${label}: ${detail.title}`);
    }
    if (counts.stop > 2) {
      const titles = newBlocks.filter(b => b.kind === 'stop').map(b => b.title ?? b.text);
      overTwo.push([label, titles]);
    }
    const revised = strings(newBlocks.filter(b => b.t !== 'details')).map(normalise);
    const changedFragments = [];
    for (const old of oldBlocks.filter(b => b.t === 'callout')) {
      for (const fragment of [old.text, ...(old.items ?? [])].filter(Boolean)) {
        if (!revised.some(s => s.includes(normalise(fragment)))) {
          changedFragments.push(fragment);
        }
      }
    }
    const review = reviewedEdits[label];
    assert.equal(changedFragments.length, review?.count ?? 0, `${label}: ${changedFragments.join(' | ')}`);
    if (review) for (const fragment of changedFragments) console.log('Reviewed', label, fragment, review.reason);
    console.log(`OK ${label} (${newRefs.values.length} values, ${newRefs.links.length} links, ${newRefs.cards.length} functional blocks)`);
  }
}
const duties = MODULES.find(m => m.id === 'start').topics.find(t => t.id === 'duties');
const elective = duties.blocks.findIndex(b => b.t === 'h' && b.text === 'Elective OT');
assert.ok(elective >= 0 && duties.blocks[elective + 1].t === 'list');
assert.ok(MODULES.find(m => m.id === 'preop').topics.some(t => t.blocks.some(b => b.t === 'details')));
assert.equal(MODULES.length, 9);
assert.equal(MODULES.flatMap(m => m.topics).length, 48);
assert.equal(opened.length, 25);
assert.ok(count(after).warn <= 15);
console.log(JSON.stringify({ before: count(before), after: count(after), opened, overTwo }, null, 2));
