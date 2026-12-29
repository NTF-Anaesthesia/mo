// Browser test of the Baby MO test in local (demo) mode with the REAL question bank (../qbank/), at phone size, with an
// axe accessibility check on every screen (and a desktop pass at the end).
// Run from the repo root (files are served from this checkout by route; no server):
//   node babymo/test/e2e.mjs            SHOTS=<dir> also saves phone screenshots of every main screen
//   COLOR_SCHEME=dark runs it with the phone set to dark
const { chromium } = await import(process.env.PLAYWRIGHT_PATH || '/opt/node22/lib/node_modules/playwright/index.mjs');
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { resolvePaper } from '../../qbank/js/bank.js';

const AXE = process.env.AXE_PATH || new URL('./vendor/axe.min.js', import.meta.url).pathname;
const root = new URL('../../', import.meta.url).pathname;
const BASE = 'https://anantf.com/babymo/';
const SHOTS = process.env.SHOTS;
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', json: 'application/json', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };

// the real bank and paper, to know the right answers and check the snapshots
const BANK = JSON.parse(fs.readFileSync(path.join(root, 'qbank/bank/questions.json'), 'utf8'));
const PAPER = JSON.parse(fs.readFileSync(path.join(root, 'qbank/papers/babymo.json'), 'utf8'));
const { pool: POOL, all: ALL } = resolvePaper(PAPER, BANK.questions);
const N = Math.min(PAPER.count, POOL.length);
const answerFor = stem => { const q = POOL.find(x => x.stem.replace(/\s+/g, ' ').trim() === stem.replace(/\s+/g, ' ').trim()); assert.ok(q, 'stem not in the paper: ' + stem.slice(0, 60)); return q; };

const exe = process.env.CHROMIUM_PATH || (fs.existsSync('/opt/pw-browsers/chromium') && !fs.statSync('/opt/pw-browsers/chromium').isDirectory() ? '/opt/pw-browsers/chromium' : null);
const b = await chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {});
// COLOR_SCHEME=dark: the same run with the phone set to dark (the app stays in its light look)
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block', acceptDownloads: true, colorScheme: process.env.COLOR_SCHEME || 'light' });
ctx._serve = async route => {
  const u = new URL(route.request().url());
  let rel = decodeURIComponent(u.pathname).replace(/^\//, '');
  if (rel.endsWith('/')) rel += 'index.html';
  const f = path.join(root, rel);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return route.fulfill({ status: 404, body: 'not found' });
  await route.fulfill({ status: 200, contentType: MIME[f.split('.').pop()] || 'application/octet-stream', body: fs.readFileSync(f) });
};
await ctx.route(/^https:\/\/(www\.)?anantf\.com\//, ctx._serve);
await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
const errors = [];
const watch = p => { p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); }); };
// The screen showing. App core's router keeps the screens under the top one in the page (hidden, for an instant Back),
// so every in-screen selector looks only inside the top screen; the bar (the test's session buttons), the tab bar,
// sheets and toasts are once per page. patch() makes a page's selector methods do that ('#app' and 'main' are the top
// screen).
const TOP = '.ui-screen.is-top';
const GLOBAL = /^(dialog|body|html|:is|text=|#(bar|bar-[\w-]+|tabbar|leave|qpill|timer|flag|progress|submit|nav-finish|check-sum|announce)(?![\w-])|\.ui-|\.bm-(dot|navgrid)|\[data-(goto|yes|no)(?![\w-]))/;
const Q = sel => sel.split(/,(?![^(]*\))/).map(x => x.trim()).map(x => x === 'main' || x === '#app' ? TOP : /^(main|#app) /.test(x) ? TOP + x.slice(x.indexOf(' ')) : GLOBAL.test(x) ? x : `${TOP} ${x}`).join(', ');
function patch(p) {
  watch(p);
  p.setDefaultTimeout(10_000);   // a stuck step fails in seconds, not 30
  for (const k of ['click', 'tap', 'dblclick', 'fill', 'getAttribute', 'inputValue', 'textContent', 'locator', 'isVisible', 'waitForSelector']) { const f = p[k].bind(p); p[k] = (sel, ...a) => f(Q(sel), ...a); }
  return p;
}
let page = patch(await ctx.newPage());

const shot = async name => { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await page.evaluate(() => document.querySelector('.ui-toasts')?.replaceChildren()); await page.waitForTimeout(300); await page.screenshot({ path: path.join(SHOTS, `${name}.png`) }); } };
const axe = async label => {
  if (!fs.existsSync(AXE)) return;
  if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ path: AXE });
  await page.waitForTimeout(300);   // let entrance animations finish (axe reads colours mid-fade otherwise)
  const r = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }));
  const bad = r.violations.filter(v => ['serious', 'critical'].includes(v.impact));
  assert.equal(bad.length, 0, `axe (${label}): ` + bad.map(v => v.id + ' ' + v.nodes[0]?.target + ' ' + v.nodes[0]?.failureSummary?.slice(0, 160)).join('; '));
};
// { own: true }: the step runs in a page of its own, so a failure is reported and the next step still runs
const step = async (name, fn, { own = false } = {}) => { try { await fn(); console.log('ok  ', name); } catch (e) { console.error('FAIL', name, '\n', e.message); if (SHOTS) await shot('fail-' + name.replace(/\W+/g, '-')).catch(() => {}); process.exitCode = 1; if (!own) throw e; } };
// every visible direct child of the matching element sits on one line (same vertical centre, give or take): rows of buttons must not wrap on a phone
const oneRow = async sel => {
  const found = await page.locator(sel).count(); assert.ok(found > 0, 'nothing matches ' + sel);
  const bad = await page.evaluate(s => [...document.querySelectorAll(s)].filter(el => { const k = [...el.children].filter(c => c.offsetParent && c.tagName !== 'LEGEND'); return k.length > 1 && (() => { const m = k.map(c => { const r = c.getBoundingClientRect(); return r.top + r.height / 2; }); return Math.max(...m) - Math.min(...m) > 12; })(); }).map(el => el.className || el.id), sel);
  assert.deepEqual(bad, [], `wraps onto a second line at phone width: ${sel}`);
};
const noSideScroll = async () => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.querySelector('#app').scrollWidth <= document.querySelector('#app').clientWidth + 1), true, 'the page scrolls sideways');
const text = sel => page.locator(sel).first().innerText();
// the test's session bar: Leave, the question pill, the timer and the flag sit on one line
const sessionOneRow = async () => {
  const m = await page.evaluate(() => ['#leave', '#qpill', '#timer', '#flag'].map(s => { const r = document.querySelector(s).getBoundingClientRect(); return r.top + r.height / 2; }));
  assert.ok(Math.max(...m) - Math.min(...m) <= 12, 'the session bar wraps onto a second line: ' + m.join(', '));
};
const sheetGone = () => page.locator('dialog.ui-sheet').waitFor({ state: 'detached' });
const stem = async () => (await text('#stem')).trim();
const startAs = async (name, pass) => { await page.goto(BASE + '?demo'); await page.locator('#f-name').waitFor(); await page.fill('#f-name', name); await page.fill('#f-pass', pass); await page.click('#start-go'); };
// Back returns to the list where they left it: scroll a list, open a row (it opens at the top), go back by the browser
// (Android's back gesture is the same) and by the bar's back button; the list is where it was both times.
const backKeepsPlace = async (label, { list, rows, n, opened }) => {
  for (const how of ['browser Back', 'the back button']) {
    await page.waitForTimeout(400);   // the screen's slide-in has ended
    await page.evaluate(([sel, k]) => { const el = document.querySelectorAll(sel)[k]; window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 300); }, [Q(rows), n]);
    await page.waitForTimeout(100);
    const y = await page.evaluate(() => window.scrollY);
    assert.ok(y > 200, `${label}: the list is long enough to scroll (${y})`);
    await page.locator(rows).nth(n).click(); await page.locator(opened).waitFor();
    assert.ok(await page.evaluate(() => window.scrollY) < 5, `${label}: an opened screen starts at the top`);
    // Back while the screen is still sliding in: the list comes back at its place all the same (app core rc.150)
    const sliding = await page.evaluate(() => document.getAnimations().some(a => a.playState === 'running'));
    assert.ok(sliding, `${label}: Back comes while the screen still slides in`);
    if (how === 'browser Back') await page.goBack(); else await page.evaluate(() => document.querySelector('.ui-bar .ui-back').click());   // in place (a click scrolls first)
    await page.locator(list).waitFor(); await page.waitForTimeout(100);
    const now = await page.evaluate(() => window.scrollY);
    assert.ok(Math.abs(now - y) <= 2, `${label}, by ${how}: back at ${y}, not ${now}`);
  }
};
const submitNow = async () => { await page.click('#qpill'); await page.click('#nav-finish'); await page.locator('#submit').waitFor(); await page.click('#submit'); await page.locator('#score').waitFor(); };

try {
  // ================= an MO sits the test =================
  await step('start page; a wrong passphrase is refused', async () => {
    await page.goto(BASE + '?demo'); await page.locator('#f-name').waitFor();
    assert.match(await text('h1'), /Baby MO test/); assert.equal(await page.locator('#tabbar').isHidden(), true);
    await shot('01-start'); await axe('start'); await noSideScroll();
    await page.fill('#f-name', 'Dr Test Person'); await page.fill('#f-pass', 'nope'); await page.click('#start-go');
    await page.locator('#start-err:not([hidden])').waitFor(); assert.match(await text('#start-err'), /passphrase is not right/);
  });
  await step('ready screen: real paper, pass mark and attempts', async () => {
    await page.fill('#f-pass', 'demo'); await page.click('#start-go');
    await page.locator('#go').waitFor();
    assert.equal(await text('#ready-sum'), `${N} questions · ${PAPER.minutes} minutes · pass ${PAPER.passMark}% · attempt 1 of 2`);
    assert.doesNotMatch(await text('#app'), /must/i, 'must-ask is not mentioned to MOs');
    await shot('02-ready'); await axe('ready'); await oneRow('.app-toolbar-inner');
  });
  await step('the test: answer, flag, reload resumes, back and clear', async () => {
    await page.click('#go'); await page.locator('#stem').waitFor();
    assert.equal(await text('#qpill'), `Q 1/${N}`);
    assert.equal(await page.getAttribute('#prev', 'aria-disabled'), 'true');
    assert.equal(await page.locator('#tabbar').isHidden(), true, 'no tab bar during a test');
    const n0 = await page.locator('.app-choice').count(); assert.ok(n0 >= 2 && n0 <= 6);
    assert.equal(await page.getByRole('button', { name: /^A, \S/ }).count(), 1, 'accessible name is "A, <choice>"');
    await page.locator('.app-choice').nth(0).click();
    assert.equal(await page.getAttribute('.app-choice >> nth=0', 'aria-pressed'), 'true');
    await page.click('#flag'); assert.equal(await page.getAttribute('#flag', 'aria-pressed'), 'true');
    await shot('03-question'); await axe('question'); await sessionOneRow(); await oneRow('.app-toolbar-inner'); await noSideScroll();
    const s1 = await stem();
    await page.reload(); await page.locator('#stem').waitFor();       // reload mid-test: same place, answer kept, clock still running
    assert.equal(await stem(), s1); assert.equal(await page.locator('.app-choice[aria-pressed=true]').count(), 1);
    assert.match(await text('#timer'), /^\d{1,2}:\d\d$/);
    await page.click('#next'); assert.equal(await text('#qpill'), `Q 2/${N}`);
    await page.click('#prev'); assert.equal(await stem(), s1);
    await page.click('#clear'); assert.equal(await page.locator('.app-choice[aria-pressed=true]').count(), 0);
    await page.click('#timer'); assert.equal(await text('#timer'), 'Show timer'); await page.click('#timer'); assert.match(await text('#timer'), /^\d/);
  });
  await step('navigator sheet; back button closes a sheet; check sheet lists blanks and flags', async () => {
    await page.click('#qpill'); await page.locator('.bm-navgrid').waitFor();
    assert.equal(await page.locator('.bm-dot').count(), N); assert.equal(await page.locator('.bm-dot.is-flag').count(), 1); assert.equal(await page.locator('.bm-dot.is-cur').count(), 1);
    await shot('04-navigator'); await axe('navigator');
    await page.goBack(); await sheetGone(); assert.equal(await text('#qpill'), `Q 1/${N}`, 'back closed the sheet and stayed in the test');
    await page.click('#qpill'); await page.click(`.bm-dot >> nth=${N - 1}`); await sheetGone();
    assert.equal(await text('#qpill'), `Q ${N}/${N}`); await page.locator('#finish').waitFor();
    await page.click('#finish'); await page.locator('#submit').waitFor();
    assert.match(await text('#check-sum'), new RegExp(`${N} unanswered questions · 1 flagged`));
    await shot('05-check'); await axe('check');
    await page.click('[data-goto="0"]'); await sheetGone(); assert.equal(await text('#qpill'), `Q 1/${N}`);
  });
  await step('leaving keeps the answers; the start page offers Resume', async () => {
    await page.goBack(); await page.waitForTimeout(300); await page.locator('#stem').waitFor();
    assert.match(page.url(), /#\/test$/, 'the back button does not leave a test by accident');
    await page.click('#leave'); await page.locator('dialog.ui-sheet [data-no]').waitFor(); await page.click('dialog.ui-sheet [data-no]'); await sheetGone();
    await page.click('#leave'); await page.click('dialog.ui-sheet [data-yes]');
    await page.locator('#resume').waitFor(); assert.match(await text('#resume'), /Question 1 of/);
    await shot('06-resume'); await axe('resume');
    await page.click('#resume-go'); await page.locator('#stem').waitFor();
  });
  let sat;
  await step('answer every question correctly and submit: pass, saved, snapshot stored', async () => {
    for (let i = 0; i < N; i++) {
      const q = answerFor(await stem());
      await page.locator('.app-choice').nth(q.answer).click();
      if (i < N - 1) await page.click('#next');
    }
    await page.click('#finish'); assert.match(await text('#check-sum'), /Every question is answered · 1 flagged/);
    await page.click('#submit'); await page.locator('#score').waitFor();
    assert.match(await text('.bm-verdict'), /Pass/); assert.match(await text('#score'), new RegExp(`${N} of ${N} right`));
    await page.locator('#saved.ok').waitFor(); assert.match(await text('#saved'), /Saved/i);
    await shot('07-result'); await axe('result'); await oneRow('.app-toolbar-inner');
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('mo-outbox') || '[]').length), 0);
    sat = await page.evaluate(() => JSON.parse(localStorage.getItem('mo-local-v2')).attempts.at(-1));
    assert.equal(sat.items.length, N); assert.equal(sat.cohort, 'Demo cohort'); assert.equal(sat.attemptNo, 1);
    const ids = new Set(sat.items.map(i => i.qid)); assert.equal(ids.size, N);
    for (const it of sat.items) {
      const q = POOL.find(x => x.id === it.qid); assert.ok(q, 'snapshot qid is a ready bank id');
      assert.equal(it.stem, q.stem); assert.deepEqual(it.options, q.options); assert.equal(it.answer, q.answer);
      assert.deepEqual(Object.keys(it).sort(), ['answer', 'explain', 'options', 'picked', 'qid', 'stem', 'topic']);
    }
    for (const m of PAPER.must.filter(id => POOL.some(q => q.id === id))) assert.ok(ids.has(m), 'a must-ask question is missing: ' + m);
  });
  await step('full review: your answer against the right one, in words', async () => {
    await page.click('#answers a.app-row >> nth=0'); await page.locator('#stem').waitFor();
    assert.match(await text('.app-choice.is-correct'), /Correct/i);
    assert.equal(await page.getByText(/your answer, correct$/).count(), 1, 'the state is in words for screen readers');
    await shot('08-review'); await axe('review'); await oneRow('.app-toolbar-inner');
    await page.click('.app-toolbar a:has-text("Next")'); await page.locator('.app-kicker:has-text("Question 2 of")').waitFor();
    await page.goto(BASE + '?demo#/result'); await page.locator('#score').waitFor();
  });
  await step('back from a reviewed question keeps the place in the answers list', async () => {
    await backKeepsPlace('result', { list: '#answers', rows: '#answers a.app-row', n: 12, opened: '#stem' });
  });
  await step('the timer running out submits by itself', async () => {
    await page.click('#done'); await page.locator('#f-name').waitFor();
    await page.fill('#f-name', 'Slow Person'); await page.fill('#f-pass', 'demo'); await page.click('#start-go');
    await page.click('#go'); await page.locator('#stem').waitFor();
    await page.evaluate(m => { const a = JSON.parse(localStorage.getItem('mo-attempt')); a.startedAt -= (m + 1) * 60 * 1000; localStorage.setItem('mo-attempt', JSON.stringify(a)); }, PAPER.minutes);
    await page.reload(); await page.locator('#score').waitFor();
    assert.match(await text('#app'), /Time ran out/); assert.match(await text('#score'), new RegExp(`0 of ${N} right`)); assert.match(await text('.bm-verdict'), /Not yet/);
    await page.click('#done');
  });

  // ================= faculty =================
  await step('faculty sign in; Results by person', async () => {
    await page.goto(BASE + '?demo#/faculty'); await page.locator('#in').waitFor();
    await shot('09-faculty-signin'); await axe('faculty gate');
    await page.click('#in'); await page.locator('#byperson').waitFor();
    assert.equal(await page.locator('#tabbar .ui-tab').count(), 4); await oneRow('#tabbar');
    assert.equal(await page.getAttribute('#tabbar .ui-tab >> nth=0', 'aria-current'), 'page');
    assert.equal(await page.locator('#byperson li').count(), 2); assert.match(await text('#byperson'), /Dr Test Person/); assert.match(await text('#byperson'), /Slow Person/);
    assert.match(await text('#res-sum'), /2 sittings · 1 passed/);
    await shot('10-results-person'); await axe('results by person'); await oneRow('.app-segmented'); await noSideScroll();
  });
  await step('Results by question, its detail, by topic', async () => {
    await page.click('.app-seg:has-text("By question")'); await page.locator('#byquestion').waitFor();
    // one row per distinct question across every sitting (with more ready questions than a sitting holds, sittings differ)
    const seen = await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('mo-local-v2') || '{}'); return new Set((d.attempts || []).flatMap(a => (a.items || []).map(i => i.qid))).size; });
    assert.ok(seen >= N && seen <= POOL.length, `distinct questions ${seen}`);
    assert.equal(await page.locator('#byquestion li').count(), seen);
    await shot('11-results-question'); await axe('results by question');
    await backKeepsPlace('results by question', { list: '#byquestion', rows: '#byquestion a.app-row', n: Math.min(12, seen - 1), opened: '#picks' });
    await page.click('#byquestion .app-row >> nth=0'); await page.locator('#picks').waitFor();
    assert.match(await text('#picks'), /Answer/i); assert.match(await text('#picks'), /chose/);
    await shot('12-question-stats'); await axe('question stats');
    await page.goBack(); await page.locator('#byquestion').waitFor();
    await page.click('.app-seg:has-text("By topic")'); await page.locator('#bytopic').waitFor(); assert.match(await text('#bytopic'), /% right/);
    await shot('13-results-topic'); await axe('results by topic');
    await page.click('.app-seg:has-text("By person")'); await page.locator('#byperson').waitFor();
  });
  await step('a person: sittings, missed questions, give another attempt with Undo', async () => {
    await page.click('#byperson .app-row:has-text("Slow Person")'); await page.locator('#used').waitFor();
    assert.match(await text('#used'), /1 of 2/); assert.match(await text('#app'), new RegExp(`Missed in the latest sitting \\(${N}\\)`, 'i'));
    await shot('14-person'); await axe('person');
    await page.click('#grant'); await page.click('dialog.ui-sheet [data-yes]');
    await page.locator('#used:has-text("0 of 2")').waitFor();
    await page.locator('.ui-toast .ui-toast-action').click(); await page.locator('#used:has-text("1 of 2")').waitFor();
    await page.click('#app .app-list a.app-row >> nth=0'); await page.locator('#att-items').waitFor(); assert.equal(await page.locator('#att-items li').count(), N);
    await axe('attempt');
  });
  await step('Paper: read-only, ready and draft questions, Must and Hard badges, Suggest a change', async () => {
    await page.click('#tabbar .ui-tab:has-text("Paper")'); await page.locator('#paper-ready').waitFor();
    assert.equal(await page.locator('#paper-ready li').count(), POOL.length);
    assert.equal(await page.locator('#paper-drafts li').count(), ALL.length - POOL.length);
    assert.equal(await page.locator('#paper-ready .bm-must').count(), POOL.filter(q => q.must).length);
    assert.equal(await page.locator('#paper-ready .bm-hard').count(), POOL.filter(q => q.level === 'hard').length);
    assert.equal(await page.locator('#app input, #app textarea, #app [contenteditable]').count(), 0, 'nothing to edit');
    await shot('15-paper'); await axe('paper');
    await page.click('#paper-ready .app-row >> nth=0'); await page.locator('#suggest').waitFor();
    const q = answerFor(await stem());
    assert.match(await text('.app-choice.is-answer'), /Answer/i); assert.match(await text('.app-choice.is-answer'), new RegExp(q.options[q.answer].slice(0, 10).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.equal(await page.getAttribute('#suggest', 'href'), `https://anantf.com/qbank/#/q/${q.id}?suggest`);
    await shot('16-paper-question'); await axe('paper question');
    await page.goBack(); await page.locator('#paper-ready').waitFor();
  });
  await step('back from a paper question keeps the place in the paper', async () => {
    await backKeepsPlace('paper', { list: '#paper-ready', rows: '#paper-ready a.app-row', n: Math.min(15, POOL.length - 1), opened: '#suggest' });
  });
  await step('Settings: steppers, review mode, unsaved-changes guard, save', async () => {
    await page.click('#tabbar .ui-tab:has-text("Settings")'); await page.locator('#sf').waitFor();
    assert.equal(await text('#s-count'), String(PAPER.count)); assert.equal(await text('#s-pm'), String(PAPER.passMark)); assert.equal(await text('#s-min'), String(PAPER.minutes));
    await shot('17-settings'); await axe('settings'); await oneRow('.app-segmented'); await oneRow('.bm-stepper'); await oneRow('.bm-stepper-row'); await noSideScroll();
    // app core's About group at the end: the version, Check for updates, Not updating?, the About sheet; no Install row
    await page.locator('.ui-version').waitFor();
    const words = await text('main');
    for (const w of ['Version', 'Check for updates', 'Not updating?', 'Get latest', 'About this app']) assert.ok(words.includes(w), `Settings lack "${w}"`);
    assert.ok(!words.includes('Install this app'), 'no install row in Settings');
    assert.equal(await page.locator('#getlatest').count(), 0, "the old version rows are gone (app core's About group instead)");
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await shot('17b-settings-about'); await axe('settings, About'); await noSideScroll();
    await page.evaluate(() => document.querySelector('.ui-screen.is-top .ui-about-open').click());   // in place (a click scrolls first)
    await page.locator('dialog.ui-about-sheet[open]').waitFor(); assert.match(await text('dialog.ui-about-sheet'), /Baby MO test/);
    await shot('17c-about-sheet'); await axe('About sheet');
    await page.click('dialog.ui-about-sheet .about-close'); await page.locator('dialog.ui-about-sheet').waitFor({ state: 'detached' });
    assert.match(page.url(), /#\/faculty\/settings$/, 'still on Settings');
    await page.evaluate(() => scrollTo(0, 0));
    for (let i = 0; i < PAPER.count - 3; i++) await page.click('.bm-stepper:has(#s-count) [data-step="-1"]');
    assert.equal(await text('#s-count'), '3');
    await page.click('.bm-stepper:has(#s-min) [data-step="1"]'); assert.equal(await text('#s-min'), '25');
    await page.click('.app-seg:has-text("Right or wrong")');
    await page.fill('#s-cohort', 'Oct 2026'); await page.fill('#s-pass', 'newpass');
    await page.click('#tabbar .ui-tab:has-text("People")'); await page.locator('dialog.ui-sheet [data-no]').waitFor();
    assert.match(await text('dialog.ui-sheet'), /Leave without saving/);
    await page.click('dialog.ui-sheet [data-no]'); await sheetGone();
    assert.equal(await page.inputValue('#s-cohort'), 'Oct 2026', 'typed text kept'); assert.match(page.url(), /settings/);
    await page.fill('#s-pass', 'ab'); await page.click('#save'); await page.locator('#serr:not([hidden])').waitFor();
    await page.fill('#s-pass', 'newpass'); await page.click('#save'); await page.locator('.ui-toast:has-text("Settings saved")').waitFor();
    await page.locator('#sf').waitFor(); assert.equal(await text('#s-count'), '3'); assert.equal(await page.inputValue('#s-cohort'), 'Oct 2026');
    await page.click('#d-count'); assert.equal(await text('#s-count'), String(PAPER.count)); await page.click('.bm-stepper:has(#s-count) [data-step="-1"]');
    for (let i = 0; i < PAPER.count - 4; i++) await page.click('.bm-stepper:has(#s-count) [data-step="-1"]');
    await page.click('#save'); await page.locator('.ui-toast:has-text("Settings saved")').waitFor();
    const st = await page.evaluate(() => JSON.parse(localStorage.getItem('mo-local-v2')).settings);
    assert.equal(st.count, 3); assert.equal(st.minutes, 25); assert.equal(st.review, 'marks'); assert.equal(st.cohort, 'Oct 2026');
  });
  await step('People: approve and decline requests, change a role, add and remove', async () => {
    await page.evaluate(() => {   // two people have asked for access (in the real app they do this from the Faculty page)
      const d = JSON.parse(localStorage.getItem('mo-local-v2'));
      d.requests = [{ email: 'dr.new@example.com', name: 'Dr New', requestedAt: Date.now() }, { email: 'dr.no@example.com', name: 'Dr No', requestedAt: Date.now() - 1000 }];
      localStorage.setItem('mo-local-v2', JSON.stringify(d));
    });
    await page.goto(BASE + '?demo#/faculty/people'); await page.locator('#reqs').waitFor();
    assert.equal(await page.locator('#reqs li').count(), 2); await page.locator('#tabbar .app-tab-badge:has-text("2")').waitFor();
    await shot('18-people'); await axe('people'); await oneRow('#reqs .app-btn-row'); await oneRow('#tabbar');
    await page.click('[data-ap="dr.new@example.com"]');
    await page.locator('#mem li:has-text("dr.new@example.com")').waitFor(); assert.equal(await page.locator('#reqs li').count(), 1);
    await page.click('[data-dec="dr.no@example.com"]'); await page.click('dialog.ui-sheet [data-yes]');
    await page.locator('text=Nobody is waiting').waitFor(); assert.equal(await page.locator('#tabbar .app-tab-badge').count(), 0);
    await page.click('[data-member="dr.new@example.com"] .app-seg:has-text("Admin")'); await page.locator('.ui-toast:has-text("Now an admin")').waitFor();
    await oneRow('#mem .app-segmented');
    await page.fill('#m-email', 'dr.lee@example.com'); await page.fill('#m-name', 'Dr Lee'); await page.click('#mf button[type=submit]');
    await page.locator('#mem li:has-text("dr.lee@example.com")').waitFor();
    await page.click('[data-rm="dr.lee@example.com"]'); await page.click('dialog.ui-sheet [data-yes]');
    await page.locator('#mem li:has-text("dr.lee@example.com")').waitFor({ state: 'detached' });
  });
  await step('the new settings apply: 3 questions, 25 minutes, right-or-wrong review, cohort recorded', async () => {
    await startAs('Dr Third', 'newpass'); await page.locator('#go').waitFor();
    assert.match(await text('#ready-sum'), /^3 questions · 25 minutes · pass 80% · attempt 1 of 2$/);
    await page.click('#go'); await page.locator('#stem').waitFor();
    const ids = await page.evaluate(() => JSON.parse(localStorage.getItem('mo-attempt')).items.map(i => i.qid));
    assert.equal(ids.length, 3); for (const id of ids) assert.ok(PAPER.must.includes(id), 'with 4 must-ask questions and 3 places, all 3 are must-ask');
    await submitNow();
    assert.equal(await page.locator('#answers a.app-row').count(), 0, 'right-or-wrong review has no answers to open');
    assert.equal(await page.locator('#answers li').count(), 3);
    const c = await page.evaluate(() => JSON.parse(localStorage.getItem('mo-local-v2')).attempts.at(-1).cohort); assert.equal(c, 'Oct 2026');
  });
  await step('two attempts: fail, try again, last attempt, then blocked', async () => {
    await page.click('#done'); await startAs('Retry Person', 'newpass'); await page.locator('#go').waitFor(); assert.match(await text('#ready-sum'), /attempt 1 of 2/);
    await page.click('#go'); await submitNow(); assert.match(await text('#app'), /Attempt 1 of 2\. You have 1 attempt left/);
    await shot('19-retry'); await axe('retry');
    await page.click('#again'); await page.locator('#go').waitFor(); assert.match(await text('#ready-sum'), /attempt 2 of 2/);
    await page.click('#go'); await submitNow(); assert.match(await text('#app'), /last attempt/); assert.equal(await page.locator('#again').count(), 0);
    await page.click('#done');
    await startAs('retry  PERSON', 'newpass'); await page.locator('#start-err:not([hidden])').waitFor(); assert.match(await text('#start-err'), /used all 2 of your attempts/);
  });
  await step('Needs help, then faculty give another attempt', async () => {
    await page.goto(BASE + '?demo#/faculty/results'); await page.locator('#needshelp').waitFor();
    assert.match(await text('#needshelp'), /Retry Person/);
    await page.click('#needshelp .app-row'); await page.locator('#grant').waitFor(); await page.click('#grant'); await page.click('dialog.ui-sheet [data-yes]');
    await page.locator('#used:has-text("1 of 2")').waitFor();
    await startAs('Retry Person', 'newpass'); await page.locator('#go').waitFor(); assert.match(await text('#ready-sum'), /attempt 2 of 2/);
    await page.click('#cancel'); await page.locator('#f-name').waitFor();
  });
  await step('a result left waiting from earlier is sent when the page opens', async () => {
    const before = await page.evaluate(() => JSON.parse(localStorage.getItem('mo-local-v2')).attempts.length);
    await page.evaluate(() => localStorage.setItem('mo-outbox', JSON.stringify([{ id: 'waiting1', uid: 'local', name: 'Dr Waiting', cohort: '', startedAt: 1, submittedAt: 2, durationSec: 5, items: [{ qid: 'x', stem: 'S', options: ['a', 'b', 'c'], answer: 0, topic: '', explain: '', picked: 0 }], settings: { count: 1, passMark: 80, minutes: 5 } }])));
    await page.reload(); await page.locator('#f-name').waitFor();
    await page.waitForFunction(b => JSON.parse(localStorage.getItem('mo-local-v2')).attempts.length === b + 1 && !JSON.parse(localStorage.getItem('mo-outbox') || '[]').length, before, { timeout: 10000 });
  });
  // App core keeps the screens under the one showing, so a tab opened again draws a second Settings with the same ids:
  // Save must send the values on the screen showing, not an older kept screen's form.
  await step('Settings opened a second time saves what it shows, not the older kept screen', async () => {
    await page.goto(BASE + '?demo#/faculty/settings'); await page.locator('#sf').waitFor();
    await page.click('#tabbar .ui-tab:has-text("People")'); await page.locator('#reqs, #mem').first().waitFor();
    await page.click('#tabbar .ui-tab:has-text("Settings")'); await page.locator('#sf').waitFor();
    assert.ok(await page.evaluate(() => document.querySelectorAll('form#sf').length) >= 2, 'the older Settings screen is still kept (the case under test)');
    const was = await page.inputValue('#s-cohort');
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('mo-local-v2')).settings.cohort);
    for (const c of ['Second screen', was]) {
      await page.fill('#s-cohort', c); await page.evaluate(() => document.querySelector('.ui-screen.is-top #save').click());   // in place (a click scrolls first)
      await page.locator('.ui-toast:has-text("Settings saved")').last().waitFor();
      await page.waitForFunction(c => JSON.parse(localStorage.getItem('mo-local-v2')).settings.cohort === c, c, { timeout: 3000 }).catch(() => {});
      assert.equal(await saved(), c, 'Save sent the values on the screen showing');
      await page.evaluate(() => document.querySelector('.ui-toasts')?.replaceChildren());
    }
  });
  await step('sign out from Settings returns to the faculty sign-in', async () => {
    // a fresh load: the same address again only re-routes, and the old Settings stays on top (with its own #signout)
    // until the new one has drawn (app core rc.151 on), so a click could land on the screen about to go
    await page.goto('about:blank'); await page.goto(BASE + '?demo#/faculty/settings'); await page.locator('#signout').waitFor();
    assert.match(await text('#app'), /demo@example.com/);
    await page.click('#signout'); await page.locator('#in').waitFor(); assert.equal(await page.locator('#tabbar').isHidden(), true);
  });
  await step('a save that ends after they moved to another tab never paints the old screen over it (Approve, Give another attempt, Settings Save)', async () => {
    // its own browser: the demo store waits localStorage T_SLOW_<call> ms in a call, so the save ends after the tab tap
    const sctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    await sctx.route(/^https:\/\/(www\.)?anantf\.com\//, async r => {
      if (!r.request().url().endsWith('/babymo/js/local.js')) return ctx._serve(r);
      let src = fs.readFileSync(path.join(root, 'babymo/js/local.js'), 'utf8');
      for (const n of ['approveRequest', 'grantAttempt', 'saveSettings']) {
        const at = src.indexOf(`export async function ${n}(`), open = src.indexOf('{', src.indexOf(')', at)) + 1;
        assert.ok(at >= 0, n + ' not in local.js');
        src = src.slice(0, open) + ` const ms = +(localStorage.getItem('T_SLOW_${n}') || 0); if (ms) await new Promise(r => setTimeout(r, ms));` + src.slice(open);
      }
      await r.fulfill({ status: 200, contentType: 'text/javascript', body: src });
    });
    await sctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    const p = patch(await sctx.newPage());
    const on = async (h1, hash, tab) => {
      await p.waitForTimeout(1500);   // the slow save has ended
      const s = await p.evaluate(() => ({ h1: document.querySelector('.ui-screen.is-top h1')?.textContent, hash: location.hash, tab: document.querySelector('#tabbar [aria-current]')?.textContent }));
      assert.match(s.h1, h1, JSON.stringify(s)); assert.equal(s.hash, hash); assert.match(s.tab, tab);
    };
    try {
      await p.goto(BASE + '?demo#/');
      await p.evaluate(() => {   // invented people only
        localStorage.setItem('mo-local-v2', JSON.stringify({
          attempts: [{ id: 'att-x', uid: 'local', name: 'Alex Example', cohort: 'C1', startedAt: 1, submittedAt: Date.now(), durationSec: 60, attemptNo: 1, items: [{ qid: 'qx', stem: 'An invented question', options: ['A', 'B', 'C', 'D'], answer: 0, picked: 1, topic: 'Airway', explain: '' }], settings: { count: 1, passMark: 80, minutes: 5 } }],
          attemptCounts: { c1__alexexample: 1 }, passphrase: 'demo', settings: { review: 'full', cohort: 'C1' },
          members: [{ email: 'demo@example.com', role: 'admin', name: 'Demo faculty' }], requests: [{ email: 'dr.wait@example.com', name: 'Dr Wait', requestedAt: Date.now() }],
        }));
        localStorage.setItem('mo-local-faculty', '1');
        localStorage.setItem('T_SLOW_approveRequest', '800'); localStorage.setItem('T_SLOW_grantAttempt', '800'); localStorage.setItem('T_SLOW_saveSettings', '800');
      });
      // a fresh load, never goto + reload: demo mode loads the new sections first, so the app starts after "load", and its
      // start rewriting the address can end a hash-only goto early; the reload then loads the start page again
      await p.goto('about:blank'); await p.goto(BASE + '?demo#/faculty/results'); await p.locator('#byperson').waitFor();
      await p.click('#tabbar .ui-tab:has-text("People")'); await p.locator('[data-ap]').waitFor();
      await p.click('[data-ap]'); await p.click('#tabbar .ui-tab:has-text("Results")');
      await on(/^Results/, '#/faculty/results', /Results/);
      assert.ok((await p.evaluate(() => JSON.parse(localStorage.getItem('mo-local-v2')).members)).some(m => m.email === 'dr.wait@example.com'), 'approved');
      await p.click('#byperson .app-row'); await p.locator('#grant').waitFor();
      await p.click('#grant'); await p.click('dialog.ui-sheet [data-yes]'); await p.locator('dialog.ui-sheet').waitFor({ state: 'detached' }); await p.click('#tabbar .ui-tab:has-text("People")');
      await on(/^People/, '#/faculty/people', /People/);
      await p.click('#tabbar .ui-tab:has-text("Settings")'); await p.locator('#sf').waitFor();
      await p.fill('#s-cohort', 'C2'); await p.click('#save'); await p.click('#tabbar .ui-tab:has-text("Results")');
      await p.click('dialog.ui-sheet [data-yes]');   // Leave without saving? (the save is still on its way)
      await on(/^Results/, '#/faculty/results', /Results/);
      assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('mo-local-v2')).settings.cohort), 'C2', 'saved');
    } finally { await sctx.close(); }
  });
  await step('a small real phone (320px, mobile viewport): sliding screens never zoom the page out; the test toolbar fits', async () => {
    // a mobile browser widens the layout to fit anything that sticks out (the pushed-in screen does, mid-slide) and stays zoomed out
    const mctx = await b.newContext({ viewport: { width: 320, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
    await mctx.route(/^https:\/\/(www\.)?anantf\.com\//, r => ctx._serve(r));
    await mctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    const p = patch(await mctx.newPage());
    try {
      await p.goto(BASE + '?demo'); await p.locator('#f-name').waitFor();
      await p.fill('#f-name', 'Small Phone'); await p.fill('#f-pass', 'demo'); await p.click('#start-go');
      await p.locator('#go').waitFor(); await p.waitForTimeout(400); await p.tap('#go');
      await p.locator('#stem').waitFor(); await p.tap('#next'); await p.waitForTimeout(400);
      const r = await p.evaluate(() => ({ w: innerWidth, right: Math.max(...[...document.querySelectorAll('.ui-screen.is-top .app-toolbar .app-btn')].map(e => e.getBoundingClientRect().right)) }));
      assert.equal(r.w, 320, 'the page was zoomed out to ' + r.w + 'px');
      assert.ok(r.right <= 320, 'a toolbar button sticks out past the screen edge: ' + r.right);
    } finally { await mctx.close(); }
  });
  // Back, Forward, tabs, reload, a shared link and the edge swipe (app core's router, from 7 Dec 2026). Each failed on
  // the Baby MO test's own router first. Each runs in a page of its own, signed in as demo faculty; bar buttons are
  // pressed in place (Playwright's click scrolls first).
  {
    const rctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
    await rctx.route(/^https:\/\/(www\.)?anantf\.com\//, r => ctx._serve(r));
    await rctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    // faculty signed in (the demo's flag), and attempts to list: set before any page script runs
    await rctx.addInitScript(() => { try { localStorage.setItem('mo-local-faculty', '1'); } catch { /* about:blank */ } });
    // 'main <sel>' means the screen on show: the old markup has one <main> in #view, the core shell a stack of screens
    const TOP = ':is(.ui-screen.is-top, #view > main)';
    const scoped = p => { watch(p); p.q = sel => sel.replace(/^main /, TOP + ' '); const loc = p.locator.bind(p); p.locator = sel => loc(p.q(sel)); p.setDefaultTimeout(10_000); return p; };
    let own = null;
    const fresh = async (c = rctx) => { await own?.close(); own = scoped(await c.newPage()); return own; };
    const y = p => p.evaluate(() => Math.round(window.scrollY));
    const settle = p => p.waitForTimeout(300);
    const barBack = p => p.evaluate(() => document.querySelector('.ui-bar .ui-back, .app-bar .app-back').click());
    const tabTap = (p, name) => p.evaluate(n => [...document.querySelectorAll('nav a')].find(a => a.textContent.trim().startsWith(n)).click(), name);
    const ROWS = 'main #paper-ready a.app-row';
    const openPaperQuestion = async (p, n = 15) => {
      await p.goto(BASE + '?demo#/faculty/paper'); await p.locator('main #paper-ready').waitFor(); await settle(p);
      await p.evaluate(([sel, k]) => { const el = document.querySelectorAll(sel)[k]; window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 300); }, [p.q(ROWS), n]);
      await settle(p);
      const y1 = await y(p);
      assert.ok(y1 > 200, `the paper is long enough to scroll (${y1})`);
      const href = await p.locator(ROWS).nth(n).getAttribute('href');
      await p.evaluate(([sel, k]) => document.querySelectorAll(sel)[k].click(), [p.q(ROWS), n]); await p.locator('main #suggest').waitFor(); await settle(p);
      return { y1, href };
    };
    await step('Back and Forward return to each screen at its place, across a reload too; opened again, a screen starts at the top', async () => {
      const p = await fresh();
      const { y1, href } = await openPaperQuestion(p);
      assert.equal(await y(p), 0, 'an opened question starts at the top');
      await p.evaluate(() => window.scrollTo(0, 1e4)); await settle(p);
      const y2 = await y(p);
      assert.ok(y2 > 30, `the question is long enough to scroll (${y2})`);
      await p.goBack(); await p.locator('main #paper-ready').waitFor(); await settle(p);
      assert.equal(await y(p), y1, 'Back: the paper where it was');
      await p.reload(); await p.locator('main #paper-ready').waitFor(); await settle(p);
      assert.equal(await y(p), y1, 'reloaded: the paper where it was');
      await p.goForward(); await p.locator('main #suggest').waitFor(); await settle(p);
      assert.equal(new URL(p.url()).hash, href, 'Forward: the question again');
      assert.equal(await y(p), y2, 'Forward: the question where it was');
      await barBack(p); await p.locator('main #paper-ready').waitFor(); await settle(p);
      assert.equal(await y(p), y1, 'the back button: the paper where it was');
      await p.evaluate(([sel, k]) => document.querySelectorAll(sel)[k].click(), [p.q(ROWS), 15]); await p.locator('main #suggest').waitFor(); await settle(p);
      assert.equal(await y(p), 0, 'opened forward again, so at the top');
    }, { own: true });
    await step('a faculty tab opens where it was left, and tapped again goes to the top', async () => {
      const p = await fresh();
      await p.goto(BASE + '?demo#/faculty/paper'); await p.locator('main #paper-ready').waitFor(); await settle(p);
      await p.evaluate(() => window.scrollTo(0, 900)); await settle(p);
      const y1 = await y(p);
      assert.ok(y1 > 500, `the paper is long enough to scroll (${y1})`);
      await tabTap(p, 'People'); await p.locator('main #mem').waitFor(); await settle(p);
      await tabTap(p, 'Paper'); await p.locator('main #paper-ready').waitFor(); await settle(p);
      assert.equal(await y(p), y1, 'the Paper tab where it was left');
      await tabTap(p, 'Paper'); await p.waitForTimeout(700);
      assert.equal(await y(p), 0, 'tapped again: the top');
    }, { own: true });
    await step('a shared link to a paper question: Back walks up the app instead of leaving it', async () => {
      const p = await fresh();
      await p.goto('about:blank');
      await p.goto(BASE + `?demo#/faculty/paper/${encodeURIComponent(POOL[0].id)}`); await p.locator('main #suggest').waitFor(); await settle(p);
      await p.goBack(); await settle(p);
      assert.equal(new URL(p.url()).hash, '#/faculty/paper', 'Back: the paper');
      await p.locator('main #paper-ready').waitFor();
    }, { own: true });
    await step("a reload keeps a question's place; Back after it shows the paper at its place", async () => {
      const p = await fresh();
      const { y1 } = await openPaperQuestion(p, 12);
      await p.evaluate(() => window.scrollTo(0, 1e4)); await settle(p);
      const y2 = await y(p);
      assert.ok(y2 > 30, `the question is long enough to scroll (${y2})`);
      await p.reload(); await p.locator('main #suggest').waitFor(); await settle(p);
      assert.equal(await y(p), y2, 'reloaded where it was');
      await p.goBack(); await p.locator('main #paper-ready').waitFor(); await settle(p);
      assert.equal(await y(p), y1, 'Back after the reload: the paper where it was');
    }, { own: true });
    await step('the edge swipe goes back to the paper at its place', async () => {
      const tctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block', reducedMotion: 'reduce' });
      await tctx.route(/^https:\/\/(www\.)?anantf\.com\//, r => ctx._serve(r));
      await tctx.addInitScript(() => { try { localStorage.setItem('mo-local-faculty', '1'); } catch { /* about:blank */ } });
      // the iPhone home-screen app's rule, on any phone (set as soon as <html> exists, before the router starts)
      await tctx.addInitScript(() => new MutationObserver((_, o) => { if (document.documentElement) { document.documentElement.setAttribute('data-edge-back', 'always'); o.disconnect(); } }).observe(document, { childList: true }));
      try {
        const p = await fresh(tctx);
        const { y1 } = await openPaperQuestion(p);
        const cdp = await tctx.newCDPSession(p);
        const touch = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: 400 }] });
        await touch('touchStart', 4);
        for (let x = 14; x <= 334; x += 20) { await touch('touchMove', x); await p.waitForTimeout(16); }
        const moved = await p.evaluate(() => getComputedStyle(document.querySelector('.ui-screen.is-top') || document.body).transform);
        assert.notEqual(moved, 'none', 'the screen follows the finger');
        await touch('touchEnd', 334); await p.waitForTimeout(700);
        assert.equal(new URL(p.url()).hash, '#/faculty/paper', 'swiped back to the paper');
        assert.equal(await y(p), y1, 'the paper where it was');
      } finally { await own?.close(); own = null; await tctx.close(); }
    }, { own: true });
    await step('MO side: Back and Forward between the result and a reviewed question keep both places, across a reload', async () => {
      const p = await fresh();
      await p.goto(BASE + '?demo'); await p.locator('#f-name').waitFor(); await p.fill('#f-name', 'Router Person'); await p.fill('#f-pass', 'demo'); await p.click('#start-go');
      await p.locator('#go').waitFor(); await settle(p); await p.click('#go'); await p.locator('main #stem').waitFor();
      await p.click('#qpill'); await p.click('#nav-finish'); await p.locator('#submit').waitFor(); await p.click('#submit');
      await p.locator('main #answers').waitFor(); await settle(p);
      await p.evaluate(sel => { const el = document.querySelectorAll(sel)[12]; window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 300); }, p.q('main #answers a.app-row'));
      await settle(p);
      const y1 = await y(p);
      assert.ok(y1 > 200, `the answers list is long enough to scroll (${y1})`);
      await p.evaluate(sel => document.querySelectorAll(sel)[12].click(), p.q('main #answers a.app-row')); await p.locator('main #stem').waitFor(); await settle(p);
      await p.goBack(); await p.locator('main #answers').waitFor(); await p.reload(); await p.locator('main #answers').waitFor(); await settle(p);
      assert.equal(await y(p), y1, 'reloaded: the answers where they were');
      await p.goForward(); await p.locator('main #stem').waitFor(); await settle(p);
      assert.equal(await y(p), 0, 'Forward: the reviewed question at its top');
      await p.goBack(); await p.locator('main #answers').waitFor(); await settle(p);
      assert.equal(await y(p), y1, 'Back again: the answers where they were');
    }, { own: true });
    await own?.close(); await rctx.close();
  }

  await step('desktop width: centred column and a tab rail, axe clean', async () => {
    await page.setViewportSize({ width: 1280, height: 900 });
    for (const h of ['', '#/faculty']) { await page.goto(BASE + '?demo' + h); await page.locator('h1').waitFor(); await axe('desktop ' + (h || 'start')); }
    await page.click('#in'); await page.locator('#byperson').waitFor(); await axe('desktop results');
    const w = await page.evaluate(() => { const r = document.querySelector('.ui-screen.is-top').getBoundingClientRect(); return { w: r.width, left: r.left, right: innerWidth - r.right }; });
    assert.ok(w.w <= 682 && Math.abs(w.left - w.right) <= 2, 'content is a centred column of at most 680px: ' + JSON.stringify(w));
    for (const h of ['#/faculty/paper', '#/faculty/settings', '#/faculty/people']) { await page.goto(BASE + '?demo' + h); await page.locator('h1').waitFor(); await page.waitForTimeout(300); await axe('desktop ' + h); }
    await page.setViewportSize({ width: 390, height: 844 });
  });
  // The offline copy (sw.js) after one visit: a cold open with no signal draws the start page and the faculty side in
  // app core's shell, with Settings' About group (its code loads on first use), the paper from the cached bank, and no
  // file of the app, the kit or app core failing to load. Served over http://localhost so the worker can install.
  await step('offline boot: after one visit, the app opens with no signal in the core shell, Settings and the paper included', async () => {
    const server = http.createServer((req, res) => {
      const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\//, '');
      const f = path.join(root, rel.endsWith('/') || rel === '' ? rel + 'index.html' : rel);
      if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('not found'); }
      res.writeHead(200, { 'content-type': MIME[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(fs.readFileSync(f));
    });
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    const HOME = `http://localhost:${server.address().port}/babymo/`;
    const octx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    try {
      await octx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
      const first = await octx.newPage(); first.setDefaultTimeout(10_000);
      await first.goto(HOME + '?demo'); await first.locator('.ui-screen.is-top #f-name').waitFor();
      await first.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 15000 });
      await first.close();
      await octx.setOffline(true);
      const p = await octx.newPage(); p.setDefaultTimeout(10_000);
      const errs = [], failed = [];
      p.on('pageerror', e => errs.push(e.message)); p.on('requestfailed', r => failed.push(r.url()));
      const S = sel => p.locator(`${TOP} ${sel}`);
      await p.goto(HOME + '?demo'); await S('#f-name').waitFor();
      assert.match(await S('.bm-pills').innerText(), /offline/i, 'the offline pill shows');
      assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.ui-bar')).position), 'sticky', "app core's bar styles missing offline");
      assert.ok(await p.evaluate(async () => { await document.fonts.ready; return document.fonts.check('16px "NTF Sans"'); }), 'the kit font came from the offline copy');
      await p.goto(HOME + '?demo#/faculty'); await S('#in').waitFor(); await S('#in').click(); await S('#res-sum').waitFor();   // (a new phone: no results yet)
      assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.ui-tabbar')).position), 'fixed', "app core's tab bar styles missing offline");
      await p.click('#tabbar .ui-tab:has-text("Settings")'); await S('.ui-version').waitFor();
      await p.waitForFunction(() => /\d{4}-\d{2}-\d{2} \([0-9a-f]+\)/.test(document.querySelector('.ui-screen.is-top .ui-version')?.textContent), null, { timeout: 5000 })
        .catch(() => { throw new Error('the About group shows no version offline'); });
      await p.click('#tabbar .ui-tab:has-text("Paper")'); await S('#paper-ready li').first().waitFor(); assert.equal(await S('#paper-ready li').count(), POOL.length, 'the whole paper from the cached bank');
      assert.deepEqual(failed.filter(u => u.startsWith('http://localhost') || u.startsWith('https://design.anantf.com/') || u.startsWith('https://core.anawj.com/')), [], 'files that failed to load offline');
      assert.deepEqual(errs, [], 'page errors offline');
    } finally { await octx.close(); server.close(); }
  }, { own: true });
  assert.deepEqual(errors, [], 'console errors: ' + errors.join(' | '));
  console.log(process.exitCode ? 'babymo e2e: some steps failed' : 'babymo e2e: all steps ok');
} catch (e) { if (!process.exitCode) { console.error(e); process.exitCode = 1; } } finally { await b.close(); }
