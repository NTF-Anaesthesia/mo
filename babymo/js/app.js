// Baby MO test: the MOs' test (name + passphrase) and the faculty's Results, Paper, People and Settings (Google sign-in).
// One page; every screen is a hash route (#/ready, #/faculty/paper/<id>, ...) drawn by app core's router, with app
// core's bar, tab bar, sheets and toasts (core.anawj.com/ui, the version index.html pins), in the NTF look: the content
// is the shared phone-app kit (https://design.anantf.com/v1/app.css, DESIGN-APP.md) plus style.css.
// Questions come from the shared question bank (../qbank/): the paper qbank/papers/babymo.json and the bank
// qbank/bank/questions.json, read-only here. Sign-in, settings and results go through store.js (Firebase, or this
// browser only in demo mode). Faculty don't edit questions here: they suggest changes in the qbank app.

import { api, mode, isDemo } from './store.js';
import * as L from './logic.js';
import { resolvePaper, STATUS_LABEL } from '../../qbank/js/bank.js';
import * as U from './ui.js';
import { NEW_SECTIONS_ON } from './flags.js';
import { createRouter, matchRoute } from '@core/ui/router';
import { largeTitle } from '@core/ui/large-title';
import { tabBarRoom } from '@core/ui/tab-bar';
import { toaster } from '@core/ui/toast';
import { popSheet } from '@core/ui/pop-sheet';
import { sheetsSettled } from '@core/ui/detent-sheet';

const { esc, nl, icon, chevron } = U;
// Assessments and Morning CBDs are a test version (flags.js): in demo mode (?demo) only, unless the constant is on.
// The last clause is TEST ONLY: test/cloud.e2e.mjs runs them against the local emulators (cloud mode on localhost).
const DEMO_PORTAL = mode === 'local' && isDemo;
const PORTAL_ON = NEW_SECTIONS_ON || DEMO_PORTAL
  || (mode === 'cloud' && ['localhost', '127.0.0.1'].includes(location.hostname) && ['emu', 'portal'].every(k => new URLSearchParams(location.search).has(k)));
const PAPER_URL = new URL('../../qbank/papers/babymo.json', import.meta.url);
const BANK_URL = new URL('../../qbank/bank/questions.json', import.meta.url);
const QBANK_APP = new URL('../../qbank/', import.meta.url);
const bankImg = file => new URL('../../qbank/' + file, import.meta.url).href;

const lsGet = k => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked: the page still works, without resume */ } };
const lsDel = k => { try { localStorage.removeItem(k); } catch { /* ignore */ } };
const lsJson = k => { try { return JSON.parse(lsGet(k) || 'null'); } catch { return null; } };

const S = {
  user: null,          // signed-in person (faculty, or the MO's anonymous login)
  role: null,          // 'admin' | 'editor' | null
  stored: null,        // config/test from Firebase (faculty and MOs with a session)
  paper: null,         // { paper, pool (ready, with must/level), all, settings, byId }
  attempts: [], counts: [], loaded: {},
  name: lsGet('mo-name') || '',
  attempt: lsJson('mo-attempt'),   // a sitting being prepared (screen Ready) or in progress (items)
  last: lsJson('mo-last'),         // the last finished sitting on this phone
  pending: 0,          // faculty access requests waiting
  dirty: false,        // unsaved changes on the Settings screen
  leaving: false,      // the test's own Leave (or Done, Not now) is going back: the Back guard lets it
  cohort: '',          // the Results screen's cohort filter
};
let userReady;
const userKnown = new Promise(r => (userReady = r));
// every change to what a screen shows bumps dataV; a screen drawn before it is drawn again when it shows (Back, a tab)
let dataV = 0;
const bump = () => { dataV++; };

// ---------- helpers ----------
function errText(e) {
  return ({ permission: 'You do not have permission to do that.', offline: 'No signal right now. Try again when you are online.', paper: "Couldn't load the questions. Check your signal.", 'not-found': 'That could not be found.' })[e?.code] || 'Something went wrong. Try again.';
}
const busy = async (btn, fn) => {
  if (btn) { if (btn.getAttribute('aria-disabled') === 'true') return; btn.setAttribute('aria-disabled', 'true'); }
  try { return await fn(); } finally { if (btn) btn.removeAttribute('aria-disabled'); }
};
function download(name, text, type = 'text/csv') {
  const url = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}
const today = () => new Date().toISOString().slice(0, 10);
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

async function loadPaper(force) {
  if (S.paper && !force) return S.paper;
  try {
    const get = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
    const [paper, bank] = await Promise.all([get(PAPER_URL), get(BANK_URL)]);
    const r = resolvePaper(paper, bank.questions || []);
    S.paper = { paper, ...r, byId: new Map(r.all.map(q => [q.id, q])) };
    return S.paper;
  } catch (e) { throw Object.assign(new Error('paper'), { code: 'paper', cause: e }); }
}
const settingsNow = () => L.effectiveSettings({ ...(S.paper?.settings || {}), title: S.paper?.paper?.title }, S.stored);

// ---------- the shell: app core's bar, tab bar, screens, sheets and toasts ----------
// The router keeps the screens under the one showing in the page (hidden, so Back shows them at once where they were),
// so ids repeat: every lookup is inside one screen (the one a view draws, else the one showing), then the bar.
const app = document.getElementById('app'), bar = document.getElementById('bar'), tabbar = document.getElementById('tabbar');
const byId = id => document.getElementById(id);
let router = null;
const top = () => router?.current()?.screen || null;
const $ = s => (top() || app).querySelector(s) || bar.querySelector(s);
const $$ = s => [...(top() || app).querySelectorAll(s)];
/** what a view draws into: its screen, the signal that ends when the screen is dropped or drawn again, and lookups in it */
const viewOf = (screen, ctx) => ({ screen, signal: ctx.signal, how: ctx.how, place: ctx.place, $: s => screen.querySelector(s) || bar.querySelector(s), $$: s => [...screen.querySelectorAll(s)] });

// one grouped-list row: a link (href), a button (button: true) or plain
function row({ href, button, id, title, sub = '', lead = '', trail = '', cls = '', clamp = false, attrs = '', chev = !!href }) {
  const tag = href ? 'a' : button ? 'button' : 'div';
  const open = `<${tag} class="app-row ${cls}"${href ? ` href="${href}"` : ''}${button ? ' type="button"' : ''}${id ? ` id="${id}"` : ''}${attrs}>`;
  return `<li>${open}${lead}<span class="app-row-body"><span class="app-row-title${clamp ? ' bm-clamp' : ''}">${title}</span>${sub ? `<span class="app-row-sub">${sub}</span>` : ''}</span>${trail}${chev ? chevron : ''}</${tag}></li>`;
}
const section = (header, inner, { id = '', footer = '', cls = '' } = {}) => `<section class="app-section ${cls}">${header ? `<h2 class="app-section-header">${header}</h2>` : ''}<ul class="app-list"${id ? ` id="${id}"` : ''}>${inner}</ul>${footer ? `<p class="app-section-footer">${footer}</p>` : ''}</section>`;
const tile = (svg, cls = '') => `<span class="app-row-icon ${cls}" aria-hidden="true">${svg}</span>`;
const markOf = it => { const ok = it.picked === it.answer; return `<span class="bm-mark ${ok ? 'is-ok' : it.picked == null ? 'is-none' : 'is-bad'}" aria-hidden="true">${ok ? icon.tick : it.picked == null ? '' : icon.cross}</span>`; };
const passBadge = pass => `<span class="app-badge ${pass ? 'app-badge--ok' : 'app-badge--bad'}">${pass ? 'Pass' : 'Not yet'}</span>`;

// Draw a view into its own screen: the content, and at the bottom a toolbar or Settings' Save bar (both inside the
// screen, so they leave with it). The screen keeps the rest of what it asked for (title, back, tabs, the test's session
// bar and its buttons' handlers), so the bar and tab bar are set again whenever it shows. Returns false, painting
// nothing, when the screen has been dropped or drawn again since the view started (it loaded for a screen that's gone),
// or when the faculty were signed out while it loaded (the sign-in stays).
//   title: the bar's title; back: { to, label, fixed } a back button (to: where it goes when the router has no screen
//   before; fixed: always there); tabs: the faculty tab bar shows; session: the test's bar { lead, mid, end, extra };
//   on: { <button id>: handler } for buttons in the bar; onBack: runs when the bar's back button is pressed.
function paint(v, cfg) {
  if (v.signal.aborted || !v.screen.isConnected) return false;
  if (!L.facultyPaintAllowed(cfg.tabs, S.role)) return false;
  const { body = '', toolbar = '', savebar = '' } = cfg;
  v.screen.innerHTML = body + (savebar && savebar !== true ? `<div class="bm-savebar">${savebar}</div>` : '') + (toolbar ? `<div class="app-toolbar"><div class="app-toolbar-inner">${toolbar}</div></div>` : '');
  localRefs(v.screen);
  v.screen.classList.toggle('bm-pushed', !v.screen.querySelector('.app-large-title'));
  v.screen.bm = cfg;
  if (top() === v.screen) chrome(v.screen);
  return true;
}
// Ids repeat across the kept screens, and an id reference (aria-labelledby, aria-describedby) finds the first one in the
// page: an older screen's. Point them at this screen's own elements instead (element references; a browser without
// them keeps the id, as before).
const REFS = [['aria-labelledby', 'ariaLabelledByElements'], ['aria-describedby', 'ariaDescribedByElements']];
function localRefs(screen) {
  for (const [attr, prop] of REFS) {
    if (!(prop in Element.prototype)) continue;
    for (const el of screen.querySelectorAll(`[${attr}]`)) {
      const els = el.getAttribute(attr).split(/\s+/).filter(Boolean).map(id => screen.querySelector('#' + CSS.escape(id))).filter(Boolean);
      if (els.length) el[prop] = els;
    }
  }
}
const barTitle = largeTitle(bar, null);
function chrome(screen) {
  const c = screen?.bm; if (!c) return;
  const tabs = !!c.tabs;
  tabbar.hidden = !tabs;
  document.body.classList.toggle('app-has-tabbar', tabs);
  document.body.classList.toggle('app-has-toolbar', !!c.toolbar);
  document.body.classList.toggle('bm-has-savebar', !!c.savebar);
  document.body.classList.toggle('bm-focus', !!c.session);
  bar.classList.toggle('bm-session', !!c.session);
  if (c.session) {
    byId('bar-lead').innerHTML = c.session.lead; byId('bar-mid').innerHTML = c.session.mid;
    byId('bar-end').innerHTML = c.session.end; byId('bar-extra').innerHTML = c.session.extra || '';
  } else {
    const up = c.back ? (c.back.fixed ? c.back.to : router.backTarget() ?? c.back.to) : null;
    byId('bar-lead').innerHTML = up ? `<a class="ui-back" href="#${esc(up)}" data-route="off"${c.back.id ? ` id="${c.back.id}"` : ''}><span>${esc(c.back.label || shortOf(up))}</span></a>` : '';
    byId('bar-mid').innerHTML = `<p class="ui-bar-title" aria-hidden="true">${esc(c.title)}</p>`;
    byId('bar-end').innerHTML = c.end || '';
    byId('bar-extra').innerHTML = '';
  }
  document.title = (c.title ? c.title + ' · ' : '') + 'Baby MO test';
  const big = screen.querySelector('.app-large-title');
  barTitle.watch(big);
  if (!big) bar.classList.add('is-collapsed');   // a pushed screen: its title shows in the bar at once
}
// the bar's buttons: the back button, and the session's (what each does is kept with the screen showing)
bar.addEventListener('click', e => {
  const c = top()?.bm;
  if (e.target.closest('.ui-back')) {
    e.preventDefault();
    c?.onBack?.();
    if (c?.back?.fixed) go(c.back.to); else router.back();
    return;
  }
  const b = e.target.closest('button[id]'), f = b && c?.on?.[b.id];
  if (f) f(e);
});
/** The name a back button gives the screen at `url`. */
function shortOf(url) {
  const m = matchRoute(routes, url);
  return m?.route.short ? m.route.short(m.params, m.query) : 'Back';
}
/** Runs once the screen being drawn has been drawn (a move on from it). */
const later = f => setTimeout(f, 0);

// app core's sheets, in the kit's shape: a title, a body, a foot of buttons. Back, Esc, the backdrop, Close and a drag
// down close it (each open sheet is a history entry at the same place, so the router leaves the screen alone).
const openSheets = new Set();
function openSheet({ title, body = '', foot = '', cls = '' }) {
  const box = document.createElement('div');
  box.className = 'bm-sheet-content';
  box.innerHTML = body;
  const parts = [box];
  if (foot) { const f = document.createElement('div'); f.className = 'bm-sheet-foot'; f.innerHTML = foot; parts.push(f); }
  const { sheet, close, closed } = popSheet({ title, body: parts, done: 'Close', className: `bm-sheet ${cls}`.trim() });
  const h = sheet.querySelector('.ui-sheet-head h2'); h.tabIndex = -1; h.focus({ preventScroll: true });
  const entry = { el: sheet, closed, close: () => { close(); return closed.then(() => sheetsSettled()); } };
  openSheets.add(entry);
  closed.then(() => openSheets.delete(entry));
  return entry;
}
const sheetOpen = () => openSheets.size > 0;
const closeSheets = async () => { if (openSheets.size) { await Promise.all([...openSheets].map(e => e.close())); await sheetsSettled(); } };
// a yes/no question as a sheet: true for the main button
function confirmSheet({ title, body = '', ok = 'OK', cancel = 'Cancel', danger = false }) {
  const s = openSheet({ title, body: `<div class="app-text">${body}</div>`, foot: `<div class="app-btn-row" style="margin:0"><button type="button" class="app-btn app-btn--outline" data-no>${esc(cancel)}</button><button type="button" class="app-btn ${danger ? 'app-btn--danger' : 'app-btn--primary'}" data-yes>${esc(ok)}</button></div>` });
  let said = false;
  s.el.querySelector('[data-yes]').addEventListener('click', () => { said = true; s.close(); });
  s.el.querySelector('[data-no]').addEventListener('click', () => s.close());
  return s.closed.then(() => sheetsSettled()).then(() => said);
}

// app core's toasts, one at a time (a new one takes the place of the one showing); action: { label, fn } (Undo, Restart)
const toasts = toaster(document.body);
function toast(msg, { action, ms = 4000 } = {}) {
  toasts.show(msg, { ms: action ? Math.max(ms, 6000) : ms, swap: true, ...(action ? { action: { label: action.label, run: () => action.fn() } } : {}) });
}

// go('/faculty/results') opens a screen; { replace: true } puts it in place of this one. Open sheets close first.
async function go(url, { replace = false } = {}) {
  await closeSheets();
  router.go(url.replace(/^#/, ''), { replace });
}
// back to the start from the test's own screens (Leave, Done, Not now): Back when the start is the screen before (it
// shows again where it was), else the start in place of this screen
async function toStart() {
  await closeSheets();
  S.leaving = true;
  if (router.backTarget() === '/') router.back(); else router.go('/', { replace: true });
}
// a save that ended: the screen it was for is drawn again if it is still the one showing; others redraw when they show
const again = v => { bump(); if (top() === v.screen) router.refresh(); };

function pills({ outbox: showOutbox = true } = {}) {
  const out = [];
  if (!navigator.onLine) out.push('<span class="app-badge app-badge--warn">Offline</span>');
  if (mode === 'local') out.push(`<span class="app-badge app-badge--ink bm-demo">${isDemo ? 'Demo' : 'Not connected'}: this browser only</span>`);
  const n = outbox().length;
  if (showOutbox && n) out.push(`<span class="app-badge app-badge--warn" id="outpill">${n === 1 ? 'Saving your result…' : `Saving ${n} results…`}</span>`);
  return `<div class="bm-pills">${out.join('')}</div>`;
}
window.addEventListener('online', () => repaintPills()); window.addEventListener('offline', () => repaintPills());
function repaintPills() {
  for (const screen of router?.screens() || []) {
    const el = screen.querySelector('.bm-pills');
    if (el) el.outerHTML = pills({ outbox: !(screen.dataset.route || '').startsWith('/faculty') });
  }
}
const errorPanel = (e, retry = true) => `<div class="app-panel" role="alert"><p class="app-text">${esc(errText(e))}</p>${retry ? '<button type="button" class="app-btn app-btn--secondary app-btn--compact" id="retry-route">Try again</button>' : ''}</div>`;
function errorScreen(v, e) {
  if (!paint(v, { title: 'Something went wrong', back: { to: '/', label: 'Start', fixed: true }, body: `<h1 class="app-large-title">Something went wrong</h1>${errorPanel(e)}` })) return;
  v.$('#retry-route')?.addEventListener('click', () => router.refresh());
}

// the faculty tab bar (app core's nav.ui-tabbar, drawn once); the router marks the tab showing (aria-current)
const TABS = [['results', 'Results'], ['paper', 'Paper'], ['people', 'People'], ['settings', 'Settings']];
tabbar.innerHTML = TABS.map(([k, t]) => `<a class="ui-tab" href="#/faculty/${k}" data-route-tab="${k}"><span class="ui-tab-icon bm-tab-icon" aria-hidden="true">${icon[k]}</span>${t}</a>`).join('');
tabBarRoom(tabbar);
/** the People tab's badge: access requests waiting */
function paintBadge() {
  const t = tabbar.querySelector('[data-route-tab="people"]');
  t.querySelector('.app-tab-badge')?.remove(); t.querySelector('.app-sr')?.remove();
  if (S.pending) {
    t.querySelector('.bm-tab-icon').insertAdjacentHTML('beforeend', `<span class="app-tab-badge">${S.pending}</span>`);
    t.insertAdjacentHTML('beforeend', `<span class="app-sr">, ${S.pending} waiting</span>`);
  }
}
async function refreshPending() {
  try { const n = (await api.listRequests()).length; if (n !== S.pending) { S.pending = n; paintBadge(); } } catch { /* not allowed or offline: no badge */ }
}

// ========== MO: start, ready, test, result ==========
function viewStart(v) {
  const a = S.attempt;
  if (a?.items && L.secondsLeft(a.startedAt, a.settings.minutes) <= 0) { later(() => finish(true)); return; }
  const answered = a?.items ? a.items.filter(i => i.picked != null).length : 0;
  const last = S.last, ls = last && L.summarise(last);
  const resume = a?.items ? `<div class="app-card app-card--accent" id="resume"><p class="app-kicker">Test in progress</p><p class="app-card-title">Question ${(a.idx || 0) + 1} of ${a.items.length}</p><p class="app-small app-muted" style="margin:0">${answered} answered · ${L.clock(L.secondsLeft(a.startedAt, a.settings.minutes))} left. The clock keeps running while you are away.</p><div class="app-card-actions"><a class="app-btn app-btn--primary" href="#/test" id="resume-go">Resume the test</a></div></div>` : '';
  paint(v, {
    title: 'Baby MO test',
    body: `${pills()}
    <h1 class="app-large-title">Baby MO test</h1>
    <p class="app-large-sub">For new medical officers in NTFGH anaesthesia. Enter your name and the passphrase you were given.</p>
    ${resume || `<form id="start" autocomplete="off" novalidate>
      <label class="app-field"><span class="app-field-label">Your name</span><input class="app-input" id="f-name" required maxlength="80" value="${esc(S.name)}" autocomplete="name" placeholder="As on the roster" enterkeyhint="next"></label>
      <label class="app-field"><span class="app-field-label">Passphrase</span><input class="app-input" id="f-pass" required type="password" autocomplete="off" enterkeyhint="go" aria-describedby="start-err"${mode === 'local' ? ' placeholder="demo"' : ''}></label>
      <p id="start-err" class="app-field-error" role="alert" hidden></p>
      <div class="app-btn-stack"><button class="app-btn app-btn--primary app-btn--block" type="submit" id="start-go">Start</button></div>
    </form>`}
    ${last ? section('On this phone', row({ href: '#/result', title: 'Your last result', sub: `${esc(last.name)}: ${ls.score} of ${ls.total}, ${ls.pass ? 'pass' : 'not yet'}`, lead: tile(icon.results) })) : ''}
    ${portal ? portal.startSection() : ''}
    <p id="install" class="app-small app-muted" hidden></p>
    ${section('Faculty', row({ href: '#/faculty/results', id: 'faculty-link', title: 'Faculty sign in', sub: 'Results, the paper and the faculty list', lead: tile(icon.person) }))}
    ${U.versionLine()}`,
  });
  const { $ } = v;
  paintInstall(v.screen); U.paintVersion('babymo-', v.screen);
  $('#start')?.addEventListener('submit', async ev => {
    ev.preventDefault();
    const name = $('#f-name').value.trim().replace(/\s+/g, ' '), pass = $('#f-pass').value;
    const err = $('#start-err'); err.hidden = true; $('#f-pass').removeAttribute('aria-invalid');
    if (!name || !pass) { err.textContent = !name ? 'Type your name.' : 'Type the passphrase.'; err.hidden = false; (name ? $('#f-pass') : $('#f-name')).focus(); return; }
    await busy($('#start-go'), async () => {
      try {
        await api.startSession(name, pass);
        S.name = name; lsSet('mo-name', name);
        await prepareAttempt(name);
        go('/ready');
      } catch (e) {
        err.textContent = e.code === 'bad-passphrase' ? 'That passphrase is not right. Check it with your supervisor.'
          : e.code === 'empty' ? 'There are no questions ready yet. Please tell the faculty.'
          : e.code === 'limit' ? `You have used all ${e.max} of your attempts. Please speak to the faculty.`
          : errText(e);
        if (e.code === 'bad-passphrase') $('#f-pass').setAttribute('aria-invalid', 'true');
        err.hidden = false;
      }
    });
  });
}
// Load the settings and the paper, check how many attempts this person has used. Throws 'empty' or 'limit'.
async function prepareAttempt(name) {
  S.stored = await api.getSettings();
  await loadPaper(true);
  const st = settingsNow();
  if (!S.paper.pool.length) throw Object.assign(new Error('empty'), { code: 'empty' });
  const key = L.attemptKey(st.cohort, name), used = await api.getAttemptCount(key);
  if (used >= st.maxAttempts) throw Object.assign(new Error('limit'), { code: 'limit', used, max: st.maxAttempts });
  S.attempt = {
    id: L.newId(), name, view: 'ready', cohort: st.cohort, intro: st.intro, key, attemptNo: used + 1, maxAttempts: st.maxAttempts,
    settings: { title: st.title, count: Math.min(st.count, S.paper.pool.length), passMark: st.passMark, minutes: st.minutes, review: st.review, hardCount: st.hardCount },
  };
  saveAttempt();
}
const saveAttempt = () => { bump(); if (S.attempt) lsSet('mo-attempt', JSON.stringify(S.attempt)); else lsDel('mo-attempt'); };

function viewReady(v) {
  const a = S.attempt;
  if (!a || a.items) { later(() => router.go(a?.items ? '/test' : '/', { replace: true })); return; }
  const st = a.settings, n = st.count;
  const fact = (svg, t) => row({ title: t, lead: tile(svg) });
  const cancel = () => { S.attempt = null; saveAttempt(); };
  paint(v, {
    title: 'Ready', back: { to: '/', label: 'Start', id: 'ready-back' }, onBack: cancel,
    body: `${pills()}
    <h1 class="app-large-title">Ready, ${esc(a.name)}?</h1>
    <p class="app-large-sub" id="ready-sum">${n} questions · ${st.minutes} minutes · pass ${st.passMark}% · attempt ${a.attemptNo} of ${a.maxAttempts}</p>
    ${a.intro ? `<div class="app-panel"><p class="app-text" style="margin:0">${nl(a.intro)}</p></div>` : ''}
    ${section('Before you begin', [
      fact(icon.tick, `You pass with <b>${L.passCount(n, st.passMark)} or more</b> right out of ${n}.`),
      fact(svgClock, 'The clock starts when you tap Begin, and keeps running if you leave the app.'),
      fact(icon.flag, 'One answer each, no negative marking. You can change answers and flag questions until you submit.'),
      fact(icon.play, 'If the time runs out, your answers are submitted for you.'),
    ].join(''))}`,
    toolbar: '<button type="button" class="app-btn app-btn--outline" id="cancel">Not now</button><button type="button" class="app-btn app-btn--primary" id="go">Begin</button>',
  });
  const { $ } = v;
  $('#cancel').addEventListener('click', () => { cancel(); toStart(); });
  $('#go').addEventListener('click', ev => busy(ev.currentTarget, async () => {
    try { await loadPaper(); } catch (e) { return toast(errText(e), { ms: 6000 }); }
    let no = a.attemptNo;
    try { no = await api.bumpAttempt(a.key); }   // the attempt is used up now, so closing the page and starting again is not a free look
    catch (e) {
      if (e.code === 'limit') { cancel(); toast('You have used all your attempts. Please speak to the faculty.', { ms: 7000 }); return toStart(); }
      return toast(e.code === 'offline' ? 'No signal. Begin needs a signal to count your attempt; try again in a moment.' : 'Could not begin: ' + errText(e), { ms: 7000 });
    }
    const items = L.drawTest(S.paper.pool, st);
    S.attempt = { ...a, view: 'q', idx: 0, flags: [], startedAt: Date.now(), items, attemptNo: no };
    saveAttempt();
    go('/test', { replace: true });   // the test takes Ready's place: Back from it is the start (and is held: see the guard)
  }));
}
const svgClock = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';

// ---- the test ----
// Drawn again in place for every move (Next, Back, a dot in the navigator): the clock and its handlers go with the
// screen's signal.
function viewTest(v) {
  const a = S.attempt;
  if (!a?.items) { later(() => router.go('/', { replace: true })); return; }
  if (L.secondsLeft(a.startedAt, a.settings.minutes) <= 0) { later(() => finish(true)); return; }
  const n = a.items.length, i = Math.min(Math.max(a.idx || 0, 0), n - 1), it = a.items[i], flagged = a.flags.includes(i);
  const done = a.items.filter(x => x.picked != null).length;
  const move = to => { a.idx = to; saveAttempt(); router.refresh(); window.scrollTo(0, 0); byId('stem')?.focus({ preventScroll: true }); };
  paint(v, {
    title: `Question ${i + 1}`,
    session: {
      lead: `<button type="button" class="app-bar-btn" id="leave" aria-label="Leave the test">${icon.close}</button>`,
      mid: `<button type="button" class="app-pill bm-qpill" id="qpill" aria-label="Question ${i + 1} of ${n}. Show all questions">${icon.grid}<span>Q ${i + 1}/${n}</span></button>`,
      end: `<button type="button" class="app-bar-btn bm-timer" id="timer" aria-label="Time left. Tap to hide the timer"></button><button type="button" class="app-bar-btn bm-flag" id="flag" aria-pressed="${flagged}" aria-label="Flag this question">${icon.flag}</button>`,
      extra: `<progress class="app-progress bm-bar-progress" id="progress" max="${n}" value="${done}" aria-label="Questions answered: ${done} of ${n}"></progress>`,
    },
    on: {
      leave: async () => { if (await confirmSheet({ title: 'Leave the test?', body: '<p>Your answers are kept. The clock keeps running: come back to this page to carry on.</p>', ok: 'Leave', cancel: 'Keep going' })) toStart(); },
      qpill: () => navigatorSheet(move),
      timer: () => { a.hideTimer = !a.hideTimer; saveAttempt(); tick(); },
      flag: ev => {
        const on = !a.flags.includes(i);
        a.flags = on ? [...a.flags, i] : a.flags.filter(x => x !== i); saveAttempt();
        ev.target.closest('button').setAttribute('aria-pressed', String(on)); U.announce(on ? 'Flagged' : 'Flag removed');
      },
    },
    body: `${it.topic ? `<p class="app-kicker" style="margin-top:12px">${esc(it.topic.replace(/; /g, ' · '))}</p>` : ''}
      <h1 class="bm-stem" id="stem" tabindex="-1">${nl(it.stem)}</h1>
      ${it.image ? `<img class="bm-qimg" src="${esc(bankImg(it.image))}" alt="Picture for this question" id="qimg">` : ''}
      <div class="app-choices" role="group" aria-labelledby="stem">${it.options.map((o, k) => `<button type="button" class="app-choice" data-k="${k}" aria-pressed="${it.picked === k}"><span class="app-choice-letter" aria-hidden="true">${L.LETTERS[k]}</span><span class="app-choice-text"><span class="app-sr">${L.LETTERS[k]}, </span>${nl(o)}</span></button>`).join('')}</div>`,
    toolbar: `<button type="button" class="app-btn app-btn--outline" id="prev"${i === 0 ? ' aria-disabled="true"' : ''}>${icon.back}Back</button><button type="button" class="app-btn app-btn--outline" id="clear"${it.picked == null ? ' aria-disabled="true"' : ''}>Clear</button>${i < n - 1 ? `<button type="button" class="app-btn app-btn--primary" id="next">Next${icon.forward}</button>` : '<button type="button" class="app-btn app-btn--primary" id="finish">Finish</button>'}`,
  });
  const { $, $$ } = v;
  const progress = () => {
    const d = a.items.filter(x => x.picked != null).length, pb = byId('progress');
    if (pb) { pb.value = d; pb.setAttribute('aria-label', `Questions answered: ${d} of ${n}`); }
  };
  $$('.app-choice').forEach(b => b.addEventListener('click', () => {
    it.picked = +b.dataset.k; saveAttempt(); U.haptic();
    $$('.app-choice').forEach(c => c.setAttribute('aria-pressed', String(+c.dataset.k === it.picked)));
    $('#clear').removeAttribute('aria-disabled'); progress();
  }));
  $('#clear').addEventListener('click', () => {
    if (it.picked == null) return;
    it.picked = null; saveAttempt();
    $$('.app-choice').forEach(c => c.setAttribute('aria-pressed', 'false'));
    $('#clear').setAttribute('aria-disabled', 'true'); progress(); U.announce('Answer cleared');
  });
  $('#prev').addEventListener('click', () => { if (i > 0) move(i - 1); });
  $('#next')?.addEventListener('click', () => move(i + 1));
  $('#finish')?.addEventListener('click', () => checkSheet(move));
  $('#qimg')?.addEventListener('click', () => openSheet({ title: 'Picture', cls: 'bm-sheet-large', body: `<img src="${esc(bankImg(it.image))}" alt="Picture for this question, enlarged" style="width:100%;height:auto;border-radius:12px">` }));
  const tick = () => {
    if (v.signal.aborted) return;
    const s = L.secondsLeft(a.startedAt, a.settings.minutes), t = byId('timer');
    if (t && top() === v.screen) {
      t.classList.toggle('is-low', s <= 300); t.classList.toggle('is-hidden-time', !!a.hideTimer);
      t.textContent = a.hideTimer ? 'Show timer' : L.clock(s);
      const m = Math.ceil(s / 60), label = a.hideTimer ? 'Show the timer' : `Time left ${m} minute${m === 1 ? '' : 's'}. Tap to hide the timer`;
      if (t.getAttribute('aria-label') !== label) t.setAttribute('aria-label', label);
    }
    if (s <= 0) { clearInterval(timer); finish(true); return; }
    for (const mark of [300, 60]) if (s <= mark && !(a.said || []).includes(mark)) { a.said = [...(a.said || []), mark]; saveAttempt(); U.announce(mark === 300 ? '5 minutes left' : '1 minute left'); }
  };
  const timer = setInterval(tick, 1000);
  v.signal.addEventListener('abort', () => clearInterval(timer), { once: true });
  later(tick);   // once the bar is set (onShow, for a screen the router is showing)
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.attempt?.items && L.secondsLeft(S.attempt.startedAt, S.attempt.settings.minutes) <= 0) finish(true); });

function navigatorSheet(move) {
  const a = S.attempt, cur = a.idx || 0;
  const d = openSheet({
    title: 'All questions',
    body: `<ol class="bm-navgrid">${a.items.map((it, i) => `<li><button type="button" class="bm-dot${it.picked != null ? ' is-done' : ''}${a.flags.includes(i) ? ' is-flag' : ''}${i === cur ? ' is-cur' : ''}" data-i="${i}" aria-label="Question ${i + 1}, ${it.picked == null ? 'not answered' : 'answered'}${a.flags.includes(i) ? ', flagged' : ''}${i === cur ? ', current' : ''}">${i + 1}</button></li>`).join('')}</ol>
      <ul class="bm-legend" aria-hidden="true"><li><i></i>Not answered</li><li><i class="is-done"></i>Answered</li><li><i class="is-flag"></i>Flagged</li><li><i class="is-cur"></i>This one</li></ul>`,
    foot: '<button type="button" class="app-btn app-btn--primary app-btn--block" id="nav-finish">Finish and submit</button>',
  });
  d.el.querySelectorAll('.bm-dot').forEach(b => b.addEventListener('click', async () => { await d.close(); move(+b.dataset.i); }));
  d.el.querySelector('#nav-finish').addEventListener('click', async () => { await d.close(); checkSheet(move); });
}
function checkSheet(move) {
  const a = S.attempt, un = a.items.map((x, i) => (x.picked == null ? i : -1)).filter(i => i >= 0), fl = [...a.flags].sort((x, y) => x - y);
  const parts = [un.length ? plural(un.length, 'unanswered question') : 'Every question is answered', fl.length ? plural(fl.length, 'flagged') : ''].filter(Boolean);
  const d = openSheet({
    title: 'Submit your test?',
    body: `<p class="app-text" id="check-sum"><b>${esc(parts.join(' · '))}.</b></p>
      ${un.length || fl.length ? `<div class="app-btn-stack">${un.length ? `<button type="button" class="app-btn app-btn--secondary" data-goto="${un[0]}">Go to the first unanswered (Q&nbsp;${un[0] + 1})</button>` : ''}${fl.length ? `<button type="button" class="app-btn app-btn--secondary" data-goto="${fl[0]}">Go to the first flagged (Q&nbsp;${fl[0] + 1})</button>` : ''}</div>` : ''}
      <p class="app-small app-muted">You cannot change your answers after this.</p>`,
    foot: '<button type="button" class="app-btn app-btn--primary app-btn--block" id="submit">Submit</button>',
  });
  d.el.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', async () => { await d.close(); move(+b.dataset.goto); }));
  d.el.querySelector('#submit').addEventListener('click', async () => { await d.close(); finish(false); });
}

let finishing = false;
async function finish(timeUp) {
  const a = S.attempt; if (!a || !a.items || finishing) return;
  finishing = true;
  try {
    const att = {
      id: a.id, uid: S.user?.uid || 'local', name: a.name, cohort: a.cohort || '', startedAt: a.startedAt, submittedAt: Date.now(),
      durationSec: Math.min(Math.round((Date.now() - a.startedAt) / 1000), a.settings.minutes * 60),
      // a snapshot of each question as the MO saw it, so results never change when the bank does
      items: a.items.map(({ qid, stem, options, answer, topic, explain, picked }) => ({ qid, stem, options, answer, topic, explain, picked })),
      settings: { count: a.settings.count, passMark: a.settings.passMark, minutes: a.settings.minutes },
      ...(a.attemptNo ? { attemptNo: a.attemptNo } : {}),
    };
    const sm = L.summarise(att); att.score = sm.score; att.total = sm.total; att.pass = sm.pass;
    S.last = { ...att, images: a.items.map(x => x.image || ''), review: a.settings.review, timeUp, maxAttempts: a.maxAttempts || 0 };
    lsSet('mo-last', JSON.stringify(S.last));
    S.attempt = null; saveAttempt();
    outboxAdd(att);
    await closeSheets();
    if (router.current()?.path === '/result') router.refresh(); else router.go('/result', { replace: true });
    flushOutbox();
  } finally { finishing = false; }
}

// Finished tests wait in the outbox until the server has them (weak signal, closed tab: nothing is lost).
const outbox = () => lsJson('mo-outbox') || [];
const outboxAdd = att => { lsSet('mo-outbox', JSON.stringify([...outbox().filter(x => x.id !== att.id), att])); };
let flushing = false;
async function flushOutbox() {
  if (flushing) return; flushing = true;
  try {
    for (const att of outbox()) {
      try {
        await api.submitAttempt(att);
        lsSet('mo-outbox', JSON.stringify(outbox().filter(x => x.id !== att.id)));
        if (S.last?.id === att.id) { S.last.saveError = ''; lsSet('mo-last', JSON.stringify(S.last)); }
      } catch (e) {
        if (S.last?.id === att.id) S.last.saveError = e.code || 'error';
        if (e.code === 'offline') break;   // no connection: stop and retry later; any other refusal only parks this result
      }
    }
  } finally { flushing = false; }
  paintSaved(); repaintPills();
}
// sent again whenever there is a chance: signal back, the page comes to the front, every minute while it is open
window.addEventListener('online', flushOutbox);
document.addEventListener('visibilitychange', () => { if (!document.hidden && outbox().length) flushOutbox(); });
setInterval(() => { if (!document.hidden && outbox().length) flushOutbox(); }, 60000);

function paintSaved() {
  for (const el of document.querySelectorAll('#saved')) {
    if (!S.last) continue;
    const waiting = outbox().some(x => x.id === S.last.id);
    el.className = 'app-panel ' + (waiting ? 'warn' : 'ok');
    el.innerHTML = waiting
      ? `<span class="app-badge app-badge--warn">Saving your result…</span> ${S.last.saveError === 'permission' ? 'Your login has expired (the passphrase was changed). Go back to the start and sign in again with the new passphrase; your result is sent then.' : 'Your result is only on this phone until it is saved. Keep the app open with a signal.'} <button type="button" class="app-btn app-btn--plain app-btn--compact" id="retry">Try now</button>`
      : '<span class="app-badge app-badge--ok">Saved</span> The faculty can see your result.';
    el.querySelector('#retry')?.addEventListener('click', () => flushOutbox());
  }
}

function viewResult(v) {
  const r = S.last;
  if (!r) { later(() => router.go('/', { replace: true })); return; }
  const sm = L.summarise(r), review = r.review || 'marks', left = (r.maxAttempts || 0) - (r.attemptNo || 0);
  const rows = r.items.map((it, i) => {
    const ok = it.picked === it.answer, state = ok ? 'correct' : it.picked == null ? 'not answered' : 'wrong';
    return row({ href: review === 'full' ? `#/result/${i}` : '', title: `${i + 1}. ${esc(it.stem)}<span class="app-sr">, ${state}</span>`, lead: markOf(it), clamp: true });
  }).join('');
  paint(v, {
    title: 'Result',
    body: `<p class="app-kicker" style="margin-top:8px">${esc(r.name)}</p>
    <h1 class="app-large-title">Your result</h1>
    <div class="bm-result" id="score">${U.ring(sm.pct, Math.round(sm.pct) + '%', sm.pass ? 'Pass' : 'Not yet', sm.pass)}
      <div><p class="bm-verdict${sm.pass ? ' is-pass' : ''}">${sm.pass ? 'Pass' : 'Not yet'}</p><p class="app-text" style="margin:0"><b>${sm.score} of ${sm.total} right</b></p><p class="app-small app-muted" style="margin:0">Pass mark ${r.settings.passMark}%${r.durationSec != null ? ` · ${L.minutesTaken(r.durationSec)}` : ''}</p></div></div>
    ${r.timeUp ? '<div class="app-panel">Time ran out, so the test was submitted for you.</div>' : ''}
    <div id="saved" role="status"></div>
    ${r.attemptNo && r.maxAttempts ? `<p class="app-text">Attempt ${r.attemptNo} of ${r.maxAttempts}. ${sm.pass ? 'You have passed; no more attempts are needed.' : left > 0 ? `You have ${plural(left, 'attempt')} left.` : 'That was your last attempt. Please speak to the faculty.'}</p>` : ''}
    ${review === 'score' ? '' : section('Your answers', rows, { id: 'answers', footer: review === 'full' ? 'Tap a question to see the right answer.' : '' })}
    ${section('', row({ button: true, id: 'dl', title: 'Download my result', sub: 'A spreadsheet file, in case you need proof', lead: tile(icon.download) }))}`,
    toolbar: !sm.pass && left > 0 ? '<button type="button" class="app-btn app-btn--outline" id="done">Done</button><button type="button" class="app-btn app-btn--primary" id="again">Try again</button>' : '<button type="button" class="app-btn app-btn--primary" id="done">Done</button>',
  });
  const { $ } = v;
  paintSaved();
  $('#done').addEventListener('click', () => { S.last = null; lsDel('mo-last'); bump(); toStart(); });
  $('#again')?.addEventListener('click', ev => busy(ev.currentTarget, async () => {
    try { await prepareAttempt(r.name); go('/ready', { replace: true }); }
    catch (e) { toast(e.code === 'limit' ? 'You have used all your attempts. Please speak to the faculty.' : e.code === 'permission' ? 'Go back to the start and enter the passphrase again.' : errText(e), { ms: 6000 }); }
  }));
  $('#dl').addEventListener('click', () => download(`baby-mo-${r.name.replace(/\W+/g, '-')}-${today()}.csv`, L.attemptsToCSV([r])));
}
// One question of the full review (when the settings allow it): your answer against the right one.
function viewReviewItem(v, i) {
  const r = S.last; if (!r || (r.review || 'marks') !== 'full' || !r.items[i]) { later(() => router.go('/result', { replace: true })); return; }
  const it = r.items[i], n = r.items.length;
  paint(v, {
    title: `Question ${i + 1} of ${n}`, back: { to: '/result' },
    body: `<p class="app-kicker" style="margin-top:12px">Question ${i + 1} of ${n}${it.topic ? ' · ' + esc(it.topic.replace(/; /g, ' · ')) : ''}</p>
    <h1 class="bm-stem" id="stem">${nl(it.stem)}</h1>
    ${r.images?.[i] ? `<img class="bm-qimg" src="${esc(bankImg(r.images[i]))}" alt="Picture for this question">` : ''}
    ${choicesReadOnly(it)}
    ${it.explain ? `<div class="app-panel"><b>Why.</b> ${nl(it.explain)}</div>` : ''}`,
    // Previous and Next page through the review in place (Back stays one step: to the result)
    toolbar: `${i > 0 ? `<a class="app-btn app-btn--outline" href="#/result/${i - 1}" data-route-replace>${icon.back}Previous</a>` : '<button type="button" class="app-btn app-btn--outline" aria-disabled="true">' + icon.back + 'Previous</button>'}<a class="app-btn app-btn--primary" href="${i < n - 1 ? `#/result/${i + 1}` : '#/result'}"${i < n - 1 ? ' data-route-replace' : ' id="to-result"'}>${i < n - 1 ? 'Next' + icon.forward : 'Back to result'}</a>`,
  });
  v.$('#to-result')?.addEventListener('click', ev => { if (router.backTarget() === '/result') { ev.preventDefault(); router.back(); } });
}
// Read-only choices: the pick against the answer, in words as well as colour.
function choicesReadOnly(it, { showPick = true } = {}) {
  return `<ul class="app-choices is-locked bm-ro" aria-labelledby="stem">${it.options.map((o, k) => {
    const right = k === it.answer, picked = showPick && k === it.picked;
    const cls = picked && right ? 'is-correct' : picked ? 'is-incorrect' : right ? 'is-answer' : '';   // no .is-dimmed: at 60% the text falls below 4.5:1
    const tag = picked && right ? 'Correct' : picked ? 'Yours' : right ? 'Answer' : '';
    const said = picked && right ? ', your answer, correct' : picked ? ', your answer, incorrect' : right ? ', the answer' : '';
    return `<li class="app-choice ${cls}"><span class="app-choice-letter" aria-hidden="true">${right ? icon.tick : picked ? icon.cross : L.LETTERS[k]}</span><span class="app-choice-text"><span class="app-sr">${L.LETTERS[k]}, </span>${nl(o)}<span class="app-sr">${said}</span></span>${tag ? `<span class="app-choice-tag" aria-hidden="true">${tag}</span>` : ''}</li>`;
  }).join('')}</ul>`;
}

// ========== faculty ==========
// The sign-in gate: drawn by the router into any faculty screen while nobody with a faculty role is signed in; once
// someone is, the router draws the screen itself (refresh).
async function viewFacultyGate(v) {
  const signedIn = S.user && !S.user.anonymous;
  const head = { title: 'Faculty', back: { to: '/', label: 'Test', fixed: true } };
  const top = `${pills({ outbox: false })}<h1 class="app-large-title">Faculty</h1>`;
  const { $ } = v;
  if (!signedIn) {
    paint(v, { ...head,
      body: `${top}<p class="app-large-sub">Sign in to see the results, the paper and the faculty list.</p>
      <div class="app-btn-stack">${api.anantfAvailable ? '<button type="button" class="app-btn app-btn--primary app-btn--block" id="in-anantf">Sign in with anantf</button>' : ''}<button type="button" class="app-btn ${api.anantfAvailable ? 'app-btn--outline' : 'app-btn--primary'} app-btn--block" id="in">${mode === 'local' ? 'Open the demo as faculty' : 'Sign in with Google'}</button></div>
      <p id="gate-err" class="app-field-error" role="alert" hidden></p>
      ${api.anantfAvailable ? '<p class="app-small app-muted">anantf is the one sign-in for the anantf apps (guides, SAQ marker, Baby MO faculty). The Google button works as before.</p>' : ''}
      <p class="app-small app-muted">With Google on an iPhone, sign in from the browser rather than the home-screen app: its sign-in window can fail there.</p>`,
    });
    $('#in-anantf')?.addEventListener('click', ev => busy(ev.currentTarget, async () => {
      const el = $('#gate-err'), r = await api.anantfSignIn().catch(e => ({ error: e && e.code === 'offline' ? 'offline' : 'error' }));
      if (r.ok) return;   // the sign-in listener draws the screen
      if (r.error === 'signed-out') { location.assign(api.anantfSignInUrl()); return; }
      el.textContent = r.error === 'no-tag' ? 'Your anantf account is not Baby MO faculty yet. A faculty member can add it on the anantf People page (id.anantf.com/people), or sign in with Google below.'
        : r.error === 'offline' ? 'No connection: please try again.' : 'anantf sign-in is not answering just now. Sign in with Google below.';
      el.hidden = false;
    }));
    $('#in').addEventListener('click', ev => busy(ev.currentTarget, async () => {
      try { await api.facultySignIn(); } catch (e) { const el = $('#gate-err'); el.textContent = e.code === 'offline' ? errText(e) : e.code === 'cancelled' ? 'Sign-in was closed before it finished. Try again.' : 'Sign-in did not finish. Try again.'; el.hidden = false; }
    }));
    return;
  }
  paint(v, { ...head, body: top + U.skeleton(2) });
  const req = await api.myRequest().catch(() => null);
  if (!paint(v, { ...head,
    body: `${top}
    <p class="app-large-sub">Signed in as <b>${esc(S.user.email)}</b>. This account is not faculty yet.</p>
    ${req ? `<div class="app-panel">Your request was sent ${esc(L.fmtDate(req.requestedAt))}. Ask a faculty member to open <b>People</b> and approve it, then tap <b>Check again</b>.</div>
      <div class="app-btn-stack"><button type="button" class="app-btn app-btn--primary app-btn--block" id="again">Check again</button></div>
      <div class="app-btn-row"><button type="button" class="app-btn app-btn--outline" id="cancel">Cancel request</button><button type="button" class="app-btn app-btn--outline" id="out">Sign out</button></div>`
    : `<form id="rq" novalidate><label class="app-field"><span class="app-field-label">Your name</span><input class="app-input" id="rq-name" required maxlength="100" value="${esc(S.user.name && S.user.name !== S.user.email ? S.user.name : '')}" autocomplete="name"></label>
      <p class="app-small app-muted">Shown to the faculty who approve you, with your email address.</p>
      <div class="app-btn-stack"><button class="app-btn app-btn--primary app-btn--block" type="submit" id="rq-go">Ask for faculty access</button><button type="button" id="out" class="app-btn app-btn--outline app-btn--block">Sign out</button></div></form>`}
    <p id="gate-err" class="app-field-error" role="alert" hidden></p>`,
  })) return;   // stale: no handlers wired onto a newer screen
  $('#out')?.addEventListener('click', () => signOut());
  $('#rq')?.addEventListener('submit', async ev => {
    ev.preventDefault();
    const name = $('#rq-name').value.trim().replace(/\s+/g, ' ');
    if (!name) { const el = $('#gate-err'); el.textContent = 'Type your name.'; el.hidden = false; return; }
    await busy($('#rq-go'), async () => {
      try { await api.requestAccess(name); toast('Request sent.'); again(v); }
      catch (e) { const el = $('#gate-err'); el.textContent = 'Not sent: ' + errText(e); el.hidden = false; }
    });
  });
  $('#cancel')?.addEventListener('click', async () => { try { await api.cancelRequest(); again(v); } catch (e) { toast(errText(e)); } });
  $('#again')?.addEventListener('click', ev => busy(ev.currentTarget, async () => {
    let role = null; try { role = await api.memberRole(S.user.email); } catch { /* offline */ }
    if (role) { S.role = role; S.loaded = {}; bump(); toast('You are faculty now.'); router.refresh({ all: true }); }
    else toast('Not approved yet.');
  }));
}
async function signOut() {
  S.dirty = false;
  try { await api.signOut(); } catch { /* already signed out */ }
  S.role = null; S.pending = 0; S.loaded = {}; paintBadge(); bump();
  toast('Signed out.');
  router.refresh({ all: true });   // the sign-in in place of this screen; the ones under show it too when Back reaches them
}

async function loadResults(force) {
  if (force || !S.loaded.a) {
    const [a, c] = await Promise.all([api.listAttempts(), api.listAttemptCounts().catch(() => [])]);
    S.attempts = a; S.counts = c; S.loaded.a = true;
  }
  if (!S.loaded.s) { S.stored = await api.getSettings().catch(() => null); S.loaded.s = true; }
  return S.attempts;
}
const maxNow = () => L.effectiveSettings(S.paper?.settings || {}, S.stored).maxAttempts;
/** results changed (a grant, a delete, a save): loaded again for the next screen that shows them */
const resultsChanged = () => { S.loaded.a = false; bump(); };

// ---- Results ----
async function viewResults(v, by) {
  const tab = ['question', 'topic'].includes(by) ? by : 'person';
  const head = { title: 'Results', tabs: 'results' };
  if (!S.loaded.a && v.how !== 'refresh') paint(v, { ...head, body: `${pills({ outbox: false })}<h1 class="app-large-title">Results</h1>${U.skeleton(5)}` });
  await loadResults(!S.loaded.a);
  await loadPaper().catch(() => null);
  const all = S.attempts;
  const cohorts = [...new Set(all.map(a => a.cohort).filter(Boolean))].sort().reverse();
  if (S.cohort && !cohorts.includes(S.cohort)) S.cohort = '';
  const rows = all.filter(a => !S.cohort || a.cohort === S.cohort);
  const passN = rows.filter(a => L.summarise(a).pass).length;
  let body = '';
  if (!rows.length) body = `<div class="app-card app-empty"><span class="app-empty-icon" aria-hidden="true">${icon.results}</span><p class="app-empty-title">No results yet</p><p class="app-empty-text">They appear here as soon as an MO submits a test.</p></div>`;
  else if (tab === 'person') {
    const ppl = L.people(rows, S.counts, maxNow());
    const r = p => row({ href: `#/faculty/person/${encodeURIComponent(p.key)}`, title: esc(p.name), sub: `Best ${p.best.score}/${p.best.total} · ${plural(p.attempts.length, 'sitting')}${p.cohort ? ' · ' + esc(p.cohort) : ''}`, trail: passBadge(p.pass) });
    const help = ppl.filter(p => p.needsHelp);
    body = (help.length ? section(`Needs help (${help.length})`, help.map(r).join(''), { id: 'needshelp', footer: 'Not passed, and no attempts left.' }) : '')
      + section(`Everyone (${ppl.length})`, ppl.map(r).join(''), { id: 'byperson' });
  } else if (tab === 'question') {
    const st = L.questionStats(rows);
    body = section('Lowest score first', st.map(s => row({ href: `#/faculty/question/${encodeURIComponent(s.qid)}`, title: esc(s.stem), clamp: true, sub: `${plural(s.n, 'answer')}${s.topic ? ' · ' + esc(s.topic) : ''}`, trail: `${L.isDifficult(s) ? '<span class="app-badge app-badge--bad">Difficult</span>' : ''}<span class="app-row-value">${s.pct}%</span>` })).join(''), { id: 'byquestion', footer: 'A question most people get wrong may be badly worded or have the wrong answer: open it and suggest a change.' });
  } else {
    const st = L.topicStats(rows);
    body = section('Weakest first', st.map(s => row({ title: esc(s.topic), sub: `${plural(s.n, 'answer')}<span class="bm-bar" aria-hidden="true"><i style="width:${s.pct}%"></i></span>`, trail: `<span class="app-row-value">${s.pct}% right</span>` })).join(''), { id: 'bytopic', footer: 'Across the sittings shown: useful for deciding what to teach.' });
  }
  if (!paint(v, { ...head,
    body: `${pills({ outbox: false })}<div class="bm-title-row"><h1 class="app-large-title">Results</h1>${cohorts.length ? `<select id="cohort" class="bm-cohort" aria-label="Cohort">${['', ...cohorts].map(c => `<option value="${esc(c)}"${S.cohort === c ? ' selected' : ''}>${c ? esc(c) : 'All cohorts'}</option>`).join('')}</select>` : ''}</div>
    ${portal ? portal.resultsSection() : ''}
    ${U.seg('by-' + v.place, 'Show results', [['person', 'By person'], ['question', 'By question'], ['topic', 'By topic']], tab)}
    <p class="app-small app-muted" id="res-sum" style="padding:0 4px">${plural(rows.length, 'sitting')}${rows.length ? ` · ${passN} passed (${Math.round(passN / rows.length * 100)}%)` : ''}</p>
    ${body}
    ${rows.length ? section('', row({ button: true, id: 'csv', title: 'Download as a spreadsheet', sub: 'Every sitting shown, for Excel or Google Sheets', lead: tile(icon.download) })) : ''}`,
  })) return;   // stale: no handlers wired onto a newer screen
  const { $, $$ } = v;
  // the segments change this screen's address in place (no new history entry), drawn again from the top
  $$(`input[name="by-${v.place}"]`).forEach(r => r.addEventListener('change', () => { router.setUrl('/faculty/results' + (r.value === 'person' ? '' : '?by=' + r.value)); router.refresh(); window.scrollTo(0, 0); }));
  $('#cohort')?.addEventListener('change', ev => { S.cohort = ev.target.value; bump(); router.refresh(); });
  $('#csv')?.addEventListener('click', () => download(`baby-mo-results-${today()}.csv`, L.attemptsToCSV(rows)));
}

async function viewPerson(v, key) {
  await loadResults(); await loadPaper().catch(() => null);
  const p = L.people(S.attempts, S.counts, maxNow()).find(x => x.key === key);
  if (v.signal.aborted) return;
  if (!p) { later(() => router.go('/faculty/results', { replace: true })); return; }
  const max = maxNow(), used = (S.counts.find(c => c.key === key) || {}).n || 0;
  const missed = (p.last.items || []).filter(it => it.picked !== it.answer);
  if (!paint(v, {
    title: p.name, back: { to: '/faculty/results' }, tabs: 'results',
    body: `<p class="app-kicker" style="margin-top:8px">${esc(p.cohort || 'No cohort')}</p>
    <h1 class="app-large-title">${esc(p.name)}</h1>
    <p class="app-large-sub">Best ${p.best.score}/${p.best.total} (${p.best.pct}%) ${passBadge(p.pass)}</p>
    ${section('Attempts', row({ id: 'used', title: 'Attempts used', trail: `<span class="app-row-value">${used} of ${max}</span>` }) + (used > 0 ? row({ button: true, id: 'grant', title: 'Give another attempt', cls: 'app-row--action' }) : ''))}
    ${section('Sittings', p.attempts.map(a => { const s = L.summarise(a); return row({ href: `#/faculty/attempt/${encodeURIComponent(a.id)}`, title: `${a.attemptNo ? `Attempt ${a.attemptNo}: ` : ''}${s.score}/${s.total} (${s.pct}%)`, sub: `${esc(L.fmtDate(a.submittedAt))}${a.durationSec != null ? ' · ' + L.minutesTaken(a.durationSec) : ''}`, trail: passBadge(s.pass) }); }).join(''))}
    ${missed.length ? section(`Missed in the latest sitting (${missed.length})`, missed.map(it => row({ lead: markOf(it), title: esc(it.stem), clamp: true, sub: `${it.picked == null ? 'Not answered' : `Chose ${L.LETTERS[it.picked]}`} · answer ${L.LETTERS[it.answer]}. ${esc(it.options[it.answer] || '')}` })).join('')) : `<p class="app-small app-muted">Nothing missed in the latest sitting.</p>`}`,
  })) return;
  v.$('#grant')?.addEventListener('click', async ev => {
    const btn = ev.currentTarget;
    if (!await confirmSheet({ title: 'Give another attempt?', body: `<p>${esc(p.name)} will be able to sit the test once more.</p>`, ok: 'Give another attempt' })) return;
    await busy(btn, async () => {
      try {
        const before = used, n = await api.grantAttempt(key);
        resultsChanged(); again(v);   // drawn again only if they are still on this person
        toast(`${p.name} can sit the test again (${n} of ${max} used).`, { action: { label: 'Undo', fn: async () => { try { await api.setAttemptCount(key, before); resultsChanged(); again(v); toast('Undone.'); } catch (e) { toast(errText(e)); } } } });
      } catch (e) { toast(errText(e)); }
    });
  });
}

async function viewAttempt(v, id) {
  await loadResults();
  const a = S.attempts.find(x => x.id === id);
  if (v.signal.aborted) return;
  if (!a) { later(() => router.go('/faculty/results', { replace: true })); return; }
  const s = L.summarise(a);
  if (!paint(v, {
    title: a.name, back: { to: '/faculty/person/' + encodeURIComponent(L.attemptKey(a.cohort, a.name)), label: router.backTarget() ? undefined : a.name }, tabs: 'results',
    body: `<p class="app-kicker" style="margin-top:8px">${a.attemptNo ? `Attempt ${a.attemptNo} · ` : ''}${esc(L.fmtDate(a.submittedAt))}</p>
    <h1 class="app-large-title">${esc(a.name)}</h1>
    <p class="app-large-sub">${s.score}/${s.total} (${s.pct}%)${a.durationSec != null ? ` · ${L.minutesTaken(a.durationSec)}` : ''} ${passBadge(s.pass)}</p>
    ${section('Answers', a.items.map((it, i) => { const ok = it.picked === it.answer; return row({ lead: markOf(it), title: `${i + 1}. ${esc(it.stem)}`, sub: `${it.picked == null ? 'Not answered' : `Chose ${L.LETTERS[it.picked]}. ${esc(it.options[it.picked] || '')}`}${ok ? ', correct' : ` · answer ${L.LETTERS[it.answer]}. ${esc(it.options[it.answer] || '')}`}` }); }).join(''), { id: 'att-items' })}
    ${S.role === 'admin' ? '<div class="app-btn-stack"><button type="button" class="app-btn app-btn--danger app-btn--block" id="delatt">Delete this result</button></div>' : ''}`,
  })) return;
  v.$('#delatt')?.addEventListener('click', async () => {
    if (!await confirmSheet({ title: 'Delete this result?', body: `<p>${esc(a.name)}'s sitting is removed for good. Their attempt count does not change.</p>`, ok: 'Delete', danger: true })) return;
    try { await api.deleteAttempt(a.id); resultsChanged(); toast('Deleted.'); go('/faculty/results'); } catch (e) { toast(errText(e)); }
  });
}

async function viewQuestionStats(v, qid) {
  await loadResults(); await loadPaper().catch(() => null);
  const s = L.questionStats(S.attempts).find(x => x.qid === qid);
  if (v.signal.aborted) return;
  if (!s) { later(() => router.go('/faculty/results?by=question', { replace: true })); return; }
  const inBank = S.paper?.byId.get(qid), max = Math.max(1, ...s.picks);
  paint(v, {
    title: 'Question', back: { to: '/faculty/results?by=question' }, tabs: 'results',
    body: `<p class="app-kicker" style="margin-top:12px">${plural(s.n, 'answer')} · ${s.pct}% right${L.isDifficult(s) ? ' · difficult' : ''}</p>
    <h1 class="bm-stem" id="stem">${nl(s.stem)}</h1>
    ${section('Who chose what', s.options.map((o, k) => row({ lead: `<span class="bm-mark ${k === s.answer ? 'is-ok' : 'is-none'}" aria-hidden="true">${k === s.answer ? icon.tick : L.LETTERS[k]}</span>`, title: `<span class="app-sr">${L.LETTERS[k]}, </span>${esc(o)}${k === s.answer ? ' <span class="app-badge app-badge--ok">Answer</span>' : ''}`, sub: `<span class="bm-bar" aria-hidden="true"><i style="width:${Math.round((s.picks[k] || 0) / max * 100)}%"></i></span>`, trail: `<span class="app-row-value">${s.picks[k] || 0} chose</span>` })).join('') + (s.skipped ? row({ title: 'Not answered', trail: `<span class="app-row-value">${s.skipped}</span>` }) : ''), { id: 'picks' })}
    ${inBank ? section('', row({ href: `#/faculty/paper/${encodeURIComponent(qid)}`, title: 'Open in the paper', sub: 'See the explanation or suggest a change', lead: tile(icon.paper) })) : '<p class="app-small app-muted">This question is no longer in the paper. The wording above is how the MOs saw it.</p>'}`,
  });
}

// ---- Paper (read-only) ----
async function viewPaper(v) {
  const head = { title: 'Paper', tabs: 'paper' };
  if (!S.paper) paint(v, { ...head, body: `${pills({ outbox: false })}<h1 class="app-large-title">Paper</h1>${U.skeleton(6)}` });
  let P;
  try { P = await loadPaper(); } catch (e) { if (paint(v, { ...head, body: `<h1 class="app-large-title">Paper</h1>${errorPanel(e)}` })) v.$('#retry-route')?.addEventListener('click', () => router.refresh()); return; }
  if (!S.loaded.s) { S.stored = await api.getSettings().catch(() => null); S.loaded.s = true; }
  const st = settingsNow(), sum = L.paperSummary(P.pool, st), drafts = P.all.filter(q => !P.pool.includes(q));
  const qrow = q => row({ href: `#/faculty/paper/${encodeURIComponent(q.id)}`, title: esc(q.stem), clamp: true, sub: esc(q.topics.join(', ') || 'No topic'), trail: `${q.must ? '<span class="app-badge bm-must">Must</span>' : ''}${q.level === 'hard' ? '<span class="app-badge app-badge--ink bm-hard">Hard</span>' : ''}${!P.pool.includes(q) ? `<span class="app-badge app-badge--warn">${esc(STATUS_LABEL[q.status] || 'Draft')}</span>` : ''}` });
  paint(v, { ...head,
    body: `${pills({ outbox: false })}<h1 class="app-large-title">${esc(P.paper.title || 'Paper')}</h1>
    ${P.paper.about ? `<p class="app-large-sub">${esc(P.paper.about)}</p>` : ''}
    <div class="app-card" id="paper-sum"><p class="app-card-title">${sum.perSitting} questions a sitting</p><p class="app-small app-muted" style="margin:0">${st.minutes} minutes · pass ${st.passMark}% · ${plural(st.maxAttempts, 'attempt')}. ${sum.ready} ready: ${sum.must} must-ask (in every sitting) and ${sum.hard} hard (${st.hardCount} in each sitting).${sum.short ? ` The paper asks for ${st.count}; ${plural(sum.short, 'more ready question')} would be needed.` : ''}${!sum.mustFit ? ' There are more must-ask questions than fit in a sitting.' : ''}</p></div>
    ${P.pool.length ? section(`In the test (${P.pool.length})`, P.pool.map(qrow).join(''), { id: 'paper-ready' }) : '<p class="app-small app-muted">No questions are ready yet.</p>'}
    ${drafts.length ? section(`Not given to MOs yet (${drafts.length})`, drafts.map(qrow).join(''), { id: 'paper-drafts', footer: 'Drafts waiting for a check, or retired questions.' }) : ''}
    <p class="app-small app-muted" style="padding:0 4px">Questions are changed in the question bank, not here, and the owner approves every change. Open a question and tap <b>Suggest a change</b>.</p>`,
  });
}
async function viewPaperQuestion(v, id) {
  const P = await loadPaper();
  const q = P.byId.get(id);
  if (v.signal.aborted) return;
  if (!q) { later(() => router.go('/faculty/paper', { replace: true })); return; }
  const ready = P.pool.includes(q);
  paint(v, {
    title: 'Question', back: { to: '/faculty/paper' }, tabs: 'paper',
    body: `<p class="app-kicker" style="margin-top:12px">${esc(q.topics.join(' · ') || 'No topic')}</p>
    <div class="bm-badges">${q.must ? '<span class="app-badge">Must</span>' : ''}${q.level === 'hard' ? '<span class="app-badge app-badge--ink">Hard</span>' : ''}${ready ? '' : `<span class="app-badge app-badge--warn">${esc(STATUS_LABEL[q.status] || 'Draft')}: not given to MOs</span>`}</div>
    <h1 class="bm-stem" id="stem">${nl(q.stem)}</h1>
    ${q.image ? `<img class="bm-qimg" src="${esc(bankImg(q.image))}" alt="Picture for this question">` : ''}
    ${choicesReadOnly({ options: q.options, answer: q.answer, picked: null }, { showPick: false })}
    ${q.explain ? `<div class="app-panel"><b>Why.</b> ${nl(q.explain)}</div>` : '<p class="app-small app-muted">No explanation yet.</p>'}
    ${q.review ? `<div class="app-panel"><b>Note for the checker.</b> ${nl(q.review)}</div>` : ''}
    <p class="app-small app-muted">${q.source ? 'Source: ' + esc(q.source) + '. ' : ''}${q.updated ? 'Updated ' + esc(q.updated) + '. ' : ''}Question ${esc(q.id)}.</p>
    <div class="app-btn-stack"><a class="app-btn app-btn--secondary app-btn--block" id="suggest" href="${esc(new URL('#/q/' + encodeURIComponent(q.id) + '?suggest', QBANK_APP).href)}">Suggest a change →</a></div>`,
  });
}

// ---- People ----
const ROLES = [['editor', 'Faculty'], ['admin', 'Admin'], ...(PORTAL_ON ? [['assessor', 'Assessor']] : [])];
const roleName = role => ({ admin: 'Admin', assessor: 'Assessor' })[role] || 'Faculty';
async function viewPeople(v) {
  const head = { title: 'People', tabs: 'people' }, top = `${pills({ outbox: false })}<h1 class="app-large-title">People</h1>`;
  if (v.how !== 'refresh') paint(v, { ...head, body: top + U.skeleton(4) });
  const [members, reqs] = await Promise.all([api.listMembers().catch(() => []), api.listRequests().catch(() => [])]);
  if (reqs.length !== S.pending) { S.pending = reqs.length; paintBadge(); }
  const admin = S.role === 'admin', k = v.place;
  const reqRow = r => `<li><div class="app-row bm-wrap"><span class="app-row-body"><span class="app-row-title">${esc(r.name)}</span><span class="app-row-sub">${esc(r.email)} · asked ${esc(L.fmtDate(r.requestedAt))}</span></span>
    <div class="app-btn-row"><button type="button" class="app-btn app-btn--outline app-btn--compact" data-dec="${esc(r.email)}">Decline</button><button type="button" class="app-btn app-btn--primary app-btn--compact" data-ap="${esc(r.email)}">Approve</button></div></div></li>`;
  const memRow = (m, i) => `<li><div class="app-row bm-wrap"><span class="app-row-body"><span class="app-row-title">${esc(m.name || m.email)}</span><span class="app-row-sub">${esc(m.email)}${m.email === S.user.email ? ' · you' : ''}</span></span>
    ${admin && m.email !== S.user.email ? `<div class="bm-member-tools">${U.seg(`role${i}-${k}`, 'Role for ' + (m.name || m.email), ROLES, m.role, { attrs: ` data-member="${esc(m.email)}"` })}<button type="button" class="app-btn app-btn--plain app-btn--compact" data-rm="${esc(m.email)}">Remove</button></div>` : `<span class="app-row-value">${roleName(m.role)}</span>`}</div></li>`;
  if (!paint(v, { ...head,
    body: `${top}<p class="app-large-sub">Faculty see every result. Anyone with a Google account can ask for access from the Faculty sign-in page; any faculty member can approve.</p>
    ${reqs.length ? section(`Waiting for approval (${reqs.length})`, reqs.map(reqRow).join(''), { id: 'reqs' }) : `<section class="app-section"><h2 class="app-section-header">Waiting for approval</h2><p class="app-small app-muted" style="padding:0 16px">Nobody is waiting.</p></section>`}
    ${section(`Faculty (${members.length})`, members.map(memRow).join(''), { id: 'mem', footer: 'Faculty can approve new faculty. Only admins can make someone an admin, remove a person, or change the settings and passphrase. Someone given Baby MO faculty on the anantf People page (id.anantf.com/people) keeps that tag after a Remove here: take it off there too.' })}
    ${admin ? `<section class="app-section"><h2 class="app-section-header">Add someone yourself</h2><form id="mf" class="app-card" novalidate><label class="app-field"><span class="app-field-label">Google email</span><input class="app-input" id="m-email" type="email" required placeholder="name@example.com" autocomplete="off"></label><label class="app-field"><span class="app-field-label">Name</span><input class="app-input" id="m-name" placeholder="Dr Tan" autocomplete="off"></label>
      ${U.seg('m-role-' + k, 'Role', ROLES, 'editor')}<p id="mf-err" class="app-field-error" role="alert" hidden></p><button class="app-btn app-btn--secondary app-btn--block" type="submit">Add</button></form></section>` : ''}`,
  })) return;   // stale: no handlers wired onto a newer screen
  const { $, $$ } = v;
  const redo = () => again(v);   // drawn again only if they are still on People
  $$('[data-ap]').forEach(b => b.addEventListener('click', () => busy(b, async () => {
    try { await api.approveRequest(b.dataset.ap, 'editor'); toast('Approved.'); } catch (e) { toast(e.code === 'not-found' ? 'That request is gone (already handled?).' : errText(e)); }
    redo();
  })));
  $$('[data-dec]').forEach(b => b.addEventListener('click', async () => {
    if (!await confirmSheet({ title: 'Decline this request?', body: `<p>${esc(b.dataset.dec)} will not get access. They can ask again.</p>`, ok: 'Decline', danger: true })) return;
    try { await api.declineRequest(b.dataset.dec); toast('Declined.'); redo(); } catch (e) { toast(errText(e)); }
  }));
  $$('[data-member]').forEach(fs => fs.addEventListener('change', async ev => {
    const m = members.find(x => x.email === fs.dataset.member), to = ev.target.value;
    if (to === 'editor' && m.role === 'admin' && !await confirmSheet({ title: 'Remove admin rights?', body: `<p>${esc(m.email)} will stay faculty but can no longer change settings, the passphrase or the faculty list.</p>`, ok: 'Make faculty' })) return redo();
    try { await api.saveMember(m.email, { role: to, name: m.name || '' }); toast(to === 'admin' ? 'Now an admin.' : to === 'assessor' ? 'Now an assessor.' : 'Now faculty.'); } catch (e) { toast(errText(e)); }
    redo();
  }));
  $$('[data-rm]').forEach(b => b.addEventListener('click', async () => {
    if (!await confirmSheet({ title: 'Remove from faculty?', body: `<p>${esc(b.dataset.rm)} will no longer see results.</p>`, ok: 'Remove', danger: true })) return;
    try { await api.removeMember(b.dataset.rm); toast('Removed.'); redo(); } catch (e) { toast(errText(e)); }
  }));
  $('#mf')?.addEventListener('submit', async ev => {
    ev.preventDefault();
    const email = $('#m-email').value.trim(), err = $('#mf-err');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = 'Type a Google email address.'; err.hidden = false; return; }
    try { await api.saveMember(email, { role: U.segVal('m-role-' + k, v.screen) || 'editor', name: $('#m-name').value.trim() }); toast('Added.'); redo(); } catch (e) { toast(errText(e)); }
  });
}

// ---- Settings ----
async function viewSettings(v) {
  const admin = S.role === 'admin';
  S.dirty = false;
  const head = { title: 'Settings', tabs: 'settings' }, top = `${pills({ outbox: false })}<h1 class="app-large-title">Settings</h1>`;
  if (v.how !== 'refresh') paint(v, { ...head, body: top + U.skeleton(5) });
  await loadPaper().catch(() => null);
  S.stored = await api.getSettings().catch(() => null); S.loaded.s = true;
  const st = settingsNow(), paperSt = L.effectiveSettings({ ...(S.paper?.settings || {}) }, null);
  const pass = admin ? await api.getPassphrase().catch(() => '') : '';
  const account = section('Signed in', `<li><div class="app-row">${tile(icon.person)}<span class="app-row-body"><span class="app-row-title">${esc(S.user?.email || '')}</span><span class="app-row-sub">${admin ? 'Admin' : 'Faculty'}${mode === 'local' ? ' (demo)' : ''}</span></span><button type="button" class="app-btn app-btn--outline app-btn--compact" id="signout">Sign out</button></div></li>`
    + row({ href: '#/', title: 'Open the test as an MO', lead: tile(icon.play) }));
  const help = `<section class="app-section"><h2 class="app-section-header">For each new intake</h2><div class="app-card"><ol class="app-small" style="margin:0;padding-left:20px"><li>Change the <b>passphrase</b> and the <b>cohort</b> here (admins).</li><li>Send the MOs the link and the passphrase.</li><li>Results appear under <b>Results</b>. Download them as a spreadsheet.</li></ol></div>
    <p class="app-section-footer">The questions come from the department's question bank (the paper "${esc(S.paper?.paper?.title || 'Baby MO test')}"). To change one, open it under Paper and tap Suggest a change.</p></section>`;
  const { $ } = v;
  const wireAccount = () => { $('#signout')?.addEventListener('click', () => signOut()); mountAbout(v); };
  if (!admin) { if (paint(v, { ...head, body: `${top}<p class="app-large-sub">Only admins change the test settings and the passphrase.</p>${account}${help}<div class="bm-settings"></div>` })) wireAccount(); return; }
  const review = 'review-' + v.place;
  if (!paint(v, { ...head,
    savebar: true,   // inside the form (a form="sf" button would find an older Settings screen's form first)
    body: `${top}<form id="sf" novalidate>
      <section class="app-section"><h2 class="app-section-header">This intake</h2><div class="app-card">
      <label class="app-field"><span class="app-field-label">Cohort</span><input class="app-input" id="s-cohort" value="${esc(st.cohort)}" maxlength="60" placeholder="e.g. Oct 2026 intake" autocomplete="off" aria-describedby="s-cohort-h"><span class="app-small app-muted" id="s-cohort-h" style="display:block;margin-top:6px;padding:0 4px">Stamped on every result. A new cohort name starts everyone's attempts afresh.</span></label>
      <label class="app-field"><span class="app-field-label">Passphrase for MOs</span><input class="app-input" id="s-pass" value="${esc(pass)}" autocomplete="off" maxlength="100" aria-describedby="s-pass-h"><span class="app-small app-muted" id="s-pass-h" style="display:block;margin-top:6px;padding:0 4px">${mode === 'cloud' ? 'Changing it signs everyone out of new tests.' : 'Demo passphrase.'} Anyone who has it can sit the test, so change it for each intake.</span></label>
      <label class="app-field" style="margin:0"><span class="app-field-label">Message before the test (optional)</span><textarea class="app-input" id="s-intro" rows="3" maxlength="1000">${esc(st.intro)}</textarea></label>
      </div></section>
      <section class="app-section"><h2 class="app-section-header">After submitting, the MO sees</h2>${U.seg(review, 'After submitting, the MO sees', L.REVIEW, st.review)}</section>
      <section class="app-section"><h2 class="app-section-header">The sitting</h2><ul class="app-list">
        <li>${U.stepper('s-min', 'Minutes', st.minutes)}</li>
        <li>${U.stepper('s-att', 'Attempts each', st.maxAttempts)}</li>
        <li>${U.stepper('s-count', 'Questions', st.count, { sub: `Paper: ${paperSt.count}` })}</li>
        ${row({ button: true, id: 'd-count', title: `Use paper default (${paperSt.count})`, cls: 'app-row--action' })}
        <li>${U.stepper('s-pm', 'Pass mark %', st.passMark, { sub: `Paper: ${paperSt.passMark}%` })}</li>
        ${row({ button: true, id: 'd-pm', title: `Use paper default (${paperSt.passMark}%)`, cls: 'app-row--action' })}
      </ul><p class="app-section-footer">Must-ask and hard questions come from the paper (${S.paper ? `${S.paper.pool.filter(q => q.must).length} must-ask, ${st.hardCount} hard in each sitting` : 'not loaded'}).</p></section>
      <p id="serr" class="app-field-error" role="alert" hidden></p>
      <div class="bm-savebar"><button type="submit" class="app-btn app-btn--primary app-btn--block" id="save">Save settings</button></div>
    </form>${account}${help}<div class="bm-settings"></div>`,
  })) return;   // stale: no handlers wired onto a newer screen
  wireAccount();
  // unsaved changes: the screens under go stale, so the edge swipe stays off and Back asks first (see the guard)
  const dirty = () => { if (!S.dirty) { S.dirty = true; router.invalidate(); } };
  const root = v.screen;
  const steps = {
    min: U.wireStepper('s-min', { root, onChange: dirty, values: [1, 5, 10, 15, 20, 25, 30, 40, 45, 50, 60, 75, 90, 120, 180, 240] }),
    att: U.wireStepper('s-att', { root, min: 1, max: 10, onChange: dirty }),
    count: U.wireStepper('s-count', { root, min: 1, max: 100, onChange: dirty }),
    pm: U.wireStepper('s-pm', { root, min: 5, max: 100, step: 5, onChange: dirty }),
  };
  $('#sf').addEventListener('input', dirty); $('#sf').addEventListener('change', dirty);
  $('#d-count').addEventListener('click', () => { steps.count.set(paperSt.count); dirty(); });
  $('#d-pm').addEventListener('click', () => { steps.pm.set(paperSt.passMark); dirty(); });
  $('#sf').addEventListener('submit', async ev => {
    ev.preventDefault();
    const err = $('#serr'); err.hidden = true;
    const p = $('#s-pass').value.trim();
    if (p.length < 4) { err.textContent = 'The passphrase needs at least 4 characters.'; err.hidden = false; $('#s-pass').setAttribute('aria-invalid', 'true'); $('#s-pass').focus(); return; }
    $('#s-pass').removeAttribute('aria-invalid');
    const n = { title: st.title, count: steps.count.get(), minutes: steps.min.get(), passMark: steps.pm.get(), maxAttempts: steps.att.get(), cohort: $('#s-cohort').value.trim(), review: U.segVal(review, root) || 'marks', intro: $('#s-intro').value.trim() };
    await busy($('#save'), async () => {
      try {
        await api.saveSettings(n, S.user);
        if (p !== pass) await api.setPassphrase(p);
        S.stored = { ...n }; S.dirty = false; resultsChanged();
        toast('Settings saved.');
        again(v);   // drawn again only if they are still on Settings
      } catch (e) { err.textContent = 'Not saved: ' + errText(e); err.hidden = false; }
    });
  });
}

// App core's About group at the end of Settings: the version, Check for updates (a new version still switches only when
// it is safe: applyUpdate), "Not updating?" and the About sheet. No Install row (the start page has the app's own).
// The settings screen's code loads on first use (index.html maps it; sw.js caches it).
const NO_OPTIONS = { get: () => undefined, set: async () => {}, watch: () => () => {}, activeProfile: () => null, profile: async () => {},
  isCustom: () => false, profiles: () => [], exportFile: () => '{}', importFile: async () => ({ changed: [], dropped: [] }), addable: () => null };
async function mountAbout(v) {
  let settingsScreen;
  try { ({ settingsScreen } = await import('@core/ui/settings-screen')); } catch (e) { console.warn('About group not loaded', e); return; }
  const box = v.screen.querySelector('.bm-settings');
  if (v.signal.aborted || !box?.isConnected) return;
  const stop = settingsScreen(box, { settings: NO_OPTIONS, file: false, sections: [],
    about: { name: 'Baby MO test', update: updateApi, install: false,
      rows: [{ label: 'Not updating?', sub: 'Clears the offline copy, not saved answers or sign-in', value: 'Get latest', run: () => U.getLatest('babymo-').catch(() => toast(U.NO_SIGNAL)) }] } });
  v.signal.addEventListener('abort', stop, { once: true });   // the screen was dropped or drawn again
}
const updateApi = {
  versionLabel: () => U.appVersion('babymo-'),
  /** -> true when a new version has installed and waits (it takes over once that is safe: applyUpdate) */
  async checkNow() {
    const reg = swReg || await navigator.serviceWorker?.getRegistration();
    if (!reg) return false;
    await reg.update();
    const w = reg.installing;
    if (w) await new Promise(resolve => {
      const done = () => { if (w.state !== 'installing') { w.removeEventListener('statechange', done); resolve(); } };
      w.addEventListener('statechange', done); done();
      setTimeout(resolve, 15000);
    });
    if (!reg.waiting) return false;
    setTimeout(applyUpdate, 0);
    return true;
  },
  retryUpdate: () => applyUpdate(),
};

// ---------- leaving guards: unsaved Settings, and an open test ----------
// Settings with unsaved changes: a link or tab tap (caught before the router sees it) and Back (the browser's, Android's)
// ask first. During a test, Back stays in the test (Leave in the bar is the way out). Back is a popstate whose place
// (history.state.uiRoute.place) differs from the screen showing; a sheet's entry keeps the place, so closing one passes.
// This listener is added before the router starts, so it runs first and can keep the router from seeing the popstate.
const settingsDirty = () => S.dirty && router?.current()?.path === '/faculty/settings';
const askLeave = () => confirmSheet({ title: 'Leave without saving?', body: '<p>Your changes to the settings are not saved yet.</p>', ok: 'Leave', cancel: 'Keep editing', danger: true });
document.addEventListener('click', ev => {
  if (!settingsDirty() || ev.button !== 0) return;
  const a = ev.target.closest?.('a[href^="#/"], .ui-back');
  if (!a || a.closest('dialog')) return;
  ev.preventDefault(); ev.stopPropagation();
  askLeave().then(ok => { if (ok) { S.dirty = false; a.click(); } });
}, true);
let bounced = null;   // what to do once the page is back on the entry it left
window.addEventListener('popstate', ev => {
  if (bounced) { const f = bounced; bounced = null; ev.stopImmediatePropagation(); f(); return; }
  const c = router?.current(), s = history.state?.uiRoute;
  if (!c || !s || s.place === c.place) return;
  const inTest = c.path === '/test' && S.attempt?.items && !S.leaving;
  if (!inTest && !settingsDirty()) return;
  ev.stopImmediatePropagation();
  const delta = c.place - s.place;
  bounced = inTest ? () => {} : () => askLeave().then(ok => { if (ok) { S.dirty = false; history.go(-delta); } });
  history.go(delta);
});
window.addEventListener('beforeunload', ev => { if (S.dirty) { ev.preventDefault(); ev.returnValue = ''; } });

// ---------- routes (app core's router) ----------
// Each route draws one screen (a section.ui-screen inside #app). The router keeps Back, Forward, each screen's scroll
// (across a reload too), the faculty tab bar's places (a tab opens where it was left; tapped again, its top), a shared
// link's parent trail and the edge swipe; the screens under the top one stay drawn, so Back shows them at once where
// they were. Faculty screens have a gate: until someone with a faculty role is signed in, the sign-in is drawn instead.
//   tab: the faculty tab it belongs to; parent: the screen above it (Back from a shared link); short: its name on a back
//   button; view: draws it (async views paint when their data is in; the router sets a kept scroll after that);
//   fresh: drawn again whenever Back or Forward returns to it.
const personName = key => S.attempts.find(a => L.attemptKey(a.cohort, a.name) === key)?.name || 'Person';
const SCREENS = {
  '/': { short: () => 'Start', view: v => viewStart(v) },
  '/ready': { parent: () => '/', short: () => 'Ready', view: v => viewReady(v) },
  '/test': { parent: () => '/', short: () => 'Test', fresh: true, view: v => viewTest(v) },
  '/result': { parent: () => '/', short: () => 'Result', view: v => viewResult(v) },
  '/result/:i': { parent: () => '/result', short: p => `Question ${+p.i + 1}`, view: (v, p) => viewReviewItem(v, +p.i) },
  '/faculty': { faculty: true, tab: 'results', short: () => 'Results', view: () => { later(() => router.go('/faculty/results', { replace: true })); } },
  '/faculty/results': { faculty: true, tab: 'results', short: () => 'Results', view: (v, p, q) => viewResults(v, q.get('by')) },
  '/faculty/person/:key': { faculty: true, tab: 'results', parent: () => '/faculty/results', short: p => personName(p.key), view: (v, p) => viewPerson(v, p.key) },
  '/faculty/attempt/:id': { faculty: true, tab: 'results', short: p => personName(attemptKeyOf(p.id)),
    parent: p => { const k = attemptKeyOf(p.id); return k ? '/faculty/person/' + encodeURIComponent(k) : '/faculty/results'; }, view: (v, p) => viewAttempt(v, p.id) },
  '/faculty/question/:qid': { faculty: true, tab: 'results', parent: () => '/faculty/results?by=question', short: () => 'Question', view: (v, p) => viewQuestionStats(v, p.qid) },
  '/faculty/paper': { faculty: true, tab: 'paper', short: () => 'Paper', view: v => viewPaper(v) },
  '/faculty/paper/:id': { faculty: true, tab: 'paper', parent: () => '/faculty/paper', short: () => 'Question', view: (v, p) => viewPaperQuestion(v, p.id) },
  '/faculty/people': { faculty: true, tab: 'people', short: () => 'People', view: v => viewPeople(v) },
  '/faculty/settings': { faculty: true, tab: 'settings', short: () => 'Settings', view: v => viewSettings(v) },
};
function attemptKeyOf(id) { const a = S.attempts.find(x => x.id === id); return a ? L.attemptKey(a.cohort, a.name) : ''; }
// the new sections' screens (js/portal/), loaded only when they are on
let portal = null;
if (PORTAL_ON) {
  try {
    const [{ createPortal }, backend] = await Promise.all([import('./portal/screens.js'), import(mode === 'cloud' ? './portal/cloud.js' : './portal/local.js')]);
    portal = createPortal({ backend, demo: DEMO_PORTAL, router: () => router, paint, row, section, tile, U, L, S, toast, confirmSheet, go, later, again, busy, download, pills, bump,
      facultyDemo: async () => { if (!S.role) { await api.facultySignIn(); S.role = await api.memberRole(S.user.email); } } });
    Object.assign(SCREENS, portal.routes);
  } catch (e) { console.error('The new sections did not load', e); }
}
const routes = Object.entries(SCREENS).map(([path, r]) => ({ path, ...r }));

// a screen's render: its view, stamped with the data it was drawn from. An async view's promise ends once its real
// content is in; drawn to go back to a kept place (a reload, Back or Forward to a screen no longer drawn, a tab), the
// promise ends once that is laid out and its fonts have loaded, so the router sets the scroll on text of its final size.
function render(screen, m, ctx) {
  const v = viewOf(screen, ctx);
  screen.dataset.v = String(dataV);
  // an MO in the middle of a test is sent back to it from Ready and the result (the start offers Resume)
  if (S.attempt?.items && ['/ready', '/result', '/result/:i'].includes(m.route.path)) { later(() => router.go('/test', { replace: true })); return; }
  let out;
  try { out = m.route.view(v, m.params, m.query); } catch (e) { out = Promise.reject(e); }
  const done = Promise.resolve(out).catch(e => { console.error(e); if (!ctx.signal.aborted) errorScreen(v, e); });
  if (ctx.how === 'refresh') return out instanceof Promise ? done : undefined;
  return done.then(laidOut);
}
const laidOut = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
  .then(() => Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 1500))]));
// the sign-in, drawn into a faculty screen while nobody with a faculty role is signed in
function locked(screen, m, ctx) {
  screen.dataset.v = String(dataV);
  return viewFacultyGate(viewOf(screen, ctx)).catch(e => console.error(e));
}

/** After every change of screen: the bar, the tab bar, the title; a screen drawn before the data changed is drawn again. */
function onShow(screen, m, how) {
  S.leaving = false;
  if (screen.dataset.v !== String(dataV) || (m.route.fresh && (how === 'back' || how === 'forward'))) router.refresh();
  chrome(screen);
  if (m.route.faculty && S.role) refreshPending();
  // during a test the screens under it count as stale, so the edge swipe never starts (Back is held: the guard above)
  if (m.route.path === '/test') router.invalidate();
  setTimeout(applyUpdate, 300);
}

// ---------- installable app (service worker): safe updates ----------
// A new version waits (sw.js has no skipWaiting on install). The page switches to it only on a top-level screen with no
// test open, no sheet open and nothing typed; otherwise, when no test is open, a toast offers "Restart". It never
// reloads during a test, on the Ready or Result screens, or while someone is typing. On the first install nothing reloads.
const TOP_LEVEL = ['/', '/faculty/results', '/faculty/paper', '/faculty/people', '/faculty/settings', '/mo', '/lead', '/faculty/batch'];   // the last three: the new sections, when on
let swReg = null, reloading = false, offered = false, switched = false;
function safeNow() {
  if (S.attempt?.items || S.dirty || sheetOpen()) return false;
  const ae = document.activeElement, c = router?.current();
  if (!c) return false;
  if (ae && ae.matches('input, textarea, select') && (c.screen.contains(ae) || bar.contains(ae))) return false;
  if ($$('input:not([type=checkbox]):not([type=radio]), textarea').some(el => el.value !== el.defaultValue)) return false;
  return TOP_LEVEL.includes(c.path) || (!!c.route.faculty && !S.role);   // a top-level screen, or the faculty sign-in
}
// Reads the registration's waiting worker each time (an "updatefound" handler can run after the worker has already
// finished installing, so don't rely on catching it there).
function applyUpdate() {
  const w = swReg?.waiting;
  if (!w || reloading || !navigator.serviceWorker.controller) return;
  if (safeNow()) return switchNow(w, true);
  const path = router?.current()?.path || '';
  if (!offered && !S.attempt && !/^\/(test|ready|result)/.test(path)) {
    offered = true;
    toast('Update ready', { ms: 10000, action: { label: 'Restart', fn: () => { const ww = swReg?.waiting; if (ww) switchNow(ww, false); } } });
  }
}
// Ask the waiting worker to take over; the page reloads on "controllerchange". Chrome sometimes holds the switch while
// the old worker still counts this page as busy: if nothing has happened after 3 s, reload anyway (the old page going
// away lets the new worker take over). auto: only while it is still safe.
function switchNow(w, auto) {
  reloading = true; w.postMessage('skipWaiting');
  setTimeout(() => { if (!switched && (!auto || safeNow())) location.reload(); else if (!switched) reloading = false; }, 3000);
}
async function setupPwa() {
  if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) return;
  let hadController = !!navigator.serviceWorker.controller;           // false on the very first visit
  let reg; try { reg = await navigator.serviceWorker.register('sw.js'); } catch { return; }
  if (!reg) return;   // blocked (private mode, tests)
  swReg = reg;
  reg.addEventListener('updatefound', () => { const w = reg.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed') applyUpdate(); }); });
  applyUpdate();
  const check = () => reg.update().catch(() => {});
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { check(); applyUpdate(); } });
  window.addEventListener('online', check);
  document.addEventListener('focusout', () => setTimeout(applyUpdate, 300));
  window.addEventListener('popstate', () => setTimeout(applyUpdate, 300));   // a sheet closing
  setInterval(check, 10 * 60 * 1000);
  setInterval(applyUpdate, 5000);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) { hadController = true; return; }               // first install taking control: no reload
    if (reloading) { switched = true; location.reload(); }
    else { reloading = true; const wait = setInterval(() => { if (safeNow()) { clearInterval(wait); location.reload(); } }, 1000); }   // another tab switched: reload here when safe
  });
}

// "Add to home screen": Android offers a button; on iPhone it is Share, then Add to Home Screen
let installEvent = null;
window.addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); installEvent = ev; paintInstall(); });
window.addEventListener('appinstalled', () => { installEvent = null; paintInstall(); });
function paintInstall(root = top()) {
  const el = root?.querySelector('#install'); if (!el) return;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (standalone) { el.hidden = true; return; }
  if (installEvent) { el.hidden = false; el.innerHTML = '<button type="button" class="app-btn app-btn--plain app-btn--compact" id="doinstall">Install this app on your phone</button>'; el.querySelector('#doinstall').addEventListener('click', async () => { installEvent.prompt(); await installEvent.userChoice.catch(() => {}); installEvent = null; paintInstall(); }); }
  else if (ios) { el.hidden = false; el.textContent = 'To keep this on your phone: tap Share, then Add to Home Screen.'; }
  else el.hidden = true;
}
document.querySelector('.app-skip')?.addEventListener('click', e => { e.preventDefault(); (top()?.querySelector('h1') || app).focus(); });

// ---------- start ----------
router = createRouter({ host: app, routes, render, fallback: '/', tabs: tabbar, onShow, locked, gate: m => !m.route.faculty || !!S.role });   // started in init
(async function init() {
  let first = true;
  await api.watchUser(async u => {
    const wasFaculty = !!S.role, prevId = S.user?.uid;
    S.user = u; S.role = null;
    if (u && !u.anonymous) { try { S.role = await api.memberRole(u.email); } catch { S.role = null; } }
    S.loaded = {};
    // nobody signed in on this page yet: faculty signed in at anantf come in without a second sign-in (silent; MOs and
    // everyone else get "signed out" from the Worker at once and see the page as before)
    if (first && !u) api.anantfSignIn({ silent: true }).catch(() => {});
    // a faculty member who came in through anantf and has since signed out there is signed out here too (once a load)
    if (first && u && !u.anonymous) {
      api.anantfFollow().then(r => { if (r && r.signedOut) toast(L.anantfFollowMessage(r.verdict), { ms: 12000 }); }).catch(() => {});
    }
    if (first) { first = false; userReady(); }
    // an MO's own anonymous login appearing must not redraw the page they are on; faculty signing in or out must
    else if (wasFaculty !== !!S.role || (u && !u.anonymous && prevId !== u.uid) || (!u && wasFaculty) || !S.role) {
      if (!S.role) { S.pending = 0; paintBadge(); }
      bump();
      if (router.current()?.route.faculty) router.refresh({ all: true });
    }
    if (u) flushOutbox();
  });
  setTimeout(userReady, 5000);   // never sit on "Loading" if sign-in services are unreachable
  await userKnown;
  app.querySelector('.bm-boot')?.remove();
  router.start();   // last: the first screen's render and onShow use everything above
  document.body.dataset.ready = 'true';
  setupPwa();
  if (outbox().length) flushOutbox();
})();
