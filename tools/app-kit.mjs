// The NTF phone-app kit (DESIGN-APP.md) lives in NTF-Anaesthesia/ntf-design and is served at https://design.anantf.com/v1/
// (CORS open; /v1/ never breaks, a breaking change would go to /v2/). The app stamps (qbank, babymo, mo/guide, regional)
// use this to put the kit's URLs in their workers' SITE lists, and hash those entries by URL (no files to read here).
// The workers serve the kit cache first, so a compatible change made in place on /v1/ reaches installed apps with their
// next new VERSION. When the fonts app.css loads change, update KIT_FONTS (node tools/app-kit.mjs --check compares it
// with the live app.css) and run every app's stamp: a worker that lists a file the kit no longer has cannot install.
export const KIT = 'https://design.anantf.com/v1/';
// The fonts app.css loads (its url()s, relative to /v1/).
export const KIT_FONTS = ['fonts/inter.woff2', 'fonts/jetbrains-mono.woff2', 'fonts/literata.woff2'].map((f) => KIT + f);
// The app core (app-ui, pinned to one exact version; a page loads its theme through kit.js, which names the same
// version: tools/check.mjs compares them). The service workers cache every file a page's core modules load: the lists
// below are the closures (update/closure.js's coreClosure) over the version's file manifest, CORE + 'files.json';
// node tools/app-kit.mjs --check compares them with it. After a bump: update CORE here and in every kit.js and page,
// write the lists again from the check's output, run every app's stamp.
export const CORE = 'https://core.anawj.com/ui/1.0.0-rc.154/';
// kit.js: theme/index.js
export const CORE_THEME = ['icons/lucide.js', 'theme/choice.js', 'theme/colour.js', 'theme/grid.js', 'theme/guard.js', 'theme/index.js', 'theme/looks.js',
  'theme/looks/a.js', 'theme/looks/b.js', 'theme/looks/c.js', 'theme/looks/d.js', 'theme/looks/e.js', 'theme/looks/ios.js', 'theme/looks/m.js', 'theme/m3.js',
  'theme/motion.js', 'theme/palette-css.js', 'theme/presets.js', 'theme/schema.js', 'theme/switch.js'];
// a page whose import map names the router (the MO guide): ui/router.js
export const CORE_ROUTER = ['ui/gesture.js', 'ui/motion.js', 'ui/one-core.js', 'ui/router.js', 'ui/screens.js'];
// a page whose import map also names the shell parts (the MO guide): its bar, tab bar, toasts, sheets and Settings
export const SHELL_ENTRIES = ['ui/large-title.js', 'ui/tab-bar.js', 'ui/toast.js', 'ui/pop-sheet.js', 'ui/settings-screen.js'];
export const CORE_SHELL = ['icons/lucide.js', 'ui/announce.js', 'ui/detent-sheet.js', 'ui/dom.js', 'ui/drag-list.js', 'ui/edge-scroll.js', 'ui/gesture.js',
  'ui/install.js', 'ui/labels.js', 'ui/large-title.js', 'ui/modal.js', 'ui/motion.js', 'ui/pop-sheet.js', 'ui/section-gate.js', 'ui/settings-rows.js',
  'ui/settings-screen.js', 'ui/share.js', 'ui/steps.js', 'ui/tab-arrange.js', 'ui/tab-bar.js', 'ui/toast.js', 'ui/trap-tab.js'];
export const CORE_FILES = CORE_THEME.map((f) => CORE + f);
export const CORE_ROUTER_FILES = CORE_ROUTER.map((f) => CORE + f);
export const CORE_SHELL_FILES = CORE_SHELL.map((f) => CORE + f);
// (any core version: a worker's list may still name the one before a bump)
export const isKit = (f) => f.startsWith(KIT) || f.startsWith('https://core.anawj.com/ui/');
// The kit URLs a page or stylesheet links (href=, src=: the kit's, and the core's own stylesheets), plus the fonts
// app.css loads when it links app.css, the core theme's files when the page loads kit.js, and the router's when the
// page's import map names it.
export function kitRefs(text) {
  const refs = new Set([...text.matchAll(/(?:href|src)=["'](https:\/\/(?:design\.anantf\.com\/v1|core\.anawj\.com\/ui\/[^/"']+)\/[^"'?#]+)/g)].map((m) => m[1]));
  if (refs.has(KIT + 'app.css')) for (const f of KIT_FONTS) refs.add(f);
  if (/src=["']kit\.js["']/.test(text)) for (const f of CORE_FILES) refs.add(f);
  if (text.includes(`"@core/ui/router": "${CORE}ui/router.js"`)) for (const f of CORE_ROUTER_FILES) refs.add(f);
  if (text.includes(`"@core/ui/settings-screen": "${CORE}ui/settings-screen.js"`)) for (const f of CORE_SHELL_FILES) refs.add(f);
  return [...refs].sort();
}

if (import.meta.url === `file://${process.argv[1]}` && process.argv.includes('--check')) {
  const css = await (await fetch(KIT + 'app.css')).text();
  const live = [...new Set([...css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map((m) => new URL(m[1], KIT + 'app.css').href))].sort();
  if (JSON.stringify(live) !== JSON.stringify([...KIT_FONTS].sort())) { console.error(`KIT_FONTS is ${KIT_FONTS.join(', ')}; the live app.css loads ${live.join(', ')}`); process.exit(1); }
  console.log(`app kit fonts ok (${live.length})`);
  const manifest = await (await fetch(CORE + 'files.json')).json();
  for (const [name, list, entry] of [['CORE_THEME', CORE_THEME, 'theme/index.js'], ['CORE_ROUTER', CORE_ROUTER, 'ui/router.js'], ['CORE_SHELL', CORE_SHELL, SHELL_ENTRIES]]) {
    const want = closure(manifest, [entry].flat());
    if (JSON.stringify(want) !== JSON.stringify(list)) { console.error(`${name} is stale; the closure of ${entry} in ${manifest.version} is ${JSON.stringify(want)}`); process.exit(1); }
    // (and every listed file is in the version)
    for (const f of list) if (!manifest.files[f]) { console.error(`${name}: ${f} is not in ${manifest.version}`); process.exit(1); }
  }
  console.log(`app core closures ok (${manifest.version})`);
}
// update/closure.js's coreClosure (Node can't import https: modules, so the same few lines here)
function closure(manifest, entries) {
  const seen = new Set(), todo = [...entries];
  while (todo.length) { const f = todo.pop(); if (seen.has(f)) continue; seen.add(f); todo.push(...(manifest.imports[f] ?? [])); }
  return [...seen].sort();
}
