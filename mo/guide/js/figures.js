// Drawings and illustrations used by `figure` blocks (CONTENT.md, "FIGURES").
// Diagrams/charts (`drug-drawers`, `syringe-labels`, `tof`, `capnography`) are inline SVGs (viewBox 360 wide,
// role="img", <title> and <desc>). Anatomical and equipment figures (`mallampati`, `airway-tests`, `circle-system`,
// `lma`) are static illustration files under `img/` with alt text and dimensions.

const INK = '#272722';
const MUTED = '#55534d';
const WINE = '#633d3c';
const LINE = '#d7d2c8';
const PAPER = '#f7f5ef';
const INSET = '#eee9df';
const STRONG = '#8f8574';

const svg = (h, title, desc, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ${h}" width="100%" role="img" font-family="NTF Sans, Inter, sans-serif" font-size="13" fill="${INK}"><title>${title}</title><desc>${desc}</desc>${body}</svg>`;

// ------------------------------------------------------------------------------------------------ Drug trolley

function drawer(n, y, h, title, lines, tag) {
  const body = lines.map((l, i) => `<text x="66" y="${y + 40 + i * 17}" fill="#504e47">${l}</text>`).join('');
  const flag = tag ? `<rect x="244" y="${y + 9}" width="74" height="18" rx="9" fill="#fbe3c4" stroke="#c98a2e" stroke-width="1"/><text x="281" y="${y + 22}" text-anchor="middle" font-size="12" font-weight="600" fill="#6b4300">${tag}</text>` : `<rect x="274" y="${y + 12}" width="44" height="7" rx="3.5" fill="${STRONG}"/>`;
  return `<rect x="30" y="${y}" width="300" height="${h}" rx="3" fill="${INSET}" stroke="${STRONG}" stroke-width="1.2"/>
<circle cx="47" cy="${y + 18}" r="10" fill="${WINE}"/><text x="47" y="${y + 22.5}" text-anchor="middle" font-size="13" font-weight="600" fill="${PAPER}">${n}</text>
<text x="66" y="${y + 22}" font-size="14" font-weight="600">${title}</text>${body}${flag}`;
}

const drugDrawers = svg(440, 'The anaesthetic drug trolley and its five drawers',
  'A trolley with five drawers. Top drawer: common drugs such as propofol, antiemetics and reversal agents. Second drawer: antibiotics, lignocaine 1% and high-alert drugs, the blood pressure uppers and downers. Third drawer: potassium chloride 10 mmol, salbutamol and paracetamol. Fourth drawer: IV set-up items, infusion tubing, three-way taps and 50 mL syringes for TIVA. Last drawer: Bair Hugger forced-air warmer, tourniquet, drug trays and sevoflurane liquid.',
  `<rect x="18" y="14" width="324" height="12" rx="3" fill="${LINE}" stroke="${STRONG}" stroke-width="1.2"/>
<rect x="24" y="26" width="312" height="392" fill="#e2ddd2" stroke="${STRONG}" stroke-width="1.2"/>
${drawer(1, 32, 64, 'Top drawer', ['Common drugs: propofol,', 'antiemetics, reversal agents'])}
${drawer(2, 102, 64, 'Second drawer', ['Antibiotics, lignocaine 1%,', 'BP “uppers and downers”'], 'High-alert')}
${drawer(3, 172, 64, 'Third drawer', ['KCl 10 mmol, salbutamol,', 'paracetamol'], 'High-alert')}
${drawer(4, 242, 82, 'Fourth drawer', ['IV set-up: infusion tubing,', '3-way taps, 50 mL syringes', 'for TIVA'])}
${drawer(5, 330, 82, 'Last drawer', ['Bair Hugger (forced-air', 'warmer), tourniquet, drug', 'trays, sevoflurane liquid'])}
<circle cx="56" cy="428" r="8" fill="${MUTED}"/><circle cx="304" cy="428" r="8" fill="${MUTED}"/>`);

// ------------------------------------------------------------------------------------------------ Syringe labels

const LABEL_ROWS = [
  ['#ffe14d', 'PROPOFOL', 'Induction agents', 'propofol, ketamine'],
  ['#ff8a1f', 'MIDAZOLAM', 'Benzodiazepines', 'midazolam'],
  ['url(#sl-bza)', 'FLUMAZENIL', 'Benzo antagonists', 'flumazenil'],
  ['#6cc4ea', 'FENTANYL', 'Opioids', 'fentanyl, morphine'],
  ['url(#sl-opa)', 'NALOXONE', 'Opioid antagonists', 'naloxone'],
  ['#ff5a5f', 'ROCURONIUM', 'Muscle relaxants', 'rocuronium, atracurium'],
  ['sux', 'SUXAMETHONIUM', 'Depolarising relaxant', 'suxamethonium (black band)'],
  ['url(#sl-rev)', 'NEOSTIGMINE', 'Relaxant reversal', 'neostigmine, sugammadex'],
  ['#9fd25b', 'GLYCOPYRROLATE', 'Anticholinergics', 'atropine, glycopyrrolate'],
  ['#d7bde2', 'PHENYLEPHRINE', 'Vasopressors', 'phenylephrine, ephedrine'],
  ['url(#sl-hyp)', 'LABETALOL', 'Hypotensive agents', 'labetalol, GTN'],
  ['#b5ab95', 'BUPIVACAINE', 'Local anaesthetics', 'lignocaine, bupivacaine'],
  ['#f4c3a5', 'ONDANSETRON', 'Antiemetics', 'ondansetron'],
  ['#ffffff', 'CEFAZOLIN', 'Other drugs (white)', 'antibiotics, steroids'],
];

const syringeLabels = svg(516, 'Syringe label colours by drug class (ISO 26825)',
  'Fourteen syringe labels. Yellow: induction agents. Orange: benzodiazepines. Orange and white stripes: benzodiazepine antagonists (flumazenil). Blue: opioids. Blue and white stripes: opioid antagonists (naloxone). Fluorescent red: muscle relaxants; suxamethonium has a black band with white letters on red. Red and white stripes: muscle relaxant reversal. Green: anticholinergics. Violet: vasopressors. Violet and white stripes: hypotensive agents. Grey: local anaesthetics. Salmon: antiemetics. White: other drugs.',
  `<defs>
<pattern id="sl-bza" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fff"/><rect width="5" height="10" fill="#ff8a1f"/></pattern>
<pattern id="sl-opa" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fff"/><rect width="5" height="10" fill="#6cc4ea"/></pattern>
<pattern id="sl-rev" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fff"/><rect width="5" height="10" fill="#ff5a5f"/></pattern>
<pattern id="sl-hyp" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fff"/><rect width="5" height="10" fill="#b48ac7"/></pattern>
</defs>
${LABEL_ROWS.map(([fill, drug, cls, eg], i) => {
    const y = 6 + i * 36;
    if (fill === 'sux') {
      return `<rect x="6" y="${y + 2}" width="150" height="26" rx="3" fill="#ff5a5f" stroke="${STRONG}" stroke-width="1"/><rect x="6" y="${y + 2}" width="150" height="19" rx="3" fill="#1d1f1c"/><text x="14" y="${y + 16}" font-size="12" font-weight="700" fill="#ffffff">${drug}</text>
<text x="168" y="${y + 13}" font-weight="600">${cls}</text><text x="168" y="${y + 28}" font-size="12" fill="${MUTED}">${eg}</text>`;
    }
    const striped = fill.startsWith('url');
    const name = striped
      ? `<rect x="12" y="${y + 6}" width="${drug.length * 8.6 + 10}" height="18" fill="#fff"/><text x="17" y="${y + 19.5}" font-size="12.5" font-weight="700">${drug}</text>`
      : `<text x="14" y="${y + 19.5}" font-size="12.5" font-weight="700">${drug}</text>`;
    return `<rect x="6" y="${y + 2}" width="150" height="26" rx="3" fill="${fill}" stroke="${STRONG}" stroke-width="1"/>${name}
<text x="168" y="${y + 13}" font-weight="600">${cls}</text><text x="168" y="${y + 28}" font-size="12" fill="${MUTED}">${eg}</text>`;
  }).join('\n')}`);

// ------------------------------------------------------------------------------------------------ Train-of-four

function tofPanel(x, y, hs, title, detail) {
  const xs = [26, 60, 94, 128];
  const ghosts = xs.map(bx => `<rect x="${bx}" y="26" width="26" height="74" fill="none" stroke="${LINE}" stroke-width="1.2" stroke-dasharray="3 3"/>`).join('');
  const bars = xs.map((bx, i) => (hs[i] ? `<rect x="${bx}" y="${100 - hs[i]}" width="26" height="${hs[i]}" fill="${WINE}"/>` : '')).join('');
  const labels = xs.map((bx, i) => `<text x="${bx + 13}" y="117" text-anchor="middle" font-size="12" fill="${MUTED}">T${i + 1}</text>`).join('');
  return `<g transform="translate(${x} ${y})">${ghosts}${bars}<path d="M 16 100 H 164" stroke="${INK}" stroke-width="1.5"/>${labels}
<text x="90" y="139" text-anchor="middle" font-size="14" font-weight="600" fill="${WINE}">${title}</text>
<text x="90" y="156" text-anchor="middle" fill="#504e47">${detail}</text></g>`;
}

const tof = svg(444, 'Train-of-four patterns',
  'Four bar charts of the four twitches. No block: four equal twitches, ratio 1.0. Fade: four twitches getting smaller, the fourth half the first, ratio 0.5. TOF count 2: only two small twitches, a moderate block. Count 0: no twitches, a deep block, or an intense block if the post-tetanic count is 0 too. A TOF ratio of at least 0.9 means recovery is enough to wake and extubate; fade cannot be seen or felt once the ratio is above about 0.4, so measure it.',
  `<text x="180" y="16" text-anchor="middle" fill="${MUTED}">Four stimuli 0.5 s apart: each bar is a twitch</text>
${tofPanel(0, 26, [74, 74, 74, 74], 'No block', 'count 4, TOFR 1.0')}
${tofPanel(180, 26, [74, 61, 48, 37], 'Fade', 'count 4, TOFR 0.5')}
${tofPanel(0, 190, [15, 6, 0, 0], 'TOF count 2', 'moderate block')}
${tofPanel(180, 190, [0, 0, 0, 0], 'No twitches', 'count 0: deep or intense')}
<rect x="0" y="362" width="360" height="80" fill="${INSET}"/>
<text x="10" y="383" font-weight="600">TOF ratio (TOFR) = T4 ÷ T1</text>
<text x="10" y="400">TOFR ≥ 0.9 before you wake and extubate.</text>
<text x="10" y="417" fill="#504e47">You can’t see or feel fade once TOFR is above</text>
<text x="10" y="433" fill="#504e47">about 0.4: no fade by eye does not mean 0.9.</text>`);

// ------------------------------------------------------------------------------------------------ Capnography

const MON = '#1d1f1c';      // monitor background
const CO2 = '#f5d33f';      // capnograph trace (yellow, as on the monitor)
const MON_TEXT = '#e9e5da';

function capPanel(x, y, title, d, lines, extra = '') {
  return `<g transform="translate(${x} ${y})">
<text x="0" y="14" font-weight="600">${title}</text>
<rect x="0" y="22" width="176" height="62" rx="4" fill="${MON}"/>${extra}
<path d="${d}" fill="none" stroke="${CO2}" stroke-width="2.2" stroke-linejoin="round"/>
${lines.map((l, i) => `<text x="0" y="${102 + i * 15}" font-size="12" fill="#504e47">${l}</text>`).join('')}
</g>`;
}

const capnography = svg(540, 'Capnograph shapes, normal and abnormal',
  'A normal capnograph: a flat zero baseline (phase I), a steep upstroke (phase II), a nearly flat alveolar plateau (phase III) whose end value is the end-tidal CO2, then a steep downstroke (phase 0) as the next breath comes in. Abnormal shapes: a shark fin with a slow sloping upstroke from obstruction such as bronchospasm or a partly blocked tube; a sudden loss of the trace to zero from disconnection, a tube out or in the oesophagus, or a blocked tube; a baseline that rises breath by breath from rebreathing (an exhausted absorber or a one-way valve stuck open); and a curare cleft, a notch in the plateau when the patient starts to breathe against the ventilator.',
  `<rect x="0" y="4" width="360" height="146" rx="6" fill="${MON}"/>
<text x="10" y="22" font-size="12" fill="#bdb8ad">CO2 mmHg</text>
<path d="M 36 54 H 352" stroke="#4a4a44" stroke-width="1" stroke-dasharray="3 3"/>
<text x="30" y="58" text-anchor="end" font-size="12" fill="#bdb8ad">40</text>
<text x="30" y="132" text-anchor="end" font-size="12" fill="#bdb8ad">0</text>
<path d="M 40 128 L 70 128 C 74 128 76 70 86 64 L 150 57 L 158 128 L 212 128 C 216 128 218 70 228 64 L 292 57 L 300 128 L 350 128" fill="none" stroke="${CO2}" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="150" cy="57" r="4" fill="#fff"/>
<text x="157" y="46" font-size="12" font-weight="600" fill="#fff">EtCO2</text>
<text x="118" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="${MON_TEXT}">III</text>
<text x="70" y="100" text-anchor="end" font-size="13" font-weight="700" fill="${MON_TEXT}">II</text>
<text x="162" y="100" font-size="13" font-weight="700" fill="${MON_TEXT}">0</text>
<text x="185" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="${MON_TEXT}">I</text>
<g font-size="13">
<text x="4" y="172" font-weight="700" fill="${WINE}">I</text><text x="32" y="172">Baseline: dead-space gas, no CO2</text>
<text x="4" y="189" font-weight="700" fill="${WINE}">II</text><text x="32" y="189">Upstroke: alveolar gas arrives</text>
<text x="4" y="206" font-weight="700" fill="${WINE}">III</text><text x="32" y="206">Plateau: alveolar gas. Its end value is</text>
<text x="32" y="222">EtCO2, normally 35–45 mmHg</text>
<text x="4" y="239" font-weight="700" fill="${WINE}">0</text><text x="32" y="239">Downstroke: the next breath in</text>
</g>
<path d="M 0 250 H 360" stroke="${LINE}" stroke-width="1"/>
${capPanel(0, 258, 'Shark fin', 'M 6 76 L 16 76 C 22 52 40 42 70 38 L 74 76 L 92 76 C 98 52 116 42 146 38 L 150 76 L 170 76', ['Obstruction: bronchospasm,', 'COPD, kinked or partly', 'blocked tube'])}
${capPanel(184, 258, 'Sudden loss to zero', 'M 6 76 L 14 76 C 17 76 18 46 23 44 L 50 40 L 54 76 L 66 76 C 69 76 70 46 75 44 L 102 40 L 106 76 L 170 76', ['Disconnection, tube out or', 'oesophageal, blocked tube', 'or no circulation.'])}
${capPanel(0, 400, 'Rising baseline', 'M 6 76 L 12 76 C 15 76 16 48 21 46 L 46 43 L 50 70 L 62 70 C 65 70 66 42 71 40 L 96 37 L 100 64 L 112 64 C 115 64 116 36 121 34 L 146 31 L 150 58 L 170 58', ['Rebreathing CO2: exhausted', 'absorber or a one-way', 'valve stuck open'], `<path d="M 6 76 H 170" stroke="#6b6a64" stroke-width="1" stroke-dasharray="3 3"/>`)}
${capPanel(184, 400, 'Curare cleft', 'M 6 76 L 14 76 C 17 76 18 46 23 44 L 42 42 L 46 54 L 50 42 L 70 40 L 74 76 L 92 76 C 95 76 96 46 101 44 L 120 42 L 124 54 L 128 42 L 148 40 L 152 76 L 170 76', ['Patient breathing against', 'the ventilator: the block is', 'wearing off'])}`);

export const FIGURES = {
  mallampati: {
    caption: 'Mallampati classes I–IV: estimates tongue size relative to oral space. Class III and IV predict a harder laryngoscopy, though Mallampati alone misses many difficult airways—always combine it with mouth opening, TMD and neck movement.',
    src: 'img/mallampati.webp',
    alt: 'Mallampati classes I to IV showing four open mouths with the tongue out: Class I shows the soft palate, uvula, fauces and pillars; Class II hides the pillars; Class III shows only the soft palate and base of the uvula; Class IV shows only the hard palate.',
    width: 864,
    height: 1152,
  },
  'airway-tests': {
    caption: 'Three quick bedside tests: thyromental distance, mouth opening and neck extension. One poor result is a warning; several together make a difficult airway more likely.',
    src: 'img/airway-tests.webp',
    alt: 'Three bedside airway tests: thyromental distance from the chin tip to the thyroid notch with the head extended (normal at least 6 cm or 3 finger breadths), mouth opening between the incisors (normal at least 3 cm or 2 finger breadths), and atlanto-occipital neck extension (normal at least 35 degrees).',
    width: 864,
    height: 1152,
  },
  'drug-drawers': {
    caption: 'What is in each drawer of the anaesthetic drug trolley at NTFGH. The second drawer holds the high-alert blood pressure drugs; potassium chloride in the third drawer is a high-alert drug too: never give it as a bolus.',
    svg: drugDrawers,
  },
  'syringe-labels': {
    caption: 'Syringe label colours (ISO 26825) show the class of drug, never which drug. Always read the name.',
    svg: syringeLabels,
  },
  'circle-system': {
    caption: 'Fresh gas joins the circle, goes to the patient through the inspiratory valve and comes back through the expiratory valve. The Bag/Vent switch selects either the ventilator bellows or the reservoir bag and APL valve; the absorber removes CO2 so gas can recirculate.',
    src: 'img/circle-system.webp',
    alt: 'Schematic of an anaesthetic machine and circle breathing system: fresh gas flows from oxygen and air pipelines through flowmeters and a vaporiser into the circle between the CO2 absorber and the inspiratory valve. Compact side-by-side inspiratory and expiratory one-way dome valves connect to the inspiratory and expiratory corrugated limbs, Y-piece and patient. Exhaled gas returns through the expiratory valve to the CO2 absorber and a Bag/Vent selector switch that routes either to the ascending ventilator bellows or to the reservoir bag and APL valve with scavenging.',
    width: 1024,
    height: 1024,
  },
  tof: {
    caption: 'Train-of-four (TOF): the twitches fade, then disappear, as the block deepens. Aim for a measured TOF ratio of at least 0.9 before waking and extubation.',
    svg: tof,
  },
  capnography: {
    caption: 'A normal capnograph and four abnormal shapes. After intubation, a flat line means the tube is not in the trachea until proven otherwise.',
    svg: capnography,
  },
  lma: {
    caption: 'A supraglottic airway in place: the cuff sits over the larynx with its bowl facing the laryngeal opening, and its tip rests in the upper oesophageal sphincter.',
    src: 'img/lma.webp',
    alt: 'Sagittal cross-section of a supine adult head and neck with a laryngeal mask airway in place: the 15 mm connector and pilot balloon exit the mouth, the curved airway tube tracks along the hard and soft palate behind the tongue, the inflated elliptical cuff seals around the laryngeal inlet below the upright epiglottis, its distal tip wedges into the upper oesophageal sphincter sealing off the collapsed oesophagus, and airflow passes from the bowl into the trachea.',
    width: 990,
    height: 665,
  },
};
