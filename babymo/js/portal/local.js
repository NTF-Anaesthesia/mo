// The demo's backend for the new sections (?demo): everything in this browser, made-up data (sample.js), and one
// phone that can be an MO, a senior (assessor) or faculty. It refuses what firestore.rules would refuse, so the demo
// behaves like the real thing. Same functions as cloud.js: any change to one needs the other.

import { sampleData, SAMPLE_ASSESSOR } from './sample.js';
import * as P from './logic.js';

const KEY = 'bm-portal-demo-v1', WHO = 'bm-portal-demo-who';
const memory = {};   // fallback when storage is blocked (private window)
const read = k => { try { return localStorage.getItem(k); } catch { return memory[k] ?? null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { memory[k] = v; } };
const fail = (code, msg) => Object.assign(new Error(msg || code), { code });
const clone = o => (o == null ? o : JSON.parse(JSON.stringify(o)));

function load() {
  let d = null;
  try { d = JSON.parse(read(KEY) || 'null'); } catch { d = null; }
  if (!d?.mos) { d = sampleData(); write(KEY, JSON.stringify(d)); }
  return d;
}
const save = d => write(KEY, JSON.stringify(d));
// writes need a signal in the real app, so they do here too (the phone's offline mode shows what happens)
const signal = () => { if (!navigator.onLine) throw fail('offline', 'No signal.'); };

// ---- who this phone is being ----
export function demoWho() {
  let w = null;
  try { w = JSON.parse(read(WHO) || 'null'); } catch { w = null; }
  return { role: w?.role === 'assessor' ? 'assessor' : 'mo', mo: w?.mo || load().mos[0].email };
}
export function setDemoWho(next) { write(WHO, JSON.stringify({ ...demoWho(), ...next })); }
export const demoMos = () => clone(load().mos);
export const demoMcq = email => clone(load().mcq[email] || null);
export function resetDemo() { write(KEY, JSON.stringify(sampleData())); write(WHO, 'null'); }

function identity() {
  const w = demoWho();
  if (w.role === 'assessor') return { ...SAMPLE_ASSESSOR, assessor: true, mo: null };
  const mo = load().mos.find(m => m.email === w.mo) || load().mos[0];
  return { email: mo.email, name: mo.name, assessor: false, mo: clone(mo) };
}
export async function me() { return identity(); }
export function onChange() {}
export async function signIn() {}
export async function signOut() {}
const asMo = () => { const i = identity(); if (!i.mo) throw fail('permission'); return i; };
const asAssessor = () => { const i = identity(); if (!i.assessor) throw fail('permission'); return i; };

export async function listForms() { const i = identity(); if (!i.mo && !i.assessor) throw fail('permission'); return clone(load().forms); }
export async function listMos() { asAssessor(); return clone(load().mos); }

// ---- the MO's requests and results ----
export async function createRequest(formId, caseFields) {
  signal();
  const i = asMo(), d = load(), form = d.forms.find(f => f.id === formId);
  if (!P.isAssessment(form)) throw fail('not-found');
  const id = P.newToken();
  d.requests[id] = { id, moEmail: i.email, moName: i.mo.name, batch: i.mo.batch, formId, caseFields: clone(caseFields), status: 'open', createdAt: Date.now() };
  save(d); return clone(d.requests[id]);
}
export async function cancelRequest(rid) {
  signal();
  const i = asMo(), d = load(), r = d.requests[rid];
  if (!r || r.moEmail !== i.email || r.status !== 'open') throw fail('permission');
  r.status = 'cancelled'; save(d);
}
export async function getRequest(rid) {
  const i = identity(), r = load().requests[rid];
  if (!i.assessor && !(i.mo && r?.moEmail === i.email)) throw fail('permission');
  return clone(r || null);
}
export async function myRequests() { const i = asMo(); return clone(Object.values(load().requests).filter(r => r.moEmail === i.email)); }
export async function getSignoff(rid) {
  const i = identity(), s = load().signoffs[rid];
  if (!s) return null;
  if (!(i.mo && s.moEmail === i.email) && !(i.assessor && s.assessorEmail === i.email)) throw fail('permission');
  return clone(s);
}
export async function mySignoffs() { const i = asMo(); return clone(Object.values(load().signoffs).filter(s => s.moEmail === i.email)); }
export async function myAttendance() { const i = asMo(); return clone(Object.values(load().attendance).filter(a => a.moEmail === i.email)); }

// ---- signing (the request is used and the sign-off written together) ----
export async function sign(rid, form, marks) {
  signal();
  const i = asAssessor(), d = load(), r = d.requests[rid], had = d.signoffs[rid];
  if (had) { if (had.assessorEmail === i.email) return clone(had); throw fail('used'); }
  if (!r) throw fail('not-found');
  const state = P.requestState(r, i.email);
  if (state !== 'open') throw fail(state);
  d.signoffs[rid] = { id: rid, moEmail: r.moEmail, moName: r.moName, batch: r.batch, formId: r.formId, kind: form.kind, form: clone(form), caseFields: clone(r.caseFields), ...clone(marks),
    assessorEmail: i.email, assessorName: i.name, signedAt: Date.now(), rev: 1 };
  r.status = 'used'; r.usedBy = i.email; save(d);
  return clone(d.signoffs[rid]);
}
export async function correct(rid, marks) {
  signal();
  const i = asAssessor(), d = load(), s = d.signoffs[rid];
  if (!s || s.assessorEmail !== i.email) throw fail('permission');
  if (P.sameMarks(s, marks)) return clone(s);
  if (!P.correctable(s, i.email)) throw fail('too-late');
  d.history[rid] = [...(d.history[rid] || []), clone(s)];
  d.signoffs[rid] = { ...s, ...clone(marks), rev: s.rev + 1, correctedAt: Date.now() };
  save(d); return clone(d.signoffs[rid]);
}

// ---- Morning CBDs ----
export async function cbdState(batch) {
  asAssessor();
  const d = load();
  return clone({ sessions: Object.values(d.sessions).filter(s => s.batch === batch), attendance: Object.values(d.attendance).filter(a => a.batch === batch) });
}
/** mos: who came (kept only when done). null session: nobody is leading it and it isn't done. seen: the session the
 *  screen showed; refused ('changed') if it is no longer that. Returns the session as written. */
export async function saveCbd(batch, caseId, next, seen) {
  signal();
  const i = asAssessor(), d = load(), key = `${batch}__${caseId}`;
  if (!P.sameSession(seen, d.sessions[key])) throw fail('changed');
  for (const [k, a] of Object.entries(d.attendance)) if (a.batch === batch && a.caseId === caseId) delete d.attendance[k];
  if (!next) delete d.sessions[key];
  else {
    d.sessions[key] = { batch, caseId, leaderEmail: i.email, leaderName: i.name, done: !!next.done, stamp: P.newToken(), updatedAt: Date.now() };
    if (next.done) for (const email of next.mos) {
      if (d.mos.find(m => m.email === email)?.batch !== batch) throw fail('permission');
      d.attendance[`${caseId}__${email}`] = { batch, caseId, moEmail: email, leaderEmail: i.email, leaderName: i.name, at: Date.now() };
    }
  }
  save(d);
  return clone(d.sessions[key] || null);
}

// ---- faculty (the demo's faculty sign-in, checked by the app's gate) ----
export async function facultyData() {
  const d = load();
  return clone({ forms: d.forms, mos: d.mos, signoffs: Object.values(d.signoffs), attendance: Object.values(d.attendance) });
}
