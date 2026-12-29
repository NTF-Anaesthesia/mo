// Firestore rules checks for babymo/firestore.rules against the local emulator (fake accounts, demo project only).
// Run with babymo/test/run-rules.sh (it starts the emulator and runs this from babymo/).
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, deleteDoc, updateDoc, getDocs, collection, addDoc, query, where, writeBatch, serverTimestamp, Timestamp } from 'firebase/firestore';
import fs from 'node:fs';
const env = await initializeTestEnvironment({ projectId: 'demo-moportal', firestore: { rules: fs.readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8085 } });
const ADMIN = 'admin@example.com', EDITOR = 'editor@example.com', ODD = 'odd@example.com';
const PASS = 'blue-heron-7';
const by = email => ({ email, name: 'X' });
const q = (email, extra = {}) => ({ stem: 'Which drug?', options: ['A', 'B', 'C', 'D'], answer: 1, explain: 'Because.', topic: 'Drugs', image: '', status: 'active', rev: 1, updatedAt: 5, updatedBy: by(email), ...extra });
const item = { qid: 'q-active', stem: 'Which drug?', options: ['A', 'B', 'C', 'D'], answer: 1, topic: 'Drugs', explain: 'x', picked: 2 };
const att = (uid, extra = {}) => ({ uid, name: 'Dr Mo', cohort: '2026-Q4', startedAt: 1, submittedAt: 2, durationSec: 1, items: [item], settings: { count: 1, passMark: 60, minutes: 10 }, score: 0, total: 1, pass: false, ...extra });
const settings = (email, extra = {}) => ({ title: 'Baby MO test', count: 20, passMark: 60, minutes: 30, review: 'score', cohort: '2026-Q4', intro: 'Hi', updatedAt: 1, updatedBy: by(email), ...extra });
await env.withSecurityRulesDisabled(async ctx => {
  const db = ctx.firestore();
  await setDoc(doc(db, 'members', ADMIN), { role: 'admin', name: 'Admin' });
  await setDoc(doc(db, 'members', EDITOR), { role: 'editor', name: 'Editor' });
  await setDoc(doc(db, 'members', ODD), { role: 'Editor', name: 'Mistyped role' });
  await setDoc(doc(db, 'config', 'access'), { passphrase: PASS });
  await setDoc(doc(db, 'config', 'test'), settings(ADMIN));
  await setDoc(doc(db, 'questions', 'q-active'), q(EDITOR));
  await setDoc(doc(db, 'questions', 'q-draft'), q(EDITOR, { status: 'draft' }));
  await setDoc(doc(db, 'questions', 'q-arch'), q(EDITOR, { status: 'archived' }));
  await setDoc(doc(db, 'questions', 'q-active', 'history', 'h1'), { ...q(EDITOR), savedAt: 5 });
  // an MO who logged in earlier, and an attempt of theirs and of someone else
  await setDoc(doc(db, 'sessions', 'mo-ok'), { name: 'Dr Mo', pass: PASS, at: 1 });
  await setDoc(doc(db, 'sessions', 'mo-other'), { name: 'Dr Other', pass: PASS, at: 1 });
  await setDoc(doc(db, 'sessions', 'mo-old'), { name: 'Dr Old', pass: 'old-passphrase', at: 1 });
  await setDoc(doc(db, 'attempts', 'a-mo'), att('mo-ok'));
  await setDoc(doc(db, 'attempts', 'a-other'), att('mo-other', { name: 'Dr Other' }));
});
let n = 0, fail = 0;
async function t(name, p) { n++; try { await p; } catch (e) { fail++; console.log('FAIL', name, e.message.slice(0, 200)); } }
const google = (email, verified = true) => env.authenticatedContext('g-' + email, { email, email_verified: verified }).firestore();
const anon = uid => env.authenticatedContext(uid, { firebase: { sign_in_provider: 'anonymous' } }).firestore();
const adm = google(ADMIN), edi = google(EDITOR), odd = google(ODD);
const stranger = google('someone@example.com'), unv = google(EDITOR, false), shout = google('Editor@Example.com'), nobody = env.unauthenticatedContext().firestore();
const mo = anon('mo-ok'), moOther = anon('mo-other'), moOld = anon('mo-old'), moNew = anon('mo-new'), moNoSession = anon('mo-none');
const active = db => query(collection(db, 'questions'), where('status', '==', 'active'));

// passphrase and sessions
await t('right passphrase makes a session', assertSucceeds(setDoc(doc(moNew, 'sessions', 'mo-new'), { name: 'Dr New', pass: PASS, at: 1 })));
await t('wrong passphrase refused', assertFails(setDoc(doc(anon('mo-bad'), 'sessions', 'mo-bad'), { name: 'Dr Bad', pass: 'wrong', at: 1 })));
await t('empty passphrase refused', assertFails(setDoc(doc(anon('mo-bad'), 'sessions', 'mo-bad'), { name: 'Dr Bad', pass: '', at: 1 })));
await t('session for another uid refused', assertFails(setDoc(doc(anon('mo-bad'), 'sessions', 'mo-ok2'), { name: 'Dr Bad', pass: PASS, at: 1 })));
await t('empty name refused', assertFails(setDoc(doc(anon('mo-e'), 'sessions', 'mo-e'), { name: '', pass: PASS, at: 1 })));
await t('long name refused', assertFails(setDoc(doc(anon('mo-e'), 'sessions', 'mo-e'), { name: 'x'.repeat(81), pass: PASS, at: 1 })));
await t('extra session field refused', assertFails(setDoc(doc(anon('mo-e'), 'sessions', 'mo-e'), { name: 'Dr E', pass: PASS, at: 1, admin: true })));
await t('Google user cannot make a session', assertFails(setDoc(doc(google('x@example.com'), 'sessions', 'g-x@example.com'), { name: 'X', pass: PASS, at: 1 })));
await t('signed out cannot make a session', assertFails(setDoc(doc(nobody, 'sessions', 'zzz'), { name: 'Z', pass: PASS, at: 1 })));
await t('session cannot be updated', assertFails(setDoc(doc(mo, 'sessions', 'mo-ok'), { name: 'Renamed', pass: PASS, at: 2 })));
await t('MO reads own session', assertSucceeds(getDoc(doc(mo, 'sessions', 'mo-ok'))));
await t('MO cannot read another session', assertFails(getDoc(doc(mo, 'sessions', 'mo-other'))));
await t('MO cannot list sessions', assertFails(getDocs(collection(mo, 'sessions'))));
await t('editor lists sessions', assertSucceeds(getDocs(collection(edi, 'sessions'))));
await t('editor deletes a session', assertSucceeds(deleteDoc(doc(edi, 'sessions', 'mo-new'))));
await t('MO cannot delete a session', assertFails(deleteDoc(doc(mo, 'sessions', 'mo-ok'))));
await t('stranger cannot list sessions', assertFails(getDocs(collection(stranger, 'sessions'))));

// config
await t('MO cannot read the passphrase', assertFails(getDoc(doc(mo, 'config', 'access'))));
await t('editor cannot read the passphrase', assertFails(getDoc(doc(edi, 'config', 'access'))));
await t('signed out cannot read the passphrase', assertFails(getDoc(doc(nobody, 'config', 'access'))));
await t('admin reads the passphrase', assertSucceeds(getDoc(doc(adm, 'config', 'access'))));
await t('editor cannot set the passphrase', assertFails(setDoc(doc(edi, 'config', 'access'), { passphrase: 'newpass1' })));
await t('admin rejects a short passphrase', assertFails(setDoc(doc(adm, 'config', 'access'), { passphrase: 'abc' })));
await t('admin rejects extra passphrase fields', assertFails(setDoc(doc(adm, 'config', 'access'), { passphrase: 'newpass1', x: 1 })));
await t('valid MO reads settings', assertSucceeds(getDoc(doc(mo, 'config', 'test'))));
await t('MO without session cannot read settings', assertFails(getDoc(doc(moNoSession, 'config', 'test'))));
await t('MO with old passphrase cannot read settings', assertFails(getDoc(doc(moOld, 'config', 'test'))));
await t('editor reads settings', assertSucceeds(getDoc(doc(edi, 'config', 'test'))));
await t('stranger cannot read settings', assertFails(getDoc(doc(stranger, 'config', 'test'))));
await t('signed out cannot read settings', assertFails(getDoc(doc(nobody, 'config', 'test'))));
await t('admin saves settings', assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { count: 30 }))));
await t('editor cannot save settings', assertFails(setDoc(doc(edi, 'config', 'test'), settings(EDITOR))));
await t('MO cannot save settings', assertFails(setDoc(doc(mo, 'config', 'test'), settings(ADMIN))));
await t('settings stamped by someone else', assertFails(setDoc(doc(adm, 'config', 'test'), settings(EDITOR))));
await t('settings count 0', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { count: 0 }))));
await t('settings count 101', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { count: 101 }))));
await t('settings passMark 0', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { passMark: 0 }))));
await t('settings minutes 241', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { minutes: 241 }))));
await t('settings bad review', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { review: 'everything' }))));
await t('settings extra field', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { secret: 1 }))));
await t('settings full review', assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { review: 'full' }))));
await t('other config docs refused', assertFails(setDoc(doc(adm, 'config', 'other'), { a: 1 })));

// members
await t('editor reads own member entry', assertSucceeds(getDoc(doc(edi, 'members', EDITOR))));
await t('editor lists members', assertSucceeds(getDocs(collection(edi, 'members'))));
await t('stranger cannot list members', assertFails(getDocs(collection(stranger, 'members'))));
await t('MO cannot list members', assertFails(getDocs(collection(mo, 'members'))));
await t('MO cannot read a member entry', assertFails(getDoc(doc(mo, 'members', EDITOR))));
await t('upper-case email matches its entry', assertSucceeds(getDocs(collection(shout, 'sessions'))));
await t('unverified email is no member', assertFails(getDocs(collection(unv, 'sessions'))));
await t('admin adds an editor', assertSucceeds(setDoc(doc(adm, 'members', 'new@example.com'), { role: 'editor', name: 'New' })));
await t('admin cannot add a mistyped role', assertFails(setDoc(doc(adm, 'members', 'new2@example.com'), { role: 'Editor', name: 'N' })));
await t('admin cannot add a viewer role', assertFails(setDoc(doc(adm, 'members', 'new2@example.com'), { role: 'viewer', name: 'N' })));
await t('admin cannot add extra fields', assertFails(setDoc(doc(adm, 'members', 'new2@example.com'), { role: 'editor', name: 'N', x: 1 })));
await t('admin cannot add an upper-case id', assertFails(setDoc(doc(adm, 'members', 'New3@example.com'), { role: 'editor', name: 'N' })));
await t('editor cannot add a member', assertFails(setDoc(doc(edi, 'members', 'new4@example.com'), { role: 'editor', name: 'N' })));
await t('editor cannot make themselves admin', assertFails(setDoc(doc(edi, 'members', EDITOR), { role: 'admin', name: 'Editor' })));
await t('admin cannot demote themselves', assertFails(setDoc(doc(adm, 'members', ADMIN), { role: 'editor', name: 'Admin' })));
await t('admin cannot remove themselves', assertFails(deleteDoc(doc(adm, 'members', ADMIN))));
await t('editor cannot remove a member', assertFails(deleteDoc(doc(edi, 'members', 'new@example.com'))));
await t('admin removes another member', assertSucceeds(deleteDoc(doc(adm, 'members', 'new@example.com'))));

// access requests (anyone with Google can ask; faculty approve or decline)
const REQ = 'req@example.com', req = google(REQ), req2 = google('req2@example.com'), anonReq = env.authenticatedContext('mo-ok', { firebase: { sign_in_provider: 'anonymous' } }).firestore();
const rq = (email, extra = {}) => ({ email, name: 'Dr Requester', requestedAt: 5, ...extra });
const approve = async (db, email, role = 'editor') => { const b = writeBatch(db); b.set(doc(db, 'members', email), { role, name: 'Dr Requester' }); b.delete(doc(db, 'accessRequests', email)); await b.commit(); };
await t('requester files own request', assertSucceeds(setDoc(doc(req, 'accessRequests', REQ), rq(REQ))));
await t('requester reads own request', assertSucceeds(getDoc(doc(req, 'accessRequests', REQ))));
await t('requester updates own request', assertSucceeds(setDoc(doc(req, 'accessRequests', REQ), rq(REQ, { name: 'Dr R Two', requestedAt: 6 }))));
await t('requester cannot list requests', assertFails(getDocs(collection(req, 'accessRequests'))));
await t('stranger cannot list requests', assertFails(getDocs(collection(stranger, 'accessRequests'))));
await t('stranger cannot read another request', assertFails(getDoc(doc(stranger, 'accessRequests', REQ))));
await t('MO cannot list requests', assertFails(getDocs(collection(mo, 'accessRequests'))));
await t('signed out cannot list requests', assertFails(getDocs(collection(nobody, 'accessRequests'))));
await t('request for someone else\'s email', assertFails(setDoc(doc(req2, 'accessRequests', REQ), rq(REQ))));
await t('request whose email field differs', assertFails(setDoc(doc(req2, 'accessRequests', 'req2@example.com'), rq(REQ))));
await t('request with an upper-case id', assertFails(setDoc(doc(google('Req3@Example.com'), 'accessRequests', 'Req3@Example.com'), rq('Req3@Example.com'))));
await t('request with an extra key', assertFails(setDoc(doc(req2, 'accessRequests', 'req2@example.com'), rq('req2@example.com', { role: 'admin' }))));
await t('request without a name', assertFails(setDoc(doc(req2, 'accessRequests', 'req2@example.com'), rq('req2@example.com', { name: '' }))));
await t('request with a 101-character name', assertFails(setDoc(doc(req2, 'accessRequests', 'req2@example.com'), rq('req2@example.com', { name: 'x'.repeat(101) }))));
await t('request with requestedAt not a number', assertFails(setDoc(doc(req2, 'accessRequests', 'req2@example.com'), rq('req2@example.com', { requestedAt: 'now' }))));
await t('anonymous MO cannot file a request', assertFails(setDoc(doc(anonReq, 'accessRequests', 'mo-ok'), rq('mo-ok'))));
await t('unverified email cannot file a request', assertFails(setDoc(doc(google('req2@example.com', false), 'accessRequests', 'req2@example.com'), rq('req2@example.com'))));
await t('signed out cannot file a request', assertFails(setDoc(doc(nobody, 'accessRequests', 'req2@example.com'), rq('req2@example.com'))));
await t('a member cannot file a request', assertFails(setDoc(doc(edi, 'accessRequests', EDITOR), rq(EDITOR))));
await t('requester cannot make themselves a member', assertFails(setDoc(doc(req, 'members', REQ), { role: 'editor', name: 'Dr Requester' })));
await t('requester cannot make themselves a member in a batch', assertFails(approve(req, REQ)));
await t('stranger cannot delete another\'s request', assertFails(deleteDoc(doc(stranger, 'accessRequests', REQ))));
await t('editor lists requests', assertSucceeds(getDocs(collection(edi, 'accessRequests'))));
await t('admin lists requests', assertSucceeds(getDocs(collection(adm, 'accessRequests'))));
await t('editor reads a request', assertSucceeds(getDoc(doc(edi, 'accessRequests', REQ))));
await t('editor cannot edit a request', assertFails(setDoc(doc(edi, 'accessRequests', REQ), rq(REQ, { name: 'Changed' }))));
await t('editor cannot add a member with no request', assertFails(setDoc(doc(edi, 'members', 'norequest@example.com'), { role: 'editor', name: 'N' })));
await t('editor cannot add a member with no request, in a batch', assertFails(approve(edi, 'norequest@example.com')));
await t('editor cannot approve as admin', assertFails(approve(edi, REQ, 'admin')));
await t('editor cannot approve with an extra key', assertFails((async () => { const b = writeBatch(edi); b.set(doc(edi, 'members', REQ), { role: 'editor', name: 'R', x: 1 }); b.delete(doc(edi, 'accessRequests', REQ)); await b.commit(); })()));
await t('editor cannot approve an upper-case id', assertFails(approve(edi, 'Req@example.com')));
await t('editor approves with one batch', assertSucceeds(approve(edi, REQ)));
await t('after approval the request is gone', assertSucceeds((async () => { if ((await getDoc(doc(edi, 'accessRequests', REQ))).exists()) throw new Error('request still there'); })()));
await t('after approval the new member is a member', assertSucceeds(getDoc(doc(req, 'config', 'test'))));
await t('after approval the new editor cannot update a member', assertFails(setDoc(doc(req, 'members', REQ), { role: 'admin', name: 'Dr Requester' })));
await t('editor cannot remove a member', assertFails(deleteDoc(doc(edi, 'members', REQ))));
await t('editor cannot update a member', assertFails(setDoc(doc(edi, 'members', REQ), { role: 'editor', name: 'Renamed' })));
await t('admin can still remove a member', assertSucceeds(deleteDoc(doc(adm, 'members', REQ))));
await t('requester files again', assertSucceeds(setDoc(doc(req, 'accessRequests', REQ), rq(REQ))));
await t('admin approves as admin with one batch', assertSucceeds(approve(adm, REQ, 'admin')));
await t('admin removes that admin', assertSucceeds(deleteDoc(doc(adm, 'members', REQ))));
await t('requester withdraws own request', assertSucceeds((async () => { await setDoc(doc(req2, 'accessRequests', 'req2@example.com'), rq('req2@example.com')); await deleteDoc(doc(req2, 'accessRequests', 'req2@example.com')); })()));
await t('editor declines a request', assertSucceeds((async () => { await setDoc(doc(req2, 'accessRequests', 'req2@example.com'), rq('req2@example.com')); await deleteDoc(doc(edi, 'accessRequests', 'req2@example.com')); })()));
await t('admin adds a member directly (no request)', assertSucceeds(setDoc(doc(adm, 'members', 'direct@example.com'), { role: 'admin', name: 'Direct' })));
await t('admin deletes a request', assertSucceeds((async () => { await setDoc(doc(req2, 'accessRequests', 'req2@example.com'), rq('req2@example.com')); await deleteDoc(doc(adm, 'accessRequests', 'req2@example.com')); })()));
await t('admin removes the direct member', assertSucceeds(deleteDoc(doc(adm, 'members', 'direct@example.com'))));

// attempts
await t('MO submits an attempt', assertSucceeds(setDoc(doc(mo, 'attempts', 'a-new'), att('mo-ok'))));
await t('attempt cannot be rewritten', assertFails(setDoc(doc(mo, 'attempts', 'a-new'), att('mo-ok', { score: 1, pass: true }))));
await t('attempt cannot be rewritten by an editor', assertFails(setDoc(doc(edi, 'attempts', 'a-new'), att('mo-ok', { score: 1 }))));
await t('attempt for another uid', assertFails(setDoc(doc(mo, 'attempts', 'a-x'), att('mo-other', { name: 'Dr Other' }))));
await t('attempt under another name', assertFails(setDoc(doc(mo, 'attempts', 'a-x'), att('mo-ok', { name: 'Dr Someone Else' }))));
await t('attempt with no items', assertFails(setDoc(doc(mo, 'attempts', 'a-x'), att('mo-ok', { items: [] }))));
await t('attempt with 101 items', assertFails(setDoc(doc(mo, 'attempts', 'a-x'), att('mo-ok', { items: Array(101).fill(item) }))));
await t('attempt with 100 items', assertSucceeds(setDoc(doc(mo, 'attempts', 'a-100'), att('mo-ok', { items: Array(100).fill(item), total: 100 }))));
await t('attempt with extra field', assertFails(setDoc(doc(mo, 'attempts', 'a-x'), att('mo-ok', { bonus: 1 }))));
await t('attempt with extra settings field', assertFails(setDoc(doc(mo, 'attempts', 'a-x'), att('mo-ok', { settings: { count: 1, passMark: 60, minutes: 10, x: 1 } }))));
await t('attempt with an item with extra field', assertFails(setDoc(doc(mo, 'attempts', 'a-x'), att('mo-ok', { items: [{ ...item, x: 1 }] }))));
await t('old-passphrase MO cannot submit', assertFails(setDoc(doc(moOld, 'attempts', 'a-x'), att('mo-old', { name: 'Dr Old' }))));
await t('MO without session cannot submit', assertFails(setDoc(doc(moNoSession, 'attempts', 'a-x'), att('mo-none'))));
await t('editor cannot submit an attempt', assertFails(setDoc(doc(edi, 'attempts', 'a-x'), att('g-' + EDITOR))));
await t('signed out cannot submit', assertFails(setDoc(doc(nobody, 'attempts', 'a-x'), att('mo-ok'))));
await t('MO reads own attempt', assertSucceeds(getDoc(doc(mo, 'attempts', 'a-mo'))));
await t('MO lists own attempts', assertSucceeds(getDocs(query(collection(mo, 'attempts'), where('uid', '==', 'mo-ok')))));
await t('MO cannot read another\'s attempt', assertFails(getDoc(doc(mo, 'attempts', 'a-other'))));
await t('MO cannot list all attempts', assertFails(getDocs(collection(mo, 'attempts'))));
await t('MO cannot list another\'s attempts', assertFails(getDocs(query(collection(mo, 'attempts'), where('uid', '==', 'mo-other')))));
await t('editor lists attempts', assertSucceeds(getDocs(collection(edi, 'attempts'))));
await t('stranger cannot read attempts', assertFails(getDoc(doc(stranger, 'attempts', 'a-mo'))));
await t('signed out cannot read attempts', assertFails(getDoc(doc(nobody, 'attempts', 'a-mo'))));
await t('editor cannot delete an attempt', assertFails(deleteDoc(doc(edi, 'attempts', 'a-mo'))));
await t('MO cannot delete own attempt', assertFails(deleteDoc(doc(mo, 'attempts', 'a-mo'))));
await t('admin deletes an attempt', assertSucceeds(deleteDoc(doc(adm, 'attempts', 'a-mo'))));

// new settings fields: maxAttempts (1..10) and hardCount (0..100), both optional
await t('settings with maxAttempts and hardCount', assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { maxAttempts: 2, hardCount: 4 }))));
await t('settings without them still valid (old document)', assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN))));
await t('maxAttempts 1 and 10 ok', assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { maxAttempts: 1 }))));
await t('maxAttempts 10 ok', assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { maxAttempts: 10 }))));
await t('maxAttempts 0 refused', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { maxAttempts: 0 }))));
await t('maxAttempts 11 refused', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { maxAttempts: 11 }))));
await t('maxAttempts fractional refused', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { maxAttempts: 1.5 }))));
await t('maxAttempts string refused', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { maxAttempts: '2' }))));
await t('hardCount 0 and 100 ok', assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { hardCount: 0 }))));
await t('hardCount 100 ok', assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { hardCount: 100 }))));
await t('hardCount -1 refused', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { hardCount: -1 }))));
await t('hardCount 101 refused', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { hardCount: 101 }))));
await t('hardCount fractional refused', assertFails(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { hardCount: 2.5 }))));
await t('editor cannot save the new settings', assertFails(setDoc(doc(edi, 'config', 'test'), settings(EDITOR, { maxAttempts: 3, hardCount: 4 }))));
await t('MO reads settings with the new fields', (async () => {
  await assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { maxAttempts: 3, hardCount: 4 })));
  const s = await assertSucceeds(getDoc(doc(mo, 'config', 'test')));
  if (s.data().maxAttempts !== 3 || s.data().hardCount !== 4) throw new Error('fields missing');
})());

// attemptNo on attempts (optional, 1..10)
await t('attempt with attemptNo 1', assertSucceeds(setDoc(doc(mo, 'attempts', 'an-1'), att('mo-ok', { attemptNo: 1 }))));
await t('attempt with attemptNo 10', assertSucceeds(setDoc(doc(mo, 'attempts', 'an-10'), att('mo-ok', { attemptNo: 10 }))));
await t('attempt with attemptNo 0 refused', assertFails(setDoc(doc(mo, 'attempts', 'an-x'), att('mo-ok', { attemptNo: 0 }))));
await t('attempt with attemptNo 11 refused', assertFails(setDoc(doc(mo, 'attempts', 'an-x'), att('mo-ok', { attemptNo: 11 }))));
await t('attempt with attemptNo as a string refused', assertFails(setDoc(doc(mo, 'attempts', 'an-x'), att('mo-ok', { attemptNo: '1' }))));
await t('attempt with attemptNo fractional refused', assertFails(setDoc(doc(mo, 'attempts', 'an-x'), att('mo-ok', { attemptNo: 1.5 }))));

// attemptCounts: an MO may only create at 1 and raise by exactly 1 up to maxAttempts; faculty set or delete
const K = 'cohort-2026__dr-mo', cnt = (n, extra = {}) => ({ n, updatedAt: 9, ...extra });
await env.withSecurityRulesDisabled(ctx => setDoc(doc(ctx.firestore(), 'config', 'test'), settings(ADMIN, { maxAttempts: 2 })));
await t('MO creates a counter at 1', assertSucceeds(setDoc(doc(mo, 'attemptCounts', K), cnt(1))));
await t('MO reads own counter', assertSucceeds(getDoc(doc(mo, 'attemptCounts', K))));
await t('another MO reads a counter (by key)', assertSucceeds(getDoc(doc(moOther, 'attemptCounts', K))));
await t('MO cannot list all counters (only get by key)', assertFails(getDocs(collection(mo, 'attemptCounts'))));
await t('MO cannot create at 2', assertFails(setDoc(doc(mo, 'attemptCounts', 'k-two'), cnt(2))));
await t('MO cannot create at 0', assertFails(setDoc(doc(mo, 'attemptCounts', 'k-zero'), cnt(0))));
await t('MO cannot create with an extra field', assertFails(setDoc(doc(mo, 'attemptCounts', 'k-extra'), cnt(1, { who: 'me' }))));
await t('MO cannot create without updatedAt', assertFails(setDoc(doc(mo, 'attemptCounts', 'k-nots'), { n: 1 })));
await t('MO cannot create with n as a string', assertFails(setDoc(doc(mo, 'attemptCounts', 'k-str'), cnt('1'))));
await t('MO cannot skip: 1 to 3 refused', assertFails(setDoc(doc(mo, 'attemptCounts', K), cnt(3))));
await t('MO cannot rewrite the same value', assertFails(setDoc(doc(mo, 'attemptCounts', K), cnt(1))));
await t('MO raises 1 to 2', assertSucceeds(setDoc(doc(mo, 'attemptCounts', K), cnt(2))));
await t('MO cannot lower 2 to 1', assertFails(setDoc(doc(mo, 'attemptCounts', K), cnt(1))));
await t('MO cannot lower 2 to 0', assertFails(setDoc(doc(mo, 'attemptCounts', K), cnt(0))));
await t('MO cannot go beyond maxAttempts (2 to 3)', assertFails(setDoc(doc(mo, 'attemptCounts', K), cnt(3))));
await t('MO cannot delete a counter', assertFails(deleteDoc(doc(mo, 'attemptCounts', K))));
await t('maxAttempts raised to 3 lets the MO go to 3', (async () => {
  await assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN, { maxAttempts: 3 })));
  await assertSucceeds(setDoc(doc(mo, 'attemptCounts', K), cnt(3)));
})());
await t('MO cannot go to 4 with maxAttempts 3', assertFails(setDoc(doc(mo, 'attemptCounts', K), cnt(4))));
await t('with no maxAttempts the limit is 2', (async () => {
  await assertSucceeds(setDoc(doc(adm, 'config', 'test'), settings(ADMIN)));
  await assertSucceeds(setDoc(doc(moOther, 'attemptCounts', 'k-def'), cnt(1)));
  await assertSucceeds(setDoc(doc(moOther, 'attemptCounts', 'k-def'), cnt(2)));
  await assertFails(setDoc(doc(moOther, 'attemptCounts', 'k-def'), cnt(3)));
})());
await t('old-passphrase MO cannot create a counter', assertFails(setDoc(doc(moOld, 'attemptCounts', 'k-old'), cnt(1))));
await t('old-passphrase MO cannot read a counter', assertFails(getDoc(doc(moOld, 'attemptCounts', K))));
await t('MO without session cannot create a counter', assertFails(setDoc(doc(moNoSession, 'attemptCounts', 'k-nos'), cnt(1))));
await t('MO without session cannot read a counter', assertFails(getDoc(doc(moNoSession, 'attemptCounts', K))));
await t('signed out cannot read a counter', assertFails(getDoc(doc(nobody, 'attemptCounts', K))));
await t('signed out cannot create a counter', assertFails(setDoc(doc(nobody, 'attemptCounts', 'k-out'), cnt(1))));
await t('stranger (Google, not faculty) cannot read a counter', assertFails(getDoc(doc(stranger, 'attemptCounts', K))));
await t('stranger cannot create a counter', assertFails(setDoc(doc(stranger, 'attemptCounts', 'k-str2'), cnt(1))));
await t('key with capital letters refused', assertFails(setDoc(doc(mo, 'attemptCounts', 'Cohort__Mo'), cnt(1))));
await t('key with a space refused', assertFails(setDoc(doc(mo, 'attemptCounts', 'a b'), cnt(1))));
await t('key with a dot refused', assertFails(setDoc(doc(mo, 'attemptCounts', 'a.b'), cnt(1))));
await t('key of 120 characters ok', assertSucceeds(setDoc(doc(mo, 'attemptCounts', 'a'.repeat(120)), cnt(1))));
await t('key of 121 characters refused', assertFails(setDoc(doc(mo, 'attemptCounts', 'a'.repeat(121)), cnt(1))));
await t('key with underscores and dashes ok', assertSucceeds(setDoc(doc(moOther, 'attemptCounts', 'c-1__dr_mo-2'), cnt(1))));
await t('editor sets a counter to any value', assertSucceeds(setDoc(doc(edi, 'attemptCounts', K), cnt(7))));
await t('editor sets a counter to 0', assertSucceeds(setDoc(doc(edi, 'attemptCounts', K), cnt(0))));
await t('editor cannot set above 10', assertFails(setDoc(doc(edi, 'attemptCounts', K), cnt(11))));
await t('editor cannot set below 0', assertFails(setDoc(doc(edi, 'attemptCounts', K), cnt(-1))));
await t('editor cannot add a field to a counter', assertFails(setDoc(doc(edi, 'attemptCounts', K), cnt(1, { x: 1 }))));
await t('editor cannot use a bad key', assertFails(setDoc(doc(edi, 'attemptCounts', 'Bad Key'), cnt(1))));
await t('editor creates a counter', assertSucceeds(setDoc(doc(edi, 'attemptCounts', 'k-fac'), cnt(2))));
await t('editor reads and lists counters', assertSucceeds(getDocs(collection(edi, 'attemptCounts'))));
await t('editor deletes a counter (another attempt)', assertSucceeds(deleteDoc(doc(edi, 'attemptCounts', K))));
await t('MO can start again after the counter is deleted', assertSucceeds(setDoc(doc(mo, 'attemptCounts', K), cnt(1))));
await t('admin deletes a counter', assertSucceeds(deleteDoc(doc(adm, 'attemptCounts', 'k-fac'))));
await t('ODD (mistyped role) cannot set a counter', assertFails(setDoc(doc(odd, 'attemptCounts', K), cnt(0))));
await t('stranger cannot delete a counter', assertFails(deleteDoc(doc(stranger, 'attemptCounts', K))));
await t('signed out cannot delete a counter', assertFails(deleteDoc(doc(nobody, 'attemptCounts', K))));
await t('no config/test: MO cannot raise a counter', (async () => {
  await env.withSecurityRulesDisabled(async ctx => { await deleteDoc(doc(ctx.firestore(), 'config', 'test')); });
  await assertFails(setDoc(doc(mo, 'attemptCounts', K), cnt(2)));
  await env.withSecurityRulesDisabled(ctx => setDoc(doc(ctx.firestore(), 'config', 'test'), settings(ADMIN)));
})());

// the old question paths are closed (15 Oct 2026: questions live in qbank/, not Firebase). Leftover documents
// (seeded above, as in the live project) can no longer be read or written by anyone; an admin deletes them in the console.
for (const [who, db] of [['admin', adm], ['editor', edi], ['MO', mo], ['stranger', stranger], ['signed out', nobody]]) {
  await t(`${who} cannot read an old question`, assertFails(getDoc(doc(db, 'questions', 'q-active'))));
  await t(`${who} cannot list old questions`, assertFails(getDocs(collection(db, 'questions'))));
  await t(`${who} cannot read an old question's history`, assertFails(getDocs(collection(db, 'questions', 'q-active', 'history'))));
  await t(`${who} cannot write a question`, assertFails(setDoc(doc(db, 'questions', 'q-new-' + who.replace(' ', '')), { stem: 'x' })));
  await t(`${who} cannot read the old topic list`, assertFails(getDoc(doc(db, 'config', 'topics'))));
  await t(`${who} cannot write a topic list`, assertFails(setDoc(doc(db, 'config', 'topics'), { list: ['Airway'] })));
}
await t('admin cannot delete an old question through the app', assertFails(deleteDoc(doc(adm, 'questions', 'q-draft'))));
await t('attempt item with a long topic is accepted (stored by the app up to 240)', assertSucceeds(setDoc(doc(mo, 'attempts', 'tp-att'), att('mo-ok', { items: [{ ...item, topic: 'a'.repeat(240) }] }))));

// passphrase rotation locks old sessions out
await t('admin rotates the passphrase', assertSucceeds(setDoc(doc(adm, 'config', 'access'), { passphrase: 'new-passphrase-9' })));
await t('after rotation: MO cannot read the test settings', assertFails(getDoc(doc(mo, 'config', 'test'))));
await t('after rotation: MO cannot read settings', assertFails(getDoc(doc(mo, 'config', 'test'))));
await t('after rotation: MO cannot submit', assertFails(setDoc(doc(mo, 'attempts', 'a-after'), att('mo-ok'))));
await t('after rotation: old passphrase makes no session', assertFails(setDoc(doc(anon('mo-r1'), 'sessions', 'mo-r1'), { name: 'R', pass: PASS, at: 1 })));
await t('after rotation: new passphrase works', assertSucceeds(setDoc(doc(anon('mo-r2'), 'sessions', 'mo-r2'), { name: 'R', pass: 'new-passphrase-9', at: 1 })));
await t('after rotation: new session reads the test settings', assertSucceeds(getDoc(doc(anon('mo-r2'), 'config', 'test'))));
await t('after rotation: owner still reads own attempt', assertSucceeds(getDoc(doc(moOther, 'attempts', 'a-other'))));

// the anantf sign-in: a Firebase custom-token sign-in for the person's existing user. Its ID token carries the user
// record's email and email_verified and sign_in_provider 'custom' (checked live on the real project, 6 Dec 2026), so
// the same rules give the same answers as for the Google button: admin, editor, no member row, unverified.
const viaAnantf = (email, verified = true) => env.authenticatedContext('g-' + email, { email, email_verified: verified, firebase: { sign_in_provider: 'custom' } }).firestore();
const cAdm = viaAnantf(ADMIN), cEdi = viaAnantf(EDITOR), cStranger = viaAnantf('someone@example.com'), cUnv = viaAnantf(EDITOR, false);
await t('anantf admin reads the passphrase', assertSucceeds(getDoc(doc(cAdm, 'config', 'access'))));
await t('anantf admin saves settings', assertSucceeds(setDoc(doc(cAdm, 'config', 'test'), settings(ADMIN, { count: 25 }))));
await t('anantf admin lists members', assertSucceeds(getDocs(collection(cAdm, 'members'))));
await t('anantf editor lists attempts', assertSucceeds(getDocs(collection(cEdi, 'attempts'))));
await t('anantf editor lists sessions', assertSucceeds(getDocs(collection(cEdi, 'sessions'))));
await t('anantf editor cannot read the passphrase', assertFails(getDoc(doc(cEdi, 'config', 'access'))));
await t('anantf editor cannot save settings', assertFails(setDoc(doc(cEdi, 'config', 'test'), settings(EDITOR))));
await t('anantf editor cannot make an admin', assertFails(setDoc(doc(cEdi, 'members', 'new@example.com'), { role: 'admin', name: 'N' })));
await t('anantf, no member row: no attempts', assertFails(getDocs(collection(cStranger, 'attempts'))));
await t('anantf, no member row: no settings', assertFails(getDoc(doc(cStranger, 'config', 'test'))));
await t('anantf, no member row: reads own (missing) member entry', assertSucceeds(getDoc(doc(cStranger, 'members', 'someone@example.com'))));
await t('anantf, unverified email: not faculty', assertFails(getDocs(collection(cUnv, 'attempts'))));
await t('anantf user cannot make an MO session', assertFails(setDoc(doc(cEdi, 'sessions', 'g-' + EDITOR), { name: 'X', pass: 'new-passphrase-9', at: 1 })));

// no passphrase document: nobody gets in
await env.withSecurityRulesDisabled(ctx => deleteDoc(doc(ctx.firestore(), 'config', 'access')));
await t('no config/access: session refused', assertFails(setDoc(doc(anon('mo-z'), 'sessions', 'mo-z'), { name: 'Z', pass: '', at: 1 })));
await t('no config/access: old session invalid', assertFails(getDoc(doc(anon('mo-r2'), 'config', 'test'))));

// ================= Assessments and Morning CBDs =================
await env.clearFirestore();
const MO1 = 'mo.one@example.com', MO2 = 'mo.two@example.com', AS1 = 'senior.one@example.com', AS2 = 'senior.two@example.com', BOTH = 'mo.senior@example.com';
const person = (email, provider = 'custom', verified = true) => env.authenticatedContext('u-' + email, { email, email_verified: verified, firebase: { sign_in_provider: provider } }).firestore();
const m1 = person(MO1), m2 = person(MO2), a1 = person(AS1), a2 = person(AS2), both = person(BOTH), fac = person(EDITOR, 'google.com'), boss = person(ADMIN, 'google.com');
const ago = min => Timestamp.fromMillis(Date.now() - min * 60000);
const FORM = { kind: 'dops', order: 1, title: 'Made-up form', groups: [{ id: 'g', title: 'G', steps: [{ id: 's1', text: 'Made-up step' }] }] };
const CASE = { procedure: 'Practice', asa: '2', complexity: '3', focus: '' };
const tok = c => c.repeat(32);
const request = (mo, name, extra = {}) => ({ moEmail: mo, moName: name, batch: 'b1', formId: 'f1', caseFields: CASE, status: 'open', createdAt: serverTimestamp(), ...extra });
const marks = (extra = {}) => ({ answers: { s1: 'yes' }, choices: {}, ratings: {}, entrust: 2, score: null, feedback: {}, comment: '', ...extra });
const sheet = (signer, extra = {}) => ({ moEmail: MO1, moName: 'Dr One', batch: 'b1', formId: 'f1', kind: 'dops', form: FORM, caseFields: CASE, ...marks(), assessorEmail: signer, assessorName: signer, signedAt: serverTimestamp(), rev: 1, ...extra });
await env.withSecurityRulesDisabled(async ctx => {
  const db = ctx.firestore();
  await setDoc(doc(db, 'members', ADMIN), { role: 'admin', name: 'Admin' });
  await setDoc(doc(db, 'members', EDITOR), { role: 'editor', name: 'Editor' });
  for (const [e, n] of [[AS1, 'Dr Senior One'], [AS2, 'Dr Senior Two'], [BOTH, 'Dr Both']]) await setDoc(doc(db, 'members', e), { role: 'assessor', name: n });
  for (const [e, n] of [[MO1, 'Dr One'], [MO2, 'Dr Two'], [BOTH, 'Dr Both']]) await setDoc(doc(db, 'mos', e), { name: n, batch: 'b1', start: '2026-12-01' });
  await setDoc(doc(db, 'config', 'access'), { passphrase: PASS });
  await setDoc(doc(db, 'config', 'test'), settings(ADMIN));
  await setDoc(doc(db, 'sessions', 'anon-mo'), { name: 'Dr One', pass: PASS, at: 1 });
  await setDoc(doc(db, 'attempts', 'att1'), att('anon-mo'));
  await setDoc(doc(db, 'attemptCounts', 'b__one'), { n: 1, updatedAt: 1 });
  await setDoc(doc(db, 'forms', 'f1'), FORM);
  await setDoc(doc(db, 'forms', 'c1'), { kind: 'cbd', order: 1, title: 'Made-up case', story: 's', questions: ['q'] });
  await setDoc(doc(db, 'requests', tok('e')), request(MO1, 'Dr One', { createdAt: ago(16) }));       // expired
  await setDoc(doc(db, 'requests', tok('x')), request(MO1, 'Dr One', { status: 'cancelled', createdAt: ago(1) }));
  await setDoc(doc(db, 'requests', tok('o')), request(MO2, 'Dr Two', { createdAt: ago(1) }));       // another MO's, open
  await setDoc(doc(db, 'requests', tok('s')), request(BOTH, 'Dr Both', { createdAt: ago(1) }));     // an assessor who is also an MO
  await setDoc(doc(db, 'signoffs', tok('n')), sheet(AS1, { moEmail: MO2, moName: 'Dr Two', signedAt: ago(1) }));
  await setDoc(doc(db, 'signoffs', tok('l')), sheet(AS1, { signedAt: ago(16) }));
  await setDoc(doc(db, 'signoffs', tok('n'), 'history', '0'), sheet(AS1, { moEmail: MO2, signedAt: ago(1) }));
  await setDoc(doc(db, 'attendance', 'c1__' + MO2), { batch: 'b1', caseId: 'c1', moEmail: MO2, leaderEmail: AS1, leaderName: AS1, at: ago(1) });
  await setDoc(doc(db, 'cbdSessions', 'b1__c1'), { batch: 'b1', caseId: 'c1', leaderEmail: AS1, leaderName: AS1, done: true, updatedAt: ago(1) });
});
const newReq = (db, id, data) => setDoc(doc(db, 'requests', id), data);
// the one write that signs: the sign-off created and the request marked used (the same shape as js/portal/cloud.js)
const sign = (db, rid, signer, extra = {}, use = {}) => { const b = writeBatch(db); b.set(doc(db, 'signoffs', rid), sheet(signer, extra)); b.update(doc(db, 'requests', rid), { status: 'used', usedBy: signer, ...use }); return b.commit(); };

// ---- an MO's own things ----
await t('P: MO makes their own request', assertSucceeds(newReq(m1, tok('a'), request(MO1, 'Dr One'))));
await t('P: MO reads forms', assertSucceeds(getDocs(collection(m1, 'forms'))));
await t('P: MO reads own enrolment', assertSucceeds(getDoc(doc(m1, 'mos', MO1))));
await t('P: MO lists own requests', assertSucceeds(getDocs(query(collection(m1, 'requests'), where('moEmail', '==', MO1)))));
await t('P: MO lists own sign-offs', assertSucceeds(getDocs(query(collection(m1, 'signoffs'), where('moEmail', '==', MO1)))));
await t('P: MO lists own attendance', assertSucceeds(getDocs(query(collection(m1, 'attendance'), where('moEmail', '==', MO1)))));
await t('P: request with a short id', assertFails(newReq(m1, 'abc', request(MO1, 'Dr One'))));
await t('P: request in another MO\'s name', assertFails(newReq(m1, tok('b'), request(MO2, 'Dr Two'))));
await t('P: request with a typed name', assertFails(newReq(m1, tok('b'), request(MO1, 'Dr Someone Else'))));
await t('P: request for another batch', assertFails(newReq(m1, tok('b'), request(MO1, 'Dr One', { batch: 'b2' }))));
await t('P: request dated in the future (longer life)', assertFails(newReq(m1, tok('b'), request(MO1, 'Dr One', { createdAt: Timestamp.fromMillis(Date.now() + 3600000) }))));
await t('P: request already used', assertFails(newReq(m1, tok('b'), request(MO1, 'Dr One', { status: 'used' }))));
await t('P: request for a case, not an assessment', assertFails(newReq(m1, tok('b'), request(MO1, 'Dr One', { formId: 'c1' }))));
await t('P: request with an extra field', assertFails(newReq(m1, tok('b'), request(MO1, 'Dr One', { patient: 'x' }))));
await t('P: request with a bad ASA', assertFails(newReq(m1, tok('b'), request(MO1, 'Dr One', { caseFields: { ...CASE, asa: '9' } }))));

// P2: an MO cannot sign, edit, mark, enrol, or read others
await t('P2 MO cannot create a sign-off', assertFails(setDoc(doc(m1, 'signoffs', tok('a')), sheet(MO1))));
await t('P2 MO cannot sign their own request', assertFails(sign(m1, tok('a'), MO1)));
await t('P2 MO cannot sign another MO\'s request', assertFails(sign(m1, tok('o'), MO1, { moEmail: MO2, moName: 'Dr Two' })));
await t('P2 MO cannot sign as a senior', assertFails(sign(m1, tok('a'), AS1)));
await t('P2 MO cannot edit a sign-off about them', assertFails(updateDoc(doc(m1, 'signoffs', tok('l')), { comment: 'changed', rev: 2, correctedAt: serverTimestamp() })));
await t('P2 MO cannot delete a sign-off', assertFails(deleteDoc(doc(m1, 'signoffs', tok('l')))));
await t('P2 MO cannot mark their request used', assertFails(updateDoc(doc(m1, 'requests', tok('a')), { status: 'used', usedBy: MO1 })));
await t('P2 MO cannot mark attendance', assertFails(setDoc(doc(m1, 'attendance', 'c1__' + MO1), { batch: 'b1', caseId: 'c1', moEmail: MO1, leaderEmail: MO1, leaderName: MO1, at: serverTimestamp() })));
await t('P2 MO cannot remove attendance', assertFails(deleteDoc(doc(m2, 'attendance', 'c1__' + MO2))));
await t('P2 MO cannot lead a CBD', assertFails(setDoc(doc(m1, 'cbdSessions', 'b1__c1'), { batch: 'b1', caseId: 'c1', leaderEmail: MO1, leaderName: MO1, done: true, updatedAt: serverTimestamp() })));
await t('P2 MO cannot change their enrolment', assertFails(setDoc(doc(m1, 'mos', MO1), { name: 'Dr One', batch: 'b1', start: '2026-12-20' })));
await t('P2 a new account cannot enrol itself', assertFails(setDoc(doc(person('new@example.com'), 'mos', 'new@example.com'), { name: 'New', batch: 'b1', start: '2026-12-01' })));
await t('P2 MO cannot make themself an assessor', assertFails(setDoc(doc(m1, 'members', MO1), { role: 'assessor', name: 'x' })));
await t('P2 MO cannot ask to be faculty', assertFails(setDoc(doc(m1, 'accessRequests', MO1), { email: MO1, name: 'Dr One', requestedAt: 1 })));
await t('P2 MO cannot write a form', assertFails(setDoc(doc(m1, 'forms', 'f1'), FORM)));
for (const [what, p] of [
  ['another enrolment', getDoc(doc(m1, 'mos', MO2))], ['the MO list', getDocs(collection(m1, 'mos'))],
  ['another request', getDoc(doc(m1, 'requests', tok('o')))], ['all requests', getDocs(collection(m1, 'requests'))], ['another MO\'s requests', getDocs(query(collection(m1, 'requests'), where('moEmail', '==', MO2)))],
  ['another sign-off', getDoc(doc(m1, 'signoffs', tok('n')))], ['all sign-offs', getDocs(collection(m1, 'signoffs'))], ['another MO\'s sign-offs', getDocs(query(collection(m1, 'signoffs'), where('moEmail', '==', MO2)))],
  ['another history', getDoc(doc(m1, 'signoffs', tok('n'), 'history', '0'))],
  ['another attendance', getDoc(doc(m1, 'attendance', 'c1__' + MO2))], ['all attendance', getDocs(collection(m1, 'attendance'))], ['the CBD sessions', getDocs(collection(m1, 'cbdSessions'))],
  ['MCQ results', getDocs(collection(m1, 'attempts'))], ['the members', getDocs(collection(m1, 'members'))],
]) await t('P2 MO cannot read ' + what, assertFails(p));

// P3: the passphrase session, a signed-in stranger, unverified and signed out get nothing
const outsiders = [['passphrase session', anon('anon-mo')], ['stranger (anantf)', person('who@example.com')], ['stranger (Google)', person('who@example.com', 'google.com')], ['unverified MO email', person(MO1, 'custom', false)], ['unverified senior email', person(AS1, 'custom', false)], ['signed out', env.unauthenticatedContext().firestore()]];
await t('P3 control: the passphrase session is a valid MCQ login', assertSucceeds(getDoc(doc(anon('anon-mo'), 'config', 'test'))));
for (const [who, db] of outsiders) {
  for (const [c, id] of [['mos', MO1], ['forms', 'f1'], ['requests', tok('o')], ['signoffs', tok('n')], ['cbdSessions', 'b1__c1'], ['attendance', 'c1__' + MO2]]) {
    await t(`P3 ${who}: no get ${c}`, assertFails(getDoc(doc(db, c, id))));
    await t(`P3 ${who}: no list ${c}`, assertFails(getDocs(collection(db, c))));
    await t(`P3 ${who}: no write ${c}`, assertFails(setDoc(doc(db, c, tok('q')), { a: 1 })));
  }
  await t(`P3 ${who}: no history`, assertFails(getDoc(doc(db, 'signoffs', tok('n'), 'history', '0'))));
  await t(`P3 ${who}: no query for an MO's sign-offs`, assertFails(getDocs(query(collection(db, 'signoffs'), where('moEmail', '==', MO1)))));
  await t(`P3 ${who}: cannot sign`, assertFails(sign(db, tok('a'), 'who@example.com')));
  await t(`P3 ${who}: cannot make a request`, assertFails(newReq(db, tok('c'), request(MO1, 'Dr One'))));
}

// P5: the signer is the token; an assessor manages nothing and reads no MCQ results
await t('P5 sign as another senior', assertFails(sign(a1, tok('a'), AS2)));
await t('P5 request marked used by someone else', assertFails(sign(a1, tok('a'), AS1, {}, { usedBy: AS2 })));
await t('P5 typed signer name', assertFails(sign(a1, tok('a'), AS1, { assessorName: 'Prof Somebody' })));
await t('P5 assessor cannot add a member', assertFails(setDoc(doc(a1, 'members', 'x@example.com'), { role: 'assessor', name: 'x' })));
await t('P5 assessor cannot promote themself', assertFails(setDoc(doc(a1, 'members', AS1), { role: 'admin', name: 'x' })));
await t('P5 assessor cannot list members', assertFails(getDocs(collection(a1, 'members'))));
await t('P5 assessor reads own member entry', assertSucceeds(getDoc(doc(a1, 'members', AS1))));
await t('P5 assessor cannot list access requests', assertFails(getDocs(collection(a1, 'accessRequests'))));
await t('P5 assessor cannot delete a session', assertFails(deleteDoc(doc(a1, 'sessions', 'anon-mo'))));
await t('P5 assessor cannot list sessions', assertFails(getDocs(collection(a1, 'sessions'))));
await t('P5 assessor cannot read settings', assertFails(getDoc(doc(a1, 'config', 'test'))));
await t('P5 assessor cannot save settings', assertFails(setDoc(doc(a1, 'config', 'test'), settings(AS1))));
await t('P5 assessor cannot read the passphrase', assertFails(getDoc(doc(a1, 'config', 'access'))));
await t('P5 assessor cannot read an MCQ result', assertFails(getDoc(doc(a1, 'attempts', 'att1'))));
await t('P5 assessor cannot list MCQ results', assertFails(getDocs(collection(a1, 'attempts'))));
await t('P5 assessor cannot read attempt counts', assertFails(getDocs(collection(a1, 'attemptCounts'))));
await t('P5 assessor cannot grant attempts', assertFails(setDoc(doc(a1, 'attemptCounts', 'b__one'), { n: 0, updatedAt: 2 })));
await t('P5 assessor cannot enrol an MO', assertFails(setDoc(doc(a1, 'mos', 'n@example.com'), { name: 'N', batch: 'b1', start: '2026-12-01' })));
await t('P5 assessor cannot remove an MO', assertFails(deleteDoc(doc(a1, 'mos', MO1))));
await t('P5 assessor cannot write a form', assertFails(setDoc(doc(a1, 'forms', 'f1'), FORM)));
await t('P5 assessor cannot list others\' sign-offs', assertFails(getDocs(collection(a2, 'signoffs'))));
await t('P5 assessor cannot read a sign-off they did not sign', assertFails(getDoc(doc(a2, 'signoffs', tok('n')))));
await t('P5 assessor lists the MOs', assertSucceeds(getDocs(collection(a1, 'mos'))));

// P4: a request works once
await t('P4 expired request refused', assertFails(sign(a1, tok('e'), AS1)));
await t('P4 cancelled request refused', assertFails(sign(a1, tok('x'), AS1)));
await t('P4 self-signed refused (an assessor who is also the MO)', assertFails(sign(both, tok('s'), BOTH, { moEmail: BOTH, moName: 'Dr Both' })));
await t('P4 a sign-off without using the request', assertFails(setDoc(doc(a1, 'signoffs', tok('a')), sheet(AS1))));
await t('P4 using a request without a sign-off', assertFails(updateDoc(doc(a1, 'requests', tok('a')), { status: 'used', usedBy: AS1 })));
await t('P4 a sign-off with no request at all', assertFails(setDoc(doc(a1, 'signoffs', tok('z')), sheet(AS1))));
await t('P4 sign-off for a different MO than asked', assertFails(sign(a1, tok('a'), AS1, { moEmail: MO2, moName: 'Dr Two' })));
await t('P4 sign-off with changed case fields', assertFails(sign(a1, tok('a'), AS1, { caseFields: { ...CASE, asa: '5' } })));
await t('P4 sign-off dated by the phone', assertFails(sign(a1, tok('a'), AS1, { signedAt: ago(60) })));
await t('P4 sign-off with a pass field', assertFails(sign(a1, tok('a'), AS1, { pass: true })));
await t('P4 score out of range', assertFails(sign(a1, tok('a'), AS1, { score: 10 })));
await t('P4 entrustment out of range', assertFails(sign(a1, tok('a'), AS1, { entrust: 4 })));
await t('MO cancels their own request', assertSucceeds((async () => { await newReq(m1, tok('d'), request(MO1, 'Dr One')); await updateDoc(doc(m1, 'requests', tok('d')), { status: 'cancelled' }); })()));
await t('P4 then it cannot be signed', assertFails(sign(a1, tok('d'), AS1)));
await t('P4 a cancelled request cannot be reopened', assertFails(updateDoc(doc(m1, 'requests', tok('d')), { status: 'open' })));
await t('a senior signs: one atomic write', assertSucceeds(sign(a1, tok('a'), AS1, { assessorName: 'Dr Senior One' })));
await t('P4 the same senior cannot use it again', assertFails(sign(a1, tok('a'), AS1)));
await t('P4 another senior cannot use it again', assertFails(sign(a2, tok('a'), AS2)));
await t('P4 the MO cannot cancel a used request', assertFails(updateDoc(doc(m1, 'requests', tok('a')), { status: 'cancelled' })));
await newReq(m1, tok('r'), request(MO1, 'Dr One'));
const race = await Promise.allSettled([sign(a1, tok('r'), AS1), sign(a2, tok('r'), AS2)]);
await t('P4 two seniors at once: exactly one signs', (async () => { if (race.filter(x => x.status === 'fulfilled').length !== 1) throw new Error(JSON.stringify(race.map(x => x.status))); })());
await t('P4 and there is one sign-off, by the winner', env.withSecurityRulesDisabled(async ctx => {
  const s = (await getDoc(doc(ctx.firestore(), 'signoffs', tok('r')))).data(), r = (await getDoc(doc(ctx.firestore(), 'requests', tok('r')))).data();
  const winner = race[0].status === 'fulfilled' ? AS1 : AS2;
  if (s.assessorEmail !== winner || r.usedBy !== winner) throw new Error('mixed up: ' + s.assessorEmail + ' / ' + r.usedBy);
}));
await t('P faculty may sign as an assessor does', assertSucceeds((async () => { await newReq(m1, tok('f'), request(MO1, 'Dr One')); await sign(fac, tok('f'), EDITOR); })()));
await t('the signer reads it', assertSucceeds(getDoc(doc(a1, 'signoffs', tok('a')))));
await t('the MO reads it', assertSucceeds(getDoc(doc(m1, 'signoffs', tok('a')))));
await t('faculty read all sign-offs', assertSucceeds(getDocs(collection(fac, 'signoffs'))));
await t('faculty read all attendance', assertSucceeds(getDocs(collection(fac, 'attendance'))));
await t('a senior checks a sign-off that is not there yet', assertSucceeds(getDoc(doc(a2, 'signoffs', tok('y')))));

// P7: corrections keep the earlier version, by the signer, within 15 minutes
const correct = async (db, rid, { change = { comment: 'fixed' }, history, rev, noHistory = false } = {}) => {
  let cur; await env.withSecurityRulesDisabled(async ctx => { cur = (await getDoc(doc(ctx.firestore(), 'signoffs', rid))).data(); });
  const b = writeBatch(db);
  if (!noHistory) b.set(doc(db, 'signoffs', rid, 'history', String(cur.rev)), history || cur);
  b.update(doc(db, 'signoffs', rid), { ...change, rev: rev ?? cur.rev + 1, correctedAt: serverTimestamp() });
  return b.commit();
};
await t('P7 correction without keeping the old version', assertFails(correct(a1, tok('a'), { noHistory: true })));
await t('P7 correction keeping a doctored old version', assertFails(correct(a1, tok('a'), { history: sheet(AS1, { comment: 'never said', signedAt: ago(1) }) })));
await t('P7 correction by another senior', assertFails(correct(a2, tok('a'))));
await t('P7 correction by an admin who did not sign', assertFails(correct(boss, tok('a'))));
await t('P7 correction by the MO', assertFails(correct(m1, tok('a'))));
await t('P7 correction after 15 minutes', assertFails(correct(a1, tok('l'))));
await t('P7 cannot change who it is about', assertFails(correct(a1, tok('a'), { change: { moEmail: MO2 } })));
await t('P7 cannot change the form snapshot', assertFails(correct(a1, tok('a'), { change: { form: { ...FORM, title: 'Other' } } })));
await t('P7 cannot move the signing time (and so the window)', assertFails(correct(a1, tok('a'), { change: { signedAt: serverTimestamp() } })));
await t('P7 cannot skip a version number', assertFails(correct(a1, tok('a'), { rev: 5 })));
await t('P7 the signer corrects within 15 minutes', assertSucceeds(correct(a1, tok('a'))));
await t('P7 and again', assertSucceeds(correct(a1, tok('a'), { change: { entrust: 3 } })));
await t('P7 both earlier versions are kept', env.withSecurityRulesDisabled(async ctx => {
  const h = (await getDocs(collection(ctx.firestore(), 'signoffs', tok('a'), 'history'))).docs.map(d => d.data()).sort((x, y) => x.rev - y.rev);
  if (h.length !== 2 || h[0].comment !== '' || h[1].comment !== 'fixed' || h[1].entrust !== 2) throw new Error(JSON.stringify(h.map(x => [x.rev, x.comment, x.entrust])));
}));
await t('P7 history cannot be rewritten', assertFails(setDoc(doc(a1, 'signoffs', tok('a'), 'history', '1'), sheet(AS1))));
await t('P7 history cannot be deleted', assertFails(deleteDoc(doc(a1, 'signoffs', tok('a'), 'history', '1'))));
await t('P7 the MO reads the history of their own', assertSucceeds(getDocs(query(collection(m1, 'signoffs', tok('a'), 'history'), where('moEmail', '==', MO1)))));
await t('P13 the sign-off stands after the form is removed', assertSucceeds((async () => {
  await env.withSecurityRulesDisabled(ctx => deleteDoc(doc(ctx.firestore(), 'forms', 'f1')));
  const s = (await getDoc(doc(m1, 'signoffs', tok('a')))).data();
  if (s.form.title !== FORM.title || s.form.groups[0].steps[0].text !== 'Made-up step') throw new Error('snapshot lost');
})()));
await env.withSecurityRulesDisabled(ctx => setDoc(doc(ctx.firestore(), 'forms', 'f1'), FORM));

// P8: leading a CBD and marking who came
const lead = (db, who, done, extra = {}) => setDoc(doc(db, 'cbdSessions', 'b1__c1'), { batch: 'b1', caseId: 'c1', leaderEmail: who, leaderName: who, done, updatedAt: serverTimestamp(), ...extra });
const mark = (db, who, mo, extra = {}) => setDoc(doc(db, 'attendance', 'c1__' + mo), { batch: 'b1', caseId: 'c1', moEmail: mo, leaderEmail: who, leaderName: who, at: serverTimestamp(), ...extra });
await t('P8 assessor leads', assertSucceeds(lead(a2, AS2, false)));
await t('P8 assessor marks who came', assertSucceeds(mark(a2, AS2, MO1)));
await t('P8 assessor marks it done', assertSucceeds(lead(a2, AS2, true)));
await t('P8 the MO sees their own attendance', assertSucceeds(getDoc(doc(m1, 'attendance', 'c1__' + MO1))));
await t('P8 assessor reads the batch', assertSucceeds(getDocs(query(collection(a1, 'attendance'), where('batch', '==', 'b1'), where('caseId', '==', 'c1')))));
await t('P8 a session may carry the stamp of its write', assertSucceeds(lead(a1, AS1, false, { stamp: 'made-up-stamp' })));
await t('P8 the stamp is short text only', assertFails(lead(a1, AS1, false, { stamp: 'x'.repeat(65) })));
await t('P8 no score on attendance', assertFails(mark(a2, AS2, MO2, { score: 5 })));
await t('P8 no score on a session', assertFails(lead(a2, AS2, true, { score: 5 })));
await t('P8 cannot lead in another senior\'s name', assertFails(lead(a2, AS1, false)));
await t('P8 cannot mark in another senior\'s name', assertFails(mark(a2, AS1, MO1)));
await t('P8 cannot mark someone who is not in the batch', assertFails(mark(a2, AS2, 'nobody@example.com')));
await t('P8 cannot mark yourself', assertFails(mark(both, BOTH, BOTH)));
await t('P8 any assessor can undo', assertSucceeds((async () => { await deleteDoc(doc(a1, 'attendance', 'c1__' + MO1)); await lead(a1, AS1, false); await deleteDoc(doc(a1, 'cbdSessions', 'b1__c1')); })()));

// who manages whom
await t('admin adds an assessor', assertSucceeds(setDoc(doc(boss, 'members', 'res@example.com'), { role: 'assessor', name: 'Dr Res' })));
await t('editor cannot add an assessor without a request', assertFails(setDoc(doc(fac, 'members', 'res2@example.com'), { role: 'assessor', name: 'Dr Res' })));
await t('faculty enrol an MO', assertSucceeds(setDoc(doc(fac, 'mos', 'third@example.com'), { name: 'Dr Three', batch: 'b1', start: '2027-01-01' })));
await t('enrolment needs a lower-case email', assertFails(setDoc(doc(fac, 'mos', 'Third@example.com'), { name: 'Dr Three', batch: 'b1', start: '2027-01-01' })));
await t('enrolment with an extra field', assertFails(setDoc(doc(fac, 'mos', 'fourth@example.com'), { name: 'Dr F', batch: 'b1', start: '2027-01-01', role: 'admin' })));

await env.cleanup();
if (fail) { console.log(`${fail} of ${n} MO portal rules checks failed`); process.exit(1); }
console.log(`${n} MO portal rules checks passed`);
