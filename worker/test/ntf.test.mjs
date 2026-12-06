// worker/ntf.js through worker/sites.js, with a stand-in for the ntf-id service binding.
// Run: node --test 'worker/test/*.test.mjs'
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../sites.js';

const URL_ = 'https://mo.anantf.com/ntf/firebase-token';
const SID = '__Secure-ntf_sid=abc123';
const assets = { fetch: async () => new Response('', { status: 404 }) };

function idWith(answer) {
  const calls = [];
  return { calls, firebaseToken: async (cookie, app) => { calls.push({ cookie, app }); return typeof answer === 'function' ? answer() : answer; } };
}
const ask = (env, { method = 'GET', headers = { 'Sec-Fetch-Site': 'same-origin', Cookie: SID } } = {}) =>
  worker.fetch(new Request(URL_, { method, headers }), { ASSETS: assets, ...env });

test('a faculty member gets the token, only the token, never cached', async () => {
  const ID = idWith({ token: 'tok.en.sig', uid: 'u1', email: 'a@example.com', expiresIn: 3600, setCookie: null });
  const r = await ask({ ID });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { token: 'tok.en.sig' });
  assert.equal(r.headers.get('Cache-Control'), 'no-store');
  assert.equal(r.headers.get('Set-Cookie'), null);
  assert.deepEqual(ID.calls, [{ cookie: SID, app: 'babymo' }]);
});

test('a renewed session cookie from ntf-id is passed on', async () => {
  const set = '__Secure-ntf_sid=new; Domain=anantf.com; Path=/; HttpOnly; Secure; SameSite=Lax';
  const r = await ask({ ID: idWith({ token: 't', setCookie: set }) });
  assert.equal(r.headers.get('Set-Cookie'), set);
  const r2 = await ask({ ID: idWith({ error: 'no-tag', setCookie: set }) });
  assert.equal(r2.status, 403);
  assert.equal(r2.headers.get('Set-Cookie'), set);
});

test('only the anantf session cookie is passed to ntf-id', async () => {
  const ID = idWith({ token: 't' });
  await ask({ ID }, { headers: { 'Sec-Fetch-Site': 'same-origin', Cookie: 'a=1; ' + SID + '; b=2' } });
  assert.deepEqual(ID.calls, [{ cookie: SID, app: 'babymo' }]);
});

test('no anantf cookie: signed out at once, ntf-id not called', async () => {
  const ID = idWith({ token: 't' });
  const r = await ask({ ID }, { headers: { 'Sec-Fetch-Site': 'same-origin', Cookie: 'other=1' } });
  assert.equal(r.status, 401);
  assert.deepEqual(await r.json(), { error: 'signed-out' });
  assert.equal(ID.calls.length, 0);
  assert.equal((await ask({ ID }, { headers: { 'Sec-Fetch-Site': 'same-origin' } })).status, 401);
});

test('ntf-id refusals keep their reason; unknown answers become firebase-unavailable', async () => {
  for (const [error, status] of [['signed-out', 401], ['no-tag', 403], ['not-configured', 503], ['firebase-unavailable', 503]]) {
    const r = await ask({ ID: idWith({ error }) });
    assert.equal(r.status, status, error);
    assert.deepEqual(await r.json(), { error });
  }
  for (const error of ['<script>', 'constructor', 'toString', '__proto__']) {
    const odd = await ask({ ID: idWith({ error }) });
    assert.equal(odd.status, 503, error);
    assert.deepEqual(await odd.json(), { error: 'firebase-unavailable' });
  }
  assert.equal((await ask({ ID: idWith(null) })).status, 503);
});

test('ntf-id down or not bound: 503, never a throw', async () => {
  const r = await ask({ ID: idWith(() => { throw new Error('boom'); }) });
  assert.equal(r.status, 503);
  assert.deepEqual(await r.json(), { error: 'firebase-unavailable' });
  const none = await ask({});
  assert.equal(none.status, 503);
  assert.deepEqual(await none.json(), { error: 'not-configured' });
});

test('only this site may ask: cross-site and foreign Origin refused, other methods 405', async () => {
  const ID = idWith({ token: 't' });
  assert.equal((await ask({ ID }, { headers: { 'Sec-Fetch-Site': 'cross-site', Cookie: SID } })).status, 403);
  assert.equal((await ask({ ID }, { headers: { 'Sec-Fetch-Site': 'same-site', Cookie: SID } })).status, 403);
  assert.equal((await ask({ ID }, { headers: { Origin: 'https://evil.example', Cookie: SID } })).status, 403);
  assert.equal((await ask({ ID }, { headers: { Origin: 'https://mo.anantf.com', Cookie: SID } })).status, 200);
  assert.equal(ID.calls.length, 1);
  const post = await ask({ ID }, { method: 'POST' });
  assert.equal(post.status, 405);
  assert.equal(post.headers.get('Allow'), 'GET');
});

test('the rest of the site is unchanged: POST elsewhere is still 405', async () => {
  const r = await worker.fetch(new Request('https://mo.anantf.com/test/', { method: 'POST' }), { ASSETS: assets });
  assert.equal(r.status, 405);
});
