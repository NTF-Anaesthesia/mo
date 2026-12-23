export default {
  id: 'setup',
  title: 'Setting up OT',
  group: 'workflow',
  summary: 'Prepare the machine, drugs, monitors, airway equipment, IV lines and pumps.',
  topics: [
    {
      id: 'machine',
      title: 'Machine check and OT setup',
      level: 'core',
      summary: 'Set up before the patient enters OT and repeat the checks between cases.',
      blocks: [
        {
          t: 'key',
          items: [
            'Be in OT `20–30 min` before the 8.30 am start to set up, see the patient and insert an IV cannula.',
            'Never use an unchecked machine. Complete the manual checks after the self-test.',
            'Keep a self-inflating bag and an independent O2 supply in every OT.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Before EOT handover',
          items: [
            'In EOT, check the machine and prepare the [E-drugs](#/learn/setup/trolley) before the 8.30 am handover.',
          ],
        },
        {
          t: 'check',
          id: 'setup-machine-list',
          title: 'Full check before each list',
          items: [
            'Connect to mains, switch on and follow the self-test prompts. Practise with your senior or AU nurse in your first week.',
            'Tug each hose. Check pipeline pressures are near `4 bar` (`400 kPa`). Open the backup O2 cylinder, check its contents and close it.',
            'Check for smooth flows and O2 readings near `21%` on air and `100%` on O2. Test the hypoxic guard with nitrous oxide.',
            'Check the vaporiser is seated, locked and filled between the marks. Ensure the port is sealed and the dial turns freely. Request desflurane separately.',
            '**Test for leaks** with no patient attached. Close the APL valve, occlude the patient end and fill the bag with the O2 flush. Squeeze to `30 cmH2O`. Pressure should hold for `10 s` and fall on opening the APL valve.',
            'Do the two-bag test below. Stop fresh gas flow and switch each vaporiser on and off. Both bags should retain volume.',
            'Replace CO2 absorbent if most has changed colour. The colour may revert overnight.',
            'Enable the high-pressure and disconnection alarms. Check scavenging and have a backup bag, mask and full portable O2 cylinder ready.',
          ],
        },
        {
          t: 'check',
          id: 'setup-ot-check',
          title: 'Before each patient',
          items: [
            'Match the Epic chart to the OT list. Confirm the procedure, side, allergies, weight, fasting, consent and premed plan.',
            'Discuss the technique, airway, drugs, lines, monitoring and postoperative destination with your consultant.',
            '**Do the two-bag test** with a test lung, fresh filter and catheter mount. Bag by hand and check that both bags move, the valves cycle and the APL valve works. Switch to the ventilator and check inflation and readings.',
            'Check the vaporiser level and adjust the ventilator settings for this patient.',
            'Occlude the suction tubing. The gauge should rise promptly. Attach the Yankauer within reach.',
            'Prepare the [airway kit](#/learn/setup/airway-kit), spare sizes and primed IV set. Locate the difficult airway trolley and check how to call for help.',
            'Connect the [monitors](#/learn/setup/monitoring), check the trays and switch on any additional equipment.',
          ],
        },
        {
          t: 'details',
          title: 'What else to arrange at premed',
          blocks: [
            {
              t: 'list',
              items: [
                'For TIVA, arrange [TCI pumps and EEG monitoring](#/learn/setup/tiva-eeg).',
                'For RA, prepare the block or spinal trolley and ultrasound.',
                'Prepare an insertion set and transducer for invasive lines. Arrange a warmer for blood or large volumes of fluid.',
                'If you anticipate a difficult airway, have the video laryngoscope and difficult airway trolley ready. Confirm any HD or ICU booking.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Inspired CO2 above zero',
          text: 'A rising capnogram baseline suggests rebreathing from exhausted absorbent or a sticking valve. Inform your consultant, increase fresh gas flow above minute ventilation and replace the absorbent.',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'If the machine fails during the case',
          items: [
            '**Call for help immediately** and state the problem.',
            'If you **cannot ventilate** and cannot fix the problem within seconds, remove the circuit, filter, angle piece and catheter mount.',
            '**Ventilate directly** at the airway connector with the self-inflating bag and portable O2.',
            '**Open the backup cylinder** for an O2 alarm or low FiO2.',
            'If **FiO2 is low despite normal pipeline pressure**, suspect the wrong gas. Open the cylinder and disconnect the O2 hose at the wall.',
            '**Alert your consultant to start IV anaesthesia.** Without vapour, the patient may lighten within minutes.',
          ],
        },
        { t: 'crisis', id: 'equipment-failure' },
        {
          t: 'quiz',
          id: 'setup-machine-q',
          items: [
            {
              q: 'Why repeat the two-bag test after changing the filter?',
              options: ['To check flow in both directions', 'To measure oxygen purity', 'To calibrate the ventilator'],
              answer: 0,
              explain: 'A blocked filter can pass a leak test.',
            },
            {
              q: 'The O2 pipeline pressure drops to zero. What do you do first?',
              options: ['Increase fresh gas flow', 'Call for help and open the backup O2 cylinder', 'Wait for engineering'],
              answer: 1,
              explain: 'Monitor FiO2. Increasing the flow will not restore the O2 supply.',
            },
          ],
        },
      ],
    },
    {
      id: 'trolley',
      title: 'Drug trolley and E-drugs',
      level: 'core',
      summary: 'Know where to find the drugs and what to draw up.',
      blocks: [
        {
          t: 'key',
          items: [
            'Get to know all five drawers before an emergency.',
            'Keep E-drugs within reach on a separate side tray.',
            'Check with your consultant what to draw up for each case.',
          ],
        },
        {
          t: 'table',
          rowHead: true,
          head: ['Drawer', 'Contents'],
          caption: 'The anaesthetic drug trolley at NTFGH',
          rows: [
            ['Top', 'Propofol, antiemetics, reversal agents'],
            ['Second', 'Antibiotics, lignocaine `1%`, **high-alert** drugs to raise or lower BP'],
            ['Third', 'KCl `10 mmol` (**high-alert**), salbutamol, paracetamol'],
            [
              'Fourth',
              'IV tubing, three-way taps and `50 mL` syringes for TIVA',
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
            'In elective OT, set out the E-drug vials. Draw up only when needed or if your consultant asks. In EOT, prepare them before handover. Ask if unsure of the drug or strength.',
          ],
        },
        {
          t: 'table',
          rowHead: true,
          head: ['Drug', 'Action and indications'],
          rows: [
            [
              'Phenylephrine',
              'This alpha agonist causes vasoconstriction and may lower HR. Use for hypotension with normal or high HR, e.g. after a spinal.',
            ],
            [
              'Ephedrine',
              'This alpha and beta agonist causes vasoconstriction and increases HR. Use for hypotension with low or normal HR.',
            ],
            ['Atropine', 'This anticholinergic inhibits vagal slowing. Use for bradycardia or with neostigmine at reversal.'],
            [
              'Adrenaline',
              'Include if requested. Adrenaline has potent cardiac and vascular effects. Use for anaphylaxis, cardiac arrest or severe refractory hypotension.',
            ],
          ],
        },
        { t: 'drugs', ids: ['phenylephrine', 'ephedrine', 'atropine', 'adrenaline'], title: 'E-drug doses' },
        {
          t: 'callout',
          kind: 'warn',
          title: 'If BP or HR falls',
          items: ['If your consultant is away, call first. They decide the drug and dose.'],
        },
        {
          t: 'check',
          id: 'setup-trolley-check',
          title: 'Drug tray for the case',
          items: [
            'Confirm the induction agent, opioid, muscle relaxant if intubating, antiemetics, analgesics and surgical antibiotic.',
            'Read each ampoule, draw up one drug at a time and [label each syringe immediately](#/learn/start/drug-safety).',
            'Double-check look-alike ampoules. Read high-alert or unfamiliar drug labels aloud with a second person.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Drawing up safely',
          items: [
            'Discard unlabelled syringes. **Never bolus KCl.** Give only as a slow, dilute infusion prescribed by your consultant.',
          ],
        },
        {
          t: 'details',
          title: 'How we prepare common IV drugs',
          blocks: [
            {
              t: 'table',
              rowHead: true,
              head: ['Drug', 'Preparation', 'Strength'],
              caption: 'Usual preparations in OT',
              rows: [
                ['Propofol', 'Neat', '`10 mg/mL`'],
                ['Fentanyl', 'Neat', '`50 mcg/mL`'],
                ['Morphine', '`10 mg` to `10 mL` with saline', '`1 mg/mL`'],
                ['Ketamine', '`100 mg` to `10 mL` with saline', '`10 mg/mL`'],
                ['Midazolam', 'Use `5 mg` in `5 mL` neat. Dilute stronger preparations.', '`1 mg/mL`'],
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
          text: 'Draw up only drugs you expect to use. Open equipment, syringes and tubing as needed. Discard unused preparations after each case. See [recycling](#/learn/start/good-practice).',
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
              explain: 'You cannot tell what is in the syringe from the ampoule beside it.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { text: 'Drug preparation flashcards', href: '#/practice/cards/dilutions' },
            { text: 'Converting between percentages, ratios and mg/mL', href: '#/tools/convert' },
          ],
        },
      ],
    },
    {
      id: 'monitoring',
      title: 'Monitoring and alarms',
      level: 'core',
      summary: 'Apply the monitors, interpret readings and respond to alarms.',
      blocks: [
        {
          t: 'key',
          items: [
            'Stay with the patient. Correlate readings with chest movement, colour and the surgical field.',
            'Record baseline SpO2, ECG and BP before giving any drugs.',
            'Start gas sampling with the first mask breath. Whenever an alarm sounds, check the patient first.',
          ],
        },
        { t: 'h', text: 'Applying the monitors' },
        {
          t: 'steps',
          items: [
            {
              title: 'Pulse oximeter first.',
              text: 'Choose a warm, unpolished finger opposite the BP cuff for an immediate, painless SpO2 and pulse reading.',
            },
            {
              title: 'ECG.',
              text: 'Apply the three or five leads as labelled (RA right arm, LA left arm, LL left leg). Use lead II for rhythm.',
            },
            {
              title: 'BP cuff.',
              text: 'The bladder should encircle most of the arm. Avoid the arm with an IV line or AV fistula and, if possible, the side of previous breast surgery with axillary clearance.',
            },
            { title: 'Baseline readings.', text: 'Document the readings before induction.' },
            { title: 'Capnography.', text: 'Connect the sampling line to the filter at the patient end.' },
            '**Additional monitors.** Check the temperature before induction and apply the EEG sensor if using TIVA.',
            'If possible, attach a quantitative nerve stimulator before giving a muscle relaxant. Insert the core temperature probe after induction.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Alarm limits at NTFGH',
          items: [
            '**Before induction**, enable audible alarms. Ask your consultant to adjust limits for the patient’s baseline, e.g. SpO2 `92%`.',
            'Keep the **pulse tone** audible so everyone hears the pitch fall with desaturation.',
            '**Check the patient**, then the monitor. Silence alarms only once you know why they sounded. Never disable them.',
            '**Assume the reading is real.** Check the pulse and trace and repeat the BP.',
          ],
        },
        { t: 'h', text: 'Interpreting the readings' },
        {
          t: 'dl',
          items: [
            {
              term: 'ECG',
              def: 'Assess rate, rhythm and signs of ischaemia. ECG cannot confirm perfusion. Diathermy may interfere.',
            },
            {
              term: 'NIBP',
              def: 'Cycle BP every `3–5 min` and more frequently during induction and after a spinal. A small cuff overestimates BP.',
            },
            {
              term: 'SpO2',
              def: 'Check SpO2, pulse and pleth. A good waveform supports accuracy but SpO2 may lag by `1 min`. Cold, movement, nail polish, carbon monoxide and methaemoglobin affect readings. In darker skin, SpO2 may slightly overestimate low saturations.',
            },
            {
              term: 'Capnography',
              def: 'EtCO2 (usually `35–45 mmHg`) and the waveform help assess ventilation, circulation and ETT position. A sudden fall suggests circulatory collapse.',
            },
            {
              term: 'O2 and agent analyser',
              def: 'Check FiO2, EtO2, inspired and end-tidal sevoflurane and the low FiO2 alarm. See [preoxygenation targets](#/learn/induction/ga-steps).',
            },
            {
              term: 'Airway pressure and volumes',
              def: 'Check peak pressure, tidal volume and leaks. Low pressure suggests disconnection or a leak. High pressure suggests a kink, bronchospasm, deep ETT, coughing or straining.',
            },
            {
              term: 'Temperature',
              def: 'For cases lasting more than `30 min`, monitor continuously or half-hourly. Maintain core temperature `>36 °C`.',
            },
          ],
        },
        {
          t: 'figure',
          id: 'capnography',
          caption:
            'A shark fin suggests obstruction. Sudden loss of CO2 suggests disconnection, displacement or oesophageal intubation. A rising baseline indicates rebreathing. A curare cleft suggests spontaneous respiratory effort.',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'No sustained exhaled CO2 after intubation',
          items: [
            'Assume oesophageal intubation even with chest rise and high SpO2. Call your consultant immediately and prepare to remove the ETT and bag by mask. See [ETT confirmation](#/learn/induction/intubation).',
          ],
        },
        {
          t: 'p',
          text: 'Use quantitative monitoring whenever you give a muscle relaxant. See [TOF monitoring and reversal](#/learn/maintenance/nmb-reversal).',
        },
        { t: 'figure', id: 'tof', caption: 'The four twitches fade and then disappear as the block deepens.' },
        { t: 'scenario', id: 'desat-intubated' },
        {
          t: 'quiz',
          id: 'setup-monitoring-q',
          items: [
            {
              q: 'Which monitors should be working before you give the induction drugs for GA?',
              options: [
                'Pulse oximeter',
                'ECG',
                'NIBP cuff with a baseline BP reading',
                'Capnography with the sampling line connected to the circuit',
                'Oesophageal temperature probe',
              ],
              answer: [0, 1, 2, 3],
              explain:
                'Baseline SpO2, ECG and BP let you assess induction effects. Sample from the first mask breath to check the seal and EtO2 during preoxygenation. Insert the oesophageal probe after induction.',
            },
            {
              q: 'EtCO2 suddenly falls from `38` to `10 mmHg` and BP drops. What do you do?',
              options: [
                'Reduce ventilation',
                'Call for help, assess the circulation and check the circuit',
                'Replace absorbent',
              ],
              answer: 1,
              explain: 'Consider a sudden fall in pulmonary blood flow. A major circuit leak can also cause an abrupt fall in EtCO2.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { text: 'Confirming ETT placement', href: '#/learn/induction/intubation' },
            { text: 'Ventilation and oxygenation problems', href: '#/learn/maintenance/intraop-problems' },
            { text: 'Muscle relaxants and monitoring', href: '#/learn/maintenance/nmb-reversal' },
            { text: 'Depth of anaesthesia', href: '#/learn/maintenance/vigilance-depth' },
            { text: 'Hypoxia', href: '#/crisis/hypoxia' },
            { text: 'Hypotension', href: '#/crisis/hypotension' },
          ],
        },
      ],
    },
    {
      id: 'airway-kit',
      title: 'Airway kit and IV access',
      level: 'core',
      summary: 'Prepare the airway equipment, IV lines, warming devices and arterial line.',
      blocks: [
        {
          t: 'key',
          items: [
            'Keep suction, a mask, an oral airway, the planned airway device and adjacent sizes within reach.',
            'For rapid infusion, choose a short, wide-bore IV cannula.',
            'Trace each line to the patient before connecting anything.',
          ],
        },
        { t: 'h', text: 'Face masks and airway adjuncts' },
        {
          t: 'list',
          items: [
            'Fit a **clear mask** from the nasal bridge to the groove above the chin. Avoid eye pressure and watch for misting or vomitus.',
            'Use a **Guedel airway** only in a deeply unconscious patient. It lifts the tongue. Measure from the incisors to the angle of the mandible.',
            'Insert it upside down and rotate at the back of the mouth, or use a tongue depressor.',
            'A **nasopharyngeal airway** is better tolerated under light anaesthesia or during emergence. Measure from nostril to earlobe. Usual sizes are `6.0` for women and `7.0` for men.',
            'Lubricate and advance straight back along the nasal floor. Try the other nostril if there is septal deviation or a polyp.',
            '**Avoid nasal airways** in skull base fractures or major facial trauma. Coagulopathy increases the risk of epistaxis.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          text: 'Oral airways may cause gagging, vomiting or laryngospasm under light anaesthesia. If the patient gags, remove the airway, apply jaw thrust, bag by mask and inform your consultant.',
        },
        { t: 'h', text: 'Choosing an SGA' },
        { t: 'p', text: 'Check the weight range printed on the LMA or i-gel packaging.' },
        {
          t: 'table',
          rowHead: true,
          head: ['Size', 'LMA (Classic, Unique, Supreme)', 'i-gel'],
          caption: 'Adult SGA sizes by weight',
          rows: [
            ['`3`', '`30–50 kg`', '`30–60 kg`'],
            ['`4`', '`50–70 kg`', '`50–90 kg`'],
            ['`5`', '`70–100 kg`', 'over `90 kg`'],
          ],
        },
        {
          t: 'p',
          text: 'If the cuff is inflatable, test it and deflate it fully. Prepare lubricant, tape and a bite block. See [insertion and leaks](#/learn/induction/mask-sga).',
        },
        { t: 'h', text: 'Intubation tray' },
        {
          t: 'list',
          items: [
            'Usual ETT internal diameters are `7.0 mm` for women and `8.0 mm` for men. Keep a smaller ETT ready. Test and deflate the cuff.',
            'Prepare a size `3` Macintosh blade or `4` for larger adults. Check the light, spare handle and video laryngoscope. Keep a bougie handy. Never let the stylet protrude beyond the ETT tip.',
            'Have a `10 mL` cuff syringe, tape or tie, bite block, lubricant, filter, catheter mount, stethoscope and Yankauer suction ready.',
          ],
        },
        {
          t: 'callout',
          kind: 'tip',
          title: 'The difficult airway trolley',
          text: 'In your first week, find out where the difficult airway trolley is kept for your OTs, EOT and PACU. Check the contents of each drawer with your senior.',
        },
        { t: 'h', text: 'IV cannula size and flow' },
        {
          t: 'table',
          rowHead: true,
          head: ['Size', 'Colour', 'Flow (about)', 'Typical use'],
          caption: 'Clear fluids flow at these rates by gravity. Blood flows more slowly and pressure increases flow.',
          rows: [
            ['`22 G`', 'Blue', '`30 mL/min`', 'Small veins, drugs only'],
            ['`20 G`', 'Pink', '`60 mL/min`', 'Most day cases'],
            ['`18 G`', 'Green', '`100 mL/min`', 'Major surgery, blood'],
            ['`16 G`', 'Grey', '`200 mL/min`', 'Bleeding expected'],
            ['`14 G`', 'Orange', '`300 mL/min`', 'Major bleeding'],
          ],
        },
        { t: 'h', text: 'Setting up an IV line' },
        {
          t: 'steps',
          items: [
            { title: 'Check the bag.', text: 'Check the fluid and expiry date. The fluid should be clear and the bag intact.' },
            { title: 'Spike it.', text: 'Close the clamp, spike the bag and half-fill the chamber.' },
            { title: 'Prime.', text: 'Open the clamp slowly and run fluid through the set. Tap out any bubbles in the taps and ports.' },
            {
              title: 'Connect.',
              text: 'Flush the three-way extension. Connect it to the IV cannula, then attach the set. Check for free flow without swelling and tape securely.',
            },
            { title: 'Label.', text: 'Label the drug infusion lines and the tap for drug administration.' },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Air in the line',
          items: [
            'Small bubbles rarely harm adults but can reach the brain via a cardiac defect. Children tolerate little air.',
            'Pressure can force air into the patient. Expel all air before pressurising the bag and never let it run dry.',
          ],
        },
        { t: 'h', text: 'Warming' },
        {
          t: 'list',
          items: [
            'Use the **Hotline** to warm blood, large volumes of fluid and IV fluids for prolonged cases.',
            'Take the **Bair Hugger** blanket from the bottom drawer of the trolley. Clip the hose into the blanket. Never put the bare hose under the drapes as direct heat can burn.',
            'For rapid infusion, expel all air before inflating the **pressure bag** to `300 mmHg`.',
          ],
        },
        { t: 'h', text: 'Setting up an arterial line' },
        { t: 'p', text: 'Your consultant decides whether an arterial line is needed and usually inserts it.' },
        {
          t: 'steps',
          items: [
            {
              title: 'Prepare the flush.',
              text: 'Pressurise normal saline to `300 mmHg` for a continuous flush (about `3 mL/h`) to maintain patency.',
            },
            {
              title: 'Prime the transducer set.',
              text: 'Prime slowly and expel all air. Bubbles and thrombus damp the waveform.',
            },
            {
              title: 'Level the transducer.',
              text: 'With the patient supine, level it at the heart (fourth intercostal space, mid-axillary line).',
            },
            { title: 'Zero.', text: 'Open the transducer tap to air, zero the monitor and reopen the tap to the patient.' },
            {
              title: 'Check the trace.',
              text: 'Look for a sharp upstroke and dicrotic notch on the downstroke. A fast flush gives a square wave, then one or two oscillations before the trace returns.',
            },
            { title: 'Label it.', text: 'Label both the line and the three-way tap as arterial.' },
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Never inject into an arterial line',
          text: 'Intra-arterial injection can cause vasospasm, thrombosis and loss of a finger or hand. If unsure, trace the line to the patient first.',
        },
        {
          t: 'callout',
          kind: 'tip',
          text: 'Relevel after changing table height or tilt. A transducer `10 cm` below the heart overreads by about `7 mmHg`. Above the heart it underreads.',
        },
        {
          t: 'quiz',
          id: 'setup-airway-q',
          items: [
            {
              q: 'Which size LMA Supreme would you choose for a `62 kg` adult?',
              options: ['Size `3`', 'Size `4`', 'Size `5`'],
              answer: 1,
              explain: 'Size `4` covers `50–70 kg`. Keep adjacent sizes ready.',
            },
            {
              q: 'You raise the OT table and the transducer is now below the heart. How does this affect the BP reading?',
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
      summary: 'Set up TCI pumps, check drug delivery and assess depth of anaesthesia.',
      blocks: [
        {
          t: 'key',
          items: [
            'For TIVA we use propofol with or without remifentanil.',
            'Complete your TCI pump training before setting up on your own.',
            'Check the infusion throughout the case as there is no end-tidal agent reading.',
            'We strongly recommend EEG monitoring, particularly when using muscle relaxants.',
          ],
        },
        {
          t: 'dl',
          items: [
            {
              term: 'TCI',
              def: 'The pump varies the rate to reach and maintain the target plasma or effect-site (brain) concentration.',
            },
            {
              term: 'Model',
              def: 'The model predicts concentrations. Incorrect patient details lead to dosing errors.',
            },
            {
              term: 'BIS',
              def: 'The forehead EEG gives an index from `0–100`. Aim for `40–60` during GA.',
            },
            { term: 'SedLine', def: 'Aim for a patient state index (PSi) of `25–50` during GA.' },
            {
              term: 'Burst suppression',
              def: 'Periods of flat EEG may indicate excessive anaesthetic depth. Alert your consultant, particularly in elderly patients.',
            },
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'At NTFGH',
          items: [
            'We use **Agilia** (Fresenius Kabi) and **B. Braun Space plus** pumps.',
            'Ask which **model** your senior prefers. For propofol we use Schnider (Schneider in the handbook) or Eleveld. For remifentanil we use Minto or Eleveld.',
            'Use **BIS or SedLine** to guide dosing and reduce the risk of awareness.',
          ],
        },
        { t: 'h', text: 'Setting up TIVA' },
        {
          t: 'steps',
          items: [
            { title: 'Check with your senior.', text: 'Confirm the drugs, concentrations, models and targets.' },
            'Draw up **propofol** `1%` (`10 mg/mL`) neat in a `50 mL` syringe from the fourth drawer.',
            'Give **remifentanil** by TCI only. Make it up to `50 mL` with normal saline at the agreed concentration.',
            'In this volume, `1 mg` gives `20 mcg/mL` and `2 mg` gives `40 mcg/mL`. Label both syringes and lines.',
            'Connect the dedicated set **close to the IV cannula** and keep the site visible. The anti-reflux valve on the fluid line prevents backflow.',
            'Check for anti-siphon valves on the drug lines to prevent inadvertent boluses by gravity.',
            {
              title: 'Set up the pump.',
              text: 'Match the drug and concentration on the pump to the syringe. Select the model and target mode. Enter age, weight, height and sex accurately.',
            },
            { title: 'Apply the EEG sensor.', text: 'Clean the forehead and apply the sensor before induction for a baseline reading.' },
            '**Check the infusion.** Confirm the pump is running and syringe volume falling. Check for occlusion alarms, incorrect three-way tap positions and IV site swelling.',
            'Prepare the next syringe before the near-empty alarm sounds.',
          ],
        },
        {
          t: 'p',
          text: '**Your consultant sets the targets.** The handbook quotes `0.5–5 ng/mL` for remifentanil. For propofol maintenance, aim for about `2.5–4 mcg/mL` at the effect site, titrated to EEG, with lower targets in elderly or frail patients.',
        },
        { t: 'drugs', ids: ['propofol', 'remifentanil'], title: 'TIVA drugs' },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Awareness if the propofol infusion stops',
          items: [
            'Check for an empty syringe, a disconnection or swelling at the IV site.',
            '**After each syringe change**, recheck the pump, line, cannula and infusion. A paralysed patient may regain awareness if the pump stays paused.',
            'If the **alarm sounds, pump stops or index rises**, alert your consultant and correct the problem immediately.',
          ],
        },
        {
          t: 'details',
          title: 'Interpreting BIS and SedLine',
          blocks: [
            {
              t: 'list',
              items: [
                'A **high BIS** may indicate a risk of awareness. A low BIS suggests excessive depth with a risk of hypotension and delayed emergence.',
                'Readings may lag by `15–30 s` or more. Muscle activity, diathermy and ketamine can raise the index.',
                '**Always examine the patient.** Correlate the index with HR, BP, movement, lacrimation and the raw EEG.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'At the end of the case',
          items: [
            'Remifentanil wears off within minutes. Your consultant gives **longer-acting analgesia** before stopping it.',
            '**Disconnect the TIVA lines at the cannula hub first.** Never flush through the attached lines.',
            '**Then flush the cannula** with saline under monitoring in OT. Never leave residual drugs to be flushed in PACU or on the ward.',
          ],
        },
        {
          t: 'quiz',
          id: 'setup-tiva-q',
          items: [
            {
              q: '`2 min` after you change the propofol syringe during TIVA, BIS rises from `45` to `68` and HR increases. What do you suspect and what do you do?',
              options: [
                'Suspect interrupted propofol delivery. Alert your consultant now, check the pump is running and trace the line to the cannula',
                'Surgical stimulation is likely. Give more fentanyl and observe',
                'This is normal variation. Wait for the next reading',
                'The BIS sensor has failed. Remove it',
              ],
              answer: 0,
              explain:
                'Rising BIS and tachycardia during paralysis suggest possible awareness. Check for a paused pump, closed clamp or tap, wrong concentration or disconnection. Correct immediately and alert your consultant, who may give a bolus.',
            },
            {
              q: 'Which statements about BIS are correct?',
              options: [
                '`40–60` is the usual target range during GA',
                'Ketamine may increase BIS despite adequate anaesthetic depth',
                'A BIS of `45` guarantees the patient cannot be aware',
                'Apply the sensor only after induction',
              ],
              answer: [0, 1],
              explain:
                'Apply the sensor before induction to see the baseline and fall in BIS. Aim for `40–60`. Ketamine can raise BIS. Assess the patient as awareness remains possible.',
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
