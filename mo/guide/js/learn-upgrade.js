// Learn consolidation. A topic absent here kept its key and has no other predecessors.
// Include retained keys in merged groups so a partial read never completes a larger topic.
const sources = {
  'start/first-week': ['start/welcome', 'start/first-week', 'start/the-list', 'start/competencies', 'good/learning'],
  'start/good-practice': ['good/documentation', 'good/infection', 'good/incidents', 'good/green', 'good/wellbeing'],
  'preop/premeds': ['preop/premeds', 'preop/pec'],
  'preop/history-exam': ['preop/history', 'preop/airway'],
  'preop/investigations-asa': ['preop/investigations', 'preop/asa'],
  'setup/machine': ['setup/before-patient', 'setup/machine'],
  'setup/airway-kit': ['setup/airway-kit', 'setup/iv-lines'],
  'induction/ga-steps': ['induction/ga-steps', 'induction/preoxygenation'],
  'induction/mask-sga': ['induction/mask-ventilation', 'induction/sga'],
  'induction/rsi': ['induction/rsi', 'cases/ent-thyroid'],
  'maintenance/vigilance-depth': ['maintenance/vigilance', 'maintenance/depth', 'maintenance/ventilation'],
  'maintenance/fluids-blood': ['maintenance/fluids-blood', 'maintenance/blood'],
  'maintenance/nmb-reversal': ['maintenance/nmb', 'emergence/reversal'],
  'maintenance/temp-pos-abx': ['maintenance/temperature-positioning', 'maintenance/antibiotics'],
  'maintenance/intraop-problems': ['maintenance/problems-breathing', 'maintenance/problems-circulation', 'cases/laparoscopic', 'cases/hip-fracture', 'cases/joints'],
  'maintenance/emergence': ['emergence/end-of-case', 'emergence/emergence-problems'],
  'maintenance/handover': ['emergence/handover'],
  'pacu/pacu-job': ['pacu/pacu-job', 'pacu/discharge', 'pacu/day-surgery'],
  'pacu/analgesics': ['pacu/pain', 'pain-aps/analgesics', 'pain-aps/aps'],
  'pacu/pca-opioids': ['pain-aps/pca', 'pain-aps/opioid-tolerant'],
  'pacu/regional-pain': ['pain-aps/epidurals', 'pain-aps/after-blocks', 'pain-aps/pdph'],
  'regional/spinal-regional': ['regional/ra-role', 'regional/spinal-help', 'cases/urology'],
  'regional/la-safety': ['regional/la-safety', 'regional/block-contraindications'],
  'regional/mac-sedation': ['sedation/mac', 'sedation/sedation-drugs'],
  'patients/sick-patient': ['emergencies/sick-patient', 'cases/laparotomy'],
  'patients/transfers': ['emergencies/transfers'],
  'patients/obesity-osa': ['patients/obesity', 'patients/osa'],
  'patients/older-neuro': ['patients/older', 'patients/neuro'],
  'patients/cardiorespiratory': ['patients/heart', 'patients/lungs'],
  'patients/metabolic-organ': ['patients/diabetes', 'patients/kidney-liver'],
};

const destinations = new Map([
  ['emergence', 'maintenance'], ['pain-aps', 'pacu'], ['sedation', 'regional'],
  ['cases', 'maintenance'], ['good', 'start'],
  ['start/calling-for-help', 'start/duties'],
  ['regional/eye-cases', 'regional/mac-sedation'], ['sedation/eye-cases', 'regional/mac-sedation'],
  ['cases/eye-ortho-day', 'regional/mac-sedation'],
]);
for (const [key, old] of Object.entries(sources)) {
  for (const from of old) destinations.set(from, key);
}

export const learnKey = key => destinations.get(key) ?? key;

export function migrateRead(read, version = 0) {
  const result = { ...read };
  for (const key of ['patients/children-pregnancy', 'patients/children', 'patients/pregnancy', 'cases/gynae-breast']) delete result[key];
  // Replaying the original merges would erase completed topics that kept their key.
  if (version >= 2) return result;
  for (const [key, old] of Object.entries(sources)) {
    for (const from of old) delete result[from];
    if (old.every(from => read[from])) result[key] = old.map(from => read[from]).sort().at(-1);
  }
  return result;
}
