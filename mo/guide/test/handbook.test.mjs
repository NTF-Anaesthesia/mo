// Facts that must read the same on every surface of the guide (lessons, cards, scenarios, crisis cards, drugs, tools).
//   node mo/guide/test/handbook.test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';

const { MODULES } = await import('../js/content/index.js');
const { DRUGS } = await import('../js/data/drugs.js');
const { CRISES } = await import('../js/data/crises.js');
const { SCENARIOS } = await import('../js/data/scenarios.js');
const { CARDS } = await import('../js/data/cards.js');
const { TOOLS, INFUSIONS } = await import('../js/tools.js');
const C = await import('../js/calc.js');
const R = await import('../js/render.js');
const { search } = await import('../js/search.js');

let failed = 0;
const t = (name, fn) => { try { fn(); console.log('ok   ' + name); } catch (e) { failed++; console.error('FAIL ' + name + ': ' + e.message.split('\n').slice(0, 3).join(' ')); } };

const flat = x => typeof x === 'string' ? x : x && typeof x === 'object' ? Object.values(x).map(flat).join(' ') : '';
const topic = id => flat(MODULES.flatMap(m => m.topics.map(x => ({ ...x, key: `${m.id}/${x.id}` }))).find(x => x.key === id));
const by = (list, id) => flat(list.find(x => x.id === id));
const card = id => by(CARDS, id);
const drug = id => by(DRUGS, id);
const crisis = id => by(CRISES, id);
const scen = id => SCENARIOS.find(s => s.id === id);
const sflat = id => flat(scen(id));
const has = (text, ...res) => res.forEach(re => assert.match(text, re));
const not = (text, ...res) => res.forEach(re => assert.doesNotMatch(text, re));
const all = [MODULES, DRUGS, CRISES, SCENARIOS, CARDS].map(flat).join(' ');
const blocks = [];
const walk = bs => (bs || []).forEach(b => { blocks.push(b); walk(b.blocks); });
MODULES.forEach(m => m.topics.forEach(x => walk(x.blocks)));
const block = (type, id) => blocks.find(b => b.t === type && b.id === id);

const job = topic('pacu/pacu-job');
t('1 PADS discharge score replaces Aldrete', () => {
  has(job, /PADS/, /`15` of `18`/, /no (item|parameter) scoring `0`/);
  has(sflat('pacu-discharge'), /PADS/, /`15` of `18`/);
  not(job + sflat('pacu-discharge'), /Aldrete/);
});
t('2 nurse-led eligibility and exclusions', () => {
  for (const s of [job, card('local-15'), flat(scen('pacu-discharge').debrief)]) {
    has(s, /confirmed OSA/i, /difficult airway/i, /above `?35`?.*STOP-BANG `?4/, /normal BMI.*STOP-BANG `?5/i, /C1–C6/, /brain/i, /HD/, /wisdom (tooth|teeth)/i, /thoracic spine/i, /front[- ]of[- ]neck/i);
    not(s, /ENT, major/);
  }
  has(card('local-14'), /eye surgery under MAC/, /discretion/, /PACU doctor or APN/);
  has(topic('patients/obesity-osa') || flat(MODULES), /STOP-BANG `4` or more/);
  not(all, /ASA 3 cataract patients|ASA III cataract patients|high BMI or OSA excludes/);
});
t('3 and P10 fast track and discharge authority', () => {
  for (const s of [job, card('local-16'), flat(scen('pacu-discharge'))]) has(s, /pain intervention/i, /without any sedation/, /15[ -]?`? ?min/, /PADS/, /as (directed by the anaesthetist|the anaesthetist directs)/);
  has(job, /PACU doctor or (PACU )?APN/);
  not(all, /topical drops only, no sedation|who had no drugs|fast[- ]track(ed)? before 30/i);
});
t('4 observation and discharge physiology', () => {
  has(job, /`30 min` after an IV opioid bolus/, /above `94%`/, /home oxygen/i, /`36\.0–37\.5 °C`/, /at least T10/);
  not(job, /at least `36 °C`|peak IV opioid effect/);
  not(topic('pacu/analgesics'), /`20–30 min` after the last dose/);
  not(sflat('pacu-pain-ponv'), /about 15–20 minutes\)\. Check/);
});
t('5 elective fasting', () => {
  const f = topic('preop/fasting');
  has(f, /non-pulp fruit juice/, /Breast milk `4 h`/, /non-human milk/, /[Ff]atty meal/);
  // black tea and coffee stay clear fluids (owner, 29 Dec 2026)
  has(f, /non-pulp fruit juice, black tea or coffee `2 h`/, /Black coffee is clear/);
  has(card('numbers-16'), /black tea or coffee/);
  not(all, /tea or coffee, without milk, only with/);
  has(card('numbers-15'), /[Bb]reast milk/, /`4 h`/, /formula/);
});
t('6 SGLT2 holds by surgical category', () => {
  for (const s of [topic('preop/medicines'), flat(scen('premed-flags'))]) has(s, /`?48 ?h`?/, /[Ee]rtugliflozin.*`?3 days/, /[Mm]inor/, /day of surgery/);
  not(all, /canagliflozin `3 days`|ertugliflozin `4 days`|gliflozins”\) 3 days|\(ertugliflozin 4\)|empagliflozin 3 days/);
});
t('7 consultant or PEC plan controls; doses and type 1 warning unchanged', () => {
  const m = topic('preop/medicines');
  has(m, /oral agents and insulin.*consultant or PEC/i, /follow the NTFGH DM guideline/i, /omit all of them on the day of surgery, including metformin/, /half the usual morning dose of long-acting, intermediate-acting or premixed insulin/, /Never omit basal insulin in type 1 DM/);
  has(flat(MODULES), /Never stop basal insulin in type 1 DM/);
});
t('8 HbA1c criterion and perioperative target', () => {
  for (const s of [topic('preop/premeds') || flat(MODULES), flat(MODULES)]) has(s, /`9%`/, /`15 mmol\/L`/, /`10 mmol\/L`/);
  has(flat(MODULES) + drug('insulin'), /`6–12 mmol\/L`/);
  not(all, /8\.5%|`6–10 mmol\/L`|`4–12 mmol\/L`/);
});
t('9 GLP-1 holds by indication and formulation', () => {
  const s = [topic('preop/medicines'), flat(MODULES.find(m => m.id === 'patients'))];
  for (const x of s) has(x, /short-acting.*on the day/i, /`1 week`/, /`2 days`/, /`3 weeks`/, /ultrasound/);
  not(all, /`24 h` clear fluid diet|clear fluids for `24 h`/);
});
t('10 intrathecal morphine', () => {
  for (const s of [drug('morphine'), topic('pacu/regional-pain')]) has(s, /`100–200 mcg`/, /hourly/, /`24 h`/, /`250 mcg` or more goes to HD/, /department practice/i);
  not(all, /100–150 mcg/);
});
const pca = topic('pacu/pca-opioids');
t('11 and P4 PCA rescue, separated from epidural and general rescue', () => {
  for (const s of [pca, crisis('opioid-overdose'), drug('naloxone')]) has(s, /PCA/, /`100 mcg`/, /every `5 min`/);
  has(pca, /RR is `8` or less or sedation score is `2` or above/, /stop (the )?PCA/i, /APS/);
  not(pca, /below `8 breaths\/min`|score `3` or RR/);
  has(crisis('opioid-overdose'), /[Ee]pidural.*`40 mcg`/, /other opioids.*`40 mcg`/i);
  has(drug('naloxone'), /[Ee]pidural/);
  const quick = [...CRISES.find(c => c.id === 'opioid-overdose').steps.flatMap(s => s.items).filter(x => /On PCA/.test(x)),
    CRISES.find(c => c.id === 'opioid-overdose').doses.find(d => /PCA/.test(d.label)).text,
    DRUGS.find(d => d.id === 'naloxone').doses.find(d => d.label === 'PCA over-sedation').text];
  assert.equal(quick.length, 3);
  quick.forEach(x => has(x, /RR is `6` or less, give the first dose immediately/));
  has(sflat('pacu-drowsy'), /not on PCA/);
});
t('12 PCA presets', () => {
  const rows = blocks.find(b => b.t === 'table' && /PCA presets/.test(b.caption || '')).rows.map(r => r.join(' | '));
  const want = [[/Morphine/, '`1 mg`', '`5 min`', '`10 mg`'], [/elderly/i, '`0.5 mg`', '`8 min`', '`5 mg`'], [/Morphine.*OSA/, '`0.5 mg`', '`5 min`', '`5 mg`'],
    [/Fentanyl.*standard/i, '`20 mcg`', '`5 min`', '`200 mcg`'], [/Fentanyl.*OSA/, '`20 mcg`', '`5 min`', '`120 mcg`'], [/Fentanyl.*renal/i, '`10 mcg`', '`5 min`', '`120 mcg`'], [/ketamine/i, '`1 mL`', '`5 min`', '`10 mL`']];
  assert.equal(rows.length, want.length);
  want.forEach(([re, ...nums]) => assert.ok(rows.some(r => re.test(r) && r.endsWith(nums.join(' | '))), `${re} ${nums}`));
  assert.ok(rows.some(r => /renal function below `60 mL\/min\/m²`/.test(r)), 'renal threshold keeps body-surface-area units');
  has(drug('fentanyl'), /`200 mcg`/, /`120 mcg`/); has(drug('morphine'), /`10 mg`/, /`8 min`/);
  not(all, /`10–20 mcg`, lockout/);
});
t('13 PONV timing and rescue by class', () => {
  has(topic('pacu/ponv'), /After induction/, /premedication/);
  not(all, /[Nn]ear the end of surgery|4 mg` towards the end of the case|Metoclopramide is the usual first choice|ondansetron at the end/i);
  // the question-bank importer needs exactly one best choice per step
  for (const s of SCENARIOS) for (const [k, n] of Object.entries(s.nodes)) if (n.choices) assert.equal(n.choices.filter(x => x.good === true).length, 1, `${s.id} ${k}`);
  const c = scen('pacu-pain-ponv').nodes.c.choices;
  assert.equal(c.find(x => /Haloperidol/.test(x.text)).good, 'ok'); // another class, but needs an ECG and a senior first
  assert.equal(c.find(x => /metoclopramide/.test(x.text)).good, true);
  assert.equal(c.find(x => /Ondansetron/.test(x.text)).good, false);
  assert.equal(c.find(x => /Dexamethasone/.test(x.text)).good, false);
});
t('14 and P4 anaphylaxis infusion and tryptase', () => {
  const a = DRUGS.find(d => d.id === 'adrenaline');
  assert.deepEqual(a.doses.find(d => d.label === 'Anaphylaxis infusion').per, [0.05, 0.5]);
  assert.deepEqual(a.doses.find(d => /^Infusion/.test(d.label)).per, [0.01, 0.2]);
  has(a.doses.find(d => /^Infusion/.test(d.label)).label, /not anaphylaxis/);
  assert.deepEqual(INFUSIONS.find(x => x.id === 'adrenaline').range, [0.01, 0.2]);
  has(flat(INFUSIONS.find(x => x.id === 'adrenaline')), /not anaphylaxis/, /0\.05–0\.5/);
  for (const s of [crisis('anaphylaxis'), card('dilutions-21')]) has(s, /`0\.05–0\.5 mcg\/kg\/min`/);
  for (const s of [crisis('anaphylaxis'), card('crisis-04'), sflat('anaphylaxis-antibiotic')]) { has(s, /`?1–2`? ?h/); not(s, /24 ?h|[Bb]aseline ≥|repeat samples/); }
});
t('P6 First Month & OT Conduct section', () => {
  const s = topic('start/first-week');
  has(s, /First Month & OT Conduct/, /Double-check every drug/, /Call for help early/);
  // supervision and drawing up are already covered beside the section
  has(s, /consultant permission before starting or ending/, /Confirm drugs before drawing up/);
  not(s, /Check with your senior\./, /or draw up drugs/);
  assert.equal(s.match(/20–30 min/g).length, 1);
});
t('P7 members guide link', () => {
  for (const f of ['../js/app.js', 'e2e.mjs', '../../NOTES.md']) not(fs.readFileSync(new URL(f, import.meta.url), 'utf8'), /guides\.anantf\.com\/new-mo/);
  has(fs.readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'), /guides\.anantf\.com\/start/);
});
t('P11 PADS tool matches Annex 2; no Aldrete tool', () => {
  assert.ok(TOOLS.pads && !TOOLS.aldrete);
  const full = { consciousness: 2, activity: 2, breathing: 2, spo2: 2, bp: 2, hr: 2, ponv: 2, pain: 2, temp: 2 };
  assert.deepEqual(C.pads(full), { score: 18, ready: true, complete: true });
  assert.equal(C.pads({ ...full, pain: 1, ponv: 1, temp: 1 }).ready, true);
  assert.equal(C.pads({ ...full, pain: 1, ponv: 1, temp: 1, hr: 1 }).ready, false);
  assert.equal(C.pads({ ...full, hr: 0 }).ready, false);
  assert.equal(C.pads({ activity: 2 }).complete, false);
  assert.ok(block('tool', 'pads'));
  // values on a shared band edge take the lower score: 20% scores 1, 50% scores 0
  has(TOOLS.pads.form('x'), /50% or more, up or down/, /20% to under 50%/, /under 20%/);
  not(TOOLS.pads.form('x'), /20–50%/);
  assert.ok(search('aldrete').every(h => h.route !== '#/tools/aldrete'));
});
t('P12 changed checklists and questions get new keys, others keep theirs', () => {
  assert.ok(!block('check', 'pacu-discharge-check') && block('check', 'pacu-discharge-check-pads'));
  const key = (id, i) => R.quizKey(id, block('quiz', id).items[i], i);
  for (const [id, i] of [['pacu-pacu-job-review', 0], ['preop-medicines-q', 0]]) assert.notEqual(key(id, i), `${id}:${i}`);
  for (const [id, i] of [['pacu-pacu-job-review', 1], ['preop-medicines-q', 1], ['preop-fasting-q', 0], ['preop-fasting-q', 1], ['preop-fasting-q', 2], ['pacu-ponv-review', 2]]) assert.equal(key(id, i), `${id}:${i}`);
});
t('P13 status entry', () => has(fs.readFileSync(new URL('../../STATUS.md', import.meta.url), 'utf8'), /29 Dec 2026/));

console.log(failed ? `${failed} failed` : 'all handbook checks passed');
process.exitCode = failed ? 1 : 0;
