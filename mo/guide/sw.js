// Offline copy of the MO guide, so it opens from the home screen in theatre with no signal.
// Same rules as the Baby MO test (../babymo/sw.js), learned in the logbook and prewarming apps:
//  - One cache per version, filled all at once on install (all or nothing): the page never runs on a mix of two versions,
//    and an install that fails leaves the working version in place.
//  - VERSION is a hash of every file in SHELL and SITE (tools/stamp.mjs writes both, and the hash); test/version.test.mjs
//    fails if it is stale, so a phone always gets the new files.
//  - Cache first for the files in SHELL and SITE: a page always runs on one version (never half old, half new modules), and
//    opens at once with a weak signal. New files arrive as a new VERSION: the page checks for one when it opens, when it
//    comes to the front and every 10 minutes, and reloads into it when that is safe (app.js).
//  - A new version takes over by itself (skipWaiting) and never reloads the page: the page decides when it is safe.
//  - Only this app's caches (prefix mo-) are deleted. SITE is the shared files outside this folder: the app kit and the
//    fonts it loads, from https://design.anantf.com/v1/ (it sends CORS headers, and /v1/ never changes in place).

const VERSION = 'mo-2026-12-25-ee3715bb';
const SHELL = ['./', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon.svg', 'icons/maskable-512.png', 'img/airway-tests.webp', 'img/circle-system.webp', 'img/lma.webp', 'img/mallampati.webp', 'index.html', 'js/app.js', 'js/calc.js', 'js/content-rules.js', 'js/content/emergencies.js', 'js/content/index.js', 'js/content/induction.js', 'js/content/maintenance.js', 'js/content/pacu.js', 'js/content/patients.js', 'js/content/preop.js', 'js/content/regional.js', 'js/content/setup.js', 'js/content/start.js', 'js/data/cards.js', 'js/data/crises.js', 'js/data/drugs-core.js', 'js/data/drugs-more.js', 'js/data/drugs.js', 'js/data/scenarios.js', 'js/drugs-ui.js', 'js/figures.js', 'js/learn-upgrade.js', 'js/md.js', 'js/practice.js', 'js/render.js', 'js/search.js', 'js/store.js', 'js/tools.js', 'js/topic-md.js', 'js/ui.js', 'kit.js', 'manifest.webmanifest', 'style.css'];
const SITE = ['https://core.anawj.com/ui/1.0.0-rc.154/icons/lucide.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/app-tokens.css', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/choice.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/colour.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/grid.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/guard.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/index.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/a.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/b.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/c.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/d.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/e.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/ios.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/looks/m.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/m3.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/motion.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/palette-css.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/presets.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/schema.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/switch.js', 'https://core.anawj.com/ui/1.0.0-rc.154/theme/theme.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/announce.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/detent-sheet.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/dom.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/drag-list.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/edge-scroll.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gesture.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/bar.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/content.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/list.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/screens.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/settings.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/sheet.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/gestures/tabbar.css', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/install.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/labels.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/large-title.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/modal.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/motion.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/one-core.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/pop-sheet.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/router.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/screens.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/section-gate.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/settings-rows.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/settings-screen.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/share.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/steps.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/tab-arrange.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/tab-bar.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/toast.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/trap-tab.js', 'https://core.anawj.com/ui/1.0.0-rc.154/ui/ui.css', 'https://design.anantf.com/v1/app.css', 'https://design.anantf.com/v1/fonts/inter.woff2', 'https://design.anantf.com/v1/fonts/jetbrains-mono.woff2', 'https://design.anantf.com/v1/fonts/literata.woff2', 'https://design.anantf.com/v1/tokens.css'];

self.addEventListener('install', e => {
  const all = [...SHELL, ...SITE].map(u => new Request(u, { cache: 'reload' }));
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(all)).then(() => self.skipWaiting()));
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('mo-') && k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

const sitePaths = new Set(SITE.filter(u => !u.startsWith('https:')).map(u => new URL(u, self.location).pathname));
const kit = new Set(SITE.filter(u => u.startsWith('https:')));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    // the app kit: cache first, like the other site files
    if (kit.has(url.origin + url.pathname)) e.respondWith(caches.open(VERSION).then(c => c.match(url.origin + url.pathname)).then(hit => hit || fetch(req)));
    return;
  }
  const inScope = url.pathname.startsWith(new URL(self.registration.scope).pathname);
  const site = sitePaths.has(url.pathname);
  if (!inScope && !site) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    // the page itself is cached under the folder, whatever the query or #route; site files whatever their ?v=
    const shell = req.mode === 'navigate' && /\/(index\.html)?$/.test(url.pathname);
    const key = shell ? './' : site ? url.pathname : req;
    const hit = await cache.match(key, { ignoreSearch: shell || site });
    if (hit) return hit;
    // not part of this version (or the cache was cleared): straight to the network, and not kept, so the version cache
    // only ever holds the files it was installed with
    return fetch(req);
  })());
});
