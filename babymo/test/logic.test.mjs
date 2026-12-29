// Unit tests for js/logic.js, with questions in the shared bank's format. Run: node babymo/test/logic.test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as L from '../js/logic.js';
import { resolvePaper, clean } from '../../qbank/js/bank.js';
import * as P from '../js/portal/logic.js';
import { sampleData, SAMPLE_FORMS } from '../js/portal/sample.js';
import { NEW_SECTIONS_ON } from '../js/flags.js';

let n = 0;
const t = (name, fn) => { try { fn(); n++; } catch (e) { console.error('FAIL', name, '\n', e.message); process.exitCode = 1; } };
// a ready bank question as resolvePaper() gives it (must and level come from the paper)
const q = (o = {}) => ({ ...clean({ id: 'qa', stem: 'Which?', options: ['one', 'two', 'three', 'four'], answer: 1, status: 'active', topics: ['Airway'], ...o }), must: !!o.must, level: o.level || 'standard' });

t('drawTest takes at most count, no repeats, snapshots each question', () => {
  const pool = ['1', '5', '6'].map(id => q({ id }));
  const d = L.drawTest(pool, { count: 2 });
  assert.equal(d.length, 2); assert.equal(new Set(d.map(x => x.qid)).size, 2);
  assert.ok(d.every(x => ['1', '5', '6'].includes(x.qid)));
  assert.equal(L.drawTest(pool, { count: 20 }).length, 3);
  assert.ok(d.every(x => x.picked === null));
  assert.deepEqual(Object.keys(d[0]).sort(), ['answer', 'explain', 'image', 'options', 'picked', 'qid', 'stem', 'topic']);
  assert.equal(d[0].topic, 'Airway');
});
t('drawTest copies, so a later change to the bank does not change a drawn sitting', () => {
  const src = q({ id: 'x', options: ['a', 'b', 'c'] }), d = L.drawTest([src], { count: 1 });
  src.options.push('d'); src.stem = 'changed';
  assert.deepEqual(d[0].options, ['a', 'b', 'c']); assert.equal(d[0].stem, 'Which?');
});
t('2 to 6 choices are fine; broken questions are never drawn', () => {
  const pool = [q({ id: 'two', options: ['yes', 'no'], answer: 0 }), q({ id: 'six', options: ['a', 'b', 'c', 'd', 'e', 'f'], answer: 5 }), { id: 'bad', stem: 'x', options: ['a'], answer: 0 }, { ...q({ id: 'noans' }), answer: -1 }];
  const ids = L.drawTest(pool, { count: 10 }).map(x => x.qid).sort();
  assert.deepEqual(ids, ['six', 'two']);
  assert.equal(L.drawTest(pool, { count: 10 }).find(x => x.qid === 'six').options.length, 6);
});
t('every sitting has all must-ask questions and the set number of hard ones', () => {
  const pool = [
    ...Array.from({ length: 3 }, (_, i) => q({ id: 'm' + i, must: true })),
    ...Array.from({ length: 6 }, (_, i) => q({ id: 'h' + i, level: 'hard' })),
    ...Array.from({ length: 30 }, (_, i) => q({ id: 's' + i })),
  ];
  for (let k = 0; k < 40; k++) {
    const ids = L.drawTest(pool, { count: 20, hardCount: 4 }).map(x => x.qid);
    assert.equal(ids.length, 20); assert.equal(new Set(ids).size, 20);
    for (const m of ['m0', 'm1', 'm2']) assert.ok(ids.includes(m), 'must-ask missing');
    assert.equal(ids.filter(i => i.startsWith('h')).length, 4);
  }
});
t('draw copes with too many must-ask, too few hard, and a small pool', () => {
  const musts = Array.from({ length: 25 }, (_, i) => q({ id: 'm' + i, must: true }));
  assert.equal(L.drawTest(musts, { count: 20, hardCount: 4 }).length, 20);
  const few = [q({ id: 'a' }), q({ id: 'b', level: 'hard' }), q({ id: 'c' })];
  const d = L.drawTest(few, { count: 20, hardCount: 4 });
  assert.equal(d.length, 3); assert.ok(d.some(x => x.qid === 'b'));
  const mix = [...Array.from({ length: 5 }, (_, i) => q({ id: 'h' + i, level: 'hard' })), q({ id: 's1' })];
  assert.equal(L.drawTest(mix, { count: 6, hardCount: 1 }).length, 6);   // standard ran out: leftover hard fill the sitting
  assert.equal(L.drawTest(mix, { count: 3, hardCount: 0 }).filter(x => x.qid === 's1').length, 1);
});
t('the real paper: only ready questions, must-ask from the paper, a full sitting draws every must-ask one', () => {
  const root = new URL('../../qbank/', import.meta.url);
  const bank = JSON.parse(fs.readFileSync(new URL('bank/questions.json', root), 'utf8'));
  const paper = JSON.parse(fs.readFileSync(new URL('papers/babymo.json', root), 'utf8'));
  const { pool, settings } = resolvePaper(paper, bank.questions);
  assert.ok(pool.length > 0); assert.ok(pool.every(x => x.status === 'active'));
  const st = L.effectiveSettings({ ...settings, title: paper.title }, null);
  const d = L.drawTest(pool, st), ids = d.map(x => x.qid);
  assert.equal(d.length, Math.min(paper.count, pool.length));
  for (const m of paper.must.filter(id => pool.some(p => p.id === id))) assert.ok(ids.includes(m));
  const byId = new Map(bank.questions.map(x => [x.id, x]));
  for (const it of d) { assert.equal(it.stem, byId.get(it.qid).stem); assert.equal(it.answer, byId.get(it.qid).answer); }
});
t('effectiveSettings: the paper first, then what faculty saved in Firebase', () => {
  const paper = { count: 20, passMark: 80, minutes: 20, maxAttempts: 2, hardCount: 4, title: 'Baby MO Test' };
  const a = L.effectiveSettings(paper, null);
  assert.deepEqual(a, { title: 'Baby MO Test', count: 20, passMark: 80, minutes: 20, maxAttempts: 2, hardCount: 4, review: 'marks', cohort: '', intro: '' });
  const b = L.effectiveSettings(paper, { count: 5, passMark: 60, minutes: 10, review: 'full', cohort: 'Oct', intro: 'Hi', maxAttempts: 3 });
  assert.equal(b.count, 5); assert.equal(b.passMark, 60); assert.equal(b.minutes, 10); assert.equal(b.review, 'full'); assert.equal(b.maxAttempts, 3); assert.equal(b.hardCount, 4);
  assert.equal(L.effectiveSettings(paper, { review: 'weird', count: '7' }).review, 'marks');
  assert.equal(L.effectiveSettings(paper, { count: '7' }).count, 20, 'only whole numbers override');
  assert.equal(L.effectiveSettings({}, null).count, 20, 'defaults when the paper has none');
});
t('passCount and paperSummary', () => {
  assert.equal(L.passCount(14, 80), 12); assert.equal(L.passCount(20, 80), 16); assert.equal(L.passCount(15, 80), 12);
  const s = L.paperSummary([q({ id: '1', must: true }), q({ id: '2', level: 'hard' }), q({ id: '3' })], { count: 20, hardCount: 4 });
  assert.deepEqual(s, { ready: 3, must: 1, hard: 1, perSitting: 3, short: 17, mustFit: true, hardShort: 3 });
});
t('attemptKey: same name and cohort = same person', () => {
  assert.equal(L.attemptKey('Oct 2026 intake', 'Dr  Tan, Wei'), 'oct2026intake__drtanwei');
  assert.equal(L.attemptKey('', 'A'), 'general__a');
  assert.equal(L.attemptKey('X', 'dr tan wei'), L.attemptKey('x', 'DR TAN WEI'));
});
t('shuffle keeps the same items and respects the rng', () => {
  const a = [1, 2, 3, 4, 5, 6];
  assert.deepEqual(L.shuffle(a, () => 0.5).sort(), a); assert.deepEqual(a, [1, 2, 3, 4, 5, 6]);
});
t('marking and passing at 80%', () => {
  const items = Array.from({ length: 20 }, (_, i) => ({ qid: i, answer: 0, picked: i < 16 ? 0 : i < 18 ? 1 : null }));
  assert.deepEqual(L.mark(items), { score: 16, total: 20 });
  assert.equal(L.summarise({ items, settings: { passMark: 80 } }).pass, true);
  assert.equal(L.summarise({ items: items.map((x, i) => (i === 0 ? { ...x, picked: 3 } : x)), settings: { passMark: 80 } }).pass, false);
  assert.equal(L.summarise({ items: [], settings: {} }).pass, false);
  assert.equal(L.summarise({ items, settings: { passMark: 80 } }).answered, 18);
});
t('pass mark works for 15 questions (80% = 12)', () => {
  const mk = k => ({ items: Array.from({ length: 15 }, (_, i) => ({ answer: 0, picked: i < k ? 0 : 1 })), settings: { passMark: 80 } });
  assert.equal(L.summarise(mk(12)).pass, true); assert.equal(L.summarise(mk(11)).pass, false);
});
t('timer counts down from the saved start and never goes below 0', () => {
  assert.equal(L.secondsLeft(1000, 20, 1000), 1200); assert.equal(L.secondsLeft(1000, 20, 1000 + 600000), 600);
  assert.equal(L.secondsLeft(1000, 20, 1000 + 99999999), 0); assert.equal(L.clock(75), '1:15'); assert.equal(L.clock(0), '0:00');
  assert.equal(L.minutesTaken(30), 'under a minute'); assert.equal(L.minutesTaken(600), '10 min');
});
t('questionStats: lowest first, picks per choice (up to 6), Difficult only with 5 or more answers', () => {
  const att = (p1, p2) => ({ items: [{ qid: 'a', stem: 'A', options: ['x', 'y'], answer: 0, picked: p1 }, { qid: 'b', stem: 'B', options: ['1', '2', '3', '4', '5', '6'], answer: 1, picked: p2 }] });
  const s = L.questionStats([att(0, 0), att(0, null), att(0, 5)]);
  assert.equal(s[0].qid, 'b'); assert.equal(s[0].pct, 0); assert.equal(s[0].skipped, 1); assert.deepEqual(s[0].picks, [1, 0, 0, 0, 0, 1]); assert.equal(s[1].pct, 100);
  assert.equal(L.isDifficult(s[0]), false, 'only 3 answers');
  const five = L.questionStats(Array.from({ length: 5 }, () => att(1, 1)));
  assert.equal(L.isDifficult(five.find(x => x.qid === 'a')), true); assert.equal(L.isDifficult(five.find(x => x.qid === 'b')), false);
});
t('topicStats: weakest first, several topics per question', () => {
  const s = L.topicStats([{ items: [{ topic: 'Airway; Drugs', answer: 0, picked: 0 }, { topic: 'Drugs', answer: 0, picked: 1 }, { topic: '', answer: 0, picked: 0 }] }]);
  assert.deepEqual(s.map(x => [x.topic, x.n, x.pct]), [['Drugs', 2, 50], ['Airway', 1, 100], ['(no topic)', 1, 100]]);
});
t('people: one row per person, best score, attempts used, needs help', () => {
  const att = (name, k, at, cohort = 'Oct') => ({ id: name + at, name, cohort, submittedAt: at, settings: { passMark: 80 }, items: Array.from({ length: 5 }, (_, i) => ({ answer: 0, picked: i < k ? 0 : 1 })) });
  const rows = L.people([att('Dr A', 2, 1), att('dr a', 3, 2), att('Dr B', 5, 3), att('Dr C', 1, 4)], [{ key: 'oct__dra', n: 2 }, { key: 'oct__drc', n: 1 }], 2);
  const a = rows.find(r => r.key === 'oct__dra'), bb = rows.find(r => r.key === 'oct__drb'), c = rows.find(r => r.key === 'oct__drc');
  assert.equal(a.attempts.length, 2); assert.equal(a.best.score, 3); assert.equal(a.used, 2); assert.equal(a.needsHelp, true); assert.equal(a.left, 0);
  assert.equal(bb.pass, true); assert.equal(bb.needsHelp, false);
  assert.equal(c.needsHelp, false); assert.equal(c.left, 1);
  assert.equal(rows[0].key, 'oct__drc', 'most recent first');
});
t('attempt CSV guards formulas in names and has the attempt number', () => {
  const csv = L.attemptsToCSV([{ name: '=cmd()', attemptNo: 2, items: [{ answer: 0, picked: 0 }], settings: { passMark: 80 }, submittedAt: 0 }]);
  assert.ok(csv.startsWith('﻿')); assert.ok(csv.includes("'=cmd()")); assert.ok(csv.includes('Pass')); assert.match(csv, /,2,1,1,100,Pass/);
});
t('newId makes distinct ids', () => assert.equal(new Set(Array.from({ length: 200 }, L.newId)).size, 200));
t('letters go up to F', () => assert.deepEqual(L.LETTERS, ['A', 'B', 'C', 'D', 'E', 'F']));
t('anantf sign-out is followed only for anantf (custom) sign-ins and only on a clear signed-out answer', () => {
  assert.equal(L.anantfSignedOut({ provider: 'custom', anonymous: false, status: 401, body: { error: 'signed-out' } }), true);
  for (const provider of ['google.com', 'anonymous', 'password', undefined]) {
    assert.equal(L.anantfSignedOut({ provider, anonymous: false, status: 401, body: { error: 'signed-out' } }), false, String(provider));
  }
  assert.equal(L.anantfSignedOut({ provider: 'custom', anonymous: true, status: 401, body: { error: 'signed-out' } }), false, 'an MO login');
  for (const [status, body] of [[0, null], [403, { error: 'no-tag' }], [503, { error: 'firebase-unavailable' }], [401, null], [200, { token: 't' }]]) {
    assert.equal(L.anantfSignedOut({ provider: 'custom', anonymous: false, status, body }), false, `${status}`);
  }
});
t('anantf follow: a different person (or no tag) at anantf signs out an anantf-made sign-in; nothing else does', () => {
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const tok = uid => `${b64({ alg: 'RS256' })}.${b64({ uid })}.sig`;
  const v = (status, body, extra = {}) => L.anantfFollowVerdict({ provider: 'custom', anonymous: false, uid: 'u-ana', status, body, ...extra });
  assert.equal(L.tokenUid(tok('u-ana')), 'u-ana');
  assert.equal(v(401, { error: 'signed-out' }), 'signed-out');
  assert.equal(v(200, { token: tok('u-ana') }), 'keep');
  assert.equal(v(200, { token: tok('u-ben') }), 'changed');
  assert.equal(v(403, { error: 'no-tag' }), 'changed');
  assert.equal(v(403, { error: 'cross-site' }), 'keep');
  assert.equal(v(0, null), 'keep');
  assert.equal(v(503, { error: 'firebase-unavailable' }), 'keep');
  assert.equal(v(200, { token: tok('u-ben') }, { provider: 'google.com' }), 'keep');
  assert.equal(v(403, { error: 'no-tag' }, { anonymous: true }), 'keep', 'an MO login');
  assert.match(L.anantfFollowMessage('signed-out'), /signed out of anantf\.com/);
  assert.match(L.anantfFollowMessage('changed'), /different account/);
  assert.match(L.anantfFollowMessage('changed'), /To come back/);   // a next step (review round 4)
  assert.doesNotMatch(L.anantfFollowMessage('changed'), /below/);   // the toast can show on screens with no buttons (review round 5)
  assert.match(L.anantfFollowMessage('changed'), /Faculty page/);
  assert.ok(L.anantfFollowMessage('changed').split(/\s+/).length <= 32);   // short enough to read in the toast
  assert.equal(L.anantfFollowMessage('keep'), '');
});
t('facultyPaintAllowed: a faculty screen (it has the faculty tabs) never paints once signed out', () => {
  assert.equal(L.facultyPaintAllowed(null, null), true);          // MO screens and the faculty gate
  assert.equal(L.facultyPaintAllowed('results', 'editor'), true);
  assert.equal(L.facultyPaintAllowed('results', null), false);    // results fetched before an anantf follow sign-out
  assert.equal(L.facultyPaintAllowed('people', ''), false);
});
// ---- Assessments, Morning CBDs, progress and the batch page ----
const form = {
  id: 'f', kind: 'dops', title: 'Made-up',
  groups: [{ id: 'g', title: 'G', steps: [{ id: 's1', text: 'one' }] },
    { id: 'e', title: 'Where to', either: [{ id: 'a', label: 'A', steps: [{ id: 'a1', text: 'a' }] }, { id: 'b', label: 'B', steps: [{ id: 'b1', text: 'b' }] }] }],
  ratings: [{ id: 'r', text: 'R' }], entrustment: { levels: ['x', 'y', 'z'] }, score: {}, feedback: ['Area'],
};
t('the new sections are off for the live app', () => assert.equal(NEW_SECTIONS_ON, false));
t('either-or: the choice is required, then only the chosen side', () => {
  const m = P.emptyMarks();
  assert.deepEqual(P.missing(form, m).map(x => x.key), ['step:s1', 'choice:e', 'entrust', 'score']);
  Object.assign(m, { choices: { e: 'b' }, answers: { s1: 'yes', b1: 'na' }, entrust: 1, score: 9 });
  assert.deepEqual(P.missing(form, m), []);
});
t('nothing is preselected; All yes fills only the steps that count', () => {
  const m = P.emptyMarks();
  assert.deepEqual([m.answers, m.choices, m.ratings, m.entrust, m.score], [{}, {}, {}, null, null]);
  assert.deepEqual(P.allYes(form, m).answers, { s1: 'yes' });
  assert.deepEqual(P.allYes(form, { ...m, choices: { e: 'a' } }).answers, { s1: 'yes', a1: 'yes' });
});
t('what is stored: the side not chosen is dropped, ratings are optional, no pass or fail', () => {
  const c = P.cleanMarks(form, { ...P.emptyMarks(), choices: { e: 'a' }, answers: { s1: 'no', a1: 'yes', b1: 'yes' }, ratings: { r: 3, zz: 1 }, entrust: 3, score: 2, feedback: { 0: ' note ', 5: 'x' }, comment: ' c ' });
  assert.deepEqual(c, { answers: { s1: 'no', a1: 'yes' }, choices: { e: 'a' }, ratings: { r: 3 }, entrust: 3, score: 2, feedback: { 0: 'note' }, comment: 'c' });
  assert.ok(!('pass' in c));
  assert.ok(P.sameMarks(c, { ...c, answers: { a1: 'yes', s1: 'no' } }));
  assert.ok(!P.sameMarks(c, { ...c, entrust: 2 }));
});
t('score bands come from the form; without them the number stands alone', () => {
  const banded = { score: { bands: [{ label: 'Low', min: 1, max: 2 }, { label: 'High', min: 8, max: 9 }] } };
  assert.equal(P.scoreText(banded, 9), '9 of 9 (High)');
  assert.equal(P.scoreText(banded, 5), '5 of 9');           // a number no band covers is not guessed
  for (const f of [{ score: {} }, {}, { score: { bands: [] } }, { score: { bands: [{ label: 'No limits' }] } }]) for (let n2 = 1; n2 <= 9; n2++) assert.equal(P.scoreText(f, n2), `${n2} of 9`);
});
t('a request: 15 minutes, one use, never your own', () => {
  const now = 1e12, r = { moEmail: 'mo@example.com', status: 'open', createdAt: now - 14 * 60000 };
  assert.equal(P.requestState(r, 's@example.com', now), 'open');
  assert.equal(P.requestState(r, 'mo@example.com', now), 'own');
  assert.equal(P.requestState(r, 's@example.com', now + 60000), 'expired');
  assert.equal(P.requestState({ ...r, status: 'used' }, 's@example.com', now), 'used');
  assert.equal(P.requestState({ ...r, status: 'cancelled' }, 's@example.com', now), 'cancelled');
  const tokens = new Set(Array.from({ length: 200 }, () => P.newToken()));
  assert.equal(tokens.size, 200); for (const k of tokens) assert.match(k, /^[A-Za-z0-9_-]{32}$/);
});
t('a CBD session is the same only while nobody has changed it', () => {
  const a = { leaderEmail: 'a@example.com', done: false, updatedAt: 1 };
  assert.equal(P.sameSession(null, undefined), true); assert.equal(P.sameSession(a, { ...a }), true);
  for (const b of [null, { ...a, done: true }, { ...a, leaderEmail: 'b@example.com' }, { ...a, updatedAt: 2 }]) assert.equal(P.sameSession(a, b), false);
  assert.equal(P.sameSession(undefined, a), false);
  const s = { ...a, stamp: 'x' };   // the stamp names the write, so what was written can be matched before its time is known
  assert.equal(P.sameSession({ ...s, updatedAt: undefined }, s), true);
  assert.equal(P.sameSession(s, { ...s, stamp: 'y' }), false);
});
t('day N of 30', () => {
  const now = new Date(2027, 0, 1, 12);
  assert.equal(P.dayOf('2027-01-01', now), 1); assert.equal(P.dayOf('2026-12-21', now), 12); assert.equal(P.dayOf('', now), null);
  assert.equal(P.dayText(12), 'Day 12 of 30'); assert.equal(P.dayText(31), 'Past day 30'); assert.equal(P.dayText(0), 'Not started yet');
});
t('the samples: four DOPS, one Mini-CEX, five cases, five fictional MOs with mixed progress', () => {
  const d = sampleData();
  assert.deepEqual(['dops', 'minicex', 'cbd'].map(k => SAMPLE_FORMS.filter(f => f.kind === k).length), [4, 1, 5]);
  assert.equal(SAMPLE_FORMS.find(f => f.kind === 'minicex').feedback.length, 10);
  assert.equal(d.mos.length, 5);
  for (const m of d.mos) { assert.match(m.name, /^Dr Sample /); assert.match(m.email, /@example\.com$/); }
  const done = d.mos.map(m => { const p = P.progress(d.forms, m, Object.values(d.signoffs), Object.values(d.attendance)); return `${p.aDone}/${p.cDone}`; });
  assert.equal(new Set(done).size, 5);
});
t('a case in parts: numbering runs on, plain text still works, only embedded pictures are kept', () => {
  assert.deepEqual(P.caseParts({ questions: ['a', 'b'] }), [{ before: '', first: 1, questions: [{ text: 'a', images: [] }, { text: 'b', images: [] }] }]);
  assert.deepEqual(P.caseParts({}), []);
  const ok = { src: 'data:image/png;base64,AAAA', label: 'x' };
  const p = P.caseParts({ questions: ['a', { text: 'b', before: 'then', images: [ok, { src: 'https://example.com/x.png' }, { src: 'data:image/svg+xml;base64,AAAA' }, null] }, 'c', { text: 'd', before: 'last' }] });
  assert.deepEqual(p.map(x => [x.before, x.first, x.questions.length]), [['', 1, 1], ['then', 2, 2], ['last', 4, 1]]);
  assert.deepEqual(p[1].questions[0].images, [ok]);
});
t('feedback areas: a name, or a name with a description; "All yes" only where there are steps', () => {
  assert.deepEqual([P.areaName('n'), P.areaHint('n'), P.areaName({ name: 'n', hint: 'h' }), P.areaHint({ name: 'n', hint: 'h' }), P.areaName(undefined)], ['n', '', 'n', 'h', '']);
  assert.deepEqual(SAMPLE_FORMS.filter(P.isAssessment).map(P.hasSteps), [true, true, true, true, false]);
  const csv = P.batchCSV([], [{ name: 'A', email: 'a@example.com', batch: 'b', start: '2026-12-01' }], [{ formId: 'f', moEmail: 'a@example.com', form: { title: 'T', feedback: [{ name: 'Area', hint: 'h' }] }, signedAt: 1, assessorName: 'S', feedback: { 0: 'x' } }], []);
  assert.ok(csv.includes('Area: x'));
});
t('do next, and needs attention is only about pace', () => {
  const d = sampleData(), mo = d.mos[1], p = P.progress(d.forms, mo, [], []);
  assert.equal(P.doNext(p, null).kind, 'assessment'); assert.equal(P.doNext(p, { id: 'r', formId: 'f' }).kind, 'request');
  assert.equal(P.needsAttention(p, 1), false); assert.equal(P.needsAttention(p, 20), true); assert.equal(P.needsAttention(p, null), false);
});
t('batch CSV: BOM, quoting, and no cell can start a formula', () => {
  const d = sampleData();
  const mos = [{ ...d.mos[0], name: '=HYPERLINK("x")', batch: '+b', email: '@evil' }];
  const sig = { formId: 'sample-dops-1', moEmail: '@evil', form: { title: '-title', feedback: ['=area'] }, signedAt: 1, assessorName: '@name', entrust: 1, score: null, feedback: { 0: 'x' }, comment: '=1+1, "two"\nlines' };
  const csv = P.batchCSV(d.forms, mos, [sig], []);
  assert.ok(csv.startsWith('\uFEFF'));
  for (const cell of ["\"'=HYPERLINK(\"\"x\"\")\"", "'+b", "'@evil", "'-title", "'@name", "\"'=1+1, \"\"two\"\"\nlines\"", "'=area: x"]) assert.ok(csv.includes(cell), cell + ' in ' + csv);
  assert.doesNotMatch(csv.slice(1), /(^|,|\r\n)"?[=+\-@]/);
  assert.ok(P.batchCSV(d.forms, [d.mos[1]], [], []).includes(d.mos[1].email), 'an MO with nothing still has a row');
});
console.log(`logic: ${n} tests ok`);
