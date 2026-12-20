// Search across topics, drugs, crisis cards, calculators and scenarios. Built once, on first use.
import { plain, esc } from './md.js';
import { MODULES } from './content/index.js';
import { DRUGS } from './data/drugs.js';
import { CRISES } from './data/crises.js';
import { SCENARIOS } from './data/scenarios.js';
import { TOOLS } from './tools.js';

// words people type that should find each other (including multi-word phrases)
const SYN = [
  ['adrenaline', 'epinephrine'], ['noradrenaline', 'norepinephrine'], ['lignocaine', 'lidocaine'], ['paracetamol', 'acetaminophen'],
  ['suxamethonium', 'succinylcholine', 'sux', 'scoline'], ['pethidine', 'meperidine'], ['salbutamol', 'albuterol', 'ventolin'],
  ['ponv', 'nausea', 'vomiting'], ['pacu', 'recovery'], ['ett', 'tube', 'intubation'],
  ['lma', 'supraglottic', 'sga', 'igel', 'i-gel'], ['rsi', 'rapid sequence'], ['last', 'toxicity', 'intralipid', 'lipid'],
  ['mh', 'malignant hyperthermia', 'dantrolene'], ['efona', 'fona', 'cico', 'cricothyroidotomy'],
  ['bp', 'blood pressure'], ['desaturation', 'hypoxia', 'spo2'], ['hypotension', 'low blood pressure'], ['tiva', 'tci'],
  ['nmb', 'muscle relaxant', 'neuromuscular'], ['nbm', 'npo', 'fasting', 'nil by mouth'], ['asa', 'asa grade'], ['ga', 'general anaesthetic'],
  ['enoxaparin', 'clexane', 'lmwh'], ['semaglutide', 'ozempic', 'wegovy', 'tirzepatide', 'mounjaro', 'glp-1', 'glp1'],
  ['tranexamic', 'txa'], ['rcri', 'cardiac risk', 'lee'], ['stopbang', 'stop-bang', 'osa', 'sleep apnoea'],
  ['bcis', 'cement', 'bone cement'], ['pdph', 'dural puncture', 'blood patch', 'wet tap'], ['kcl', 'potassium', 'hyperkalaemia'],
  ['lscs', 'caesarean', 'pregnancy'], ['etco2', 'capnography', 'capnograph'], ['rocuronium', 'esmeron'], ['atracurium', 'tracrium'],
  ['sugammadex', 'bridion'], ['midazolam', 'dormicum'], ['phenylephrine', 'neosynephrine'],
  ['sglt2', 'empagliflozin', 'dapagliflozin', 'jardiance', 'forxiga'], ['doac', 'noac', 'apixaban', 'rivaroxaban', 'dabigatran', 'eliquis', 'xarelto', 'pradaxa'],
  ['bis', 'sedline', 'eeg', 'awareness'], ['tof', 'train of four', 'nerve stimulator', 'reversal'], ['pca', 'patient controlled'],
];

const TOOL_KW = {
  weights: 'bmi ibw pbw lbw abw ideal lean adjusted predicted body weight tidal volume',
  rsi: 'rapid sequence induction suxamethonium rocuronium sugammadex propofol ketamine etomidate thiopentone',
  'la-max': 'local anaesthetic lignocaine lidocaine bupivacaine levobupivacaine ropivacaine maximum mixture toxicity',
  infusions: 'noradrenaline adrenaline vasopressin dexmedetomidine phenylephrine ml/h mcg/kg/min pump',
  fluids: '4-2-1 maintenance fasting deficit crystalloid',
  abl: 'allowable blood loss haematocrit haemoglobin ebv blood volume',
  convert: 'percent ratio mg/ml mcg/ml dilution',
  stopbang: 'stop-bang osa obstructive sleep apnoea snoring',
  apfel: 'ponv nausea vomiting risk score',
  rcri: 'revised cardiac risk index lee heart',
  aldrete: 'pacu discharge score recovery',
  paeds: 'children paediatric child weight apls tube ett lma paracetamol adrenaline',
  premed: 'pre-op summary builder consultant update',
  handover: 'pacu handover builder recovery',
};

let INDEX = null;
function text(blocks) {
  const out = [];
  const walk = bs => (bs || []).forEach(b => {
    ['text', 'title', 'caption'].forEach(k => b[k] && out.push(plain(b[k])));
    ['items', 'lines'].forEach(k => Array.isArray(b[k]) && b[k].forEach(x => out.push(typeof x === 'string' ? plain(x) : plain([x.title, x.text, x.term, x.def, x.q, ...(x.options || []), x.explain].filter(Boolean).join(' ')))));
    if (b.rows) b.rows.forEach(r => out.push(r.map(plain).join(' ')));
    if (b.head) out.push(b.head.map(plain).join(' '));
    if (b.cols) b.cols.forEach(c => out.push(plain(c.title), ...(c.items || []).map(plain)));
    if (b.blocks) walk(b.blocks);
  });
  walk(blocks);
  return out.join(' ');
}

export function buildIndex() {
  if (INDEX) return INDEX;
  INDEX = [];
  for (const m of MODULES) for (const t of m.topics) INDEX.push({ kind: 'Topic', title: t.title, sub: m.title, route: `#/learn/${m.id}/${t.id}`, summary: t.summary || '', body: text(t.blocks) });
  for (const d of DRUGS) INDEX.push({ kind: 'Drug', title: d.name, sub: d.cls || '', route: `#/drugs/${d.id}`, summary: [d.aka?.join(' '), d.cls].filter(Boolean).join(' '), body: plain([d.presentation, d.prep, ...(d.notes || []), ...(d.cautions || []), d.local, ...(d.doses || []).map(x => [x.label, x.text, x.note].join(' '))].filter(Boolean).join(' ')) });
  for (const c of CRISES) INDEX.push({ kind: 'Crisis', title: c.title, sub: 'Crisis card', route: `#/crisis/${c.id}`, summary: c.summary || '', body: plain([...(c.recognise || []), ...(c.steps || []).flatMap(s => s.items || []), ...(c.doses || []).map(x => [x.label, x.text].join(' ')), ...(c.pitfalls || []), ...(c.after || [])].join(' ')) });
  for (const [id, t] of Object.entries(TOOLS)) INDEX.push({ kind: 'Tool', title: t.title, sub: 'Calculator', route: `#/tools/${id}`, summary: t.summary, body: '', kw: `${id} ${TOOL_KW[id] || ''}` });
  for (const s of SCENARIOS) INDEX.push({ kind: 'Scenario', title: s.title, sub: s.setting, route: `#/practice/scenario/${s.id}`, summary: s.summary || '', body: plain([...(s.debrief || []), ...Object.values(s.nodes || {}).map(n => n.text)].filter(Boolean).join(' ')) });
  INDEX.forEach(e => { e._t = e.title.toLowerCase(); e._s = (e.summary + ' ' + e.sub).toLowerCase(); e._b = (e.body || e.kw || '').toLowerCase(); });
  return INDEX;
}

const reEsc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PHRASES = [...new Set(SYN.flat().filter(p => p.includes(' ')))].sort((a, b) => b.length - a.length);
// what the person typed matches anywhere in a word; the synonyms it brings in match whole words only
// (so "toxicity" finding "last" doesn't match "she last ate", and "tube" finding "ett" doesn't match "setting")
function expandWords(term) {
  const words = new Set([term]);
  for (const r of SYN) if (r.includes(term)) r.forEach(w => words.add(w));
  return [...words];
}
function expand(term) {
  return expandWords(term).map(a => a === term ? (s => s.includes(a)) : (re => s => re.test(s))(new RegExp(`\\b${reEsc(a)}\\b`)));
}

export function search(q, limit = 40) {
  let norm = String(q || '').toLowerCase().trim().replace(/\s+/g, ' ');
  if (norm.length < 2) return [];
  // keep multi-word synonym phrases intact (longest first, whole-word) before splitting on spaces
  const phrases = [];
  for (const p of PHRASES) {
    const re = new RegExp(`\\b${reEsc(p)}\\b`, 'g');
    if (re.test(norm)) { phrases.push(p); norm = norm.replace(re, ' '); }
  }
  const terms = [...phrases, ...norm.split(/\s+/).filter(t => t.length > 1)];
  if (!terms.length) return [];
  const res = [];
  for (const e of buildIndex()) {
    let score = 0, all = true;
    for (const term of terms) {
      const alts = expand(term);
      const hit = (s, w) => alts.some(a => a(s)) ? w : 0;
      const s = Math.max(hit(e._t, 10), hit(e._s, 4), hit(e._b, 1));
      if (!s) { all = false; break; }
      score += s + (e._t.startsWith(term) ? 5 : 0);
    }
    if (all) res.push({ e, score: score + (e.kind === 'Crisis' ? 2 : 0) });
  }
  return res.sort((a, b) => b.score - a.score).slice(0, limit).map(r => ({ ...r.e, snippet: snippet(r.e, terms) }));
}

function snippet(e, terms) {
  const b = e.body, lb = e._b;
  if (!b) return esc(e.summary || '');
  for (const term of terms) {
    for (const t of expandWords(term)) {
      const i = t === term ? lb.indexOf(t) : lb.search(new RegExp(`\\b${reEsc(t)}\\b`));
      if (i < 0 || e._t.includes(t)) continue;
      // highlight on the raw text, then escape each piece (escaping first would split things like &quot;)
      const raw = b.slice(Math.max(0, i - 50), i + 90);
      return '…' + raw.split(new RegExp(`(${reEsc(t)})`, 'i')).map((part, k) => k % 2 ? `<mark>${esc(part)}</mark>` : esc(part)).join('') + '…';
    }
  }
  return esc(e.summary || '');
}
