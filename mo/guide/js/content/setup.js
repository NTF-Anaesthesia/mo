export default {
  id: 'setup',
  title: 'Setting up OT',
  group: 'workflow',
  summary: 'Machine, medicines, monitoring, airway equipment, lines and pumps.',
  topics: [
    {
      id: 'machine',
      title: 'Machine check and theatre setup',
      level: 'core',
      summary: 'Prepare theatre for the list and repeat the patient checks between cases.',
      blocks: [
        {
          t: 'key',
          items: [
            'Arrive `20–30 min` before the `8.30 am` start to prepare theatre, see the patient and insert the drip.',
            'Never use an unchecked machine. Complete the manual checks after self-test.',
            'Keep a self-inflating bag and independent oxygen in every theatre.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Before emergency handover',
          items: [
            'At NTFGH we check the machine and prepare [emergency drugs](#/learn/setup/trolley) before the `8.30 am` handover.',
          ],
        },
        {
          t: 'check',
          id: 'setup-machine-list',
          title: 'Full check before each list',
          items: [
            'Connect mains, switch on and follow self-test prompts. Practise with a senior or anaesthetic unit nurse in week one.',
            'Tug gas hoses. Check pipelines near `4 bar` (`400 kPa`). Open backup oxygen cylinder, check contents and close.',
            'Check smooth flows, oxygen analyser near `21%` on air and `100%` on oxygen, and hypoxic guard with nitrous oxide.',
            'Vaporiser seated, locked, filled between marks, port sealed and dial moving freely. Request desflurane separately.',
            'Leak test on disconnected circuit. Close adjustable pressure-limiting (APL) valve, occlude patient end and fill bag with oxygen flush. Squeeze to `30 cmH2O`. Pressure holds for `10 s` and falls when APL opens.',
            'Perform the two-bag test below. Stop fresh gas and cycle each vaporiser on then off. Bags retain volume.',
            'Check carbon dioxide (CO2) absorbent. Replace if mostly changed. Colour can revert overnight.',
            'High-pressure and disconnection alarms enabled. Scavenging working. Backup bag, mask and full portable oxygen cylinder present.',
          ],
        },
        {
          t: 'check',
          id: 'setup-ot-check',
          title: 'Before each patient',
          items: [
            'Match Epic chart to list. Confirm operation, side, allergies, weight, fasting, consent and premed plan.',
            'Agree technique, airway, drugs, lines, monitoring and destination with your consultant.',
            'Two-bag test through fresh filter and catheter mount with test lung attached. Hand ventilate. Both bags move, valves cycle and APL works. Switch to ventilator and check inflation and readings.',
            'Check vaporiser level and patient-specific ventilator settings.',
            'Occlude suction tubing. Gauge rises promptly. Attach Yankauer within reach.',
            '[Airway kit](#/learn/setup/airway-kit), spare sizes and primed intravenous (IV) set ready. Locate difficult airway trolley and confirm how to call help.',
            '[Monitors](#/learn/setup/monitoring) connected, trays checked and extra equipment powered.',
          ],
        },
        {
          t: 'details',
          title: 'Extra equipment to arrange at premed',
          blocks: [
            {
              t: 'list',
              items: [
                '[Infusion pumps and brain monitoring](#/learn/setup/tiva-eeg) for total IV anaesthesia.',
                'Block or spinal trolley and ultrasound for regional anaesthesia.',
                'Insertion set and transducer for invasive lines. Arrange warming for blood or large volumes.',
                'Video laryngoscope and difficult airway trolley for anticipated difficulty. Confirm any intensive care or high dependency bed.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Inspired CO2 above zero',
          text: 'Rising capnograph baseline suggests rebreathing (exhausted absorbent or sticking valve). Tell consultant, increase fresh gas flow above minute ventilation and replace absorbent.',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'If the machine fails mid-case',
          items: [
            '**Call immediately** and state the problem.',
            '**Cannot ventilate and no fix within seconds?** Remove circuit, filter, angle piece and catheter mount.',
            '**Ventilate directly** at tube connector using self-inflating bag and portable oxygen.',
            '**Oxygen alarm or low inspired oxygen** — open backup cylinder.',
            '**Low inspired oxygen despite normal pipeline pressure** — suspect wrong gas. Open cylinder and disconnect oxygen hose at wall.',
            '**Alert consultant for IV anaesthesia** — without vapour the patient lightens within minutes.',
          ],
        },
        { t: 'crisis', id: 'equipment-failure' },
        {
          t: 'quiz',
          id: 'setup-machine-q',
          items: [
            {
              q: 'Why repeat the two-bag test after changing the filter?',
              options: ['To check flow both ways', 'To measure oxygen purity', 'To calibrate the ventilator'],
              answer: 0,
              explain: 'A blocked filter can still pass a pressure leak test.',
            },
            {
              q: 'Pipeline oxygen pressure falls to zero. What comes first?',
              options: ['Increase fresh gas flow', 'Call for help and open backup oxygen', 'Wait for engineering'],
              answer: 1,
              explain: 'Watch inspired oxygen. Higher flow cannot restore a lost supply.',
            },
          ],
        },
      ],
    },
    {
      id: 'trolley',
      title: 'Drug trolley and E-drugs',
      level: 'core',
      summary: 'Find supplies quickly and separate emergency drugs from the case tray.',
      blocks: [
        {
          t: 'key',
          items: [
            'Learn all five drawers before an emergency.',
            'Keep emergency drugs (E-drugs) on a separate side tray within reach.',
            'Agree the case tray with your consultant before drawing up.',
          ],
        },
        {
          t: 'table',
          rowHead: true,
          head: ['Drawer', 'Contents'],
          caption: 'The anaesthetic drug trolley at NTFGH',
          rows: [
            ['Top', 'Propofol, antiemetics, reversal agents'],
            ['Second', 'Antibiotics, lignocaine `1%`, **high-alert** blood pressure “uppers and downers”'],
            ['Third', 'Potassium chloride (KCl) `10 mmol` (**high-alert**), salbutamol, paracetamol'],
            [
              'Fourth',
              'Intravenous (IV) tubing, 3-way taps, `50 mL` syringes for total intravenous anaesthesia (TIVA)',
            ],
            ['Bottom', 'Bair Hugger, tourniquet, trays, sevoflurane refill'],
          ],
        },
        { t: 'figure', id: 'drug-drawers', caption: 'NTFGH trolley layout' },
        { t: 'p', text: 'Practise [finding drugs quickly](#/practice/drawers).' },
        {
          t: 'callout',
          kind: 'local',
          title: 'At NTFGH',
          items: [
            'On elective lists set out vials only. Draw up when needed or when your consultant asks. In emergency theatre prepare before handover. Ask if unsure about drugs or strengths.',
          ],
        },
        {
          t: 'table',
          rowHead: true,
          head: ['Drug', 'What it does and when'],
          rows: [
            [
              'Phenylephrine',
              'Alpha agonist constricts vessels and may slow pulse. Hypotension with normal or fast pulse, e.g. after spinal.',
            ],
            [
              'Ephedrine',
              'Alpha and beta agonist constricts vessels and accelerates heart. Hypotension with slow or normal pulse.',
            ],
            ['Atropine', 'Anticholinergic blocks vagal slowing. For bradycardia or with neostigmine at reversal.'],
            [
              'Adrenaline',
              'Strong cardiac and vascular effects. Anaphylaxis, cardiac arrest or severe refractory hypotension. Include when requested.',
            ],
          ],
        },
        { t: 'drugs', ids: ['phenylephrine', 'ephedrine', 'atropine', 'adrenaline'], title: 'E-drug doses' },
        {
          t: 'callout',
          kind: 'warn',
          title: 'If blood pressure or heart rate falls',
          items: ['If your consultant is absent, call first. They decide the drug and dose.'],
        },
        {
          t: 'check',
          id: 'setup-trolley-check',
          title: 'Case tray',
          items: [
            'Confirm induction agent, opioid, relaxant if intubating, antiemetics, analgesia and surgical antibiotic.',
            'Read each ampoule, draw up one drug at a time and [label immediately](#/learn/start/drug-safety).',
            'Read high-alert or unfamiliar medicines aloud with a second person. Check look-alike ampoules.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Drawing up safely',
          items: [
            'Discard any unlabelled syringe. Never bolus potassium chloride. Give only as a dilute slow infusion prescribed by your consultant.',
          ],
        },
        {
          t: 'details',
          title: 'How we prepare common intravenous drugs',
          blocks: [
            {
              t: 'table',
              rowHead: true,
              head: ['Drug', 'Preparation', 'Strength'],
              caption: 'How the department draws up common drugs',
              rows: [
                ['Propofol', 'Neat', '`10 mg/mL`'],
                ['Fentanyl', 'Neat', '`50 mcg/mL`'],
                ['Morphine', '`10 mg` to `10 mL` with saline', '`1 mg/mL`'],
                ['Ketamine', '`100 mg` to `10 mL` with saline', '`10 mg/mL`'],
                ['Midazolam', 'Neat `5 mg` in `5 mL`. Dilute stronger preparations.', '`1 mg/mL`'],
                ['Rocuronium', 'Neat', '`10 mg/mL`'],
                ['Atracurium', 'Neat', '`10 mg/mL`'],
                ['Suxamethonium', 'Neat', '`50 mg/mL`'],
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Reduce waste',
          text: 'Prepare only likely drugs. Open syringes, tubing and equipment when needed. Discard unused preparations after each case. [Recycling](#/learn/start/good-practice)',
        },
        {
          t: 'quiz',
          id: 'setup-trolley-q',
          items: [
            {
              q: 'Where are the `50 mL` syringes for infusions?',
              options: ['Top drawer', 'Fourth drawer', 'Bottom drawer'],
              answer: 1,
              explain: 'The fourth drawer also holds tubing and three-way taps.',
            },
            {
              q: 'An unlabelled syringe lies beside an empty ampoule. What do you do?',
              options: ['Label it from the ampoule', 'Identify it by colour', 'Discard it'],
              answer: 2,
              explain: 'The ampoule cannot prove what is in the syringe.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { text: 'How to draw up (flashcards)', href: '#/practice/cards/dilutions' },
            { text: 'Unit conversion: percent, ratio and mg/mL', href: '#/tools/convert' },
          ],
        },
      ],
    },
    {
      id: 'monitoring',
      title: 'Monitoring and alarms',
      level: 'core',
      summary: 'Attach monitors, interpret readings and respond to alarms.',
      blocks: [
        {
          t: 'key',
          items: [
            'Stay with the patient. Compare readings with chest movement, colour and the surgical field.',
            'Record baseline saturation, electrocardiogram (ECG) and blood pressure before drugs.',
            'Sample from the first mask breath. Check the patient first whenever an alarm sounds.',
          ],
        },
        { t: 'h', text: 'Putting them on' },
        {
          t: 'steps',
          items: [
            {
              title: 'Pulse oximeter first.',
              text: 'Choose warm unpolished finger opposite cuff. Painless, immediate saturation and pulse.',
            },
            {
              title: 'ECG.',
              text: 'Apply three or five labelled leads (RA right arm, LA left arm, LL left leg). Lead II for rhythm.',
            },
            {
              title: 'Blood pressure cuff.',
              text: 'Bladder should encircle most of arm. Avoid drip and fistula arms and, where possible, previous breast surgery with axillary clearance.',
            },
            { title: 'Baseline readings.', text: 'Document before induction.' },
            { title: 'Capnography.', text: 'Connect sampling line at patient-end filter.' },
            '**Additional monitors.** Before induction check temperature and apply brainwave (electroencephalogram, EEG) sensor for total intravenous anaesthesia (TIVA).',
            'Attach quantitative nerve stimulator before relaxant if possible. Insert core temperature probe after induction.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Alarm limits at NTFGH',
          items: [
            '**Before induction** enable audible alarms. Ask consultant to adjust defaults for baseline (e.g. usual saturation `92%`).',
            '**Pulse tone** — keep audible so everyone hears falling pitch with desaturation.',
            '**After patient check**, inspect monitor. Silence only once cause known. Never disable alarms.',
            '**Assume readings real** until verified. Feel pulse, inspect trace and repeat pressure.',
          ],
        },
        { t: 'h', text: 'What each one tells you' },
        {
          t: 'dl',
          items: [
            {
              term: 'ECG',
              def: 'Electrical rate, rhythm and ischaemia signs. Cannot confirm flow. Diathermy interferes.',
            },
            {
              term: 'Non-invasive blood pressure (NIBP)',
              def: 'Every `3–5 min`, more often around induction and after spinal. Small cuffs overread.',
            },
            {
              term: 'Pulse oximeter (SpO2)',
              def: 'Check saturation and pulse. A good pulse waveform (pleth) supports reliability. Saturation may lag `1 min`. Cold, motion, nail polish, carbon monoxide and methaemoglobin mislead. Darker skin may slightly overestimate low saturations.',
            },
            {
              term: 'Capnography (end-tidal carbon dioxide, EtCO2)',
              def: 'Ventilation, circulation and tube position. Usually `35–45 mmHg`. Sudden fall suggests circulatory failure.',
            },
            {
              term: 'Oxygen and agent analyser',
              def: 'Inspired and end-tidal oxygen and sevoflurane. Low inspired oxygen alarm. See [preoxygenation targets](#/learn/induction/ga-steps).',
            },
            {
              term: 'Airway pressure and volumes',
              def: 'Check peak airway pressure, tidal volume and leaks. Low pressure suggests disconnection or leak. High pressure suggests kink, bronchospasm, deep tube, coughing or straining.',
            },
            {
              term: 'Temperature',
              def: 'Cases over `30 min` need continuous or half-hourly monitoring. Keep core `>36 °C`.',
            },
          ],
        },
        {
          t: 'figure',
          id: 'capnography',
          caption:
            'Shark fin suggests obstruction. Sudden zero suggests disconnection, displacement or oesophageal tube. Rising baseline means rebreathing. Curare cleft suggests spontaneous effort against ventilation.',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'No sustained exhaled carbon dioxide (CO2) after intubation',
          items: [
            'Assume oesophageal placement even with chest movement or high saturation. Call your consultant immediately and prepare to remove the tube and mask ventilate. See [tube confirmation](#/learn/induction/intubation).',
          ],
        },
        {
          t: 'p',
          text: 'Use quantitative monitoring whenever you give a relaxant. See [train-of-four and reversal](#/learn/maintenance/nmb-reversal).',
        },
        { t: 'figure', id: 'tof', caption: 'Four twitches fade then disappear with deeper block.' },
        { t: 'scenario', id: 'desat-intubated' },
        {
          t: 'quiz',
          id: 'setup-monitoring-q',
          items: [
            {
              q: 'Before you give the induction drugs for a general anaesthetic, which should already be on and working?',
              options: [
                'Pulse oximeter',
                'ECG',
                'Blood pressure, with a baseline reading',
                'Capnography sampling at the circuit',
                'Temperature probe in the oesophagus',
              ],
              answer: [0, 1, 2, 3],
              explain:
                'Pulse oximetry, ECG and pressure establish baselines before drugs and show induction effects. Sampling from the first mask breath helps confirm a seal and monitor end-tidal oxygen during preoxygenation. Insert the oesophageal temperature probe after induction.',
            },
            {
              q: 'End-tidal CO2 suddenly falls from `38` to `10 mmHg` and blood pressure drops. What now?',
              options: [
                'Reduce ventilation',
                'Call for help and assess circulation and circuit',
                'Replace absorbent',
              ],
              answer: 1,
              explain: 'Pulmonary blood flow may have collapsed. A major leak can also cause a sudden fall.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { text: 'Intubation: confirming the tube', href: '#/learn/induction/intubation' },
            { text: 'When breathing or oxygen goes wrong', href: '#/learn/maintenance/intraop-problems' },
            { text: 'Muscle relaxants and monitoring', href: '#/learn/maintenance/nmb-reversal' },
            { text: 'Depth of anaesthesia', href: '#/learn/maintenance/vigilance-depth' },
            { text: 'Low oxygen saturation', href: '#/crisis/hypoxia' },
            { text: 'Hypotension', href: '#/crisis/hypotension' },
          ],
        },
      ],
    },
    {
      id: 'airway-kit',
      title: 'Airway kit and IV access',
      level: 'core',
      summary: 'Select airway devices, prime intravenous lines and set up warming and arterial monitoring.',
      blocks: [
        {
          t: 'key',
          items: [
            'Keep suction, mask, oral airway, planned device and adjacent sizes within reach.',
            'Choose a short, wide intravenous (IV) cannula for fast flow.',
            'Trace each line to the patient before connecting anything.',
          ],
        },
        { t: 'h', text: 'Face masks and simple airways' },
        {
          t: 'list',
          items: [
            '**Clear mask** — bridge of nose to groove above chin. Avoid eye pressure. Watch misting and vomit.',
            '**Oropharyngeal (Guedel)** — deeply unconscious only. Lifts tongue. Size from front teeth to jaw angle.',
            '**Insert** upside down, rotating at back of mouth, or use tongue depressor.',
            '**Nasopharyngeal** — better tolerated during light anaesthesia or waking. Nostril to earlobe, usually women `6.0`, men `7.0`.',
            '**Lubricate** and advance straight back along nasal floor. Try opposite nostril for septal deviation or polyps.',
            '**Avoid** after skull base fracture or major facial injury. Poor clotting increases nosebleed risk.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          text: 'Light anaesthesia risks gagging, vomiting or laryngospasm with oral airways. If gagging, remove, support with jaw thrust and mask, and tell consultant.',
        },
        { t: 'h', text: 'Supraglottic airways' },
        { t: 'p', text: 'Check the printed weight range for each laryngeal mask airway (LMA) or i-gel.' },
        {
          t: 'table',
          rowHead: true,
          head: ['Size', 'LMA (Classic, Unique, Supreme)', 'i-gel'],
          caption: 'Adult supraglottic airway sizes by weight',
          rows: [
            ['`3`', '`30–50 kg`', '`30–60 kg`'],
            ['`4`', '`50–70 kg`', '`50–90 kg`'],
            ['`5`', '`70–100 kg`', 'over `90 kg`'],
          ],
        },
        {
          t: 'p',
          text: 'Test an inflatable cuff and deflate flat. Prepare lubricant, tape and bite block. See [insertion and leaks](#/learn/induction/mask-sga).',
        },
        { t: 'h', text: 'Intubation tray' },
        {
          t: 'list',
          items: [
            'Endotracheal tube usually `7.0 mm` internal diameter for women or `8.0 mm` for men. Have a smaller tube ready. Test and deflate cuff.',
            'Macintosh blade `3` or `4` for larger adults. Check light, spare handle and video laryngoscope. Keep bougie handy. Never let the stylet protrude.',
            '`10 mL` cuff syringe, tape or tie, bite block, lubricant, filter, catheter mount, stethoscope and Yankauer suction.',
          ],
        },
        {
          t: 'callout',
          kind: 'tip',
          title: 'The difficult airway trolley',
          text: 'In week one locate and inspect drawers with a senior in your theatres, emergency theatre and post-anaesthesia care unit (PACU). You may need to fetch it urgently.',
        },
        { t: 'h', text: 'Cannulas and flow' },
        {
          t: 'table',
          rowHead: true,
          head: ['Size', 'Colour', 'Flow (about)', 'Typical use'],
          caption: 'Gravity flow for clear fluids. Slower with blood, faster under pressure.',
          rows: [
            ['`22 G`', 'Blue', '`30 mL/min`', 'Small veins, drugs only'],
            ['`20 G`', 'Pink', '`60 mL/min`', 'Most day cases'],
            ['`18 G`', 'Green', '`100 mL/min`', 'Major surgery, blood'],
            ['`16 G`', 'Grey', '`200 mL/min`', 'Bleeding expected'],
            ['`14 G`', 'Orange', '`300 mL/min`', 'Major bleeding'],
          ],
        },
        { t: 'h', text: 'Setting up a drip' },
        {
          t: 'steps',
          items: [
            { title: 'Check the bag.', text: 'Right fluid, in date, clear, bag intact.' },
            { title: 'Spike it.', text: 'Close clamp, spike and half-fill drip chamber.' },
            { title: 'Prime.', text: 'Open slowly. Run fluid through, tapping bubbles from taps and ports.' },
            {
              title: 'Connect.',
              text: 'Flush three-way extension. Connect cannula then set. Confirm free flow without swelling. Secure with tape.',
            },
            { title: 'Label.', text: 'Mark drug infusion lines and drug administration tap.' },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Air in the line',
          items: [
            'Small bubbles rarely harm adults but can reach the brain through cardiac defects. Children tolerate little air.',
            'A pressure bag drives air into patients. Expel it first and never let pressurised bags run empty.',
          ],
        },
        { t: 'h', text: 'Warming' },
        {
          t: 'list',
          items: [
            '**Hotline** — warm blood, large volumes and fluids for long cases.',
            '**Bair Hugger** — clip forced-air hose into patient blanket (bottom trolley drawer). Never use bare hose under drapes. Direct heat burns.',
            '**Pressure bags** — `300 mmHg` for rapid fluids after air removal.',
          ],
        },
        { t: 'h', text: 'Helping with an arterial line' },
        { t: 'p', text: 'Your consultant decides and usually inserts the line.' },
        {
          t: 'steps',
          items: [
            {
              title: 'Flush bag.',
              text: 'Pressurise normal saline to `300 mmHg` for continuous patency flush (about `3 mL/h`).',
            },
            {
              title: 'Prime the transducer set.',
              text: 'Prime slowly without air. Bubbles and clots damp the trace.',
            },
            {
              title: 'Level.',
              text: 'With patient flat, mount at heart level in mid-axillary line, between fourth and fifth ribs (fourth intercostal space).',
            },
            { title: 'Zero.', text: 'Open transducer tap to air, zero monitor, reopen to patient.' },
            {
              title: 'Check the trace.',
              text: 'Sharp upstroke, descending dicrotic notch. Fast flush gives square wave, one or two bounces then normal trace.',
            },
            { title: 'Label it.', text: 'Mark line and three-way tap as arterial.' },
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Never inject into an arterial line',
          text: 'Arterial drugs risk spasm, thrombosis and finger or hand loss. If unsure, trace lines to patient first.',
        },
        {
          t: 'callout',
          kind: 'tip',
          text: 'Relevel after table height changes or tilting. `10 cm` below heart overreads by about `7 mmHg`. Above underreads.',
        },
        {
          t: 'quiz',
          id: 'setup-airway-q',
          items: [
            {
              q: 'Which LMA Supreme for a `62 kg` adult?',
              options: ['Size `3`', 'Size `4`', 'Size `5`'],
              answer: 1,
              explain: 'Size `4` covers `50–70 kg`. Keep adjacent sizes ready.',
            },
            {
              q: 'The table moves up. The transducer stays below the heart. What happens?',
              options: ['Pressure reads low', 'No change', 'Pressure reads high'],
              answer: 2,
              explain: 'Relevel the transducer to remove the extra hydrostatic pressure.',
            },
          ],
        },
      ],
    },
    {
      id: 'tiva-eeg',
      title: 'TIVA, TCI pumps and EEG',
      level: 'core',
      summary: 'Prepare pumps, protect delivery and interpret depth.',
      blocks: [
        {
          t: 'key',
          items: [
            'Total intravenous anaesthesia (TIVA) uses propofol with or without remifentanil.',
            'Complete target-controlled infusion (TCI) pump training before independent set-up.',
            'Check delivery throughout. There is no end-tidal vapour reading.',
            'We strongly recommend brainwave monitoring by electroencephalogram (EEG), especially during paralysis.',
          ],
        },
        {
          t: 'dl',
          items: [
            {
              term: 'TCI',
              def: 'Pump adjusts rates to reach and maintain selected plasma (blood) or effect-site (brain) concentration.',
            },
            {
              term: 'Model',
              def: 'Equations predict concentrations. Incorrect patient details cause dosing errors.',
            },
            {
              term: 'BIS',
              def: 'Bispectral index from forehead EEG (`0–100`). General anaesthesia target `40–60`.',
            },
            { term: 'SedLine', def: 'EEG patient state index (PSi) target `25–50` during general anaesthesia.' },
            {
              term: 'Burst suppression',
              def: 'Flat EEG intervals suggest excessive depth. Alert consultant, particularly in older patients.',
            },
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'At NTFGH',
          items: [
            '**Pumps** — Agilia (Fresenius Kabi) and B. Braun Space plus.',
            '**Models** — propofol Schnider (handbook Schneider) or Eleveld. Remifentanil Minto or Eleveld.',
            '**BIS or SedLine** guides dosing and helps prevent awareness.',
          ],
        },
        { t: 'h', text: 'Setting up TIVA' },
        {
          t: 'steps',
          items: [
            { title: 'Ask the plan.', text: 'Confirm drugs, strengths, models and targets with senior.' },
            '**Draw up.** Propofol `1%` (`10 mg/mL`) neat in `50 mL` syringe (fourth drawer).',
            'Remifentanil by TCI only. Dissolve in normal saline to `50 mL` at agreed strength.',
            '`1 mg` gives `20 mcg/mL`, `2 mg` gives `40 mcg/mL`. Label both syringes and lines.',
            '**Connect close to the patient.** Join dedicated set close to visible cannula. Fluid line anti-reflux valve prevents backflow.',
            'Drug line anti-siphon valves prevent gravity boluses.',
            {
              title: 'Set up the pump.',
              text: 'Match drug and syringe strength. Select model and target mode. Enter age, weight, height and sex accurately.',
            },
            { title: 'EEG sensor on.', text: 'Clean forehead. Apply sensor before induction for baseline.' },
            '**Watch it run.** Verify pump running, falling volume, no occlusion alarms, correct 3-way tap positions and no swelling.',
            'Prepare replacement before near-empty alarm.',
          ],
        },
        {
          t: 'p',
          text: '**Consultant sets targets** — handbook remifentanil `0.5–5 ng/mL`. Maintenance propofol about `2.5–4 mcg/mL` effect site, adjusted to EEG, less in older or frail patients.',
        },
        { t: 'drugs', ids: ['propofol', 'remifentanil'], title: 'TIVA drugs' },
        {
          t: 'callout',
          kind: 'stop',
          title: 'If the propofol stops, the patient wakes',
          items: [
            '**Check for** empty syringe, disconnection or swelling at the cannula.',
            '**After syringe changes**, recheck pump, line, cannula and infusion. A paused pump can leave a paralysed patient awake.',
            '**Alarm, stopped pump or rising index** — fix cause and tell consultant immediately.',
          ],
        },
        {
          t: 'details',
          title: 'Why the EEG number can mislead',
          blocks: [
            {
              t: 'list',
              items: [
                '**BIS above target** risks awareness. Below suggests excessive depth, hypotension and delayed waking.',
                '**Lag** of `15–30 s` or longer. Muscle activity, diathermy and ketamine can raise readings.',
                '**Correlate** with heart rate, blood pressure, movement, tears and raw EEG. Always examine patient.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'At the end of the case',
          items: [
            '**Analgesia** — consultant gives longer-acting cover before stopping remifentanil. Effect fades within minutes.',
            '**Disconnect TIVA lines at cannula hub first.** Never flush through attached lines.',
            '**Then flush cannula** with saline under theatre monitoring. Never leave residual drugs for recovery or ward flushes.',
          ],
        },
        {
          t: 'quiz',
          id: 'setup-tiva-q',
          items: [
            {
              q: 'Two minutes after you change the propofol syringe in a TIVA case, the BIS rises from `45` to `68` and the heart rate climbs. What is most likely, and what do you do?',
              options: [
                'Propofol is not reaching the patient: check the pump is running and trace the line to the cannula, and tell your consultant now',
                'Surgical stimulation: give more fentanyl and watch',
                'Normal variation: wait for the next reading',
                'The BIS sensor has failed: take it off',
              ],
              answer: 0,
              explain:
                'Suspect a paused pump, closed clamp or tap, incorrect strength or disconnection during changeover. Rising BIS and tachycardia during paralysis suggest possible awareness. Correct immediately and tell your consultant, who may give a bolus.',
            },
            {
              q: 'Which of these about BIS are true?',
              options: [
                '`40–60` is the usual range for general anaesthesia',
                'Ketamine can make the number read higher than the depth suggests',
                'A BIS of `45` guarantees the patient cannot be aware',
                'Put the sensor on after induction, once the patient is asleep',
              ],
              answer: [0, 1],
              explain:
                'Aim for BIS `40–60`. Ketamine can raise readings. Always assess the patient because awareness remains possible. Apply before induction to see baseline and the fall during induction.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { text: 'Depth of anaesthesia', href: '#/learn/maintenance/vigilance-depth' },
            { text: 'Monitoring', href: '#/learn/setup/monitoring' },
            { text: 'Infusion rates calculator', href: '#/tools/infusions' },
            { text: 'Dosing weights calculator', href: '#/tools/weights' },
          ],
        },
      ],
    },
  ],
};
