// Offline copy of the Baby MO test, so it opens from the home screen with no signal and a test already open keeps working.
// Lessons from the logbook and prewarming apps (anawj.com), applied here:
//  - One cache per version, filled all at once on install (all or nothing), so the page never runs with some files from
//    one version and some from another. An install that fails leaves the working version in place.
//  - VERSION is the hash of the files in SHELL and SITE (see tools/stamp.mjs); test/version.test.mjs fails if it is stale.
//  - Network first, so online you always get the newest files; the cache is for no signal or a slow signal.
//  - A new version WAITS (no skipWaiting on install). The page tells it to take over (message 'skipWaiting') only when it
//    is safe: never during a test or while someone is typing (js/app.js, "safe updates").
//  - Only this app's caches are deleted (prefix), and only Baby MO's own files are handled (Firebase, Google: network).
//  - SITE: shared files outside this folder that the app needs (the app kit and its fonts from https://design.anantf.com/v1/,
//    which sends CORS headers; the bank's code). DATA: the question bank
//    and the paper (../qbank/), precached too but not part of the hash: they change often and are always fetched fresh
//    when there is a signal, so a bank change never needs a new Baby MO version.

const VERSION = 'babymo-2026-12-29-74791098';
const NET_WAIT = 3000; // ms before falling back to the cached copy
const SHELL = ['./', 'index.html', 'kit.js', 'style.css', 'manifest.webmanifest', 'js/app.js', 'js/logic.js', 'js/ui.js', 'js/store.js', 'js/local.js', 'js/cloud.js', 'js/firebase-config.js', 'js/flags.js',
  'js/portal/screens.js', 'js/portal/logic.js', 'js/portal/local.js', 'js/portal/sample.js', 'js/portal/cloud.js',
  'icons/icon.svg', 'icons/favicon-32.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
const SITE = ['../qbank/js/bank.js', '../ana-ntf-monogram.svg', 'https://core.anawj.com/ui/1.0.0-rc.154/icons/lucide.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/app-tokens.css', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/choice.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/colour.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/grid.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/guard.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/index.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/a.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/b.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/c.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/d.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/e.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/ios.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/m.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/m3.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/motion.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/palette-css.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/presets.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/schema.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/switch.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/theme.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/announce.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/detent-sheet.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/dom.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/drag-list.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/edge-scroll.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gesture.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/bar.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/content.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/list.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/screens.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/settings.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/sheet.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/tabbar.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/install.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/labels.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/large-title.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/modal.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/motion.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/one-core.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/pop-sheet.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/router.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/screens.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/section-gate.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/settings-rows.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/settings-screen.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/share.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/steps.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/tab-arrange.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/tab-bar.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/toast.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/trap-tab.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/ui.css', 'https://design.anantf.com/v1/app.css', 'https://design.anantf.com/v1/fonts/inter.woff2', 'https://design.anantf.com/v1/fonts/jetbrains-mono.woff2', 'https://design.anantf.com/v1/fonts/literata.woff2', 'https://design.anantf.com/v1/tokens.css'];
const DATA = ['../qbank/bank/questions.json', '../qbank/papers/babymo.json'];

const abs = u => new URL(u, self.location).href;
const OUTSIDE = new Set([...SITE, ...DATA].filter(u => !u.startsWith('https:')).map(u => new URL(u, self.location).pathname));
const KIT = new Set(SITE.filter(u => u.startsWith('https:'))); // the app kit: /v1/ never changes in place, so cache first
const IMG = new URL('../qbank/img/', self.location).pathname;   // question pictures: cached as they are seen

self.addEventListener('install', e => {
  // addAll fails as a whole if any file is missing, which is what we want: keep the old version rather than a broken one
  e.waitUntil(caches.open(VERSION).then(c => c.addAll([...SHELL, ...SITE, ...DATA].map(u => new Request(abs(u), { cache: 'reload' })))));
});

// The page asks a waiting worker to take over when it is safe.
self.addEventListener('message', e => { if (e.data === 'skipWaiting') e.waitUntil(self.skipWaiting()); });   // waitUntil: the worker must not be stopped before it takes over

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('babymo-') && k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    if (KIT.has(url.origin + url.pathname)) e.respondWith(caches.open(VERSION).then(c => c.match(url.origin + url.pathname)).then(hit => hit || fetch(req)));
    return;
  }
  const inScope = url.pathname.startsWith(new URL(self.registration.scope).pathname);
  const outside = OUTSIDE.has(url.pathname) || url.pathname.startsWith(IMG);
  if (!inScope && !outside) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    // the page itself is cached under the folder, whatever the query or #route (demo links, ?emu, etc.); files outside
    // the folder by their path, whatever their ?v=
    const shell = req.mode === 'navigate' && /\/(index\.html)?$/.test(url.pathname);
    const key = shell ? abs('./') : outside ? abs(url.pathname) : req;
    const cached = () => cache.match(key, { ignoreSearch: shell || outside });
    const net = fetch(req).then(res => {
      if (res.ok && res.type === 'basic') cache.put(key, res.clone());
      return res;
    });
    // slow network: show the cached copy rather than wait (the fetch still refreshes the cache for next time)
    const slow = new Promise(r => setTimeout(r, NET_WAIT)).then(cached).then(hit => hit || net);
    slow.catch(() => {}); // offline: handled below
    try {
      return await Promise.race([net, slow]);
    } catch (err) {
      const hit = await cached() || (shell && await cache.match(abs('./')));
      if (hit) return hit;
      throw err;
    }
  })());
});
