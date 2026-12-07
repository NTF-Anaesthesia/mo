// The qbank app (mo.anantf.com/qbank/): practise the department's questions on a phone. No sign-in; progress stays on the
// phone (localStorage, keys qbank.v1.*). Screens are hash routes (#/practise, #/q/<id>, ...) drawn by app core's router,
// with app core's bar, tab bar, sheets, toasts and Settings (core.anawj.com/ui, the version index.html pins). Design:
// qbank/NOTES.md and DESIGN-APP.md: the content's look is the shared phone-app kit (https://design.anantf.com/v1/app.css)
// plus ui/qbank.css; ui/ui.js has the kit's small controls; question logic is in bank.js and practice.js.
import * as B from './bank.js';
import * as P from './practice.js';
import * as U from '../ui/ui.js';
import { createRouter, matchRoute } from '@core/ui/router';
import { largeTitle } from '@core/ui/large-title';
import { tabBarRoom } from '@core/ui/tab-bar';
import { toaster } from '@core/ui/toast';
import { popSheet } from '@core/ui/pop-sheet';
import { sheetsSettled } from '@core/ui/detent-sheet';
const { esc, icon } = U;

// The router keeps the screens under the one showing in the page (hidden, so Back shows them at once where they were),
// so ids repeat: every lookup is inside the screen being drawn (else the one showing), then the bar.
const app = document.getElementById('app'), bar = document.getElementById('bar'), tabbar = document.getElementById('tabbar');
const byId = id => document.getElementById(id);
let drawing = null;
const host = () => drawing || router.current()?.screen || app;
const $ = s => host().querySelector(s) || bar.querySelector(s);
const $$ = s => [...host().querySelectorAll(s)];

// every write bumps dataV; a screen drawn before a write is drawn again when it shows (Back, Forward, a tab)
const saved = U.store('qbank.v1.');
let dataV = 0;
const db = { ...saved, set(k, v) { dataV++; return saved.set(k, v); }, del(k) { dataV++; saved.del(k); } };
const S = { pool: [], byId: new Map(), written: [], wById: new Map(), papers: [], loaded: false, error: null, browse: { q: '', topic: '' }, cleanup: [], later: [] };
const TAB_ROOTS = { '/practise': 'practise', '/browse': 'browse', '/papers': 'papers', '/progress': 'progress' };

// ---------- state on this phone ----------
const progress = () => db.get('progress', {});
const flags = () => db.get('flags', {});
const getSession = () => { const s = db.get('session', null); return s && Array.isArray(s.items) && !s.finishedAt ? s : null; };
const saveSession = s => db.set('session', s);
const pastSessions = () => db.get('history', []).filter(h => h && Array.isArray(h.items));
const isFlagged = id => !!flags()[id];
function setFlag(id, on) { const f = flags(); if (on) f[id] = Date.now(); else delete f[id]; db.set('flags', f); }
const live = id => S.byId.get(id);   // the current bank version of a question, if it is still ready

// ---------- data ----------
async function getJSON(url) { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); }
async function load() {
  S.error = null;
  try {
    const bank = await getJSON('bank/questions.json');
    if (bank?.kind !== B.KIND || !Array.isArray(bank.questions)) throw new Error('not a bank');
    const extra = [];
    try {
      const src = await getJSON('sources.json');
      for (const s of src.sources || []) { try { const f = await getJSON(typeof s === 'string' ? s : s.url); if (f?.kind === B.KIND) extra.push(f.questions); } catch { /* one source down: skip it */ } }
    } catch { /* no sources */ }
    const ready = B.readyQuestions(bank.questions, ...extra);
    S.pool = ready.filter(q => q.type === 'mcq');   // every practice, exam and paper screen: multiple choice only
    S.byId = new Map(S.pool.map(q => [q.id, q]));
    S.written = ready.filter(q => q.type !== 'mcq');   // essays and OSCE: their own screens, marked by the learner
    S.wById = new Map(S.written.map(q => [q.id, q]));
    const index = await getJSON('papers.json').catch(() => ({ papers: [] }));
    S.papers = (await Promise.all((index.papers || []).map(id => getJSON(`papers/${id}.json`).catch(() => null)))).filter(Boolean)
      .map(paper => ({ paper, resolved: B.resolvePaper(paper, bank.questions) }));
    S.loaded = true;
  } catch (e) { S.error = e; }
}

// ---------- screen frame (app core's bar and tab bar; the kit's content and bottom toolbar) ----------
const main = () => host();
// large: a top-level screen with a large title that collapses into the bar. Otherwise a pushed screen: the bar shows its
// title, and back: a back button naming the screen Back goes to. focus: a session or results screen, full screen without
// the tab bar. start / mid / end / extra: the bar's own buttons (the session); foot: the buttons of a bottom toolbar.
// The screen keeps what it asked for, so the bar is set again whenever it shows (Back to it, a tab).
function frame(cfg) {
  for (const f of S.cleanup.splice(0)) f();
  const { title, large = false, sub = '', body = '', foot = '', keepScroll = false } = cfg;
  const screen = host(), y = window.scrollY;
  screen.classList.toggle('qb-pushed', !large);
  screen.innerHTML = (large ? `<h1 class="app-large-title" tabindex="-1">${esc(title)}</h1>${sub ? `<p class="app-large-sub">${sub}</p>` : ''}`
    : cfg.mid ? '' : `<h1 class="app-sr" tabindex="-1">${esc(title)}</h1>`) + body
    + (foot ? `<div class="app-toolbar"><div class="app-toolbar-inner">${foot}</div></div>` : '');
  screen.qb = cfg;
  // drawn in place (an answer, the next question): the bar now, and the top unless asked to keep the place. A screen
  // the router is drawing gets its bar from onShow and its scroll from the router.
  if (!drawing) { chrome(screen); window.scrollTo(0, keepScroll ? y : 0); }
}
const barTitle = largeTitle(bar, null);
function chrome(screen) {
  const c = screen?.qb; if (!c) return;
  const focus = !!c.focus;
  document.body.classList.toggle('qb-focus', focus);
  document.body.classList.toggle('app-has-tabbar', !focus);
  document.body.classList.toggle('app-has-toolbar', !!c.foot);
  tabbar.hidden = focus;
  bar.classList.toggle('qb-session', !!c.session);
  const up = c.back ? router.backTarget() ?? c.back.to.replace(/^#/, '') : null;
  byId('bar-lead').innerHTML = up ? `<a class="ui-back" href="#${esc(up)}" data-route="off"><span>${esc(shortOf(up))}</span></a>` : (c.start || '');
  byId('bar-mid').innerHTML = c.mid || `<p class="ui-bar-title" aria-hidden="true">${esc(c.title)}</p>`;
  byId('bar-end').innerHTML = c.end || '';
  byId('bar-extra').innerHTML = c.extra || '';
  bar.querySelector('.ui-back')?.addEventListener('click', e => { e.preventDefault(); router.back(); });
  document.title = `${c.title} · Question bank`;
  barTitle.watch(c.large ? screen.querySelector('.app-large-title') : null);
  if (!c.large) bar.classList.add('is-collapsed');   // a pushed screen: its title shows in the bar at once
}
// the bar's own buttons (the session's): what each does is kept with the screen, so it works whenever the screen shows
const barOn = handlers => { host().qb.on = handlers; };
bar.addEventListener('click', e => {
  const b = e.target.closest('button[id]'), f = b && router.current()?.screen.qb?.on?.[b.id];
  if (f) f(e);
});
/** The name a back button gives the screen at `url`. */
function shortOf(url) {
  const m = matchRoute(routes, url);
  return m ? m.route.short(m.params) : 'Back';
}
/** Draws the screen showing again where it is (its data changed). */
function redraw() { router.refresh(); chrome(router.current()?.screen); }
/** Runs once the screen being drawn shows (a sheet it opens, a move on from it). */
function later(f) { S.later.push(f); setTimeout(runLater, 0); }
function runLater() { for (const f of S.later.splice(0)) f(); }

// app core's sheets, in the kit's shape: a title, a body, a foot of buttons. Back, Esc, the backdrop, Close and a drag
// down close it (each open sheet is a history entry). -> { el, body, foot, close(): Promise }
const openSheets = new Set();
function openSheet({ title, titleHtml = '', size = 'auto', body = '', foot = '', onClose, cls = '' }) {
  const box = document.createElement('div');
  box.className = 'qb-sheet-content';
  box.innerHTML = body;
  const parts = [box];
  let footEl = null;
  if (foot) { footEl = document.createElement('div'); footEl.className = 'qb-sheet-foot'; footEl.innerHTML = foot; parts.push(footEl); }
  const { sheet, close, closed } = popSheet({ title, body: parts, done: 'Close', className: `qb-sheet${size === 'large' ? ' qb-sheet-large' : ''} ${cls}`.trim() });
  if (titleHtml) sheet.querySelector('.ui-sheet-head h2').innerHTML = titleHtml;
  const h = sheet.querySelector('.ui-sheet-head h2'); h.tabIndex = -1; h.focus({ preventScroll: true });
  const entry = { el: sheet, body: box, foot: footEl, closed, close: () => { close(); return closed.then(() => sheetsSettled()); } };
  openSheets.add(entry);
  closed.then(() => { openSheets.delete(entry); onClose?.(); });
  return entry;
}
const sheetOpen = () => openSheets.size > 0;

// app core's toasts, one at a time (a new one takes the place of the one showing); action: a button such as Undo
const toasts = toaster(document.body);
function toast(msg, { action, onAction, ms = 4000 } = {}) {
  toasts.show(msg, { ms, swap: true, ...(action ? { action: { label: action, run: () => onAction?.() } } : {}) });
}

// go('#/q/abc') opens a screen; { replace: true } puts it in place of this one (paging, leaving a session). From an open
// sheet: the sheet closes first (its history entry goes), then the screen opens.
async function go(hash, { replace = false } = {}) {
  const url = hash.replace(/^#/, '');
  if (drawing) { later(() => go(hash, { replace })); return; }
  if (openSheets.size) { await Promise.all([...openSheets].map(e => e.close())); await sheetsSettled(); }
  router.go(url, { replace });
}
// back to Practise from a session or its results: Back when Practise is the screen before (it shows again where it was),
// else Practise in place of this screen
async function toPractise() {
  if (openSheets.size) { await Promise.all([...openSheets].map(e => e.close())); await sheetsSettled(); }
  if (router.backTarget() === '/practise') router.back(); else router.go('/practise', { replace: true });
}
// the open session again (Undo after starting another)
const showSession = () => (router.current()?.path === '/session' ? redraw() : go('#/session'));

const skeleton = () => `<span class="app-skeleton app-skeleton--title qb-sk-title"></span><ul class="app-list" aria-busy="true" aria-label="Loading">${'<li><div class="app-row"><span class="app-row-body"><span class="app-skeleton app-skeleton--line"></span><span class="app-skeleton app-skeleton--short"></span></span></div></li>'.repeat(5)}</ul>`;
function problemView() {
  frame({ title: 'Question bank', large: true, tab: null, body: `<div class="app-panel" role="alert"><p class="app-text">Couldn't load the questions. Check your signal.</p><button type="button" class="app-btn app-btn--secondary app-btn--compact" id="retry">Try again</button></div>` });
  $('#retry').addEventListener('click', async () => { main().innerHTML = skeleton(); await load(); redraw(); });
}
function notFound() {
  frame({ title: 'Not found', back: { label: 'Practise', to: '#/practise' }, body: emptyCard(icon.browse(), 'Not here', 'This screen is no longer here.') });
}

// ---------- small pieces ----------
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const topicLine = q => (q.topics.length ? q.topics : ['General']).map(esc).join(' · ');
const fmtDate = d => { if (!d) return ''; const t = new Date(d + (d.length === 10 ? 'T12:00' : '')); return t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
const fmtWhen = t => new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
// One grouped-list row: a link (href), a button, or plain (still: true). The whole row is the target.
function row({ href = '', id = '', title, sub = '', lead = '', value = '', trail = '', cls = '', clamp = false, chev, still = false, attrs = '' }) {
  const tag = still ? 'div' : href ? 'a' : 'button';
  const open = `<${tag} class="app-row ${cls}"${href && !still ? ` href="${href}"` : ''}${tag === 'button' ? ' type="button"' : ''}${id ? ` id="${id}"` : ''}${attrs}>`;
  return `<li>${open}${lead}<span class="app-row-body"><span class="app-row-title${clamp ? ' qb-clamp' : ''}">${title}</span>${sub ? `<span class="app-row-sub">${sub}</span>` : ''}</span>${value !== '' ? `<span class="app-row-value">${value}</span>` : ''}${trail}${(chev ?? !still) ? U.chevron : ''}</${tag}></li>`;
}
const section = (header, inner, { footer = '', id = '', cls = '', h = 'h2' } = {}) => `<section class="app-section ${cls}">${header ? `<${h} class="app-section-header">${header}</${h}>` : ''}<ul class="app-list"${id ? ` id="${id}"` : ''}>${inner}</ul>${footer ? `<p class="app-section-footer">${footer}</p>` : ''}</section>`;
const tile = U.tile;
const badges = q => {
  const st = P.statusOf(progress(), q.id), fl = isFlagged(q.id);
  return (st === 'missed' ? '<span class="app-badge app-badge--bad">Missed</span>' : '') + (fl ? '<span class="app-badge">Flagged</span>' : '');
};
const qRow = (q, href = `#/q/${q.id}`) => { const b = badges(q); return row({ href, title: esc(q.stem), clamp: true, sub: `<span class="qb-sub">${topicLine(q)}</span>${b ? `<span class="qb-badges">${b}</span>` : ''}` }); };
const minibar = share => `<span class="qb-minibar" aria-hidden="true"><i style="width:${Math.round(share * 100)}%"></i></span>`;
const imgHtml = q => q.image ? `<button type="button" class="qb-img" data-zoom="${esc(q.image)}" aria-label="Enlarge the picture"><img src="${esc(q.image)}" alt="${esc(q.imageAlt || 'Picture for this question')}" loading="eager"></button>` : '';
const emptyCard = (svgIcon, title, text, button = '') => `<div class="app-card app-empty qb-empty"><span class="app-empty-icon" aria-hidden="true">${svgIcon}</span><p class="app-empty-title">${title}</p>${text ? `<p class="app-empty-text">${text}</p>` : ''}${button}</div>`;
const suggestBtn = id => `<button type="button" class="app-btn app-btn--plain app-btn--compact qb-suggest" id="${id}">${icon.edit()}Suggest a change</button>`;

// Choices. mode: 'pick' (practice, not yet answered), 'exam' (selectable), 'feedback' (after answering, or in review),
// 'hidden' (detail, answer not shown), 'reveal' (detail, answer shown). Colour always comes with words: the tag and the
// accessible name ("B, ..., your answer, incorrect").
function choicesHtml(q, mode, picked, sid) {
  const interactive = mode === 'pick' || mode === 'exam';
  const items = q.options.map((o, i) => {
    const L = P.letter(i);
    let cls = '', badge = L, tag = '', said = '';
    if (mode === 'exam' && i === picked) { cls = 'is-selected'; said = ', selected'; }
    if (mode === 'feedback') {
      if (i === q.answer && i === picked) { cls = 'is-correct'; badge = icon.check(); tag = 'Correct'; said = ', your answer, correct'; }
      else if (i === picked) { cls = 'is-incorrect'; badge = icon.cross(); tag = 'Yours'; said = ', your answer, incorrect'; }
      else if (i === q.answer) { cls = 'is-answer'; badge = icon.check(); tag = 'Answer'; said = ', correct answer'; }
      else cls = 'is-dimmed';
    }
    if (mode === 'reveal') {
      if (i === q.answer) { cls = 'is-correct'; badge = icon.check(); tag = 'Answer'; said = ', correct answer'; } else cls = 'is-dimmed';
    }
    const inner = `<span class="app-choice-letter" aria-hidden="true">${badge}</span><span class="app-choice-text"><span class="app-sr">${L}, </span>${esc(o)}<span class="app-sr">${said}</span></span>${tag ? `<span class="app-choice-tag" aria-hidden="true">${tag}</span>` : ''}`;
    return interactive
      ? `<button type="button" class="app-choice ${cls}" data-i="${i}"${mode === 'exam' ? ` aria-pressed="${i === picked}"` : ''}>${inner}</button>`
      : `<li class="app-choice ${cls}">${inner}</li>`;
  }).join('');
  return interactive ? `<div class="app-choices" role="group" aria-labelledby="${sid}">${items}</div>` : `<ul class="app-choices is-locked qb-ro" aria-labelledby="${sid}">${items}</ul>`;
}
let uid = 0;   // the stem's id, one per screen (the screens under the top one are still in the page)
function questionHtml(q, mode, picked, { kicker = '' } = {}) {
  const sid = 'stem' + (++uid);
  return `<div class="qb-q"><div class="qb-q-kicker"><span class="app-kicker">${topicLine(q)}</span>${q.level === 'hard' ? '<span class="app-badge app-badge--ink">Hard</span>' : ''}${kicker}</div>
    <p class="qb-stem" id="${sid}">${esc(q.stem)}</p>${imgHtml(q)}${choicesHtml(q, mode, picked, sid)}<div id="after"></div></div>`;
}
const explainHtml = q => `<div class="app-panel qb-explain"><h2 class="app-kicker">Explanation</h2>${q.explain ? q.explain.split(/\n{2,}/).map(p => `<p>${esc(p)}</p>`).join('') : '<p class="app-muted">No explanation yet. If you know why, suggest one.</p>'}</div>`;
function wireZoom(root = main()) {
  root.querySelectorAll('[data-zoom]').forEach(b => b.addEventListener('click', () => {
    openSheet({ title: 'Picture', size: 'large', body: `<img class="qb-zoom" src="${esc(b.dataset.zoom)}" alt="${esc(b.querySelector('img')?.alt || 'Picture for this question')}">` });
  }));
}

// ---------- starting sessions ----------
function begin(opts) {
  if (!opts.questions.length) { toast('No questions match.'); return; }
  const old = getSession();
  const s = P.newSession(opts);
  saveSession(s);
  if (old) toast('Started a new session. The last one was closed.', { action: 'Undo', onAction: () => { saveSession(old); showSession(); } });
  go('#/session');
}
const quickCount = () => Math.min(10, S.pool.length);
const quick = () => begin({ kind: 'quick', label: 'Quick 10', questions: P.pickPractice(S.pool, progress(), 10) });
function practiseTopic(t) {
  const pool = S.pool.filter(q => P.inTopic(q, t));
  begin({ kind: 'topic', label: t, questions: P.pickPractice(pool, progress(), 10) });
}

// ---------- Practise (home) ----------
function viewPractise() {
  const s = getSession(), pr = progress(), fl = flags();
  const every = [...S.pool, ...writtenShown()];
  const missed = every.filter(q => P.statusOf(pr, q.id) === 'missed').length, flagged = every.filter(q => fl[q.id]).length;
  const resume = s ? (() => {
    const left = P.secondsLeft(s), kept = s.items.filter(i => i.picked != null).length;
    return `<div class="app-card app-card--accent" id="resume-card"><p class="app-kicker">Resume</p><p class="app-card-title">Q ${s.pos + 1} of ${s.items.length} · ${esc(s.label)}</p>
      <p class="app-small app-muted" style="margin:0">${kept ? `${plural(kept, 'answer')} kept` : 'Not started yet'}${left != null ? ` · ${left ? P.clock(left) + ' left' : 'time is up'}` : ''}</p>
      <div class="app-card-actions"><button type="button" class="app-btn app-btn--plain" id="discard">Discard</button><button type="button" class="app-btn app-btn--primary" id="resume">Resume</button></div></div>`;
  })() : '';
  const n = quickCount();
  // the number is the questions a learner can actually get: status active and complete (B.readyQuestions); drafts never count
  const body = !S.pool.length ? emptyCard(icon.practise(), 'No questions yet', 'No questions are ready yet. Check again soon.') : `${resume}
    <div class="app-card${s ? '' : ' app-card--accent'}" id="quick-card"><p class="app-kicker">Quick practice</p><p class="app-card-title">${plural(n, 'question')}, mixed</p>
      <p class="app-small app-muted" style="margin:0">Ones you haven't seen and ones you missed come first.</p>
      <div class="app-card-actions"><button type="button" class="app-btn ${s ? 'app-btn--secondary' : 'app-btn--primary'}" id="quick">Start ${plural(n, 'question')}</button></div></div>
    ${section('Practise by', [
      row({ href: '#/topics', title: 'By topic', lead: tile(icon.browse()), value: String(P.topicsOf(S.pool).length) }),
      row({ id: 'exam', title: 'Exam mode', sub: 'Timed, answers at the end', lead: tile(icon.clock()) }),
      row({ href: '#/list/missed', id: 'row-missed', title: 'My missed', lead: tile(icon.cross(), 'app-row-icon--bad'), value: String(missed) }),
      row({ href: '#/list/flagged', id: 'row-flagged', title: 'Flagged', lead: tile(icon.flag(), 'app-row-icon--ink'), value: String(flagged) }),
      row({ id: 'custom', title: 'Custom practice', sub: 'Choose topics, how many and how', lead: tile(icon.sliders()) }),
    ].join(''), { footer: `<span id="ready-count">${plural(S.pool.length, 'question')} ready</span>. Answers and progress stay on this phone.` })}
    ${writtenRows()}`;
  frame({ title: 'Practise', large: true, tab: 'practise', body });
  $('#quick')?.addEventListener('click', quick);
  $('#resume')?.addEventListener('click', () => go('#/session'));
  $('#discard')?.addEventListener('click', () => {
    const old = getSession(); if (!old) return;
    db.del('session'); viewPractise();
    toast('Session discarded.', { action: 'Undo', onAction: () => { saveSession(old); viewPractise(); } });
  });
  $('#exam')?.addEventListener('click', examSheet);
  $('#custom')?.addEventListener('click', customSheet);
}

// ---------- essays and OSCE: read the question, answer on paper or out loud, then see the guide and mark yourself ----------
const WRITTEN = { essay: { title: 'Essays', one: 'essay', sub: 'Write it out, then compare with the guide' }, osce: { title: 'OSCE', one: 'station', sub: 'Answer out loud, then compare with the guide' } };
const writtenOf = type => S.written.filter(q => q.type === type);
// hidden until the learner turns them on (Progress > Settings; owner, 24 Oct 2026): most learners come for multiple choice
const showWritten = () => db.get('showWritten', false) === true;
const writtenShown = () => (showWritten() ? S.written : []);
function writtenRows() {
  if (!showWritten()) return '';
  const rows = Object.keys(WRITTEN).map(type => { const n = writtenOf(type).length; return n ? row({ href: `#/written/${type}`, title: WRITTEN[type].title, sub: WRITTEN[type].sub, lead: tile(icon.edit()), value: String(n) }) : ''; }).join('');
  return rows ? section('Written and spoken', rows, { footer: 'You mark these yourself.' }) : '';
}
const typeTag = q => B.TYPE_LABEL[q.type];
const ownTopics = q => q.topics.filter(t => t.toLowerCase() !== typeTag(q).toLowerCase());   // the type tag is the screen itself
function viewWritten(type) {
  if (!WRITTEN[type]) { notFound(); return; }
  const W = WRITTEN[type], all = writtenOf(type), pr = progress();
  const tops = P.topicsOf(all.map(q => ({ ...q, topics: ownTopics(q) })));
  if (!tops.some(t => t.topic === S.wtopic)) S.wtopic = '';
  frame({ title: W.title, back: { label: 'Practise', to: '#/practise' }, tab: 'practise',
    body: `<div class="app-btn-stack qb-top-action"><button type="button" class="app-btn app-btn--primary app-btn--block" id="wnext">Give me one</button></div>
      ${U.chips('wtopic', [{ value: '', label: 'All topics' }, ...tops.map(t => ({ value: t.topic, label: `${t.topic} (${t.count})` }))], [S.wtopic || ''], 'Topic')}
      <div id="wlist"></div>` });
  const shown = () => all.filter(q => !S.wtopic || ownTopics(q).includes(S.wtopic));
  const paint = () => {
    const qs = shown();
    $('#wlist').innerHTML = section(plural(qs.length, W.one), qs.map(q => {
      const st = P.statusOf(pr, q.id), b = (st === 'missed' ? '<span class="app-badge app-badge--bad">To redo</span>' : st === 'right' ? '<span class="app-badge app-badge--ok">Done</span>' : '') + (isFlagged(q.id) ? '<span class="app-badge">Flagged</span>' : '');
      return row({ href: `#/w/${q.id}`, title: esc(q.stem), clamp: true, sub: `<span class="qb-sub">${ownTopics(q).map(esc).join(' · ') || 'General'}</span>${b ? `<span class="qb-badges">${b}</span>` : ''}` });
    }).join(''));
  };
  U.wireChips(main(), 'wtopic', v => { S.wtopic = v[0] || ''; paint(); }, { single: true });
  $('#wnext').addEventListener('click', () => { const q = P.pickPractice(shown(), progress(), 1)[0]; if (q) go(`#/w/${q.id}`); });
  paint();
}
function viewWrittenQ(id, params) {
  const q = S.wById.get(id);
  const back = { label: q ? WRITTEN[q.type].title : 'Practise', to: q ? `#/written/${q.type}` : '#/practise' };
  if (!q) { frame({ title: 'Question', back, tab: 'practise', body: emptyCard(icon.browse(), 'Not in the bank', 'This question is no longer in the bank.') }); return; }
  const shown = S.reveal === id, fl = isFlagged(id), st = P.statusOf(progress(), id);
  const paras = q.stem.split(/\n{2,}/).map(p => `<p class="qb-stem">${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const guide = shown ? `<div class="app-panel qb-explain"><h2 class="app-kicker">Answer guide</h2>${q.explain ? q.explain.split(/\n{2,}/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('') : '<p class="app-muted">No answer guide yet. Compare with your notes, or suggest one.</p>'}
      ${q.link ? `<p><a class="app-btn app-btn--secondary app-btn--block" href="${esc(q.link)}" target="_blank" rel="noopener">Open the worked answer</a></p>` : ''}</div>
    <h2 class="app-section-header">How did you do?</h2>
    <div class="app-btn-row qb-foot-row"><button type="button" class="app-btn app-btn--outline" id="wmiss" aria-pressed="${st === 'missed'}">Missed points</button><button type="button" class="app-btn app-btn--primary" id="wgot" aria-pressed="${st === 'right'}">Covered it</button></div>`
    : `<button type="button" class="app-btn app-btn--secondary app-btn--block qb-show" id="show">Show the answer guide</button>`;
  frame({ title: typeTag(q), back, tab: 'practise', keepScroll: params.get('keep') === '1',
    body: `<div class="qb-q"><div class="qb-q-kicker"><span class="app-kicker">${ownTopics(q).map(esc).join(' · ') || 'General'}</span>${fl ? '<span class="app-badge">Flagged</span>' : ''}</div>
      <div class="qb-stems">${paras}</div>${imgHtml(q)}<div id="after">${guide}</div></div>
      ${section('', [
        row({ id: 'wnext', title: 'Next one', sub: 'Ones you haven\'t done come first', lead: tile(icon.play()) }),
        row({ id: 'qflag', title: fl ? 'Flagged' : 'Flag this question', sub: fl ? 'Tap to remove the flag' : 'Find it later under Flagged', lead: tile(fl ? icon.flagOn() : icon.flag(), 'app-row-icon--ink'), chev: false, attrs: ` aria-pressed="${fl}"` }),
        row({ id: 'qsuggest', title: 'Suggest a change', sub: 'Send a correction or comment to the owner', lead: tile(icon.edit()) }),
      ].join(''), { cls: 'qb-q-actions' })}
      <div class="qb-meta">${q.source ? `<p>Source: ${esc(q.source)}</p>` : ''}</div>` });
  const keep = () => viewWrittenQ(id, new URLSearchParams('keep=1'));
  $('#show')?.addEventListener('click', () => { S.reveal = id; keep(); U.announce('Answer guide shown'); });
  const mark = ok => { db.set('progress', P.record(progress(), id, ok)); db.set('days', P.addDay(db.get('days', []))); keep(); toast(ok ? 'Marked as covered.' : 'Marked to redo.'); };
  $('#wgot')?.addEventListener('click', () => mark(true));
  $('#wmiss')?.addEventListener('click', () => mark(false));
  $('#wnext').addEventListener('click', () => {
    const rest = writtenOf(q.type).filter(x => x.id !== id), n = P.pickPractice(rest, progress(), 1)[0];
    if (n) { S.reveal = null; go(`#/w/${n.id}`); } else toast('That was the only one.');
  });
  $('#qflag').addEventListener('click', () => { setFlag(id, !fl); keep(); toast(fl ? 'Flag removed.' : 'Flagged.'); $('#qflag')?.focus(); });
  $('#qsuggest').addEventListener('click', () => suggestSheet(q));
  wireZoom();
}

function viewTopics() {
  const pr = progress();
  const rows = P.topicsOf(S.pool).map(({ topic, count }) => {
    const qs = S.pool.filter(q => P.inTopic(q, topic));
    const unseen = qs.filter(q => P.statusOf(pr, q.id) === 'unseen').length, missed = qs.filter(q => P.statusOf(pr, q.id) === 'missed').length;
    return row({ title: esc(topic), sub: `${plural(count, 'question')} · ${unseen} unseen${missed ? ` · ${missed} missed` : ''}`, attrs: ` data-topic="${esc(topic)}"` });
  }).join('');
  frame({ title: 'By topic', back: { label: 'Practise', to: '#/practise' }, tab: 'practise',
    body: section('Topics', rows, { footer: 'Tap a topic to start up to 10 of its questions.' }) });
  $$('[data-topic]').forEach(b => b.addEventListener('click', () => practiseTopic(b.dataset.topic)));
}

function viewList(kind) {
  if (kind !== 'missed' && kind !== 'flagged') { notFound(); return; }
  const pr = progress(), fl = flags();
  const qs = S.pool.filter(q => kind === 'missed' ? P.statusOf(pr, q.id) === 'missed' : fl[q.id]);
  const title = kind === 'missed' ? 'My missed' : 'Flagged';
  // essays and OSCE stations: listed too, opened on their own screen (a session is multiple choice only)
  const ws = writtenShown().filter(q => kind === 'missed' ? P.statusOf(pr, q.id) === 'missed' : fl[q.id]);
  const wsec = ws.length ? section(kind === 'missed' ? 'To redo: essays and OSCE' : 'Essays and OSCE', ws.map(q => qRow(q, `#/w/${q.id}`)).join('')) : '';
  const body = qs.length || ws.length
    ? `${qs.length ? `<div class="app-btn-stack qb-top-action"><button type="button" class="app-btn app-btn--primary app-btn--block" id="go">Practise these (${qs.length})</button></div>${section('', qs.map(q => qRow(q)).join(''))}` : ''}${wsec}`
    : kind === 'missed'
      ? emptyCard(icon.check(), 'Nothing missed yet', 'Questions you get wrong collect here, so you can try them again.', `<button type="button" class="app-btn app-btn--primary" id="quick">Start ${plural(quickCount(), 'question')}</button>`)
      : emptyCard(icon.flag(), 'Nothing flagged yet', 'Flag a question during practice to find it here.', `<button type="button" class="app-btn app-btn--primary" id="quick">Start ${plural(quickCount(), 'question')}</button>`);
  frame({ title, back: { label: 'Practise', to: '#/practise' }, tab: 'practise', body });
  $('#go')?.addEventListener('click', () => begin({ kind, label: title, questions: B.shuffle(qs) }));
  $('#quick')?.addEventListener('click', quick);
}

// ---------- sheets: custom practice and exam mode ----------
const topicOptions = () => P.topicsOf(S.pool).map(t => ({ value: t.topic, label: t.topic }));
function customSheet() {
  const saved = db.get('custom', {});
  let topics = (saved.topics || []).filter(t => S.pool.some(q => P.inTopic(q, t)));
  let status = saved.status || 'all', count = P.COUNTS.includes(saved.count) ? saved.count : 10, mode = saved.mode || 'practice';
  const sh = openSheet({ title: 'Custom practice',
    body: `<h3 class="app-section-header qb-sheet-h">Topics</h3>${U.chips('topics', topicOptions(), topics, 'Topics')}<p class="app-section-footer qb-chips-foot">None chosen means every topic.</p>
      <h3 class="app-section-header qb-sheet-h">Questions</h3>${U.seg('status', [{ value: 'all', label: 'All' }, { value: 'unseen', label: 'Unseen' }, { value: 'missed', label: 'Missed' }, { value: 'flagged', label: 'Flagged' }], status, 'Which questions')}
      <ul class="app-list qb-sheet-list"><li>${U.stepper('count', 'How many', P.countLabel(count))}</li></ul>
      <h3 class="app-section-header qb-sheet-h">Mode</h3>${U.seg('mode', [{ value: 'practice', label: 'Practice' }, { value: 'exam', label: 'Exam' }], mode, 'Mode')}
      <p class="app-section-footer" id="mode-hint"></p>`,
    foot: `<p class="qb-live" id="match" role="status"></p><button type="button" class="app-btn app-btn--primary app-btn--block" id="cstart">Start</button>` });
  const el = sh.el;
  const matching = () => P.filterPool(S.pool, { topics, status }, progress(), flags());
  const paint = () => {
    const n = matching().length, take = count ? Math.min(count, n) : n;
    el.querySelector('#match').textContent = `${plural(n, 'question')} match${n === 1 ? 'es' : ''}${n && take < n ? `; you'll get ${take}` : ''}.`;
    el.querySelector('#cstart').setAttribute('aria-disabled', n ? 'false' : 'true');
    el.querySelector('#mode-hint').textContent = mode === 'exam' ? `Timed (1 minute a question), answers at the end.` : 'See the answer after each question.';
    db.set('custom', { topics, status, count, mode });
  };
  U.wireChips(el, 'topics', v => { topics = v; paint(); });
  U.wireSeg(el, 'status', v => { status = v; paint(); });
  U.wireSeg(el, 'mode', v => { mode = v; paint(); });
  U.wireStepper(el, 'count', P.COUNTS, P.COUNTS.indexOf(count), v => { count = v; paint(); }, P.countLabel);
  let going = false;
  el.querySelector('#cstart').addEventListener('click', () => {
    if (going) return;
    const pool = matching(); if (!pool.length) { toast('No questions match. Choose more topics or All.'); return; }
    going = true;
    const qs = P.pickPractice(pool, progress(), count);
    begin({ kind: 'custom', label: mode === 'exam' ? 'Custom exam' : 'Custom', mode, questions: qs, minutes: qs.length });
  });
  paint();
}
const MINUTES = Array.from({ length: 120 }, (_, i) => i + 1);   // default: one minute a question
function examSheet() {
  const saved = db.get('exam', {});
  let topics = (saved.topics || []).filter(t => S.pool.some(q => P.inTopic(q, t)));
  let count = P.COUNTS.includes(saved.count) ? saved.count : 20, minutes = saved.minutes || 0, touched = !!saved.minutes;
  const sh = openSheet({ title: 'Exam mode',
    body: `<p class="app-small app-muted qb-sheet-intro">Timed. You can change answers and flag questions; you'll see the answers when you submit.</p>
      <ul class="app-list qb-sheet-list"><li>${U.stepper('ecount', 'Questions', P.countLabel(count))}</li><li>${U.stepper('emin', 'Minutes', '')}</li></ul>
      <h3 class="app-section-header qb-sheet-h">Topics</h3>${U.chips('etopics', topicOptions(), topics, 'Topics')}<p class="app-section-footer qb-chips-foot">None chosen means every topic.</p>`,
    foot: `<p class="qb-live" id="ematch" role="status"></p><button type="button" class="app-btn app-btn--primary app-btn--block" id="estart">Start exam</button>` });
  const el = sh.el;
  const pool = () => P.filterPool(S.pool, { topics }, progress(), flags());
  const n = () => { const p = pool().length; return count ? Math.min(count, p) : p; };
  const fitMinutes = () => Math.min(MINUTES.length, Math.max(1, n()));
  const mins = U.wireStepper(el, 'emin', MINUTES, Math.max(0, MINUTES.indexOf(minutes || fitMinutes())), v => { minutes = v; touched = true; paint(); }, v => `${v}`);
  const paint = () => {
    if (!touched) { minutes = fitMinutes(); mins.set(minutes); }
    el.querySelector('#ematch').textContent = `${plural(n(), 'question')} · ${minutes} minutes`;
    el.querySelector('#estart').setAttribute('aria-disabled', n() ? 'false' : 'true');
    db.set('exam', { topics, count, minutes: touched ? minutes : 0 });
  };
  U.wireStepper(el, 'ecount', P.COUNTS, P.COUNTS.indexOf(count), v => { count = v; paint(); }, P.countLabel);
  U.wireChips(el, 'etopics', v => { topics = v; paint(); });
  let going = false;
  el.querySelector('#estart').addEventListener('click', () => {
    if (going) return;
    const p = pool(); if (!p.length) { toast('No questions match.'); return; }
    going = true;
    begin({ kind: 'exam', label: 'Exam', mode: 'exam', questions: B.shuffle(p).slice(0, count || p.length), minutes });
  });
  paint();
}

// ---------- the session (full screen, no tab bar) ----------
let timerId = 0;
function viewSession(dir) {
  const s = getSession();
  if (!s) { go('#/practise', { replace: true }); return; }
  if (P.secondsLeft(s) === 0) { finish(true); return; }   // the time ran out while the app was closed
  s.pos = Math.min(Math.max(0, s.pos | 0), s.items.length - 1);
  const it = s.items[s.pos], q = it.q, exam = s.mode === 'exam', n = s.items.length;
  const answered = s.items.filter(i => i.picked != null).length;
  const done = !exam && it.picked != null;
  const left = P.secondsLeft(s);
  const timer = left == null ? '' : s.timerHidden
    ? `<button type="button" class="app-bar-btn qb-timer is-hidden-time" id="timer">Show timer</button>`
    : `<button type="button" class="app-bar-btn qb-timer${left < 300 ? ' is-low' : ''}" id="timer" aria-label="Time left ${P.clock(left)}. Tap to hide">${P.clock(left)}</button>`;
  const flagBtn = `<button type="button" class="app-bar-btn qb-flag" id="flag" aria-pressed="${it.flagged}" aria-label="Flag this question">${it.flagged ? icon.flagOn() : icon.flag()}</button>`;
  const last = s.pos === n - 1;
  const foot = exam
    ? `<button type="button" class="app-btn app-btn--outline" id="prev" aria-disabled="${s.pos === 0}">${icon.back()}Back</button><button type="button" class="app-btn app-btn--outline qb-flag-btn" id="flag2" aria-pressed="${it.flagged}">${it.flagged ? icon.flagOn() : icon.flag()}Flag</button><button type="button" class="app-btn app-btn--primary" id="next">${last ? 'Finish' : 'Next' + icon.forward()}</button>`
    : done ? `<button type="button" class="app-btn app-btn--outline" id="why">Explanation</button><button type="button" class="app-btn app-btn--primary" id="next">${last ? 'See results' : 'Next' + icon.forward()}</button>` : '';
  const sessionTitle = `Question ${s.pos + 1} of ${n}`;
  {
    frame({
      title: sessionTitle, focus: true, session: true, keepScroll: dir === 'none-keep',
      start: `<button type="button" class="app-bar-btn" id="leave" aria-label="Leave this session">${icon.close()}</button>`,
      mid: `<button type="button" class="app-pill qb-qpill" id="navpill" aria-label="${sessionTitle}. Open the question list">${icon.grid()}<span>Q ${s.pos + 1}/${n}</span></button>`,
      end: timer + (exam ? '' : flagBtn),
      extra: `<progress class="app-progress qb-bar-progress" max="${n}" value="${answered}" aria-label="Questions answered: ${answered} of ${n}"></progress>`,
      body: `<h1 class="app-sr">${sessionTitle} · ${esc(s.label)}</h1>${questionHtml(q, exam ? 'exam' : done ? 'feedback' : 'pick', it.picked)}`,
      foot,
    });
    if (done) $('#after').innerHTML = explainHtml(q) + suggestBtn('suggest');
    wireSession(s);
  }
  // preload the next question's picture
  const nx = s.items[s.pos + 1]; if (nx?.q.image) { const im = new Image(); im.src = nx.q.image; }
}
function wireSession(s) {
  const it = s.items[s.pos], exam = s.mode === 'exam';
  const move = d => { const cur = getSession(); if (!cur) return; cur.pos = Math.min(cur.items.length - 1, Math.max(0, cur.pos + d)); saveSession(cur); viewSession(d > 0 ? 'push' : 'pop'); };
  $$('.app-choice[data-i]').forEach(b => b.addEventListener('click', () => {
    const cur = getSession(); if (!cur) return;
    const ci = cur.items[cur.pos], i = Number(b.dataset.i);
    if (exam) { ci.picked = i; ci.at = Date.now(); saveSession(cur); viewSession('none-keep'); return; }
    if (ci.picked != null) return;
    ci.picked = i; ci.at = Date.now(); saveSession(cur);
    const right = i === ci.q.answer;
    db.set('progress', P.record(progress(), ci.q.id, right)); db.set('days', P.addDay(db.get('days', [])));
    U.haptic();
    viewSession('none-keep');
    feedbackSheet(cur);
  }));
  const toggleFlag = () => { const cur = getSession(); const ci = cur.items[cur.pos]; ci.flagged = !ci.flagged; saveSession(cur); setFlag(ci.q.id, ci.flagged); viewSession('none-keep'); U.announce(ci.flagged ? 'Flagged' : 'Flag removed'); };
  $('#flag2')?.addEventListener('click', toggleFlag);
  $('#prev')?.addEventListener('click', () => { if (s.pos > 0) move(-1); });
  $('#next')?.addEventListener('click', () => { if (s.pos < s.items.length - 1) move(1); else if (exam) checkSheet(); else finish(); });
  $('#why')?.addEventListener('click', () => feedbackSheet(getSession()));
  $('#suggest')?.addEventListener('click', () => suggestSheet(live(it.q.id) || it.q));
  barOn({ flag: toggleFlag, leave: leaveSheet, navpill: navigatorSheet,
    timer: () => { const cur = getSession(); cur.timerHidden = !cur.timerHidden; saveSession(cur); viewSession('none-keep'); } });
  wireZoom();
  if (P.secondsLeft(s) != null) {
    clearInterval(timerId);
    timerId = setInterval(() => {
      const cur = getSession(); if (!cur || !location.hash.startsWith('#/session')) { clearInterval(timerId); return; }
      const left = P.secondsLeft(cur), t = $('#timer');
      if (left <= 0) { clearInterval(timerId); finish(true); return; }
      if (left < 300 && !cur.warned) { cur.warned = true; saveSession(cur); U.announce('Less than 5 minutes left.'); }
      if (t && !cur.timerHidden) { t.textContent = P.clock(left); t.classList.toggle('is-low', left < 300); t.setAttribute('aria-label', `Time left ${P.clock(left)}. Tap to hide`); }
    }, 1000);
    S.cleanup.push(() => clearInterval(timerId));
  }
}
function feedbackSheet(s) {
  const it = s.items[s.pos], q = it.q, right = it.picked === q.answer, last = s.pos === s.items.length - 1;
  const title = right ? 'Correct' : `Incorrect, answer ${P.letter(q.answer)}`;
  const sh = openSheet({ title, cls: 'qb-feedback',
    titleHtml: `<span class="qb-verdict ${right ? 'is-ok' : 'is-bad'}">${right ? icon.check() : icon.cross()}<span>${esc(title)}</span></span>`,
    body: `<p class="app-text">${right ? '' : `You chose ${P.letter(it.picked)}. `}The answer is <b>${P.letter(q.answer)}</b>: ${esc(q.options[q.answer])}</p>${explainHtml(q)}${suggestBtn('fsuggest')}`,
    foot: `<button type="button" class="app-btn app-btn--primary app-btn--block" id="fnext">${last ? 'See results' : 'Next question'}</button>`,
    onClose: () => $('#next')?.focus({ preventScroll: true }) });
  U.announce(title);
  let going = false;
  sh.el.querySelector('#fnext').addEventListener('click', async () => {
    if (going) return;   // a double tap moves one question, not two
    going = true;
    await sh.close();
    const cur = getSession(); if (!cur) return;
    if (cur.pos < cur.items.length - 1) { cur.pos++; saveSession(cur); viewSession('push'); } else finish();
  });
  sh.el.querySelector('#fsuggest').addEventListener('click', () => suggestSheet(live(q.id) || q));
}
function leaveSheet() {
  const sh = openSheet({ title: 'Leave?', body: '<p class="app-text">Your answers are kept. You can carry on from Practise.</p>',
    foot: '<div class="app-btn-row qb-foot-row"><button type="button" class="app-btn app-btn--outline" id="stay">Keep going</button><button type="button" class="app-btn app-btn--primary" id="goaway">Leave</button></div>' });
  sh.el.querySelector('#stay').addEventListener('click', () => sh.close());
  sh.el.querySelector('#goaway').addEventListener('click', toPractise);
}
function navigatorSheet() {
  const s = getSession(); if (!s) return;
  const dots = s.items.map((it, i) => {
    const st = [it.picked != null ? 'answered' : 'unanswered', it.flagged ? 'flagged' : '', i === s.pos ? 'current' : ''].filter(Boolean);
    const cls = [it.picked != null ? 'is-done' : '', it.flagged ? 'is-flag' : '', i === s.pos ? 'is-cur' : ''].filter(Boolean).join(' ');
    return `<li><button type="button" class="qb-dot ${cls}" data-n="${i}" aria-label="Question ${i + 1}, ${st.join(', ')}"${i === s.pos ? ' aria-current="step"' : ''}>${i + 1}</button></li>`;
  }).join('');
  const sh = openSheet({ title: 'Questions', size: 'medium',
    body: `<ul class="qb-navgrid">${dots}</ul><ul class="qb-legend" aria-hidden="true"><li><i></i>Not answered</li><li><i class="is-done"></i>Answered</li><li><i class="is-flag"></i>Flagged</li><li><i class="is-cur"></i>This one</li></ul>` });
  let going = false;
  sh.el.querySelectorAll('.qb-dot').forEach(d => d.addEventListener('click', async () => {
    if (going) return; going = true;
    await sh.close(); const cur = getSession(); if (!cur) return; const n = Number(d.dataset.n), was = cur.pos; cur.pos = n; saveSession(cur); viewSession(n > was ? 'push' : n < was ? 'pop' : 'none-keep');
  }));
}
function checkSheet() {
  const s = getSession(), sc = P.score(s);
  const firstUn = s.items.findIndex(i => i.picked == null), firstFl = s.items.findIndex(i => i.flagged);
  const line = sc.unanswered || sc.flagged ? [sc.unanswered ? `${sc.unanswered} unanswered` : '', sc.flagged ? `${sc.flagged} flagged` : ''].filter(Boolean).join(', ') : 'Every question answered.';
  const sh = openSheet({ title: 'Submit your answers?',
    body: `<p class="qb-check-line">${line}</p>
      <div class="app-btn-stack">${firstUn >= 0 ? `<button type="button" class="app-btn app-btn--secondary app-btn--block" data-goto="${firstUn}">Go to unanswered (${sc.unanswered})</button>` : ''}${firstFl >= 0 ? `<button type="button" class="app-btn app-btn--secondary app-btn--block" data-goto="${firstFl}">Go to flagged (${sc.flagged})</button>` : ''}</div>`,
    foot: '<button type="button" class="app-btn app-btn--primary app-btn--block" id="submit">Submit</button>' });
  sh.el.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', async () => { await sh.close(); const cur = getSession(); if (!cur) return; cur.pos = Number(b.dataset.goto); saveSession(cur); viewSession('pop'); }));
  sh.el.querySelector('#submit').addEventListener('click', () => finish());
}
function finish(timeUp = false) {
  const s = getSession(); if (!s) return;
  s.finishedAt = Date.now(); if (timeUp) s.timeUp = true;
  if (s.mode === 'exam') {
    let pr = progress();
    for (const it of s.items) if (it.picked != null) pr = P.record(pr, it.q.id, it.picked === it.q.answer, s.finishedAt);
    db.set('progress', pr); db.set('days', P.addDay(db.get('days', [])));
  }
  db.set('history', [s, ...pastSessions()].slice(0, P.HISTORY_MAX));
  db.del('session');
  clearInterval(timerId);
  if (timeUp) toast('Time is up. Your answers were submitted.');
  go(`#/summary/${s.id}`, { replace: true });
}

// ---------- summary and review ----------
const findDone = id => pastSessions().find(h => h.id === id);
const markOf = st => st === 'right' ? `<span class="qb-mark is-ok" aria-hidden="true">${icon.check()}</span>` : st === 'wrong' ? `<span class="qb-mark is-bad" aria-hidden="true">${icon.cross()}</span>` : `<span class="qb-mark is-none" aria-hidden="true">${icon.dash()}</span>`;
const markWord = st => (st === 'right' ? 'Right' : st === 'wrong' ? 'Wrong' : 'Not answered');
function viewSummary(id, params, dir) {
  const s = findDone(id);
  const fromProgress = params.get('from') === 'progress';
  const back = fromProgress ? { label: 'Progress', to: '#/progress' } : null;
  if (!s) { frame({ title: 'Results', back: back || { label: 'Practise', to: '#/practise' }, focus: true, body: emptyCard(icon.progress(), 'Not on this phone', 'This session is no longer on this phone.') }); return; }
  const sc = P.score(s), first = !s.ringShown;
  if (first) { db.set('history', pastSessions().map(h => h.id === id ? { ...h, ringShown: true } : h)); }
  const filter = S.summaryFilter?.id === id ? S.summaryFilter.f : 'all';
  const rows = s.items.map((it, n) => ({ it, n, st: P.itemState(it) })).filter(({ it, st }) => filter === 'all' || (filter === 'wrong' ? st === 'wrong' : filter === 'flagged' ? it.flagged : st === 'unanswered'));
  const retry = s.items.filter(i => P.itemState(i) !== 'right' || i.flagged);
  const meta = `${esc(s.label)}${(m => m === s.label ? '' : ' · ' + m)(s.mode === 'exam' ? 'Exam' : 'Practice')} · ${P.duration(s.finishedAt - s.startedAt)}${s.timeUp ? ' · time ran out' : ''}`;
  const passLine = s.paper ? `<p class="qb-pass"><span class="app-badge ${sc.pass ? 'app-badge--ok' : 'app-badge--bad'}">${sc.pass ? 'Pass' : 'Not yet'}</span><span class="app-small app-muted">Pass mark ${s.paper.passMark}%</span></p>` : '';
  const body = `<div class="app-card qb-result" id="score">${U.ring(sc.pct, `${sc.pct} percent`, s.paper ? (sc.pass ? 'Pass' : 'Not yet') : 'Right', !!(s.paper && sc.pass), first && !U.reduced())}
      <div class="qb-result-text"><p class="qb-result-big">${sc.right} of ${sc.total}</p><p class="app-small app-muted" style="margin:0">${meta}</p>${passLine}</div></div>
    ${retry.length ? `<div class="app-btn-stack qb-top-action"><button type="button" class="app-btn app-btn--primary app-btn--block" id="retry">Retry wrong and flagged (${retry.length})</button></div>` : ''}
    ${section('By topic', P.sessionTopics(s).map(t => row({ still: true, title: esc(t.topic), value: `${t.right}/${t.total}`, trail: minibar(t.right / t.total) })).join(''))}
    <h2 class="app-section-header qb-list-h">Questions</h2>
    ${U.chips('sfilter', [{ value: 'all', label: 'All' }, { value: 'wrong', label: 'Wrong', count: sc.wrong }, { value: 'flagged', label: 'Flagged', count: sc.flagged }, { value: 'unanswered', label: 'Unanswered', count: sc.unanswered }], [filter], 'Show')}
    ${rows.length ? section('', rows.map(({ it, n, st }) => row({ href: `#/review/${s.id}/${n}`, lead: markOf(st), title: `<span class="app-sr">${markWord(st)}: </span>${esc(it.q.stem)}`, clamp: true })).join(''), { cls: 'qb-after-chips' }) : `<p class="qb-none">None.</p>`}`;
  const foot = `<button type="button" class="app-btn ${retry.length ? 'app-btn--outline' : 'app-btn--primary'}" id="done">Done</button>`;
  {
    frame({ title: 'Results', back, focus: true, body, foot, keepScroll: dir === 'none-keep' });
    U.wireChips(main(), 'sfilter', v => { S.summaryFilter = { id, f: v[0] || 'all' }; viewSummary(id, params, 'none-keep'); }, { single: true });
    let going = false;
    $('#retry')?.addEventListener('click', () => { if (going) return; going = true; begin({ kind: 'retry', label: 'Retry', questions: retry.map(i => live(i.q.id) || { ...i.q }) }); });
    $('#done').addEventListener('click', () => fromProgress ? router.back() : toPractise());
  }
}
function viewReview(id, n, dir) {
  const s = findDone(id); n = Number(n);
  if (!s || !s.items[n]) { go(`#/summary/${id}`, { replace: true }); return; }
  const it = s.items[n], total = s.items.length;
  const st = P.itemState(it);
  const verdict = st === 'right' ? `<p class="qb-verdict is-ok">${icon.check()}<span>Correct</span></p>` : st === 'wrong' ? `<p class="qb-verdict is-bad">${icon.cross()}<span>Incorrect, answer ${P.letter(it.q.answer)}</span></p>` : `<p class="qb-verdict">${icon.dash()}<span>Not answered. The answer is ${P.letter(it.q.answer)}</span></p>`;
  const page = d => { const m = n + d; if (m < 0 || m >= total) return; go(`#/review/${id}/${m}`, { replace: true }); };
  frame({ title: `${n + 1} of ${total}`, back: { label: 'Results', to: `#/summary/${id}` }, focus: true,
    end: it.flagged ? '<span class="app-badge">Flagged</span>' : '',
    body: `${verdict}${questionHtml(it.q, 'feedback', it.picked)}`,
    foot: `<button type="button" class="app-btn app-btn--outline" id="rprev" aria-disabled="${n === 0}">${icon.back()}Previous</button><button type="button" class="app-btn app-btn--primary" id="rnext" aria-disabled="${n === total - 1}">Next${icon.forward()}</button>` });
  $('#after').innerHTML = explainHtml(it.q) + suggestBtn('suggest');
  $('#suggest').addEventListener('click', () => suggestSheet(live(it.q.id) || it.q));
  $('#rprev').addEventListener('click', () => page(-1));
  $('#rnext').addEventListener('click', () => page(1));
  wireZoom();
  // swipe sideways to page
  // (from the left edge it is app core's swipe back instead)
  // (a redraw reuses the screen: the last draw's pair is removed first, so one swipe pages once)
  const m = host(); let x0 = null, y0 = 0;
  m.qbSwipe?.abort(); m.qbSwipe = new AbortController(); const on = { signal: m.qbSwipe.signal };
  m.addEventListener('pointerdown', e => { x0 = e.clientX < 24 ? null : e.clientX; y0 = e.clientY; }, on);
  m.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) page(dx < 0 ? 1 : -1); }, on);
}

// ---------- Browse ----------
function viewBrowse() {
  const tops = P.topicsOf(S.pool);
  if (S.browse.topic && !tops.some(t => t.topic === S.browse.topic)) S.browse.topic = '';
  frame({ title: 'Browse', large: true, tab: 'browse',
    body: `<div class="qb-search">${icon.search()}<input type="search" class="qb-search-input" id="find" placeholder="Search questions" aria-label="Search questions, choices and explanations" enterkeyhint="search" autocomplete="off" value="${esc(S.browse.q)}"></div>
      ${U.chips('btopic', [{ value: '', label: 'All topics' }, ...tops.map(t => ({ value: t.topic, label: t.topic }))], [S.browse.topic], 'Topic')}
      <div id="blist"></div>` });
  const paint = () => {
    const { q, topic } = S.browse, pr = progress();
    if (!q.trim() && !topic) {
      $('#blist').innerHTML = section('Topics', tops.map(t => { const m = P.topicMastery(S.pool, pr, t.topic); return row({ href: `#/browse/t/${encodeURIComponent(t.topic)}`, title: esc(t.topic), sub: plural(t.count, 'question'), trail: minibar(m.share) + `<span class="app-sr">${m.right} of ${m.total} right last time</span>` }); }).join(''), { footer: 'The bar shows how many you got right last time.' });
      return;
    }
    const hits = S.pool.filter(x => (!topic || P.inTopic(x, topic)) && B.matchesQuery(x, q));
    $('#blist').innerHTML = `<p class="qb-count" role="status">${plural(hits.length, 'question')}</p>${hits.length ? section('', hits.map(x => qRow(x)).join('')) : emptyCard(icon.search(), 'No matches', `No questions match${q.trim() ? ` “${esc(q.trim())}”` : ''}. Try fewer words or another topic.`)}`;
  };
  let t = 0;
  $('#find').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { S.browse.q = e.target.value; paint(); }, 150); });
  $('#find').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
  U.wireChips(main(), 'btopic', v => { S.browse.topic = v[0] || ''; paint(); }, { single: true });
  paint();
}
function viewBrowseTopic(topic) {
  const qs = S.pool.filter(q => P.inTopic(q, topic));
  frame({ title: topic, back: { label: 'Browse', to: '#/browse' }, tab: 'browse',
    body: qs.length ? `<div class="app-btn-stack qb-top-action"><button type="button" class="app-btn app-btn--primary app-btn--block" id="pt">Practise this topic</button></div>${section(plural(qs.length, 'question'), qs.map(q => qRow(q)).join(''))}`
      : emptyCard(icon.browse(), 'Nothing here yet', 'No questions in this topic yet.') });
  $('#pt')?.addEventListener('click', () => practiseTopic(topic));
}
function viewQuestion(id, params) {
  const q = live(id);
  const back = { label: 'Back', to: '#/browse' };
  if (!q) { frame({ title: 'Question', back, tab: 'browse', body: emptyCard(icon.browse(), 'Not in the bank', 'This question is no longer in the bank.') }); return; }
  const shown = S.reveal === id;
  const st = P.statusOf(progress(), id), fl = isFlagged(id);
  const kicker = (st === 'missed' ? '<span class="app-badge app-badge--bad">Missed</span>' : '') + (fl ? '<span class="app-badge">Flagged</span>' : '');
  frame({ title: 'Question', back, tab: 'browse', keepScroll: params.get('keep') === '1',
    body: `<h2 class="app-sr">${esc(topicLine(q))}</h2>${questionHtml(q, shown ? 'reveal' : 'hidden', null, { kicker })}
      ${section('', [
        row({ id: 'qpt', title: 'Practise this topic', sub: esc(q.topics[0] || 'General'), lead: tile(icon.play()) }),
        row({ id: 'qflag', title: fl ? 'Flagged' : 'Flag this question', sub: fl ? 'Tap to remove the flag' : 'Find it later under Flagged', lead: tile(fl ? icon.flagOn() : icon.flag(), 'app-row-icon--ink'), chev: false, attrs: ` aria-pressed="${fl}"` }),
        row({ id: 'qsuggest', title: 'Suggest a change', sub: 'Send a correction or comment to the owner', lead: tile(icon.edit()) }),
      ].join(''), { cls: 'qb-q-actions' })}` });
  $('#after').innerHTML = shown
    ? explainHtml(q) + `<div class="qb-meta">${q.source ? `<p>Source: ${esc(q.source)}</p>` : ''}${q.updated ? `<p>Updated ${esc(fmtDate(q.updated))}</p>` : ''}</div>`
    : `<button type="button" class="app-btn app-btn--secondary app-btn--block qb-show" id="show">Show answer</button>`;
  $('#show')?.addEventListener('click', () => { S.reveal = id; viewQuestion(id, new URLSearchParams('keep=1')); $('.qb-stem')?.scrollIntoView({ block: 'nearest' }); U.announce(`The answer is ${P.letter(q.answer)}`); });
  $('#qpt').addEventListener('click', () => practiseTopic(q.topics[0] || 'General'));
  $('#qflag').addEventListener('click', () => { setFlag(id, !fl); viewQuestion(id, new URLSearchParams('keep=1')); toast(fl ? 'Flag removed.' : 'Flagged.'); $('#qflag')?.focus(); });
  $('#qsuggest').addEventListener('click', () => suggestSheet(q));
  wireZoom();
  if (params.has('suggest')) later(() => { router.setUrl(`/q/${id}`); suggestSheet(q); });
}

// ---------- Papers ----------
const paperFacts = ({ resolved: r }) => { const n = Math.min(r.settings.count, r.pool.length); return `${plural(n, 'question')} · ${r.settings.minutes} min`; };
function viewPapers() {
  frame({ title: 'Papers', large: true, tab: 'papers', sub: 'Timed papers, drawn the way the real test is. Practice only: try as often as you like.',
    body: S.papers.length ? section('', S.papers.map(p => row({ href: `#/paper/${encodeURIComponent(p.paper.id)}`, title: esc(p.paper.title || p.paper.id), lead: tile(icon.papers()), sub: `<span class="qb-clamp">${esc(p.paper.about || '')}</span><span class="qb-facts">${paperFacts(p)}</span>` })).join('')) : emptyCard(icon.papers(), 'No papers yet', '') });
}
function viewPaper(id) {
  const p = S.papers.find(x => x.paper.id === id);
  const back = { label: 'Papers', to: '#/papers' };
  if (!p) { frame({ title: 'Paper', back, tab: 'papers', body: emptyCard(icon.papers(), 'Not here', 'This paper is no longer here.') }); return; }
  const r = p.resolved, n = Math.min(r.settings.count, r.pool.length);
  const past = pastSessions().filter(h => h.paper?.id === p.paper.id);
  frame({ title: p.paper.title || p.paper.id, back, tab: 'papers',
    body: `<p class="app-text qb-about">${esc(p.paper.about || '')}</p>
      <div class="app-card qb-stats"><div class="qb-stat"><b>${n}</b><span>questions</span></div><div class="qb-stat"><b>${r.settings.minutes}</b><span>minutes</span></div><div class="qb-stat"><b>${r.settings.passMark}%</b><span>to pass</span></div></div>
      ${n < r.settings.count ? `<p class="app-small app-muted qb-note">${n} of the paper's ${r.settings.count} questions are ready so far, so this sitting is shorter.</p>` : ''}
      ${n ? '<div class="app-btn-stack qb-top-action"><button type="button" class="app-btn app-btn--primary app-btn--block" id="pstart">Start paper</button></div>' : '<p class="app-muted">No questions in this paper are ready yet.</p>'}
      ${past.length ? section('Your attempts', past.map(h => { const sc = P.score(h); return row({ href: `#/summary/${h.id}?from=progress`, title: `${sc.right} of ${sc.total}`, sub: esc(fmtWhen(h.finishedAt)), trail: `<span class="app-badge ${sc.pass ? 'app-badge--ok' : 'app-badge--bad'}">${sc.pass ? 'Pass' : 'Not yet'}</span>` }); }).join('')) : ''}` });
  let going = false;
  $('#pstart')?.addEventListener('click', () => {
    if (going) return; going = true;
    const s = P.paperSession(p.paper, r);
    const old = getSession(); saveSession(s);
    if (old) toast('Started the paper. The last session was closed.', { action: 'Undo', onAction: () => { saveSession(old); showSession(); } });
    go('#/session');
  });
}

// ---------- Progress ----------
function viewProgress() {
  const pr = progress(), t = P.totals(S.pool, pr), wk = P.week(db.get('days', []));
  const hist = pastSessions();
  const ms = P.topicsOf(S.pool).map(x => P.topicMastery(S.pool, pr, x.topic));
  frame({ title: 'Progress', large: true, tab: 'progress',
    body: `<h2 class="app-section-header">This week</h2>
      <div class="app-card qb-week-card"><div class="qb-week" role="list" aria-label="Days practised this week">${wk.map(d => `<span class="qb-day${d.on ? ' is-on' : ''}${d.today ? ' is-today' : ''}" role="listitem"><i aria-hidden="true">${d.on ? icon.check() : ''}</i>${d.name}<span class="app-sr">${d.on ? ', practised' : ', not practised'}${d.today ? ', today' : ''}</span></span>`).join('')}</div></div>
      <div class="app-card qb-stats"><div class="qb-stat"><b>${t.answered}</b><span>answered</span></div><div class="qb-stat"><b>${t.answered ? t.pct + '%' : '–'}</b><span>correct</span></div><div class="qb-stat"><b>${t.seen}/${S.pool.length}</b><span>seen</span></div></div>
      ${section('Topics', ms.map(m => row({ href: `#/browse/t/${encodeURIComponent(m.topic)}`, title: esc(m.topic), sub: m.label, trail: `<span class="qb-steps3" aria-hidden="true">${[0, 1, 2].map(i => `<i class="${i < [0, 2, 3][m.level] ? 'is-on' : ''}"></i>`).join('')}</span>` })).join(''), { footer: 'Mastered: at least 3 answers in the topic and the last 3 right.' })}
      ${section('History', hist.length ? hist.map(h => { const sc = P.score(h); return row({ href: `#/summary/${h.id}?from=progress`, title: `${esc(h.label)} · ${sc.right} of ${sc.total}`, sub: `${h.mode === 'exam' ? 'Exam' : 'Practice'} · ${esc(fmtWhen(h.finishedAt))}` }); }).join('') : row({ still: true, title: '<span class="app-muted">No sessions yet.</span>' }))}
      ${section('', row({ href: '#/settings', id: 'settings', title: 'Settings', sub: 'Essays and OSCE, reset, app version', lead: tile(icon.sliders()) }))}` });
}
function resetSheet() {
  const sh = openSheet({ title: 'Reset progress?', body: '<p class="app-text">This clears your answers, flags, history and any open session on this phone. The questions are not affected.</p>',
    foot: '<div class="app-btn-row qb-foot-row"><button type="button" class="app-btn app-btn--outline" id="rcancel">Cancel</button><button type="button" class="app-btn app-btn--danger" id="rdo">Reset</button></div>' });
  sh.el.querySelector('#rcancel').addEventListener('click', () => sh.close());
  let done = false;
  sh.el.querySelector('#rdo').addEventListener('click', async () => {
    if (done) return;   // a second tap would save the already-empty state as the Undo copy
    done = true;
    const keep = ['progress', 'flags', 'history', 'days', 'session'], was = Object.fromEntries(keep.map(k => [k, db.get(k, null)]));
    keep.forEach(k => db.del(k));
    await sh.close(); router.invalidate(); redraw();
    toast('Progress reset.', { action: 'Undo', onAction: () => { for (const k of keep) if (was[k] != null) db.set(k, was[k]); router.invalidate(); redraw(); } });
  });
}

// ---------- Suggest a change ----------
function suggestSheet(q) {
  const key = 'draft.' + q.id;
  const d = { mode: 'comment', comment: '', stem: q.stem, options: q.options.slice(), answer: q.answer, explain: q.explain || '', ...db.get(key, {}) };
  let name = db.get('name', '');
  // each choice: tap its letter to mark it as the right answer (radio inputs underneath), then the text
  const optRows = () => d.options.map((o, i) => `<div class="qb-opt-row"><label class="qb-opt-pick"><input type="radio" name="sanswer" value="${i}"${i === d.answer ? ' checked' : ''}><span class="qb-opt-letter" aria-hidden="true">${P.letter(i)}</span><span class="app-sr">${P.letter(i)} is the correct answer</span></label><textarea class="app-input qb-opt-input" rows="1" data-opt="${i}" aria-label="Choice ${P.letter(i)}">${esc(o)}</textarea></div>`).join('');
  const sh = openSheet({ title: 'Suggest a change', size: 'large',
    body: `<p class="app-small app-muted qb-sheet-intro">The owner checks every suggestion before the question changes.</p>
      ${U.seg('smode', [{ value: 'comment', label: 'Comment' }, { value: 'edit', label: 'Edit' }], d.mode, 'What kind of change')}
      <div id="edit-fields"${d.mode === 'edit' ? '' : ' hidden'}>
        <label class="app-field"><span class="app-field-label">Question</span><textarea class="app-input" id="s-stem" rows="2">${esc(d.stem)}</textarea></label>
        <fieldset class="app-field qb-opts" data-seg="sanswer"><legend class="app-field-label">Choices. Tap a letter to mark the correct answer</legend>${optRows()}</fieldset>
        <label class="app-field"><span class="app-field-label">Explanation</span><textarea class="app-input" id="s-explain" rows="2">${esc(d.explain)}</textarea></label>
      </div>
      <label class="app-field"><span class="app-field-label">Comment</span><textarea class="app-input" id="s-comment" rows="2" placeholder="What should change, and why (a reference helps)">${esc(d.comment)}</textarea></label>
      <label class="app-field"><span class="app-field-label">Your name</span><input class="app-input" id="s-name" autocomplete="name" value="${esc(name)}" aria-describedby="s-name-hint"><span class="qb-hint" id="s-name-hint">Kept on this phone for next time.</span></label>`,
    foot: `<button type="button" class="app-btn app-btn--primary app-btn--block" id="s-issue">Open GitHub issue</button><div class="app-btn-row qb-foot-row"><button type="button" class="app-btn app-btn--outline" id="s-copy">Copy text</button>${navigator.share ? '<button type="button" class="app-btn app-btn--outline" id="s-share">Share</button>' : ''}</div>` });
  const el = sh.el;
  el.querySelectorAll('textarea').forEach(U.autogrow);
  const save = () => db.set(key, d);
  U.wireSeg(el, 'smode', v => { d.mode = v; el.querySelector('#edit-fields').hidden = v !== 'edit'; if (v === 'edit') el.querySelectorAll('#edit-fields textarea').forEach(t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; }); save(); });
  U.wireSeg(el, 'sanswer', v => { d.answer = Number(v); save(); });
  el.querySelector('#s-stem').addEventListener('input', e => { d.stem = e.target.value; save(); });
  el.querySelector('#s-explain').addEventListener('input', e => { d.explain = e.target.value; save(); });
  el.querySelector('#s-comment').addEventListener('input', e => { d.comment = e.target.value; save(); });
  el.querySelector('#s-name').addEventListener('input', e => { name = e.target.value; db.set('name', name.trim()); });
  el.querySelectorAll('[data-opt]').forEach(t => t.addEventListener('input', () => { d.options[Number(t.dataset.opt)] = t.value; save(); }));
  const change = () => {
    const c = { comment: d.comment };
    if (d.mode === 'edit') {
      const nq = { stem: d.stem, options: d.options, answer: d.answer, explain: d.explain };
      if (nq.stem.trim() !== q.stem || nq.answer !== q.answer || nq.explain.trim() !== (q.explain || '') || nq.options.some((o, i) => o.trim() !== q.options[i])) c.question = nq;
    }
    return c;
  };
  const ready = () => { const c = change(); if (!c.comment.trim() && !c.question) { toast(d.mode === 'edit' ? 'Change the question or write a comment first.' : 'Write a comment first.'); el.querySelector('#s-comment').focus(); return null; } return c; };
  let sending = false;
  const sent = async msg => { sending = true; db.del(key); await sh.close(); toast(msg); };
  el.querySelector('#s-issue').addEventListener('click', () => {
    if (sending) return;
    const c = ready(); if (!c) return;
    window.open(B.suggestionIssueUrl(q, c, name), '_blank', 'noopener');
    sent('Opened in GitHub.');
  });
  el.querySelector('#s-copy').addEventListener('click', async () => {
    if (sending) return;
    const c = ready(); if (!c) return;
    if (await U.copyText(B.suggestionText(q, c, name))) sent('Copied. Send it to the owner.');
    else toast("Couldn't copy on this phone. Try Share or the GitHub issue.");
  });
  el.querySelector('#s-share')?.addEventListener('click', async () => {
    if (sending) return;
    const c = ready(); if (!c) return;
    try { await navigator.share({ title: `Question edit: ${q.id}`, text: B.suggestionText(q, c, name) }); sent('Shared. Thank you.'); } catch { /* cancelled */ }
  });
}

// ---------- routes (app core's router) ----------
// Each route draws one screen (a section.ui-screen inside #app). The router keeps Back, Forward, each screen's scroll,
// the tab bar's places (a tab opens where it was left; tapped again, its top), a shared link's parent trail and the
// edge swipe; the screens under the top one stay drawn, so Back shows them at once where they were.
//   tab: the tab it belongs to; parent: the screen above it (Back from a shared link); short: its name on a back
//   button; view: draws it; fresh: drawn again whenever Back or Forward returns to it (the session's place and timer).
const SCREENS = {
  '/practise': { tab: 'practise', short: () => 'Practise', view: () => viewPractise() },
  '/topics': { tab: 'practise', parent: () => '/practise', short: () => 'By topic', view: () => viewTopics() },
  '/list/:kind': { tab: 'practise', parent: () => '/practise', short: p => (p.kind === 'missed' ? 'My missed' : 'Flagged'), view: p => viewList(p.kind) },
  '/written/:type': { tab: 'practise', parent: () => '/practise', short: p => WRITTEN[p.type]?.title ?? 'Back', view: p => viewWritten(p.type) },
  '/w/:id': { tab: 'practise', parent: p => { const q = S.wById.get(p.id); return q ? `/written/${q.type}` : '/practise'; }, short: p => { const q = S.wById.get(p.id); return q ? typeTag(q) : 'Question'; }, view: (p, q) => viewWrittenQ(p.id, q) },
  '/session': { parent: () => '/practise', short: () => 'Session', fresh: true, view: (p, q, how) => viewSession(how) },
  '/summary/:id': { parent: (p, q) => (q.get('from') === 'progress' ? '/progress' : '/practise'), short: () => 'Results', view: (p, q, how) => viewSummary(p.id, q, how) },
  '/review/:id/:n': { parent: p => `/summary/${p.id}`, short: p => `${Number(p.n) + 1}`, view: p => viewReview(p.id, p.n) },
  '/browse': { tab: 'browse', short: () => 'Browse', view: () => viewBrowse() },
  '/browse/t/:topic': { tab: 'browse', parent: () => '/browse', short: p => p.topic, view: p => viewBrowseTopic(p.topic) },
  '/q/:id': { tab: 'browse', parent: () => '/browse', short: () => 'Question', view: (p, q) => viewQuestion(p.id, q) },
  '/papers': { tab: 'papers', short: () => 'Papers', view: () => viewPapers() },
  '/paper/:id': { tab: 'papers', parent: () => '/papers', short: p => S.papers.find(x => x.paper.id === p.id)?.paper.title || 'Paper', view: p => viewPaper(p.id) },
  '/progress': { tab: 'progress', short: () => 'Progress', view: () => viewProgress() },
  '/settings': { tab: 'progress', parent: () => '/progress', short: () => 'Settings', view: (p, q, how, signal) => viewSettings(signal) },
};
const routes = Object.entries(SCREENS).map(([path, r]) => ({ path, ...r }));

// a screen's own render: its markup and wiring, stamped with the data it was drawn from. Drawn to go back to a kept
// place (a reload, Back or Forward to a screen no longer drawn, a tab), it returns a promise that ends once it is laid out and
// its fonts have loaded, so the router sets the scroll on text of its final size.
function render(screen, m, { how, signal }) {
  if (!/^\/(q|w)\//.test(m.path)) S.reveal = null;
  drawing = screen;
  try {
    if (S.loaded) m.route.view(m.params, m.query, how, signal);
    else if (S.error) problemView();
    else screen.innerHTML = skeleton();
  } catch (e) { console.error(e); notFound(); } finally { drawing = null; }
  screen.dataset.v = String(dataV);
  // (a tab opened again where it was left is drawn anew too: its place is set once the screen it covered has gone)
  if (how !== 'refresh') return laidOut();
}
const laidOut = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
  .then(() => Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 1500))]));

/** After every change of screen: the bar, the tab bar, the title; a screen drawn before the data changed is drawn again. */
function onShow(screen, m, how) {
  if (screen.dataset.v !== String(dataV) || (m.route.fresh && (how === 'back' || how === 'forward'))) router.refresh();
  chrome(screen);
  runLater();
  setTimeout(offerUpdate, 300);
}

// the tab bar (app core's nav.ui-tabbar, drawn once); the router marks the tab showing (aria-current)
const TABS = [['practise', 'Practise'], ['browse', 'Browse'], ['papers', 'Papers'], ['progress', 'Progress']];
tabbar.innerHTML = TABS.map(([k, t]) => `<a class="ui-tab" href="#/${k}" data-route-tab="${k}">${icon[k]().replace('<svg', '<svg class="ui-tab-icon"')}${t}</a>`).join('');
tabBarRoom(tabbar);
// '#/' and no address at all are Practise (the tab bar's address for it)
if (!location.hash || location.hash === '#/') history.replaceState(history.state, '', '#/practise');
const router = createRouter({ host: app, routes, render, fallback: '/practise', tabs: tabbar, onShow });   // started at the end

// ---------- Settings (app core's settings screen) ----------
// The question bank's Settings: Show essays and OSCE, reset progress, then app core's About group (the version, Check
// for updates, the About sheet; no Install row: AGENTS.md) with "Get latest". The screen's code loads on first use.
const NO_OPTIONS = { get: () => undefined, set: async () => {}, watch: () => () => {}, activeProfile: () => null, profile: async () => {},
  isCustom: () => false, profiles: () => [], exportFile: () => '{}', importFile: async () => ({ changed: [], dropped: [] }), addable: () => null };
function viewSettings(signal) {
  frame({ title: 'Settings', back: { label: 'Progress', to: '#/progress' }, tab: 'progress', body: '' });
  mountSettings(host(), signal);
}
async function mountSettings(root, signal) {
  const { settingsScreen } = await import('@core/ui/settings-screen');
  if (signal?.aborted || !root.isConnected) return;
  const box = document.createElement('div');
  box.className = 'qb-settings';
  root.append(box);
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = !standalone && /iphone|ipad|ipod/i.test(navigator.userAgent);
  const sections = [];
  if (S.written.length || ios) sections.push({ title: 'Practice', mount: part => {
    part.innerHTML = `<ul class="ui-list">${S.written.length ? `<li><label class="ui-row qb-switch-row"><span class="qb-switch-text"><span>Show essays and OSCE</span><span class="ui-small">Under Practise, Written and spoken. Off: multiple choice only</span></span><input type="checkbox" class="app-switch" id="written"${showWritten() ? ' checked' : ''}></label></li>` : ''}${ios ? '<li><p class="ui-row ui-small">To keep this on your phone: tap Share, then Add to Home Screen.</p></li>' : ''}</ul>`;
    part.querySelector('#written')?.addEventListener('change', e => { db.set('showWritten', e.target.checked); toast(e.target.checked ? 'Essays and OSCE are under Practise.' : 'Essays and OSCE hidden.'); });
  } });
  sections.push({ title: 'Your progress', mount: part => {
    part.innerHTML = '<ul class="ui-list"><li><button type="button" class="ui-row ui-danger" id="reset">Reset progress on this phone</button></li></ul><p class="ui-small small">Clears your answers, flags, history and any open session on this phone. The questions are not affected.</p>';
    part.querySelector('#reset').addEventListener('click', resetSheet);
  } });
  const stop = settingsScreen(box, { settings: NO_OPTIONS, file: false, sections,
    about: { name: 'Question bank', update: updateApi, install: false, rows: [{ label: 'Not updating?', sub: 'Clears the offline copy, not your progress', value: 'Get latest', run: getLatest }] } });
  signal?.addEventListener('abort', stop, { once: true });   // the screen was dropped or drawn again
}

// ---------- installable app: safe updates ----------
// A new worker takes over by itself, but the page reloads only when it is safe (isSafe: a top-level screen, nothing
// open, nothing typed). Never on the first install, never during a session or while typing. If the update arrives at an
// unsafe moment, a toast "Update ready / Restart" appears at the next safe moment; coming back to the app later while it
// is safe reloads quietly. The page also asks for updates when it comes to the front, when signal returns and every 10 min.
function isSafe() {
  const c = router.current();
  if (!c || !TAB_ROOTS[c.path]) return false;   // only on a top-level screen
  if (sheetOpen() || document.querySelector('dialog[open]')) return false;
  const a = document.activeElement;
  if (a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && !['button', 'checkbox', 'radio'].includes(a.type)))) return false;
  if ([...c.screen.querySelectorAll('input:not([type=checkbox]):not([type=radio]), textarea')].some(el => el.value !== el.defaultValue)) return false;
  return true;
}
const upd = { pending: false, offered: false, reloading: false };
const reload = () => { if (!upd.reloading) { upd.reloading = true; location.reload(); } };
function offerUpdate() {
  if (!upd.pending || upd.offered || upd.reloading || !isSafe()) return;
  upd.offered = true; toast('Update ready', { action: 'Restart', onAction: reload, ms: 12000 });
}
async function setupPwa() {
  if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) return;
  let hadController = !!navigator.serviceWorker.controller;
  let reg; try { reg = await navigator.serviceWorker.register('sw.js'); } catch { return; }
  if (!reg) return;
  const check = () => reg.update().catch(() => {});
  document.addEventListener('visibilitychange', () => { if (document.hidden) return; check(); if (upd.pending && isSafe()) reload(); });
  window.addEventListener('online', check);
  setInterval(check, 10 * 60 * 1000);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) { hadController = true; return; }          // first install taking control: no reload
    upd.pending = true;
    if (isSafe()) reload();
  });
}
// app core's update api over this app's own worker (sw.js: one qbank-<date>-<hash> cache per version)
const updateApi = {
  async versionLabel() {
    const k = (await caches.keys()).find(n => n.startsWith('qbank-'));
    const m = k?.slice(6).match(/^(\d{4}-\d{2}-\d{2})-([0-9a-f]+)$/);
    return m ? `${m[1]} (${m[2]})` : k ? k.slice(6) : '';
  },
  /** -> true when a new version installed (it takes over, and the page reloads once that is safe) */
  async checkNow() {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (!reg) return false;
    await reg.update();
    const w = reg.installing || reg.waiting;
    if (!w) return false;
    return new Promise(resolve => {
      const done = () => { if (w.state === 'activated' || w.state === 'redundant') { w.removeEventListener('statechange', done); resolve(w.state === 'activated'); } };
      w.addEventListener('statechange', done); done();
      setTimeout(() => resolve(false), 15000);
    });
  },
  retryUpdate: () => { if (upd.pending && isSafe()) reload(); },
};
// "Get the latest version": clears only this app's offline copy (its worker and qbank- caches), never progress, answers
// or the session, and only after checking there is a signal, so the app is never left with nothing to open
async function getLatest() {
  let removing = false;
  try {
    const reg = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : null;
    const url = new URL(reg?.active?.scriptURL || new URL('sw.js', location.href));
    url.searchParams.set('fresh', Date.now());
    const res = await fetch(url, { cache: 'no-store' }); if (!res.ok) throw new Error(res.status);
    removing = true;
    if (reg) await reg.unregister();
    for (const k of await caches.keys()) if (k.startsWith('qbank-')) await caches.delete(k);
    location.reload();
  } catch {
    toast(removing ? 'Could not finish: close the app and open it again with signal.' : 'No signal: nothing was changed. Try again with signal.');
  }
}

const paintOnline = () => { byId('offline').hidden = navigator.onLine; };
window.addEventListener('online', paintOnline); window.addEventListener('offline', paintOnline);
// installable, never prompted, no install button (AGENTS.md): the browser's own prompt is cancelled
window.addEventListener('beforeinstallprompt', e => e.preventDefault());
document.querySelector('.app-skip')?.addEventListener('click', e => { e.preventDefault(); (host().querySelector('h1') || app).focus(); });

(async function init() {
  paintOnline();
  await load();
  app.querySelector('.qb-boot')?.remove();
  router.start();   // last: the first screen's render and onShow use everything above
  setupPwa();
  document.body.dataset.ready = 'true';
  // phones keep the app open for hours: fetch the questions again when it comes back to the front, and redraw only if
  // they changed and nothing is in progress (an open session keeps its own copy anyway)
  let lastFetch = Date.now();
  document.addEventListener('visibilitychange', async () => {
    if (document.hidden || Date.now() - lastFetch < 60000 || !S.loaded) return;
    lastFetch = Date.now();
    const before = JSON.stringify(S.pool) + JSON.stringify(S.written) + JSON.stringify(S.papers.map(p => p.paper));
    const keep = { ...S };
    await load();
    if (S.error) { Object.assign(S, keep); return; }
    if (JSON.stringify(S.pool) + JSON.stringify(S.written) + JSON.stringify(S.papers.map(p => p.paper)) !== before) {
      dataV++; router.invalidate();   // screens kept under the top one redraw when shown again
      if (isSafe()) redraw();
    }
  });
})();
