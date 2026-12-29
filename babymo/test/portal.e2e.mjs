// Browser test of the new sections (Assessments, Morning CBDs, batch page) in demo mode, on a 390 px phone: an MO makes
// a request, a senior signs it, the MO sees the result, a senior marks a CBD, faculty see the batch. Also: nothing is
// lost or signed twice with no signal or a reload, results keep their snapshot, no sideways scroll, no console errors.
// Run from the repo root:  node babymo/test/portal.e2e.mjs      SHOTS=<dir> saves screenshots
const { chromium } = await import(process.env.PLAYWRIGHT_PATH || '/opt/node22/lib/node_modules/playwright/index.mjs');
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const AXE = process.env.AXE_PATH || new URL('./vendor/axe.min.js', import.meta.url).pathname;
const root = new URL('../../', import.meta.url).pathname;
const BASE = 'https://anantf.com/babymo/?demo';
const SHOTS = process.env.SHOTS;
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', json: 'application/json', png: 'image/png', webmanifest: 'application/manifest+json' };

const exe = process.env.CHROMIUM_PATH || (fs.existsSync('/opt/pw-browsers/chromium') && !fs.statSync('/opt/pw-browsers/chromium').isDirectory() ? '/opt/pw-browsers/chromium' : null);
const b = await chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {});
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', acceptDownloads: true });
await ctx.route(/^https:\/\/anantf\.com\//, async route => {
  let rel = decodeURIComponent(new URL(route.request().url()).pathname).replace(/^\//, '');
  if (rel.endsWith('/')) rel += 'index.html';
  const f = path.join(root, rel);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return route.fulfill({ status: 404, body: 'not found' });
  let body = fs.readFileSync(f);
  // a slow save: the demo store waits localStorage T_SLOW ms before it signs or corrects
  if (rel === 'babymo/js/portal/local.js') body = body.toString('utf8').replace(/export async function (sign|correct)\([^)]*\) \{/g, m => m + " await new Promise(r => setTimeout(r, +localStorage.getItem('T_SLOW') || 0));");
  await route.fulfill({ status: 200, contentType: MIME[f.split('.').pop()] || 'application/octet-stream', body });
});
const errors = [];
const page = await ctx.newPage();
page.setDefaultTimeout(10_000);
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

const S = sel => page.locator(sel.split(',').map(s => `.ui-screen.is-top ${s.trim()}`).join(', '));
const text = async sel => (await S(sel).first().innerText()).trim();
const store = () => page.evaluate(() => JSON.parse(localStorage.getItem('bm-portal-demo-v1')));
const noSideScroll = async label => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('.ui-screen.is-top, .ui-screen.is-top *')].every(el => el.closest('.app-sr') || getComputedStyle(el).position === 'absolute' || el.getBoundingClientRect().right <= innerWidth + 1)), true, 'sideways scroll: ' + label);
const axe = async label => {
  if (!fs.existsSync(AXE)) return;
  if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ path: AXE });
  await page.waitForTimeout(350);
  const r = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }));
  const bad = r.violations.filter(v => ['serious', 'critical'].includes(v.impact));
  assert.equal(bad.length, 0, `axe (${label}): ` + bad.map(v => v.id + ' ' + v.nodes[0]?.target + ' ' + v.nodes[0]?.failureSummary?.slice(0, 160)).join('; '));
};
const check = async (name, { shot = name } = {}) => {
  // the screen's slide-in has ended
  await page.waitForFunction(() => !document.getAnimations().some(a => a.playState === 'running'));
  await page.waitForTimeout(100);
  await noSideScroll(name); await axe(name);
  if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await page.evaluate(() => document.querySelector('.ui-toasts')?.replaceChildren()); await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOTS, shot + '.png'), fullPage: false }); }
};
const step = async (name, fn) => { try { await fn(); console.log('ok  ', name); } catch (e) { console.error('FAIL', name, '\n', e.message); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'fail.png') }).catch(() => {}); throw e; } };
const be = async role => { await S('[data-demobar] .app-seg').filter({ hasText: new RegExp(`^${role}$`) }).click(); };
const tap = (box, label) => S(`[data-step="${box}"] .app-seg`).filter({ hasText: new RegExp(`^${label}$`) }).click();
const confirmSign = async () => { await page.click('dialog.ui-sheet [data-yes]'); await page.locator('dialog.ui-sheet').waitFor({ state: 'detached' }); };

// a fresh load each time: after a hash-only move the screen before is still on top for a moment
const open = async hash => { await page.goto('about:blank'); await page.goto(BASE + hash); await page.locator('.ui-screen.is-top h1').waitFor(); };
let rid;
try {
  await step('the start page offers the test version in demo mode', async () => {
    await page.goto(BASE); await S('#go-mo').waitFor();
    assert.match(await text('#go-mo'), /made-up data/);
    await check('start');
    await S('#go-mo').click(); await S('#donext').waitFor();
  });
  await step('MO progress: day N of 30, one Do next card, three rows', async () => {
    assert.match(await text('#day'), /Dr Sample Otter · Day 12 of 30/);
    assert.equal(await S('#donext').count(), 1);
    assert.match(await text('#row-assess'), /2 of 5 done/); assert.match(await text('#row-cbd'), /1 of 5 done/); assert.match(await text('#row-mcq'), /17 of 20/);
    await check('mo-progress');
  });
  await step('the form: steps to read, case fields, the patient warning', async () => {
    await S('#row-assess').click(); await S('#assessments li').first().waitFor(); assert.equal(await S('#assessments li').count(), 5); await check('assessments');
    await S('#assessments a').filter({ hasText: 'Sample DOPS 3' }).click(); await S('#case').waitFor();
    assert.match(await text('#case'), /Don't enter patient names, initials or IDs/);
    await S('#case [name=procedure]').fill('Practice task'); await S('#case [name=asa]').selectOption('2'); await S('#case [name=complexity]').selectOption('4');
    await S('#case [name=focus]').fill('Made-up focus');
    await check('form');
    await page.reload(); await S('#case').waitFor();
    assert.equal(await S('#case [name=procedure]').inputValue(), 'Practice task', 'a reload keeps the case fields');
  });
  await step('I\'m ready: a QR code with a link that holds a random id', async () => {
    await S('#ready').click(); await S('#qr svg path').waitFor();
    const url = await text('#url'); rid = url.split('#/sign/')[1];
    assert.match(rid, /^[A-Za-z0-9_-]{32}$/); assert.ok(url.includes('?demo'));
    assert.match(await text('#left'), /Expires in 1[45]:\d\d/);
    await check('qr');
    if (SHOTS) fs.writeFileSync(path.join(SHOTS, 'qr-url.txt'), url);
    assert.equal(Object.values((await store()).requests).length, 1);
  });
  await step('the MO cannot sign their own request', async () => {
    await open('#/sign/' + rid); await S('#state').waitFor(); assert.match(await text('h1'), /Your own request/);
    await open('#/mo/request/' + rid); await S('#as-assessor').waitFor();
  });
  await step('assessor: nothing is preselected; All yes fills, and can be changed', async () => {
    await S('#as-assessor').click(); await S('#sign').waitFor();
    assert.equal(await S('#sign input:checked').count(), 0); assert.equal(await S('#sign [aria-pressed=true]').count(), 0);
    assert.match(await text('#savestate'), /Not signed yet/);
    await check('sign-empty');
    await S('#do-sign').click(); assert.match(await text('#savestate'), /still to answer/);
    await S('#allyes').click(); assert.equal(await S('#sign [data-step] input[value=yes]:checked').count(), 5);
    await tap('d2', 'No'); await tap('d3', 'N/A');
    await S('[data-rating=r1][data-v="3"]').click(); await S('[data-rating=r2][data-v="1"]').click(); await S('[data-rating=r2][data-v="1"]').click();
    assert.equal(await S('[data-rating=r2][aria-pressed=true]').count(), 0, 'an optional rating can be cleared');
    await S('[data-entrust] .app-seg').filter({ hasText: 'Level 2' }).click();
    await S('[data-feedback="0"]').fill('Made-up feedback'); await S('#comment').fill('Made-up "comment", =1+1');
  });
  await step('a reload keeps every typed answer', async () => {
    await page.reload(); await S('#sign').waitFor();
    assert.equal(await S('#comment').inputValue(), 'Made-up "comment", =1+1'); assert.equal(await S('[data-feedback="0"]').inputValue(), 'Made-up feedback');
    assert.equal(await S('[data-step=d2] input:checked').getAttribute('value'), 'no'); assert.equal(await S('[data-step=b1] input:checked').getAttribute('value'), 'yes');
    assert.equal(await S('[data-rating=r1][data-v="3"]').getAttribute('aria-pressed'), 'true');
    assert.match(await text('#savestate'), /kept on this phone/);
    await check('sign-filled');
  });
  await step('no signal: says it is not saved, keeps the answers, signs nothing', async () => {
    await ctx.setOffline(true);
    await S('#do-sign').click(); await confirmSign();
    await S('#savestate.warn').waitFor(); assert.match(await text('#savestate'), /Not saved yet: no signal.*kept on this phone/s);
    assert.equal((await store()).signoffs[rid], undefined);
    await ctx.setOffline(false);
    await check('sign-offline');   // (axe fetches the stylesheets again, so after the signal is back)
  });
  await step('signal back: signed once, and it says so', async () => {
    await S('#do-sign').click(); await confirmSign();
    await S('#res-signed').waitFor(); assert.match(await text('#savestate'), /Signed and saved/);
    const d = await store(), s = d.signoffs[rid];
    assert.equal(s.assessorEmail, 'sample.senior@example.com'); assert.equal(s.answers.d2, 'no'); assert.equal(s.rev, 1);
    assert.equal(d.requests[rid].status, 'used'); assert.equal(Object.keys(d.signoffs).filter(k => k === rid).length, 1);
    assert.doesNotMatch(await text('#res-overall'), /pass|fail/i, 'no pass or fail is worked out');
    assert.equal(await page.evaluate(r => localStorage.getItem('bm-draft:sample.senior@example.com:' + r), rid), null, 'the draft is cleared');
    await check('signed');
    await page.reload(); await S('#res-signed').waitFor(); assert.match(await text('#savestate'), /Signed and saved/);
    assert.equal((await store()).signoffs[rid].signedAt, s.signedAt, 'opening it again signs nothing');
  });
  await step('a correction within 15 minutes keeps the earlier version', async () => {
    await S('#correct').click(); await S('#sign').waitFor();
    await tap('d2', 'Yes'); await S('#comment').fill('Half-typed correction');
    await page.reload(); await S('#sign, #res-signed').first().waitFor();
    assert.equal(await S('#sign').count(), 1, 'a reload midway stays in the correction');
    assert.equal(await S('#comment').inputValue(), 'Half-typed correction');
    assert.match(await text('#savestate'), /Correction not saved yet/);
    await S('#stop-fix').click(); await S('#res-signed').waitFor(); assert.equal((await store()).signoffs[rid].rev, 1, 'stopping changes nothing');
    await S('#correct').click(); await S('#sign').waitFor(); assert.notEqual(await S('#comment').inputValue(), 'Half-typed correction');
    await tap('d2', 'Yes'); await S('#do-sign').click();
    await S('#res-signed').waitFor();
    const d = await store();
    assert.equal(d.signoffs[rid].rev, 2); assert.equal(d.signoffs[rid].answers.d2, 'yes'); assert.equal(d.history[rid][0].answers.d2, 'no');
  });
  await step('the MO sees the result, from its snapshot', async () => {
    await S('#as-mo').click(); await S('#donext').waitFor(); assert.match(await text('#row-assess'), /3 of 5 done/);
    // the form changes, and then is removed altogether: the signed result is unchanged
    await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('bm-portal-demo-v1')); const f = d.forms.find(x => x.id === 'sample-dops-3'); f.title = 'EDITED TITLE'; f.groups[0].steps[0].text = 'EDITED STEP'; localStorage.setItem('bm-portal-demo-v1', JSON.stringify(d)); });
    await open('#/mo/result/' + rid); await S('#res-signed').waitFor();
    assert.equal(await text('h1'), 'Sample DOPS 3'); assert.doesNotMatch(await S('.bm-demobar + *').first().page().locator('.ui-screen.is-top').innerText(), /EDITED/);
    await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('bm-portal-demo-v1')); d.forms = d.forms.filter(x => x.id !== 'sample-dops-3'); localStorage.setItem('bm-portal-demo-v1', JSON.stringify(d)); });
    await page.reload(); await S('#res-signed').waitFor(); assert.equal(await text('h1'), 'Sample DOPS 3');
    assert.match(await S('.app-row').filter({ hasText: 'Made-up step: says what' }).innerText(), /Yes/);
    await check('mo-result');
    await page.evaluate(() => localStorage.removeItem('bm-portal-demo-v1'));   // the sample forms back
  });
  await step('either-or: only the chosen side is needed; bands from the form, plain numbers without them', async () => {
    await open('#/mo/form/sample-dops-1'); await S('#ready').click(); await S('#as-assessor').click(); await S('#sign').waitFor();
    assert.equal(await S('[data-branch] :visible').count(), 0, 'neither side shows until one is chosen');
    await S('[data-choice=after] .app-seg').filter({ hasText: 'Practice room B' }).click();
    assert.equal(await S('[data-option=a]').isVisible(), false); assert.equal(await S('[data-option=b]').isVisible(), true);
    await S('#allyes').click(); await S('[data-entrust] .app-seg').filter({ hasText: 'Level 3' }).click();
    await S('#do-sign').click(); await confirmSign(); await S('#res-signed').waitFor();
    const s = Object.values((await store()).signoffs).find(x => x.formId === 'sample-dops-1' && !x.id.startsWith('seed'));
    assert.deepEqual(Object.keys(s.answers).sort(), ['b1', 'b2', 'z1', 'z2']); assert.deepEqual(s.choices, { after: 'b' });
    for (const [form, bands] of [['sample-minicex', true], ['sample-dops-2', false]]) {
      await open('#/mo'); await be('MO'); await open('#/mo/form/' + form); await S('#ready').click(); await S('#as-assessor').click(); await S('#sign').waitFor();
      assert.equal(await S('#bands').count(), bands ? 1 : 0, form);
      assert.equal(await S('[data-score]').count(), 9);
      assert.equal(await S('#allyes').count(), bands ? 0 : 1, 'no "All yes" on a form without steps');
      assert.equal(await S('.bm-hint').count(), bands ? 10 : 0, 'descriptions show where the form has them');
      if (!bands) await S('#allyes').click();
      await S('[data-entrust] .app-seg').filter({ hasText: 'Level 1' }).click(); await S('[data-score="8"]').click();
      if (bands) await check('minicex', { shot: 'minicex' });
      await S('#do-sign').click(); await confirmSign(); await S('#res-signed').waitFor();
      const row = await S('#res-overall .app-row').filter({ hasText: 'Global score' }).innerText();
      assert.match(row, bands ? /8 of 9 \(Very Good\)/ : /8 of 9$/);
    }
  });
  await step('expired, cancelled and used requests are refused with a plain message', async () => {
    await open('#/mo'); await be('MO'); await open('#/mo/form/sample-dops-4'); await S('#ready').click(); await S('#qr svg').waitFor();
    const r = (await text('#url')).split('#/sign/')[1];
    await S('#cancel-req').click(); await S('#state').waitFor(); assert.match(await text('h1'), /Cancelled/);
    await be('Assessor'); await open('#/sign/' + r); await S('#state').waitFor(); assert.match(await text('#state'), /cancelled/);
    await open('#/sign/' + rid); await S('#state, #res-signed').first().waitFor();
    await open('#/mo'); await be('MO'); await open('#/mo/form/sample-dops-4'); await S('#ready').click(); await S('#qr svg').waitFor();
    const r2 = (await text('#url')).split('#/sign/')[1];
    await page.evaluate(id => { const d = JSON.parse(localStorage.getItem('bm-portal-demo-v1')); d.requests[id].createdAt -= 16 * 60 * 1000; localStorage.setItem('bm-portal-demo-v1', JSON.stringify(d)); }, r2);
    await S('#as-assessor').click(); await S('#state').waitFor(); assert.match(await text('h1'), /Expired/);
    await open('#/sign/nope-nope-nope-nope-nope-nope'); await S('#state').waitFor(); assert.match(await text('#state'), /does not exist/);
  });
  await step('a request that expires midway: the typed answers can be put into the new one, only by choosing to', async () => {
    await open('#/mo'); await be('MO'); await open('#/mo/form/sample-dops-4'); await S('#ready').click(); await S('#as-assessor').click(); await S('#sign').waitFor();
    const old = page.url().split('#/sign/')[1];
    await S('#comment').fill('Typed before it expired');
    await page.evaluate(id => { const d = JSON.parse(localStorage.getItem('bm-portal-demo-v1')); d.requests[id].createdAt -= 16 * 60 * 1000; localStorage.setItem('bm-portal-demo-v1', JSON.stringify(d)); }, old);
    await S('#do-sign').click(); assert.match(await text('#savestate'), /still to answer/);
    await page.reload(); await S('#state').waitFor(); assert.match(await text('#state'), /expired.*still on this phone/s);
    await open('#/mo'); await be('MO'); await open('#/mo/form/sample-dops-4'); await S('#ready').click(); await S('#as-assessor').click(); await S('#sign').waitFor();
    assert.equal(await S('#comment').inputValue(), '', 'nothing is filled in by itself');
    await S('#use-earlier').click(); await S('#sign').waitFor();
    await page.waitForFunction(() => document.querySelector('.ui-screen.is-top #comment')?.value === 'Typed before it expired');
  });
  await step('an earlier save that landed late never swallows answers changed since', async () => {
    await open('#/mo'); await be('MO'); await open('#/mo/form/sample-dops-2'); await S('#ready').click(); await S('#as-assessor').click(); await S('#sign').waitFor();
    const id = page.url().split('#/sign/')[1];
    await S('#allyes').click(); await S('[data-entrust] .app-seg').filter({ hasText: 'Level 1' }).click(); await S('[data-score="4"]').click();
    // the first try reaches the store while the form is still open (as a write queued with no signal does)
    await page.evaluate(async id => { const B = await import('/babymo/js/portal/local.js'); const d = JSON.parse(localStorage.getItem('bm-draft:sample.senior@example.com:' + id)); await B.sign(id, d.form, d.marks); }, id);
    await S('#comment').fill('Added after the first try');
    await S('#do-sign').click(); await confirmSign();
    await S('#sign #comment, #res-signed').first().waitFor(); await page.waitForTimeout(400);
    assert.equal(await S('#comment').count(), 1, 'the later answers are offered as a correction, not dropped');
    assert.equal(await S('#comment').inputValue(), 'Added after the first try');
    assert.match(await text('#savestate'), /Correction not saved yet/);
    await S('#do-sign').click(); await S('#res-signed').waitFor();
    assert.equal((await store()).signoffs[id].comment, 'Added after the first try');
  });
  const newForm = async () => {
    await open('#/mo'); await be('MO'); await open('#/mo/form/sample-dops-2'); await S('#ready').click(); await S('#as-assessor').click(); await S('#sign').waitFor();
    const id = page.url().split('#/sign/')[1];
    await S('#allyes').click(); await S('[data-entrust] .app-seg').filter({ hasText: 'Level 1' }).click(); await S('[data-score="4"]').click();
    return id;
  };
  await step('nothing can be typed while a sign-off or a correction is saving', async () => {
    const id = await newForm();
    const locked = () => page.evaluate(() => ['#comment', '[data-feedback="0"]', '#allyes'].every(s => !!document.querySelector('.ui-screen.is-top ' + s).closest('[inert]')));
    await page.evaluate(() => localStorage.setItem('T_SLOW', '1500'));
    assert.equal(await locked(), false);
    await S('#do-sign').click(); await confirmSign();
    assert.match(await text('#savestate'), /Saving/); assert.equal(await locked(), true, 'locked while signing');
    await S('#res-signed').waitFor();
    await S('#correct').click(); await S('#comment').fill('Sent correction'); await S('#do-sign').click();
    assert.equal(await locked(), true, 'locked while correcting');
    await S('#res-signed').waitFor(); assert.equal((await store()).signoffs[id].comment, 'Sent correction');
    // a failed save unlocks the form again
    await S('#correct').click(); await S('#comment').fill('Not sent yet'); await ctx.setOffline(true); await S('#do-sign').click();
    await S('#savestate.warn').waitFor(); assert.equal(await locked(), false, 'unlocked after a failed save');
    await ctx.setOffline(false); await S('#stop-fix').click(); await S('#res-signed').waitFor();
    await page.evaluate(() => localStorage.removeItem('T_SLOW'));
  });
  await step('a reload after an earlier save landed keeps the later answers as a correction', async () => {
    for (const late of [false, true]) {
      const id = await newForm();
      await page.evaluate(async id => { const B = await import('/babymo/js/portal/local.js'); const d = JSON.parse(localStorage.getItem('bm-draft:sample.senior@example.com:' + id)); await B.sign(id, d.form, d.marks); }, id);
      await S('#comment').fill('Typed after it was saved');
      if (late) await page.evaluate(id => { const d = JSON.parse(localStorage.getItem('bm-portal-demo-v1')); d.signoffs[id].signedAt -= 16 * 60 * 1000; localStorage.setItem('bm-portal-demo-v1', JSON.stringify(d)); }, id);
      await page.reload(); await S('#sign, #res-signed').first().waitFor();
      if (late) {   // too late to correct: it says so, and offers no correction
        assert.match(await text('#savestate'), /not saved.*15 minutes are over/s); assert.equal(await S('#correct').count(), 0);
        continue;
      }
      assert.equal(await S('#comment').inputValue(), 'Typed after it was saved');
      assert.match(await text('#savestate'), /Correction not saved yet/);
      await page.reload(); await S('#sign').waitFor(); assert.equal(await S('#comment').inputValue(), 'Typed after it was saved', 'and a second reload');
      await S('#do-sign').click(); await S('#res-signed').waitFor();
      assert.equal((await store()).signoffs[id].comment, 'Typed after it was saved');
    }
  });
  await step('typing in a second tab during a slow save is never replaced by older answers, or dropped', async () => {
    for (const late of [false, true]) {
      const id = await newForm();
      await page.evaluate(() => localStorage.setItem('T_SLOW', '2500'));
      await S('#do-sign').click(); await confirmSign();
      const tab = await ctx.newPage(), T = s => tab.locator('.ui-screen.is-top ' + s);
      await tab.goto(page.url()); await T('#sign').waitFor();
      await T('#comment').fill('Edited during the save');
      await S('#savestate:has-text("Correction not saved yet")').waitFor();
      await T('#comment').fill('Newest comment after the save');
      await page.evaluate(() => localStorage.removeItem('T_SLOW'));
      if (late) await page.evaluate(id => { const d = JSON.parse(localStorage.getItem('bm-portal-demo-v1')); d.signoffs[id].signedAt -= 16 * 60 * 1000; localStorage.setItem('bm-portal-demo-v1', JSON.stringify(d)); }, id);
      for (const again of [false, true]) {
        await tab.reload(); await T('#sign, #res-signed').first().waitFor();
        if (late) assert.match(await T('#unsent').innerText(), /Newest comment after the save/, `still there, reload ${again ? 2 : 1}`);
        else assert.equal(await T('#comment').inputValue(), 'Newest comment after the save');
      }
      if (!late) {
        await T('#do-sign').click(); await T('#res-signed').waitFor();
        assert.equal((await store()).signoffs[id].comment, 'Newest comment after the save');
      }
      await tab.close();
    }
  });
  await step('a case unfolds a part at a time, keeps its place through a save, and shows its picture', async () => {
    await page.evaluate(() => localStorage.removeItem('bm-portal-demo-v1'));
    await open('#/mo'); await be('Assessor'); await open('#/cbd/sample-cbd-1'); await S('#more').waitFor();
    const seen = () => S('[data-part]:visible').count();
    assert.equal(await seen(), 1); assert.doesNotMatch(await text('#questions'), /next part|last part/);
    await S('#more').click(); assert.equal(await seen(), 2); assert.equal(await S('#more').isVisible(), true);
    assert.equal(await S('[data-part="1"] ol').getAttribute('start'), '2');
    assert.ok(await S('[data-part="1"] h2').evaluate(h => { const r = h.getBoundingClientRect(), t = document.elementFromPoint(r.left + 8, r.top + r.height / 2); return t === h; }), 'the new part\'s heading is in view, not behind the bar');
    assert.ok(await S('.bm-fig img').evaluate(async i => { await i.decode(); return i.naturalWidth > 0; }));
    await check('case-part');
    await S('#lead').click(); await S('#who').waitFor(); assert.equal(await seen(), 2, 'the same place after a save');
    await S('#more').click(); assert.equal(await seen(), 3); assert.equal(await S('#more').isVisible(), false);
    // a case whose first question already has a "what happens next": only the story shows at first
    await page.evaluate(() => { const k = 'bm-portal-demo-v1', d = JSON.parse(localStorage.getItem(k)); d.forms.find(f => f.id === 'sample-cbd-3').questions = [{ text: 'First?', before: 'Hidden passage' }]; localStorage.setItem(k, JSON.stringify(d)); });
    await open('#/cbd/sample-cbd-3'); await S('#more').waitFor(); assert.equal(await seen(), 0);
    await S('#more').click(); assert.equal(await seen(), 1); assert.match(await text('#questions'), /Hidden passage/); assert.equal(await S('#more').isVisible(), false);
    await open('#/cbd/sample-cbd-2'); await S('#questions').waitFor(); assert.equal(await seen(), 1); assert.equal(await S('#more').isVisible(), false);
    await page.evaluate(() => localStorage.removeItem('bm-portal-demo-v1'));
  });
  await step('a CBD screen opened before someone else\'s change cannot undo it', async () => {
    const other = next => page.evaluate(async next => {
      const B = await import('/babymo/js/portal/local.js'), d = JSON.parse(localStorage.getItem('bm-portal-demo-v1'));
      await new Promise(r => setTimeout(r, 5));   // a later time than the screen's
      await B.saveCbd('sample-batch', 'sample-cbd-4', next, d.sessions['sample-batch__sample-cbd-4'] || null);
    }, next);
    const came = async () => Object.values((await store()).attendance).filter(a => a.caseId === 'sample-cbd-4').map(a => a.moEmail);
    await page.evaluate(() => localStorage.removeItem('bm-portal-demo-v1'));
    await open('#/mo'); await be('Assessor'); await open('#/cbd/sample-cbd-4'); await S('#lead').waitFor();
    await other({ done: true, mos: ['sample.otter@example.com'] });
    await S('#lead').click(); await S('#came').waitFor();
    assert.match(await page.locator('.ui-toast').last().innerText(), /Someone else has just changed/);
    assert.deepEqual(await came(), ['sample.otter@example.com']);
    assert.equal((await store()).sessions['sample-batch__sample-cbd-4'].done, true);
    // the toast's Undo is refused too once someone else has changed it
    await page.evaluate(() => document.querySelector('.ui-toasts')?.replaceChildren());   // the message is over the button
    await S('#undo').click(); await S('#who').waitFor();
    await other({ done: true, mos: ['sample.panda@example.com'] });
    await page.locator('.ui-toast').getByRole('button', { name: 'Undo' }).click();
    await page.locator('.ui-toast:has-text("Someone else has just changed")').waitFor();
    assert.deepEqual(await came(), ['sample.panda@example.com']);
  });
  await step('Morning CBDs: five cases; lead, mark who came, mark done, undo', async () => {
    await open('#/lead'); await S('#lead-cbd').click(); await S('#cases li').first().waitFor();
    assert.equal(await S('#cases li').count(), 5); await check('cbd-list');
    await S('#cases a').filter({ hasText: 'Sample case 2' }).click(); await S('#questions').waitFor();
    assert.equal(await text('#no-model'), 'There are no official model answers yet.');
    await S('#lead').click(); await S('#who').waitFor();
    for (const n of ['Dr Sample Otter', 'Dr Sample Panda']) await S('#who li').filter({ hasText: n }).locator('input').check();
    await page.reload(); await S('#who').waitFor(); assert.equal(await S('#who input:checked').count(), 2, 'a reload keeps the ticks');
    await check('cbd-leading');
    await S('#done').click(); await S('#came').waitFor(); assert.equal(await S('#came li').count(), 2);
    const d = await store(); assert.equal(d.attendance['sample-cbd-2__sample.panda@example.com'].leaderEmail, 'sample.senior@example.com');
    assert.deepEqual(Object.keys(d.sessions['sample-batch__sample-cbd-2']).sort(), ['batch', 'caseId', 'done', 'leaderEmail', 'leaderName', 'stamp', 'updatedAt'], 'no scores');
    await check('cbd-done');
    await S('#undo').click(); await S('#who').waitFor();
    assert.equal((await store()).attendance['sample-cbd-2__sample.panda@example.com'], undefined);
    await S('#who li').filter({ hasText: 'Dr Sample Panda' }).locator('input').check(); await S('#done').click(); await S('#came').waitFor();
    await be('MO'); await S('#row-cbd').waitFor();
  });
  await step('faculty batch page: needs attention first, one MO, CSV', async () => {
    await be('Faculty'); await S('#attention').waitFor();
    assert.match(await text('#attention'), /Dr Sample Panda/); assert.match(await text('#attention'), /Dr Sample Gecko/);
    const all = await S('#attention li, #rest li').allInnerTexts(); assert.equal(all.length, 5);
    assert.match(all[0], /Assessments \d of 5 · CBDs \d of 5/);
    await check('batch');
    const [dl] = await Promise.all([page.waitForEvent('download'), S('#batch-csv').click()]);
    const csv = fs.readFileSync(await dl.path());
    assert.deepEqual([...csv.subarray(0, 3)], [0xef, 0xbb, 0xbf], 'UTF-8 BOM');
    assert.match(csv.toString('utf8'), /Dr Sample Panda/);
    await S('#rest a, #attention a').filter({ hasText: 'Dr Sample Otter' }).click(); await S('#mo-signoffs').waitFor();
    await check('batch-mo');
    await S('#mo-signoffs a').first().click(); await S('#res-signed').waitFor();
    await open('#/faculty/results'); await S('#go-batch').waitFor(); await check('results-link');
    await open('#/faculty/people'); await S('#mf').waitFor(); assert.match(await text('#mf'), /Assessor/); await check('people');
  });
  await step('the new screens stay readable if the page goes dark', async () => {
    await open('#/mo'); await be('MO'); await S('#donext').waitFor();
    await page.emulateMedia({ colorScheme: 'dark' });
    await check('mo-progress-dark-phone');
    await open('#/mo/form/sample-dops-1'); await S('#case').waitFor(); await check('form-dark-phone');
  });
  assert.deepEqual(errors, [], 'console errors: ' + errors.join(' | '));
  console.log('babymo portal e2e: all steps ok');
} catch (e) { console.error(e.message, await page.evaluate(() => JSON.stringify([location.hash, [...document.querySelectorAll('.ui-screen')].map(x => [x.dataset.route, x.className, x.checkVisibility()])])).catch(() => '')); process.exitCode = 1; } finally { await b.close(); }
