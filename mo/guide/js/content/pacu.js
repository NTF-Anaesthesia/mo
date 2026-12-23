// PACU. Format: ../../../CONTENT.md.
// Department rules from the MO handbook (4th edition, 2026), pages 9 and 30–31; doses from pages 34–36. Where the
// handbook says nothing (day surgery, most of the detail on PACU problems) the content is current mainstream practice.
export default {
  id: 'pacu',
  title: 'Recovery (PACU)',
  group: 'after',
  summary: 'The PACU MO’s job: receiving handovers, treating pain, nausea and other problems safely, and deciding who can leave.',
  topics: [
    // ------------------------------------------------------------------ 1
    {
      id: 'pacu-job',
      title: 'Your job in PACU',
      level: 'core',
      summary: 'Always present, every handover, see the patient when called, and read the anaesthetic chart before giving anything.',
      blocks: [
        { t: 'key', items: [
          '**Stay physically present** throughout your post-anaesthesia care unit (PACU) shift, 8.30 am to 5.30 pm.',
          '**Every call** needs immediate bedside assessment. Never prescribe by phone for an unseen patient.',
          '**Before any drug**, check allergies, notes and anaesthetic chart to prevent repeat doses.',
          '**Escalate** severe or persistent problems. A senior decides high dependency (HD) or intensive care (ICU).',
        ] },
        { t: 'callout', kind: 'local', title: 'PACU cover', items: [
          'The advanced practice nurse (APN) usually helps, teaches and provides relief.',
          '**Urgent break** — first tell the APN and operating theatre coordinator (OTC), the consultant running theatres.',
        ] },
        { t: 'h', text: 'Your day' },
        { t: 'steps', items: [
          '**Start** with the nurse in charge and APN. Locate the equipment below.',
          '**Every arrival** — take primary anaesthetic team handover. Assess airway difficulty, sleep apnoea and blocks.',
          '**Oversee nursing observations** after general anaesthesia (GA), regional anaesthesia or sedation. Monitor at least `30 min` after GA or regional.',
          '[Discharge](#/learn/pacu/discharge) when ready. At 5.30 pm hand over everyone remaining to on-call staff, including events, outstanding tasks and concerns.',
        ] },
        { t: 'check', id: 'pacu-job-check', title: 'Start of a PACU day', items: [
          'Arrest trolley and defibrillator',
          'Difficult airway trolley and a self-inflating bag',
          'Suction working at the bed spaces',
          'Where naloxone and the other PACU drugs are kept',
          'The nurse-led discharge criteria list',
          'Glucose meter and bladder scanner',
          'How to reach the OTC and each OT’s anaesthetist',
        ] },
        { t: 'h', text: 'When a nurse calls you' },
        { t: 'steps', items: [
          'Check airway, breathing, circulation, oxygen saturation (SpO2), respiratory rate, pulse, blood pressure (BP), temperature, alertness and pain.',
          'Check comorbidities, theatre events and all doses and times, including opioids, paracetamol, antiemetics, reversal, blocks and spinals.',
          'Treat and reassess. If worried or no improvement, call the primary anaesthetist or OTC.',
          'Document findings, drugs, doses and times.',
        ] },
        { t: 'details', title: 'Why check the chart first?', blocks: [
          { t: 'p', text: 'Common errors include stacking morphine, repeating ondansetron, giving paracetamol after only two hours and missing allergies.' },
        ] },
        { t: 'compare', cols: [
          { title: 'Yours to manage', items: ['Pain that settles with titrated analgesia', 'Nausea and vomiting', 'Shivering and feeling cold', 'A raised BP with an obvious cause (pain, a full bladder)'] },
          { title: 'Tell the primary anaesthetist or OTC', items: ['Pain that doesn’t settle, or doesn’t fit the operation', 'Vomiting that goes on after a rescue antiemetic','Low BP, a fast or irregular heart, or low SpO2 not settling quickly', 'Drowsy, confused or slow to wake', 'Bleeding, a swelling neck, new weakness', 'Anyone who may need HD or ICU'] },
        ] },
        { t: 'callout', kind: 'stop', title: 'Falling SpO2 or barely breathing', items: [
          'Call for help now. Start jaw thrust, oxygen and bag-mask ventilation immediately.',
        ] },
        { t: 'p', text: 'When you call, use ISBAR (identify, situation, background, assessment, recommendation).' },
        { t: 'script', title: 'Calling the primary anaesthetist', lines: [
          '“I’m the PACU MO, calling about your patient from OT 3: the 64-year-old man after a laparoscopic colectomy.”',
          '“His BP has fallen to `85/50`; it was `140/80` before surgery. His heart rate is `115`.”',
          '“He lost `400 mL` in theatre; `250 mL` of Hartmann’s hasn’t helped. He is pale and cool.”',
          '“I’m worried he is bleeding. Please come and see him now. Shall I send a haemoglobin and call the surgeon?”',
        ] },
        { t: 'quiz', id: 'pacu-job-q', items: [
          {
            q: 'A nurse calls while you write a discharge note. “Bed 4 has pain `7/10`. Can I give morphine `2 mg`?”',
            options: ['Say yes: `2 mg` is a small dose', 'Finish the note, then go', 'Go now: check airway, breathing, circulation and the vitals, and read the anaesthetic chart before prescribing', 'Ask her to call the primary anaesthetist'],
            answer: 2,
            explain: 'See the patient, read the chart (what has been given and when), then prescribe. Pain is the PACU MO’s job.',
          },
          {
            q: 'You urgently need the toilet. All your patients are stable. What do you do?',
            options: ['Slip out quickly: they are stable', 'Tell the OTC and the APN first, so PACU is covered', 'Ask one patient’s nurse to call you if needed', 'Wait until 5.30 pm'],
            answer: 1,
            explain: 'Stay in PACU throughout. Even stable patients can deteriorate quickly. Tell both OTC and APN before an urgent break.',
          },
          {
            q: 'A 78-year-old woman after a laparotomy stays hypotensive despite two fluid boluses. You think she needs a high dependency bed. What next?',
            options: ['Book the HD bed yourself', 'Tell the primary anaesthetist or OTC: an HD or ICU decision belongs to a senior', 'Send her to the general ward with VitalScout monitoring', 'Keep giving fluid and review in an hour'],
            answer: 1,
            explain: 'Escalate possible HD or ICU admission to a senior. Continue treatment and monitoring while waiting.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Handing over to PACU', href: '#/learn/emergence/handover' },
          { text: 'PACU handover builder', href: '#/tools/handover', note: 'tool' },
          { text: 'How to call for help and speak up', href: '#/learn/start/calling-for-help' },
          { text: 'Pain in PACU', href: '#/learn/pacu/pain' },
          { text: 'Other PACU problems', href: '#/learn/pacu/pacu-problems' },
          { text: 'Documentation and Epic', href: '#/learn/good/documentation' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ 2
    {
      id: 'pain',
      title: 'Pain in PACU',
      level: 'core',
      summary: 'Assess, read the chart, give the basics, then titrate IV opioid in small doses while watching sedation and breathing.',
      blocks: [
        { t: 'key', items: [
          '**Goal** in the post-anaesthesia care unit (PACU) — awake, comfortable enough to breathe deeply, cough and move.',
          '**Assess** pain type and check the chart for analgesic doses, times and block or spinal timing.',
          '**Before each IV opioid dose**, reassess pain, alertness and breathing.',
          '**Stop and call** the primary anaesthetist for drowsiness, slow breathing or a dose limit below.',
        ] },
        { t: 'h', text: 'Assess' },
        { t: 'list', items: [
          '**Score:** `0–10`. If they are confused, watch the face, guarding and restlessness.',
          '**Site:** the wound, the shoulder tip after laparoscopy (gas under the diaphragm), the bladder, a tight cast, a sore throat.',
          '**Fit:** is this the pain you expect from this operation?',
          '**Sedation and breathing:** check them before every dose.',
          '**Block or spinal:** working, patchy, failed, or wearing off?',
        ] },
        { t: 'callout', kind: 'warn', title: 'Unexpected site, disproportionate pain or worsening despite opioid', items: [
          'Examine before redosing. Tell the primary anaesthetist and surgeon.',
          'Consider bleeding, tight cast, compartment syndrome, full bladder, leak, perforation or myocardial infarction (chest pain).',
        ] },
        { t: 'h', text: 'Non-opioid analgesia' },
        { t: 'list', items: [
          '**Paracetamol IV** only if none in `6 h`. Count all routes, combination tablets and ward doses.',
          '`≥ 50 kg` — `1 g`, maximum `4 g` in `24 h` (`3 g` for liver disease, malnutrition or heavy alcohol use).',
          '`< 50 kg` — `15 mg/kg`, daily maximum `60 mg/kg` capped at `3 g`.',
          '**Parecoxib IV** `40 mg` (`20 mg` if over 65 and under `50 kg`). Check exclusions first.',
          '**Comfort** — position, warmth, reassurance. Scan bladder for lower abdominal pain.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Check parecoxib exclusions (ask if unsure)', items: [
          'Exclude prior non-steroidal anti-inflammatory drugs (NSAIDs), including pre-op tablets.',
          'Avoid with renal impairment, dehydration, hypovolaemia, bleeding, ulcer, NSAID-sensitive asthma, heart disease or surgeon objection.',
        ] },
        { t: 'h', text: 'Titrate one IV opioid' },
        { t: 'table', head: ['', 'Morphine', 'Fentanyl'], rowHead: true, rows: [
          ['Dose', '`1–2 mg` every `5–10 min` (`0.5–1 mg` in older patients)', '`10–25 mcg` every `5 min`'],
          ['PACU total — stop and call at about', '`0.1 mg/kg` (`7 mg` for `70 kg`, less if older or frail)', '`1 mcg/kg`'],
          ['Peak effect', '`15–20 min`', '`3–5 min`'],
          ['Lasts', '`3–4 h`', '`30–60 min`'],
          ['Good for', 'Lasting relief before the ward', 'Fast relief of severe pain; kidney impairment'],
        ] },
        { t: 'callout', kind: 'stop', title: 'Stop for drowsiness or fewer than `10` breaths/min', items: [
          'Never dose faster than shown. Observe for at least `20–30 min` after the last dose.',
        ] },
        { t: 'details', title: 'Why wait?', blocks: [
          { t: 'p', text: 'Morphine doses can overlap before peak effect and stop breathing even after PACU discharge. Older age, kidney impairment and sleep apnoea increase risk.' },
        ] },
        { t: 'drugs', title: 'Analgesics in PACU', ids: ['morphine', 'fentanyl', 'paracetamol', 'parecoxib'] },
        { t: 'h', text: 'Ward plan and blocks' },
        { t: 'p', text: 'Regular paracetamol, NSAID if safe and breakthrough oral opioid, or patient-controlled analgesia (PCA) set by the consultant or acute pain service (APS).' },
        { t: 'list', items: [
          'A working block with pain elsewhere (another wound): treat that pain.',
          'A patchy or failed block: tell the primary anaesthetist; titrate analgesia meanwhile.',
          '**Intrathecal morphine** — ask the primary anaesthetist before more opioid by any route. Breathing may slow hours later.',
          '**PCA** maintains relief. Titrate IV doses first. Only the patient presses.',
          '**During PCA**, no extra opioids or sedatives without APS or primary anaesthetist agreement.',
          '[Regular opioid users](#/learn/pain-aps/opioid-tolerant) need their usual dose plus extra.',
        ] },
        { t: 'scenario', id: 'pacu-pain-ponv' },
        { t: 'quiz', id: 'pacu-pain-q', items: [
          {
            q: 'A 40-year-old woman, `80 kg`, has pain `8/10` after a laparoscopic appendicectomy. The chart: fentanyl `100 mcg` at induction, morphine `4 mg` `1 h` ago, paracetamol `1 g` `1 h` ago. No NSAID. Normal kidneys. Best plan?',
            options: ['Morphine `10 mg` IV now', 'Parecoxib `40 mg` IV if nothing rules it out, and morphine `2 mg` IV every `5–10 min`, checking sedation and breathing between doses', 'Paracetamol `1 g` IV again', 'Tramadol `100 mg` IV'],
            answer: 1,
            explain: 'Add the missing NSAID and titrate opioid. Paracetamol needs a `6 h` interval. Tramadol adds nausea and is too weak here.',
          },
          {
            q: 'After three doses of morphine `2 mg`, she still rates her pain `6/10` but keeps dozing off, breathing `9` a minute. What do you do?',
            options: ['Another `2 mg`: she is still in pain', 'Stop the opioid, wake her, give oxygen, have naloxone ready and tell the primary anaesthetist', 'Switch to fentanyl `50 mcg`', 'Let her sleep'],
            answer: 1,
            explain: 'Stop for drowsiness and slow breathing regardless of pain score. She needs review and alternative analgesia.',
          },
          {
            q: 'A man in a forearm cast after a fracture fixation has severe, rising pain despite `8 mg` of morphine. His fingers are swollen. What do you do?',
            options: ['Keep titrating morphine: fractures hurt', 'Look at the arm and tell the surgeon and the primary anaesthetist now: pain out of proportion under a cast can be compartment syndrome', 'Give a sedative to settle him', 'Wait for the APS round'],
            answer: 1,
            explain: 'Escalating pain despite opioid suggests a complication. Stop escalating opioids. Keep the arm at heart level as elevation reduces perfusion. Tell the surgeon immediately. Cast and dressings may need splitting to skin.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Analgesic options', href: '#/learn/pain-aps/analgesics' },
          { text: 'PCA', href: '#/learn/pain-aps/pca' },
          { text: 'After a nerve block or spinal', href: '#/learn/pain-aps/after-blocks' },
          { text: 'Opioid overdose', href: '#/crisis/opioid-overdose', note: 'crisis card' },
          { text: 'Kidney and liver disease', href: '#/learn/patients/kidney-liver' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ 3
    {
      id: 'ponv',
      title: 'Nausea and vomiting',
      level: 'core',
      summary: 'Who is at risk, how it is prevented in theatre, and how to rescue it in PACU with a drug from a different class.',
      blocks: [
        { t: 'key', items: [
          '**Score** postoperative nausea and vomiting (PONV) risk with Apfel.',
          '**Prevent** in theatre with at least two classes for most at-risk adults.',
          '**Rescue** with a different class. Check causes and [Parkinson’s disease](#/learn/patients/neuro) precautions first.',
          '**Protect the airway** immediately if vomiting while drowsy.',
        ] },
        { t: 'details', title: 'Why prevent PONV?', blocks: [
          { t: 'p', text: 'PONV affects about one in three patients, up to four in five at highest risk. It strains wounds, dehydrates patients, delays discharge and can dominate their memory of surgery.' },
        ] },
        { t: 'h', text: 'Who is at risk' },
        { t: 'tool', id: 'apfel' },
        { t: 'list', items: [
          '**Apfel** — one point each for female sex, non-smoking, previous PONV or motion sickness, and postoperative opioids.',
          '**Scores** `0–4` give approximate risks of `10%, 20%, 40%, 60%, 80%` respectively.',
          '**Additional risks** — laparoscopy, gynaecological surgery, prolonged anaesthesia, volatile agents and nitrous oxide.',
        ] },
        { t: 'h', text: 'Prevention (in theatre)' },
        { t: 'table', head: ['Drug', 'Class', 'Dose', 'When'], rowHead: true, rows: [
          ['Dexamethasone', 'Steroid', '`4 mg` or `8 mg` IV', 'After induction (it takes about `2 h` to work)'],
          ['Ondansetron', '5-HT3 antagonist', '`4 mg` IV (handbook `4 mg` or `8 mg`)', 'Near the end of surgery'],
        ] },
        { t: 'callout', kind: 'local', title: 'At NTFGH', items: [
          'Top trolley drawer. Use dexamethasone (`4 mg/mL`) and metoclopramide (`5 mg/mL`) neat. Clarify “dual antiemetics” at handover.',
          'Higher risk? Your consultant may add a third agent or use propofol total intravenous anaesthesia (TIVA), avoiding volatiles.',
          'Other options include avoiding nitrous oxide and reducing opioids with blocks or local anaesthetic.',
        ] },
        { t: 'h', text: 'In PACU: the patient feels sick' },
        { t: 'steps', items: [
          { title: 'Safety first.', text: 'Drowsy and vomiting: on their side, suction, oxygen. A threatened airway: call for help now.' },
          'Check blood pressure (BP) and oxygen saturation (SpO2). Sudden nausea can signal hypotension, especially after spinal.',
          'Consider pain, opioids, anxiety, swallowed blood after nose/mouth/throat surgery or gastric air from mask ventilation.',
          { title: 'Read the chart:', text: 'which antiemetics, and when.' },
          { title: 'Rescue with a different class', text: '(table below), slowly.' },
          '**Still vomiting?** Tell the primary anaesthetist.',
        ] },
        { t: 'table', head: ['Rescue drug', 'Dose', 'Watch for'], rowHead: true, rows: [
          ['Metoclopramide', '`10 mg` IV over at least `3 min`', 'Dystonia and restlessness (young women); avoid in bowel obstruction'],
          ['Haloperidol', '`0.5–1 mg` IV', 'Long QT; ask your senior first'],
          ['Ondansetron', '`4 mg` IV', 'Only if none was given in the past `6 h`'],
        ], caption: 'A repeat of the same class within `6 h` adds little. Dexamethasone is for prevention: too slow for rescue.' },
        { t: 'callout', kind: 'stop', title: 'Parkinson’s disease or Lewy body dementia', items: [
          'Never use metoclopramide, haloperidol or prochlorperazine. Dopamine blockade risks severe stiffness and confusion.',
          'Give Parkinson’s medicines on time. Use ondansetron unless taking apomorphine. See [neurological disease](#/learn/patients/neuro).',
          '**Apomorphine** — avoid ondansetron too (severe hypotension). Ask your senior.',
        ] },
        { t: 'drugs', title: 'Antiemetics', ids: ['dexamethasone', 'ondansetron', 'metoclopramide', 'haloperidol'] },
        { t: 'callout', kind: 'tip', title: 'Treat the cause', items: [
          'Fluid bolus if dry or hypotensive, analgesia for pain, oxygen for low SpO2.',
          'Plan ward antiemetics from different classes.',
        ] },
        { t: 'quiz', id: 'pacu-ponv-q', items: [
          {
            q: 'A 35-year-old non-smoking woman who gets car sick is having a laparoscopic cholecystectomy and will need opioids afterwards. What is her simplified Apfel score?',
            options: ['1', '2', '3', '4'],
            answer: 3,
            explain: 'Female, non-smoker, motion sickness, opioids after surgery: 4 points, a risk of about `80%`. Your consultant will plan several antiemetics and may choose TIVA.',
          },
          {
            q: 'After spinal anaesthesia for transurethral prostate resection, a man suddenly feels sick and looks pale in PACU. First check?',
            options: ['Nothing: give ondansetron', 'His BP', 'His temperature', 'When he last ate'],
            answer: 1,
            explain: 'Sudden nausea can signal hypotension. Lie flat, give fluid and a vasopressor as directed by the primary anaesthetist. Nausea usually settles.',
          },
          {
            q: 'Vomiting persists despite dexamethasone `8 mg` and ondansetron `4 mg` in theatre `40 min` ago. BP, SpO2 and pain normal. Best rescue?',
            options: ['Ondansetron `4 mg` IV', 'Dexamethasone `8 mg` IV', 'Metoclopramide `10 mg` IV slowly', 'Nothing more can be given'],
            answer: 2,
            explain: 'Choose a class she hasn’t had. Repeating ondansetron within `6 h` adds little, and dexamethasone is too slow for rescue.',
          },
          {
            q: 'Which antiemetic is safe for a patient with Parkinson’s disease (not taking apomorphine)?',
            options: ['Metoclopramide', 'Haloperidol', 'Ondansetron', 'Prochlorperazine'],
            answer: 2,
            explain: 'Metoclopramide, haloperidol and prochlorperazine block dopamine and worsen Parkinson’s disease. Ondansetron doesn’t (but not with apomorphine: ask your senior).',
          },
        ] },
        { t: 'links', items: [
          { text: 'Apfel score', href: '#/tools/apfel', note: 'calculator' },
          { text: 'Neurological disease', href: '#/learn/patients/neuro' },
          { text: 'Laparoscopic surgery', href: '#/learn/cases/laparoscopic' },
          { text: 'PACU: pain and nausea', href: '#/practice/scenario/pacu-pain-ponv', note: 'scenario' },
          { text: 'Aspiration', href: '#/crisis/aspiration', note: 'crisis card' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ 4
    {
      id: 'pacu-problems',
      title: 'Other PACU problems',
      level: 'core',
      summary: 'Low saturation, drowsiness or confusion, blood pressure and heart rate problems, and shivering: the causes to check and the first steps.',
      blocks: [
        { t: 'key', items: [
          '**Attend immediately** — airway, breathing, circulation, oxygen. Call early, compare observations with baseline and review the chart.',
          '**Low blood pressure (BP) and tachycardia** mean bleeding until excluded.',
          '**Agitation** can signal hypoxia. Never sedate first.',
          '**Swollen neck and breathing difficulty** after neck surgery — call surgeon and consultant now. Bring difficult airway trolley.',
        ] },
        { t: 'h', text: 'Low oxygen saturation' },
        { t: 'list', items: [
          '**Obstruction** — snoring, see-saw chest. Jaw thrust, chin lift, sit up. Oral airway if tolerated.',
          '**Nasal airway** unless nasal/skull-base surgery. For sleep apnoea use their continuous positive airway pressure (CPAP) machine.',
          '**Opioid** — slow breathing, pinpoint pupils. Rouse, open airway, oxygen. Immediately bag-mask ventilate for apnoea or very slow breathing.',
          '**[Opioid overdose](#/crisis/opioid-overdose)** — naloxone `40 mcg` IV every `2 min` until breathing and rousable. Tell primary anaesthetist.',
          '**Residual muscle relaxant** — awake, frightened, shallow jerky breaths, weak grip/head lift. Sit up, oxygen, reassure, bag-mask ventilate if needed.',
          '**Check quantitative train-of-four (TOF) ratio** (at least `0.9`). Tell primary anaesthetist, who decides further reversal or sugammadex.',
          '**Atelectasis** (lung collapse) — sit up, breathe deeply, cough.',
          '**Call for help** for laryngospasm, stridor (noisy inspiration), bronchospasm (wheeze), aspiration, pulmonary oedema, embolism or pneumothorax (central line/near-lung block).',
        ] },
        { t: 'callout', kind: 'warn', title: 'Oxygen can mask slow breathing', items: [
          'Oxygen saturation (SpO2) may stay normal as carbon dioxide (CO2) rises. Count breaths and assess rousability.',
        ] },
        { t: 'crisis', id: 'opioid-overdose' },
        { t: 'scenario', id: 'pacu-drowsy' },
        { t: 'h', text: 'Drowsy, confused or restless' },
        { t: 'callout', kind: 'stop', title: 'Before diagnosing delirium or emergence agitation', items: [
          '**Possible stroke** — new weakness, facial droop or slurred speech. Tell a senior immediately.',
          '**Before sedation** exclude hypoxia, high CO2, hypoglycaemia, pain and bladder distension (scan). Speak to primary anaesthetist.',
          '**Glucose** — check every diabetic patient and anyone slow to wake.',
          '**Also check** low BP, cold, opioids, benzodiazepines, atropine, hyoscine and residual muscle relaxant.',
          '**After transurethral resection or hysteroscopy** irrigation absorption can lower sodium. Check blood gas sodium and tell a senior.',
        ] },
        { t: 'crisis', id: 'hypoglycaemia' },
        { t: 'h', text: 'Blood pressure and heart rate' },

        { t: 'table', head: ['Problem', 'Think of', 'First steps'], rowHead: true, rows: [
          ['Low BP', 'Bleeding, too little fluid, a spinal or epidural, drugs, sepsis, anaphylaxis, the heart', 'Lie flat, legs up, oxygen, fluid bolus `250 mL` if likely hypovolaemic (not in heart failure or fluid overload); check drains, wound and chart; tell the primary anaesthetist'],
          ['High BP', 'Pain, a full bladder, high CO2 or low oxygen, cold, missed usual BP medicines', 'Treat the cause and recheck. Still above about `180/110`, or symptoms: primary anaesthetist (labetalol or hydralazine as they ask)'],
          ['Fast heart', 'Pain, bleeding, fever or sepsis, low oxygen, atrial fibrillation, atropine', 'Treat the cause; 12-lead ECG if irregular or new; tell the primary anaesthetist'],
          ['Slow heart', 'Low oxygen (a late, dangerous sign), opioids, neostigmine, beta-blockers, a high spinal, vomiting', 'Check the airway, oxygen and BP first. Low BP or unwell: call for help; atropine or glycopyrrolate as the anaesthetist advises'],
        ] },
        { t: 'h', text: 'Cold and shivering' },
        { t: 'callout', kind: 'stop', title: 'Rigors with fever or during or after transfusion', items: [
          '**Stop any transfusion immediately**. Maintain IV access with saline.',
          'Check airway, breathing, circulation and patient/unit identity. Call primary anaesthetist and blood bank.',
        ] },
        { t: 'list', items: [
          '**Hypothermia** below `36 °C` increases bleeding, wound infection, discomfort and delayed waking. Use forced-air warming, warm blankets and warmed fluids.',
          '**Shivering** increases oxygen consumption. Give oxygen.',
          '**Persistent despite warming** — pethidine `12.5–25 mg` IV once (lower dose if older). Repeat once if needed.',
          '**Never** combine with monoamine oxidase inhibitors or linezolid. Avoid in kidney failure.',
        ] },
        { t: 'drug', id: 'pethidine' },
        { t: 'h', text: 'A swelling neck' },
        { t: 'crisis', id: 'neck-haematoma' },
        { t: 'quiz', id: 'pacu-problems-q', items: [
          {
            q: 'A 68-year-old after a cholecystectomy is restless and pulling off his mask. SpO2 `89%`. The nurse asks for midazolam. What first?',
            options: ['Midazolam `1 mg` IV', 'Airway and oxygen, then check breathing, glucose and bladder', 'Haloperidol `1 mg` IV', 'Restrain his arms'],
            answer: 1,
            explain: 'Hypoxia alone can cause agitation. Correct it and investigate. Sedation risks apnoea.',
          },
          {
            q: 'Ten minutes after neostigmine reversal, a woman is awake but frightened, breathing shallowly and jerkily, and can’t lift her head. Most likely cause?',
            options: ['Too much opioid', 'Leftover muscle relaxant', 'Anxiety', 'Asthma'],
            answer: 1,
            explain: 'Suspect residual block in an awake, weak patient breathing shallowly. Sit up, oxygen, reassure, check TOF ratio and alert primary anaesthetist.',
          },
          {
            q: 'Thirty minutes after a laparoscopic hysterectomy: BP `82/45` (pre-op `140/80`), heart rate `118`, pale. What do you do?',
            options: ['Ephedrine and recheck in an hour', 'Treat as bleeding: lie flat, oxygen, fluid bolus, check drains and abdomen, tell the primary anaesthetist and the surgeon', 'Reassure her: it is anxiety', 'Nothing: normal after anaesthesia'],
            answer: 1,
            explain: 'Low BP with a fast heart after surgery is bleeding until proven otherwise. Resuscitate and escalate.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Problems on waking', href: '#/learn/emergence/emergence-problems' },
          { text: 'Reversal', href: '#/learn/emergence/reversal' },
          { text: 'Hypoxia', href: '#/crisis/hypoxia', note: 'crisis card' },
          { text: 'Hypotension', href: '#/crisis/hypotension', note: 'crisis card' },
          { text: 'Bradycardia', href: '#/crisis/bradycardia', note: 'crisis card' },
          { text: 'Tachycardia', href: '#/crisis/tachycardia', note: 'crisis card' },
          { text: 'Older and frail patients', href: '#/learn/patients/older' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ 5
    {
      id: 'discharge',
      title: 'Discharge from PACU',
      level: 'core',
      summary: 'The 30-minute minimum, fast track, nurse-led discharge and its exclusions, your own discharges, and where patients go next.',
      blocks: [
        { t: 'key', items: [
          '**Recovery** means less supervision after discharge. Check stability for the destination.',
          '**Minimum `30 min` stay** applies after general anaesthesia (GA) or regional anaesthesia. Never rush discharge.',
          '**Check eligibility** for fast track or nurse-led discharge, including monitored anaesthesia care (MAC).',
          '**If unsure**, ask the primary anaesthetist or operating theatre coordinator (OTC).',
        ] },
        { t: 'table', head: ['Route', 'Who', 'Who decides'], rowHead: true, rows: [
          ['Fast track', 'Stable MAC eye cases, topical drops only, no sedation or systemic drugs', 'Primary anaesthetist'],
          ['Nurse-led', 'ASA physical status I–II after GA, regional or MAC, plus exception below', 'PACU nurse using full criteria list'],
          ['Other routine discharge', 'Everyone else stable', 'You'],
          ['High dependency (HD) or ICU', 'Closer care', 'Senior decides, primary anaesthetic MO transports'],
        ] },
        { t: 'callout', kind: 'local', title: 'Not for nurse-led discharge (handbook)', items: [
          'ASA III or IV (except ASA III cataract patients under MAC)',
          'Obstructive sleep apnoea (OSA)',
          'A high BMI',
          'Ear, nose and throat (ENT), major abdominal, chest or vascular surgery',
          'A difficult airway',
          'Any complication in theatre, or one expected afterwards',
          'The full list is in PACU.',
        ] },
        { t: 'h', text: 'Is the patient ready?' },
        { t: 'check', id: 'pacu-discharge-check', title: 'Before a patient leaves PACU', items: [
          'Stay ≥ `30 min` unless fast-tracked. Allow full IV opioid effect (morphine peaks at `15–20 min`).',
          'Awake or easily roused, airway clear, breathing comfortably',
          'SpO2 at their usual level, on air or the oxygen they will have on the ward',
          'BP and heart rate stable and near their pre-op values',
          'Pain and nausea controlled',
          'Temperature `36 °C` or more',
          'Wound and drains not bleeding',
          'Spinal or block regressing as expected; post-spinal or post-block instructions written',
          'Aldrete score `9` or more',
          'Ward orders written: analgesia, antiemetics, fluids, oxygen',
          'PACU discharge note done',
        ] },
        { t: 'tool', id: 'aldrete' },
        { t: 'details', title: 'Why the modified Aldrete score alone cannot clear discharge', blocks: [
          { t: 'p', text: 'Activity, breathing, circulation, consciousness and saturation each score `0–2`. No zero can pass. Even `10` cannot override bleeding or uncontrolled pain.' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Recheck before departure and after changes', items: [
          'Reassess after fainting on sitting, fresh bleeding or new pain.',
          '**Naloxone** wears off before morphine (`30–60 min`). Sedation may return.',
          'Observe ≥ `2 h` after last naloxone, longer after intrathecal or slow-release opioids. Primary anaesthetist decides timing and destination.',
        ] },
        { t: 'h', text: 'Where next' },
        { t: 'dl', items: [
          { term: 'General ward (GW)', def: 'Stable, needing routine observations.' },
        { term: 'GW with VitalScout', def: 'Continuous vital signs without HD, e.g. OSA with opioids.' },
        { term: 'HD', def: 'Closer nursing and monitoring after major surgery or single-system failure.' },
        { term: 'ICU', def: 'Organ support such as ventilation or high-dose vasopressors.' },
        ] },
        { t: 'p', text: 'Stay in PACU. HD transfers still require your discharge note. See [Moving a sick patient](#/learn/emergencies/transfers).' },
        { t: 'scenario', id: 'pacu-discharge' },
        { t: 'quiz', id: 'pacu-discharge-q', items: [
          {
            q: 'Which patient can be put up for nurse-led discharge?',
            options: ['ASA 2, knee arthroscopy under GA with a supraglottic airway, uneventful', 'ASA 2 with OSA on CPAP, after a hernia repair', 'ASA 1, after a tonsillectomy', 'ASA 3 with COPD, after a hernia repair under spinal'],
            answer: 0,
            explain: 'You discharge patients with OSA, ENT surgery or ASA III (except cataract surgery under MAC).',
          },
          {
            q: 'A woman aged 74, ASA III (diabetes, heart disease), remains stable `10 min` after cataract surgery under MAC with drops alone. What applies?',
            options: ['She must stay `30 min` and you discharge her', 'She may be fast-tracked if the primary anaesthetist agrees, and ASA III cataract patients can have nurse-led discharge', 'ASA 3 patients can never have nurse-led discharge', 'She must go to HD'],
            answer: 1,
            explain: 'Only stable MAC eye patients with topical drops alone qualify for fast track with primary anaesthetist approval. Only MAC cataracts qualify for ASA III nurse-led discharge.',
          },
          {
            q: 'A patient moves all four limbs, breathes deeply and coughs, has a BP within `20%` of baseline, opens his eyes only when spoken to, and has an SpO2 of `91%` on oxygen. Aldrete score?',
            options: ['`10`: ready', '`9`: ready', '`8`: not ready', '`6`: not ready'],
            answer: 2,
            explain: '2 + 2 + 2 + 1 + 1 = 8. Drowsy and needing oxygen to stay just above `90%`: find out why (opioid, residual block, atelectasis) before he goes.',
          },
          {
            q: 'A patient in PACU needs to go to HD. Who takes them?',
            options: ['You, the PACU MO', 'The primary anaesthetic MO, with your PACU discharge note', 'The PACU nurse alone', 'The HD team collects them'],
            answer: 1,
            explain: 'The primary anaesthetic MO transports HD patients with your discharge note. You stay in PACU.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Aldrete score', href: '#/tools/aldrete', note: 'calculator' },
          { text: 'Day surgery and going home', href: '#/learn/pacu/day-surgery' },
          { text: 'Eye cases', href: '#/learn/sedation/eye-cases' },
          { text: 'Sleep apnoea', href: '#/learn/patients/osa' },
          { text: 'Documentation and Epic', href: '#/learn/good/documentation' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ 6
    {
      id: 'day-surgery',
      title: 'Day surgery and going home',
      level: 'beyond',
      summary: 'Who is suitable for day surgery, what they need before going home, and the advice to give.',
      blocks: [
        { t: 'key', items: [
          '**Same-day discharge** depends on illness control, surgery and home support. Age, ASA grade or BMI alone cannot decide.',
          '**Check both stages** — recovery airway, breathing and observations, then home readiness below.',
          '**After general anaesthesia (GA) or sedation**, arrange a responsible adult escort and overnight support.',
          '**Write down** expected recovery, analgesia and when to seek help. Admit overnight if unready.',
        ] },
        { t: 'p', text: 'Routine drinking and voiding requirements delay discharge. Check those at risk.' },
        { t: 'h', text: 'Who is suitable' },
        { t: 'list', items: [
          '**Medical** — stable, well-controlled disease, including obesity or obstructive sleep apnoea (OSA).',
          '**Known [OSA](#/learn/patients/osa)** — home continuous positive airway pressure (CPAP) use and low postoperative opioid needs. Consultant decides.',
          '**Operation:** low bleeding risk, pain manageable with tablets, eating and drinking soon after.',
          '**Social:** a responsible adult to take them home and stay for `24 h`, a phone, and the instructions understood.',
        ] },
        { t: 'h', text: 'Ready for home' },
        { t: 'table', head: ['Check', 'What you want'], rowHead: true, rows: [
          ['Vital signs', 'Stable and near their pre-op values'],
          ['Awake', 'Alert and oriented, as before surgery'],
          ['Walking', 'Steady, as expected for the operation'],
          ['Pain', 'Controlled with oral analgesia'],
          ['Nausea', 'Minimal; can take tablets'],
          ['Wound', 'Dry'],
          ['Urine', 'Passed urine if at risk of retention (spinal, hernia, anal or urological surgery)'],
          ['Escort', 'A responsible adult is there'],
        ] },
        { t: 'h', text: 'After a spinal or a block' },
        { t: 'list', items: [
          '**Spinal** — sensation and strength restored, steady walking, urine passed. Bladder recovers last. Scan if full and uncomfortable before discharge.',
          '**Numb limb** — discharge only with protection (sling, crutches) and [post-block instructions](#/learn/pain-aps/after-blocks). No driving until normal function.',
          '**Rebound pain** often strikes overnight. Start oral analgesia before block resolution.',
        ] },
        { t: 'script', title: 'Advice for going home after a GA', lines: [
          '“For the next `24 h`, don’t drive, ride a bike, use machinery, cook with hot oil, drink alcohol or sign anything important.”',
          '“A responsible adult needs to stay with you for the next `24 h`, including tonight.”',
          '“Take your painkillers regularly, as written, even if you feel fine now.”',
          '“Get help if bleeding soaks the dressing, the pain isn’t controlled, you keep vomiting, you can’t pass urine or you have a fever. For chest pain or trouble breathing, call an ambulance.”',
        ] },
        { t: 'callout', kind: 'stop', title: 'No escort after GA or sedation', items: [
          'Even by taxi, never discharge alone. Admit and inform nurses, surgeon and primary anaesthetist.',
          'For `24 h` avoid driving, machinery, alcohol and important decisions.',
        ] },
        { t: 'details', title: 'Why patients stay overnight', blocks: [
          { t: 'p', text: 'Prevent pain, nausea/vomiting and drowsiness in theatre with multimodal analgesia, risk-based antiemetics and short-acting drugs. Bleeding, retention and late finishes also delay discharge.' },
        ] },
        { t: 'quiz', id: 'pacu-day-q', items: [
          {
            q: 'After laparoscopic gynaecology under GA she meets clinical discharge criteria. Her friend left. She lives alone and proposes a taxi. What now?',
            options: ['Let her go: she is well', 'She can’t go home alone: find a responsible adult or admit her, and tell the team', 'Give her a leaflet and let her go', 'Keep her an extra hour, then let her go'],
            answer: 1,
            explain: 'After a GA, a responsible adult takes the patient home and stays for `24 h`. Without one, she stays.',
          },
          {
            q: 'After spinal anaesthesia for hernia repair, a man walks normally but hasn’t voided and has lower abdominal discomfort. Can he leave?',
            options: ['Send him home: he will pass urine there', 'Bladder scan; he stays until he passes urine or the retention is treated', 'Give a fluid bolus and send him', 'Tramadol for the discomfort'],
            answer: 1,
            explain: 'Bladder function returns last after spinal anaesthesia. Hernia repair increases retention risk. Overdistension causes pain and possible damage.',
          },
          {
            q: 'Which advice is right after a GA as a day case?',
            options: ['You can drive after `6 h` if you feel fine', 'No driving, alcohol or important decisions for `24 h`', 'A glass of wine will help you sleep', 'No one needs to stay with you'],
            answer: 1,
            explain: 'Judgement and reaction times are impaired for about `24 h` after a GA or sedation, even when the patient feels normal.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Discharge from PACU', href: '#/learn/pacu/discharge' },
          { text: 'Eye and limb day cases', href: '#/learn/cases/eye-ortho-day' },
          { text: 'After a nerve block or spinal', href: '#/learn/pain-aps/after-blocks' },
          { text: 'STOP-BANG', href: '#/tools/stopbang', note: 'calculator' },
          { text: 'Apfel score', href: '#/tools/apfel', note: 'calculator' },
        ] },
      ],
    },
  ],
};
