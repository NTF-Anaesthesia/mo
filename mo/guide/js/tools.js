// Calculators and builders (CONTENT.md, "TOOLS"). Each tool draws its own form and works out its answer as you type.
// The sums are in calc.js (tested); this file is only the forms.
import { md, esc } from './md.js';
import * as C from './calc.js';
import { patient } from './store.js';
import { drugById, doseLine, labelChip, weightsNow } from './drugs-ui.js';

const { fmt } = C;
const num = v => { const s = String(v ?? '').trim(); return s === '' ? null : Number(s); };
const range = (a, b) => (fmt(a) === fmt(b) ? fmt(a) : `${fmt(a)}–${fmt(b)}`);
let seq = 0;

/** A labelled number box. */
function field(id, label, unit, value = '', attrs = '') {
  return `<label class="app-field" for="${id}"><span class="app-field-label">${label}${unit ? ` <span class="app-muted">${unit}</span>` : ''}</span><input class="app-input" id="${id}" type="number" inputmode="decimal" value="${value ?? ''}" ${attrs}></label>`;
}
/** A labelled drop-down list. */
function select(id, label, options, value) {
  return `<label class="app-field" for="${id}"><span class="app-field-label">${label}</span><select class="app-input" id="${id}">${options.map(([v, t]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
}
/** One choice from 2 to 4 short options (a segmented control); `stack` makes a list of radio rows for long options. */
function seg(name, legend, opts, value, stack = false) {
  if (stack) return `<fieldset class="ticks"><legend>${legend}</legend><ul class="app-list">${opts.map(([v, t]) => `<li><label class="app-row"><input type="radio" name="${name}" value="${esc(v)}"${String(v) === String(value) ? ' checked' : ''}><span class="app-row-body"><span class="app-row-title">${t}</span></span></label></li>`).join('')}</ul></fieldset>`;
  return `<fieldset class="app-segmented"><legend>${legend}</legend>${opts.map(([v, t]) => `<label class="app-seg"><input type="radio" name="${name}" value="${esc(v)}"${String(v) === String(value) ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>`;
}
/** Yes/no items as tick boxes in a grouped list, under a legend screen readers announce. */
function ticks(name, legend, items) {
  return `<fieldset class="ticks"><legend class="app-sr">${esc(legend)}</legend><ul class="app-list">${items.map(([k, t]) => `<li><label class="app-row"><input type="checkbox" name="${name}" value="${k}"><span class="app-row-body"><span class="app-row-title">${md(t)}</span></span></label></li>`).join('')}</ul></fieldset>`;
}
const val = (host, name) => host.querySelector(`input[name="${name}"]:checked`)?.value ?? null;
const checked = (host, name) => Object.fromEntries([...host.querySelectorAll(`input[name="${name}"]`)].map(i => [i.value, i.checked]));
const out = html => `<div class="tool-out" role="status" aria-live="polite">${html}</div>`;
const P = () => patient();
const sexOpts = [['m', 'Male'], ['f', 'Female']];

/** Each tool: title, group, summary, form(prefix) → HTML, calc(host, prefix) → result HTML. */
export const TOOLS = {
  weights: {
    title: 'Weight, BMI and dosing weights', group: 'dosing',
    summary: 'BMI, ideal, lean and adjusted body weight from weight, height and sex.',
    form: p => `<div class="mo-fields three">${field(`${p}w`, 'Weight', 'kg', P().weight, 'min="1" max="400" step="0.1"')}${field(`${p}h`, 'Height', 'cm', P().height, 'min="100" max="250"')}${seg(`${p}s`, 'Sex', sexOpts, P().sex)}</div>`,
    calc: (h, p) => {
      const w = C.bodyWeights({ weight: num(h.querySelector(`#${p}w`).value), height: num(h.querySelector(`#${p}h`).value), sex: val(h, `${p}s`) });
      if (w.tbw == null) return '<p class="app-muted">Enter the weight.</p>';
      if (w.bmi == null) return '<p class="app-muted">Add height and sex.</p>';
      const band = w.bmi < 18.5 ? 'underweight' : w.bmi < 25 ? 'normal' : w.bmi < 30 ? 'overweight' : w.bmi < 40 ? 'obese' : 'severely obese (40 or more)';
      const asian = w.bmi >= 27.5 ? 'high Asian risk (27.5 or more)' : w.bmi >= 23 ? 'raised Asian risk (23–27.4)' : '';
      const pbwRow = w.pbw != null && fmt(w.pbw) !== fmt(w.ibw)
        ? `<dt>Predicted body weight</dt><dd><b>${fmt(w.pbw)}</b> kg <span class="app-muted">(uncapped, for lung size)</span></dd>` : '';
      const tvRow = w.pbw != null
        ? `<dt>Tidal volume (6–8 mL/kg PBW)</dt><dd><b>${fmt(w.pbw * 6)}–${fmt(w.pbw * 8)} mL</b></dd>` : '';
      return `<dl class="result"><dt>BMI</dt><dd><b>${fmt(w.bmi)}</b> kg/m² <span class="app-muted">${band}${asian ? ` · ${asian}` : ''}</span></dd><dt>Ideal body weight</dt><dd><b>${fmt(w.ibw)}</b> kg</dd>${pbwRow}<dt>Lean body weight</dt><dd><b>${fmt(w.lbw)}</b> kg</dd><dt>Adjusted body weight</dt><dd><b>${fmt(w.abw)}</b> kg</dd>${tvRow}</dl>${w.warnings.map(x => `<p class="warn-text">${esc(x)}</p>`).join('')}<p class="app-muted app-small">Ideal: Devine (capped at actual weight for dosing; predicted body weight stays uncapped for tidal volumes). Lean: Janmahasatian. Adjusted: ideal + 0.4 × (total − ideal). See [obesity](#/learn/patients/obesity-osa) for which drug uses which weight.</p>`;
    },
  },

  rsi: {
    title: 'RSI drug sheet', group: 'dosing',
    summary: 'Pre-calculated doses and volumes for a rapid sequence induction.',
    form: p => `<div class="mo-fields three">${field(`${p}w`, 'Weight', 'kg', P().weight, 'min="1" max="400" step="0.1"')}${field(`${p}h`, 'Height', 'cm', P().height, 'min="100" max="250"')}${seg(`${p}s`, 'Sex', sexOpts, P().sex)}</div>
      ${select(`${p}ind`, 'Induction agent', [['propofol', 'Propofol'], ['ketamine', 'Ketamine'], ['etomidate', 'Etomidate'], ['thiopentone', 'Thiopentone']], 'propofol')}
      ${seg(`${p}nmb`, 'Muscle relaxant', [['suxamethonium', 'Suxamethonium'], ['rocuronium', 'Rocuronium']], 'suxamethonium')}`,
    calc: (h, p) => {
      const w = C.bodyWeights({ weight: num(h.querySelector(`#${p}w`).value), height: num(h.querySelector(`#${p}h`).value), sex: val(h, `${p}s`) });
      if (w.tbw == null) return '<p class="app-muted">Enter the weight.</p>';
      if (w.why === 'child') return '<p class="warn-text">Height under 120 cm: adult RSI dosing does not apply. Use the [children’s quick sheet](#/tools/paeds) and confirm with your consultant.</p>';
      const obese = C.isObeseBmi(w.bmi) && w.lbw != null;
      const pick = (id, label = 'RSI', forceLbw = false) => {
        const d = drugById[id]; if (!d) return '';
        const base = d.doses.find(x => x.label === label);
        if (!base) return '';
        const dose = forceLbw && base.per ? { ...base, weight: 'LBW' } : base;
        return `<li class="rsi-row">${labelChip(d, true)}<div><strong>${esc(d.name)}</strong><ul class="doses">${doseLine(d, dose, w)}</ul></div></li>`;
      };
      const nmb = val(h, `${p}nmb`);
      const nmbDose = drugById[nmb]?.doses.find(x => x.label === 'RSI');
      const nmbDw = nmbDose ? C.dosingWeight(nmbDose.weight, w) : null;
      const nmbSummary = nmbDw ? `${drugById[nmb].name.toLowerCase()} uses ${C.WEIGHT_NAMES[nmbDw.basis] || 'total body weight'} (${fmt(nmbDw.kg)} kg)` : '';
      const obeseBanner = obese
        ? `<div class="callout warn" role="note"><p class="callout-t">BMI ${fmt(w.bmi)} (30 or more)</p><p>Induction agent and fentanyl are worked out on lean body weight (${fmt(w.lbw)} kg)${nmbSummary ? `; ${nmbSummary}` : ''}.</p></div>`
        : w.tbw >= 70 && w.bmi == null
          ? `<p class="warn-text app-small">Weight ${fmt(w.tbw)} kg: add height and sex so obese induction doses (BMI 30 or more) use lean weight and rocuronium uses ideal weight.</p>` : '';
      return `${obeseBanner}<ul class="dtable">${pick(h.querySelector(`#${p}ind`).value, 'RSI', obese)}${pick('fentanyl', 'RSI', obese)}${pick(nmb)}${nmb === 'rocuronium' ? pick('sugammadex', 'Immediate reversal') : ''}</ul>
      <p class="app-muted app-small">${nmb === 'suxamethonium' ? 'Avoid suxamethonium with high potassium, >24–48 h after burns/crush/spinal cord injury/prolonged immobility, MH history or muscular dystrophy. ' : ''}Doses are a starting point your consultant will adjust (less for the elderly, frail or shocked). Keep E-drugs at hand (phenylephrine 50–100 mcg, ephedrine 5 mg, atropine 0.6 mg) and check every syringe with a second person.</p>`;
    },
  },

  'la-max': {
    title: 'Local anaesthetic maximum dose', group: 'dosing',
    summary: 'The most local anaesthetic for this patient, in mg and in mL, with an optional mixture check.',
    form: p => `<div class="mo-fields three">${field(`${p}w`, 'Weight', 'kg', P().weight, 'min="1" max="400" step="0.1"')}${field(`${p}h`, 'Height', 'cm', P().height, 'min="100" max="250"')}${seg(`${p}s`, 'Sex', sexOpts, P().sex)}</div>
      ${select(`${p}d`, 'Drug', Object.entries(C.LA).map(([k, v]) => [k, v.name]), 'lignocaine')}
      ${select(`${p}pc`, 'Strength', C.LA.lignocaine.concs.map(c => [String(c), `${c}%`]), String(C.LA.lignocaine.defaultConc))}
      <details class="more la-mix"><summary>Already given another local anaesthetic? (mixture check)</summary><div class="more-body">
        ${select(`${p}d2`, 'First drug already given', Object.entries(C.LA).map(([k, v]) => [k, v.name]), 'lignocaine')}
        <div class="mo-fields">${select(`${p}pc2`, 'Strength', C.LA.lignocaine.concs.map(c => [String(c), `${c}%`]), String(C.LA.lignocaine.defaultConc))}${field(`${p}ml2`, 'Volume given', 'mL', '', 'min="0" max="200" step="0.5"')}</div>
      </div></details>`,
    calc: (h, p, ev) => {
      const syncConcs = (drugId, concId) => {
        const drugSel = h.querySelector(`#${drugId}`), concSel = h.querySelector(`#${concId}`);
        const spec = C.LA[drugSel.value]; if (!spec) return;
        const cur = concSel.value, valid = spec.concs.map(String);
        if (ev?.target === drugSel || !valid.includes(cur)) {
          concSel.innerHTML = spec.concs.map(c => `<option value="${c}">${c}%</option>`).join('');
          concSel.value = valid.includes(cur) ? cur : String(spec.defaultConc);
        }
      };
      syncConcs(`${p}d`, `${p}pc`);
      syncConcs(`${p}d2`, `${p}pc2`);
      const ml2El = h.querySelector(`#${p}ml2`);
      if (ev?.target === h.querySelector(`#${p}d2`)) ml2El.value = '';
      const w = C.bodyWeights({ weight: num(h.querySelector(`#${p}w`).value), height: num(h.querySelector(`#${p}h`).value), sex: val(h, `${p}s`) });
      const drug = h.querySelector(`#${p}d`).value, pc = num(h.querySelector(`#${p}pc`).value);
      const r = C.laMax({ drug, w, percent: pc });
      if (!r) return '<p class="app-muted">Enter the weight.</p>';
      if (w.why === 'child') return '<p class="warn-text">Height under 120 cm: confirm paediatric local anaesthetic doses with your consultant.</p>';
      const d = C.LA[drug];
      let mixHtml = '';
      const ml2 = num(ml2El.value);
      if (ml2 != null && ml2 < 0) {
        mixHtml = '<p class="warn-text">Volume already given cannot be negative.</p>';
      } else if (ml2 != null && ml2 > 0) {
        const d2 = h.querySelector(`#${p}d2`).value, pc2 = num(h.querySelector(`#${p}pc2`).value);
        const mix = C.laMix([{ drug: d2, percent: pc2, ml: ml2 }], w);
        if (mix) {
          const remMg = r.mg * mix.remainingFraction;
          const remMl = r.mgml ? remMg / r.mgml : null;
          mixHtml = mix.exceeded
            ? `<div class="callout stop" role="alert"><p class="callout-t">Limit already exceeded (${fmt(mix.usedPct)}%)</p><p>${fmt(ml2)} mL of ${esc(C.LA[d2].name)} ${pc2}% (${fmt(mix.parts[0].mg)} mg) already exceeds the maximum safe dose (${fmt(mix.parts[0].maxMg)} mg). Give no more local anaesthetic and watch for [local anaesthetic toxicity](#/crisis/last).</p></div>`
            : `<div class="callout note" role="note"><p class="callout-t">After ${fmt(ml2)} mL of ${esc(C.LA[d2].name)} ${pc2}% (${fmt(mix.usedPct)}% of limit used)</p><p>Remaining safe headroom for ${esc(d.name)} ${pc}%: <b>${fmt(remMg)} mg</b>${remMl != null ? ` = <b>${fmt(remMl)} mL</b>` : ''}.</p></div>`;
        }
      }
      const obeseWarn = w.tbw >= 70 && w.bmi == null ? '<p class="warn-text app-small">Weight 70 kg or more: add height and sex so obese patients (BMI 30 or more) are dosed on lean body weight.</p>' : '';
      return `<dl class="result"><dt>Maximum</dt><dd><b>${fmt(r.mg)} mg</b>${r.capped ? ` <span class="app-muted">(the ${d.cap} mg ceiling)</span>` : ''}</dd><dt>At ${esc(pc)}%</dt><dd><b>${fmt(r.ml)} mL</b> <span class="app-muted">(${fmt(r.mgml)} mg/mL)</span></dd><dt>Based on</dt><dd>${d.mgkg} mg/kg × ${fmt(r.kg)} kg ${r.basis === 'LBW' ? 'lean body weight (BMI 30 or more)' : 'total body weight'}</dd></dl>${obeseWarn}${mixHtml}
      <div class="callout warn" role="note"><p class="callout-t">Caution</p><ul><li>Doses of different local anaesthetics add up: if you use two (including surgeon infiltration), keep the combined percentage under 100%.</li><li>This is a ceiling, not a target. Use the least that works; take more care in the elderly, frail, and in heart, liver or kidney disease.</li><li>Know the signs of toxicity and where the lipid is: [local anaesthetic toxicity](#/crisis/last).</li></ul></div>`;
    },
  },

  infusions: {
    title: 'Infusion rates', group: 'dosing',
    summary: 'Turn a dose (mcg/kg/min, U/h) into mL/h at the standard strength, and back.',
    form: p => {
      const opts = INFUSIONS.filter(x => drugById[x.id]).map(x => `<option value="${x.id}">${esc(drugById[x.id].name)}</option>`).join('');
      return `${field(`${p}w`, 'Weight', 'kg', P().weight, 'min="1" max="400" step="0.1"')}<label class="app-field" for="${p}d"><span class="app-field-label">Drug</span><select class="app-input" id="${p}d">${opts}</select></label>
      <p class="app-muted app-small" id="${p}conc"></p>
      <div class="mo-fields">${field(`${p}dose`, 'Dose', `<span id="${p}unit"></span>`, '', 'min="0" step="any"')}${field(`${p}rate`, 'Rate', 'mL/h', '', 'min="0" step="any"')}</div>`;
    },
    calc: (h, p, ev) => {
      const id = h.querySelector(`#${p}d`).value, spec = INFUSIONS.find(x => x.id === id), d = drugById[id], ic = d?.infusionConc || d?.conc;
      if (!spec || !ic) return '<p class="app-muted">Choose a drug.</p>';
      h.querySelector(`#${p}unit`).textContent = spec.unit;
      h.querySelector(`#${p}conc`).innerHTML = `Standard strength: ${md(d.infusionPrep || d.prep || '')} → <span class="v">${fmt(ic.value)} ${esc(ic.unit)}</span>`;
      const weight = num(h.querySelector(`#${p}w`).value), dose = h.querySelector(`#${p}dose`), rate = h.querySelector(`#${p}rate`);
      if (ev?.target === h.querySelector(`#${p}d`)) { dose.value = ''; rate.value = ''; delete h.dataset.from; }
      // work out the other box from the one the person typed in last; never write into the box being typed in
      if (ev?.target === dose || ev?.target === rate) h.dataset.from = ev.target === dose ? 'dose' : 'rate';
      const args = { unit: spec.unit, weight, conc: ic };
      const needsKg = spec.unit.includes('/kg/');
      if (needsKg && !C.okNum(weight, 0.5, 400)) { if (h.dataset.from === 'dose') rate.value = ''; else if (h.dataset.from === 'rate') dose.value = ''; return '<p class="app-muted">Enter the weight.</p>'; }
      if (h.dataset.from === 'rate') { const r = num(rate.value), x = r == null ? null : C.infusionDose({ ...args, rate: r }); dose.value = x == null ? '' : C.nice(x); }
      else if (h.dataset.from === 'dose') { const d0 = num(dose.value), x = d0 == null ? null : C.infusionRate({ ...args, dose: d0 }); rate.value = x == null ? '' : C.nice(x); }
      const lo = C.infusionRate({ ...args, dose: spec.range[0] }), hi = C.infusionRate({ ...args, dose: spec.range[1] });
      return `<p>Usual range <span class="v">${spec.range[0]}–${spec.range[1]} ${esc(spec.unit)}</span> = <b>${range(lo, hi)} mL/h</b>${spec.unit.includes('/kg/') ? ` for ${fmt(weight)} kg` : ''}.</p>${spec.note ? `<p class="app-muted app-small">${md(spec.note)}</p>` : ''}`;
    },
  },

  fluids: {
    title: 'Maintenance fluids and fasting deficit', group: 'fluids',
    summary: 'The 4-2-1 rule, and the deficit after fasting.',
    form: p => `<div class="mo-fields">${field(`${p}w`, 'Weight', 'kg', P().weight, 'min="1" max="400" step="0.1"')}${field(`${p}f`, 'Hours fasted', 'h', '', 'min="0" max="72" step="0.5"')}</div>`,
    calc: (h, p) => {
      const w = num(h.querySelector(`#${p}w`).value), m = C.maintenance421(w);
      if (m == null) return '<p class="app-muted">Enter the weight.</p>';
      const hrs = num(h.querySelector(`#${p}f`).value), def = C.fastingDeficit(w, hrs);
      return `<dl class="result"><dt>Maintenance</dt><dd><b>${fmt(m)} mL/h</b> <span class="app-muted">(${fmt(m * 24)} mL a day)</span></dd>${def != null ? `<dt>Fasting deficit</dt><dd><b>${fmt(def)} mL</b> <span class="app-muted">${fmt(m)} × ${fmt(hrs)} h</span></dd>` : ''}</dl>
      <p class="app-muted app-small">4 mL/kg/h for the first 10 kg, 2 for the next 10, 1 for each kg after that. Adults who drank clear fluids until 2 hours before rarely have a real deficit; replace losses and give maintenance, not the whole sum at once.</p>`;
    },
  },

  abl: {
    title: 'Allowable blood loss', group: 'fluids',
    summary: 'How much blood can be lost before reaching a chosen haematocrit.',
    form: p => `${field(`${p}w`, 'Weight', 'kg', P().weight, 'min="0.5" max="400" step="0.1"')}<label class="app-field" for="${p}g"><span class="app-field-label">Patient</span><select class="app-input" id="${p}g">${Object.entries(C.BLOOD_VOLUME).map(([k, v]) => `<option value="${k}"${k === (P().sex === 'f' ? 'woman' : 'man') ? ' selected' : ''}>${esc(v.label)} (${v.mlkg} mL/kg)</option>`).join('')}</select></label>
      <div class="mo-fields">${field(`${p}a`, 'Starting haematocrit', '%', '', 'min="0" max="70" step="any"')}${field(`${p}b`, 'Lowest acceptable', '%', '', 'min="0" max="70" step="any"')}</div>
      ${field(`${p}h`, 'Height (optional, adjusts blood volume in obesity)', 'cm', P().height, 'min="100" max="250"')}`,
    calc: (h, p) => {
      const wt = num(h.querySelector(`#${p}w`).value), ht = num(h.querySelector(`#${p}h`).value);
      const a = num(h.querySelector(`#${p}a`).value), b = num(h.querySelector(`#${p}b`).value);
      const bmi = wt > 0 && ht >= 100 ? wt / ((ht / 100) ** 2) : null;
      if (a != null && b != null && ((a > 1 && b > 0 && b <= 1) || (a <= 1 && b > 1))) {
        return '<p class="warn-text">Use the same units for both values (e.g. 40 and 30, or 0.40 and 0.30).</p>';
      }
      const r = C.abl({ weight: wt, group: h.querySelector(`#${p}g`).value, hctStart: a, hctTarget: b, bmi });
      if (!r) return '<p class="app-muted">Enter the weight and both haematocrits.</p>';
      return `<dl class="result"><dt>Blood volume</dt><dd><b>${fmt(r.ebv)} mL</b>${r.obeseAdjusted ? ` <span class="app-muted">(BMI ${fmt(bmi)}: adjusted to ${fmt(r.mlkg)} mL/kg)</span>` : ''}</dd><dt>Allowable loss</dt><dd><b>${fmt(r.abl)} mL</b></dd></dl><p class="app-muted app-small">ABL = blood volume × (start − lowest) ÷ start. Haemoglobin works in place of haematocrit. In obesity (BMI 30 or more), blood volume per kg falls (Lemmens adjustment). A guide only: watch the patient, the surgery and the trend.</p>`;
    },
  },

  convert: {
    title: 'Percent, ratio and mg/mL', group: 'dosing',
    summary: '1% = 10 mg/mL; 1:1000 = 1 mg/mL. Convert either way.',
    form: p => `<div class="mo-fields">${field(`${p}pc`, 'Percent strength', '%', '', 'min="0" step="any"')}${field(`${p}r`, 'Ratio 1 in', '', '', 'min="1" step="any"')}</div>`,
    calc: (h, p) => {
      const pc = num(h.querySelector(`#${p}pc`).value), r = num(h.querySelector(`#${p}r`).value);
      const lines = [];
      if (pc != null) lines.push(`<dt>${fmt(pc)}%</dt><dd><b>${fmt(C.percentToMgMl(pc))} mg/mL</b></dd>`);
      if (r != null) { const m = C.ratioToMgMl(r); lines.push(`<dt>1:${r.toLocaleString('en-GB')}</dt><dd><b>${fmt(m)} mg/mL</b> = ${fmt(m * 1000)} mcg/mL</dd>`); }
      return `${lines.length ? `<dl class="result">${lines.join('')}</dl>` : ''}<table class="mini"><caption>Worth knowing</caption><tbody>
        <tr><th scope="row">Lignocaine 1%</th><td>10 mg/mL</td></tr><tr><th scope="row">Lignocaine 2%</th><td>20 mg/mL</td></tr>
        <tr><th scope="row">Bupivacaine 0.5%</th><td>5 mg/mL</td></tr><tr><th scope="row">Ropivacaine 0.75%</th><td>7.5 mg/mL</td></tr>
        <tr><th scope="row">Adrenaline 1:1000</th><td>1 mg/mL</td></tr><tr><th scope="row">Adrenaline 1:10,000</th><td>100 mcg/mL</td></tr>
        <tr><th scope="row">Adrenaline 1:200,000</th><td>5 mcg/mL</td></tr></tbody></table>`;
    },
  },

  stopbang: {
    title: 'STOP-BANG', group: 'scores',
    summary: 'Screening for obstructive sleep apnoea before surgery.',
    form: p => ticks(`${p}i`, 'STOP-BANG: tick each one that applies', [['snore', '**S**nore loudly (heard through a closed door)'], ['tired', '**T**ired, fatigued or sleepy in the day'], ['observed', '**O**bserved to stop breathing or choke in sleep'], ['pressure', 'High blood **p**ressure, treated or not'], ['bmi', '**B**MI over 35'], ['age', '**A**ge over 50'], ['neck', '**N**eck circumference over 40 cm'], ['male', 'Male sex (**g**ender)']]),
    calc: (h, p) => {
      const r = C.stopBang(checked(h, `${p}i`));
      return `<p class="score-line"><b>${r.score} of 8</b>: <span class="band ${r.band}">${r.band} risk</span> of moderate to severe sleep apnoea</p><p class="app-muted app-small">0–2 low, 3–4 intermediate, 5–8 high. Also high if 2 or more of the first four plus male, BMI over 35 or a large neck. Asian patients often develop sleep apnoea at lower BMIs (around 27.5–30) than the standard 35 cut-off. Tell your consultant about intermediate or high scores.</p>`;
    },
  },

  apfel: {
    title: 'PONV risk (Apfel)', group: 'scores',
    summary: 'Simplified risk of nausea and vomiting after a general anaesthetic.',
    form: p => ticks(`${p}i`, 'PONV risk factors: tick each one that applies', [['female', 'Female'], ['nonSmoker', 'Non-smoker'], ['history', 'Past PONV or motion sickness'], ['opioids', 'Opioids likely after surgery']]),
    calc: (h, p) => {
      const r = C.apfel(checked(h, `${p}i`));
      return `<p class="score-line"><b>${r.score} of 4</b>: about <b>${r.risk}%</b> risk of PONV</p><p class="app-muted app-small">Risk with 0, 1, 2, 3, 4 factors: 10, 21, 39, 61, 79%. More factors, more prevention: see [PONV](#/learn/pacu/ponv).</p>`;
    },
  },

  rcri: {
    title: 'Revised Cardiac Risk Index', group: 'scores',
    summary: 'Six-item estimate of heart complications after non-cardiac surgery.',
    form: p => ticks(`${p}i`, 'Cardiac risk factors: tick each one that applies', [['surgery', 'High-risk surgery: inside the chest or abdomen, or vascular above the groin'], ['ihd', 'Ischaemic heart disease'], ['hf', 'Heart failure'], ['cvd', 'Stroke or TIA'], ['insulin', 'Diabetes treated with insulin'], ['creatinine', 'Creatinine over `177 µmol/L`']]),
    calc: (h, p) => {
      const r = C.rcri(checked(h, `${p}i`));
      return `<p class="score-line"><b>${r.score} point${r.score === 1 ? '' : 's'}</b>: about <b>${r.risk}%</b> risk of heart attack, cardiac arrest or death within 30 days</p><p class="app-muted app-small">Risks by points (0, 1, 2, 3 or more): 3.9, 6.0, 10.1, 15%. A score of 1 or more, or poor effort tolerance, is worth a word with your consultant.</p>`;
    },
  },

  aldrete: {
    title: 'PACU discharge score (modified Aldrete)', group: 'scores',
    summary: 'Five signs scored 0–2; ready for the ward at 9 or more.',
    form: p => ALDRETE.map(([k, t, o]) => seg(`${p}${k}`, t, o.map((x, i) => [i, `${i}: ${x}`]), null, true)).join(''),
    calc: (h, p) => {
      const r = C.aldrete(Object.fromEntries(ALDRETE.map(([k]) => [k, val(h, `${p}${k}`) == null ? null : +val(h, `${p}${k}`)])));
      if (!r.complete) return '<p class="app-muted">Score all five.</p>';
      return `<p class="score-line"><b>${r.score} of 10</b>: ${r.ready ? '<span class="band low">meets the score for discharge</span>' : '<span class="band high">not ready</span>'}</p><p class="app-muted app-small">Also needed: pain and nausea controlled, no bleeding, the anaesthetic chart and orders complete, and at least 30 minutes in PACU. The score is one part of the decision, not all of it.</p>`;
    },
  },

  paeds: {
    title: "Children's quick sheet", group: 'dosing',
    summary: 'Weight estimate, tube and airway sizes and key doses by age.',
    form: p => `<div class="mo-fields">${field(`${p}y`, 'Age', 'years', '', 'min="1" max="14" step="1"')}${field(`${p}m`, 'or age under 1', 'months', '', 'min="0" max="11" step="1"')}</div>${field(`${p}w`, 'Weight if known', 'kg', '', 'min="0.5" max="80" step="0.1"')}`,
    calc: (h, p) => {
      const years = num(h.querySelector(`#${p}y`).value), months = num(h.querySelector(`#${p}m`).value);
      const known = num(h.querySelector(`#${p}w`).value);
      const est = C.paedsWeight({ months, years });
      const w = known ?? est;
      const t = C.paedsTubeGuide({ years, months });
      const tubeRow = t ? `<dt>Tracheal tube</dt><dd>cuffed <b>${esc(t.cuffed)}</b> mm, uncuffed ${esc(t.uncuffed)} mm; oral length about <b>${esc(t.oral)} cm</b> at the lips${t.note ? ` <span class="app-muted">(${esc(t.note)})</span>` : ''} <span class="app-muted">(have 0.5 mm above and below ready)</span></dd>` : '';
      if (!C.okNum(w, 0.5, 80)) {
        if (years != null && years > 12) return `${tubeRow ? `<dl class="result">${tubeRow}</dl>` : ''}<p class="warn-text">Over 12 years: weigh the patient for weight-based doses (APLS weight formulas stop at 12 years).</p>`;
        return '<p class="app-muted">Enter the age or the weight.</p>';
      }
      // per-kg dose with an adult ceiling: "10 mcg/kg = 150 mcg" or "= 1 mg (adult maximum)"
      const kg = (x, cap, unit) => { const v = x * w; return cap != null && v > cap ? `${fmt(cap)} ${unit} (adult maximum)` : `${fmt(v)} ${unit}`; };
      const adrMcg = Math.min(10 * w, 1000);
      const adrMl = adrMcg / 100; // 1:10,000 = 100 mcg/mL
      const imAnaph = years >= 1
        ? (years > 12 ? '500 mcg (0.5 mL; 300 mcg if small or prepubertal)' : years >= 6 ? '300 mcg (0.3 mL)' : '150 mcg (0.15 mL)')
        : months != null ? (months < 6 ? '100–150 mcg (0.1–0.15 mL)' : '150 mcg (0.15 mL)')
          : 'Under 6 mo: 100–150 mcg; 6 mo–6 y: 150 mcg; 6–12 y: 300 mcg; >12 y: 500 mcg (300 mcg if small or prepubertal)';
      let pcmIvMg, pcmIvNote;
      if (w <= 10) {
        pcmIvMg = 7.5 * w;
        pcmIvNote = '7.5 mg/kg (max 30 mg/kg/day up to 10 kg; term newborns/infants — consult senior in preterm)';
      } else if (w <= 33) {
        pcmIvMg = 15 * w;
        pcmIvNote = '15 mg/kg (max 60 mg/kg/day, up to 2 g/day)';
      } else if (w <= 50) {
        pcmIvMg = 15 * w;
        pcmIvNote = '15 mg/kg (max 60 mg/kg/day, up to 3 g/day)';
      } else {
        pcmIvMg = 1000;
        pcmIvNote = '1 g per dose over 50 kg (max 4 g/day; 3 g/day with risk factors)';
      }
      return `<dl class="result"><dt>Weight</dt><dd><b>${fmt(w)} kg</b>${known == null ? ' <span class="app-muted">estimated</span>' : ''}</dd>
        ${tubeRow}
        <dt>LMA size</dt><dd><b>${C.lmaSize(w)}</b></dd>
        <dt>Maintenance</dt><dd>${fmt(C.maintenance421(w))} mL/h</dd></dl>
        <table class="mini"><caption>Doses for ${fmt(w)} kg</caption><tbody>
        <tr><th scope="row">Adrenaline (cardiac arrest)</th><td>10 mcg/kg = <b>${kg(10, 1000, 'mcg')}</b> (${fmt(adrMl)} mL of 1:10,000)</td></tr>
        <tr><th scope="row">Adrenaline IM (anaphylaxis)</th><td><b>${imAnaph}</b> of 1:1,000 IM</td></tr>
        <tr><th scope="row">Atropine</th><td>20 mcg/kg = <b>${kg(20, 600, 'mcg')}</b></td></tr>
        <tr><th scope="row">Suxamethonium</th><td>2 mg/kg = <b>${kg(2, 150, 'mg')}</b></td></tr>
        <tr><th scope="row">Fluid bolus</th><td>10 mL/kg = <b>${kg(10, 500, 'mL')}</b> balanced crystalloid</td></tr>
        <tr><th scope="row">Glucose for low sugar</th><td>2 mL/kg of 10% = <b>${kg(2, 200, 'mL')}</b></td></tr>
        <tr><th scope="row">Defibrillation</th><td>4 J/kg = <b>${kg(4, 200, 'J')}</b></td></tr>
        <tr><th scope="row">Paracetamol IV</th><td>${pcmIvNote} = <b>${fmt(pcmIvMg)} mg</b> (${fmt(pcmIvMg / 10)} mL of 10 mg/mL)</td></tr>
        <tr><th scope="row">Paracetamol oral</th><td>15 mg/kg = <b>${kg(15, 1000, 'mg')}</b> (max 60 mg/kg/day)</td></tr></tbody></table>
        <p class="app-muted app-small">Weight estimate (APLS): under 1 year (0.5 × months) + 4; 1–5 years (2 × age) + 8; 6–12 years (3 × age) + 7. Weigh the child whenever you can. Children are anaesthetised with a consultant: use this to prepare and to check.</p>`;
    },
  },

  premed: {
    title: 'Premed summary', group: 'builders',
    summary: 'Turn your pre-op review into a short summary to tell your consultant.',
    form: p => `<p class="app-muted app-small">Do not type names or record numbers here. Nothing is saved.</p>
      ${PREMED.map(([k, t, ph]) => `<label class="app-field" for="${p}${k}"><span class="app-field-label">${t}</span><textarea class="app-input" id="${p}${k}" rows="${k === 'pmh' || k === 'plan' ? 3 : 1}" placeholder="${esc(ph)}"></textarea></label>`).join('')}`,
    calc: (h, p) => builderOut(h, p, PREMED),
  },

  handover: {
    title: 'PACU handover', group: 'builders',
    summary: 'The handover to the PACU team, in the order they expect it.',
    form: p => `<p class="app-muted app-small">Do not type names or record numbers here. Nothing is saved.</p>
      ${HANDOVER.map(([k, t, ph]) => `<label class="app-field" for="${p}${k}"><span class="app-field-label">${t}</span><textarea class="app-input" id="${p}${k}" rows="1" placeholder="${esc(ph)}"></textarea></label>`).join('')}`,
    calc: (h, p) => builderOut(h, p, HANDOVER),
  },
};

const ALDRETE = [
  ['activity', 'Activity', ['moves no limbs', 'moves 2 limbs', 'moves 4 limbs']],
  ['breathing', 'Breathing', ['apnoeic', 'shallow or limited', 'deep breaths and coughs']],
  ['circulation', 'Blood pressure', ['over 50% from baseline', '20–50% from baseline', 'within 20% of baseline']],
  ['consciousness', 'Consciousness', ['not responding', 'rousable to voice', 'fully awake']],
  ['spo2', 'Oxygen saturation', ['under 90% with oxygen', 'over 90% with oxygen', 'over 92% on room air']],
];

/** Infusions offered by the infusion tool: the drug's `infusionConc` (or `conc`) in drugs.js is the standard strength. */
export const INFUSIONS = [
  { id: 'noradrenaline', unit: 'mcg/kg/min', range: [0.01, 0.2] },
  { id: 'adrenaline', unit: 'mcg/kg/min', range: [0.01, 0.2] },
  { id: 'vasopressin', unit: 'U/h', range: [0.6, 2.4] },
  { id: 'dexmedetomidine', unit: 'mcg/kg/h', range: [0.2, 0.7] },
  { id: 'phenylephrine', unit: 'mcg/min', range: [10, 100], note: 'Phenylephrine infusions are made up by pharmacy or as your consultant asks: check the strength on the syringe.' },
];

const PREMED = [
  ['who', 'Patient', '68-year-old man, 82 kg'],
  ['op', 'Operation and surgeon', 'Laparoscopic cholecystectomy, first case'],
  ['asa', 'ASA', 'ASA 3'],
  ['pmh', 'Problems that matter', 'Hypertension, type 2 diabetes on insulin, OSA on CPAP'],
  ['meds', 'Medicines and allergies', 'Amlodipine, insulin glargine; NKDA'],
  ['airway', 'Airway', 'Mallampati 3, mouth opening 3 fingers, full neck movement'],
  ['ix', 'Results', 'Hb 13.2, K 4.1, creatinine 98, HbA1c 7.9%, ECG sinus rhythm'],
  ['fast', 'Fasting', 'Light meal at 02:00; clear fluids until 06:30'],
  ['plan', 'Plan and issues to flag', 'GA with ETT; insulin plan; CPAP to bring; ward bed after PACU'],
];
const HANDOVER = [
  ['who', 'Patient', '30-year-old man, NKDA, ASA 2 (smoker, BMI 33)'],
  ['op', 'Operation', 'Right ankle ORIF'],
  ['anaes', 'Anaesthetic', 'GA with LMA, popliteal sciatic block'],
  ['analg', 'Pain relief given', 'IV paracetamol, parecoxib, morphine 5 mg'],
  ['ae', 'Antiemetics', 'Dexamethasone and ondansetron'],
  ['fluids', 'Fluids and losses', '1.5 L Hartmann’s; minimal blood loss'],
  ['issues', 'Problems during the case', 'None'],
  ['watch', 'What to watch for', 'Block wearing off overnight: start oral analgesia'],
  ['dispo', 'Where next', 'General ward'],
];

function builderOut(h, p, fields) {
  const lines = fields.map(([k, t]) => [t, h.querySelector(`#${p}${k}`).value.trim()]).filter(([, v]) => v);
  if (!lines.length) return '<p class="app-muted">Fill in what you know; the summary builds here.</p>';
  const text = lines.map(([t, v]) => `${t}: ${v}`).join('\n');
  return `<pre class="built" id="${p}text">${esc(text)}</pre><div class="app-btn-row"><button type="button" class="app-btn app-btn--outline app-btn--compact" data-copy="${p}text">Copy</button></div>`;
}

/** Draw a tool into host. */
export function mountTool(host, id) {
  const t = TOOLS[id];
  if (!t) { host.innerHTML = ''; return; }
  const p = `t${++seq}-`;
  host.innerHTML = `<form class="tool" novalidate data-toolid="${esc(id)}" onsubmit="return false">${t.form(p)}${out('')}</form>`;
  const form = host.querySelector('form'), o = host.querySelector('.tool-out');
  const run = ev => { try { o.innerHTML = md2(t.calc(form, p, ev)); } catch (e) { o.innerHTML = '<p class="err">Could not work this out.</p>'; console.error(e); } };
  form.addEventListener('input', run);
  form.addEventListener('change', run);
  form.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    const text = form.querySelector('#' + b.dataset.copy)?.textContent || '';
    try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch { b.textContent = 'Select and copy'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 2000);
  });
  run();
}

// tool results may contain [words](#/route) links written in plain strings: render those, leave the HTML alone
function md2(html) {
  return html.replace(/\[([^\]]+)\]\((#\/[^)\s]+)\)/g, (_, w, href) => `<a href="${esc(href)}">${w}</a>`);
}

export const TOOL_GROUPS = { dosing: 'Doses and weights', fluids: 'Fluids and blood', scores: 'Scores', builders: 'Summaries to copy' };
export { weightsNow };
