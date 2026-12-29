# MO guide status

Last updated 29 Dec 2026. Live and unlisted at anantf.com/mo/guide/ and mo.anantf.com/guide/. No open PR.
Pick up from "Not done yet".

## Open check

- Real sign-in test at `mo.anantf.com/test/` (passphrase and faculty Google sign-in) on a real phone has not been done; only `?demo` was tested. Ask the owner.

## Recently done

- 29 Dec 2026. Aligned PACU discharge (PADS, eligibility, fast track), fasting, DM drugs and targets, intrathecal morphine, PCA presets and rescue, PONV timing and anaphylaxis infusion and tryptase with current NTFGH practice. Oral agents and insulin on the day still defer to the consultant or PEC plan (owner to confirm the wording). Added First Month & OT Conduct; members' guide link is now `/start`. Changed checklists and questions start unmarked. Checks: `node mo/guide/test/handbook.test.mjs`.
- 25 Dec 2026. Reduced Learn to 46 topics. Retired calling for help and eye cases with bookmark redirects. Kept documentation and green anaesthesia, PCA, and frailty and delirium at their existing addresses. Updated the GE Aisys CS2 checkout and NTFGH surgical antibiotic prophylaxis.
- 25 Dec 2026. Aligned phenylephrine self-dilution, Holliday–Segar maintenance fluids, preoxygenation EtO2, aspirin and clopidogrel holds and adult extubation tidal volume with the approved guide updates.
- 25 Dec 2026. Moved routine guidance and short accordions into readable text across all 48 Learn topics. Kept emergency callouts, short clinical warnings and reference accordions. Added the original 4th edition MO handbook author credit to About.
- 24 Dec 2026. Fixed whole-topic editing: garbled characters, crossed-out text, italics, quotes, multi-paragraph cards and bullets in steps. The writing rules moved to `guide/js/content-rules.js`, and a failed check now says why.
- 24 Dec 2026. Added whole-topic editing. In Edit mode, “Edit topic & cards” opens the topic in the edit guide, and `apply-edit.mjs` applies the result with `"mode": "topic"`.
- 24 Dec 2026. Added an Edit mode for signed-in guide editors. Selecting Learn prose opens its source field in the edit guide.
- 24 Dec 2026. Added a command-line tool and tests for editing one Learn prose literal by its source address.
- 23 Dec 2026. Revised the nine Learn modules in the handbook’s clinical voice. Clarified OT relief, clinical cover, SGA insertion and PACU discharge checks.
- 23 Dec 2026. Added one-page reading and printing for the handbook and individual modules. Topic lists remain the default.
- 23 Dec 2026. Restored procedure warnings, neuraxial timing, diabetes and crisis steps. Added redirects for
  previous Learn links and migrated read marks for completed topics.
- 23 Dec 2026. Consolidated Learn into 9 modules and 49 topics under 4 headings. A single progress card now sits above the modules.
- 23 Dec 2026: concise readability and layout overhaul across all 94 topics and 21 crisis cards:
  - Tightened and de-duplicated all 94 topics (body words reduced ~36%, 0/94 over 800 body words; median visible-on-open ~428 words) and all 21 crisis cards to QRH/Stanford Emergency Manual style (median 276 words, ~215 visible on open).
  - Upgraded mobile scanning and progressive disclosure: bordered Key Points card, horizontal section jump pills on topics with ≥ 3 headings, collapsible Check yourself quizzes with live score badge, collapsible What to say scripts, pill-style related links, QRH-style crisis Doses card with collapsed Watch out / After the crisis accordions, safe-area scroll offset, and print-friendly accordion expansion.
- 21 Dec 2026: full clinical fact-check and UX upgrade across all modules, drugs, crisis cards, scenarios, flashcards, figures and calculators:
  - Updated airway and crisis guidance (DAS 2025 video laryngoscopy first-line, CICO vertical midline cut default, RCUK anaphylaxis without routine steroids/antihistamines, NAP6 vasopressin, ASA/ESAIC 2023 quantitative NMB reversal at TOFR ≥ 0.4, AHA/ACC 2024 antiplatelet/DOAC/stent holds, 2024–2026 GLP-1/dual GIP-GLP-1 guidance, ASRA 2025 neuraxial LMWH wording, APLS 7th ed paediatric vitals, 0.5% chlorhexidine for neuraxial vs 2% central lines, 10%/20% dextrose preference, Agilus dantrolene).
  - Reconciled cross-module consistency across modules, drug cards, crisis cards, scenarios and flashcards (suxamethonium laryngospasm dose, atropine paradoxical bradycardia, LA lean weight at BMI ≥ 30, ephedrine/phenylephrine dilutions, ASA BMI 40 boundary, ISO 26825 antagonist syringe labels).
  - Upgraded calculators and UX: uncapped PBW tidal volumes, LA cumulative mixture toxicity checker and drug-valid strengths, obese RSI lean-weight dosing with banner, Lemmens obesity-adjusted EBV and mixed-unit guard in ABL, route-specific paediatric IV paracetamol (`7.5 mg/kg` ≤ 10 kg) and all-age ETT guide, broader synonym/phrase search, resettable bedside checklists, SVG ID scoping, stale quiz-mark clearing, preserved practice sessions across reference links, and dead CSS clean-up.
- 11 Dec 2026: the guide is now titled Anaesthesia Clinical Handbook (same address); its home screen links to the members' onboarding page (sign-in).

- 16 Oct: `mo.anantf.com` is live (landing page, `/guide/`) and the Baby MO test is served there at `/test/` too (`MO.md`). The Baby MO test's Firebase authorised domains
  need `mo.anantf.com` for faculty sign-in there (setup is the owner's: ask).
- 16 Oct: the guide moved to `mo/guide/` (anantf.com/mo/guide/) and `anantf.com/mo/` is now a landing page for new MOs
  (guide and Baby MO test). `mo/sw.js` is a retired worker that moves phones off the old install. The question bank is not
  on the landing page (it is department-wide); `mo.anantf.com` is a Cloudflare Worker (`MO.md`): it serves the landing page and
  the guide, and forwards other paths to anantf.com. anantf.com's DNS was already on Cloudflare, so the apex and Shi Hao's
  pages are untouched.

- #103 first version: engine, calculators, 14 modules, drugs, crisis cards, scenarios, flashcards, offline install.
- #108 the remaining clinical and teaching checks (crisis cards, figures, good, pacu, patients, regional, pain-aps, cases,
  emergence, sedation, scenarios); extra quizzes; a scenario propofol dose made consistent with its debrief.
- #115 restyle onto the phone-app kit (`DESIGN-APP.md`, `assets/app/app.css`): large titles, tab bar, grouped lists,
  answer choices, confirm sheet. Learn is the home screen. Content and behaviour unchanged.

## Decisions log

- 16 Oct: a `mo.anantf.com` address (Worker in `MO.md`) for the landing page, the guide and the Baby MO test, rather than moving
  the guide to another site. The question bank app stays on anantf.com (department-wide). Baby MO files are unchanged and are
  served at `/test/`.

- 15 Oct: admin parts of the handbook (rosters, leave, MC, who to email), names and phone numbers stay out (intranet).
- 15 Oct: the guide teaches rocuronium for RSI as 1-1.2 mg/kg on ideal weight, quoting the handbook's lean-weight wording,
  until the owner decides.
- 15 Oct: owner approved moving the guide onto the app kit. The kit now has our fixes (bar title hidden until collapsed,
  `.app-bar--instant`, `[hidden]` wins, long back labels truncate, radio rows documented) in `assets/app/app.css`.
- 15 Oct: the regional pages are one app owned by the "Lower limb blocks" session (`shared/regional/ENGINE.md`). The
  guide links to `../spinal/#tq-anticoag` and similar; if you add links from `mo/` into regional pages use `/blocks/` or
  the block deep links (`page/#ch-<blockId>`) and tell that session so its deep-link test covers them. Don't reuse the
  `ra-level` localStorage key (ours are `mo-guide:v1` and `mo-guide:patient`).

## Not done yet

1. **Faculty read-through** before sharing widely. Points for a consultant to decide:
   - rocuronium RSI dose basis (ideal vs lean weight)
   - whether to keep the recruitment manoeuvre on the hypoxia card
   - whether a junior may give suxamethonium for laryngospasm before the consultant arrives
   - atropine dose in cardiac arrest (0.6 mg up to 3 mg, vagal cause) as the department's preference
   - confirm the standard pharmacy phenylephrine syringe is 100 mcg/mL
   - scenario pacu-drowsy gives sugammadex 2 mg/kg after neostigmine (TOF ratio 0.6)
   - the needlestick pathway wording (where NTFGH sends staff)
2. Optional: a link from the Baby MO test start page to the guide (needs `node babymo/tools/stamp.mjs`; the Baby MO
   session owns that app, so ask it).

## The handbook (source)

Source: the internal handbook PDF (ask the owner for the file).

It is internal: **never commit its text.** The admin sections, names and phone numbers stay out of the app (see
`NOTES.md`). A session that needs it puts an extracted copy in its scratchpad only.
