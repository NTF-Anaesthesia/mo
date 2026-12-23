// Common operations. Format: ../../../CONTENT.md.
// All topics are "beyond" the MO handbook (4th edition, 2026): the usual anaesthetic for the operations a new MO meets most.
// Local rules quoted from the handbook: RSI indications (p23), nitrous oxide (p33), PACU fast track and nurse-led discharge
// (p30–31), HD transfers by the primary MO (p30), the PACU handover example (p29), smartphrases (p38), E-drug doses (p36).
export default {
  id: 'cases',
  title: 'Common operations',
  group: 'cases',
  summary: 'The usual anaesthetic for the operations you will meet most: what to prepare, what goes wrong and what to watch for.',
  topics: [
    // ------------------------------------------------------------------ laparoscopic
    {
      id: 'laparoscopic',
      title: 'Laparoscopic abdominal surgery',
      level: 'beyond',
      summary: 'Cholecystectomy, appendicectomy and hernia repair: what the gas in the abdomen does to your patient, and what to have ready.',
      blocks: [
        { t: 'key', items: [
          '**Agree the plan:** usually general anaesthesia (GA), tracheal tube and muscle relaxant.',
          '**Insufflation:** watch ECG and pulse for sudden bradycardia or asystole.',
          '**After every tilt:** recheck airway pressure, capnography and bilateral air entry.',
          '**Prevent postoperative nausea and vomiting (PONV):** assess [Apfel risk](#/tools/apfel) early.',
        ] },
        { t: 'table', head: ['Operation', 'Airway', 'Watch for'], rows: [
          ['Cholecystectomy (gallbladder)', 'Tube and relaxant', 'Head up, left tilt. Bradycardia, PONV'],
          [
            'Appendicectomy',
            'Rapid sequence induction (RSI), tube',
            'Often young, dry, full stomach. Head down',
          ],
          ['Laparoscopic hernia', 'Tube and relaxant', 'Head down. Deep relaxation helps'],
          [
            'Open inguinal hernia',
            'Laryngeal mask (LMA), spinal or local with sedation',
            'Short, often day surgery',
          ],
        ] },
        { t: 'callout', kind: 'local', text: 'At NTFGH we use [rapid sequence induction](#/learn/induction/rsi) for acute abdomen (including most emergency appendicectomies and gastric outlet obstruction).' },
        { t: 'h', text: 'Before insufflation' },
        { t: 'list', items: [
          '**Prepare** warming and antibiotics per surgical protocol. Ask whether the surgeon wants a gastric tube for drainage.',
          '**Plan analgesia** for ports and shoulder tip. Use paracetamol, an anti-inflammatory if safe, a little opioid and port infiltration.',
        ] },
        { t: 'h', text: 'Carbon dioxide (CO2) insufflation' },
        { t: 'callout', kind: 'stop', title: 'Call your consultant immediately', items: [
          '**Pulse falling:** say “Heart rate `40`, please stop and release the gas.” Give atropine for persistent bradycardia.',
          '**Sudden low end-tidal CO2 (EtCO2) and blood pressure (BP):** suspect gas embolism. Request immediate stop and deflation. Give `100%` oxygen.',
          '**EtCO2 rising despite ventilation and crackling skin:** alert surgeon too. Surgical emphysema can accompany pneumothorax. Watch airway pressure and saturation (SpO2).',
        ] },
        { t: 'crisis', id: 'bradycardia' },
        { t: 'drugs', ids: ['atropine', 'glycopyrrolate', 'dexamethasone', 'ondansetron'], title: 'Drugs to have ready' },
        { t: 'table', head: ['Change', 'Action'], rows: [
          [
            'EtCO2 rises over `20–30 min`',
            'Increase ventilation mainly by rate. Aim `35–45 mmHg` or consultant target. Report persistent rise',
          ],
          ['BP may rise or fall', 'Alert consultant for fluids, vasopressor or lower gas pressure'],
          [
            'Airway pressure rises or SpO2 falls',
            'Check pressures, tube depth and bilateral air entry for bronchial intubation',
          ],
        ] },
        { t: 'details', title: 'Why insufflation changes the monitors', blocks: [
          { t: 'p', text: 'Abdominal CO2 (pneumoperitoneum, typically `12–15 mmHg`) stretches the peritoneum, triggering vagal slowing. Absorption raises EtCO2.' },
          { t: 'p', text: 'Arterial compression often raises BP initially. Venous compression can lower BP, especially with dehydration, high abdominal pressure or head-up tilt.' },
          { t: 'p', text: 'Head-down tilt and abdominal pressure push diaphragm and lungs upwards towards the tube.' },
        ] },
        { t: 'h', text: 'Finishing' },
        { t: 'steps', items: [
          'Ask before topping up relaxant. Surgery may be nearly over.',
          'Request full deflation to prevent shoulder pain. Include port local anaesthetic in the [maximum dose](#/tools/la-max).',
          'Follow consultant instructions for antiemetic, reversal and extubation.',
        ] },
        { t: 'details', title: 'Why the shoulder hurts', blocks: [
          { t: 'p', text: 'Residual CO2 irritates the diaphragm, referring pain to the shoulder. Opioids help little, so reassure patients it settles within `1–2 days`.' },
        ] },
        { t: 'scenario', id: 'brady-pneumoperitoneum' },
        { t: 'quiz', id: 'cases-laparoscopic-q', items: [
          {
            q: "At insufflation, heart rate drops from `72` to `38` within seconds. Your first action?",
            options: [
              'Give atropine `0.6 mg` IV and let the surgeon carry on',
              'Tell the surgeon to stop insufflating and let the gas out, and call your consultant',
              'Deepen the anaesthetic',
              'Watch for a minute: it usually recovers by itself',
            ],
            answer: 1,
            explain: 'Peritoneal stretch triggers vagal slowing. Stop and release gas first. Most recover immediately. For persistent bradycardia give atropine `0.6 mg` IV while awaiting help ([bradycardia card](#/crisis/bradycardia)). Glycopyrrolate acts too slowly here. Atropine alone leaves the stimulus in place.',
          },
          {
            q: "After `40 min` of laparoscopic cholecystectomy, EtCO2 rises gradually from `36` to `52 mmHg`. SpO2, airway pressure, temperature and pulse remain stable. Inspired CO2 is zero. Cause and first action?",
            options: [
              'CO2 absorbed from the abdomen: increase the ventilator rate and tell your consultant',
              'Malignant hyperthermia: call for dantrolene',
              'Exhausted CO2 absorbent: change the canister now',
              'A blocked tube: suction it',
            ],
            answer: 0,
            explain: "CO2 absorption from the pneumoperitoneum is expected and builds over the first half hour: increase the minute ventilation, mostly the rate. Think of other causes if it keeps rising: surgical emphysema (feel the skin), exhausted absorbent (the inspired CO2 is above zero) or, rarely, malignant hyperthermia (with a rising temperature and heart rate).",
          },
          {
            q: "After head-down tilt, SpO2 falls to `92%`, peak pressure rises and left air entry decreases. Likely cause?",
            options: [
              'Bronchospasm',
              'The tube has moved into the right main bronchus',
              'A right-sided pneumothorax',
              'The ventilator has failed',
            ],
            answer: 1,
            explain: 'Head-down tilt and abdominal pressure lift lungs and carina towards the tube, allowing right main bronchus intubation despite correct initial depth. Alert consultant, check depth at teeth and listen again. Withdraw slightly under guidance.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Rapid sequence induction', href: '#/learn/induction/rsi' },
          { text: 'When the circulation goes wrong', href: '#/learn/maintenance/problems-circulation' },
          { text: 'Ventilator basics', href: '#/learn/maintenance/ventilation' },
          { text: 'Nausea and vomiting', href: '#/learn/pacu/ponv' },
          { text: 'PONV risk (Apfel score)', href: '#/tools/apfel' },
          { text: 'Abdominal wall blocks', href: '../../truncal/abdominal-wall/', note: 'TAP and rectus sheath blocks' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ laparotomy
    {
      id: 'laparotomy',
      title: 'Emergency laparotomy',
      level: 'beyond',
      summary: 'Some of the sickest patients you will meet: a full stomach, sepsis or bleeding, and an induction that can drop the blood pressure badly.',
      blocks: [
        { t: 'key', items: [
          '**Consultant leads:** resuscitate while expediting theatre for sepsis, bleeding or dehydration from vomiting or obstruction.',
          '**Assume a full stomach:** plan [rapid sequence induction](#/learn/induction/rsi) (RSI).',
          '**Expect hypotension:** often place an arterial line before induction.',
          '**Plan ahead:** agree analgesia and postoperative care before starting.',
        ] },
        { t: 'details', title: 'Why risk assessment matters', blocks: [
          { t: 'p', text: 'Indications include bowel or ulcer perforation, obstruction, bowel ischaemia, bleeding and abdominal infection. Often older with cardiac, respiratory or renal disease, patients face high mortality.' },
          { t: 'p', text: 'The team’s risk score guides theatre staffing and postoperative destination.' },
        ] },
        { t: 'check', id: 'cases-laparotomy-check', title: 'Before an emergency laparotomy', items: [
          'Consultant attending induction, plan agreed',
          'Senior booked high dependency (HD) or intensive care unit (ICU) bed',
          'Full blood count, renal panel including potassium, clotting, group and crossmatch, blood gas with lactate reviewed',
          'Blood ready or ordered, massive transfusion activation understood',
          'Two reliable cannulas, one `16 G` or larger (larger still for bleeding)',
          'Arterial line set up and zeroed, central kit if requested',
          'Any nasogastric tube aspirated before induction',
          'Timely antibiotics given, time recorded',
          'Phenylephrine and ephedrine drawn up, noradrenaline as requested',
          'Suction on, video laryngoscope, bougie and sugammadex in room',
          'Hotline fluid warmer, Bair Hugger and temperature probe ready',
        ] },
        { t: 'callout', kind: 'stop', title: 'Before induction', text: 'Never induce without your consultant present, airway plan agreed and vasopressor in hand or running.' },
        { t: 'p', text: 'Your consultant selects drugs and doses. Expect smaller, slower induction doses ([RSI drug sheet](#/tools/rsi)).' },
        { t: 'details', title: 'Why blood pressure (BP) can collapse', blocks: [
          { t: 'p', text: 'Sepsis or hypovolaemia makes BP dependent on compensatory vascular tone. Induction removes that support and positive pressure ventilation reduces venous return.' },
        ] },
        { t: 'drugs', ids: ['ketamine', 'etomidate', 'rocuronium', 'suxamethonium', 'noradrenaline'], title: 'Drugs for an RSI in a sick patient' },
        { t: 'callout', kind: 'local', text: 'At NTFGH we avoid nitrous oxide with obstructed, distended or perforated bowel because it expands gas spaces.' },
        { t: 'h', text: 'During the case' },
        { t: 'list', items: [
          '**Ventilate:** tidal volume `6–8 mL/kg` ideal body weight with positive end-expiratory pressure (PEEP).',
          '**Fluid boluses:** reassess BP, pulse, lactate and hourly catheter urine output. Excess fluid swells bowel and lungs.',
          '**Blood gas:** roughly hourly and after major changes. Check haemoglobin, lactate, potassium, glucose and calcium.',
          '**Temperature:** keep above `36 °C` with warm theatre, upper-body Bair Hugger and warmed fluids.',
          '**Report blood loss immediately:** watch suction and swabs.',
        ] },
        { t: 'crisis', id: 'haemorrhage' },
        { t: 'h', text: 'Pain relief' },
        { t: 'table', head: ['Option', 'Considerations'], rows: [
          [
            'Rectus sheath catheters',
            'Anaesthetist or surgeon places at closure. BP unaffected. Add opioid patient-controlled analgesia (PCA) for deep pain',
          ],
          [
            'Epidural',
            'Best if effective. Lowers BP. Usually avoid with sepsis, abnormal clotting or hypovolaemia. Check [anticoagulant timing](../../spinal/#tq-anticoag)',
          ],
          [
            'IV opioid PCA',
            'Simple, readily available. Nausea, sedation, delayed bowel recovery. Monitor sedation and breathing',
          ],
        ] },
        { t: 'list', items: [
          '**Catheters** often remain possible with sepsis or mild clotting abnormalities. Consultant weighs bleeding risk.',
          '**Add regular paracetamol.** Usually avoid anti-inflammatories such as parecoxib given frequent renal injury, bleeding and sepsis.',
        ] },
        { t: 'h', text: 'Afterwards' },
        { t: 'list', items: [
          '**Extubation:** consultant decides. Some patients remain intubated for HD or ICU.',
          '**Hand over** findings, fluids, blood, last gas, infusions and analgesia plan.',
        ] },
        { t: 'callout', kind: 'local', text: 'At NTFGH the primary anaesthetic MO escorts HD patients with a post-anaesthesia care unit (PACU) discharge note. Seniors decide destination.' },
        { t: 'scenario', id: 'rsi-appendix' },
        { t: 'quiz', id: 'cases-laparotomy-q', items: [
          {
            q: "A septic man with bowel perforation has BP `95/50` and heart rate `125` before induction. How do you prepare for a sudden pressure drop?",
            options: [
              'Your consultant in the room, an arterial line if possible, smaller doses given slowly, and a vasopressor drawn up and in your hand',
              'The usual induction doses, then run in a litre of fluid afterwards',
              'Induce first, then set up the arterial line while the surgeon starts',
              'Induce with propofol alone to avoid giving too many drugs',
            ],
            answer: 0,
            explain: "He is holding his BP up by tightening his vessels. Induction and positive pressure ventilation take that away within a minute, so the vasopressor and the monitoring must be ready before the drugs go in, not after. Fluid helps but is too slow to catch a sudden fall.",
          },
          {
            q: "Which of these is usually avoided for pain relief after an emergency laparotomy?",
            options: [
              'Regular paracetamol',
              'An anti-inflammatory such as parecoxib',
              'Rectus sheath catheters',
              'An opioid patient-controlled analgesia (PCA) with monitoring',
            ],
            answer: 1,
            explain: 'Anti-inflammatories pose problems with common renal injury, bleeding risk and sepsis. Your consultant usually combines paracetamol, rectus sheath catheters and monitored opioid PCA.',
          },
          {
            q: "Why avoid nitrous oxide with obstructed or distended bowel?",
            options: [
              'It expands gas-filled spaces, so the bowel swells further',
              'It lowers the blood pressure',
              'It stops muscle relaxants working',
              'It cannot be used with a tracheal tube',
            ],
            answer: 0,
            explain: 'Nitrous oxide enters gas pockets faster than nitrogen leaves. Expanding trapped gas distends bowel further and may hinder abdominal closure.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Rapid sequence induction', href: '#/learn/induction/rsi' },
          { text: 'The sick emergency patient', href: '#/learn/emergencies/sick-patient' },
          { text: 'Moving a sick patient', href: '#/learn/emergencies/transfers' },
          { text: 'Blood products and transfusion reactions', href: '#/learn/maintenance/blood' },
          { text: 'RSI drug sheet', href: '#/tools/rsi' },
          { text: 'Abdominal wall blocks', href: '../../truncal/abdominal-wall/', note: 'rectus sheath catheters' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ hip-fracture
    {
      id: 'hip-fracture',
      title: 'Hip fracture',
      level: 'beyond',
      summary: 'Frail older patients: spinal or GA, a block for the hip, holding the blood pressure, cement reactions and delirium.',
      blocks: [
        { t: 'key', items: [
          '**Expedite surgery:** aim for `1–2 days` from admission for best outcomes.',
          '**Choose together:** neither spinal nor general anaesthesia (GA) is clearly superior. Consider patient preference, anticoagulation and consultant advice.',
          '**Block early:** ease movement, spinal positioning and postoperative pain.',
          '**Cement can cause collapse:** prepare before insertion.',
        ] },
        { t: 'h', text: 'Assess frailty and bleeding risk' },
        { t: 'list', items: [
          '**Age:** often over `80`. Expect frailty, dementia, heart disease and blood thinners.',
          '**Long lie:** look for dehydration, cold and confusion. Check potassium, renal function and creatine kinase for muscle breakdown.',
          '**Blood thinners:** identify drug and last dose. Check [spinal intervals](../../spinal/#tq-anticoag).',
          '**Clopidogrel or direct oral anticoagulant (DOAC):** often choose GA to avoid delay.',
          '**New murmur:** tell consultant. Possible aortic stenosis rarely delays surgery but demands careful blood pressure (BP) control.',
          '**Impaired capacity:** involve family. Document who consented and how.',
          '**Group and screen or crossmatch:** transfusion often needed.',
        ] },
        { t: 'compare', cols: [
          { title: 'Spinal', items: [
            'A small dose of bupivacaine (often under `10 mg`; plain or heavy, as your consultant decides)',
            'Block the hip first so that positioning is bearable',
            'No sedation, or very light propofol with capnography',
            'Needs a safe gap since the last blood thinner',
          ] },
          { title: 'GA', items: [
            'When a spinal is not possible or not wanted',
            'Reduced doses, given slowly',
            'Vasopressor ready: the BP falls easily',
            'A depth monitor helps avoid giving too much',
          ] },
        ] },
        { t: 'callout', kind: 'warn', title: 'Protect brain, heart and kidneys', text: 'Keep BP within about `20%` of preoperative baseline. As directed, give phenylephrine `50–100 mcg` IV boluses or ephedrine `5 mg` IV for slow pulse.' },
        { t: 'h', text: 'The block' },
        { t: 'p', text: '[Hip blocks](../../lower-limb/hip/) include fascia iliaca, femoral and pericapsular nerve group (PENG). Count every milligram across large-volume emergency department (ED) and repeat theatre blocks plus surgical infiltration.' },
        { t: 'tool', id: 'la-max' },
        { t: 'h', text: 'Bone cement implantation syndrome' },
        { t: 'steps', items: [
          '**Before cementing:** acknowledge surgeon’s warning. Increase inspired oxygen, watch monitors and hold a vasopressor ready.',
          '**Within seconds to minutes:** watch for falling oxygen saturation (SpO2) or BP, arrhythmia, unconsciousness or arrest.',
          '**Announce suspected reaction.** Give `100%` oxygen and call your consultant. No output? Start CPR ([cardiac arrest](#/crisis/cardiac-arrest)).',
          '**Support BP** with vasopressor and fluids as directed. Small adrenaline doses may be needed.',
        ] },
        { t: 'crisis', id: 'hypotension' },
        { t: 'details', title: 'Why cement causes collapse', blocks: [
          { t: 'p', text: 'Inserting cement and prosthesis into the femur can force fat, marrow and cement into lung vessels. Frail patients with heart or lung disease face greatest risk.' },
        ] },
        { t: 'h', text: 'Prevent delirium and aid recovery' },
        { t: 'list', items: [
          '**Avoid** benzodiazepines including midazolam, pethidine and centrally acting drugs like hyoscine travel patches.',
          '**Minimise sedation** and avoid deep anaesthesia. Give oxygen, prevent prolonged hypotension and combine block, paracetamol and small opioid doses.',
          '**Post-anaesthesia care unit (PACU):** return glasses, hearing aids and dentures promptly. Use the patient’s name and involve family.',
          '**Continue oxygen.** Check haemoglobin (team sets transfusion threshold). Aim to sit out and stand next day.',
        ] },
        { t: 'quiz', id: 'cases-hip-q', items: [
          {
            q: "An 84-year-old with hip fracture took apixaban this morning. A spinal was planned. Your next step?",
            options: [
              'Go ahead: apixaban is short-acting',
              'Tell your consultant the timing: a spinal is probably not safe yet, and a GA may be chosen rather than delaying surgery',
              'Cancel the operation until the apixaban has worn off',
              'Give vitamin K to reverse it',
            ],
            answer: 1,
            explain: "A spinal on a DOAC needs a long enough gap since the last dose (longer with poor kidney function): the [spinal page](../../spinal/#tq-anticoag) gives the intervals. The decision is your consultant's. Delaying hip surgery has its own harms, so a GA is often chosen. Vitamin K reverses warfarin, not apixaban.",
          },
          {
            q: "At cement insertion during hemiarthroplasty under spinal, SpO2 drops from `97%` to `86%` and BP from `125/70` to `75/40`. First action?",
            options: [
              'Ask the patient to take deep breaths',
              'Say it out loud, give `100%` oxygen, give a vasopressor and call your consultant',
              'Give midazolam to settle the patient',
              'Wait for the cement to set: it passes',
            ],
            answer: 1,
            explain: 'Suspect bone cement implantation syndrome. Give oxygen, support BP and summon help immediately. Prepare for CPR if output stops. Consultant may direct small adrenaline doses.',
          },
          {
            q: "For a `45 kg` woman, is `40 mL` of `0.25%` bupivacaine within the safe maximum for a fascia iliaca block?",
            options: [
              'Yes: blocks need large volumes',
              'No: `0.25%` is `2.5 mg/mL`, so `40 mL` is `100 mg`, above the `90 mg` maximum (`2 mg/kg`)',
              'Yes: the maximum is `3 mg/kg`, so `135 mg`',
              'It depends only on the volume, not the weight',
            ],
            answer: 1,
            explain: 'Multiply percentage by `10` for `mg/mL`. At `2.5 mg/mL`, `40 mL` delivers `100 mg`, exceeding the `2 mg/kg` limit (`90 mg`). Speak up before injection. Consultant may reduce volume or concentration. Include ED doses.',
          },
          {
            q: "What helps prevent delirium after hip surgery?",
            options: [
              'Avoiding midazolam',
              'Giving back glasses and hearing aids in PACU',
              'Good pain relief with a nerve block',
              'Deep sedation during the spinal so the patient remembers nothing',
            ],
            answer: [0, 1, 2],
            explain: "Benzodiazepines and deep sedation both raise the risk of delirium, as do pain, low BP, low oxygen and not being able to see or hear. Keep sedation light or none.",
          },
        ] },
        { t: 'links', items: [
          { text: 'Older and frail patients', href: '#/learn/patients/older' },
          { text: 'Helping with a spinal', href: '#/learn/regional/spinal-help' },
          { text: 'Local anaesthetic safety', href: '#/learn/regional/la-safety' },
          { text: 'Hip blocks', href: '../../lower-limb/hip/' },
          { text: 'Spinal anaesthesia', href: '../../spinal/' },
          { text: 'Knee and hip replacement', href: '#/learn/cases/joints' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ joints
    {
      id: 'joints',
      title: 'Knee and hip replacement',
      level: 'beyond',
      summary: 'Spinal or GA with a block, the tourniquet, tranexamic acid and antibiotics, and pain control that gets the patient walking.',
      blocks: [
        { t: 'key', items: [
          '**Usual plan:** spinal with optional light sedation or general anaesthesia (GA), plus block or local infiltration.',
          '**Knee:** finish antibiotics before tourniquet inflation.',
          '**Hip:** anticipate greater blood loss and possible collapse with cement.',
          '**Aim to walk** today or tomorrow. Start regular oral analgesia before block regression to prevent rebound pain.',
        ] },
        { t: 'table', head: ['Feature', 'Knee', 'Hip'], rows: [
          [
            'Analgesia',
            'Adductor canal ± IPACK, often joint infiltration too',
            'Infiltration ± hip block per consultant',
          ],
          ['Position', 'Supine, thigh tourniquet', 'Lateral (anterior approach supine)'],
          ['Bleeding', 'Little under tourniquet, more later in drain', 'Check postoperative haemoglobin'],
        ] },
        { t: 'details', title: 'Why choose these knee blocks?', blocks: [
          { t: 'p', text: 'Adductor canal block covers anterior and medial knee while largely sparing thigh strength for walking. IPACK (infiltration between popliteal artery and knee capsule) covers posterior pain.' },
        ] },
        { t: 'h', text: 'The spinal' },
        { t: 'list', items: [
          '**Bupivacaine:** usually `10–15 mg` intrathecally, heavy or plain per consultant.',
          '**Sedation:** ask senior before drawing up. Keep patients responsive to voice.',
          '**Optional low-dose intrathecal morphine** prolongs analgesia. Ensure ward follows Epic post-spinal instructions.',
          '**Watch for** respiratory depression up to about `24 h` later, itch, nausea and urinary retention.',
        ] },
        { t: 'callout', kind: 'stop', title: 'Never give tranexamic acid (TXA) intrathecally', text: 'Intrathecal TXA causes seizures and can kill. Keep ampoules off the spinal tray and read each label before spinal injection.' },
        { t: 'drug', id: 'tranexamic-acid' },
        { t: 'drug', id: 'cefazolin' },
        { t: 'check', id: 'cases-joints-check', title: 'Before knife to skin', items: [
          'Antibiotic given, before the tourniquet',
          'TXA given if planned, and nowhere near the spinal tray',
          'Block done and documented; total local anaesthetic counted ([calculator](#/tools/la-max))',
          'Tourniquet time and pressure on the chart',
          'Warming on; pressure points and eyes checked',
        ] },
        { t: 'h', text: 'Tourniquet timing' },
        { t: 'table', head: ['When', 'Action'], rows: [
          [
            'Before inflation',
            'Ideally finish antibiotics minutes beforehand while blood still reaches leg',
          ],
          [
            '`45–60 min`',
            'Report rising pulse and blood pressure (BP) to consultant. Tourniquet pain occurs even under spinal',
          ],
          ['`60 min` and `90 min`', 'Notify surgeon each time. Most keep below `2 h`'],
          [
            'Release',
            'Vasopressor ready. Cold acidic blood returns. Expect possible hypotension, transient end-tidal CO2 rise and increased bleeding',
          ],
        ] },
        { t: 'h', text: 'The lateral position (hip)' },
        { t: 'list', items: [
          '**Support pelvis** front and back. Offload dependent shoulder, ear and eye.',
          '**Separate knees** with pillow. Pad lower knee to protect common peroneal nerve.',
          '**After turning:** check cannula flow and BP cuff. Under GA check tube, capnograph and airway pressure.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Bone cement implantation syndrome', text: 'Watch for falling oxygen saturation (SpO2) and BP during cementing. Prepare as for [hip fracture](#/learn/cases/hip-fracture).' },
        { t: 'p', text: 'Afterwards watch for spinal hypotension, nausea, urinary retention and falling haemoglobin.' },
        { t: 'quiz', id: 'cases-joints-q', items: [
          {
            q: "The surgeon asks for the tourniquet to be inflated on a knee replacement, and the cefazolin has not been given. What do you do?",
            options: [
              'Tell the surgeon and give it now, then let them inflate once it is in',
              'Give it after the tourniquet is up: it will reach the knee anyway',
              'Skip it and give it at the end of the case',
              'Inject it into the foot below the tourniquet',
            ],
            answer: 0,
            explain: "Once the tourniquet is up, blood stops reaching the leg, and so does the antibiotic. It needs to be in the circulation a few minutes before inflation. Say it out loud: the surgeon can wait a minute.",
          },
          {
            q: "Two ampoules sit on the tray before a spinal: bupivacaine heavy and tranexamic acid. What is the safest habit?",
            options: [
              'Keep tranexamic acid off the spinal tray, and read every ampoule label before anything goes into the back',
              'Lay both out together so the spinal is quicker to set up',
              'Rely on the ampoule colours to tell them apart',
              'Draw up both, label the syringes later',
            ],
            answer: 0,
            explain: "Tranexamic acid injected into the spinal space causes seizures and can kill. Mix-ups happen when similar ampoules sit side by side, so separate them physically and read each label aloud.",
          },
          {
            q: "An hour into a knee replacement under spinal, the heart rate and BP creep up although the patient looks comfortable. What is the likely cause, and what do you do?",
            options: [
              'Tourniquet pain: tell your consultant, who may deepen the sedation or treat it',
              'A high spinal: sit him up',
              'Anaphylaxis: give adrenaline',
              'Bleeding: start blood at once',
            ],
            answer: 0,
            explain: 'Tourniquet pain after `45–60 min` can raise pulse and BP despite effective spinal. Alert consultant and update surgeon on time. High spinal lowers BP and tourniquet limits blood loss.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Knee blocks', href: '../../lower-limb/knee/' },
          { text: 'Hip blocks', href: '../../lower-limb/hip/' },
          { text: 'After a nerve block or spinal', href: '#/learn/pain-aps/after-blocks' },
          { text: 'Antibiotic prophylaxis', href: '#/learn/maintenance/antibiotics' },
          { text: 'Monitored anaesthesia care', href: '#/learn/sedation/mac', note: 'sedation during a spinal' },
          { text: 'Local anaesthetic maximum dose', href: '#/tools/la-max' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ urology
    {
      id: 'urology',
      title: 'TURP, TURBT and ureteroscopy',
      level: 'beyond',
      summary: 'Spinal in lithotomy for older men, TURP syndrome, the obturator jerk, and short GAs for stone surgery.',
      blocks: [
        { t: 'key', items: [
          '**Expect spinal in lithotomy** for prostate or bladder tumour resection, often in older men with cardiopulmonary disease.',
          '**Keep talking:** sedation or general anaesthesia (GA) can mask early fluid absorption or perforation.',
          '**Side-wall tumour:** spinal alone cannot prevent an obturator jerk.',
          '**Move both legs together:** watch blood pressure (BP) on lowering.',
        ] },
        { t: 'table', head: ['Procedure', 'Usual plan', 'Risks'], rows: [
          [
            'Transurethral resection of prostate (TURP)',
            'Spinal to `T10` (umbilicus) covers bladder stretch',
            'TURP syndrome, bleeding, cold irrigation',
          ],
          [
            'Transurethral resection of bladder tumour (TURBT)',
            'Spinal or GA with relaxant for side wall',
            'Jerk, perforation',
          ],
          [
            'Ureteroscopy, laser stones',
            'Short GA with laryngeal mask (LMA), sometimes tube and relaxant',
            'Infected urine, sepsis',
          ],
          ['Cystoscopy', 'Brief GA with LMA or surgical local anaesthetic', 'Older or diabetic patients'],
        ] },
        { t: 'scenario', id: 'spinal-hypotension' },
        { t: 'h', text: 'TURP syndrome' },
        { t: 'p', text: 'Ask which irrigant the surgeon uses. Risk rises with resection over `60 min`, large prostate, high irrigation bag or low BP.' },
        { t: 'details', title: 'Why irrigant matters', blocks: [
          { t: 'p', text: 'Open prostate veins can absorb litres of continuous irrigation. Monopolar systems use sodium-free glycine, risking overload and hyponatraemia, while bipolar saline mainly risks overload.' },
        ] },
        { t: 'compare', cols: [
          { title: 'Brain', items: [
            'Restless, confused, headache',
            'Nausea and vomiting',
            'Blurred or lost vision (glycine)',
            'Seizures and coma when the sodium is very low (below about `120 mmol/L`)',
          ] },
          { title: 'Heart and lungs', items: [
            'BP up and heart rate down, at first',
            'Then low BP',
            'Breathless, falling oxygen saturation (SpO2) (pulmonary oedema)',
          ] },
        ] },
        { t: 'steps', items: [
          '**Alert the surgeon** to finish quickly, stop irrigation and control bleeding. Call consultant.',
          '**Give oxygen.** Check sodium and haemoglobin (Hb) immediately on blood gas.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Consultant directs treatment, often in high dependency or intensive care', items: [
          '**Restrict IV fluid** but replace blood losses. Furosemide for overload.',
          '**Seizures:** airway support and benzodiazepine. Use `3%` saline for severe hyponatraemia with seizures or coma.',
        ] },
        { t: 'h', text: 'Hidden bleeding' },
        { t: 'list', items: [
          '**Irrigation dilutes blood:** check gas Hb during long or bloody resections.',
          '**Monitor pulse and BP:** beta-blockers mask tachycardia. Avoid attributing hypotension automatically to spinal.',
        ] },
        { t: 'h', text: 'Obturator jerk and perforation' },
        { t: 'p', text: 'For side-wall tumours discuss GA with full muscle relaxation or obturator nerve block with your consultant.' },
        { t: 'details', title: 'Why the thigh jerks', blocks: [
          { t: 'p', text: 'Diathermy directly stimulates the adjacent obturator nerve beyond the spinal block. Forceful thigh adduction can drive the resectoscope through the bladder.' },
        ] },
        { t: 'callout', kind: 'stop', title: 'Suspected perforation – alert surgeon and consultant', items: [
          '**Awake:** sudden lower abdominal or shoulder tip pain, nausea.',
          '**GA:** abdominal distension, BP changes or absent irrigation return.',
        ] },
        { t: 'h', text: 'Lithotomy' },
        { t: 'list', items: [
          '**Two people:** raise legs together into stirrups. Lower slowly together as pooling can drop BP, particularly after spinal.',
          '**Pad outer knees:** common peroneal compression causes foot drop.',
          '**Warm patient and irrigant:** room-temperature fluid rapidly cools older patients.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Sepsis from infected urine', text: 'Rigors, fever or hypotension during or after TURP or ureteroscopy? Alert consultant early for blood cultures, antibiotics and fluids.' },
        { t: 'h', text: 'Pain relief' },
        { t: 'list', items: [
          '**TURP or TURBT:** usually mild pain relieved by paracetamol. Catheter spasm can hurt.',
          '**Stent loin or bladder pain:** consultant may combine paracetamol, anti-inflammatory if renal function permits and small opioid dose.',
        ] },
        { t: 'quiz', id: 'cases-urology-q', items: [
          {
            q: "After `50 min` of TURP under spinal, a restless, confused patient has pulse `48`, BP `175/95`. Likely cause?",
            options: [
              'Anxiety: give midazolam',
              'TURP syndrome: tell the surgeon, call your consultant and check the sodium',
              'A high spinal',
              'Pain from a block that is wearing off',
            ],
            answer: 1,
            explain: "Confusion with a high BP and a slow heart late in a long resection is TURP syndrome until proven otherwise. Sedating him hides the best warning sign you have. Stop the cause (the surgeon finishes and stops irrigating), call, and check the sodium on a blood gas.",
          },
          {
            q: "A tumour on the side wall of the bladder is to be resected, and the patient has a good spinal. Why might your consultant still choose a GA with a muscle relaxant?",
            options: [
              'The spinal does not stop diathermy stimulating the obturator nerve, so the leg may jerk',
              'TURBT is too painful for a spinal',
              'Spinals cause TURP syndrome',
              'To shorten the operation',
            ],
            answer: 0,
            explain: 'Diathermy directly stimulates the obturator nerve beyond spinal blockade. Relaxation or obturator block prevents thigh contraction that could perforate the bladder.',
          },
          {
            q: "Lowering the legs after TURP under spinal drops BP from `120/70` to `80/45`. Why?",
            options: [
              'Blood pools in the legs, whose vessels the spinal has relaxed',
              'The spinal has suddenly risen',
              'An allergic reaction to the irrigation fluid',
              'It is normal and needs nothing',
            ],
            answer: 0,
            explain: 'Elevation increases venous return. Lowering promotes pooling in dilated leg vessels after spinal. Lower slowly, monitor BP and give phenylephrine or ephedrine as directed, plus fluid or blood for losses.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Helping with a spinal', href: '#/learn/regional/spinal-help' },
          { text: 'Low BP after a spinal', href: '../../spinal/#ts-hypotension' },
          { text: 'Temperature and positioning', href: '#/learn/maintenance/temperature-positioning' },
          { text: 'High spinal', href: '#/crisis/high-spinal' },
          { text: 'Spinal anaesthesia', href: '../../spinal/' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ gynae-breast
    {
      id: 'gynae-breast',
      title: 'Gynaecology and breast day surgery',
      level: 'beyond',
      summary: 'Short GAs for hysteroscopy and D&C, steep head-down laparoscopy, a high risk of sickness, and blocks for breast surgery.',
      blocks: [
        { t: 'key', items: [
          '**Pregnancy possible?** Test before surgery, unless operating for the pregnancy itself.',
          '**Ruptured ectopic pregnancy:** call your consultant immediately for suspected internal bleeding.',
          '**Prevent postoperative nausea and vomiting (PONV):** young women having these operations are high risk.',
          '**Plan general anaesthesia (GA):** laryngeal mask (LMA) for many short cases, tube for laparoscopy.',
        ] },
        { t: 'table', head: ['Operation', 'Usual anaesthetic', 'Watch for'], rows: [
          [
            'Hysteroscopy, D&C, evacuation of retained products of conception',
            'GA with an LMA',
            'Slow heart on cervical dilation; fluid absorption; perforation',
          ],
          ['Laparoscopic gynaecology', 'GA with a tube and relaxant', 'Steep head down; PONV; bleeding'],
          ['Breast lump or wide local excision', 'GA with an LMA', 'PONV; blue dye'],
          [
            'Mastectomy, axillary clearance',
            'GA (LMA or tube) ± a block',
            'Pain; no relaxant during the axilla if the surgeon asks',
          ],
        ] },
        { t: 'h', text: 'Hysteroscopy and dilatation and curettage (D&C)' },
        { t: 'list', items: [
          '**Brief, most stimulating initially:** watch ECG during cervical dilation for abrupt bradycardia. Have atropine ready.',
          '**Evacuation:** surgeon may request oxytocin for uterine contraction. Consultant doses. Give slowly to avoid hypotension and tachycardia.',
          '**Hysteroscopy:** track fluid deficit. In healthy patients surgeons usually stop at about `1000 mL` glycine or `2500 mL` saline absorbed.',
          '**Older or sicker:** stop earlier. In all patients check sodium for confusion, breathlessness or nausea after prolonged hysteroscopy.',
        ] },
        { t: 'details', title: 'Why track the deficit?', blocks: [
          { t: 'p', text: 'Fluid distending the uterus can enter the circulation as in transurethral prostate resection.' },
        ] },
        { t: 'h', text: 'Steep head down' },
        { t: 'list', items: [
          '**Prevent sliding:** check non-slip mattress or supports. Pad and secure arms.',
          '**After tilt:** check for high airway pressure and right main bronchus intubation. Check capnography and bilateral air entry.',
          '**Long cases:** expect facial and airway swelling. Consultant may check cuff leak before extubation.',
          '**Abdominal gas:** see [laparoscopic abdominal surgery](#/learn/cases/laparoscopic).',
        ] },
        { t: 'h', text: 'Preventing PONV' },
        { t: 'list', items: [
          '**Risk:** [Apfel score](#/tools/apfel) often `3–4` for female, non-smoker, previous PONV or motion sickness, postoperative opioids.',
          '**Combine** dexamethasone `4 mg` or `8 mg` IV at induction and ondansetron `4 mg` or `8 mg` IV near completion.',
          '**Discuss** propofol total intravenous anaesthesia (TIVA) and avoiding nitrous oxide. Spare opioids with paracetamol, anti-inflammatory and local anaesthetic.',
        ] },
        { t: 'drugs', ids: ['dexamethasone', 'ondansetron'], title: 'PONV prevention' },
        { t: 'h', text: 'Breast surgery' },
        { t: 'list', items: [
          '**Cancer anxiety:** take time to explain kindly.',
          '**Arm board:** limit to `90°` to protect brachial plexus. After axillary clearance prefer opposite arm for cannulas and pressure cuff.',
          '**Mastectomy or axillary surgery:** consultant selects [chest wall blocks](../../truncal/chest-wall/) (pectoral nerve, serratus anterior plane or paravertebral).',
          '**Axillary dissection:** surgeon may request no relaxant to observe nerve twitching.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Sentinel node blue dye', text: 'Transient false low oxygen saturation (SpO2) and blue-green urine can occur. Exclude real desaturation and rare anaphylaxis, sometimes delayed `15–30 min`.' },
        { t: 'callout', kind: 'stop', title: 'Ruptured ectopic pregnancy', items: [
          '**Suspect abdominal bleeding:** abdominal pain, low blood pressure (BP) and positive pregnancy test.',
          '**Prepare** two large cannulas, crossmatch and blood en route.',
          '**Consultant-led rapid sequence induction:** surgeon scrubbed and ready beforehand because BP may collapse.',
        ] },
        { t: 'crisis', id: 'haemorrhage' },
        { t: 'quiz', id: 'cases-gynae-breast-q', items: [
          {
            q: "During sentinel node biopsy SpO2 reads `89%`, `10 min` after blue dye. First action?",
            options: [
              'Ignore it: blue dye makes the SpO2 read low',
              'Check the patient and the oxygen supply as for any desaturation (airway, breathing, capnograph, BP, skin) and tell your consultant',
              'Give adrenaline',
              'Change the probe to another finger and carry on',
            ],
            answer: 1,
            explain: 'Assess the whole patient before attributing desaturation to dye. Exclude displaced airway, low inspired oxygen, bronchospasm and anaphylaxis, including delayed reactions to the dye itself.',
          },
          {
            q: "A 30-year-old non-smoking woman with motion sickness needs opioids after laparoscopic ovarian cystectomy. How would you prevent PONV?",
            options: [
              'Nothing now: treat it in PACU if it happens',
              'Her Apfel score is 4: plan two or more antiemetics with your consultant, and spare opioids where possible',
              'Ondansetron alone is enough',
              'Avoid all opioids, even if she is in severe pain',
            ],
            answer: 1,
            explain: 'All four risk factors apply. Combine different classes (dexamethasone at induction, ondansetron near completion). Your consultant may add TIVA. Ensure adequate analgesia.',
          },
          {
            q: "Heart rate falls from `80` to `42` during cervical dilation. First action?",
            options: [
              'Tell the surgeon and ask them to pause; give atropine if it does not recover, and call your consultant',
              'Start chest compressions',
              'Give a fluid bolus',
              'Deepen the anaesthetic with propofol',
            ],
            answer: 0,
            explain: 'Pausing dilation usually reverses vagal bradycardia. If it persists, give atropine `0.3–0.6 mg` IV.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Laparoscopic abdominal surgery', href: '#/learn/cases/laparoscopic' },
          { text: 'Nausea and vomiting', href: '#/learn/pacu/ponv' },
          { text: 'Pregnancy basics', href: '#/learn/patients/pregnancy' },
          { text: 'PONV risk (Apfel score)', href: '#/tools/apfel' },
          { text: 'Chest wall blocks', href: '../../truncal/chest-wall/' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ ent-thyroid
    {
      id: 'ent-thyroid',
      title: 'Shared airway: ENT and thyroid',
      level: 'beyond',
      summary: 'Tonsillectomy, thyroidectomy and nasal surgery: sharing the airway with the surgeon, bleeding, neck haematoma and throat packs.',
      blocks: [
        { t: 'key', items: [
          '**Shared airway:** agree who stops surgery and how to regain access under drapes.',
          '**Bleeding tonsil:** call senior immediately. Expect hidden loss, full stomach and difficult view.',
          '**Neck haematoma:** airway obstruction can develop within hours. Call for help and get wound opened urgently.',
          '**Waking:** consultant plans extubation to minimise coughing and straining that can restart bleeding.',
        ] },
        { t: 'p', text: 'Common choices include a preformed (RAE) tube or reinforced laryngeal mask (LMA).' },
        { t: 'table', head: ['Operation', 'Airway', 'Watch for'], rows: [
          ['Tonsillectomy', 'RAE tube or reinforced LMA', 'The gag kinks the tube; bleeding; PONV; pain'],
          [
            'Thyroidectomy',
            'Tracheal tube, sometimes a nerve-monitoring tube',
            'No more relaxant after intubation if the nerves are monitored; neck haematoma',
          ],
          [
            'Nasal and sinus surgery',
            'Oral RAE tube or reinforced LMA',
            'Throat pack; vasoconstrictors; blood in the stomach',
          ],
          [
            'Microlaryngoscopy',
            'Small tube, sometimes jet ventilation',
            'Short and very stimulating; laryngospasm; the consultant leads',
          ],
        ], caption: 'PONV: postoperative nausea and vomiting.' },
        { t: 'h', text: 'Before draping' },
        { t: 'list', items: [
          '**Tape tube securely.** Tape and pad eyes, especially for nasal or sinus surgery.',
          '**Table turning away:** extend circuit and locate every connection.',
          '**After every head, gag or table movement:** check capnography and airway pressure.',
        ] },
        { t: 'h', text: 'Tonsillectomy' },
        { t: 'list', items: [
          '**Opening mouth gag:** flat capnograph or high pressure suggests kinking or displacement. Request immediate gag release.',
          '**Finish:** suction throat under direct vision. Wake lateral or sitting per consultant.',
          '**Severe pain for a week or longer:** consultant usually combines regular paracetamol, anti-inflammatory and dexamethasone (also reduces nausea).',
          '**Opioids:** small cautious doses, especially with obstructive sleep apnoea.',
        ] },
        { t: 'callout', kind: 'stop', title: 'Bleeding tonsil', items: [
          '**Primary:** within hours. **Secondary:** `5–10 days`, often with infection. Children become hypotensive late.',
          '**Swallowed blood:** resuscitate first. Large cannula, haemoglobin, crossmatch, clotting, fluid or blood.',
          '**Prepare two suctions** for consultant-led rapid sequence induction (RSI).',
        ] },
        { t: 'h', text: 'Thyroidectomy' },
        { t: 'list', items: [
          '**Check thyroid control.** Report abnormal function, stridor or retrosternal goitre to your consultant for airway planning.',
          '**Confirm monitoring plan:** recurrent laryngeal nerve stimulation requires avoiding further relaxant after intubation.',
          '**After extubation:** call for help with hoarseness (possible unilateral nerve injury) or stridor (possibly bilateral).',
          '**After total thyroidectomy:** tingling lips or fingers and cramps at `1–2 days` suggest hypocalcaemia from bruised or removed parathyroids.',
        ] },
        { t: 'callout', kind: 'stop', title: 'Neck haematoma', items: [
          '**Keep clip removers or stitch cutters bedside.** Look for neck swelling, pain, pressure, noisy breathing or difficulty swallowing.',
          '**Call, sit upright and give oxygen.** Open wound using SCOOP (skin exposure, cut sutures, open skin, open muscles, pack wound).',
        ] },
        { t: 'crisis', id: 'neck-haematoma' },
        { t: 'h', text: 'Nasal surgery' },
        { t: 'list', items: [
          '**Announce “throat pack in”.** Record on chart and board.',
          '**Confirm and record “throat pack out”** before waking and extubation. Retained packs obstruct the airway.',
          '**Topical or injected adrenaline or cocaine:** watch for tachycardia, hypertension and arrhythmias.',
          '**Improve visibility:** head up. Keep blood pressure (BP) steady at consultant target and avoid hypertension.',
          '**Warn patients** to expect nasal packing and mouth breathing. Swallowed blood causes PONV.',
        ] },
        { t: 'details', title: 'Why watch the gag?', blocks: [
          { t: 'p', text: 'The gag holds the tongue and airway device aside. Opening it can compress or shift the device out of sight.' },
        ] },
        { t: 'quiz', id: 'cases-ent-q', items: [
          {
            q: "Opening the tonsillectomy gag flattens capnography and raises peak airway pressure to `40 cmH2O`. What comes first?",
            options: [
              'Give more muscle relaxant',
              'Ask the surgeon to release the gag, and check the tube',
              'Increase the tidal volume',
              'Give salbutamol for bronchospasm',
            ],
            answer: 1,
            explain: 'Gag compression or kinking is most likely. Release and reposition to restore the trace. If it stays flat, suspect displacement or blockage and call for help.',
          },
          {
            q: "Three hours after a thyroidectomy, a PACU nurse calls you: the neck is swollen and the patient's breathing is noisy. What do you do?",
            options: [
              'Arrange a CT scan of the neck',
              'Call for help, sit her up, give oxygen and get the wound opened (SCOOP)',
              'Give IV dexamethasone and watch',
              'Sedate her to stop her straining',
            ],
            answer: 1,
            explain: 'Haematoma compresses the airway and causes laryngeal swelling. Decompress immediately per [neck haematoma card](#/crisis/neck-haematoma) without waiting for imaging or surgeon arrival.',
          },
          {
            q: "What must you confirm before waking and extubating after nasal surgery?",
            options: [
              'The throat pack has been removed',
              'The nasal packs have been removed',
              'The systolic BP is below `100 mmHg`',
              'The patient has had naloxone',
            ],
            answer: 0,
            explain: 'Retained throat packs can obstruct after extubation. Announce and document “throat pack out”. Nasal packs usually remain.',
          },
          {
            q: "Why is anaesthesia for tonsillar bleeding dangerous?",
            options: [
              'The stomach is full of swallowed blood',
              'The blood loss is easy to underestimate',
              'Blood can hide the view at laryngoscopy',
              'Suxamethonium cannot be used after a tonsillectomy',
            ],
            answer: [0, 1, 2],
            explain: 'Resuscitate before senior-led RSI with two suctions. Suxamethonium remains an option.',
          },
        ] },
        { t: 'links', items: [
          { text: 'The difficult airway', href: '#/learn/induction/difficult-airway' },
          { text: 'Rapid sequence induction', href: '#/learn/induction/rsi' },
          { text: 'Problems on waking', href: '#/learn/emergence/emergence-problems' },
          { text: 'Neck haematoma', href: '#/crisis/neck-haematoma' },
          { text: 'Laryngospasm', href: '#/crisis/laryngospasm' },
          { text: 'Airway resources', href: '../../airway.html' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ eye-ortho-day
    {
      id: 'eye-ortho-day',
      title: 'Eye and limb day cases',
      level: 'beyond',
      summary: 'Cataracts under monitored anaesthesia care, ankle and wrist fixation with blocks, rebound pain and going home.',
      blocks: [
        { t: 'key', items: [
          '**Cataracts:** usually topical or sub-Tenon’s local anaesthetic with monitored anaesthesia care (MAC), often without sedation.',
          '**Limb fixation:** plan a block with light sedation or general anaesthesia (GA) with laryngeal mask (LMA).',
          '**Before discharge:** prevent rebound pain, protect the numb limb and give Epic post-block instructions.',
        ] },
        { t: 'h', text: 'Cataract and other eye cases' },
        { t: 'list', items: [
          '**At premed:** can they lie flat and still `30–45 min`, follow instructions, talk and suppress coughing?',
          '**Alert consultant early** for limiting back pain, breathlessness, tremor, confusion or claustrophobia. Blood thinners usually continue for topical or sub-Tenon’s cataracts.',
          '**Monitor** ECG, oxygen saturation (SpO2) and blood pressure (BP). Flow air or oxygen under drapes for comfort.',
          '**Agree a signal** to speak or cough (raise hand or squeeze).',
          '**Ask senior before drawing up sedation.** Use minimal doses as drowsy patients may startle and move.',
          '**Oculocardiac reflex:** bradycardia with eye pressure or muscle traction? Ask surgeon to stop. Give atropine if persistent.',
        ] },
        { t: 'callout', kind: 'local', title: 'Post-anaesthesia care unit (PACU) discharge', items: [
          '**Fast track** before `30 min` requires primary anaesthetist approval. Only stable MAC eye patients receiving no medication during procedure qualify.',
          '**Nurse-led discharge:** exclude ASA III except after cataract surgery.',
        ] },
        { t: 'h', text: 'Ankle and wrist open reduction and internal fixation (ORIF)' },
        { t: 'table', head: ['Operation', 'Usual anaesthetic', 'Block'], rows: [
          ['Ankle ORIF', 'GA with an LMA, or a spinal', 'Popliteal sciatic ± saphenous'],
          [
            'Wrist (distal radius) ORIF',
            'GA with an LMA, or the block alone',
            'Brachial plexus (supraclavicular, infraclavicular or axillary)',
          ],
          ['Hand surgery', 'Local by the surgeon, a block, or GA', 'Brachial plexus or wrist block'],
        ], caption: 'Your consultant chooses the block.' },
        { t: 'callout', kind: 'warn', title: 'Compartment syndrome', text: 'Discuss high-risk fractures (tibial shaft, crushed forearm) with surgeon before blocking. Dense blocks can mask warning pain.' },
        { t: 'details', title: 'Worked ankle handover', blocks: [
          { t: 'p', text: 'Man aged `30`, ASA II (smoker, body mass index `33`), ankle ORIF under GA with popliteal sciatic block. See [handover to PACU](#/learn/emergence/handover).' },
        ] },
        { t: 'script', title: 'Handing over a block', lines: [
          'Popliteal sciatic block at 09:10 under ultrasound, ropivacaine `100 mg` in total, no problems.',
          'The foot will be numb and weak until about tomorrow morning. Please protect the heel and keep the leg up.',
          'He has had paracetamol and parecoxib: please start regular oral painkillers before the block wears off.',
          'Post-block instructions are in Epic, and the acute pain service (APS) referral is done.',
        ] },
        { t: 'h', text: 'Rebound pain' },
        { t: 'p', text: 'Severe pain may start abruptly as sensation returns, often overnight (`8–24 h` after block). Younger patients and bone surgery carry greater risk.' },
        { t: 'list', items: [
          '**Start regular paracetamol** and anti-inflammatory if safe before block wears off. Add opioid for breakthrough pain.',
          '**Tell patients:** “Take painkillers before bed tonight even if you’re still numb.”',
          '**Consultant may prolong block** with IV dexamethasone in theatre.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Protect numb limbs', items: [
          '**Use sling**, avoid weight-bearing on numb legs and heat packs. Pad heel and elbow.',
          '**Delayed recovery beyond written timeframe or new weakness or numbness:** contact hospital as instructed for acute pain service review.',
        ] },
        { t: 'h', text: 'Going home' },
        { t: 'list', items: [
          '**Arrange escort home** and responsible adult overnight. Give [written return advice](#/learn/pacu/day-surgery).',
          '**After GA or sedation:** no driving, machinery or signing legal documents for `24 h`. Never drive with numb limbs.',
        ] },
        { t: 'quiz', id: 'cases-eye-day-q', items: [
          {
            q: "Who qualifies for PACU fast track before `30 min`?",
            options: [
              'A stable cataract patient under topical anaesthesia who had no drugs during the procedure, if the primary anaesthetist agrees',
              'A cataract patient who had midazolam `1 mg`',
              'A patient after an ankle ORIF under GA and a block who feels well',
              'Any ASA 1 patient after an LMA',
            ],
            answer: 0,
            explain: 'Primary anaesthetist approval requires stable MAC eye surgery without procedural medication. Others need monitoring for at least `30 min` after GA or regional anaesthesia.',
          },
          {
            q: "Eye muscle traction drops heart rate from `70` to `40` during surgery. What do you do first?",
            options: [
              'Ask the surgeon to stop pulling, then give atropine if the heart rate does not recover',
              'Start chest compressions',
              'Give a fluid bolus',
              'Deepen the anaesthetic with propofol',
            ],
            answer: 0,
            explain: 'Eye pressure or traction triggers vagal slowing (oculocardiac reflex). Alert consultant. Removing stimulation usually works. Give atropine `0.3–0.6 mg` IV if persistent.',
          },
          {
            q: "A 35-year-old goes home after wrist ORIF with brachial plexus block. Key advice for tonight?",
            options: [
              'Take your painkillers before bed, even though the arm is numb',
              'Wait until the pain is bad before taking anything',
              'Use a hot water bottle to bring the feeling back',
              'Take the sling off so the arm can move freely',
            ],
            answer: 0,
            explain: 'Starting regular analgesia early limits overnight rebound pain when sensation returns. Use a sling and avoid heat because numb arms cannot detect burns or unsafe positioning.',
          },
        ] },
        { t: 'scenario', id: 'last-block' },
        { t: 'links', items: [
          { text: 'Eye cases', href: '#/learn/sedation/eye-cases' },
          { text: 'After a nerve block or spinal', href: '#/learn/pain-aps/after-blocks' },
          { text: 'Discharge from PACU', href: '#/learn/pacu/discharge' },
          { text: 'Foot and ankle blocks', href: '../../lower-limb/foot-ankle/' },
          { text: 'Brachial plexus', href: '../../brachial-plexus/' },
          { text: 'PACU handover builder', href: '#/tools/handover' },
        ] },
      ],
    },
  ],
};
