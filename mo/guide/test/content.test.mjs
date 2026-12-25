// Checks every content and data file against CONTENT.md: ids, links, drug/tool/crisis/scenario/figure names, block
// fields, scenario graphs, and the writing rules (British spelling, no phone numbers, no emoji, no HTML). The writing,
// table and link rules are in ../js/content-rules.js, which the guides wiki can use too.
// Run from anywhere: node mo/guide/test/content.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../../..');
const { MODULES, GROUPS } = await import('../js/content/index.js');
const { DRUGS, DRUG_GROUPS } = await import('../js/data/drugs.js');
const { CRISES } = await import('../js/data/crises.js');
const { SCENARIOS } = await import('../js/data/scenarios.js');
const { DECKS, CARDS } = await import('../js/data/cards.js');
const { TOOLS } = await import('../js/tools.js');
const { FIGURES } = await import('../js/figures.js');
const { LABELS } = await import('../js/drugs-ui.js');
const { convertAmount } = await import('../js/calc.js');
const { checkProseText, checkTopicBlocks, eachText, isLinkFormat, proseLinks } = await import('../js/content-rules.js');

const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const ids = new Map();
const uniq = (kind, id, where) => { const k = `${kind}:${id}`; if (ids.has(k)) err(where, `${kind} id "${id}" also used at ${ids.get(k)}`); else ids.set(k, where); };
const isStr = x => typeof x === 'string' && x.trim().length > 0;

const drugIds = new Set(DRUGS.map(d => d.id)), crisisIds = new Set(CRISES.map(c => c.id)), scenIds = new Set(SCENARIOS.map(s => s.id));
const deckIds = new Set(DECKS.map(d => d.id));
const topicIds = new Set(MODULES.flatMap(m => m.topics.map(t => `${m.id}/${t.id}`))), modIds = new Set(MODULES.map(m => m.id));

// Keep these never-events and immediate escalation instructions in visible red callouts.
for (const [moduleId, topicId, ...requiredText] of [
  ['start', 'first-week', 'Never extubate or end the case alone.', 'Maintain anaesthesia, oxygenation and monitoring'],
  ['start', 'good-practice', 'Before you leave OT', 'ensure another anaesthetist accepts full handover'],
  ['induction', 'rsi', 'Never start RSI without your consultant in OT.'],
  ['emergencies', 'on-call', 'Call **immediately** for any sick or deteriorating EOT or PACU patient or unresolved PACU problem.'],
  ['emergencies', 'eot', 'Inform your consultant and the OTC immediately',
    'unwell or deteriorating', 'predicted difficult airway', 'may need HD or ICU',
    '5.5 mmol/L', '3.0 mmol/L', '10 g/dL', '100 × 10⁹/L', '1.5',
    'recent antiplatelet or anticoagulant use', 'without a valid group and screen',
    'Consent is outstanding', 'patient declines surgery'],
]) {
  const topic = MODULES.find(m => m.id === moduleId)?.topics.find(t => t.id === topicId);
  const hasStop = topic?.blocks.some(block => block.t === 'callout' && block.kind === 'stop'
    && requiredText.every(text => [block.title, block.text, ...(block.items ?? [])].some(field => field?.includes(text))));
  if (!hasStop) err(`${moduleId}/${topicId}`, `missing a visible stop callout for "${requiredText[0]}"`);
}

// ---------------------------------------------------------------- text and links
function checkText(s, where) {
  if (typeof s !== 'string') return;
  for (const message of checkProseText(s)) err(where, message);
  checkLinks(s, where);
}
const checkLinks = (s, where) => { for (const href of proseLinks(s)) checkTarget(href, where); };

const ANANTF_PAGES = /^(spinal|airway\.html|airway-3d-models\.html|regional\.html|brachial-plexus|head-neck|lower-limb|truncal|upper-limb|popliteal|plexus|blocks|exams|pocus|bis|eeg|ot)(\/|$)/;
/** Does a link in an allowed format lead somewhere? */
function checkTarget(h, where) {
  if (!isLinkFormat(h) || /^https:\/\//.test(h)) return;
  let m;
  if ((m = h.match(/^#\/learn\/([\w-]+)\/([\w-]+)$/))) { if (!topicIds.has(`${m[1]}/${m[2]}`)) err(where, `link to missing topic ${h}`); return; }
  if ((m = h.match(/^#\/learn\/([\w-]+)$/))) { if (!modIds.has(m[1])) err(where, `link to missing module ${h}`); return; }
  if ((m = h.match(/^#\/drugs\/([\w-]+)$/))) { if (!drugIds.has(m[1])) err(where, `link to missing drug ${h}`); return; }
  if ((m = h.match(/^#\/tools\/([\w-]+)$/))) { if (!TOOLS[m[1]]) err(where, `link to missing tool ${h}`); return; }
  if ((m = h.match(/^#\/crisis\/([\w-]+)$/))) { if (!crisisIds.has(m[1])) err(where, `link to missing crisis card ${h}`); return; }
  if ((m = h.match(/^#\/practice\/scenario\/([\w-]+)$/))) { if (!scenIds.has(m[1])) err(where, `link to missing scenario ${h}`); return; }
  if ((m = h.match(/^#\/practice\/cards\/([\w-]+)$/))) { if (!deckIds.has(m[1])) err(where, `link to missing deck ${h}`); return; }
  if (/^\.\.\//.test(h)) {
    const file = h.replace(/[#?].*$/, '');
    const abs = path.resolve(repo, 'mo/guide', file);
    const f = file.endsWith('/') ? path.join(abs, 'index.html') : abs;
    // pages of anantf.com itself are not in this repo: mo.anantf.com forwards them there (worker/sites.js)
    if (!fs.existsSync(f) && !ANANTF_PAGES.test(path.relative(path.join(repo, 'mo/guide'), abs).replace(/^(\.\.\/)+/, ''))) err(where, `link to missing site page ${h}`);
  }
}

const walkStrings = (x, where) => eachText(x, (text, at) => checkText(text, where + at));

// ---------------------------------------------------------------- blocks: names that must exist elsewhere in the guide
function checkNames(blocks, where) {
  if (!Array.isArray(blocks)) return;
  blocks.forEach((b, i) => {
    const w = `${where}#${i}(${b?.t})`;
    if (b?.t === 'details') { checkLinks(String(b.title ?? ''), w); checkNames(b.blocks, w); return; }
    eachText(b, (text, at) => checkLinks(text, w + at));
    switch (b?.t) {
      case 'check': case 'quiz': uniq(b.t, b.id, w); break;
      case 'drug': if (!drugIds.has(b.id)) err(w, `unknown drug ${b.id}`); break;
      case 'drugs': (b.ids || []).forEach(d => { if (!drugIds.has(d)) err(w, `unknown drug ${d}`); }); break;
      case 'tool': if (!TOOLS[b.id]) err(w, `unknown tool ${b.id}`); break;
      case 'crisis': if (!crisisIds.has(b.id)) err(w, `unknown crisis ${b.id}`); break;
      case 'scenario': if (!scenIds.has(b.id)) err(w, `unknown scenario ${b.id}`); break;
      case 'figure': if (!FIGURES[b.id]) err(w, `unknown figure ${b.id}`); break;
      case 'links': (b.items || []).forEach(l => { if (isStr(l?.href)) checkTarget(l.href, w); }); break;
    }
  });
}

// Keep procedure warnings reachable through both the acronym and the clinical term.
const { search } = await import('../js/search.js');
for (const term of ['bcis', 'bone cement']) {
  if (!search(term).some(hit => hit.route === '#/learn/maintenance/intraop-problems')) err('search', term);
}

// ---------------------------------------------------------------- modules
for (const m of MODULES) {
  const w = `module ${m.id}`;
  uniq('module', m.id, w);
  if (!/^[a-z0-9-]+$/.test(m.id)) err(w, 'id must be kebab-case');
  if (!GROUPS[m.group]) err(w, `group "${m.group}" is not in GROUPS`);
  if (!isStr(m.title) || !isStr(m.summary)) err(w, 'needs title and summary');
  if (!m.topics?.length) err(w, 'no topics');
  const seen = new Set();
  for (const t of m.topics || []) {
    const wt = `${m.id}/${t.id}`;
    if (seen.has(t.id)) err(wt, 'duplicate topic id'); seen.add(t.id);
    if (!/^[a-z0-9-]+$/.test(t.id || '')) err(wt, 'topic id must be kebab-case');
    if (!['core', 'beyond'].includes(t.level)) err(wt, `level "${t.level}"`);
    if (!isStr(t.title) || !isStr(t.summary)) err(wt, 'needs title and summary');
    if (t.blocks?.[0]?.t !== 'key') err(wt, 'first block must be key points');
    for (const message of checkTopicBlocks(t.blocks)) errors.push(wt + message);
    checkNames(t.blocks, wt);
    walkStrings({ title: t.title, summary: t.summary }, wt);
  }
  walkStrings({ title: m.title, summary: m.summary }, w);
}

// ---------------------------------------------------------------- drugs
const DOSE_UNITS = ['mg/kg', 'mcg/kg', 'mL/kg', 'U/kg', 'mmol/kg', 'g/kg', 'J/kg', 'mcg/kg/min', 'mcg/kg/h', 'mg/kg/h', 'mcg/min', 'mg/h', 'U/h', 'U/min', 'units/h', 'units/min', 'mL/kg/h'];
for (const d of DRUGS) {
  const w = `drug ${d.id}`;
  uniq('drug', d.id, w);
  if (!/^[a-z0-9-]+$/.test(d.id)) err(w, 'id must be kebab-case');
  if (!isStr(d.name)) err(w, 'no name');
  if (!DRUG_GROUPS[d.group]) err(w, `group "${d.group}"`);
  if (d.label && !LABELS[d.label]) err(w, `label "${d.label}"`);
  if (!['handbook', 'beyond'].includes(d.source)) err(w, `source "${d.source}"`);
  for (const k of ['conc', 'infusionConc']) if (d[k] && (!(d[k].value > 0) || !/^(mg|mcg|g|U|unit|mmol)\/mL$/.test(d[k].unit))) err(w, `${k} ${JSON.stringify(d[k])}`);
  if (!d.doses?.length) err(w, 'no doses');
  (d.doses || []).forEach((x, i) => {
    const wd = `${w} dose ${i}`;
    if (!isStr(x.label)) err(wd, 'no label');
    if (x.text) return;
    if (!Array.isArray(x.per) || !x.per.length || x.per.some(n => typeof n !== 'number' || !(n >= 0))) err(wd, `per ${JSON.stringify(x.per)}`);
    if (x.per?.length === 2 && x.per[0] > x.per[1]) err(wd, 'per min > max');
    if (!DOSE_UNITS.includes(x.unit)) err(wd, `unit "${x.unit}"`);
    if (x.weight && !['TBW', 'IBW', 'LBW', 'LBW30', 'ABW'].includes(x.weight)) err(wd, `weight "${x.weight}"`);
    if (x.infusion && !d.conc && !d.infusionConc) err(wd, 'infusion dose needs the drug infusionConc or conc');
    if (x.max && (!(x.max.value > 0) || !isStr(x.max.unit))) err(wd, 'max needs value and unit');
    else if (x.max && !x.infusion && convertAmount(1, x.max.unit, String(x.unit).split('/')[0]) == null) err(wd, `max unit ${x.max.unit} can't be compared with ${x.unit}`);
  });
  walkStrings(d, w);
}

// ---------------------------------------------------------------- crises
for (const c of CRISES) {
  const w = `crisis ${c.id}`;
  uniq('crisis', c.id, w);
  if (!isStr(c.title) || !isStr(c.summary)) err(w, 'needs title and summary');
  if (!c.steps?.length) err(w, 'no steps');
  (c.steps || []).forEach((s, i) => { if (!isStr(s.title) || !s.items?.length) err(`${w} step ${i}`, 'needs title and items'); });
  (c.doses || []).forEach((x, i) => { if (!isStr(x.label) || !isStr(x.text)) err(`${w} dose ${i}`, 'needs label and text'); if (x.drug && !drugIds.has(x.drug)) err(`${w} dose ${i}`, `unknown drug ${x.drug}`); });
  (c.related || []).forEach(r => { if (!crisisIds.has(r)) err(w, `related "${r}" is not a crisis id`); });
  walkStrings(c, w);
}

// ---------------------------------------------------------------- scenarios
for (const s of SCENARIOS) {
  const w = `scenario ${s.id}`;
  uniq('scenario', s.id, w);
  if (!isStr(s.title) || !isStr(s.setting)) err(w, 'needs title and setting');
  if (!['core', 'beyond'].includes(s.level)) err(w, `level "${s.level}"`);
  const nodes = s.nodes || {};
  if (!nodes[s.start]) err(w, `start node "${s.start}" missing`);
  let ends = 0;
  for (const [k, n] of Object.entries(nodes)) {
    const wn = `${w} node ${k}`;
    if (!isStr(n.text)) err(wn, 'no text');
    if (n.end) { ends++; if (!['good', 'ok', 'bad'].includes(n.outcome)) err(wn, `outcome "${n.outcome}"`); continue; }
    if (!n.choices || n.choices.length < 2) err(wn, 'needs 2+ choices');
    if (!(n.choices || []).some(c => c.good === true)) err(wn, 'needs at least one good choice');
    (n.choices || []).forEach((c, i) => {
      if (!isStr(c.text) || !isStr(c.feedback)) err(`${wn} choice ${i}`, 'needs text and feedback');
      if (!nodes[c.next]) err(`${wn} choice ${i}`, `next "${c.next}" missing`);
      if (![true, false, 'ok'].includes(c.good)) err(`${wn} choice ${i}`, 'good must be true, false or "ok"');
    });
  }
  if (!ends) err(w, 'no end node');
  // every node reachable, and an end reachable from every node
  const reach = new Set([s.start]), q = [s.start];
  while (q.length) { const n = nodes[q.shift()]; for (const c of n?.choices || []) if (!reach.has(c.next)) { reach.add(c.next); q.push(c.next); } }
  for (const k of Object.keys(nodes)) if (!reach.has(k)) err(w, `node "${k}" can't be reached`);
  for (const k of Object.keys(nodes)) {
    const seen = new Set([k]), qq = [k]; let ok = false;
    while (qq.length && !ok) { const n = nodes[qq.shift()]; if (n?.end) ok = true; for (const c of n?.choices || []) if (!seen.has(c.next)) { seen.add(c.next); qq.push(c.next); } }
    if (!ok) err(w, `no way to finish from node "${k}"`);
  }
  walkStrings(s, w);
}

// ---------------------------------------------------------------- cards
for (const d of DECKS) { uniq('deck', d.id, `deck ${d.id}`); if (!isStr(d.title)) err(`deck ${d.id}`, 'no title'); walkStrings(d, `deck ${d.id}`); }
for (const c of CARDS) {
  const w = `card ${c.id}`;
  uniq('card', c.id, w);
  if (!deckIds.has(c.deck)) err(w, `deck "${c.deck}"`);
  if (!isStr(c.front) || !isStr(c.back)) err(w, 'needs front and back');
  walkStrings(c, w);
}
for (const d of DECKS) if (!CARDS.some(c => c.deck === d.id)) err(`deck ${d.id}`, 'has no cards');

// ---------------------------------------------------------------- figures
const guideDir = path.resolve(here, '..');
for (const [id, f] of Object.entries(FIGURES)) {
  if (f.src) {
    if (!fs.existsSync(path.join(guideDir, f.src))) err(`figure ${id}`, `missing image file ${f.src}`);
    if (!isStr(f.alt)) err(`figure ${id}`, 'image figure needs alt text');
    if (!Number.isInteger(f.width) || f.width <= 0 || !Number.isInteger(f.height) || f.height <= 0) err(`figure ${id}`, 'image figure needs positive integer width and height');
    checkText(f.alt, `figure ${id} alt`);
    if (f.credit) checkText(f.credit, `figure ${id} credit`);
  } else {
    if (!/^<svg[\s\S]*<\/svg>\s*$/.test(f.svg || '')) err(`figure ${id}`, 'svg must be one <svg> element');
    if (!/<title>/.test(f.svg || '')) err(`figure ${id}`, 'svg needs a <title> for screen readers');
    if (!/role="img"/.test(f.svg || '')) err(`figure ${id}`, 'svg needs role="img"');
  }
  if (f.caption) checkText(f.caption, `figure ${id} caption`);
}

const n = { modules: MODULES.length, topics: topicIds.size, drugs: DRUGS.length, crises: CRISES.length, scenarios: SCENARIOS.length, cards: CARDS.length, figures: Object.keys(FIGURES).length };
if (errors.length) {
  console.error(errors.map(e => 'FAIL ' + e).join('\n'));
  console.error(`\n${errors.length} problem${errors.length === 1 ? '' : 's'} (${JSON.stringify(n)})`);
  process.exitCode = 1;
} else console.log('ok   content', JSON.stringify(n));
