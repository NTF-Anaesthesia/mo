// The cloud backend for Assessments and Morning CBDs (a TEST VERSION: off in the live app, flags.js). Firestore, with
// access limited by firestore.rules. MOs and seniors sign in on a second Firebase app instance named 'portal', so this
// sign-in never touches the MCQ's passphrase login or the faculty sign-in; the faculty batch page reads with the faculty
// sign-in (the default instance). Same functions as local.js: any change to one needs the other.
//
// Data:
//   mos/{email}                      { name, batch, start: 'YYYY-MM-DD' }   enrolment; only faculty write it
//   forms/{id}                       assessment forms and CBD cases (portal/logic.js has the shape); loaded by the owner
//   requests/{token}                 { moEmail, moName, batch, formId, caseFields, status, createdAt, usedBy? }
//   signoffs/{token}                 the sign-off, with a snapshot of the form as shown; same id as its request
//   signoffs/{token}/history/{rev}   the version before each correction
//   cbdSessions/{batch}__{caseId}    { batch, caseId, leaderEmail, leaderName, done, stamp, updatedAt }
//   attendance/{caseId}__{email}     { batch, caseId, moEmail, leaderEmail, leaderName, at }

import { shared } from '../cloud.js';
import * as P from './logic.js';

const { SDK, CONFIG, EMU, guard, own, withTimeout } = shared;
// The Worker route that will give any signed-in anantf person a Firebase token for these sections. NOT BUILT: ntf-id
// only gives tokens to Baby MO faculty today (NOTES.md, "The sign-in that is still missing").
const TOKEN_PATH = '/ntf/portal-token';

let fb = null, starting = null;
async function portal() {
  starting ||= (async () => {
    const [app, A, F] = await Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')]);
    const a = app.initializeApp(CONFIG, 'portal');
    const auth = A.getAuth(a), db = F.getFirestore(a);
    if (EMU) {   // TEST ONLY: the local emulators and a fake sign-in
      const ports = Object.assign({ auth: 9099, firestore: 8085 }, window.__MO_EMU);
      A.connectAuthEmulator(auth, 'http://127.0.0.1:' + ports.auth, { disableWarnings: true });
      F.connectFirestoreEmulator(db, '127.0.0.1', ports.firestore);
      window.__moPortalSignIn = email => A.signInWithCredential(auth, A.GoogleAuthProvider.credential(
        JSON.stringify({ sub: 'g-' + email, email, email_verified: true, name: email.split('@')[0] })));
    }
    await auth.authStateReady();
    let uid = auth.currentUser?.uid || null;
    A.onAuthStateChanged(auth, u => { if ((u?.uid || null) === uid) return; uid = u?.uid || null; cached = null; for (const f of listeners) f(); });
    fb = { auth, db, A, F };
    return fb;
  })().catch(e => { starting = null; throw e; });
  return starting;
}
const listeners = new Set();
export function onChange(f) { listeners.add(f); }

const ms = v => (v && typeof v.toMillis === 'function' ? v.toMillis() : v);
const withId = s => { const d = s.data(); return { ...d, id: s.id, ...Object.fromEntries(['createdAt', 'signedAt', 'correctedAt', 'at', 'updatedAt'].filter(k => d[k] != null).map(k => [k, ms(d[k])])) }; };
const emailNow = () => String(fb?.auth.currentUser?.email || '').toLowerCase();

// ---- who is signed in ----
let cached = null;   // { email, name, assessor, mo } kept until the sign-in changes (and across a lost signal)
/** null when nobody is signed in here. */
export async function me() {
  return guard(async () => {
    const { auth, db, F } = await portal();
    const u = auth.currentUser;
    if (!u || !u.email) return null;
    const email = u.email.toLowerCase();
    if (cached?.email === email && !navigator.onLine) return cached;
    const get = async path => { const s = await F.getDoc(F.doc(db, path, email)); return s.exists() ? s.data() : null; };
    const [member, mo] = await Promise.all([get('members'), get('mos')]);
    const assessor = ['admin', 'editor', 'assessor'].includes(member?.role);
    // a senior signs as their members name or, when that is blank, their email: the rules accept nothing else
    cached = { email, name: assessor ? member.name || email : mo?.name || u.displayName || email, assessor, mo: mo ? { email, ...mo } : null };
    return cached;
  });
}
/** Who was signed in, even with no signal (for a form already open). */
export async function emailOnly() { await portal(); return emailNow(); }

export const signInUrl = () => `https://id.anantf.com/signin?return=${encodeURIComponent(location.href)}`;
/** google: the popup (seniors who have no anantf account). silent: only the quiet anantf try on opening a page. */
export async function signIn({ google = false, silent = false } = {}) {
  return guard(async () => {
    const { auth, A } = await portal();
    if (google) { await A.signInWithPopup(auth, new A.GoogleAuthProvider()); return; }
    if (EMU || !/(^|\.)anantf\.com$/.test(location.hostname)) { if (silent) return; throw own('not-set-up'); }
    let body = null;
    try { body = await (await fetch(TOKEN_PATH, { credentials: 'same-origin', cache: 'no-store', redirect: 'error', headers: { Accept: 'application/json' } })).json(); }
    catch { if (silent) return; throw own(navigator.onLine ? 'not-set-up' : 'offline'); }
    if (body?.token) await A.signInWithCustomToken(auth, body.token);
    else if (!silent && body?.error === 'signed-out') location.assign(signInUrl());
    else if (!silent) throw own('not-set-up');
  });
}
export async function signOut() { return guard(async () => { const { auth, A } = await portal(); await A.signOut(auth); cached = null; }); }

// ---- reads ----
async function all(db, F, name, ...where) {
  const s = await F.getDocs(F.query(F.collection(db, name), ...where.map(([k, v]) => F.where(k, '==', v))));
  return s.docs.map(withId);
}
const mine = name => guard(async () => { const { db, F } = await portal(); return all(db, F, name, ['moEmail', emailNow()]); });
export const listForms = () => guard(async () => { const { db, F } = await portal(); return all(db, F, 'forms'); });
export const listMos = () => guard(async () => { const { db, F } = await portal(); return (await all(db, F, 'mos')).map(({ id, ...m }) => ({ ...m, email: id })); });
export const myRequests = () => mine('requests');
export const mySignoffs = () => mine('signoffs');
export const myAttendance = () => mine('attendance');
// from the server: a write still waiting on this phone must never read back as saved
async function one(path, id) {
  return guard(async () => {
    const { db, F } = await portal();
    const s = await withTimeout(F.getDocFromServer(F.doc(db, path, id)));
    return s.exists() ? withId(s) : null;
  });
}
export const getRequest = rid => one('requests', rid);
export const getSignoff = rid => one('signoffs', rid);

// ---- requests ----
export async function createRequest(formId, caseFields) {
  return guard(async () => {
    const { db, F } = await portal();
    const who = await me();
    if (!who?.mo) throw own('permission');
    const id = P.newToken();
    await withTimeout(F.setDoc(F.doc(db, 'requests', id), { moEmail: who.email, moName: who.mo.name, batch: who.mo.batch, formId, caseFields, status: 'open', createdAt: F.serverTimestamp() }));
    return getRequest(id);
  });
}
export async function cancelRequest(rid) {
  return guard(async () => { const { db, F } = await portal(); await withTimeout(F.updateDoc(F.doc(db, 'requests', rid), { status: 'cancelled' })); });
}

// ---- signing: the request is used and the sign-off created in one batch, or neither (the rules insist) ----
export async function sign(rid, form, marks) {
  return guard(async () => {
    const { db, F } = await portal();
    const r = await getRequest(rid), email = emailNow();
    // the rules hide another signer's sign-off, so "not allowed" here means someone else has signed it
    const had = await getSignoff(rid).catch(e => { if (e.code === 'permission') throw own(r ? 'used' : 'permission'); throw e; });
    if (had) { if (had.assessorEmail === email) return had; throw own('used'); }   // an earlier try went through
    if (!r) throw own('not-found');
    if (r.status !== 'open') throw own(r.status);
    const who = await me();
    const batch = F.writeBatch(db);
    batch.set(F.doc(db, 'signoffs', rid), { moEmail: r.moEmail, moName: r.moName, batch: r.batch, formId: r.formId, kind: form.kind, form, caseFields: r.caseFields, ...marks,
      assessorEmail: email, assessorName: who.name, signedAt: F.serverTimestamp(), rev: 1 });
    batch.update(F.doc(db, 'requests', rid), { status: 'used', usedBy: email });
    try { await withTimeout(batch.commit()); }
    catch (e) {
      if (e?.code !== 'permission-denied') throw e;
      const now = await getSignoff(rid).catch(() => null);
      if (now?.assessorEmail === email) return now;
      const after = await getRequest(rid);
      throw own(after?.status === 'used' || now ? 'used' : after?.status === 'cancelled' ? 'cancelled' : after && Date.now() >= after.createdAt + P.REQUEST_MS ? 'expired' : 'permission');
    }
    return getSignoff(rid);
  });
}
export async function correct(rid, marks) {
  return guard(async () => {
    const { db, F } = await portal();
    const ref = F.doc(db, 'signoffs', rid);
    const snap = await withTimeout(F.getDocFromServer(ref));
    if (!snap.exists()) throw own('not-found');
    const cur = snap.data();   // exactly as stored (timestamps and all): the history copy must equal it
    if (P.sameMarks(cur, marks)) return withId(snap);   // an earlier try went through
    const batch = F.writeBatch(db);
    batch.set(F.doc(db, 'signoffs', rid, 'history', String(cur.rev)), cur);
    batch.update(ref, { ...marks, rev: cur.rev + 1, correctedAt: F.serverTimestamp() });
    try { await withTimeout(batch.commit()); }
    catch (e) { if (e?.code === 'permission-denied' && !P.correctable({ ...cur, signedAt: ms(cur.signedAt) }, emailNow())) throw own('too-late'); throw e; }
    return getSignoff(rid);
  });
}

// ---- Morning CBDs ----
export async function cbdState(batchId) {
  return guard(async () => {
    const { db, F } = await portal();
    const [sessions, attendance] = await Promise.all([all(db, F, 'cbdSessions', ['batch', batchId]), all(db, F, 'attendance', ['batch', batchId])]);
    return { sessions, attendance };
  });
}
const CHUNK = 8;   // a batched write may only look up 20 documents in the rules
export async function saveCbd(batchId, caseId, next, seen) {
  return guard(async () => {
    const { db, F } = await portal();
    const who = await me(), email = emailNow();
    const session = F.doc(db, 'cbdSessions', `${batchId}__${caseId}`);
    const lead = done => ({ batch: batchId, caseId, leaderEmail: email, leaderName: who.name, done, stamp: P.newToken() });
    const put = s => b => b.set(session, { ...s, updatedAt: F.serverTimestamp() });
    // a part is written only while the session is still the one expected, so nobody else's change is undone
    const write = (expected, ops) => withTimeout(F.runTransaction(db, async t => {
      const now = await t.get(session);
      if (!P.sameSession(expected, now.exists() ? withId(now) : null)) throw own('changed');
      ops.forEach(f => f(t));
    }));
    // A big batch takes several parts. First the session is claimed, if it is still the one the screen showed: from then
    // on every other screen is out of date, and someone who takes over after that stops the remaining parts.
    const claim = lead(false);
    await write(seen, [put(claim)]);
    const had = await all(db, F, 'attendance', ['batch', batchId], ['caseId', caseId]);
    const want = next?.done ? next.mos : [];
    const saved = next ? lead(!!next.done) : null;
    const ops = [
      ...had.filter(a => !want.includes(a.moEmail)).map(a => b => b.delete(F.doc(db, 'attendance', a.id))),
      ...want.filter(m => !had.some(a => a.moEmail === m)).map(m => b => b.set(F.doc(db, 'attendance', `${caseId}__${m}`), { batch: batchId, caseId, moEmail: m, leaderEmail: email, leaderName: who.name, at: F.serverTimestamp() })),
      saved ? put(saved) : b => b.delete(session),   // "done" is written last, so it never shows before the names are in
    ];
    for (let i = 0; i < ops.length; i += CHUNK) await write(claim, ops.slice(i, i + CHUNK));
    return saved;   // exactly what was written, never a later read: an Undo must not take someone else's change for its own
  });
}

// ---- faculty (the faculty sign-in) ----
export async function facultyData() {
  return guard(async () => {
    const { db, F } = await shared.sdk();
    const [forms, mos, signoffs, attendance] = await Promise.all(['forms', 'mos', 'signoffs', 'attendance'].map(n => all(db, F, n)));
    return { forms, mos: mos.map(({ id, ...m }) => ({ ...m, email: id })), signoffs, attendance };
  });
}
