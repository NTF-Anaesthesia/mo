# MO guide notes

Lasting decisions for `mo/` (anantf.com/mo/guide/). How the content is written: `CONTENT.md`.

## Fast-ship for text-only edits (23 Dec 2026)

For prose-only changes in `mo/guide/js/content/` or `mo/guide/js/data/`, run these from the repo root.

```sh
node mo/guide/test/content.test.mjs
node mo/guide/tools/stamp.mjs
node mo/guide/test/version.test.mjs
```

Once green, commit the edits and stamp and push directly to `main`. `deploy.yml` updates mo.anantf.com in about 30 s.
Use the full Playwright E2E suite and a PR for code, calculator or layout changes.

For a single Learn prose edit, run `node mo/guide/tools/apply-edit.mjs request.json` on Node 22 or newer.
The command also reads JSON from stdin. Supply `src`, `oldText`, and `newText`. The source address uses
`<module>/<topic>#<blockIndex>/<fieldPath>`, with zero-based indexes. For example,
`sample/example#3.blocks.1/text` selects the text of the second block inside the fourth block's details.
Set `"dryRun": true` to verify the replacement in memory. An applied edit stamps the service worker and runs
the content checks. A check failure rolls back both files, and the error message gives the reason (at most 300 characters).
The command returns JSON, with a nonzero exit status on failure.

To edit a whole topic, add `"mode": "topic"` and use `<module>/<topic>` as `src`. `oldText` and `newText` are then the
topic in the guides wiki's `:::` Markdown, made by `blocksToMarkdown` in `guide/js/topic-md.js`.

- Quizzes, checklists, drug cards and other special blocks appear as `:::embed mo-block-<path>-<hash8>` cards. They can be
  moved, but their contents cannot be changed there. The path is the block's place in the topic before the edit, and the
  hash is of its contents, so an edit is `stale` if any locked block has changed or moved since.
- A card that holds other cards has a longer fence (`::::details`), as the wiki requires.
- A `Table: …` line above a table is its caption. A table keeps the row headings of the original it most resembles.
- Strikethrough, italics and `>` quotes are refused, because the guide would show the marks as text. Sums such as `a * b` are kept.
- Paragraphs in a coloured card become lines of its text. A steps card may use bullets; a title on it becomes a heading above.
- Numeric entities the wiki's editor writes (`&#x72;`, `&#xa0;`) are turned back into characters.
- Removing any locked card is refused. Remove one in the module itself, bearing in mind that ticks and answers are saved
  on phones under the `id` of a quiz or checklist.

The writing, table and link rules live in `guide/js/content-rules.js`. It has no imports, so the content test and the
guides wiki's Worker can share the same file. Whether a link's target exists is checked only in the content test.

## Purpose

A practical learning web app for new anaesthesia medical officers ("baby MOs") at NTFGH. It covers the department's MO
handbook (4th edition, 2026) and goes beyond it: short topics in the order an MO meets them, drug doses worked out for the
patient's weight, crisis cards, calculators, branching case scenarios, flashcards and check-yourself questions, with
progress kept on the phone. It sits beside the Baby MO test (`../babymo/`), which new MOs pass before starting calls.

## What is in it, and what is not

- **In:** the handbook's clinical and practical content (conduct, what each duty involves, pre-op assessment, set-up,
  induction, maintenance, emergence, PACU, regional, MAC, drug doses and dilutions, green note, Epic smartphrases, where
  the pacemaker magnets are), plus "beyond" topics marked as such.
- **Not in (on purpose):** the handbook's administrative sections (rosters and roster rules, leave, MC policy, who to
  email), personal names and phone numbers (device-vendor on-call numbers are on the intranet). Those belong on the
  department intranet (AGENTS.md: handbooks, rotas and internal contacts are not for this site), and the encrypted MO
  handbook page was removed on 14 Oct 2026 for that reason. Don't add them back. Since 7 Dec 2026 the admin and first-month
  material lives in the members-only New MO guide on the guides wiki (https://guides.anantf.com/new-mo); link there.
- The handbook itself is not in this repo. Its values are the local truth; where the guide departs from it (an error or an
  out-of-date number in the handbook) the topic says so, and `STATUS` below lists them for the owner.

## Design rules

- **The phone-app kit:** the guide follows `../DESIGN-APP.md` and uses `https://design.anantf.com/v1/app.css`
  (every component is in `../assets/app/specimen.html`): large titles that collapse into the top bar, a bottom tab bar
  (Learn, Drugs, Tools, Crisis, Practice), grouped lists, cards, buttons, answer choices, segmented controls, sheets,
  toasts, soft corners on things you press. `style.css` holds only what is specific to the content (callouts, steps, drug
  cards and dose lines, tables, figures, calculators, the monitor in scenarios, the crisis cards). Do not add colours
  outside the kit's tokens. Clinical colours keep their meaning: crisis red, warning amber, monitor colours in scenarios,
  syringe label colours (ISO 26825) on drug cards.
- Phone first (390 px; checked at 360 and 320 too). Every screen has a link (hash routes, Back works). Pushed screens
  have a back button naming the screen they return to; practice sessions hide the tab bar.
- **App core's shell** (app-ui, one pinned version at core.anawj.com/ui/, named in `index.html` and `kit.js`): the
  router (screens, Back, Forward, each screen's scroll, tab places, a shared link's parent trail, the edge swipe), the
  top bar with the collapsing large title, the tab bar, toasts, the confirm sheet (Back closes it) and Settings
  (Version, Check for updates, "Not updating? Get latest", Clear my progress; no Install row: installable, never prompted). Its stylesheets come first,
  then `theme/app-tokens.css` (the kit's type, corners and spacing on core's parts), then the kit's `app.css` and
  `style.css`. The tab bar is drawn along the bottom edge in `style.css` (the theme's look marks it float).
- **Doses:** adults unless a page says otherwise. The patient's weight (and optional height and sex, for ideal, lean and
  adjusted weight) is kept for the browser tab only and cleared after 6 hours, so yesterday's patient is never used.
  Without height, lean/ideal-weight doses fall back to total weight and say so.
- **Learn** shows progress, nine modules under four headings, then More. Keep the module order and headings in
  `js/content/index.js`. The optional one-page views (`#/learn?view=all` and `#/learn/<module>?view=one`) share
  a patient panel across topics with doses. Use Contents to return to the top. Cross-references open
  the topic so Back keeps the reading position. Printing expands clinical explanations, keeps generic doses
  and leaves out patient calculations, calculators and quizzes.
  When a topic moves, check links in calculators as well as content, scenarios and flashcards.
- **Progress** (topics read, checklist ticks, quiz answers, flashcard boxes, scenario scores) is in localStorage on the
  phone only. Nothing is sent anywhere; there is no sign-in.
  `guide/js/learn-upgrade.js` maps legacy bookmarks and read dates to the consolidated topics. Merged topics
  inherit the latest date only when all their predecessors were read. The next progress save records the upgrade.
- In Learn, use the clinical terms in `CONTENT.md`. Spell out adjusted body weight (ABW) on first use to avoid confusion with actual body weight.
- Content is data (`js/content/*.js`, `js/data/*.js`); the engine never needs editing to change a page. Inline markup is
  only `**bold**`, `` `value` `` and `[link](#/route)`; text is escaped, so content can't inject HTML.
- Unlisted: not linked from the homepage or main navigation; `noindex`. The owner shares the link.

## Code map

- `js/app.js` screens and routes on app core's shell (router, bar, tab bar, sheet, toasts, Settings); `js/ui.js` kit markup helpers (titles, grouped rows); `js/render.js` content blocks; `js/drugs-ui.js` drug cards and the patient panel;
  `js/tools.js` calculators and builders; `js/practice.js` scenarios, flashcards, check yourself, drawer game;
  `js/search.js`; `js/store.js` progress and patient; `js/md.js` inline markup; `js/topic-md.js` topic blocks to and from Markdown; `js/figures.js` drawings;
  `js/calc.js` every sum (pure, tested).
- Data: `js/content/index.js` (module order, groups), `js/content/<module>.js`, `js/data/drugs.js` (groups) with
  `drugs-core.js` and `drugs-more.js`, `crises.js`, `scenarios.js`, `cards.js`.

## Tests

`node mo/guide/test/calc.test.mjs` (every calculation), `node mo/guide/test/content.test.mjs` (every data file: ids, links, block
fields, scenario graphs, British spelling, no phone numbers or HTML), `node mo/guide/test/version.test.mjs` (offline file list
and version), `node mo/guide/test/e2e.mjs` (every screen at phone size + axe), `node mo/guide/test/pwa.e2e.mjs` (install, offline,
updates). `SHOTS=<dir> node mo/guide/test/e2e.mjs` saves phone screenshots.

## Installable app (offline) and updates

Same rules as the Baby MO test (`../babymo/NOTES.md`): one cache per version filled all at once, network first with a
3-second fallback to the cache, a new version takes over by itself but the page reloads only when safe (never on the first
install, never with a calculator half filled, mid-scenario, mid-flashcards or on a crisis card), and the page looks for
updates when it comes to the front. It also caches the shared app kit stylesheet and its fonts from design.anantf.com/v1/ (`SITE` in `sw.js`, written by
`tools/stamp.mjs` from the page's links and `tools/app-kit.mjs`) so the guide looks right with no signal.

**After changing any file in `mo/guide/` (content included) run `node mo/guide/tools/stamp.mjs`**: it rewrites the file lists and
`VERSION` (`mo-<date>-<hash>`) in `sw.js`. `node mo/guide/test/version.test.mjs` fails if you forget. Settings (from
Learn's More list and About) show the version (<date> (<hash>)), Check for updates and "Not updating? Get latest", which
clears only this app's worker and `mo-` caches (never progress) after checking for a signal.

## Status

- 2026-10-15: first version. 14 learn modules, about 60 drugs, 20 crisis cards, 14 scenarios, 8 flashcard decks,
  14 calculators. Content written and checked by AI (each module by an author, a clinical checker and a teaching checker)
  against the handbook; **it needs a read-through by the department's faculty before it is shared widely.**

## Addresses and moving things (16 Oct 2026)

- The guide is in `mo/guide/` and answers at both `anantf.com/mo/guide/` and `mo.anantf.com/guide/` (`MO.md`). Its links to the kit,
  fonts and other pages are written `../../…` so they resolve on both; keep it that way, and check a new link against
  `worker/routes.js` (anything the Worker doesn't serve forwards to anantf.com).
- `mo/index.html` is the landing page for new MOs, and `mo/sw.js` is a retired worker that moves phones off the old install at
  `/mo/`: leave it, and never stamp it. Only `mo/guide/sw.js` is stamped (`node mo/guide/tools/stamp.mjs`).
- Don't commit local tool state (`.wrangler/` is ignored now; it was committed by mistake once and removed).
- When a session installs a service worker under a new address, test the move from the old version (old install, then the new
  files) and not only a fresh install: the old caches and worker must go and saved progress must stay.

