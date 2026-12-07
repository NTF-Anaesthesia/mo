# Question bank notes (`qbank/`)

The department's shared bank of MCQs: one format for every quiz on anantf.com. Lasting decisions live here.

## Why it is in GitHub (owner, 15 Oct 2026)

- Questions used to live only in the Baby MO test's Firebase database, which assistants can't reach from a session,
  and importing a backup without ids duplicated the whole bank. The owner decided the questions are **not secret**
  ("if the MOs cheat it's their loss"), so the bank moved into this public repo: every change is a reviewed commit with
  history, assistants can edit it directly, and other apps can read the same file.
- Firebase keeps only what must stay private or live: Baby MO sign-in, the passphrase, results and attempt counts.
- The answer key is public. Don't put anything confidential, patient-identifiable or copyrighted in a question
  (pictures included: only images the department owns or may share).

## Files

| Path | What it is |
|---|---|
| `bank/questions.json` | The bank: `{ kind: 'ntf-qbank', version: 1, questions: [...] }` |
| `papers/<id>.json` | One test made from the bank (today `babymo.json`): which questions, must-ask, hard, count, pass mark, time, attempts |
| `img/` | Pictures used by questions (`image: 'img/<file>'`) |
| `sources.json` | Question files from other apps to show alongside the bank (empty for now; see "Other apps") |
| `js/bank.js` | The shared logic: clean, check, duplicates, papers, CSV, suggestion text. Apps import it; don't copy it |
| `tools/check.mjs` | `node qbank/tools/check.mjs`: checks the bank and papers (run after every change; exit 1 = must fix) |
| `tools/import-exams.mjs`, `tools/exams-worked.json` | `node qbank/tools/import-exams.mjs`: copies the exams pages' SAQ essays into the bank (see "Other apps") |
| `tools/sheet.mjs` | Spreadsheet round trip: `export [file.csv]`, `import file.csv` (merges by id, deletes nothing) |
| `tools/import-guide.mjs` | `node qbank/tools/import-guide.mjs`: copies the MO guide's case scenarios into the bank (see "Other apps") |
| `test/bank.test.mjs` | Unit tests |
| `index.html`, `manifest.webmanifest`, `icons/`, `sw.js` | The qbank app (see "The qbank app" below) |
| `ui/qbank.css`, `ui/ui.js` | The app's own pieces on top of the shared phone-app kit (`https://design.anantf.com/v1/app.css`, `DESIGN-APP.md`): `qbank.css` holds only what the kit lacks (session bar, stepper, navigator dots, search field, stats, week, score layout), built from kit tokens; `ui.js` holds small helpers for the kit's markup (segmented controls, chips, steppers, the score ring); the router, screens, tab bar, sheets, toasts, large title and Settings are app core's (app-ui, pinned in the import map) |
| `js/app.js`, `js/practice.js` | The app's screens; practice logic (what to ask, sessions, scores, mastery), pure and unit-tested |
| `papers.json` | The list of papers the app shows. Written by `tools/stamp.mjs`; don't edit. It sits outside `papers/` so `check.mjs` doesn't read it as a paper |
| `tools/stamp.mjs` | `node qbank/tools/stamp.mjs`: writes `papers.json` and the offline lists and `VERSION` in `sw.js`. Run after any change in `qbank/` |

## A question

`{ id, stem, options: [2-6], answer: index, explain, topics: [..], level: 'standard'|'hard', status, image, source, review, updated, type, link }`

- **type** (24 Oct 2026): `mcq` (the default), `essay` or `osce`. Essays and OSCE stations have no choices and no
  answer: `explain` is the answer guide and `link` (one https address) a worked answer. Learners mark themselves
  (Covered it / Missed points). Sessions, exam mode, papers and Baby MO use `mcq` only. Hidden by default (owner, 24 Oct
  2026): a learner turns on Progress > Settings > Show essays and OSCE (kept on the phone, key `showWritten`). Every essay has the topic
  `Essay` and every OSCE station `OSCE` (owner, 24 Oct 2026), plus their own tags (kept as the source wrote them).
  The duplicate check compares only within a type, and essays in full: they often share a case and ask different things.

- **id** is permanent and never reused: papers, results and spreadsheet imports find questions by id. New questions get
  one from `idFor(stem)` (`q` + 7 letters/digits). Never renumber.
- **status**: `draft` (being written or checked; never shown to learners as a real question), `active` (ready),
  `archived` (retired; kept so old results still make sense). Retire, don't delete.
- **review**: open notes for the checker ("answer key doubtful because ..."). Clear it when the owner has decided.
- **level** is the question's general difficulty. A paper may list its own `hard` ids instead.
- **Must-ask belongs to the paper**, not the question: what every baby MO must answer isn't a property of the question.
- `check.mjs` refuses: repeated ids, two live questions that look the same (same opening, or one stem extending the
  other), a ready question with a blank choice or no answer, a paper listing an id that isn't in the bank.

## How faculty change questions (owner, 15 Oct 2026)

Faculty don't use GitHub. **The owner approves every change** before it reaches the bank (for now).

1. **Suggest a change** (everyday route), on any question in the qbank app: edit the wording, choices or answer, or
   just write a comment, then Send. Two ways out, like the page editor: open it as a GitHub issue titled
   `Question edit: <id> (<name>)` (for maintainers with GitHub), or **copy the text** and send it to the owner, who
   pastes it into a Claude session. `suggestionText()` / `suggestionIssueUrl()` in `js/bank.js` build both.
   An assistant applying them: read open `Question edit:` issues (and pasted batches), list what would change, and wait
   for the owner's go-ahead before merging; then comment on the issue and close it.
2. **Spreadsheet** for bulk review: `node qbank/tools/sheet.mjs export` gives one row per question (assistants can
   put it into a Google Sheet with the Sheets connector); faculty edit the sheet; `import` merges the rows back by id
   (new rows get ids, nothing is deleted), then `check.mjs`. Same owner approval before merging.

Later, if suggestions pile up: a Worker that turns a suggestion into an issue without a GitHub account, or
auto-applying suggestions from a named list of faculty. Not built.

## Other apps

The bank is the one place to practise questions (owner, 24 Oct 2026): other apps keep their own items and don't read
the bank; nothing is synced live. Questions come in by copying:

- **MO guide cases** (24 Oct 2026): `node qbank/tools/import-guide.mjs` turns each step on a case's main path (the
  route the best answers take; detours after a wrong answer are left out) into a question: the step, then the case
  opening, the guide's choices in a fixed shuffled order, and its feedback as the explanation. Topics come from the
  script's `TOPICS` table plus `MO guide cases` and `MO level` (owner, 24 Oct 2026: MO-level questions, apart from
  `Baby MO`). Re-run it after editing `mo/guide/js/data/scenarios.js`: questions are
  matched by their `source` line, so ids stay and guide edits flow in (status and review set in the bank are kept).
  A new case needs a `TOPICS` line.
- **Baby MO**: the 30 questions from the Baby MO papers carry the topic `Baby MO`. The Baby MO test itself is
  `papers/babymo.json`, which lists its questions by id, so new bank questions never join the test by themselves.
- **Exams pages SAQ essays** (24 Oct 2026; the other maintainer's, used with their OK; the worked answers are
  used with permission): `node qbank/tools/import-exams.mjs [page]` reads the exams page (default
  https://anantf.com/exams/): each study-plan essay becomes an `essay` with topics `Essay` + the plan's tag (Airway,
  Cardiac/Vasc, ...). The 29 worked essays (PDFs in that site's `exams/reference/`) are listed in
  `tools/exams-worked.json` with their question typed out once and their curriculum group; each adds `Worked answer`
  + the group and a link to its PDF, on the matching study-plan essay where there is one. Re-run after the exams
  page changes: essays are matched by their text, so ids stay.
- **OSCE**: the type is ready but there are no OSCE questions yet (the exams pages list only the station types).
- Not yet: the guide's flashcards (`cards.js`) are question and answer, not multiple choice; they would need wrong
  choices written and checked. The spinal page's exam section is viva notes.
- `sources.json` (show another app's file alongside the bank) stays available but unused.

## The qbank app (anantf.com/qbank/, 15 Oct 2026)

Practice for every learner: no sign-in, nothing sent anywhere. It is built on the shared phone-app kit, like the Baby MO
test and the MO guide (see "Design" below).

- **Tabs**: Practise (Start 10 questions, Resume card, By topic, Exam mode, My missed, Flagged, Custom practice),
  Browse (search, topic chips, topics, question detail with Show answer), Papers (each `papers/*.json`, sat as a timed
  paper with its draw rules and pass mark; no attempt limit), Progress (days this week, totals, mastery per topic,
  history, reset, app version).
- **Sessions** are full screen (tab bar hidden). Practice: one tap answers, a sheet shows the answer and explanation.
  Exam: choose and change, flag, timer, a check sheet before Submit; answers shown on the results screen. The timer is
  worked out from the saved start time, so a reload or a closed tab never resets it; at 0 it submits by itself.
- **Every tap is saved** at once (`localStorage`, keys `qbank.v1.*`): `session` (the open one, with a copy of each
  question as it was when the session started), `history` (the last 20 finished, with their copies), `progress`
  (`{id: {n, c, h: last five [time, right]}}`), `flags`, `days`, and remembered choices (`custom`, `exam`, `name`,
  `draft.<id>` for a half-written suggestion). Everything is keyed by question id and looked up only for questions still
  in the bank, so archived or removed questions simply drop out.
- **Only ready questions show** (`status: active` and complete; `isReady`). Drafts are never shown, not even behind a
  switch: they may have unchecked answer keys (decision in the design spec).
- **Mastered** (Progress): at least 3 answers in the topic and the last 3 right. "Start 10 questions" takes up to half
  from missed ones, then unseen ones, then more missed ones, then ones already right that were seen longest ago.
- **Suggest a change** is on the feedback sheet, the review screen and the question detail (`#/q/<id>?suggest` opens it
  directly, for the Baby MO faculty pages to link to). Comment or Edit; Open GitHub issue, Copy text or Share. It calls
  `suggestionIssueUrl` / `suggestionText`, so the owner gets the same format as before.
- **Routes** are hash based (`#/practise`, `#/browse/t/<topic>`, `#/q/<id>`, `#/session`, `#/summary/<id>`,
  `#/review/<id>/<n>`, `#/paper/<id>`, `#/progress`, `#/settings`), so GitHub Pages needs nothing special. They are the
  `SCREENS` table in `js/app.js`, run by app core's router (below). Android back and the iPhone edge swipe close a sheet
  or go back a screen; a shared link deep in the app gets its parent screens, so Back walks up the app.
- Small decisions made while building (differences from the spec): in Exam mode the flag button is in the bottom bar
  only (not also in the top bar), so there are never two identical buttons; the Custom and Exam sheets fit their content
  rather than opening at full height; the Exam minutes stepper moves one minute at a time (default one a question).
- **"N questions ready"** on Practise is the questions a learner can actually get: `status: active` and complete
  (`B.readyQuestions`, plus any `sources.json` files). Drafts never count. (A review once saw "16 ready" with 14 active in
  the bank: the review harness had added two made-up active questions to the bank it served. The app was right; the e2e
  test now checks the number equals the ready questions exactly.)

### Design (moved onto the phone-app kit, 15 Oct 2026)

- `index.html` loads `https://design.anantf.com/v1/app.css` (the kit, `DESIGN-APP.md`, binding for installable apps) and then
  `ui/qbank.css`. Use the kit's classes and tokens; add to `qbank.css` only what the kit lacks, from kit tokens, with
  `qb-` names. Fonts come from the kit's `@font-face`. It matches the Baby MO test and the MO guide.
- Shell (app core since 7 Dec 2026, app-ui 1.0.0-rc.152 from `core.anawj.com`, the same pin as the MO guide): core's
  router (`@core/ui/router`) keeps every screen drawn under the top one in `main.ui-screens`, so Back, Forward, the edge
  swipe and a reload return each screen at its place, and each tab of `nav.ui-tabbar` opens where it was left (tapped
  again: to the top). `header.ui-bar` is the app's: `frame` gives a screen its parts (back link, title, end buttons,
  the session's extra row) and `chrome` puts the top screen's into the bar on show. Sheets are core's `popSheet`, toasts
  core's toaster, the large title core's `largeTitle`. Data changes stamp screens stale (`db` bumps a counter); a stale
  screen is redrawn when shown again. Sessions and results hide the tab bar; an `.app-toolbar` at the screen's foot holds
  Back / Flag / Next (exam), Explanation / Next (practice) or Done (results). The NTF look stays: the kit's CSS loads
  after core's, and `qbank.css` fixes the bar's height (a back link must not make it taller, or Back lands off its place).
- Components: grouped lists and rows with icon tiles; one accent card (Quick practice, or Resume when a session is open);
  `.app-choice` with `is-selected` / `is-correct` / `is-incorrect` / `is-answer` / `is-dimmed` and a word tag (Correct,
  Yours, Answer); segmented controls (radios); chips; core's sheets and toasts; the score ring; empty
  states. Suggest a change marks the right answer by tapping a choice's letter (radios), not a six-segment control.
- Motion and places are core's: screens slide by core's gestures, and the browser test (`test/e2e.mjs`) checks Back,
  Forward, a reload, the edge swipe, tab places and reopen-at-top, each shown failing on the old shell first.
- At 320px a pushed screen's bar title may use 40vw and four segments use less padding, so words stay whole.
- Core's files are cached too: `tools/stamp.mjs` adds the pinned router, shell and settings files to `SITE` when the
  import map names them.
- The kit is cached for offline use: `tools/stamp.mjs` puts its URLs (app.css and the fonts it loads, from
  `../tools/app-kit.mjs`) in `SITE`, hashed by URL (`/v1/` never changes in place). A new kit URL means re-stamping.

### Offline and updates

- `sw.js` caches the app, the app kit and its three fonts (from `https://design.anantf.com/v1/`, which sends CORS headers), the questions and the
  papers in one cache per version, all or nothing. App files: cache first (one version at a time). Questions and papers: network first with a 2.5 s wait, so a
  corrected question reaches phones without a new release; the app also fetches them again when it comes back to the
  front (at most once a minute) and redraws only if they changed and nothing is open.
- **Safe updates** (as in Baby MO): a new version takes over by itself, but the page reloads only on a top-level tab with
  no sheet open and nothing typed, never on the first install, never during a session or on the results. If the update
  arrives at a bad moment, "Update ready / Restart" appears at the next safe moment; coming back to the app later while
  it is safe reloads quietly. An open session survives a reload anyway.
- Settings (core's settings screen, a row on Progress): Show essays and OSCE, Reset progress, the version
  "<date> (<hash>)" from the `qbank-` cache name, Check for updates, and "Not updating? Get latest", which checks for signal, then removes only the qbank worker and `qbank-` caches and reloads (progress kept).

### Tests

`node qbank/test/bank.test.mjs`, `node qbank/test/practice.test.mjs`, `node qbank/test/version.test.mjs`,
`node qbank/test/e2e.mjs` (every screen at 390 x 844 with axe, one-row checks, the practise and exam flows, suggest a
change, desktop, 200% zoom, offline after the first visit; `SHOTS=<dir>` saves phone screenshots) and
`node qbank/test/pwa.e2e.mjs` (manifest and icons, first install without reload, offline copy, questions network first,
"Get the latest version", no reload mid-session or while typing, updates apply when idle).

## Status (17 Oct 2026; unchanged since 15 Oct)

- Live at anantf.com/qbank/ (#118). Bank: 30 questions, all ready, all with explanations; one picture
  (`img/brugada-type1-v1-v3.jpg`, CC BY-SA 4.0, credited in `img/CREDITS.md` and in the question's explanation).
- Faculty routes in place: Suggest a change (GitHub issue or copied text) and the spreadsheet round trip; the owner
  approves every change. No `Question edit:` issues open.
- A later idea: a Worker so faculty without GitHub can file suggestions directly.
- Only checked in phone-sized browsers, not yet on a real iPhone or Android phone.
