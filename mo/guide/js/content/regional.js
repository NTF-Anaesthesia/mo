// Regional basics. Format: ../../../CONTENT.md.
// Department rules and doses from the MO handbook (4th edition, 2026): regional anaesthesia (page 29), counselling
// (page 18), local anaesthetic notes and maximum doses (pages 33–35), lipid emulsion (page 36), smartphrases (page 38).
// Anticoagulant intervals for neuraxial blocks are not restated here: they live on the site's spinal page
// (../../spinal/#tq-anticoag), which follows the current guidelines.
export default {
  id: 'regional',
  title: 'Regional basics',
  group: 'techniques',
  summary: 'Spinals and nerve blocks for the new MO: your part before, during and after, local anaesthetic doses and toxicity, and who should not have a block.',
  topics: [
    // ------------------------------------------------------------------ 1
    {
      id: 'ra-role',
      title: 'Your role in regional anaesthesia',
      level: 'core',
      summary: 'What spinals and nerve blocks are, what you do before, during and after one, and why you never do one alone at first.',
      blocks: [
        { t: 'key', items: [
          '**Never block alone as a beginner**, however often you’ve watched. Your consultant selects patients and performs or directly supervises.',
          '**Prepare** the agreed technique, monitoring, drugs and rescue equipment before the patient arrives.',
          '**Stop before you block** — confirm patient, mark and side immediately before needle contact.',
          '**Afterwards** monitor, document, issue instructions and refer to acute pain service (APS).',
        ] },
        { t: 'details', title: 'Why offer regional anaesthesia?', blocks: [
          { t: 'p', text: 'Local anaesthetic near nerves can replace general anaesthesia (GA), e.g. spinal for knee replacement, or add hours of analgesia, e.g. rectus sheath block after laparotomy.' },
        ] },
        { t: 'dl', items: [
        { term: 'Neuraxial', def: 'Spinal injection into cerebrospinal fluid, epidural (usually catheter for hours or days) or combined spinal–epidural.' },
        { term: 'Ultrasound-guided nerve or plexus', def: 'Around nerves or bundles. Arm — brachial plexus. Leg — femoral, adductor canal or popliteal sciatic.' },
        { term: 'Fascial plane', def: 'Large volumes between muscle layers around small nerves. Transversus abdominis plane (TAP), rectus sheath, erector spinae, fascia iliaca.' },
        { term: 'Infiltration', def: 'Skin or wound injection, often by surgeon. Include in maximum dose.' },
        ] },
        { t: 'callout', kind: 'local', title: 'Before arrival', items: [
          'At premed update ask which block, block/spinal trolley and ultrasound your consultant wants.',
          'Read the linked block guides, NYSORA or RA-UK the night before.',
          'Your consultant decides when you’re ready for supervised placement.',
        ] },
        { t: 'details', title: 'Why repeat the side check?', blocks: [
          { t: 'p', text: 'Delays, turning, draping or changing rooms after sign-in or time out risk wrong-side blocks. Anyone can call the final check. Speak up.' },
        ] },
        { t: 'check', id: 'regional-before-block', title: 'Before any block', items: [
          'Consultant present and has chosen the block',
          'Anaesthetic and block consent, risks explained',
          '[Contraindications](#/learn/regional/block-contraindications) checked including allergy, site infection, last blood thinner dose and clotting',
          'Existing weakness or numbness documented',
          'Site marked; side matches consent and list',
          'Running intravenous (IV) line, electrocardiogram (ECG), non-invasive blood pressure (NIBP), oxygen saturation (SpO2), oxygen if sedated',
          'Labelled local anaesthetic syringes and [maximum dose calculated](#/tools/la-max)',
          'Resuscitation drugs, airway kit and [lipid emulsion](#/drugs/intralipid) within reach',
          'Stop before you block, just before the needle',
        ] },
        { t: 'script', title: 'Stop before you block', lines: [
          '"Before we start: this is a right popliteal sciatic block."',
          '"I can see the arrow on the right leg, and the consent says right."',
          'If anything does not match: "Stop, please. The mark is on the left but the list says right. Can we check before we go on?"',
        ] },
        { t: 'h', text: 'During and after' },
        { t: 'list', items: [
          '**Watch patient and monitor** alongside ultrasound. Keep talking.',
          '**Toxicity** — numb lips, metallic taste, ringing ears. Sharp or shooting pain suggests needle in nerve.',
          '**[Sedation](#/learn/sedation/mac)** only as consultant plans, light enough to talk.',
          '**Monitor** ≥ `30 min` after large doses. Blood levels peak at `10–30 min` for most blocks, later after large-volume fascial plane blocks.',
        ] },
        { t: 'h', text: 'Paperwork' },
        { t: 'list', items: [
          '**Epic procedure note** — time, block, side, drug, strength, volume, additives, ultrasound or stimulator, needle and attempts.',
          'Record pain, tingling or blood on aspiration.',
          '**Instructions** — `POSTPNBINSTR1` for nerve block, `POSTSPINAL` for spinal.',
          '**Refer** so NTFGH APS MO and pain nurses review every single-shot block and spinal on the ward.',
        ] },
        { t: 'script', title: 'Words for the consent', lines: [
          '“An injection near the nerves numbs your arm for hours after surgery. It’ll feel heavy until it wears off, usually by tomorrow.”',
          '“Small risks include bleeding, infection, injury nearby and a toxic reaction to the anaesthetic. Nerve damage is rare and usually temporary.”',
          '“If the block fails, you may need a general anaesthetic. Keep your numb arm in a sling, away from heat. Start tablets before feeling returns.”',
          ] },

        { t: 'quiz', id: 'regional-ra-role-q', items: [
          {
            q: 'Your consultant leaves after you prepare a femoral block. The patient is ready and you’ve watched ten times. What now?',
            options: ['Do the block: you know the steps', 'Keep the patient comfortable and monitored, and call your consultant', 'Ask the scrub nurse to watch you do it', 'Ask the surgeon to infiltrate the wound instead'],
            answer: 1,
            explain: 'Even repeated observation doesn’t qualify beginners to block alone. Prepare patient and equipment, then wait for your consultant to attend and authorise needle placement. Only they can change analgesia.',
          },
          {
            q: 'For a left-sided block, the patient has been turned and draped since the time out. Your consultant picks up the needle. What should happen now?',
            options: ['Nothing: the time out already confirmed the side', 'Look at the site mark and confirm the side together before the needle goes in', 'Check the side when the drapes come off at the end', 'Trust the ultrasound image to show the side'],
            answer: 1,
            explain: 'Call “stop before you block”. Movement or delay after time out risks wrong-side blocks. Take five seconds to check mark and side together immediately before skin contact.',
          },
          {
            q: 'A patient has had a popliteal sciatic block for ankle surgery. What must be done afterwards?',
            options: ['A procedure note: block, side, drug, strength, volume and how it went', 'Post-block instructions with the smartphrase POSTPNBINSTR1', 'A referral to the APS', 'Tell the patient they can walk on the leg as soon as it starts to tingle'],
            answer: [0, 1, 2],
            explain: 'Document the procedure, give instructions and refer to APS. A numb leg cannot protect itself or safely bear weight. Wait for resolution and team approval before walking.',
          },
        ] },
        { t: 'links', title: 'Related topics', items: [
          { text: 'Helping with a spinal', href: '#/learn/regional/spinal-help' },
          { text: 'Local anaesthetic safety', href: '#/learn/regional/la-safety' },
          { text: 'Contraindications and blood thinners', href: '#/learn/regional/block-contraindications' },
          { text: 'After a nerve block or spinal', href: '#/learn/pain-aps/after-blocks' },
          { text: 'The acute pain service', href: '#/learn/pain-aps/aps', note: 'what happens after your referral' },
          { text: 'Counselling and consent', href: '#/learn/preop/counselling' },
          { text: 'Notes and smartphrases', href: '#/learn/good/documentation', note: 'procedure notes' },
          { text: 'Local anaesthetic toxicity', href: '#/crisis/last', note: 'crisis card' },
          { text: 'A block and a toxic reaction', href: '#/practice/scenario/last-block', note: 'scenario' },
        ] },
        { t: 'links', title: 'Block guides on this site and beyond', items: [
          { text: 'Regional anaesthesia', href: '../../regional.html', note: 'the site\'s block guides' },
          { text: 'Spinal anaesthesia', href: '../../spinal/' },
          { text: 'Brachial plexus blocks', href: '../../brachial-plexus/' },
          { text: 'Truncal blocks', href: '../../truncal/' },
          { text: 'Lower-limb blocks', href: '../../lower-limb/' },
          { text: 'Head and neck blocks', href: '../../head-neck/' },
          { text: 'NYSORA', href: 'https://www.nysora.com', note: 'block guides' },
          { text: 'RA-UK', href: 'https://ra-uk.org/', note: 'regional anaesthesia guides' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ 2
    {
      id: 'spinal-help',
      title: 'Helping with a spinal',
      level: 'core',
      summary: 'Getting ready, positioning and the drugs, then what you watch afterwards: the blood pressure, the height of the block and a warm patient.',
      blocks: [
        { t: 'key', items: [
          '**Spinal** — local anaesthetic in cerebrospinal fluid (CSF) below the cord numbs the lower body within minutes.',
          '**Consultant** places or closely supervises when you’re ready. Maintain full asepsis.',
          '**Nausea or yawning** — assume hypotension and treat promptly.',
          '**High spinal** — call immediately for hand symptoms, breathlessness or weak voice.',
        ] },
        { t: 'p', text: 'Typical cases include hip fracture, joint replacement and transurethral prostate resection (TURP).' },
        { t: 'h', text: 'Getting ready' },
        { t: 'steps', items: [
          '**Spinal trolley** — ask at premed update. Prepare before arrival only on consultant request.',
          '**Check** consent, [contraindications and blood thinner timing](#/learn/regional/block-contraindications), baseline blood pressure and pulse.',
          '**Connect fluid** to patent intravenous (IV) line, usually `18 G` or larger.',
          '**Monitor** electrocardiogram (ECG), non-invasive blood pressure (NIBP) and oxygen saturation (SpO2).',
          '**Agree** pressure target (often within `20%` of baseline), permitted drugs and preparation with consultant. Usually draw up phenylephrine.',
          '**Locate** ephedrine and atropine on emergency drug tray.',
          '**Prepare** spinal pack, hat, mask, sterile gown and gloves, `25–27 G` pencil-point needle, filter needle, skin lignocaine `1%` and spinal drug.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Chlorhexidine damages nerves', items: [
          'Prefer `0.5%` chlorhexidine in alcohol for spinals and epidurals over central-line `2%`.',
          'Clean before opening tray or well away. Dry fully. Keep clear of drug pots and needles.',
        ] },
        { t: 'h', text: 'Positioning' },
        { t: 'compare', cols: [
          { title: 'Sitting', items: [
            'Feet on stool, hug pillow, relax shoulders, chin down.',
            '“Push your lower back out towards me like an angry cat.”',
            'Midline easier, especially with obesity. Support against fainting.',
          ] },
          { title: 'On the side', items: [
            'For difficulty sitting, e.g. hip fracture.',
            'Back parallel at table edge, shoulders and hips stacked, knees to chest, chin down.',
          ] },
        ] },
        { t: 'script', title: 'During placement', lines: [
          '“Cold wipe first, then a sharp scratch to numb your skin.”',
          '“You may feel pressure. Stay still and tell us about sharp pain or tingling down either leg.”',
          '“All done. Warm, tingly then heavy legs are normal.”',
        ] },
        { t: 'script', title: 'Consent', lines: [
          '“We’ll numb you below the waist for surgery. You can stay awake or lightly sleepy. Your legs stay heavy for hours.”',
          '“Risks include bleeding or infection here, headache over the next few days and rarely nerve damage.”',
          '“Clots or abscesses pressing on nerves and paralysis are very rare. If needed we’ll switch to general anaesthesia.”',
        ] },
        { t: 'p', text: '[Discuss](#/learn/preop/counselling) all possible techniques and spinal/epidural risks. Promise none. Patient and anaesthetist decide together that day.' },
        { t: 'h', text: 'The drugs' },
        { t: 'p', text: 'Consultant selects `0.5%` bupivacaine, usually heavy (hyperbaric) `2–3 mL`, less if older or frail. Some choose plain at this strength for frail hip fracture patients.' },
        { t: 'callout', kind: 'stop', title: 'Spinal drug errors are irreversible', items: [
          'Use single-use spinal ampoule and filter needle.',
          'Read label aloud. Verify heavy/plain and strength with consultant before injection.',
        ] },
        { t: 'drug', id: 'bupivacaine-heavy' },
        { t: 'h', text: 'After injection' },
        { t: 'steps', items: [
          '**Usually flat**. Heavy drug sinks in CSF. Head-down tilt risks higher spread and requires consultant direction.',
          '**Cycle NIBP** every `2–3 min` for `20 min`, then every `3–5 min`. Watch pulse, colour and speech. Treat falls immediately.',
          '**Test cold** (ice/spray) up both legs at `5, 10, 20 min` and before incision.',
          'Compare with arm. Record levels both sides. Consultant confirms surgical adequacy.',
          '**Heat shifts to legs**. Use forced-air warming, warm fluids and temperature probe for longer cases.',
          '**Keep talking**. Detect high block or TURP fluid absorption (new confusion, restlessness, nausea).',
        ] },
        { t: 'h', text: 'Hypotension' },
        { t: 'table', head: ['If BP is low with', 'Do'], rows: [
          ['Normal or fast pulse', 'Phenylephrine `50–100 mcg` IV'],
          ['Slow pulse', 'Ephedrine `5 mg` IV, then atropine `0.3–0.6 mg` IV if still slow'],
          ['Always', 'Run fluid, elevate legs, tell consultant'],
          ['Two failed doses or unwell', 'Call consultant to attend immediately'],
        ], caption: 'Only give agreed drugs.', rowHead: true },
        { t: 'details', title: 'Drug preparation', blocks: [
        { t: 'drugs', ids: ['phenylephrine', 'ephedrine', 'atropine'], title: 'Hypotension or bradycardia' },
        ] },
        { t: 'h', text: 'Block height' },
        { t: 'table', head: ['Level', 'Landmark', 'What it means'], rows: [
          ['`C6–T1`', 'Hands/arms', 'High spinal'],
          ['`T4–T5`', 'Nipples (`T4`) to just below', 'High. Watch breathing and pulse. Caesarean requires light touch loss to `T5`, usually cold to `T4`.'],
          ['`T10`', 'Umbilicus', 'Hip, knee, TURP'],
          ['`S2–S4`', 'Perineum', 'Saddle block for perianal surgery'],
        ], caption: 'Dermatome — skin supplied by one spinal nerve.' },
        { t: 'details', title: 'Why the blood pressure falls', blocks: [
          { t: 'p', text: 'Sympathetic block dilates vessels, pooling blood in legs. `T1–T4` cardiac accelerator blockade slows pulse.' },
          { t: 'p', text: 'Phenylephrine constricts vessels but may slow the heart. Ephedrine or atropine suits bradycardia.' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Spinal morphine', items: [
          'Warn ward of respiratory depression up to `24 h` later.',
        ] },
        { t: 'callout', kind: 'stop', title: 'High spinal: call for help now', text: 'Declare high spinal, give `100%` oxygen and fetch crisis card.', items: [
          'Tingling, numb or weak hands/arms',
          'Breathlessness, weak voice, whisper or weak cough',
          'Rapidly falling pulse, severe hypotension',
          'Nausea and anxiety, then drowsiness',
        ] },
        { t: 'crisis', id: 'high-spinal' },
        { t: 'scenario', id: 'spinal-hypotension' },
        { t: 'quiz', id: 'regional-spinal-q', items: [
          {
            q: 'Five minutes after a spinal for a TURP, a 74-year-old man says he feels sick. What do you check first?',
            options: ['Whether he needs an antiemetic', 'His blood pressure', 'His blood glucose', 'The height of the block'],
            answer: 1,
            explain: 'Suspect hypotension reducing brain perfusion. Cycle NIBP immediately. If low, give phenylephrine or ephedrine as directed, run fluid and raise legs. Nausea usually settles as pressure recovers.',
          },
          {
            q: 'After a spinal the blood pressure is `82/45` and the heart rate is `46`. Which drug fits best?',
            options: ['Phenylephrine `100 mcg`', 'Ephedrine `5 mg`', 'Labetalol `5 mg`', 'Metoclopramide `10 mg`'],
            answer: 1,
            explain: 'Ephedrine raises pressure and heart rate. Atropine treats bradycardia. Phenylephrine raises pressure but reflex slowing can worsen bradycardia, so reserve for normal or fast rates. Tell your consultant.',
          },
          {
            q: 'Ten minutes after a spinal, the patient says her fingers are tingling and her voice sounds weak. What do you do?',
            options: ['Reassure her: tingling is normal after a spinal', 'Tilt the table head-down to help the blood pressure', 'Call for help now, give oxygen, and check the blood pressure and heart rate', 'Give midazolam to calm her'],
            answer: 2,
            explain: 'Hand symptoms and weak voice suggest spread to the neck. Call for help, oxygenate and support breathing and circulation. Head-down tilt may increase heavy spinal spread. Sedation hides warning signs.',
          },
          {
            q: 'Before a hip replacement under spinal, your consultant asks you how high the block is. What do you do?',
            options: ['Ask the patient to lift their legs', 'Move something cold up from the legs on both sides and find where it stops feeling as cold as on the arm', 'Pinch the toes', 'Look at the blood pressure'],
            answer: 1,
            explain: 'Cold testing is quick and gentle. Loss extends slightly above light touch loss. Compare both sides against arm (nipples `T4`, umbilicus `T10`). Leg lift tests motor function and toe pinch only tests feet.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Spinal anaesthesia', href: '../../spinal/' },
          { text: 'Low blood pressure after a spinal', href: '../../spinal/#ts-hypotension' },
          { text: 'High spinal', href: '#/crisis/high-spinal' },
          { text: 'Hypotension', href: '#/crisis/hypotension' },
          { text: 'Bradycardia', href: '#/crisis/bradycardia' },
          { text: 'Contraindications and blood thinners', href: '#/learn/regional/block-contraindications' },
          { text: 'Headache after a spinal or epidural', href: '#/learn/pain-aps/pdph' },
          { text: 'After a nerve block or spinal', href: '#/learn/pain-aps/after-blocks' },
          { text: 'TURP and TURBT', href: '#/learn/cases/urology' },
          { text: 'Hip fracture', href: '#/learn/cases/hip-fracture' },
          { text: 'Pregnancy basics', href: '#/learn/patients/pregnancy' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ 3
    {
      id: 'la-safety',
      title: 'Local anaesthetic safety',
      level: 'core',
      summary: 'Maximum doses, how to inject safely, and how to recognise and treat local anaesthetic systemic toxicity (LAST).',
      blocks: [
        { t: 'key', items: [
          '**Use the minimum effective dose**. Reduce for older or frail patients and cardiac, hepatic or renal disease.',
          '**Add fractions** of all local anaesthetic maxima, including surgical infiltration.',
          '**Suspect local anaesthetic systemic toxicity (LAST)** with numb lips, metallic taste, tinnitus or confusion. Stop injecting and summon help.',
          '**Serious toxicity** needs supportive care and early lipid emulsion.',
        ] },
        { t: 'details', title: 'Why brain and heart symptoms?', blocks: [
          { t: 'p', text: 'Local anaesthetics block nerve sodium channels. Excess blood levels also block brain and cardiac channels. True allergy to common theatre amides (lignocaine, bupivacaine and ropivacaine) is very rare.' },
        ] },
        { t: 'table', head: ['Drug', 'Maximum', 'Cap', '`60 kg`'], rowHead: true, rows: [
          ['Plain lignocaine', '`3 mg/kg`', '`200 mg`', '`180 mg` (`18 mL` of `1%`)'],
          ['With adrenaline', '`7 mg/kg`', '`500 mg`', '`420 mg` (`42 mL` of `1%`)'],
          ['Plain or heavy bupivacaine', '`2 mg/kg`', '`150 mg`', '`120 mg` (`24 mL` of `0.5%`)'],
          ['Ropivacaine', '`3 mg/kg`', '`200 mg`', '`180 mg` (`24 mL` of `0.75%`)'],
        ] },
        { t: 'p', text: 'Use **lean body weight in obesity** and respect absolute caps at every weight. Calculator applies both. Levobupivacaine follows bupivacaine limits.' },
        { t: 'tool', id: 'la-max' },
        { t: 'p', text: 'Check chart and block note. With consultant, tell surgeon remaining allowance before infiltration. Half the bupivacaine maximum leaves half the lignocaine maximum.' },
        { t: 'details', title: 'How to convert strengths', blocks: [
          { t: 'p', text: 'The [converter](#/tools/convert) uses grams per `100 mL` for percentage. Multiply by ten for mg/mL. At `1%, 0.5%, 0.25%` concentrations are `10, 5, 2.5 mg/mL` respectively.' },
          { t: 'p', text: 'Lignocaine `2%` is `20 mg/mL`, so one `10 mL` syringe (`200 mg`) reaches the `3 mg/kg` plain maximum for a `67 kg` adult. Adrenaline `1:200,000` is `5 mcg/mL`.' },
        ] },
        { t: 'details', title: 'Drug cards: lignocaine, bupivacaine, ropivacaine, levobupivacaine', blocks: [
          { t: 'drugs', ids: ['lignocaine', 'bupivacaine', 'ropivacaine', 'levobupivacaine'], title: 'The local anaesthetics' },
        ] },
        { t: 'h', text: 'Injecting safely' },
        { t: 'list', items: [
          '**Label** drug and strength in grey. Separate block syringes from IV drugs.',
          '[Stop before you block](#/learn/regional/ra-role) — recheck mark and side immediately before needle.',
          '**Ultrasound** shows needle and spread, reducing vascular injection risk.',
          '**Aspirate** before each slow `3–5 mL` increment. Pause between injections. Blood? Stop and tell consultant. Clear aspirate cannot exclude vessel.',
          '**Watch** patient, electrocardiogram (ECG) and spread. Keep talking.',
          '**Stop** for pain or marked resistance (possible intraneural injection).',
          '**Continue monitoring** — levels peak `10–30 min` after most blocks, later after large-volume fascial plane blocks.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Higher risk', items: [
          'Older, frail, small, thin or pregnant patients. Poor cardiac function, heart block or liver disease.',
          'Vascular sites (intercostal) or large-volume fascial plane blocks.',
        ] },
        { t: 'h', text: 'Recognising toxicity' },
        { t: 'list', items: [
          '**Onset** within a minute after vascular injection or up to an hour with absorption.',
          '**Sedation or anaesthesia** may mask all but cardiac signs. Bupivacaine can arrest the heart abruptly.',
        ] },
        { t: 'compare', cols: [
          { title: 'Brain (often first)', items: [
            'Numb lips or tongue, a metallic taste',
            'Ringing in the ears, light-headedness, blurred vision',
            'Slurred speech, agitation, confusion, twitching',
            'Seizures, then falling consciousness',
          ] },
          { title: 'Heart', items: [
            'Sometimes a fast heart rate and high blood pressure at first',
            'Then a slow heart rate, heart block, broad QRS complexes',
            'Ventricular arrhythmias and low blood pressure',
            'Cardiac arrest',
          ] },
        ] },
        { t: 'callout', kind: 'stop', title: 'LAST: what to do', items: [
          'Stop injecting. Call for help and get the [LAST crisis card](#/crisis/last).',
          'Airway and `100%` oxygen; ventilate if needed. Low oxygen and acidosis make toxicity worse.',
          '**Seizure** — consultant-directed midazolam `2–5 mg` IV or small propofol doses only with stable blood pressure.',
          '**Start lipid** immediately for arrhythmia, persistent seizures or falling blood pressure. Don’t wait for arrest.',
          '**Arrhythmia** — amiodarone. Never lignocaine (local anaesthetic). Avoid vasopressin, calcium channel blockers and beta-blockers.',
          '**Pulseless** — start cardiopulmonary resuscitation (CPR), adrenaline ≤ `1 mcg/kg`. Continue as recovery can take over an hour.',
        ] },
        { t: 'table', head: ['Step', 'Intralipid `20%`', 'For `70 kg`'], rows: [
          ['Bolus', '`1.5 mL/kg` over `1 min`', '`105 mL`'],
          ['Infusion', '`15 mL/kg/h`', '`1050 mL/h`'],
          ['Still unstable at `5 min`', 'Repeat the bolus (up to 2 more, `5 min` apart) and double the infusion to `30 mL/kg/h`', '`2100 mL/h`'],
          ['Maximum', '`12 mL/kg` in total', '`840 mL`'],
        ], caption: 'Lipid emulsion for LAST (handbook regimen).', rowHead: true },
        { t: 'details', title: 'Intralipid drug card: the regimen for your patient\'s weight', blocks: [
          { t: 'drug', id: 'intralipid' },
        ] },
        { t: 'callout', kind: 'local', title: '[First-week checklist](#/learn/start/first-week)', items: [
          'Locate lipid emulsion in every work area beforehand.',
        ] },
        { t: 'h', text: 'After LAST' },
        { t: 'list', items: [
          '**Monitor** ≥ `2 h` after isolated neurological signs, `4–6 h` after cardiac signs. Consultant selects location. Intensive care after arrest.',
          '**After lipid** check amylase or lipase daily for two days (pancreatitis risk).',
          'Report incident and debrief with consultant.',
        ] },
        { t: 'crisis', id: 'last' },
        { t: 'scenario', id: 'last-block' },
        { t: 'quiz', id: 'regional-la-safety-q', items: [
          {
            q: 'A `50 kg` woman is having a block. What is the largest volume of plain bupivacaine `0.5%` she can have?',
            options: ['`10 mL`', '`20 mL`', '`40 mL`', '`50 mL`'],
            answer: 1,
            explain: '`2 mg/kg` × `50 kg` = `100 mg`. `0.5%` is `5 mg/mL`, so `100 mg` is `20 mL`. That is the ceiling for everything: if the surgeon also infiltrates, the total must stay under it.',
          },
          {
            q: 'After ropivacaine `100 mg` for a `70 kg` man’s block, the surgeon requests `1%` lignocaine infiltration. How should you calculate limits?',
            options: ['Any amount is fine: lignocaine is a different drug', 'About half his ropivacaine maximum is used, so only about half his lignocaine maximum is left: say so to the surgeon and your consultant', 'No more local anaesthetic can be given at all', 'Lignocaine is safe because it is short-acting'],
            answer: 1,
            explain: 'Add fractions. `100 mg` uses about half of `3 mg/kg` × `70 kg`, leaving about half the plain lignocaine maximum (`100 mg` or `10 mL` of `1%`). Tell everyone.',
          },
          {
            q: 'During a block, the patient goes quiet, then twitches and has a seizure. What do you do first?',
            options: ['Finish the injection quickly so the block works', 'Stop injecting, call for help, then airway and `100%` oxygen', 'Give flumazenil', 'Check the blood glucose before anything else'],
            answer: 1,
            explain: 'Assume LAST. Stop injection, summon help and oxygenate as hypoxia and acidosis worsen toxicity. Give benzodiazepine for seizure and lipid emulsion. Check glucose without delaying treatment.',
          },
          {
            q: 'A `70 kg` patient has serious LAST with a falling blood pressure and broad QRS complexes. How do you start the lipid emulsion?',
            options: ['`10 mL` of Intralipid `20%`, then wait', 'About `105 mL` of Intralipid `20%` over `1 min`, then an infusion at about `1050 mL/h`', 'Propofol `100 mg`, because it is in lipid', '`500 mL` of Intralipid `20%` as fast as possible'],
            answer: 1,
            explain: 'Give `1.5 mL/kg` over `1 min`, then `15 mL/kg/h`. If unstable after `5 min`, repeat bolus up to twice and double infusion. Maximum `12 mL/kg` total. Propofol provides insufficient lipid and depresses cardiac function.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Local anaesthetic toxicity', href: '#/crisis/last', note: 'crisis card' },
          { text: 'Maximum dose calculator', href: '#/tools/la-max' },
          { text: 'Strength converter', href: '#/tools/convert' },
          { text: 'Lipid emulsion', href: '#/drugs/intralipid', note: 'drug card' },
          { text: 'Numbers to know', href: '#/practice/cards/numbers', note: 'flashcards, including the maximum doses' },
          { text: 'Obesity', href: '#/learn/patients/obesity', note: 'which weight to dose on' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ 4
    {
      id: 'block-contraindications',
      title: 'Contraindications and blood thinners',
      level: 'beyond',
      summary: 'Who should not have a block, why blood thinners matter most for spinals and deep blocks, and what to find out for your consultant.',
      blocks: [
        { t: 'key', items: [
          '**Consultant decides** whether and how to proceed. Gather the facts first.',
          '**Examine and document** baseline weakness or numbness for later comparison (diabetes, sciatica, stroke, fracture-related nerve injury).',
          '**Prioritise bleeding risk** for neuraxial and deep blocks. Check drug timing every time.',
        ] },
        { t: 'compare', cols: [
          { title: 'No block', items: [
            'The patient refuses',
            'Infection at the injection site',
            'True allergy to the local anaesthetic (very rare)',
            'Spinal or epidural: raised pressure inside the head',
            'Spinal or epidural: severe bleeding or dehydration not yet corrected',
          ] },
          { title: 'Think carefully: consultant decides', items: [
            'Blood thinners, a bleeding disorder or low platelets',
            'Sepsis or fever (spinal or epidural: risk of an abscess or meningitis)',
            'Existing nerve damage or neurological disease',
            'Severe aortic stenosis (spinal: the pressure can fall suddenly)',
            'A patient who cannot keep still or understand',
            'Some limb fractures: a dense block could hide compartment syndrome',
            'Previous back surgery or a very curved spine (spinal)',
          ] },
        ] },
        { t: 'callout', kind: 'warn', title: 'Shoulder surgery', items: [
          'Interscalene block almost always weakens the same-side diaphragm. Flag severe lung disease when choosing technique.',
        ] },
        { t: 'callout', kind: 'tip', title: 'True amide allergy is rare', items: [
          'Record what happened and when. Tell consultant.',
          'Consider fainting, tachycardia from dental adrenaline or toxicity. Chlorhexidine, latex and dressing reactions are likelier than drug allergy.',
        ] },
        { t: 'h', text: 'Bleeding risk' },
        { t: 'p', text: 'Rare spinal or epidural haematoma can compress the cord and cause paralysis unless recognised and operated on within hours.' },
        { t: 'table', head: ['Block', 'Bleeding risk'], rows: [
          ['Spinal or epidural', 'Highest: a bleed can press on the spinal cord'],
          ['Deep blocks (lumbar plexus, paravertebral, deep cervical)', 'Some: a bleed there cannot be seen or pressed on'],
          ['Superficial blocks (axillary, femoral, most abdominal wall blocks)', 'Much less: a bleeding vessel can be pressed on'],
        ], caption: 'So your consultant may offer a superficial block when a spinal is unsafe.', rowHead: true },
        { t: 'callout', kind: 'warn', title: '[Check anticoagulant intervals](../../spinal/#tq-anticoag) every time', items: [
          'Handbook surgery intervals may be too short for spinals or epidurals, especially direct oral anticoagulants (DOACs).',
          'Check insertion, catheter removal and next dose. Ultrasound never shortens intervals.',
        ] },
        { t: 'h', text: 'What to find out' },
        { t: 'list', items: [
          '**Drug** — dose, exact last date/time, postoperative restart and planned epidural catheter.',
          '**Indication** — recent stent, valve or clot alters stopping risk. Never interrupt antiplatelets after recent stenting without cardiology.',
          '**Creatinine clearance** — renal impairment prolongs many drugs, particularly dabigatran.',
          '**Recent tests** — platelets, international normalised ratio (INR) for warfarin, liver disease or easy bleeding.',
          '**Heparin infusion** — activated partial thromboplastin time (APTT).',
        ] },
        { t: 'list', items: [
          '**Usually no spinal delay** — aspirin or non-steroidal anti-inflammatory drug (NSAID) alone.',
          '**Require intervals** — clopidogrel, prasugrel, ticagrelor, warfarin, DOACs (apixaban, rivaroxaban, edoxaban, dabigatran) and heparins including prophylactic low-molecular-weight heparin (LMWH).',
          '**Platelets** — no universal cut-off. Stable above about `75 × 10⁹/L` usually acceptable for spinal without additional bleeding risk. Below, consultant decides.',
          '**Normal counts** can mask dysfunction from antiplatelets, kidney or liver failure.',
        ] },
        { t: 'script', title: 'Telling your consultant', lines: [
          '"About tomorrow\'s knee replacement: she takes apixaban `5 mg` twice daily for atrial fibrillation. Last dose Sunday at 8 pm. Creatinine clearance `45 mL/min`, platelets 210. No numbness or weakness in the legs."',
          '"Is a spinal still the plan, and when should the next dose be given?"',
        ] },
        { t: 'quiz', id: 'regional-contra-q', items: [
          {
            q: 'Which of these mean no block at all?',
            options: ['The patient does not want it', 'Infected skin at the injection site', 'Aspirin `100 mg` daily after a stroke', 'Mild diabetic numbness in the feet, documented before the block'],
            answer: [0, 1],
            explain: 'Refusal and site infection exclude blocks. Aspirin alone seldom prevents spinal or nerve block. Examine and document existing numbness. Your consultant weighs the risk but can often proceed.',
          },
          {
            q: 'A patient listed for a spinal took his clopidogrel `3 days` ago. What do you do?',
            options: ['Go ahead: `3 days` is close enough', 'Tell your consultant now: a spinal is probably not safe yet, and the plan may change', 'Order platelets so the spinal can go ahead', 'Cancel the operation yourself'],
            answer: 1,
            explain: 'Check the required multi-day clopidogrel interval on the anticoagulant page. Report to your consultant. Never cancel independently. Consultant and surgeon decide whether to delay, give general anaesthesia or change block.',
          },
          {
            q: 'Why do blood thinners matter more for a spinal than for an axillary brachial plexus block?',
            options: ['Spinals use more local anaesthetic', 'A bleed in the spinal canal can press on the cord and cannot be compressed; a bleed in the armpit can be seen and pressed on', 'Blood thinners make spinals wear off faster', 'They do not: the rules are the same for every block'],
            answer: 1,
            explain: 'Rare neuraxial haematomas can paralyse. Deep blocks share some risk. Superficial compressible blocks carry less risk and may remain suitable when spinal is unsafe.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Anticoagulant timing for spinals', href: '../../spinal/#tq-anticoag', note: 'the site\'s lookup' },
          { text: 'Platelets and spinals', href: '../../spinal/#tq-platelets' },
          { text: 'Medicines before surgery', href: '#/learn/preop/medicines', note: 'the handbook\'s stopping times' },
          { text: 'Heart disease', href: '#/learn/patients/heart', note: 'stents and antiplatelets' },
          { text: 'Epidurals and catheters', href: '#/learn/pain-aps/epidurals', note: 'catheter removal' },
          { text: 'Stopping blood thinners', href: '#/practice/cards/stopping', note: 'flashcards' },
          { text: 'Your role in regional anaesthesia', href: '#/learn/regional/ra-role' },
        ] },
      ],
    },
  ],
};
