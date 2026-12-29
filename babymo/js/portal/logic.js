// Pure logic for Assessments, Morning CBDs, progress and the batch page: no page, no network (test/logic.test.mjs).
// Forms and cases are DATA (Firestore "forms", or portal/sample.js in demo mode). Shape:
//   assessment { id, kind: 'dops'|'minicex', order, title, intro?,
//     groups: [{ id, title, steps: [{ id, text }] } | { id, title, either: [{ id, label, steps }] }],
//     ratings?: [{ id, text }], entrustment?: { levels: [text, text, text] },
//     score?: { bands?: [{ label, min, max }] }, feedback?: [name | { name, hint }, ...] }
//   case { id, kind: 'cbd', order, title, story, questions: [text | { text, before?, images?: [{ src, label }] }] }
//     before: what happens next in the story; it and the questions after it stay hidden until asked for.
//     src: a small PNG, JPEG or WebP as a data: URL (a Firestore document holds under 1 MB).
// Nothing here works out a pass or a fail.

import { csvCell, csvSafe } from '../logic.js';

export const REQUEST_MS = 15 * 60 * 1000;   // a sign-off request lives this long (firestore.rules says the same)
export const CORRECT_MS = 15 * 60 * 1000;   // the signer may correct for this long after signing
export const DAYS = 30;
export const ANSWERS = [['yes', 'Yes'], ['no', 'No'], ['na', 'N/A']];
export const RATINGS = [[1, 'Needs improvement'], [2, 'Satisfactory'], [3, 'Excellent']];
export const ASA = ['1', '2', '3', '4', '5', '6'];
export const COMPLEXITY = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
export const NO_PATIENTS = "Don't enter patient names, initials or IDs";

/** 24 random bytes as 32 URL-safe characters: the request id in the QR code. Only the secure generator. */
export function newToken() {
  const a = crypto.getRandomValues(new Uint8Array(24));
  return btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_');
}

export const isAssessment = f => f?.kind === 'dops' || f?.kind === 'minicex';
const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0) || String(a.id).localeCompare(String(b.id));
export const assessmentsOf = forms => forms.filter(isAssessment).sort(byOrder);
export const casesOf = forms => forms.filter(f => f.kind === 'cbd').sort(byOrder);
/** A case in parts: a new one starts at each question with a "before". Questions keep their number across parts. */
export function caseParts(c) {
  const parts = [];
  (c.questions || []).forEach((q, i) => {
    const o = typeof q === 'string' ? { text: q } : q;
    if (o.before || !parts.length) parts.push({ before: o.before || '', first: i + 1, questions: [] });
    parts.at(-1).questions.push({ text: o.text || '', images: (o.images || []).filter(m => /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(m?.src)) });
  });
  return parts;
}
export const areaName = a => (typeof a === 'string' ? a : a?.name || '');
export const areaHint = a => (typeof a === 'string' ? '' : a?.hint || '');
/** Is there anything for "All yes" to fill in? */
export const hasSteps = form => (form.groups || []).some(g => g.either || g.steps?.length);

export const emptyMarks = () => ({ answers: {}, choices: {}, ratings: {}, entrust: null, score: null, feedback: {}, comment: '' });

/** The steps that count: every plain group's, and only the chosen side of an either-or group. */
export function activeSteps(form, choices = {}) {
  return (form.groups || []).flatMap(g => g.either ? (g.either.find(o => o.id === choices[g.id])?.steps || []) : (g.steps || []));
}

/** What still has to be answered before signing, in the order it is on the screen: [{ key, label }] */
export function missing(form, marks) {
  const out = [];
  for (const g of form.groups || []) {
    let steps = g.steps || [];
    if (g.either) {
      const chosen = g.either.find(o => o.id === marks.choices?.[g.id]);
      if (!chosen) { out.push({ key: 'choice:' + g.id, label: g.title }); continue; }
      steps = chosen.steps || [];
    }
    for (const s of steps) if (!ANSWERS.some(([k]) => k === marks.answers?.[s.id])) out.push({ key: 'step:' + s.id, label: s.text });
  }
  if (form.entrustment && ![1, 2, 3].includes(marks.entrust)) out.push({ key: 'entrust', label: 'Entrustment level' });
  if (form.score && !(Number.isInteger(marks.score) && marks.score >= 1 && marks.score <= 9)) out.push({ key: 'score', label: 'Global score' });
  return out;
}

/** Every step that counts set to Yes (the either-or choice is still theirs to make). */
export function allYes(form, marks) {
  return { ...marks, answers: { ...marks.answers, ...Object.fromEntries(activeSteps(form, marks.choices).map(s => [s.id, 'yes'])) } };
}

/** What is stored: only answers to steps that count (not the other side of an either-or), and only filled comments. */
export function cleanMarks(form, marks) {
  const ids = new Set(activeSteps(form, marks.choices).map(s => s.id));
  const keep = (o, ok) => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => ok(k, v)));
  return {
    answers: keep(marks.answers, k => ids.has(k)),
    choices: keep(marks.choices, k => (form.groups || []).some(g => g.id === k && g.either)),
    ratings: keep(marks.ratings, (k, v) => (form.ratings || []).some(r => r.id === k) && [1, 2, 3].includes(v)),
    entrust: form.entrustment && [1, 2, 3].includes(marks.entrust) ? marks.entrust : null,
    score: form.score && Number.isInteger(marks.score) && marks.score >= 1 && marks.score <= 9 ? marks.score : null,
    feedback: keep(Object.fromEntries(Object.entries(marks.feedback || {}).map(([k, v]) => [k, String(v).trim().slice(0, 500)])), (k, v) => !!v && (form.feedback || [])[Number(k)] != null),
    comment: String(marks.comment || '').trim().slice(0, 2000),
  };
}
// the same marks, whatever order their keys are in
const stable = v => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(k => [k, stable(v[k])])) : v);
export const sameMarks = (a, b) => ['answers', 'choices', 'ratings', 'entrust', 'score', 'feedback', 'comment'].every(k => JSON.stringify(stable(a?.[k] ?? null)) === JSON.stringify(stable(b?.[k] ?? null)));

/** Is this CBD session still the one a screen showed? null: nobody was leading it. */
export const sameSession = (a, b) => (a && b ? a.leaderEmail === b.leaderEmail && a.done === b.done && (a.stamp || a.updatedAt) === (b.stamp || b.updatedAt) : !a && !b);

/** The band a score falls in, from the limits in the form. '' when the form gives none: never guessed. */
export function bandOf(form, score) {
  const b = (form?.score?.bands || []).find(x => Number.isFinite(x.min) && Number.isFinite(x.max) && score >= x.min && score <= x.max);
  return b ? String(b.label) : '';
}
export const scoreText = (form, score) => (score == null ? '' : `${score} of 9${bandOf(form, score) ? ` (${bandOf(form, score)})` : ''}`);
export const entrustText = (form, level) => (level == null ? '' : `Level ${level}${form?.entrustment?.levels?.[level - 1] ? ': ' + form.entrustment.levels[level - 1] : ''}`);

/** 'open' | 'own' | 'cancelled' | 'used' | 'expired'. me: the signed-in email. */
export function requestState(req, me, now = Date.now()) {
  if (req.moEmail === me) return 'own';
  if (req.status === 'cancelled') return 'cancelled';
  if (req.status === 'used') return 'used';
  return now >= req.createdAt + REQUEST_MS ? 'expired' : 'open';
}
export const isLive = (req, now = Date.now()) => req.status === 'open' && now < req.createdAt + REQUEST_MS;
export const correctable = (signoff, me, now = Date.now()) => signoff.assessorEmail === me && now < signoff.signedAt + CORRECT_MS;

/** Day N of the posting: 1 on the start date. start: 'YYYY-MM-DD'. null when there is no date. */
export function dayOf(start, now = new Date()) {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(start || '');
  if (!m) return null;
  return Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(+m[1], +m[2] - 1, +m[3])) / 86400000) + 1;
}
export const dayText = day => (day == null ? 'No start date' : day < 1 ? 'Not started yet' : day > DAYS ? `Past day ${DAYS}` : `Day ${day} of ${DAYS}`);

/** One MO's progress. signoffs and attendance: theirs only (or all: filtered by email here). */
export function progress(forms, mo, signoffs, attendance) {
  const assessments = assessmentsOf(forms), cases = casesOf(forms);
  const mine = signoffs.filter(s => s.moEmail === mo.email).sort((a, b) => b.signedAt - a.signedAt);
  const signed = new Map();
  for (const s of mine) if (!signed.has(s.formId)) signed.set(s.formId, s);   // the latest for each form
  const attended = new Set(attendance.filter(a => a.moEmail === mo.email).map(a => a.caseId));
  return {
    assessments, cases, signed, attended, signoffs: mine,
    aDone: assessments.filter(f => signed.has(f.id)).length, aTotal: assessments.length,
    cDone: cases.filter(c => attended.has(c.id)).length, cTotal: cases.length,
  };
}

/** Behind an even pace over the 30 days (assessments or CBDs). Says nothing about how well anyone did. */
export function needsAttention(p, day) {
  if (day == null || day < 1) return false;
  const due = total => Math.floor(total * Math.min(day, DAYS) / DAYS);
  return p.aDone < due(p.aTotal) || p.cDone < due(p.cTotal);
}

/** The one thing to do next. openRequest: a live request of theirs, or null. */
export function doNext(p, openRequest) {
  if (openRequest) return { kind: 'request', rid: openRequest.id, formId: openRequest.formId };
  const a = p.assessments.find(f => !p.signed.has(f.id)), c = p.cases.find(x => !p.attended.has(x.id));
  if (a && (!c || p.aDone <= p.cDone)) return { kind: 'assessment', id: a.id, title: a.title };
  if (c) return { kind: 'cbd', id: c.id, title: c.title };
  return { kind: 'done' };
}

/** The faculty's spreadsheet: one row per signed assessment and per CBD attended; an MO with neither still has a row. */
export function batchCSV(forms, mos, signoffs, attendance, now = new Date()) {
  const rows = [['MO', 'email', 'batch', 'day', 'assessments done', 'CBDs attended', 'type', 'title', 'date', 'signed or led by', 'entrustment', 'global score', 'band', 'comment', 'feedback']];
  const date = ms => (ms ? new Date(ms).toISOString().slice(0, 16).replace('T', ' ') : '');
  const title = id => forms.find(f => f.id === id)?.title || id;
  for (const mo of mos) {
    const p = progress(forms, mo, signoffs, attendance);
    const base = [mo.name, mo.email, mo.batch, dayOf(mo.start, now) ?? '', p.aDone, p.cDone];
    const items = [
      ...p.signoffs.map(s => ['Assessment', s.form?.title || title(s.formId), date(s.signedAt), s.assessorName, s.entrust ?? '', s.score ?? '', s.score == null ? '' : bandOf(s.form, s.score), s.comment || '',
        Object.entries(s.feedback || {}).map(([i, t]) => `${areaName(s.form?.feedback?.[i]) || i}: ${t}`).join('; ')]),
      ...attendance.filter(a => a.moEmail === mo.email).map(a => ['CBD', title(a.caseId), date(a.at), a.leaderName || a.leaderEmail, '', '', '', '', '']),
    ];
    for (const it of items.length ? items : [Array(9).fill('')]) rows.push([...base, ...it]);
  }
  return '\uFEFF' + rows.map(r => r.map(v => csvCell(csvSafe(v))).join(',')).join('\r\n') + '\r\n';
}
