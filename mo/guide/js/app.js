// MO guide: the screens and the router (hash routes, so Back works and every screen has a link).
//   #/ and #/learn         learn (home)      #/learn/<module>, #/learn/<module>/<topic>
//   #/drugs, #/drugs/<id>  drug doses        #/tools, #/tools/<id>        calculators
//   #/crisis, #/crisis/<id> crisis cards     #/practice/...               scenarios, flashcards, check yourself
//   #/progress  #/search?q=  #/about
// The look is the shared phone-app kit (https://design.anantf.com/v1/app.css, DESIGN-APP.md): large titles that collapse into the top
// bar, a bottom tab bar, grouped lists, cards, buttons, choices, sheets and toasts.
import { md, esc } from './md.js';
import { learnKey } from './learn-upgrade.js';
import { MODULES, GROUPS } from './content/index.js';
import { DRUGS, DRUG_GROUPS } from './data/drugs.js';
import { CRISES } from './data/crises.js';
import { renderBlocks, readEditText, wire, collectQuizzes, quizKey } from './render.js';
import { drugById, drugCard, doseLine, labelChip, patientPanel, wirePatient, weightsNow } from './drugs-ui.js';
import { TOOLS, TOOL_GROUPS, mountTool } from './tools.js';
import * as PR from './practice.js';
import { search } from './search.js';
import { title, row, section, levelBadge } from './ui.js';
import { progress, isRead, markRead, resetAll, getChecks, patientExpired, dataVersion } from './store.js';
// app-ui's router, from the version the page's import map names (core.anawj.com/ui/<version>/ui/router.js)
import { createRouter, matchRoute } from '@core/ui/router';
import { largeTitle } from '@core/ui/large-title';
import { tabBarRoom } from '@core/ui/tab-bar';
import { toaster } from '@core/ui/toast';
import { popSheet } from '@core/ui/pop-sheet';
import { plain } from './md.js';

const $ = s => document.querySelector(s);
const app = $('#app');
const byId = list => Object.assign(Object.create(null), Object.fromEntries(list.map(x => [x.id, x])));
const crisisById = byId(CRISES);
const modById = byId(MODULES);
const hasTool = id => id != null && Object.hasOwn(TOOLS, id);
// old bookmarks: the Aldrete calculator's address now opens the PADS score
const toolId = id => id === 'aldrete' ? 'pads' : id;

const topicKey = (m, t) => `${m}/${t}`;
const allTopics = () => MODULES.flatMap(m => m.topics.map(t => ({ m, t })));
const blockText = b => {
  if (!b || b.t === 'quiz') return '';
  if (typeof b === 'string') return b;
  if (Array.isArray(b)) return b.map(blockText).join(' ');
  return [b.text, b.title, b.caption, b.term, b.def, b.items, b.lines, b.head, b.rows, b.cols, b.blocks].map(blockText).join(' ');
};
// Shown only in Edit mode (style.css), which setupEditMode turns on for editors alone.
const topicEditLink = (m, t) => `<a class="app-btn app-btn--outline app-btn--compact topic-edit" target="_blank" rel="noopener" href="${esc('https://guides.anantf.com/edit-mo'
  + `?mode=topic&page=${encodeURIComponent(t.title)}&src=${encodeURIComponent(topicKey(m.id, t.id))}`)}">Edit topic &amp; cards</a>`;
const words = t => Math.max(1, Math.round(plain(blockText(t.blocks)).trim().split(/\s+/).filter(Boolean).length / 200));

// ---------------------------------------------------------------- shell: app core's top bar, tab bar, toasts and sheets
const ICON = {
  learn: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>',
  drugs: '<path d="M10.5 3.5a4.2 4.2 0 0 1 6 6l-7 7a4.2 4.2 0 0 1-6-6zM7.2 7.2l6 6"/>',
  tools: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
  crisis: '<path d="M12 3.5 21 19.5H3z"/><path d="M12 10v4.5M12 17.2h.01"/>',
  practice: '<circle cx="12" cy="12" r="8.5"/><path d="m8.2 12.3 2.6 2.6 5-5.4"/>',
};
const NAV = [['learn', 'Learn'], ['drugs', 'Drugs'], ['tools', 'Tools'], ['crisis', 'Crisis'], ['practice', 'Practice']];
// app core's tab bar (nav.ui-tabbar, drawn once); the router marks the tab of the screen showing (aria-current) and
// opens each tab where it was left
function renderNav() {
  $('#tabbar').innerHTML = NAV.map(([k, t]) => `<a class="ui-tab" href="#/${k}" data-route-tab="${k}"><svg class="ui-tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>${t}</a>`).join('');
}

/** Top bar (app core's .ui-bar): a back button naming the screen it returns to (pushed screens); the title shows once the large one scrolls under the bar (largeTitle). */
function setBar(titleText, back) {
  // Back goes to the screen before (history), else the screen above (a shared link): router.back()
  $('#bar-lead').innerHTML = back ? `<a class="ui-back" href="#${esc(back.url)}" data-route="off"><span>${esc(back.label)}</span></a>` : '';
  $('#bar-lead').querySelector('.ui-back')?.addEventListener('click', e => { e.preventDefault(); router.back(); });
  $('#bar-title').textContent = titleText || '';
}
const barTitle = largeTitle($('#bar'), null);
// A retained screen can contain the same topics as the one showing. Only the
// visible reader owns the stable jump IDs, including when Back restores it.
let jumpTargets = [];
function watchScreen(screen) {
  barTitle.watch(screen.querySelector('.ui-large-title'));
  const continuous = !!screen.querySelector('.onepage');
  $('#contents').hidden = !continuous;
  $('#bar-title').hidden = continuous;
  for (const el of jumpTargets) el.removeAttribute('id');
  jumpTargets = screen.querySelectorAll('[data-op-id]');
  for (const el of jumpTargets) el.id = el.dataset.opId;
}

async function setupEditMode() {
  try {
    const response = await fetch('/ntf/can-edit', { credentials: 'same-origin' });
    if (!response.ok || (await response.json())?.canEdit !== true) return;
  } catch {
    return;
  }

  const storageKey = 'mo-edit-mode';
  const root = document.documentElement;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'mo-edit-toggle';
  button.textContent = 'Edit';
  const setMode = active => {
    if (active) root.dataset.editMode = '1';
    else delete root.dataset.editMode;
    button.setAttribute('aria-pressed', String(active));
  };
  let remembered = false;
  try { remembered = localStorage.getItem(storageKey) === '1'; } catch {}
  setMode(remembered);
  button.addEventListener('click', () => {
    const active = root.dataset.editMode !== '1';
    setMode(active);
    try {
      if (active) localStorage.setItem(storageKey, '1');
      else localStorage.removeItem(storageKey);
    } catch {}
  });
  $('#bar .ui-bar-end').prepend(button);

  app.addEventListener('click', e => {
    if (root.dataset.editMode !== '1') return;
    const target = e.target.closest('[data-src][data-f]');
    if (!target) return;
    const { src, f } = target.dataset;
    const quote = readEditText(MODULES, src, f);
    if (quote === undefined) return;
    e.preventDefault();
    e.stopPropagation();
    const url = 'https://guides.anantf.com/edit-mo'
      + `?page=${encodeURIComponent(location.hash)}&src=${encodeURIComponent(src + '/' + f)}&quote=${encodeURIComponent(quote)}`;
    window.open(url, '_blank', 'noopener');
  }, true);
}

const toasts = toaster(document.body);
const toast = msg => toasts.show(msg);

/** Asks before something is lost, in app core's sheet (Back, Esc, the backdrop or a drag down cancel it). -> true once the action is pressed */
function confirmSheet({ heading, text, action, danger = true }) {
  const say = document.createElement('p');
  say.className = 'app-confirm-text';
  say.textContent = text;
  const go = document.createElement('button');
  go.type = 'button';
  go.className = `app-btn app-btn--block ${danger ? 'app-btn--danger' : 'app-btn--primary'}`;
  go.textContent = action;
  const { close, closed } = popSheet({ title: heading, body: [say, go], done: 'Cancel', className: 'mo-confirm' });
  let yes = false;
  go.addEventListener('click', () => { yes = true; close(); });
  return closed.then(() => yes);
}

function moduleProgress(m) {
  const n = m.topics.length, r = m.topics.filter(t => isRead(topicKey(m.id, t.id))).length;
  return { n, r };
}
const bar = (r, n) => `<progress class="app-progress" max="${n}" value="${r}" aria-label="${r} of ${n} read"></progress>`;
const rowmeta = (r, n) => `<span>${r} of ${n} read</span>`;

// ---------------------------------------------------------------- screens
function progressCard() {
  const tops = allTopics(), read = tops.filter(({ m, t }) => isRead(topicKey(m.id, t.id))).length;
  return `<p class="app-kicker">Your progress</p><p class="app-card-title">${read} of ${tops.length} topics read</p>${bar(read, tops.length)}`;
}

function moduleList() {
  return `${Object.entries(GROUPS).map(([g, name]) => {
    const ms = MODULES.filter(m => m.group === g); if (!ms.length) return '';
    return section(name, ms.map(m => { const p = moduleProgress(m); return row({ href: `#/learn/${m.id}`, title: m.title, sub: m.summary, meta: rowmeta(p.r, p.n) }); }).join(''));
  }).join('')}
  ${section('More', row({ href: '#/progress', title: 'Progress and checklists' }) + row({ href: '#/settings', title: 'Settings', sub: 'Version and updates' }) + row({ href: '#/about', title: 'About this guide' }), 'This guide is written for the NTFGH anaesthesia department. It supports, and never replaces, your consultant: if you are unsure, ask.')}
  <p class="app-small"><a href="https://guides.anantf.com/start">Looking for rosters, leave or first-day instructions?</a></p>`;
}

function topicList(m) {
  return section('', m.topics.map(t => { const r = isRead(topicKey(m.id, t.id)); return row({ href: `#/learn/${m.id}/${t.id}`, title: t.title, sub: t.summary || '', meta: `${levelBadge(t.level)} <span>${words(t)} min${r ? ' · <span class="readmark">read</span>' : ''}</span>` }); }).join(''));
}

const hasDoses = t => t.blocks.some(b => b.t === 'drug' || b.t === 'drugs' || (b.t === 'details' && hasDoses(b)));
const articleId = (m, t) => `op-${m.id}-${t.id}`;
const readLabel = read => read ? 'Read ✓' : 'Mark as read';

// The router keeps earlier screens in the DOM. Give each radio group its own name.
let viewGroup = 0;
function learnScreen(q, m) {
  const view = m ? 'one' : 'all', continuous = q.get('view') === view;
  const name = `learn-view-${++viewGroup}`;
  const header = m ? title(m.title, esc(m.summary))
    : `${title('Anaesthesia Clinical Handbook')}<div class="app-card learn-progress">${progressCard()}</div>`;
  return `${header}
  <fieldset class="app-segmented learn-view"><legend>${m ? 'Module' : 'Handbook'} view</legend>
    <label class="app-seg"><input type="radio" name="${name}" value=""${continuous ? '' : ' checked'}><span>${m ? 'Topics' : 'By module'}</span></label>
    <label class="app-seg"><input type="radio" name="${name}" value="${view}"${continuous ? ' checked' : ''}><span>${m ? 'Read as 1 page' : '1 page'}</span></label>
  </fieldset>
  ${continuous ? onePage(m) : m ? topicList(m) : moduleList()}`;
}

function onePage(module) {
  const pill = (id, label) => `<button type="button" class="toc-pill" data-jump="${id}">${esc(label)}</button>`;
  const pills = module ? module.topics.map(t => pill(articleId(module, t), t.title)) : MODULES.map(m => pill(`op-${m.id}`, m.title));
  const topics = m => m.topics.map(t => {
    const key = topicKey(m.id, t.id), read = isRead(key);
    const heading = module ? 'h2' : 'h3';
    return `<article class="onepage-topic" data-op-id="${articleId(m, t)}" tabindex="-1">
      <header class="onepage-topic-head"><${heading} class="app-h2">${esc(t.title)}</${heading}>
        <p class="rowmeta">${levelBadge(t.level)} ${words(t)} min read</p>${topicEditLink(m, t)}</header>
      <div class="topic">${renderBlocks(t.blocks, { module: m.id, topic: t.id, topicTitle: t.title, noToc: true, heading: module ? 'h3' : 'h4' })}</div>
      <button type="button" class="app-btn app-btn--outline app-btn--compact onepage-mark" data-mark-read="${key}" aria-pressed="${read}">${readLabel(read)}</button>
    </article>`;
  }).join('');
  return `<div class="onepage">
    <div class="onepage-tools">
      <button type="button" class="app-btn app-btn--secondary app-btn--compact" data-print>${module ? 'Print' : 'Print / Save PDF'}</button>
      <nav class="toc-pills" aria-label="${module ? 'Topics' : 'Modules'}">${pills.join('')}</nav>
    </div>
    ${!module || module.topics.some(hasDoses) ? patientPanel() : ''}
    ${module ? topics(module) : MODULES.map(m => `<section class="onepage-mod">
      <h2 class="app-h2" data-op-id="op-${m.id}" tabindex="-1">${esc(m.title)}</h2>
      <p class="app-large-sub">${esc(m.summary)}</p>${topics(m)}
    </section>`).join('')}
  </div>`;
}

function wireLearn(root, module) {
  const toggle = root.querySelector('.learn-view');
  toggle.addEventListener('change', async e => {
    if (e.target.value) {
      // Let the browser paint feedback before building the long page.
      toggle.disabled = true;
      const status = document.createElement('p');
      status.setAttribute('role', 'status');
      status.textContent = 'Loading one-page view…';
      toggle.after(status);
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      if (!toggle.isConnected || router.current()?.screen !== root) {
        status.remove();
        toggle.disabled = false;
        toggle.querySelector('input[checked]').checked = true;
        return;
      }
    }
    const path = module ? `/learn/${module.id}` : '/learn';
    router.setUrl(e.target.value ? `${path}?view=${e.target.value}` : path);
    redraw('.learn-view input:checked');
  });
  const page = root.querySelector('.onepage');
  if (!page) return;
  const quizzes = {};
  for (const m of module ? [module] : MODULES) for (const t of m.topics) collectQuizzes(t.blocks, quizzes);
  // Writes already reflected here should only invalidate other retained screens.
  const saved = () => {
    if (Number(root.dataset.v) === dataVersion() - 1) root.dataset.v = String(dataVersion());
  };
  wire(root, { quizzes, mount: mountEmbeds, saved });
  wirePatient(root, patientChanged);
  page.querySelector('[data-print]').addEventListener('click', () => window.print());
  page.addEventListener('click', e => {
    const button = e.target.closest('[data-mark-read]');
    if (!button) return;
    const key = button.dataset.markRead, read = !isRead(key);
    markRead(key, read);
    button.setAttribute('aria-pressed', String(read));
    button.textContent = readLabel(read);
    if (!module) root.querySelector('.learn-progress').innerHTML = progressCard();
    saved();
  });
}

function topicScreen(m, t) {
  const list = allTopics(), i = list.findIndex(x => x.m === m && x.t === t);
  const prev = list[i - 1], next = list[i + 1];
  const key = topicKey(m.id, t.id), read = isRead(key);
  return `${title(t.title, `${levelBadge(t.level)} ${words(t)} min read`)}${topicEditLink(m, t)}
  ${hasDoses(t) ? patientPanel() : ''}
  <div class="topic">${renderBlocks(t.blocks, { module: m.id, topic: t.id })}</div>
  <div class="app-btn-stack"><button type="button" class="app-btn app-btn--block ${read ? 'app-btn--outline' : 'app-btn--primary'}" id="markread" aria-pressed="${read}">${read ? 'Read ✓ (tap to undo)' : 'Mark as read'}</button></div>
  ${prev || next ? `<nav class="pager" aria-label="Topics">${section('', (prev ? row({ href: `#/learn/${prev.m.id}/${prev.t.id}`, title: prev.t.title, sub: 'Previous', cls: 'prev' }).replace('class="app-row prev"', 'class="app-row" rel="prev"') : '') + (next ? row({ href: `#/learn/${next.m.id}/${next.t.id}`, title: next.t.title, sub: 'Next' }).replace('class="app-row"', 'class="app-row" rel="next"') : ''))}</nav>` : ''}`;
}

function drugsScreen(q = '') {
  const w = weightsNow();
  const ql = q.toLowerCase();
  const match = d => !ql || [d.name, ...(d.aka || []), d.cls, DRUG_GROUPS[d.group]?.name].join(' ').toLowerCase().includes(ql);
  return `${title('Drug doses', "The department's doses and dilutions for adults. Set the weight and every dose is worked out.")}
  ${patientPanel()}
  <label class="app-field" for="drug-q"><span class="app-sr">Find a drug</span><input class="app-input" id="drug-q" type="search" placeholder="Find a drug" value="${esc(q)}" autocomplete="off" enterkeyhint="search"></label>
  <p id="drug-count" class="app-sr" role="status"></p>
  <div id="drug-list">${Object.entries(DRUG_GROUPS).map(([g, info]) => {
    const ds = DRUGS.filter(d => d.group === g && match(d)); if (!ds.length) return '';
    return `<section class="app-section"><h2 class="app-section-header">${esc(info.name)}</h2><ul class="app-list dtable">${ds.map(d => `<li>${labelChip(d)}<div><a class="dname" href="#/drugs/${esc(d.id)}">${esc(d.name)}</a><ul class="doses">${(d.doses || []).slice(0, 2).map(x => doseLine(d, x, w)).join('')}</ul></div></li>`).join('')}</ul></section>`;
  }).join('') || '<p class="app-muted">No drug matches.</p>'}</div>
  <p class="app-section-footer" style="padding:0">Coloured squares are the syringe label colours. Doses are a starting point: your consultant decides, and the dose for the frail, elderly or shocked is often less.</p>`;
}

function drugScreen(d) {
  return `${title(d.name, esc(d.cls || ''))}${patientPanel()}${drugCard(d, { full: true, level: 1 })}`;
}

function toolsScreen() {
  return `${title('Calculators', 'Worked out as you type. Check anything that looks odd: a calculator is only as good as the numbers you give it.')}
  ${Object.entries(TOOL_GROUPS).map(([g, name]) => section(name, Object.entries(TOOLS).filter(([, t]) => t.group === g).map(([id, t]) => row({ href: `#/tools/${id}`, title: t.title, sub: t.summary })).join(''))).join('')}`;
}

function toolScreen(id) {
  const t = TOOLS[id];
  return `${title(t.title, esc(t.summary))}<div class="embed tool-embed" data-tool="${esc(id)}"></div>`;
}

function crisisList() {
  return `${title('Crisis cards', 'For when it goes wrong. First, always: <strong>call for help</strong> and say the problem out loud.')}
  ${section('', CRISES.map(c => row({ href: `#/crisis/${c.id}`, title: c.title, sub: c.summary || '', cls: 'crisis-row' })).join(''))}`;
}

function crisisScreen(c) {
  const w = weightsNow();
  const doseItem = x => {
    const d = x.drug && drugById[x.drug];
    return `<li><span class="dl-label">${d ? `<a href="#/drugs/${esc(d.id)}">${md(x.label)}</a>` : md(x.label)}</span><span class="dl-dose">${md(x.text)}</span></li>`;
  };
  return `<div class="crisis-card">${title(c.title)}
  <p class="callfirst" role="note"><strong>Call for help.</strong> Say the problem out loud. Note the time.</p>
  ${c.recognise?.length ? `<section class="crisis-recog"><h2 class="kicker">Recognise</h2><ul class="list">${c.recognise.map(x => `<li>${md(x)}</li>`).join('')}</ul></section>` : ''}
  ${(c.steps || []).map(s => `<h2 class="csec">${md(s.title)}</h2><ol class="steps big">${(s.items || []).map(x => `<li>${md(x)}</li>`).join('')}</ol>`).join('')}
  ${c.doses?.length ? `<section class="crisis-dosebox"><h2 class="kicker">Doses</h2>${w.tbw != null ? `<p class="app-muted app-small" style="margin:0 0 var(--app-s2)">Your patient: ${w.tbw} kg. Tap a drug for its worked-out dose.</p>` : ''}<ul class="doses crisis-doses">${c.doses.map(doseItem).join('')}</ul></section>` : ''}
  ${c.pitfalls?.length ? `<details class="more crisis-more"><summary><span class="more-label">Watch out</span><span class="more-meta">${c.pitfalls.length}</span></summary><div class="more-body"><ul class="list">${c.pitfalls.map(x => `<li>${md(x)}</li>`).join('')}</ul></div></details>` : ''}
  ${c.after?.length ? `<details class="more crisis-more"><summary><span class="more-label">After the crisis</span><span class="more-meta">${c.after.length}</span></summary><div class="more-body"><ul class="list">${c.after.map(x => `<li>${md(x)}</li>`).join('')}</ul></div></details>` : ''}
  ${c.related?.length ? `<nav class="related" aria-label="Related crisis cards"><h2 class="kicker">See also</h2><ul class="pill-links">${c.related.filter(r => crisisById[r]).map(r => `<li><a class="pill-link crisis" href="#/crisis/${esc(r)}">${esc(crisisById[r].title)}</a></li>`).join('')}</ul></nav>` : ''}</div>`;
}

function progressScreen() {
  const tops = allTopics(), read = tops.filter(({ m, t }) => isRead(topicKey(m.id, t.id))).length;
  const checks = [];
  for (const m of MODULES) for (const t of m.topics) {
    const walk = bs => (bs || []).forEach(b => { if (b.t === 'check') checks.push({ m, t, b }); if (b.blocks) walk(b.blocks); });
    walk(t.blocks);
  }
  // count only questions still in the guide: a changed question has a new key, and its old mark stays stored
  const marks = progress().quiz;
  const q = MODULES.flatMap(m => m.topics.flatMap(t => Object.entries(collectQuizzes(t.blocks))))
    .flatMap(([id, items]) => items.map((x, i) => marks[quizKey(id, x, i)])).filter(Boolean), qok = q.filter(x => x.ok).length;
  const sc = Object.keys(progress().scen).length;
  return `${title('Progress', 'Kept on this phone only. Nobody else sees it.')}
  <div class="app-card"><dl class="result" style="margin:0"><dt>Topics read</dt><dd><b>${read}</b> of ${tops.length}</dd><dt>Questions</dt><dd><b>${qok}</b> right of ${q.length} answered</dd><dt>Scenarios</dt><dd><b>${sc}</b> tried</dd></dl></div>
  ${section('By module', MODULES.map(m => { const p = moduleProgress(m); return row({ href: `#/learn/${m.id}`, title: m.title, meta: rowmeta(p.r, p.n) }); }).join(''))}
  ${section('Checklists', checks.map(({ m, t, b }) => row({ href: `#/learn/${m.id}/${t.id}`, title: plain(b.title), meta: `<span>${getChecks(b.id).length} of ${b.items.length} ticked</span>` })).join(''))}
  <section class="app-section"><ul class="app-list"><li><button type="button" class="app-row app-row--danger" id="reset"><span class="app-row-body"><span class="app-row-title">Clear my progress</span></span></button></li></ul><p class="app-section-footer">Removes topics read, ticks, answers and flashcard boxes from this phone.</p></section>`;
}

function searchScreen(q) {
  const qt = (q || '').trim();
  const res = search(qt);
  const body = !qt ? '' : qt.length < 2
    ? '<p class="app-muted app-small">Type at least 2 letters to search.</p>'
    : res.length ? `<p class="app-muted app-small">${res.length} result${res.length === 1 ? '' : 's'}</p>${section('', res.map(r => row({ href: r.route, title: r.title, sub: r.sub, meta: `<span class="kind">${esc(r.kind)}</span>${r.snippet ? `<span class="snip">${r.snippet}</span>` : ''}` })).join(''))}`
      : '<p>No results. Try another word.</p>';
  return `${title('Search')}<form id="sform" role="search"><label class="app-field" for="sq"><span class="app-sr">Search the guide</span><input class="app-input" id="sq" type="search" value="${esc(q)}" placeholder="Search topics, drugs, crises, calculators" autocomplete="off" enterkeyhint="search"></label></form>
  <div id="sres" aria-live="polite">${body}</div>`;
}

function about() {
  return `${title('About this guide')}
  <p class="app-text">The Anaesthesia Clinical Handbook is the NTFGH anaesthesia department's practical guide for new medical officers. Based on the original 4th edition MO handbook (2026) by Dr Rachel Chia. The guide includes patient-specific drug doses, crisis cards, calculators, case scenarios and flashcards.</p>
  <p class="app-text">It is a learning aid. It supports, and never replaces, the consultant you work with. In your first month you never start, end or extubate on your own: if you are unsure, ask, and if something is going wrong, call.</p>
  <p class="app-text">Doses are for adults unless a page says otherwise. Check every drug, dose, dilution and route before you give it.</p>
  <h2 class="app-h2">Using it on your phone</h2><p class="app-text">It works without signal once opened. To keep it on your home screen: on Android, open the browser menu and choose <em>Install app</em>; on iPhone, tap Share, then <em>Add to Home Screen</em>.</p>
    <h2 class="app-h2">What it keeps</h2><p class="app-text">Your progress (topics read, ticks, flashcards) stays on this phone. The patient weight you enter is kept only in this browser tab, for 6 hours. Nothing is sent anywhere.</p>
  <h2 class="app-h2">Something wrong?</h2><p class="app-text">Tell the consultant who looks after MO teaching, or write to <a href="mailto:contact@anantf.com">contact@anantf.com</a>.</p>
  ${section('Related', row({ href: '../../babymo/', title: 'Baby MO test' }) + row({ href: '../../spinal/', title: 'Spinal anaesthesia' }) + row({ href: '../../airway.html', title: 'Airway' }) + row({ href: '../../regional.html', title: 'Regional anaesthesia' }))}
  ${section('', row({ href: '#/settings', title: 'Version and updates', sub: 'In Settings' }))}`;
}

const notFound = () => `${title('Not found')}<p class="app-text">That page is not in the guide.</p><div class="app-btn-stack"><a class="app-btn app-btn--primary app-btn--block" href="#/learn">Go to Learn</a></div>`;

// ---------------------------------------------------------------- embeds (drug cards, tables, tools, links) inside a screen
function mountEmbeds(root) {
  root.querySelectorAll('.drug-embed').forEach(el => { el.innerHTML = drugCard(drugById[el.dataset.drug], { full: false, link: true, level: Number(el.dataset.heading.slice(1)) }); });
  root.querySelectorAll('.tool-embed').forEach(el => {
    if (el.closest('.topic')) {
      const t = TOOLS[el.dataset.tool]; if (!t) return;
      const heading = el.dataset.heading;
      el.innerHTML = `<div class="tool-head"><p class="kind">Calculator</p><${heading}>${esc(t.title)}</${heading}><p class="app-muted app-small">${esc(t.summary)} <a href="#/tools/${esc(el.dataset.tool)}">Open on its own →</a></p></div><div class="tool-body"></div>`;
      mountTool(el.querySelector('.tool-body'), el.dataset.tool);
    } else mountTool(el, el.dataset.tool);
  });
  root.querySelectorAll('.crisis-link').forEach(el => { const c = crisisById[el.dataset.crisis]; el.innerHTML = c ? `<a class="linkcard crisis" href="#/crisis/${esc(c.id)}"><span class="kind">Crisis card</span><strong>${esc(c.title)}</strong><span class="app-muted">${esc(c.summary || '')}</span></a>` : ''; });
  root.querySelectorAll('.scen-link').forEach(el => { const s = PR.scenarioById[el.dataset.scenario]; el.innerHTML = s ? `<a class="linkcard" href="#/practice/scenario/${esc(s.id)}"><span class="kind">Practise this</span><strong>${esc(s.title)}</strong><span class="app-muted">${esc(s.summary || s.setting)}</span></a>` : ''; });
}

// ---------------------------------------------------------------- routes (app-ui's router)
// Each route draws one screen (a section.ui-screen inside #app). The router keeps Back, Forward, each screen's scroll,
// the tab bar's places, a shared link's parent trail and the edge swipe; the screens under the top one stay drawn, so
// Back shows them at once where they were.
//   title: the screen's name (bar, document title); short: its name on a back button; html: its markup;
//   after: wires it (root = the screen); session: a practice session (no tab bar; drawn anew whenever it shows again).
function learnTopic(p) {
  const [module, topic] = learnKey(topicKey(p.m, p.t)).split('/');
  const m = modById[module], t = m?.topics.find(x => x.id === topic);
  return t && { m, t };
}
const LEARN_UP = () => '/learn';
const SCREENS = {
  '/learn': { tab: 'learn', title: () => 'Anaesthesia Handbook', short: () => 'Learn', html: (p, q) => learnScreen(q), after: root => wireLearn(root) },
  '/learn/:m': { tab: 'learn', parent: LEARN_UP, ...each(p => modById[learnKey(p.m)], m => ({ title: m.title, html: q => learnScreen(q, m), after: root => wireLearn(root, m) })) },
  '/learn/:m/:t': {
    tab: 'learn', parent: p => `/learn/${learnTopic(p)?.m.id ?? p.m}`,
    ...each(learnTopic, ({ m, t }) => ({
      title: t.title, html: () => topicScreen(m, t),
      after: root => {
        wire(root, { quizzes: collectQuizzes(t.blocks), mount: mountEmbeds });
        wirePatient(root, patientChanged);
        root.querySelector('#markread').addEventListener('click', () => { markRead(topicKey(m.id, t.id), !isRead(topicKey(m.id, t.id))); redraw('#markread'); });
      },
    })),
  },
  '/drugs': {
    tab: 'drugs', title: () => 'Drug doses', short: () => 'Drugs',
    html: (p, q) => drugsScreen(q.get('q') || ''),
    after: root => {
      wirePatient(root, patientChanged);
      const inp = root.querySelector('#drug-q');
      inp.addEventListener('input', () => {
        router.setUrl(inp.value ? `/drugs?q=${encodeURIComponent(inp.value)}` : '/drugs');
        const tmp = document.createElement('div'); tmp.innerHTML = drugsScreen(inp.value);
        root.querySelector('#drug-list').replaceWith(tmp.querySelector('#drug-list'));
        const n = root.querySelectorAll('#drug-list .dtable > li').length;
        root.querySelector('#drug-count').textContent = n ? `${n} drug${n === 1 ? '' : 's'}` : 'No drug matches';
      });
    },
  },
  '/drugs/:id': { tab: 'drugs', parent: () => '/drugs', ...each(p => drugById[p.id], d => ({ title: d.name, html: () => drugScreen(d), after: root => wirePatient(root, patientChanged) })) },
  '/tools': { tab: 'tools', title: () => 'Calculators', short: () => 'Tools', html: () => toolsScreen() },
  '/tools/:id': { tab: 'tools', parent: () => '/tools', ...each(p => hasTool(toolId(p.id)) && toolId(p.id), id => ({ title: TOOLS[id].title, html: () => toolScreen(id), after: mountEmbeds })) },
  '/crisis': { tab: 'crisis', title: () => 'Crisis cards', short: () => 'Crisis', html: () => crisisList() },
  '/crisis/:id': { tab: 'crisis', parent: () => '/crisis', ...each(p => crisisById[p.id], c => ({ title: c.title, html: () => crisisScreen(c) })) },
  '/practice': { tab: 'practice', title: () => 'Practice', html: () => PR.practiceHub() },
  '/practice/scenario/:id': { parent: () => '/practice', session: true, ...each(p => PR.scenarioById[p.id], s => ({ title: s.title, html: () => PR.scenarioScreen(s.id), after: root => PR.wireScenario(root, s.id, (k, sel) => redraw(sel || 'h1')) })) },
  '/practice/cards/:id': { parent: () => '/practice', session: true, ...each(p => PR.deckById[p.id], d => ({ title: d.title, html: () => PR.cardsScreen(d.id), after: root => PR.wireCards(root, (k, sel) => redraw(sel || 'h1')) })) },
  '/practice/quiz/:id': { tab: 'practice', parent: () => '/practice', ...each(p => modById[p.id], m => ({ title: `${m.title}: check yourself`, html: () => PR.quizScreen(m.id), after: root => PR.wireQuizScreen(root, m.id) })) },
  '/practice/drawers': { parent: () => '/practice', session: true, title: () => 'Find it in the trolley', html: () => PR.drawersScreen(), after: root => PR.wireDrawers(root, (k, sel) => redraw(sel || 'h1')) },
  '/progress': {
    tab: 'learn', parent: LEARN_UP, title: () => 'Progress', html: () => progressScreen(),
    after: root => root.querySelector('#reset').addEventListener('click', () => {
      clearProgress();
    }),
  },
  '/search': {
    parent: LEARN_UP, title: () => 'Search', html: (p, q) => searchScreen(q.get('q') || ''),
    after: root => {
      const inp = root.querySelector('#sq');
      let t; inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { const q = inp.value.trim(); router.setUrl(q ? `/search?q=${encodeURIComponent(q)}` : '/search'); const tmp = document.createElement('div'); tmp.innerHTML = searchScreen(inp.value); root.querySelector('#sres').innerHTML = tmp.querySelector('#sres').innerHTML; }, 150); });
      root.querySelector('#sform').addEventListener('submit', e => e.preventDefault());
    },
  },
  '/about': { tab: 'learn', parent: LEARN_UP, title: () => 'About', html: () => about() },
  '/settings': { tab: 'learn', parent: LEARN_UP, title: () => 'Settings', html: () => title('Settings'), after: (root, p, signal) => mountSettings(root, signal).catch(e => {
    console.error(e);
    if (root.isConnected) root.insertAdjacentHTML('beforeend', '<p class="app-text">Settings could not load. Try again with signal.</p>');
  }) },
  // anything else: Not found (an address with no screen; '#/' and no address at all go to Learn)
  '/:x': { parent: LEARN_UP, ...notFoundScreen() },
  '/:x/*rest': { parent: LEARN_UP, ...notFoundScreen() },
};
/** A route whose id must name something (a module, a drug): `find` gives it, `make` the screen; an unknown id is Not found. */
function each(find, make) {
  const of = p => { const x = find(p); return x ? make(x) : null; };
  return { title: p => of(p)?.title ?? 'Not found', html: (p, q) => of(p)?.html(q) ?? notFound(), after: (root, p) => of(p)?.after?.(root, p) };
}
function notFoundScreen() { return { title: () => 'Not found', html: () => notFound() }; }

// the screen's own render: its markup, then its wiring, stamped with the data it was drawn from. A screen drawn to go
// back to a kept place (a reload, Back or Forward to a screen no longer drawn) returns a promise that ends once it has
// been laid out and the kit's fonts it asked for have loaded, so the router sets the scroll on text of its final size
// (set at once, a font arriving after moved the place a few lines).
function render(screen, m, { how, signal }) {
  const r = m.route;
  if (r.session) leaveSessions(r.path);
  // a screen that fails to draw (a content slip) shows Not found, never a blank screen under its title
  try { screen.innerHTML = r.html(m.params, m.query); r.after?.(screen, m.params, signal); }
  catch (e) { console.error(e); screen.innerHTML = notFound(); }
  screen.dataset.v = String(dataVersion());
  screen.querySelector('h1')?.setAttribute('tabindex', '-1');
  if (how === 'start' || how === 'back' || how === 'forward') return laidOut();
}
const laidOut = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
  .then(() => Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 1500))]));
// a practice session keeps its place only while it shows: leaving it ends it, as before
function leaveSessions(keep = '') {
  if (keep !== '/practice/scenario/:id') PR.leaveScenario();
  if (keep !== '/practice/cards/:id') PR.leaveCards();
  if (keep !== '/practice/drawers') PR.leaveDrawers();
}

const routes = Object.entries(SCREENS).map(([path, r]) => ({ path, ...r }));
const tabbar = $('#tabbar');
renderNav();
tabBarRoom(tabbar);
// '#/' and no address at all are Learn (the tab bar's address for it)
if (!location.hash || location.hash === '#/') history.replaceState(history.state, '', '#/learn');
const router = createRouter({ host: app, routes, render, fallback: '/learn', tabs: tabbar, onShow });   // started at the end

/** After every change of screen: bar, tab bar, title, focus. Refresh stale screens when returning to them. */
function onShow(screen, m, how) {
  const r = m.route;
  if ((how === 'back' || how === 'forward') && (r.session || screen.dataset.v !== String(dataVersion()))) { refreshScreen(screen); }
  if (!r.parent) leaveSessions();
  // Canonicalise old bookmarks and restored history entries without adding a Back step.
  if (r.tab === 'learn' && m.params.m) {
    const { m: module, t } = m.params;
    const key = t ? topicKey(module, t) : module;
    if (learnKey(key) !== key) router.setUrl(m.url.replace('/learn/' + key, '/learn/' + learnKey(key)));
  }
  const title = r.title(m.params);
  const up = router.backTarget();
  // a tab's first screen has no back button; any other names the screen Back goes to
  setBar(title, r.parent && up ? { url: up, label: shortOf(up) } : null);
  tabbar.hidden = !!r.session;
  document.body.classList.toggle('app-has-tabbar', !r.session);
  document.title = `${r.path === '/' || r.path === '/learn' ? '' : `${title} · `}Anaesthesia Clinical Handbook · NTF Anaesthesia`;
  if (r.path === '/search' && how === 'push') screen.querySelector('#sq')?.focus();
  watchScreen(screen);
  applyUpdate();
}
/** The name a back button gives the screen at `url`. */
function shortOf(url) {
  const m = matchRoute(routes, url);
  if (!m) return 'Back';
  return (m.route.short ?? m.route.title)(m.params);
}

// A change of weight (including expiry) or progress elsewhere can change the
// length of earlier topics. Restore disclosures before aligning the same article.
function refreshScreen(screen) {
  const page = screen.querySelector('.onepage');
  if (!page) return router.refresh();
  const open = [...page.querySelectorAll('details')].map(d => d.open);
  const anchor = [...page.querySelectorAll('.onepage-topic')].find(el => el.getBoundingClientRect().bottom > 64);
  const top = anchor?.getBoundingClientRect().top;
  router.refresh();
  screen.querySelectorAll('.onepage details').forEach((d, i) => { d.open = open[i]; });
  const restored = anchor && screen.querySelector(`[data-op-id="${anchor.dataset.opId}"]`);
  if (restored) window.scrollBy(0, restored.getBoundingClientRect().top - top);
}

/** Draws the screen showing again in place (an answer, a weight, a tick) and moves focus to what changed. */
function redraw(focusSel) {
  const screen = router.current()?.screen; if (!screen) return;
  refreshScreen(screen);
  watchScreen(screen);
  const f = focusSel && screen.querySelector(focusSel);
  if (f) { if (!f.hasAttribute('tabindex') && f.tabIndex < 0) f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest' }); }
}

/** The patient's weight was set or cleared: redraw the doses, keep focus on the panel and say what happened. */
function patientChanged(msg) {
  redraw('.patient-edit');
  announce(msg);
}
function announce(msg) {
  const el = $('#announce'); if (!el || !msg) return;
  el.textContent = ''; setTimeout(() => { el.textContent = msg; }, 50);
}

const topScreen = () => router.current()?.screen ?? app;
// a weight older than 6 hours is dropped when the app comes back to the front
document.addEventListener('visibilitychange', () => { if (!document.hidden && patientExpired()) redraw(); });
$('#contents').addEventListener('click', () => {
  topScreen().querySelector('.learn-view input:checked')?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
$('.app-skip')?.addEventListener('click', e => { e.preventDefault(); (topScreen().querySelector('h1') || app).focus(); });
// iOS only shows :active styles once a touch listener exists
document.addEventListener('touchstart', () => {}, { passive: true });
// Include clinical explanations in print, then restore only what we opened.
const printOpened = [];
window.addEventListener('beforeprint', () => {
  topScreen().querySelectorAll('details.more:not(.quiz-more):not([open])').forEach(d => {
    d.open = true; printOpened.push(d);
  });
});
window.addEventListener('afterprint', () => {
  printOpened.splice(0).forEach(d => { d.open = false; });
});

// ---------------------------------------------------------------- installable app (service worker)
// As in the Baby MO test: a new version takes over by itself, but the page reloads only when it is safe (never on the first
// install, never with something half typed or mid-scenario), and the page asks for updates when it comes back to the front.
let updateReady = false, reloading = false;
function safeToReload() {
  // anything typed, ticked or chosen on this screen (search boxes keep their text in the address, so they don't count)
  const changed = el => el.type === 'checkbox' || el.type === 'radio' ? el.checked !== el.defaultChecked
    : el.tagName === 'SELECT' ? [...el.options].some(o => o.selected !== o.defaultSelected) : el.value !== el.defaultValue;
  // (the screen showing only: the screens under it are left as they were by the person moving on)
  if ([...topScreen().querySelectorAll('input:not([type=search]), textarea, select')].some(changed)) return false;
  if (/^#\/practice\/(scenario|cards|drawers)/.test(location.hash)) return false;
  if (/^#\/crisis\//.test(location.hash)) return false;
  return true;
}
function applyUpdate() {
  if (!updateReady || reloading || !safeToReload()) return;
  reloading = true; location.reload();
}
async function setupPwa() {
  if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) return;
  let hadController = !!navigator.serviceWorker.controller;
  let reg; try { reg = await navigator.serviceWorker.register('sw.js'); } catch { return; }
  if (!reg) return;
  const check = () => reg.update().catch(() => {});
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { check(); applyUpdate(); } });
  window.addEventListener('online', check);
  setInterval(check, 10 * 60 * 1000);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) { hadController = true; return; }
    updateReady = true; applyUpdate();
  });
}

// ---------------------------------------------------------------- Settings (app core's settings screen)
// The guide keeps no options of its own; its Settings are app core's About group (the Version, Check for updates, the
// About sheet; no Install row: AGENTS.md), "Get latest" and clearing progress. The screen's code loads on first use.
const NO_OPTIONS = { get: () => undefined, set: async () => {}, watch: () => () => {}, activeProfile: () => null, profile: async () => {},
  isCustom: () => false, profiles: () => [], exportFile: () => '{}', importFile: async () => ({ changed: [], dropped: [] }), addable: () => null };
async function mountSettings(root, signal) {
  const { settingsScreen } = await import('@core/ui/settings-screen');
  if (signal?.aborted || !root.isConnected) return;
  const host = document.createElement('div');
  host.className = 'mo-settings';
  root.append(host);
  const stop = settingsScreen(host, {
    settings: NO_OPTIONS, file: false,
    sections: [{ title: 'Your progress', mount: part => {
      part.innerHTML = '<ul class="ui-list"><li><button type="button" class="ui-row ui-danger mo-clear">Clear my progress</button></li></ul><p class="ui-small small">Removes topics read, ticks, answers and flashcard boxes from this phone.</p>';
      part.querySelector('.mo-clear').addEventListener('click', clearProgress);
    } }],
    about: { name: 'Anaesthesia Clinical Handbook', update: updateApi, install: false, rows: [{ label: 'Not updating?', sub: 'Clears the offline copy, not your progress', value: 'Get latest', run: getLatest }] },
  });
  signal?.addEventListener('abort', stop, { once: true });   // the screen was dropped or drawn again
}

function clearProgress() {
  confirmSheet({ heading: 'Clear your progress?', text: 'This removes topics read, ticks, answers and flashcard boxes from this phone. It cannot be undone.', action: 'Clear progress' })
    .then(yes => { if (!yes) return; resetAll(); router.invalidate(); redraw(); toast('Progress cleared'); });
}

// app core's update api over this app's own worker (sw.js: one mo-<date>-<hash> cache per version)
const updateApi = {
  async versionLabel() {
    const k = (await caches.keys()).find(n => n.startsWith('mo-'));
    const m = k?.slice(3).match(/^(\d{4}-\d{2}-\d{2})-([0-9a-f]+)$/);
    return m ? `${m[1]} (${m[2]})` : k ? k.slice(3) : '';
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
  retryUpdate: () => applyUpdate(),
};

// "Get the latest version": clears only this app's offline copy (its worker and mo- caches), never progress, and only
// after checking there is a signal
async function getLatest() {
  try {
    const reg = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : null;
    const url = new URL(reg?.active?.scriptURL || new URL('sw.js', location.href));
    url.searchParams.set('fresh', Date.now());
    const res = await fetch(url, { cache: 'no-store' }); if (!res.ok) throw new Error(res.status);
    if (reg) await reg.unregister();
    for (const k of await caches.keys()) if (k.startsWith('mo-')) await caches.delete(k);
    location.reload();
  } catch {
    toast('No signal: nothing was changed. Try again with signal.');
  }
}

// installable, never prompted, no install button (AGENTS.md): the browser's own prompt is cancelled
window.addEventListener('beforeinstallprompt', ev => ev.preventDefault());

router.start();   // last: the first screen's render and onShow use everything above
setupEditMode();
setupPwa();
document.body.dataset.ready = 'true';
