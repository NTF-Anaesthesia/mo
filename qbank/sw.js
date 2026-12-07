// Offline copy of the qbank app, so it opens from the home screen with no signal and practice keeps working.
// Lessons from Baby MO, the MO guide and the anawj.com apps:
//  - One cache per version, filled all at once on install (all or nothing): the app's files (SHELL), the shared app kit
//    and the fonts it loads (SITE: https://design.anantf.com/v1/, which sends CORS headers) and the questions and papers (DATA).
//    An install that fails leaves the working version in place.
//  - VERSION, SHELL, SITE and DATA are written by tools/stamp.mjs (a hash of every file); test/version.test.mjs fails
//    if they are stale.
//  - The app's own files: cache first, so a page always runs on one version, never half old and half new.
//  - The questions and papers: network first (with a short wait), so a corrected question arrives without a new
//    release; the cached copy is used with no signal or a slow one.
//  - A new version takes over by itself (skipWaiting) and never reloads the page: the page decides when it is safe.
//  - Only this app's caches (prefix qbank-) are deleted.

const VERSION = 'qbank-2026-12-07-d5f1085c';
const NET_WAIT = 2500; // ms before falling back to the cached questions
const SHELL = ['./', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'index.html', 'js/app.js', 'js/bank.js', 'js/practice.js', 'kit.js', 'manifest.webmanifest', 'ui/qbank.css', 'ui/ui.js'];
const SITE = ['https://core.anawj.com/ui/1.0.0-rc.152/icons/lucide.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/app-tokens.css', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/choice.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/colour.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/grid.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/guard.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/index.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/looks.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/looks/a.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/looks/b.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/looks/c.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/looks/d.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/looks/e.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/looks/ios.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/looks/m.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/m3.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/motion.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/palette-css.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/presets.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/schema.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/switch.js', 'https://core.anawj.com/ui/1.0.0-rc.152/theme/theme.css', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/announce.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/detent-sheet.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/dom.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/drag-list.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/edge-scroll.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/gesture.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/gestures/bar.css', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/gestures/content.css', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/gestures/list.css', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/gestures/screens.css', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/gestures/settings.css', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/gestures/sheet.css', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/gestures/tabbar.css', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/install.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/labels.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/large-title.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/modal.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/motion.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/one-core.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/pop-sheet.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/router.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/screens.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/section-gate.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/settings-rows.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/settings-screen.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/share.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/steps.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/tab-arrange.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/tab-bar.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/toast.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/trap-tab.js', 'https://core.anawj.com/ui/1.0.0-rc.152/ui/ui.css', 'https://design.anantf.com/v1/app.css', 'https://design.anantf.com/v1/fonts/inter.woff2', 'https://design.anantf.com/v1/fonts/jetbrains-mono.woff2', 'https://design.anantf.com/v1/fonts/literata.woff2', 'https://design.anantf.com/v1/tokens.css'];
const DATA = ['bank/questions.json', 'img/brugada-type1-v1-v3.jpg', 'papers.json', 'papers/babymo.json', 'sources.json'];

self.addEventListener('install', e => {
  const all = [...SHELL, ...SITE, ...DATA].map(u => new Request(u, { cache: 'reload' }));
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(all)).then(() => self.skipWaiting()));
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('qbank-') && k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

const abs = p => new URL(p, self.registration.scope).pathname;
const SCOPE = new URL(self.registration.scope).pathname;
const SITE_PATHS = new Set(SITE.filter(u => !u.startsWith('https:')).map(abs));
const KIT = new Set(SITE.filter(u => u.startsWith('https:'))); // the app kit on design.anantf.com/v1/ (never changes in place)
const isData = p => p.startsWith(SCOPE + 'bank/') || p.startsWith(SCOPE + 'papers/') || p.startsWith(SCOPE + 'img/') || p === SCOPE + 'sources.json' || p === SCOPE + 'papers.json';

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    // the app kit: cache first, like the app's own files
    if (KIT.has(url.origin + url.pathname)) e.respondWith(caches.open(VERSION).then(c => c.match(url.origin + url.pathname)).then(hit => hit || fetch(req)));
    return;
  }
  const p = url.pathname;
  if (!p.startsWith(SCOPE) && !SITE_PATHS.has(p)) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    if (isData(p)) {
      const cached = () => cache.match(req, { ignoreSearch: true });
      const net = fetch(req).then(res => { if (res.ok && res.type === 'basic') cache.put(req, res.clone()); return res; });
      const slow = new Promise(r => setTimeout(r, NET_WAIT)).then(cached).then(hit => hit || net);
      slow.catch(() => {});
      try { return await Promise.race([net, slow]); } catch (err) { const hit = await cached(); if (hit) return hit; throw err; }
    }
    // the page itself, whatever the query or #route
    const shell = req.mode === 'navigate' && /\/(index\.html)?$/.test(p);
    const hit = await cache.match(shell ? './' : req, { ignoreSearch: true });
    if (hit) return hit;
    return fetch(req);
  })());
});
