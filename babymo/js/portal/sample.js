// MADE-UP SAMPLE DATA for demo mode (?demo). None of this is real form wording, a real case or a real person.
// The real forms and cases are loaded into Firestore by the owner, outside this repo (NOTES.md).

const steps = (p, texts) => texts.map((text, i) => ({ id: `${p}${i + 1}`, text }));
const AREAS = Array.from({ length: 10 }, (_, i) => `Sample feedback area ${i + 1}`);
const LEVELS = ['Sample level one: needs someone alongside', 'Sample level two: needs someone nearby', 'Sample level three: can manage alone'];

const dops = (n, extra = {}) => ({
  id: `sample-dops-${n}`, kind: 'dops', order: n, title: `Sample DOPS ${n}`,
  intro: 'A made-up checklist for trying the app. It is not a real assessment form.',
  groups: [
    { id: 'before', title: 'Before the practice task', steps: steps('b', ['Made-up step: says what the practice task is', 'Made-up step: lays out the practice kit']) },
    { id: 'during', title: 'During the practice task', steps: steps('d', ['Made-up step: works in a sensible order', 'Made-up step: keeps the practice area tidy', 'Made-up step: asks for help when stuck']) },
  ],
  ratings: [{ id: 'r1', text: 'Sample rating: preparation' }, { id: 'r2', text: 'Sample rating: handling' }],
  entrustment: { levels: LEVELS },
  feedback: AREAS,
  ...extra,
});

const ZIGZAG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPAAAABQAQAAAAAPMsXRAAAB3ElEQVR42u3WMW7bMBgF4CciSJfEyVYgFSAjZyjQ0eo9eoCOuYG9deQVcgyPKjIoY25QA9bYodKkQdHrQJH/owp06tZosagf1Pc/khBcEH+7HN7Kb+V/XP4pz9jIfbi+066pSrdxdiuzp69/zC73Nrs/r2fzXrzhet3a/Plk5e7qEG8vFu5wa+XnT83K7tmaXfFmZQ8obcIWx5XdYZPKc4271cs9x/TukTZA5KYUvKcNXORc6nYA3GNmzzWKFLwDiofMHkn6+HJP8imze9KCV8sDswcgBecWwLvM7oAUfK4BXNRqe1rWMQnJrmhZA/tNbG6BFHwAAHwRe66BFLwDpBPjPOVn3JsduJbS1LwzO3ClxQaKF7OVm5fER7O9BI7xz2YHLgSPq/0r2QsXgg9LonCYnXEheBc34zHao2x0vu2EcK3sxTJywpXWBxAOsxNuI7GB99H2stN23KfdYkdu2lsfy2MnnGusDwAPwU5ccbI+AHwMtnFeYgcHyrUSO5wIp1wpsYHLBnDKbST2sgfKjdJHOMxQbtr3Wj6TTjnXDPq9vQaccsWp0/LVAcg47/Xl847QVWZbaZk3dLrK+LDNPvZHOF1lbOqsfAfoKuexyZHgDxm/5uVXFv/p/5bffvEYvHghge8AAAAASUVORK5CYII=';   // a zigzag line, drawn for this sample

export const SAMPLE_FORMS = [
  dops(1, {
    groups: [
      { id: 'before', title: 'Before the practice task', steps: steps('b', ['Made-up step: says what the practice task is', 'Made-up step: lays out the practice kit']) },
      { id: 'after', title: 'Where the mannequin goes next', either: [
        { id: 'a', label: 'Practice room A', steps: steps('a', ['Made-up step: tells room A what was done', 'Made-up step: labels the practice kit for room A']) },
        { id: 'b', label: 'Practice room B', steps: steps('z', ['Made-up step: tells room B what was done', 'Made-up step: books a trolley to room B']) },
      ] },
    ],
  }),
  dops(2, { score: {} }),   // no band limits given: plain numbers
  dops(3),
  dops(4),
  {
    id: 'sample-minicex', kind: 'minicex', order: 5, title: 'Sample Mini-CEX',
    intro: 'A made-up checklist for trying the app. It is not a real assessment form.',
    groups: [],   // no checklist: a score and feedback areas only
    entrustment: { levels: LEVELS },
    // made-up limits, only to show how a form's own limits are used
    score: { bands: [{ label: 'Fail', min: 1, max: 3 }, { label: 'Borderline', min: 4, max: 4 }, { label: 'Good', min: 5, max: 7 }, { label: 'Very Good', min: 8, max: 9 }] },
    feedback: AREAS.map((name, i) => ({ name, hint: `Made-up description of area ${i + 1}` })),
  },
  ...['The missing practice kit', 'Two bookings, one mannequin', 'The alarm that would not stop', 'A change of practice room', 'The handover nobody heard'].map((title, i) => ({
    id: `sample-cbd-${i + 1}`, kind: 'cbd', order: i + 1, title: `Sample case ${i + 1}: ${title}`,
    story: `This is a made-up story for trying the app. A practice mannequin is due for a pretend session, and something does not go to plan: ${title.toLowerCase()}. No real patient or event is described.`,
    // the first sample case unfolds in parts and has a (made-up) picture
    questions: i ? ['What would you check first, and why?', 'Who would you tell, and what would you say?', 'What would you do differently next time?'] : [
      'What would you check first, and why?',
      { text: 'What does this made-up drawing show?', before: 'Made-up next part: the kit turns up with a drawing taped to it.', images: [{ src: ZIGZAG, label: 'Sample figure 1' }] },
      { text: 'What would you do differently next time?', before: 'Made-up last part: the kit goes missing again.' },
    ],
  })),
];

// five clearly fictional MOs: [name, days since they started, assessments signed, CBDs attended, demo MCQ score or null]
const PEOPLE = [
  ['Dr Sample Otter', 12, 2, 1, 17],
  ['Dr Sample Panda', 20, 0, 0, null],
  ['Dr Sample Koala', 5, 1, 1, 18],
  ['Dr Sample Heron', 27, 4, 5, 19],
  ['Dr Sample Gecko', 26, 1, 2, 12],
];
export const SAMPLE_BATCH = 'sample-batch';
export const SAMPLE_ASSESSOR = { email: 'sample.senior@example.com', name: 'Dr Sample Senior' };
const emailOf = name => name.toLowerCase().replace(/^dr /, '').replace(/ /g, '.') + '@example.com';
const isoDay = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** The demo's starting store, dated from today. */
export function sampleData(now = Date.now()) {
  const forms = JSON.parse(JSON.stringify(SAMPLE_FORMS));
  const assessments = forms.filter(f => f.kind !== 'cbd'), cases = forms.filter(f => f.kind === 'cbd');
  const mos = [], signoffs = {}, attendance = {}, mcq = {};
  for (const [name, days, nA, nC, score] of PEOPLE) {
    const email = emailOf(name), start = new Date(now);
    start.setDate(start.getDate() - (days - 1));
    mos.push({ email, name, batch: SAMPLE_BATCH, start: isoDay(start) });
    if (score != null) mcq[email] = { score, total: 20 };
    assessments.slice(0, nA).forEach((f, i) => {
      const id = `seed-${email.split('@')[0]}-${i}`;
      const chosen = Object.fromEntries(f.groups.filter(g => g.either).map(g => [g.id, g.either[0].id]));
      const active = f.groups.flatMap(g => g.either ? g.either[0].steps : g.steps);
      signoffs[id] = {
        id, moEmail: email, moName: name, batch: SAMPLE_BATCH, formId: f.id, kind: f.kind, form: f,
        caseFields: { procedure: 'Practice task', asa: '1', complexity: '3', focus: '' },
        answers: Object.fromEntries(active.map(s => [s.id, 'yes'])), choices: chosen, ratings: {},
        entrust: 2, score: f.score ? 6 : null, feedback: {}, comment: 'Made-up comment.',
        assessorEmail: SAMPLE_ASSESSOR.email, assessorName: SAMPLE_ASSESSOR.name, signedAt: now - (i + 1) * 86400000, rev: 1,
      };
    });
    cases.slice(0, nC).forEach((c, i) => {
      attendance[`${c.id}__${email}`] = { batch: SAMPLE_BATCH, caseId: c.id, moEmail: email, leaderEmail: SAMPLE_ASSESSOR.email, leaderName: SAMPLE_ASSESSOR.name, at: now - (i + 1) * 86400000 };
    });
  }
  return { forms, mos, mcq, signoffs, history: {}, requests: {}, sessions: {}, attendance };
}
