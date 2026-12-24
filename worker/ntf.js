// The anantf sign-in for Baby MO faculty. GET /ntf/firebase-token on this Worker asks the shared sign-in service
// (id.anantf.com, Worker "ntf-id", reached only over the service binding ID in wrangler.jsonc) for a one-hour Firebase
// custom token for the signed-in person, if they hold the Baby MO faculty tag there. The page swaps it with
// signInWithCustomToken; the Firebase user is the person's existing one (found by email), so the Firestore rules and
// their data are exactly as with the Google button. No secrets here: the cookie goes to ntf-id, the token comes back.
// Contract: ntf-id README, RPC firebaseToken(cookie, app).

export const TOKEN_PATH = '/ntf/firebase-token';
export const CAN_EDIT_PATH = '/ntf/can-edit';
const SESSION_COOKIE = '__Secure-ntf_sid';
const APP = 'babymo';

// error -> HTTP status; the body is always { token } or { error }
const STATUS = { 'signed-out': 401, 'no-tag': 403, 'cross-site': 403, 'not-configured': 503, 'firebase-unavailable': 503, 'unknown-app': 500 };

export async function firebaseToken(request, env) {
  if (request.method !== 'GET') return json({ error: 'method' }, 405, null, { Allow: 'GET' });
  if (!sameOrigin(request)) return json({ error: 'cross-site' }, 403);
  // only the anantf session cookie goes on to ntf-id, never the site's other cookies
  const cookie = sessionCookie(request);
  // no anantf session cookie at all (most visitors, every MO): answer at once, no call to ntf-id
  if (!cookie) return json({ error: 'signed-out' }, 401);
  if (!env.ID || typeof env.ID.firebaseToken !== 'function') return json({ error: 'not-configured' }, 503);
  let out;
  try { out = await env.ID.firebaseToken(cookie, APP); }
  catch { return json({ error: 'firebase-unavailable' }, 503); }
  out = out || {};
  if (out.token) return json({ token: String(out.token) }, 200, out.setCookie);
  const error = typeof out.error === 'string' && Object.hasOwn(STATUS, out.error) ? out.error : 'firebase-unavailable';
  return json({ error }, STATUS[error], out.setCookie);
}

export async function canEdit(request, env) {
  const denied = { canEdit: false };
  if (request.method !== 'GET') return json(denied, 405, null, { Allow: 'GET' });
  if (!sameOrigin(request)) return json(denied, 403);
  const cookie = sessionCookie(request);
  if (!cookie) return json(denied, 200);

  try {
    const id = env?.ID;
    if (typeof id?.session !== 'function') return json(denied, 200);
    // ntf-id exposes renewal metadata through its companion RPC.
    const session = typeof id.sessionAndCookie === 'function'
      ? await id.sessionAndCookie(cookie)
      : await id.session(cookie);
    const who = session && Object.hasOwn(session, 'who') ? session.who : session;
    const allowed = Boolean(who && (who.admin || (Array.isArray(who.tags) && who.tags.includes('mo-editor'))));
    return json({ canEdit: allowed }, 200, session?.setCookie);
  } catch {
    return json(denied, 200);
  }
}

function sessionCookie(request) {
  return (request.headers.get('Cookie') || '').split(/;\s*/).find(c => c.startsWith(SESSION_COOKIE + '='));
}

// Only this site's own pages may ask: Sec-Fetch-Site same-origin, or (browsers that send no such header) an Origin of
// this host. A GET with neither header is allowed: a page elsewhere cannot read the answer without CORS anyway.
function sameOrigin(request) {
  const site = request.headers.get('Sec-Fetch-Site');
  if (site) return site === 'same-origin';
  const origin = request.headers.get('Origin');
  if (!origin) return true;
  try { return new URL(origin).host === new URL(request.url).host; } catch { return false; }
}

function json(body, status, setCookie, extra = {}) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
    ...extra,
  });
  // ntf-id renewed the session (older than 30 days): pass its server-made cookie on
  if (setCookie) headers.append('Set-Cookie', String(setCookie));
  return new Response(JSON.stringify(body), { status, headers });
}
