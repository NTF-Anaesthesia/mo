// Browser test of the MO guide at phone size, with an axe accessibility check on every kind of screen.
// Files are served from this checkout by route (no server). Run from anywhere:
//   node mo/guide/test/e2e.mjs            SHOTS=<dir> also saves phone screenshots
const { chromium } = await import(process.env.PLAYWRIGHT_PATH || '/opt/node22/lib/node_modules/playwright/index.mjs');
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const AXE = process.env.AXE_PATH || path.join(root, 'babymo/test/vendor/axe.min.js');
const BASE = 'https://anantf.com/mo/guide/';
const SHOTS = process.env.SHOTS;
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', json: 'application/json', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };

const { MODULES, GROUPS } = await import('../js/content/index.js');
const { DRUGS } = await import('../js/data/drugs.js');
const { CRISES } = await import('../js/data/crises.js');
const { SCENARIOS } = await import('../js/data/scenarios.js');
const { DECKS } = await import('../js/data/cards.js');
const { TOOLS } = await import('../js/tools.js');

const exe = process.env.CHROMIUM_PATH || (fs.existsSync('/opt/pw-browsers/chromium') && !fs.statSync('/opt/pw-browsers/chromium').isDirectory() ? '/opt/pw-browsers/chromium' : null);
// no browser swipe-to-go-back: the edge swipe test must see the app's own
const b = await chromium.launch({ ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--overscroll-history-navigation=0'] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block', reducedMotion: 'reduce' });
const serve = async route => {
  const u = new URL(route.request().url());
  let rel = decodeURIComponent(u.pathname).replace(/^\//, '');
  if (rel.endsWith('/') || rel === '') rel += 'index.html';
  const f = path.join(root, rel);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return route.fulfill({ status: 404, body: 'not found' });
  await route.fulfill({ status: 200, contentType: MIME[f.split('.').pop()] || 'application/octet-stream', body: fs.readFileSync(f) });
};
await ctx.route(/^https:\/\/(www\.)?anantf\.com\//, serve);
let canEdit = false;
await ctx.route('https://anantf.com/ntf/can-edit', route => route.fulfill({ json: { canEdit } }));
const ONLY = process.env.ONLY ? new RegExp(process.env.ONLY, 'i') : null;   // ONLY=<regex> runs the matching steps alone
const errors = [];
let page;
// A new tab. Chromium ignores history writes past about 200 in 10 seconds (a guard against a page flooding it), and
// the steps that open every screen make that many, so the Back and Forward steps each start in a tab of their own.
async function freshPage() {
  await page?.close();
  page = await ctx.newPage();
  page.setDefaultTimeout(10_000);   // a stuck step fails in seconds, not 30
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('dialog', d => d.accept());
  page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
}
await freshPage();

const shot = async name => { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await page.screenshot({ path: path.join(SHOTS, `mo-${name}.png`), fullPage: true }); } };
const axe = async label => {
  if (!fs.existsSync(AXE)) return;
  if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ path: AXE });
  // let fades finish first: a scroll can start the bar title fading in, and axe then reads a half-faded colour
  await page.evaluate(() => Promise.race([Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))), new Promise(r => setTimeout(r, 2000))]));
  const r = await page.evaluate(() => window.axe.run(document, { preload: false, runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }));
  const bad = r.violations.filter(v => ['serious', 'critical'].includes(v.impact));
  assert.equal(bad.length, 0, `axe (${label}): ` + bad.map(v => v.id + ' ' + v.nodes[0]?.target + ' ' + v.nodes[0]?.failureSummary?.slice(0, 160)).join('; '));
};
// collapsed over the content, the bar is the kit's frosted --app-bar, never clear (app core's glass look left it clear,
// so the text scrolled under it showed through under the title)
const barIsFrosted = async p => {
  // with the glass look on (core's guard turns it off on a slow machine, as headless runs can be), once fades end
  const bg = await p.evaluate(async () => {
    document.documentElement.classList.add('glass');
    const bar = document.querySelector('.ui-bar.is-collapsed');
    await Promise.all(bar.getAnimations().map(a => a.finished.catch(() => {})));
    return getComputedStyle(bar).backgroundColor;
  });
  const a = /rgba?\(([^)]+)\)/.exec(bg)?.[1].split(/[\s,/]+/).filter(Boolean)[3];
  assert.ok(Number(a ?? 1) >= 0.8, `the collapsed bar is see-through (${bg})`);
};
const step = async (name, fn) => { if (ONLY && !ONLY.test(name)) return; try { await fn(); console.log('ok  ', name); } catch (e) { console.error('FAIL', name, '\n', e.message); await shot('fail-' + name.replace(/\W+/g, '-')); process.exitCode = 1; } };
const go = async hash => { await page.goto(BASE + hash); await page.waitForSelector('body[data-ready]'); await page.waitForTimeout(50); };
// The screen showing. App-ui's router keeps the screens under the top one in the page (hidden, for an instant Back), so
// every in-screen selector looks only inside the top screen (#app itself on a page without the router).
const TOP = ':is(.ui-screen.is-top, #app:not(.ui-screens))';
const S = (sel, o) => page.locator(sel === 'main' ? TOP : `${TOP} ${sel}`, o);
const text = sel => S(sel).first().innerText();
const y = () => page.evaluate(() => window.scrollY);
// the bar's back button, pressed where it is (Playwright's click scrolls a target into view first)
const barBack = () => page.evaluate(() => document.querySelector('.ui-back').click());
const settle = () => page.waitForTimeout(120);
// nothing sticks out sideways at phone width
const noSideScroll = async label => {
  const w = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  assert.ok(w[0] <= w[1] + 1, `${label}: page is ${w[0]} px wide at ${w[1]} px`);
};
// no label is cut off (its text fits its box)
const noClip = async sel => {
  const bad = await page.evaluate(s => [...document.querySelectorAll(s)].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.textContent), sel);
  assert.deepEqual(bad, [], `text cut off: ${sel}`);
};
// every direct child of each matching element sits on one line: rows of buttons must not wrap on a phone
const oneRow = async sel => {
  const bad = await page.evaluate(s => [...document.querySelectorAll(s)].filter(el => { const k = [...el.children].filter(c => c.offsetParent); if (k.length < 2) return false; const m = k.map(c => { const r = c.getBoundingClientRect(); return r.top + r.height / 2; }); return Math.max(...m) - Math.min(...m) > 12; }).map(el => el.className || el.id), sel);
  assert.deepEqual(bad, [], `wraps onto a second line at phone width: ${sel}`);
};

try {
  await step('home', async () => {
    await go('');
    assert.equal(await text('h1'), 'Anaesthesia Clinical Handbook');
    assert.equal(await S('.app-card').count(), 1);
    assert.equal(await S('.app-large-sub').count(), 0);
    assert.equal(await S('.app-card .app-kicker').textContent(), 'Your progress');
    assert.equal(await text('.app-card-title'), '0 of 46 topics read');
    assert.deepEqual(await S('.app-section-header').allTextContents(), [...Object.values(GROUPS), 'More']);
    assert.equal(await S('a[href="https://guides.anantf.com/start"]').count(), 1);
    assert.equal(await page.locator('.ui-tab').count(), 5);
    assert.equal(await page.getAttribute('.ui-tab[aria-current=page]', 'href'), '#/learn');
    await oneRow('.ui-tabbar'); await noSideScroll('home');
    assert.match(await page.content(), /noindex/);
    await shot('home'); await axe('home');
  });

  const uniqueIds = async () => {
    assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('[id]')]
      .filter(el => document.getElementById(el.id) !== el).map(el => el.id)), []);
  };
  const switchView = async (label, hash) => {
    await S('.learn-view .app-seg', { hasText: label }).click();
    await page.waitForURL(BASE + hash);
    assert.equal(await text('.learn-view input:checked + span'), label);
  };
  const checkReadToggle = async (mark, whole) => {
    await mark.evaluate(el => el.scrollIntoView({ block: 'center' }));
    const before = await y();
    assert.ok(before > 0);
    for (const read of [true, false]) {
      await mark.click();
      assert.equal(await mark.getAttribute('aria-pressed'), String(read));
      assert.equal(await mark.textContent(), read ? 'Read ✓' : 'Mark as read');
      assert.equal(await y(), before);
      if (whole) {
        assert.equal(await text('.app-card-title'), `${+read} of 46 topics read`);
        assert.equal(await S('progress').getAttribute('value'), String(+read));
      }
    }
  };
  const checkJump = async (link, id) => {
    await link.click();
    const top = await S('#' + id).evaluate(el => el.getBoundingClientRect().top);
    assert.ok(top >= 0 && top < 120, `${id} landed at ${top}`);
  };

  const checkReadingPlace = async () => {
    const hash = new URL(page.url()).hash;
    const open = await S('details.more').evaluateAll(list => {
      for (const el of list) el.open = true;
      return list.length;
    });
    assert.ok(open > 0);
    const mark = S('#op-preop-fasting .onepage-mark');
    const tick = S('[data-check="preop-premeds-check"] input').first();
    await mark.click();
    await tick.check();
    const quiz = S('.onepage .qitem').first();
    await quiz.locator('label.app-choice').first().click();
    await quiz.locator('button[type=submit]').click();
    const link = S('#op-preop-fasting a[href="#/learn/induction/rsi"]').first();
    await link.evaluate(el => el.scrollIntoView({ block: 'center' }));
    const before = await y();
    for (const [target, destination] of [[page.locator('.ui-tab[href="#/drugs"]'), '#/drugs'], [link, '#/learn/induction/rsi']]) {
      await target.click();
      await page.waitForURL(BASE + destination);
      await page.goBack();
      await page.waitForURL(BASE + hash);
      await settle();
      assert.equal(await S('details.more[open]').count(), open);
      assert.ok(Math.abs(await y() - before) <= 1, 'Back should return to the same sentence');
      assert.equal(await mark.getAttribute('aria-pressed'), 'true');
      assert.ok(await tick.isChecked());
      assert.ok(await quiz.locator('.qfb').textContent());
    }
    await mark.click();
    await tick.uncheck();
    await page.locator('#contents').click();
    assert.equal(await y(), 0);
    assert.ok(await S('.learn-view input:checked').evaluate(el => el === document.activeElement));
  };

  await step('learn 1-page view', async () => {
    await go('#/learn');
    await switchView('1 page', '#/learn?view=all');
    assert.equal(await S('.onepage-mod').count(), 9);
    assert.equal(await S('.onepage-topic .topic :is(h2,h3)').count(), 0);
    assert.equal(await S('.onepage-topic').count(), 46);
    assert.deepEqual(await S('.onepage-topic-head h3').allTextContents(), MODULES.flatMap(m => m.topics.map(t => t.title)));
    assert.equal(await S('.patient-form').count(), 1);
    assert.equal(await S('.toc-pill').count(), 9);
    await uniqueIds();
    await noSideScroll('learn 1-page view');
    await axe('learn 1-page view');
    if (fs.existsSync(AXE)) {
      const issues = await page.evaluate(async () => (await window.axe.run(document, {
        runOnly: ['landmark-unique', 'heading-order'],
      })).violations.map(v => v.id));
      assert.deepEqual(issues, []);
    }
    const scripts = S('details.script-more');
    assert.ok(await scripts.count());
    await scripts.first().evaluate(el => { el.open = true; });
    const baseline = await S('.dl-calc').allTextContents();
    await S('.patient-edit').click();
    await S('.p-weight').fill('70');
    await S('.patient-form button[type=submit]').click();
    assert.ok(await S('.onepage-mod:has(.dl-calc:text("70 kg"))').count() > 1);
    assert.ok(await scripts.first().evaluate(el => el.open));
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    assert.equal(await S('details.more:not(.quiz-more):not([open])').count(), 0);
    assert.equal(await S('.quiz-more[open]').count(), 0);
    for (const sel of ['.app-skip', '#contents', '.patient', '.dl-calc', '.dl-warn', '.tool-embed', '.quiz-more', '.onepage-tools']) {
      assert.equal(await page.locator(sel + ':visible').count(), 0, sel + ' should be hidden in print');
    }
    assert.ok(await S('.print-basis:visible').count());
    assert.ok(await S('.dl-dose:visible').count());
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    await page.emulateMedia({ media: 'screen' });
    assert.equal(await S('details.more[open]').count(), 1);
    assert.ok(await scripts.first().evaluate(el => el.open));
    await S('.patient-edit').click();
    await S('.p-clear').click();
    assert.deepEqual(await S('.dl-calc').allTextContents(), baseline);
    await checkJump(S('[data-jump="op-preop"]'), 'op-preop');
    await checkReadToggle(S('#op-preop-premeds .onepage-mark'), true);
    await checkReadingPlace();
    await switchView('By module', '#/learn');
    assert.equal(await S('a.app-row[href^="#/learn/"]').count(), 9);
  });

  await step('module 1-page view', async () => {
    await go('#/learn/preop');
    await switchView('Read as 1 page', '#/learn/preop?view=one');
    assert.equal(await S('.onepage-topic').count(), 6);
    assert.equal(await S('.toc-pill').count(), 6);
    assert.equal(await S('.patient').count(), 0);
    await axe('module 1-page view');
    await checkJump(S('[data-jump="op-preop-fasting"]'), 'op-preop-fasting');
    await checkReadToggle(S('#op-preop-fasting .onepage-mark'), false);
    await checkReadingPlace();
    await switchView('Topics', '#/learn/preop');
    assert.equal(await S('a.app-row[href^="#/learn/preop/"]').count(), 6);
  });

  await step('1-page view keeps the current topic when weight expires', async () => {
    await freshPage();
    await go('#/learn?view=all');
    await S('.patient-edit').click();
    await S('.p-weight').fill('70');
    await S('.patient-form button[type=submit]').click();
    await S('details.more').first().evaluate(el => { el.open = true; });
    await checkJump(S('[data-jump="op-patients"]'), 'op-patients');
    const topic = S('#op-patients + p + article');
    await topic.evaluate(el => el.scrollIntoView());
    const top = await topic.evaluate(el => el.getBoundingClientRect().top);
    await page.evaluate(() => {
      const now = Date.now;
      Date.now = () => now() + 6 * 60 * 60 * 1000;
      document.dispatchEvent(new Event('visibilitychange'));
      Date.now = now;
    });
    assert.equal(await S('details.more[open]').count(), 1);
    assert.equal(await S('.dl-calc:text("70 kg")').count(), 0);
    assert.ok(Math.abs(await topic.evaluate(el => el.getBoundingClientRect().top) - top) <= 1);
  });

  await step('1-page views kept for Back have distinct IDs', async () => {
    await freshPage();
    await go('#/learn/setup?view=one');
    assert.equal(await S('.patient-form').count(), 1);
    await page.click('.ui-tab[href="#/learn"]');
    await switchView('1 page', '#/learn?view=all');
    await uniqueIds();
    await page.goBack(); await settle();
    await checkJump(S('[data-jump="op-setup-trolley"]'), 'op-setup-trolley');
  });

  await step('learn: old bookmarks, merged read marks and Back', async () => {
    await go('');
    await page.evaluate(() => localStorage.setItem('mo-guide:v1', JSON.stringify({
      read: { 'emergence/handover': '2026-12-21', 'setup/machine': '2026-12-22',
        'patients/children-pregnancy': '2026-12-21', 'patients/children': '2026-12-21',
        'patients/pregnancy': '2026-12-21', 'cases/gynae-breast': '2026-12-21',
        'emergencies/sick-patient': '2026-12-21', 'cases/laparotomy': '2026-12-22',
        'emergencies/transfers': '2026-12-21',
        'preop/history': '2026-12-21', 'preop/airway': '2026-12-22' },
      checks: { example: [0] },
    })));
    await freshPage();
    await go('#/learn/emergence/handover');
    assert.equal(new URL(page.url()).hash, '#/learn/maintenance/handover');
    assert.equal(await S('#markread').getAttribute('aria-pressed'), 'true');
    await S('#markread').click();
    await page.goBack(); await settle();
    assert.equal(new URL(page.url()).hash, '#/learn/maintenance');
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('mo-guide:v1')));
    assert.deepEqual(saved.read, {
      'preop/history-exam': '2026-12-22', 'patients/sick-patient': '2026-12-22', 'patients/transfers': '2026-12-21',
    });
    for (const topic of ['sick-patient', 'transfers']) {
      await go('#/learn/emergencies/' + topic);
      assert.equal(new URL(page.url()).hash, '#/learn/patients/' + topic);
      assert.equal(await S('#markread').getAttribute('aria-pressed'), 'true');
    }
    assert.deepEqual(saved.checks, { example: [0] });
    // Version 2 already consolidated setup/machine. Preserve that progress on upgrade.
    await page.evaluate(() => localStorage.setItem('mo-guide:v1', JSON.stringify({
      learnVersion: 2, read: { 'setup/machine': '2026-12-22', 'patients/children-pregnancy': '2026-12-22' },
    })));
    await freshPage();
    await go('#/learn/setup/machine');
    assert.equal(await S('#markread').getAttribute('aria-pressed'), 'true');
    const upgraded = await page.evaluate(() => JSON.parse(localStorage.getItem('mo-guide:v1')));
    assert.deepEqual(upgraded.read, { 'setup/machine': '2026-12-22' });
    await go('#/learn/pain-aps');
    assert.equal(new URL(page.url()).hash, '#/learn/pacu');
    await go('#/learn/cases/hip-fracture');
    assert.equal(new URL(page.url()).hash, '#/learn/maintenance/intraop-problems');
    assert.match(await text('main'), /Bone cement implantation syndrome/);
    await page.evaluate(() => localStorage.clear());
    await freshPage();
  });

  await step('learn: retired topics open their replacements', async () => {
    for (const [old, current] of [
      ['start/calling-for-help', 'start/duties'],
      ['regional/eye-cases', 'regional/mac-sedation'],
      ['sedation/eye-cases', 'regional/mac-sedation'],
      ['cases/eye-ortho-day', 'regional/mac-sedation'],
    ]) {
      await go('#/learn/' + old);
      assert.equal(new URL(page.url()).hash, '#/learn/' + current);
      const [module, topic] = current.split('/');
      assert.equal(await text('h1'), MODULES.find(m => m.id === module).topics.find(t => t.id === topic).title);
    }
    await freshPage();
  });

  await step('learn: modules and every topic renders', async () => {
    await go('#/learn'); await axe('learn'); await shot('learn');
    assert.equal(await S('a.app-row[href^="#/learn/"]').count(), MODULES.length);
    for (const m of MODULES) {
      await go(`#/learn/${m.id}`);
      assert.equal(await S(`a.app-row[href^="#/learn/${m.id}/"]`).count(), m.topics.length, m.id);
      for (const t of m.topics) {
        await go(`#/learn/${m.id}/${t.id}`);
        assert.equal(await text('h1'), t.title, `${m.id}/${t.id} title`);
        assert.ok(await S('.keypts li').count() > 0, `${m.id}/${t.id} key points`);
        await noSideScroll(`${m.id}/${t.id}`);
      }
    }
  });

  await step('going back returns to where the list was scrolled', async () => {
    await freshPage();
    const m = [...MODULES].sort((x, y) => y.topics.length - x.topics.length)[0];
    await go(`#/learn/${m.id}`);
    const row = S(`a.app-row[href^="#/learn/${m.id}/"]`).last();
    await row.scrollIntoViewIfNeeded();
    const y = await page.evaluate(() => window.scrollY);
    assert.ok(y > 100, `module list too short to scroll (${y})`);
    await row.click(); await page.waitForTimeout(80);
    assert.equal(await page.evaluate(() => window.scrollY), 0, 'a new topic opens at the top');
    await page.goBack(); await page.waitForTimeout(80);
    assert.equal(await page.evaluate(() => window.scrollY), y, 'browser Back keeps the place');
    await row.click(); await page.waitForTimeout(80);
    await page.click('.ui-back'); await page.waitForTimeout(80);
    assert.equal(await page.evaluate(() => window.scrollY), y, 'the back button keeps the place');
  });

  await step('back to the home screen opened with no address keeps its place', async () => {
    await freshPage();
    await go('');
    const row = S('a.app-row[href^="#/learn/"]').last();
    await row.scrollIntoViewIfNeeded();
    const y = await page.evaluate(() => window.scrollY);
    assert.ok(y > 100, `home too short to scroll (${y})`);
    await row.click(); await page.waitForTimeout(80);
    await page.click('.ui-back'); await page.waitForTimeout(80);
    assert.equal(await page.evaluate(() => window.scrollY), y, 'the back button keeps the place');
    await row.click(); await page.waitForTimeout(80);
    await page.goBack(); await page.waitForTimeout(80);
    assert.equal(await page.evaluate(() => window.scrollY), y, 'browser Back keeps the place');
  });

  await step('a screen opened again by a tap starts at the top', async () => {
    await freshPage();
    const m = MODULES[0], t = m.topics[0];
    await go(`#/learn/${m.id}`);
    await S(`a.app-row[href="#/learn/${m.id}/${t.id}"]`).first().click(); await page.waitForTimeout(80);
    await page.evaluate(() => window.scrollTo(0, 400)); await page.waitForTimeout(50);
    assert.ok(await page.evaluate(() => window.scrollY) > 100, 'topic too short to scroll');
    await page.evaluate(() => document.querySelector('.ui-back').click());   // in place: Playwright's click scrolls it into view first await page.waitForTimeout(80);
    await S(`a.app-row[href="#/learn/${m.id}/${t.id}"]`).first().click(); await page.waitForTimeout(80);
    assert.equal(await page.evaluate(() => window.scrollY), 0, 'opened forward again, so at the top');
  });

  // Back, Forward, tabs, reload and the edge swipe (app-ui's router, from 7 Dec 2026). Every one of these failed on the
  // guide's own router first. Bar buttons are pressed in place (barBack): Playwright's click scrolls first.
  const longest = [...MODULES].sort((x, z) => z.topics.length - x.topics.length)[0];
  const openLastTopic = async () => {
    await go(`#/learn/${longest.id}`);
    const row = S(`a.app-row[href^="#/learn/${longest.id}/"]`).last();
    await row.scrollIntoViewIfNeeded();
    const y1 = await y();
    assert.ok(y1 > 100, `module list too short to scroll (${y1})`);
    await row.click(); await settle();
    return y1;
  };

  await step('Back and Forward return to each screen at its place, across a reload too', async () => {
    await freshPage();
    const y1 = await openLastTopic();
    await page.evaluate(() => window.scrollTo(0, 500)); await page.waitForTimeout(300);
    const y2 = await y();
    assert.ok(y2 > 100, 'topic too short to scroll');
    await page.goBack(); await settle();
    assert.equal(await y(), y1, 'Back: the list where it was');
    await page.reload(); await page.waitForSelector('body[data-ready]'); await settle();
    assert.equal(await y(), y1, 'reloaded: the list where it was');
    await page.goForward(); await settle();
    assert.equal(await text('h1'), longest.topics.at(-1).title, 'Forward: the topic again');
    assert.equal(await y(), y2, 'Forward: the topic where it was');
  });

  await step('a tab opens where it was left, and tapped again goes to the top', async () => {
    await freshPage();
    await go('#/drugs');
    await page.evaluate(() => window.scrollTo(0, 900)); await page.waitForTimeout(250);
    const y1 = await y();
    assert.ok(y1 > 500, `drug list too short (${y1})`);
    await page.click('.ui-tab[href="#/learn"]'); await settle();
    assert.equal(await text('h1'), 'Anaesthesia Clinical Handbook');
    await page.click('.ui-tab[href="#/drugs"]'); await settle();
    assert.equal(await text('h1'), 'Drug doses');
    assert.equal(await y(), y1, 'the Drugs tab where it was left');
    await page.click('.ui-tab[href="#/drugs"]'); await settle();
    assert.equal(await y(), 0, 'tapped again: the top');
  });

  await step('a shared deep link: Back walks up the guide instead of leaving it', async () => {
    await freshPage();
    const t = longest.topics.at(-1);
    await page.goto('about:blank');
    await page.goto(`${BASE}#/learn/${longest.id}/${t.id}`); await page.waitForSelector('body[data-ready]'); await settle();
    assert.equal(await text('h1'), t.title, 'opened at the topic');
    await page.goBack(); await settle();
    assert.equal(new URL(page.url()).hash, `#/learn/${longest.id}`, 'Back: the module');
    assert.equal(await text('h1'), longest.title);
    await page.goBack(); await settle();
    assert.equal(await text('h1'), 'Anaesthesia Clinical Handbook', 'Back again: Learn');
  });

  await step('a reload keeps the place; Back after it shows the topic read, at the list\'s place', async () => {
    await freshPage();
    const y1 = await openLastTopic();
    const t = longest.topics.at(-1);
    if (await S('#markread').getAttribute('aria-pressed') === 'true') await S('#markread').click();
    await S('#markread').click();
    await page.evaluate(() => window.scrollTo(0, 450)); await page.waitForTimeout(300);
    const y2 = await y();
    await page.reload(); await page.waitForSelector('body[data-ready]'); await settle();
    assert.equal(await text('h1'), t.title);
    assert.equal(await y(), y2, 'reloaded where it was');
    await page.goBack(); await settle();
    assert.equal(await text('h1'), longest.title);
    assert.equal(await y(), y1, 'Back after the reload: the list where it was');
    assert.match(await S(`a.app-row[href="#/learn/${longest.id}/${t.id}"]`).innerText(), /read/, 'the row says read');
    await page.evaluate(() => localStorage.clear());   // the steps below start with no progress
  });

  await step('the edge swipe goes back to the list at its place', async () => {
    const tctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block', reducedMotion: 'reduce' });
    await tctx.route(/^https:\/\/(www\.)?anantf\.com\//, serve);
    // the iPhone home-screen app's rule, on any phone (set as soon as <html> exists, before the router starts)
    await tctx.addInitScript(() => new MutationObserver((_, o) => { if (document.documentElement) { document.documentElement.setAttribute('data-edge-back', 'always'); o.disconnect(); } }).observe(document, { childList: true }));
    const p = await tctx.newPage();
    p.setDefaultTimeout(10_000);
    try {
      await p.goto(`${BASE}#/learn/${longest.id}`); await p.waitForSelector('body[data-ready]');
      const row = p.locator(`${TOP} a.app-row[href^="#/learn/${longest.id}/"]`).last();
      await row.scrollIntoViewIfNeeded();
      const y1 = await p.evaluate(() => window.scrollY);
      await row.click(); await p.waitForTimeout(150);
      assert.match(new URL(p.url()).hash, new RegExp(`^#/learn/${longest.id}/`));
      const cdp = await tctx.newCDPSession(p);
      const touch = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: 400 }] });
      await touch('touchStart', 4);
      for (let x = 14; x <= 334; x += 20) { await touch('touchMove', x); await p.waitForTimeout(16); }
      const moved = await p.evaluate(() => getComputedStyle(document.querySelector('.ui-screen.is-top') || document.body).transform);
      assert.notEqual(moved, 'none', 'the screen follows the finger');
      await touch('touchEnd', 334); await p.waitForTimeout(700);
      assert.equal(new URL(p.url()).hash, `#/learn/${longest.id}`, 'swiped back to the module');
      assert.equal(await p.evaluate(() => window.scrollY), y1, 'the list where it was');
    } finally { await tctx.close(); }
  });

  await step('a short screen sliding away (Back) covers the whole window while it slides', async () => {
    // Back from a short calculator: the screen leaving slid as a part-height box, the list under it showing below; core
    // fills the window for a screen sliding away since rc.154 (this failed on rc.152). Motion on for this step only.
    await freshPage();
    let short = null;
    for (const id of Object.keys(TOOLS)) {
      await go(`#/tools/${id}`);
      const h = await page.evaluate(() => document.querySelector('.ui-screen.is-top').getBoundingClientRect().height);
      if (!short || h < short.h) short = { id, h };
    }
    assert.ok(short.h < 844, `no calculator shorter than the window (${short.h})`);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    try {
      await go('#/tools');
      await page.evaluate(() => scrollTo(0, 200));
      await page.evaluate(id => document.querySelector(`.ui-screen.is-top a[href="#/tools/${id}"]`).click(), short.id);
      await page.waitForTimeout(700);
      assert.equal(new URL(page.url()).hash, `#/tools/${short.id}`);
      const o = await page.evaluate(() => new Promise(done => {
        const s = document.querySelector('.ui-screen.is-top');
        document.querySelector('.ui-back').click();   // the bar's Back, pressed in place
        setTimeout(() => { const r = s.getBoundingClientRect(); done({ leaving: s.classList.contains('is-leaving'), bottom: Math.round(r.bottom), inner: innerHeight }); }, 60);
      }));
      assert.ok(o.leaving, 'mid-slide');
      assert.ok(o.bottom >= o.inner, `the screen leaving reaches the foot of the window (bottom ${o.bottom} of ${o.inner})`);
      await page.waitForTimeout(700);
      assert.equal(new URL(page.url()).hash, '#/tools', 'Back: the list');
    } finally { await page.emulateMedia({ reducedMotion: 'reduce' }); }
  });

  const first = MODULES[0], t0 = first.topics[0];
  await step('topic: axe, mark as read, pager', async () => {
    await go(`#/learn/${first.id}/${t0.id}`);
    await shot('topic'); await axe('topic');
    await S('#markread').first().click();
    assert.equal(await S('#markread').first().getAttribute('aria-pressed'), 'true');
    await go('');
    assert.match(await text('main'), new RegExp(`1 of \\d+ topics read`));
    if (first.topics.length > 1 || MODULES.length > 1) {
      await go(`#/learn/${first.id}/${t0.id}`);
      await S('.pager a[rel=next]').first().click(); await page.waitForTimeout(80);
      assert.notEqual(await text('h1'), t0.title);
    }
    await go('#/learn/start/duties');
    const elective = S('.toc-pill', { hasText: /^Elective OT$/ });
    const target = await elective.getAttribute('data-jump');
    assert.equal(await text(`h2[id="${target}"]`), 'Elective OT');
    assert.match(await text(`h2[id="${target}"] + ul`), /Follow the daily workflow/);
  });

  await step('a checklist tick is kept and bedside checklists can be cleared', async () => {
    const hit = MODULES.flatMap(m => m.topics.map(t => ({ m, t, b: t.blocks.find(x => x.t === 'check') }))).find(x => x.b);
    if (!hit) return;
    await go(`#/learn/${hit.m.id}/${hit.t.id}`);
    // tap the row near its corner, clear of any link in the item's text
    await S(`fieldset[data-check="${hit.b.id}"] label.app-row`).first().click({ position: { x: 8, y: 8 } });
    await go(`#/learn/${hit.m.id}/${hit.t.id}`);
    assert.equal(await S(`fieldset[data-check="${hit.b.id}"] input`).first().isChecked(), true);
    assert.match(await text(`fieldset[data-check="${hit.b.id}"] .check-count`), /^1 of/);
    // bedside clinical checklist has Clear ticks
    await go('#/learn/induction/rsi');
    await S('fieldset[data-check="induction-rsi-check"] label.app-row').first().click({ position: { x: 8, y: 8 } });
    assert.equal(await S('fieldset[data-check="induction-rsi-check"] .check-clear').isVisible(), true);
    await S('fieldset[data-check="induction-rsi-check"] .check-clear').click();
    assert.match(await text('fieldset[data-check="induction-rsi-check"] .check-count'), /^0 of/);
    assert.equal(await S('fieldset[data-check="induction-rsi-check"] .check-clear').isVisible(), false);
  });

  await step('check yourself: answer, feedback, explanation', async () => {
    const hit = MODULES.flatMap(m => m.topics.map(t => ({ m, t, b: t.blocks.find(x => x.t === 'quiz') }))).find(x => x.b);
    if (!hit) return;
    await go(`#/learn/${hit.m.id}/${hit.t.id}`);
    const wrap = S(`details.quiz-more[data-quiz-wrap="${hit.b.id}"]`).first();
    assert.equal(await wrap.evaluate(el => el.open), false, 'quiz starts collapsed to keep topics concise');
    await wrap.locator('summary').click();
    assert.equal(await wrap.evaluate(el => el.open), true, 'quiz opens on tap');
    const f = S(`form.qitem[data-quizid="${hit.b.id}"]`).first();
    await f.locator('button[type=submit]').click();
    assert.match(await f.locator('.qfb').innerText(), /Choose an answer/);
    const q = hit.b.items[0], ans = Array.isArray(q.answer) ? q.answer : [q.answer];
    for (const a of ans) await f.locator('label.app-choice').nth(a).click();
    await f.locator('button[type=submit]').click();
    assert.match(await f.locator('.qfb').innerText(), /^Right\./);
    assert.match(await wrap.locator('.more-meta').innerText(), /^1\/\d+ right$/, 'quiz accordion badge updates live');
    // changing the selected option clears stale grading immediately
    const other = q.options.findIndex((_, i) => !ans.includes(i));
    if (other >= 0) {
      await f.locator('label.app-choice').nth(other).click();
      assert.equal((await f.locator('.qfb').innerText()).trim(), '');
      for (const a of ans) await f.locator('label.app-choice').nth(a).click();
      await f.locator('button[type=submit]').click();
    }
    await axe('quiz answered');
  });

  await step('drugs: weight works out doses and volumes', async () => {
    await go('#/drugs'); await axe('drugs, no weight');
    await S('.patient-edit').first().click(); await S('.p-weight').first().fill('70'); await S('.p-height').first().fill('175');
    await S('.app-seg', { hasText: /^Male$/ }).click();
    await S('.patient-form button[type=submit]').first().click();
    assert.match(await text('.patient-sum'), /70 kg/);
    await go('#/drugs/propofol');
    const t = await text('.drugcard');
    assert.match(t, /70–140 mg/); assert.match(t, /7–14 mL/);
    assert.equal(await text('h1'), 'Propofol');
    assert.ok(await page.locator('.ui-bar.is-collapsed').count() === 0, 'bar collapsed at the top of the page');
    await shot('drug'); await axe('drug card');
    // a short adult: ideal-weight doses use her ideal weight, not her total weight
    await S('.patient-edit').first().click(); await S('.p-weight').first().fill('90'); await S('.p-height').first().fill('148');
    await S('.app-seg', { hasText: /^Female$/ }).click(); await S('.patient-form button[type=submit]').first().click();
    assert.ok(await page.evaluate(() => document.activeElement?.classList.contains('patient-edit')), 'focus stays on the panel');
    await page.waitForFunction(() => /90 kg/.test(document.querySelector('#announce')?.textContent || ''));
    assert.match(await text('.patient'), /Ideal 41\.5 kg/);
    await S('.patient-edit').first().click(); await S('.p-clear').first().click();
    await S('.patient-edit').first().click(); await S('.p-weight').first().fill('70'); await S('.p-height').first().fill('175');
    await S('.app-seg', { hasText: /^Male$/ }).click(); await S('.patient-form button[type=submit]').first().click();
    await go('#/drugs');
    await S('#drug-q').first().fill('propo');
    assert.equal(await S('#drug-list .dtable > li').count(), DRUGS.filter(d => /propo/i.test(d.name + (d.aka || []).join(' '))).length || 1);
    await shot('drugs'); await noSideScroll('drugs');
  });

  await step('every drug card renders with a weight', async () => {
    for (const d of DRUGS) { await go(`#/drugs/${d.id}`); assert.equal(await text('h1'), d.name); assert.doesNotMatch(await text('.drugcard'), /NaN|undefined|Infinity/, d.id); }
  });

  await step('calculators: every tool draws; fluids and LA maximum work', async () => {
    await go('#/tools'); await axe('tools');
    for (const id of Object.keys(TOOLS)) { await go(`#/tools/${id}`); assert.ok(await S('form.tool').count(), id); assert.doesNotMatch(await text('main'), /NaN|undefined|Infinity/, id); await noSideScroll(id); }
    await go('#/tools/fluids');
    const fluidInputs = S('form.tool input[type=number]');
    assert.equal(await fluidInputs.count(), 1);
    await fluidInputs.fill('70');
    assert.match(await text('.tool-out'), /110 mL\/h/);
    await axe('fluids');
    await go('#/tools/la-max');
    await S('form.tool input[type=number] >> nth=0').first().fill('60'); await S('form.tool input[type=number] >> nth=1').first().fill('');
    await S('form.tool select >> nth=0').first().selectOption('bupivacaine');
    await S('form.tool select >> nth=1').first().selectOption('0.5');
    assert.match(await text('.tool-out'), /120 mg/); assert.match(await text('.tool-out'), /24 mL/);
    await shot('la-max'); await axe('la-max');
    // mixture check: 9 mL of 1% lignocaine = 50% of 180 mg limit → 60 mg / 12 mL of 0.5% bupivacaine remaining
    await S('.la-mix summary').click();
    await S('.la-mix input[type=number]').fill('9');
    assert.match(await text('.tool-out'), /50% of limit used/);
    assert.match(await text('.tool-out'), /60 mg/);
    assert.match(await text('.tool-out'), /12 mL/);
    await shot('la-mix');
    await go('#/tools/rsi');
    await S('form.tool input[type=number] >> nth=0').first().fill('70');
    assert.match(await text('.tool-out'), /Propofol/);
    await S('form.tool select').first().selectOption('ketamine');
    assert.match(await text('.tool-out'), /Ketamine/);
    // obese RSI switches induction + fentanyl to lean weight with banner (and rocuronium to IBW)
    await S('form.tool input[type=number] >> nth=0').first().fill('120');
    await S('form.tool input[type=number] >> nth=1').first().fill('170');
    await S('.app-seg', { hasText: /^Male$/ }).click();
    assert.match(await text('.tool-out'), /BMI 41\.5/);
    assert.match(await text('.tool-out'), /lean body weight/i);
    assert.match(await text('.tool-out'), /suxamethonium uses total body weight/i);
    await S('.app-seg', { hasText: /^Rocuronium$/ }).click();
    assert.match(await text('.tool-out'), /rocuronium uses ideal body weight/i);
    await S('.app-seg', { hasText: /^Suxamethonium$/ }).click();
    await shot('rsi-obese');
    // ABL: blank target guard, mixed-unit warning and Lemmens obesity adjustment
    for (const id of ['la-max', 'rsi']) {
      await go('#/tools/' + id);
      const fields = S('form.tool input[type=number]');
      await fields.nth(0).fill('39');
      await fields.nth(1).fill('160');
      assert.match(await text('.tool-out'), /under 40 kg.*Confirm dosing with your consultant/);
      await fields.nth(1).fill('110');
      assert.match(await text('.tool-out'), /under 120 cm.*Confirm dosing with your consultant/);
    }
    await go('#/tools/abl');
    assert.deepEqual(await S('form.tool select option').evaluateAll(opts => opts.map(o => o.value)), ['man', 'woman']);
    await S('form.tool input[type=number] >> nth=0').first().fill('130');
    await S('form.tool input[type=number] >> nth=1').first().fill('40');
    await S('form.tool input[type=number] >> nth=2').first().fill('');
    assert.match(await text('.tool-out'), /Enter the weight and both haematocrits/i);
    await S('form.tool input[type=number] >> nth=2').first().fill('0.30');
    assert.match(await text('.tool-out'), /same units/i);
    await S('form.tool input[type=number] >> nth=2').first().fill('30');
    await S('form.tool input[type=number] >> nth=3').first().fill('170');
    assert.match(await text('.tool-out'), /BMI 45/);
    assert.match(await text('.tool-out'), /adjusted to/i);
    // capture updated syringe labels & trolley drawers figures
    await go('#/learn/setup/trolley');
    await shot('syringe-labels');
    await go('#/practice/scenario/first-induction');
    assert.equal(await page.locator('.ui-tabbar').isVisible(), false, 'tab bar hidden in a practice session');
    await go('#/tools/stopbang');
    for (const i of [0, 1, 2]) await S('form.tool label.app-row').nth(i).click();
    assert.match(await text('.tool-out'), /3 of 8/);
    // the old Aldrete address opens the PADS score; 15 of 18 with no zero passes, any zero fails
    await go('#/tools/aldrete'); await axe('pads');
    assert.equal(await text('h1'), 'PACU discharge score (PADS)');
    assert.equal(await S('form.tool fieldset.ticks').count(), 9);
    for (let i = 0; i < 9; i++) await S('form.tool fieldset.ticks').nth(i).locator('label.app-row').nth(i < 3 ? 1 : 2).click();
    assert.match(await text('.tool-out'), /15 of 18.*meets the PADS score/);
    await S('form.tool fieldset.ticks').nth(3).locator('label.app-row').nth(0).click();
    assert.match(await text('.tool-out'), /not ready/);
    await noClip('.app-row-title');
  });

  await step('saved marks: changed checklists and questions start fresh, others stay', async () => {
    await go('');
    await page.evaluate(() => {
      const at = '2026-12-01';
      localStorage.setItem('mo-guide:v1', JSON.stringify({ learnVersion: 3, read: {}, cards: {}, scen: {},
        checks: { 'pacu-discharge-check': [0, 1], 'pacu-job-check': [0] },
        quiz: { 'pacu-pacu-job-review:0': { ok: true, at }, 'pacu-pacu-job-review:1': { ok: true, at } } }));
    });
    await page.reload();
    await go('#/progress');
    assert.match(await text('.result'), /1 right of 1 answered/);
    await go('#/learn/pacu/pacu-job');
    assert.equal(await S('[data-check="pacu-discharge-check-pads"] input:checked').count(), 0);
    assert.equal(await S('[data-check="pacu-job-check"] input:checked').count(), 1);
    const marks = await S('[data-quiz="pacu-pacu-job-review"] form').evaluateAll(f => f.map(x => /Last time/.test(x.textContent)));
    assert.deepEqual(marks, [false, true]);
    // answering the changed question counts it once, not again for the old mark
    await S('details[data-quiz-wrap="pacu-pacu-job-review"] > summary').first().click();
    const changed = S('[data-quiz="pacu-pacu-job-review"] form').first();
    await changed.locator('label.app-choice').first().click();
    await changed.locator('button[type=submit]').click();
    await go('#/progress');
    assert.match(await text('.result'), /of 2 answered/);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  await step('crisis cards', async () => {
    await go('#/crisis'); await axe('crisis list');
    assert.equal(await S('a.app-row[href^="#/crisis/"]').count(), CRISES.length);
    for (const c of CRISES) { await go(`#/crisis/${c.id}`); assert.equal(await text('h1'), c.title); assert.match(await text('.callfirst'), /Call for help/); await noSideScroll(c.id); }
    if (CRISES[0]) {
      await go(`#/crisis/${CRISES[0].id}`);
      await shot('crisis'); await axe('crisis card');
      const more = S('details.crisis-more').first();
      if (await more.count()) {
        assert.equal(await more.evaluate(el => el.open), false, 'crisis pitfalls/aftercare start collapsed');
        await more.locator('summary').click();
        assert.equal(await more.evaluate(el => el.open), true, 'crisis accordion opens on tap');
        await axe('crisis accordion open');
      }
    }
  });

  await step('scenarios: play each one through on the good choices', async () => {
    for (const s of SCENARIOS) {
      await go(`#/practice/scenario/${s.id}`);
      for (let n = 0; n < 40; n++) {
        if (await S('#scen-again').count()) break;
        if (await S('#scen-next').count()) { await S('#scen-next').first().click(); continue; }
        const node = await page.evaluate(() => null);
        const choices = S('.scen .app-choice');
        const texts = (await choices.allInnerTexts()).map(t => t.replace(/^[A-H]\s*/, '').trim());
        // find the current node by its choices and pick the first good one
        const cur = Object.values(s.nodes).find(x => x.choices && x.choices.length === texts.length && x.choices.every((c, i) => texts[i].trim().length && c.text.replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').trim() === texts[i].trim()));
        assert.ok(cur, `${s.id}: could not find the node on screen`);
        await choices.nth(cur.choices.findIndex(c => c.good === true)).click();
        void node;
      }
      assert.ok(await S('#scen-again').count(), `${s.id}: did not reach an end`);
    }
    if (SCENARIOS[0]) {
      await go(`#/practice/scenario/${SCENARIOS[0].id}`);
      await shot('scenario'); await axe('scenario');
      // mid-scenario reference jump + Back preserves progress
      const choices = S('.scen .app-choice');
      await choices.first().click();
      assert.ok(await S('#scen-next').count(), 'feedback shown after choice');
      await go('#/drugs/propofol');
      await page.goBack(); await settle();
      assert.ok(await S('#scen-next').count(), 'scenario progress kept after reference jump and Back');
    }
  });

  await step('flashcards: show, grade, finish', async () => {
    const d = DECKS[0]; if (!d) return;
    await go(`#/practice/cards/${d.id}`); await axe('cards');
    await S('#card-show').first().click(); await S('#card-yes').first().click();
    assert.match(await text('main'), /Card 2 of|Done: you knew/);
    await shot('cards');
  });

  await step('practice hub, drawer game, progress, search, about', async () => {
    await go('#/practice'); await axe('practice'); await shot('practice');
    await go('#/practice/drawers'); await S('.app-choices .app-choice').first().click(); assert.match(await text('main'), /2 of 8/); await axe('drawers');
    await go('#/progress'); await axe('progress'); await shot('progress');
    await go('#/search?q=propofol'); assert.ok(await S('#sres .app-row').count() > 0); await axe('search');
    await S('#sq').first().fill('epinephrine'); await page.waitForTimeout(300);
    if (DRUGS.some(d => d.id === 'adrenaline')) assert.match(await text('#sres'), /Adrenaline/);
    for (const [term, expectRe] of [['ozempic', /GLP-1|semaglutide|Stopping/i], ['txa', /Tranexamic/i], ['low blood pressure', /Hypotension/i]]) {
      await S('#sq').first().fill(term); await page.waitForTimeout(260);
      assert.match(await text('#sres'), expectRe, `search synonym "${term}"`);
    }
    await S('#sq').first().fill('clexane');
    // Wait for the matching snippet, as the previous query can return the same topic.
    await S('#sres a[href="#/learn/preop/medicines"] mark', { hasText: /^(LMWH|enoxaparin)$/i }).first().waitFor();
    await go('#/about'); await axe('about'); assert.match(await text('main'), /Version and updates/);
    assert.match(await text('main'), /Based on the original 4th edition MO handbook \(2026\) by Dr Rachel Chia\./);
    await go('#/nowhere'); assert.match(await text('h1'), /Not found/);
    await go('#/practice/scenario/nope'); assert.match(await text('h1'), /Not found/);
  });

  await step("app core's shell: bar, tab bar, the clear-progress sheet, Settings", async () => {
    await freshPage();
    const m = MODULES[0], t = m.topics[0];
    await go(`#/learn/${m.id}/${t.id}`);
    assert.equal(await page.locator('header.ui-bar .ui-back').innerText(), m.title, 'the back button names the screen above');
    assert.equal(await page.locator('nav.ui-tabbar a.ui-tab[aria-current=page]').getAttribute('href'), '#/learn');
    assert.equal(await page.locator('.ui-bar.is-collapsed').count(), 0, 'bar collapsed at the top');
    await page.evaluate(() => window.scrollTo(0, 600)); await page.waitForFunction(() => document.querySelector('.ui-bar.is-collapsed'));
    assert.equal(await page.locator('.ui-bar-title').innerText(), t.title);
    await barIsFrosted(page);
    await page.evaluate(() => window.scrollTo(0, 0));
    if (!(await S('#markread[aria-pressed=true]').count())) await S('#markread').first().click();
    await go('#/progress');
    const reset = () => page.evaluate(() => document.querySelector('.ui-screen.is-top #reset').click());
    await reset();
    await page.locator('dialog.ui-sheet[open]').waitFor();
    assert.match(await page.locator('dialog.ui-sheet[open]').innerText(), /Clear your progress\?/);
    await shot('sheet'); await axe('clear-progress sheet');
    await page.goBack(); await page.locator('dialog.ui-sheet').waitFor({ state: 'detached' });
    assert.match(page.url(), /#\/progress$/, 'Back closed the sheet and stayed on Progress');
    assert.match(await text('main'), /Topics read\s*[1-9]/, 'nothing was cleared');
    await reset();
    await page.locator('dialog.ui-sheet[open] .app-btn--danger').click();
    await page.locator('dialog.ui-sheet').waitFor({ state: 'detached' });
    await page.waitForFunction(() => /Progress cleared/.test(document.querySelector('.ui-toasts')?.textContent));
    assert.match(await text('main'), /Topics read\s*0/);
    await go('#/settings');
    await S('.ui-version').waitFor();
    const st = await text('main');
    for (const w of ['Clear my progress', 'Version', 'Check for updates', 'Not updating?', 'About this app']) assert.ok(st.includes(w), `Settings lack "${w}"`);
    assert.ok(!st.includes('Install this app'), 'no install button (AGENTS.md: installable, never prompted)');
    await noSideScroll('settings'); await shot('settings'); await axe('settings');
  });

  await step('the patient weight is forgotten after 6 hours, even with the app left open', async () => {
    const p2 = await ctx.newPage();
    await p2.clock.install({ time: new Date('2026-10-15T20:00:00') });
    await p2.goto(BASE + '#/drugs/propofol'); await p2.waitForSelector('body[data-ready]');
    await p2.locator(`${TOP} .patient-edit`).click(); await p2.locator(`${TOP} .p-weight`).fill('120'); await p2.locator(`${TOP} .patient-form button[type=submit]`).click();
    assert.match(await p2.locator(`${TOP} .patient-sum`).innerText(), /120 kg/);
    await p2.clock.fastForward('06:01:00');
    await p2.evaluate(() => { location.hash = '#/drugs'; }); await p2.waitForTimeout(100);
    assert.match(await p2.locator(`${TOP} .patient-sum`).innerText(), /No weight set/);
    await p2.close();
  });

  await step('skip link moves focus to the content without leaving the screen', async () => {
    await go('#/learn');
    await page.focus('.app-skip'); await page.keyboard.press('Enter');
    assert.equal(await text('h1'), 'Anaesthesia Clinical Handbook');
    assert.equal(await page.evaluate(() => document.activeElement?.tagName), 'H1');
  });

  await step('Edit mode opens the raw Learn field and requires edit access after reload', async () => {
    await freshPage();
    const hash = '#/learn/start/duties';
    const duties = MODULES.find(m => m.id === 'start').topics.find(t => t.id === 'duties');
    const index = duties.blocks.findIndex(b => b.t === 'p' && b.text.includes('[PEC assessment]'));
    assert.ok(index >= 0);
    const src = `start/duties#${index}`;
    const block = duties.blocks[index];
    const button = page.getByRole('button', { name: 'Edit', exact: true });
    const link = S(`[data-src="${src}"][data-f="text"] a`).first();
    const editMode = () => page.locator('html').getAttribute('data-edit-mode');
    const topicEdit = S('.topic-edit').first();
    try {
      canEdit = true;
      await go(hash);
      await button.waitFor();
      assert.equal(await button.getAttribute('aria-pressed'), 'false');
      assert.equal(await editMode(), null);
      assert.equal(await topicEdit.isVisible(), false);

      await button.click();
      assert.equal(await topicEdit.isVisible(), true);
      const topicUrl = new URL(await topicEdit.getAttribute('href'));
      assert.equal(topicUrl.origin + topicUrl.pathname, 'https://guides.anantf.com/edit-mo');
      assert.deepEqual(Object.fromEntries(topicUrl.searchParams), { mode: 'topic', page: duties.title, src: 'start/duties' });
      await axe('edit mode');
      await shot('edit-mode');
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      assert.equal(await editMode(), '1');
      await page.reload();
      await button.waitFor();
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      assert.equal(await editMode(), '1');

      await page.evaluate(() => { window.open = url => { window.editUrl = url; }; });
      await link.click();
      assert.equal(new URL(page.url()).hash, hash);
      const editUrl = new URL(await page.evaluate(() => window.editUrl));
      assert.equal(editUrl.origin + editUrl.pathname, 'https://guides.anantf.com/edit-mo');
      assert.deepEqual(Object.fromEntries(editUrl.searchParams), { page: hash, src: src + '/text', quote: block.text });

      canEdit = false;
      await Promise.all([page.waitForResponse('https://anantf.com/ntf/can-edit'), page.reload()]);
      await page.waitForSelector('body[data-ready]');
      assert.equal(await button.count(), 0);
      assert.equal(await editMode(), null);
      assert.equal(await topicEdit.isVisible(), false);

      canEdit = true;
      await page.reload();
      await button.waitFor();
      await button.click();
      assert.equal(await editMode(), null);
      assert.equal(await page.evaluate(() => localStorage.getItem('mo-edit-mode')), null);
    } finally {
      canEdit = false;
    }
  });

  await step('no console errors', async () => { assert.deepEqual(errors, []); });
} finally {
  await b.close();
}
