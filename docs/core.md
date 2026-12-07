# The app core parts the NTF apps use

How `mo` (MO guide, Baby MO test, question bank) and `guides` build on the owner's app core and his
wiki library, with no build step. Written for maintainers who cannot read the core's own repos; everything below is also what the files at `core.anawj.com` do. The parts are shown live in the kit gallery
at https://core.anawj.com/kit (newest version only). A released version never changes, so a pinned address is safe.

Fixes to the core or app-wiki are not made here: tell the owner (an issue or a message); he releases a new version
and the NTF repo bumps its pin in a PR.

## Pin one exact version

- app-ui: `https://core.anawj.com/ui/<version>/` (now `1.0.0-rc.154`). app-wiki: `https://core.anawj.com/wiki/<version>/`
  (now `0.1.0`). Never `latest`, never a moving address: `/ui/versions.json` and `/wiki/versions.json` list what
  exists. Every file of a version is served with CORS `*` and immutable caching.
- **Where the pin is written:** mo: `tools/app-kit.mjs` (`CORE`), each app's `kit.js`, import map and `<link>`s in the
  pages, and the service worker file lists (`node tools/app-kit.mjs --check` compares them; then run every app's
  `tools/stamp.mjs`). guides: `src/http.js` (`CORE_UI`, `CORE_WIKI`, the CSP), `package.json` and lockfile
  (app-wiki), `public/app.js`; `test/shell.test.mjs` fails if they disagree.
- **After a bump:** tell the owner, who runs `node tools/pinned-versions.mjs` in app-ui so the old version is not
  pruned from `core.anawj.com` while an app still loads it (an unlisted old version 404s its theme and offline files).
- **One app-ui per page:** a second package that draws into the page (app-wiki's screens) never imports app-ui by its
  own address; it gets the host's modules. A page that loads two app-ui addresses throws.

## Router (`ui/router.js`): screens, Back, scroll

```js
// import map: "@core/ui/router": "https://core.anawj.com/ui/<version>/ui/router.js"
import { createRouter } from '@core/ui/router';
const router = createRouter({
  host: document.querySelector('.ui-screens'), mode: 'hash', fallback: '/learn',
  routes: [
    { path: '/learn', tab: 'learn', render: home },
    { path: '/learn/:m', parent: () => '/learn', render: moduleScreen },
    { path: '/learn/:m/:t', parent: p => `/learn/${p.m}`, render: topicScreen },  // render(screen, match, { how, signal })
  ],
  onShow: (screen, match, how) => appBar.update(router.backTarget()),   // appBar: the app's own bar code
});
router.start();   // after the const: onShow runs during start
```

- `mode: 'hash'` (`#/learn/<module>/<topic>`) or `'path'` (`/wiki/<page>`, links under `base`). `':x'` is one part,
  `'*page'` is the rest.
- Every entry the router writes has `history.state.uiRoute.place`. Back and Forward are told apart by the place, never
  by a popstate flag (Chromium fires popstate on every hash change, link taps too).
- Screens are built per route and **dropped on Back**; Forward builds them again with fresh data. The screens
  underneath stay drawn so Back is instant; `router.invalidate()` has them drawn again (call it after a save, or Back
  shows old text).
- Scroll is kept per entry (memory and `history.state`, so it survives a reload) and returns after an async `render`
  has painted (return its promise). A screen opened by a link starts at the top. A `[data-route-tab]` link opens that
  tab where it was left; tapped again it scrolls to the top.
- A cold deep link pushes the parent trail (`parent(params, query)`), so Back walks up. `back()` goes to the entry
  before, else the parent. Other calls: `go(url, { replace, tab })`, `backTarget()`, `refresh({ all })`, `setUrl(url)`, `current()`,
  `href(url)`, `stop()`.
- Sign-in: a route or router `gate(match)` returning false makes `locked(screen, match, ctx)` draw the sign-in in the
  screen; call `router.refresh()` after sign-in. Server-drawn first screen: `adopt: true`.
- Known gap (the owner knows): a cold path-mode link loses its `#heading` (guides puts it back). Back or Forward
  pressed mid-slide is fixed since rc.150 (app-ui's router tests cover both; Baby MO's test presses Back mid-slide).

## Look, Settings, updates

- Style order: the core's `theme/theme.css` and part CSS (`ui/ui.css`, `ui/gestures/*.css` for the parts used), then
  `theme/app-tokens.css`, then the app's own CSS. Call `applyTheme({ ..., layer: 'kit' })`. `app-tokens.css` maps the
  NTF kit's `--app-*` tokens (from `design.anantf.com/v1/tokens.css`) onto the core's, so titles are serif with NTF
  corners. Link it only with that kit. Colours stay with the palette.
- Parts the apps import: `ui/large-title.js` (`largeTitle(bar, title)`), `ui/tab-bar.js` (`tabBarRoom`),
  `ui/toast.js` (`toaster`), `ui/pop-sheet.js` (`popSheet({ title, body, done })`).
- Settings: `ui/settings-screen.js`, `settingsScreen(host, { settings, sections, about: { name, update, install: false } })`
  returns a stop function; call it when the screen is dropped (the router's `signal`). The About group gives Version,
  Check for updates and About. Pass `install: false`: NTF apps have no install buttons.
- Update prompt: the core's `update/register.js` over the app's own service worker; the page reloads itself only when
  nothing is unsaved (see `public/app.js` in guides, `updateApi` in `mo/guide/js/app.js`).
- Service workers cache what the page imports. `https://core.anawj.com/ui/<version>/files.json` is
  `{ version, files: { path: sha256 }, imports: { path: [deps] } }` and `coreClosure(manifest, entries)` (in
  `update/closure.js`, pure, safe to copy) lists every file an entry loads.
- CSP: pages that load core need `https://core.anawj.com` in `script-src` and `style-src` (guides' `src/http.js`
  has the full list). An inline `<script type="importmap">` is an inline script: import by full address, or add the
  map's sha256 hash.

## app-wiki (guides' wiki)

Server library (`createWiki`, `createViews`: store, sections, diff, restore, Markdown drawn on the server) and, in
the browser, the wiki's screens. Both are used by `guides`; the library is a private dependency (see guides' AGENTS.md for access), the screens are public files at `https://core.anawj.com/wiki/<version>/screens/`
(`index.js`, `wiki.css`, `files.json`).

```js
import { createRouter } from 'https://core.anawj.com/ui/1.0.0-rc.154/ui/router.js';
import { wikiScreens } from 'https://core.anawj.com/wiki/0.1.0/screens/index.js';
const wiki = wikiScreens({ prefix: 'guides', part: (url) => `/_part${url}` });   // member, mount, onDraw are optional
const router = createRouter({ host, routes: wiki.routes, mode: 'path', base: '/', adopt: true, fallback: '/', onShow });
router.start();
wiki.start(router);   // after the router
```

- Routes: `/`, `/changes`, `/:slug`, `/:slug/edit`, `/:slug/history`, `/:slug/rev/:id`, `/:slug/rev/:id/restore`.
- **Part protocol** (the app's Worker answers it): `GET <part(url)>` returns the screen's HTML with a
  `Wiki-Title` header (URI-encoded); a form is POSTed to `<part(action)>` and answers HTML drawn in place, or an empty
  body with `Wiki-Go: /page?saved=1#heading` (the edit screen is replaced by that page, screens under it redrawn);
  `401` sends the whole page to sign-in. The part address is never the page's own, so a cold load always gets a full page.
- Locked text is never drawn from a 401, and Sign out is a full page load.
- Unsaved text is kept in sessionStorage under `<prefix>-draft`, `<prefix>-pending`, `<prefix>-signout`.
