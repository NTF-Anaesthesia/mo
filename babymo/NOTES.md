# Baby MO test notes

Lasting decisions for `babymo/` (anantf.com/babymo/, and mo.anantf.com/test/ since 16 Oct 2026: same files, served by the Worker in `MO.md`; the Firebase authorised domains need both). Cloud setup: `SETUP.md`. Status and the decisions log are at the end.

## Purpose

**Audience: the baby MOs of Ng Teng Fong General Hospital (NTFGH) anaesthesia.** Official
department material, so it lives here and not with other apps. It has no
link to any rostering app.

The department's MCQ test for new MOs (every few months a new group rotates in): the **Baby MO Test**, 20 questions
(pass 80%, 20 minutes, one answer each, no negative marking) that used to be a Word paper. Assessments and Morning CBDs
are a second module (test version, below). Keep the portal a set of small modules.

## Where the questions are

- The questions are **not in this app or in Firebase any more**. They live in the department's question bank,
  `qbank/bank/questions.json`, and the test is the paper `qbank/papers/babymo.json` (which questions, which are
  must-ask, count, pass mark, minutes, attempts, hard per sitting). Read `qbank/NOTES.md` for the format and how
  questions change. Questions are public: don't put anything confidential in one.
- **Nobody edits questions in this app.** Faculty open a question under **Paper** and tap **Suggest a change**, which
  opens the qbank app (`../qbank/#/q/<id>?suggest`); the owner approves every change. Don't add an editor back here.
- This app only reads the two files (`js/app.js` `loadPaper()`, then `resolvePaper()` from `qbank/js/bank.js`, the
  shared logic: never copy it). Only questions that are `active` and complete are drawn; drafts show to faculty on the
  Paper page as "Not given to MOs yet".
- `qbank/` is owned by the question bank; don't edit it from Baby MO work.

## Who uses it, and how they get in

- **MOs**: name + one shared passphrase. No Google account. Behind the scenes Firebase *anonymous* sign-in plus a
  `sessions/{uid}` document that the rules only allow if the passphrase matches `config/access`. Changing the
  passphrase locks out old sessions, so change it per intake.
- **Faculty**: Google sign-in; the email must be in `members` (role `editor`, shown as "Faculty", or `admin`). Anyone
  signs in and asks for access; any faculty member approves. Admins also change the settings, the passphrase and
  roles, remove people and delete results.
- **Faculty through the anantf sign-in** (id.anantf.com, Dec 2026): a person signed in at anantf who holds the
  "Baby MO faculty" tag there is signed in here on page load without a second sign-in. The page asks this site's
  Worker (`GET /ntf/firebase-token`, `worker/ntf.js`), which passes the anantf cookie to the `ntf-id` Worker over a
  service binding; `ntf-id` finds the person's existing Firebase user by email and returns a one-hour custom token;
  the page calls `signInWithCustomToken`. Same Firebase user, same email in the ID token, so the rules and the
  `members` rows decide exactly as before (rules unchanged; `test/rules.emulator.mjs` checks a `custom` sign-in).
  The "Sign in with anantf" button does the same, or sends a signed-out person to id.anantf.com and back. After a
  sign-out here the silent try is skipped on that device (a localStorage flag, no token) until a sign-in button is
  used. The Google button and the request-and-approve flow stay as they were; MOs never touch this (no cookie, the
  Worker answers "signed out" without calling ntf-id). The `members` rows are still the access list: the tag only
  brings the token (ntf-id can also write and delete the rows when its `FIREBASE_SYNC` includes `babymo`).
- Security is deliberately light ("security isn't that important"). The answer key is public anyway (the bank is in
  this repo).

## How a sitting is made and marked

- Settings come from the paper, then from Firebase `config/test` on top: count, pass mark, minutes and attempts can be
  overridden by an admin (Settings, with "Use paper default"); review mode, cohort and the message before the test
  are only in Firebase. Hard questions per sitting come from the paper (`hardCount`). The rules require count, pass
  mark and minutes in `config/test`, so "Use paper default" writes the paper's number rather than leaving it empty.
- A sitting draws every **must-ask** question (from the paper), then `hardCount` **hard** ones, then the rest at random;
  question order is shuffled, choices keep the order they were written in ("all of the above" works). 2 to 6 choices.
  If fewer questions are ready than the count, the sitting is as long as the ready list (the Ready screen says so).
- The draw happens when the MO taps **Begin**, which also uses up an attempt (`attemptCounts/<cohort>__<name>`, raised
  by exactly 1 within the limit; the rules enforce it). Faculty give another attempt from the person's page, with Undo
  (`grantAttempt`, `setAttemptCount`). Name spelling matters; a new cohort name starts everyone fresh.
- **Past results never change**: each attempt stores a snapshot of every question as the MO saw it (`qid` = the bank
  id, stem, choices, answer, topic, explanation, the MO's pick), and scores are worked out from the snapshot
  (`summarise`), never from a stored number. Pictures are not stored in the snapshot (the rules only allow those
  fields); old attempts from before the bank keep their old Firestore question ids.
- Review after submitting (setting): score only, right or wrong, or full review with the right answers. ("None" and
  "wrong only" from the design spec need a rules change: not built.)

## The app (design, 15 Oct 2026)

Phone first, like a native app. It follows **`DESIGN-APP.md` and uses the shared kit `https://design.anantf.com/v1/app.css`**
(AGENTS.md: every installable app does), with Baby-MO-only bits in `style.css` (navigator dots, stepper, save bar,
result layout) using the kit's tokens. No site header: a 44px bar with a large title that collapses into it, grouped
inset lists on the warm ground, bottom sheets (grabber; Android back and the iOS swipe close them), toasts, segmented
controls. The kit is CSS only. The shell is app core's (7 Dec 2026, the version `index.html` pins: router, bar with
the collapsing title, tab bar, sheets, toasts), drawn in the kit's look by `style.css`; `js/ui.js` keeps the rest
(steppers, segmented controls, the start page's version rows). Faculty Settings ends with app core's About group
(settings screen: Version, Check for updates, "Not updating? Get latest", the About sheet; no Install row there).
The app stays in its light look when the phone is set to dark (checked with `COLOR_SCHEME=dark`).

- **MO, one path, no tab bar**: Start (name, passphrase) → Ready ("14 questions · 20 minutes · pass 80% · attempt 1 of
  2"; must-ask is never mentioned) → the test (× leave, "Q 3/14" opens the navigator, timer, flag; toolbar Back ·
  Clear · Next, then Finish → check sheet) → Result (score ring, Pass or Not yet, "Saved" or "Saving your result…").
- **Faculty tabs**: Results (by person with "Needs help" pinned, by question with "Difficult" under 35% once 5 have
  answered, by topic; cohort picker), Paper (read-only), People (approve, decline, roles), Settings.
- History of the look: the workflow's design spec (15 Oct 2026) asked for square edges everywhere; `DESIGN-APP.md`
  (#111, merged the same day) replaced that for installable apps with soft corners and grouped lists, so the app was
  moved onto the kit before merging. Remaining deviations, and why: app core's slide instead of
  `startViewTransition`; the toolbar is Back · Clear ·
  Next (the flag is in the top bar, not twice); roles are labelled Faculty and Admin, because nobody edits questions
  here any more; three review modes (see above); Begin needs a signal in the real app because it counts the attempt on
  the server (the paper itself is cached and works offline); read-only choices are not dimmed (the kit's 60%
  `.is-dimmed` falls below 4.5:1 contrast).
- Back, Forward and places (7 Dec 2026, app core's router): every screen is a hash route drawn into its own
  `section.ui-screen`; the screens under the one showing stay drawn (hidden), so Back shows them at once where they
  were. The router keeps each screen's scroll (across a reload too), each faculty tab's place (a tab opens where it was
  left; tapped again, its top), a shared link's parent trail (Back from `#/faculty/paper/<id>` opened cold goes to the
  paper, not out of the app) and the edge swipe. Ids repeat across the kept screens, so every lookup is inside one
  screen (`viewOf`), then the bar. Id references follow the same rule: `paint` points `aria-labelledby` and
  `aria-describedby` at the screen's own elements, Settings' Save sits inside its form (no `form="sf"`), and the
  cohort picker is named by `aria-label`. A view that loads (Firebase) paints only into its own screen, and only while that
  screen is still current (`paint` returns false once the router has dropped or redrawn it: the old seq guard); a save
  that ends later bumps the data stamp and redraws the screen only if it is still on top, the others when they next
  show. Faculty routes have a gate: until someone with a faculty role is signed in, the sign-in is drawn in their place.
  During a test, Back is held (Leave in the bar is the way out) and the edge swipe is off; Settings with unsaved
  changes asks before a tab, a link or Back leaves it. Back pressed during the push's slide returns the list at its
  place (app core rc.150; the browser test presses it mid-slide).
- Every button row and segmented control fits on one line at 390px (the browser test checks this with `oneRow`), and
  axe is clean on every screen, phone and desktop.

## Code map

- `js/logic.js`: pure logic (settings from the paper and Firebase, drawing a sitting, marking, results by person,
  question and topic, CSV); tests in `test/logic.test.mjs`.
- `js/ui.js`: small kit helpers (segmented controls, steppers, the score ring, the version and "Get latest" used by
  the start page's rows and by Settings' About group).
- `js/local.js`: browser-only backend (demo and "not connected yet"); `js/cloud.js`: Firebase backend; `js/store.js`
  picks one. Same functions in both: any change to one needs the other. The old question and topic functions were
  removed with the editor (15 Oct 2026); the rules still allow those paths (see Status).
- `js/app.js`: the shell (app core's router, bar, tab bar, sheets, toasts) and all screens (hash routes: `#/`,
  `#/ready`, `#/test`, `#/result`, `#/result/<n>`, `#/faculty/results|person|attempt|question|paper|people|settings`).
- `firestore.rules` (project `ntf-mo-portal`, published by hand: `SETUP.md` step F). Untouched by the bank move.

## Assessments and Morning CBDs (TEST VERSION, not for MOs or seniors yet)

Four DOPS and one Mini-CEX signed by a senior on their own phone, five morning case discussions led by residents, an
MO progress page and a faculty batch page. No logbook, OSCE stations, reminders or patient details.

**The switch.** `js/flags.js` `NEW_SECTIONS_ON = false`: the live app is unchanged and the new code is not even
loaded (the offline cache does hold the files). `?demo` turns it on with made-up data (`js/portal/sample.js`), and the
page then has an MO / Assessor / Faculty switch, so one phone can walk the whole flow. Only the owner turns it on.

**Code.** `js/portal/`: `logic.js` (pure), `screens.js`, `local.js` (demo) and `cloud.js` (Firestore), same
functions in both backends. The QR code is app core's `ui/qr.js` (import map in `index.html`; not cached for offline
use: making a request needs a signal anyway).

**Decisions.**
- Forms and cases are data, never code: Firestore `forms/{id}`, shape at the top of `js/portal/logic.js`. Real wording
  must never be committed (this repo is public).
- A case can unfold: a question's `before` (what happens next) stays hidden, with the questions after it, until "Show what
  happens next". This is for the discussion, not a lock: the whole case is in the data. Pictures are small embedded images.
- No pass or fail anywhere. A score's band comes only from the limits in the form; without them the number stands alone.
- A request's id is 32 random characters, lasts 15 minutes and is used once. The sign-off has the same id and is
  written in one batch with the request's "used", which the rules insist on. The signer is the sign-in's email.
- Each sign-off holds a snapshot of the form as shown, so editing or removing a form never changes a past result.
- The signer may correct for 15 minutes; each earlier version is kept in `signoffs/{id}/history`.
- What an assessor types is kept on their phone until the server confirms the save. Two tabs can hold the same form, so
  the newest draft counts; one too late to save stays on the phone and its written comments are shown.
- CBDs store who led and who came, nothing else. Any assessor can undo. A save claims the case's session first, then
  writes in parts; each session write has a random `stamp`, so an out-of-date screen or Undo is refused.
- "Needs attention" on the batch page means behind an even pace (5 assessments and 5 CBDs over 30 days), nothing about
  quality. Change `needsAttention` in `logic.js` if the faculty want something else.
- MOs and seniors sign in on a second Firebase app instance, so it never disturbs the MCQ passphrase login or the
  faculty sign-in. The MCQ's results are under the passphrase name, so the progress page shows only this phone's last
  one, and the batch page does not show the MCQ.

### Who gets in (firestore.rules)

- MO: `mos/{email}` = `{ name, batch, start: "YYYY-MM-DD" }`, written only by faculty. There is no screen for it yet:
  add them in the Firebase console (lower-case email; batch is letters, numbers, spaces, `-`, `_`).
- Assessor: `members/{email}` role `assessor` (an admin adds them under People). Not faculty: no results, people or
  settings. Admins and editors can do all an assessor does. An editor cannot turn an assessor into faculty.
- The passphrase session and signed-in strangers get nothing from the new collections.
- Sign-offs cannot be deleted from the app (console only).

### The sign-in that is still missing (`ntf-id`, not changed here)

MOs and seniors are meant to use the anantf sign-in. Today `worker/ntf.js` asks `ntf-id` for
`firebaseToken(cookie, 'babymo')`, which answers only people with the Baby MO faculty tag. So in the live app nobody
else could sign in with anantf (seniors could use the Google button; MOs could not get in). Needed (based on what this
repo's Worker shows of the contract; `ntf-id`'s own code was not read):

1. In `ntf-id`, `firebaseToken(cookie, app)` accepts a second app, `babymo-portal`, for the same Firebase project
   (`ntf-mo-portal`): any signed-in anantf person with a verified email, **no tag needed** (the Firestore rules decide
   what they may see). Find the Firebase user by email, **creating it if there is none**, with `email` set and
   `emailVerified: true`, and return `{ token }` as now (same errors: `signed-out`, `firebase-unavailable` ...). It must
   not write or delete `members` rows for this app.
2. Here, in `worker/ntf.js` and `worker/sites.js`: route `GET /ntf/portal-token`, the same checks as
   `/ntf/firebase-token`, calling `env.ID.firebaseToken(cookie, 'babymo-portal')`. `js/portal/cloud.js` already asks
   that address and says "not set up yet" until it answers. anantf.com/babymo/ (GitHub Pages) has no Worker routes:
   the anantf sign-in works on mo.anantf.com/test/ only.
3. Check that `ntf-id`'s `FIREBASE_SYNC` of `members` leaves rows with role `assessor` alone.

### Before turning it on (owner)

1. An independent review, and the owner's own try of `?demo`.
2. The sign-in change above.
3. Merging to `main` publishes `firestore.rules` (the deploy workflow). The new rules also leave assessors out of
   `member()`, which guards the existing faculty data.
4. Load `forms/` (real wording), `mos/` and assessors in the console. Store whole numbers as whole numbers.
5. Set `NEW_SECTIONS_ON = true`, run `node babymo/tools/stamp.mjs`, and try it on real iPhone and Android phones: scan
   the QR code with the camera, the share sheet, and reload with no signal during a form.

## Tests

`node babymo/test/logic.test.mjs`, `node babymo/test/version.test.mjs`, `node babymo/test/e2e.mjs` (demo mode with the
real bank, phone size, axe on every screen, one-row checks, a desktop pass, and a cold open with no signal after one
visit; `SHOTS=<dir>` saves screenshots, `COLOR_SCHEME=dark` runs it with the phone set to dark),
`node babymo/test/portal.e2e.mjs` (the new sections in demo mode at 390px: request, sign,
result, CBD, batch page, no signal, reload, snapshot, CSV),
`node babymo/test/pwa.e2e.mjs` (install, offline, the bank files through the worker, safe updates, Settings' Check for
updates and Get latest),
`babymo/test/run-rules.sh` (rules, local emulator) and `babymo/test/run-cloud.sh` (the app against the local Auth and
Firestore emulators). After a change to `qbank/` also run `node qbank/tools/check.mjs`.

## Address and publishing

`https://anantf.com/babymo/` (GitHub Pages). Unlisted: not linked from the homepage or the main navigation, `noindex`.
The owner shares the link and the passphrase with each new group of MOs. Firebase's authorised domains must include
`anantf.com` and `www.anantf.com` (`SETUP.md`). There is no deploy workflow: `firestore.rules` is pasted into the
Firebase console by hand (`SETUP.md` step F), so tell the owner whenever that file changes.

## Installable app (PWA) and updates

Installable from the browser menu (Android: "Install app"; iPhone: Share, Add to Home Screen) and opens with no signal.
Built around known problems with installed web apps:

- **Safe updates.** A new version **waits** (no `skipWaiting` on install). The page tells it to take over only on a
  top-level screen (start page, or a faculty tab) with no test open, no sheet open, no field focused and nothing typed;
  on a screen deeper in it shows a toast "Update ready · Restart" instead. It never switches during a test, on the
  Ready or Result screens, or while someone is typing. Nothing reloads on the first install. Pull-to-refresh is off.
  Two lessons from the browser test (15 Oct 2026): read `reg.waiting` whenever deciding (an `updatefound` handler can
  run after the worker has already installed), and Chrome sometimes holds a `skipWaiting()` while the old worker
  still counts the open page as busy, so if nothing has happened 3 seconds after asking, the page reloads anyway (still
  only when safe); the message handler uses `e.waitUntil(self.skipWaiting())`.
- **Updates are found.** The page calls `reg.update()` when it comes to the front, when signal returns and every 10
  minutes.
- **All or nothing.** `sw.js` caches every file into one cache per version on install (`addAll`); if any file fails the
  old version stays. Only `babymo-` caches are touched.
- **What is cached.** `SHELL` (this folder), `SITE` (the app kit and its fonts from `https://design.anantf.com/v1/`, cache first, the monogram and the
  bank's code `qbank/js/bank.js`) and
  `DATA` (`qbank/bank/questions.json`, `qbank/papers/babymo.json`). Everything is network first (3 s, then the cache).
  The worker answers for the `SITE` and `DATA` files although they are outside its folder (the browser sends every
  request from a page it controls to it; `pwa.e2e.mjs` checks this).
- **VERSION is a hash of SHELL and SITE**, because this site has no deploy step that stamps it: after changing any of
  those files, including `qbank/js/bank.js`, run `node babymo/tools/stamp.mjs`; `node babymo/test/version.test.mjs`
  fails if it was forgotten. `DATA` is not hashed: a change to a question needs no new Baby MO version (it is fetched
  fresh whenever there is a signal).
- **Results are never lost, and you can see when one is waiting.** A finished test goes into a local outbox and is sent
  again when signal returns, when the page comes to the front, every minute while open and on opening. While one is
  waiting the start and result screens show "Saving your result…" and say the result is only on this phone.
- **App version and "Get the latest version"**: at the foot of the start page, "App version <date> (<hash>)" from the
  `babymo-` cache name, and a button that checks for a signal by fetching `sw.js`, then unregisters the worker, deletes
  only `babymo-` caches and reloads. It never touches saved answers, the outbox or sign-in. Faculty Settings shows the
  same through app core's About group, plus Check for updates (a new version found there still switches only when
  safe).
- Faculty Google sign-in uses a popup, which can fail in an app installed on an iPhone: faculty should use the browser.
- Icons are the NTF monogram (`icons/`), made from `ana-ntf-monogram.svg`.

## Status (17 Oct 2026)

- Live at anantf.com/babymo/ and mo.anantf.com/test/ (same files, #132; see `MO.md`) with the Firebase project `ntf-mo-portal`. Revamped phone app (#117) on the shared kit.
- The paper has 30 ready questions, each with an explanation (#120, #121), so a sitting is the full 20.
- Firestore rules: the old `questions`, `questions/*/history` and `config/topics` paths are closed (#123). The rules
  were pasted and the leftover question documents deleted (15 Oct 2026).
- Worth doing before the next intake: install on a real iPhone and Android phone and sit
  one test (only tested in phone-sized browsers so far).
- Live Firebase/Cloudflare changes: ask the owner.
- 29 Dec 2026: Assessments and Morning CBDs built as a test version, switched off (above). Not reviewed yet.
- Ideas, not agreed: per-MO history across cohorts.

## Decisions log

- 14 Oct 2026: first version, moved here from an earlier version (official department material). Questions were
  stored in Firestore and edited in the app by faculty (forms, paste from Word, spreadsheet round trip, backup,
  history, conflict checks, topics, bulk changes, duplicate finder), so non-technical faculty could
  edit without AI.
- 14 Oct 2026: two attempts per person per cohort, must-ask and hard questions, pass mark 80%; installable app with an
  outbox and the version line.
- 15 Oct 2026: the questions moved to the public question bank `qbank/` with permanent ids, because Firebase
  was out of reach for assistants and a restored backup had duplicated the bank. Faculty now suggest changes and the
  owner approves them. This app lost its editor, paste, topics page, bulk select, backup/import and duplicate tools;
  it reads the paper and the bank, shows them read-only under Paper, and keeps results, people and settings in
  Firebase. Rebuilt as a native-feeling phone app at the same time (the design spec above).
- 15 Oct 2026: all 15 remaining drafts promoted with the proposed keys; explanations written for every question
  (arguable keys kept, the explanation says why: laryngospasm "100 mg suxamethonium", propofol vs ketamine in asthma,
  ProSeal leak pressure, ABG compensation, thyromental distance). The Brugada question uses an open-licence ECG
  (CC BY-SA 4.0, credit in `qbank/img/CREDITS.md`) with the original options and key.
- 15 Oct 2026: old question paths removed from the rules and the old data deleted.
