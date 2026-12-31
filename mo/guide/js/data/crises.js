// Crisis cards: the first things to do while help comes. Format: CONTENT.md, "Crisis cards".
// Adults. Department doses and dilutions from the MO handbook (4th edition, 2026) where it gives them; the rest follows
// current practice (Singapore ACLS Guidelines 2026 for cardiac arrest shocks and drugs, then UK, European and US: Association of Anaesthetists, Difficult Airway Society, Resuscitation Council
// UK and ERC, European MH Group, ASRA), written for this guide. The app shows "Call for help. Say the problem out loud.
// Note the time." above every card, so no card repeats it.

export const CRISES = [
  // ---------------------------------------------------------------- cardiac arrest
  {
    id: 'cardiac-arrest',
    title: 'Cardiac arrest',
    summary: 'Pulseless or refractory profound hypotension.',
    recognise: [
      '**No pulse/output.** Flat arterial/oximeter traces.',
      '**EtCO2 plunges towards zero** despite intubation.',
      '**ECG** VF, pulseless VT, asystole or pulseless electrical activity (PEA).',
      '**Start CPR** for systolic <`50 mmHg` without immediate response.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Compress** `100–120/min`, `5–6 cm`, full recoil.',
        '**Fetch defibrillator and arrest trolley.** Apply pads during CPR.',
        '**Stop volatile or propofol.** Give `100%` oxygen.',
        '**Ventilate** intubated `10/min` continuously, otherwise bag-mask `30:2`.',
        '**Pause surgery.** Release pneumoperitoneum/traction, pack bleeding.',
      ] },
      { title: 'Shockable: VF or pulseless VT', items: [
        '**Shock** biphasic `150–200 J` initially.',
        '**Give one shock per cycle.** Stacked shocks are not recommended.',
        '**Resume compressions immediately** `2 min` without pulse check.',
        '**Give adrenaline** `1 mg` IV after shock `2`, then every `3–5 min` (alternate cycles).',
        '**Give amiodarone** `300 mg` IV after shock `3`, `150 mg` after shock `5`.',
      ] },
      { title: 'Non-shockable: PEA or asystole', items: [
        '**Give adrenaline** `1 mg` IV immediately on access, then every `3–5 min`.',
        '**Check rhythm** every `2 min`. Shock VF/pulseless VT.',
        '**Stop traction/insufflation** for vagal asystole/extreme bradycardia. Give atropine `0.6 mg` IV, repeat to `3 mg`.',
      ] },
      { title: 'All the time: find the cause', items: [
        '**Check four Hs.** Hypoxia, hypovolaemia (bleeding), hypo/hyperkalaemia & metabolic, hypothermia.',
        '**Check four Ts.** Coronary/pulmonary thrombosis, tension pneumothorax, tamponade, toxins.',
        'Check for anaphylaxis, LAST, high spinal, gas embolism, vagal reflex, malignant hyperthermia and asthmatic air trapping.',
        '**Verify syringe/infusion drugs and strengths.** Gas for potassium, haemoglobin, glucose, calcium, pH.',
        '**Rotate compressors** every `2 min`.',
      ] },
      { title: 'When the circulation returns', items: [
        '**Recognise recovery.** EtCO2 jumps, pulse/arterial trace returns.',
        '**Target** SpO2 `94–98%`, normal CO2, systolic >`100 mmHg`.',
        '**Obtain** 12-lead ECG, gas. Plan ICU with consultant.',
      ] },
    ],
    doses: [
      { label: 'Adrenaline', text: 'Arrest only. `1 mg` = `10 mL` of `1:10,000` IV every `3–5 min`.', drug: 'adrenaline' },
      { label: 'Amiodarone', text: '`300 mg` IV after third shock, `150 mg` after fifth. Flush.', drug: 'amiodarone' },
      { label: 'Lignocaine', text: 'If amiodarone unavailable, `100 mg` IV (`1–1.5 mg/kg`, `10 mL` of `1%`) after shock `3`, `50 mg` after shock `5`. Contraindicated in LAST.', drug: 'lignocaine' },
      { label: 'Defibrillation', text: 'Biphasic `150–200 J` then same/higher per device.' },
      { label: 'Calcium chloride 10%', text: 'Rapid `10 mL` IV for hyperkalaemia, hypocalcaemia or calcium-channel blocker overdose.', drug: 'calcium-chloride' },
      { label: 'Magnesium', text: 'Torsades/hypomagnesaemia. `2 g` IV (`4 mL` of `50%` to `10 mL` with saline). Verify strength. Never neat `50%`.', drug: 'magnesium' },
      { label: 'Lipid emulsion 20%', text: 'Local anaesthetic toxicity (LAST). `1.5 mL/kg` IV then [infusion](#/crisis/last).', drug: 'intralipid' },
      { label: 'Fluid', text: 'Bleeding/vasodilation. Rapid `500 mL` warm crystalloid. Add blood for bleeding.' },
    ],
    pitfalls: [
      'Rhythm/shock pauses <`5 s`. Low EtCO2 suggests weak compressions (swap) or misplaced tube.',
      'Prone? Compress between scapulae until turning possible.',
      'Treat severe [bradycardia](#/crisis/bradycardia) or [hypotension](#/crisis/hypotension) early. With pulse, adrenaline `10–50 mcg` IV boluses.',
      'Consultant leads. Never stop CPR independently.',
    ],
    after: [
      'Scribe immediately. Time arrest, shocks, drugs, recovery.',
      'ICU. Keep temperature `32–37.5 °C` for ≥`36 h`. Normalise glucose/CO2.',
      'Consultant informs family. Debrief, file hospital incident report, restock defibrillator/trolley.',
    ],
    related: ['anaphylaxis', 'hyperkalaemia', 'last', 'haemorrhage', 'hypoxia'],
  },

  // ---------------------------------------------------------------- anaphylaxis
  {
    id: 'anaphylaxis',
    title: 'Anaphylaxis',
    summary: 'Post-exposure hypotension or bronchospasm. Adrenaline first.',
    recognise: [
      '**Sudden hypotension** sometimes isolated under anaesthesia.',
      '**Bronchospasm**, high pressures, wheeze, sloping capnogram. Falling EtCO2 suggests declining cardiac output.',
      '**Tachycardia**, sometimes bradycardia. Flushing, hives, facial/lip swelling. Profound hypotension may mask rash.',
      '**Minutes after IV drugs**, up to `1 h` for latex/blue dye.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Stop triggers** (antibiotics, muscle relaxants, colloid, blood, chlorhexidine, latex). Pause surgery.',
        '**Give `100%` oxygen.** Secure airway. Consultant intubates early for facial/tongue swelling.',
        '**Give adrenaline** `50 mcg` IV every `1–2 min` until BP responds.',
        '**Lie patient flat.** Elevate legs. Give rapid crystalloid `20 mL/kg` IV.',
        '**Start [CPR](#/crisis/cardiac-arrest)** if systolic <`50 mmHg` or pulseless.',
      ] },
      { title: 'Then', items: [
        '**Start adrenaline infusion** with consultant after `3` boluses.',
        '**Insert second large IV cannula**, then arterial line when possible.',
        '**Treat [bronchospasm](#/crisis/bronchospasm)** with salbutamol and magnesium.',
        '**Plan serum tryptase** `1–2 h` after the reaction, without delaying treatment.',
        '**Ask consultant** about stopping versus expedited completion.',
      ] },
      { title: 'If not improving', items: [
        '**Discuss with consultant** adding noradrenaline infusion or vasopressin `1–2 units` IV then infusion if needed.',
        '**Give glucagon** `1 mg` IV if beta-blocked. Repeat as needed.',
        '**Exclude** bleeding, tension pneumothorax, high spinal, embolism, blocked tube.',
        '**Leave steroids and antihistamines for later.** Adrenaline and fluids come first. IV chlorphenamine can worsen hypotension.',
      ] },
    ],
    doses: [
      { label: 'Adrenaline IV', text: '`50 mcg` every `1–2 min` as needed (`0.5 mL` of `1:10,000` or `5 mL` of `1:100,000`).', drug: 'adrenaline' },
      { label: 'Adrenaline IM', text: 'No IV? `0.5 mg` (`0.5 mL` of `1:1000`) outer thigh. Repeat after `5 min`.', drug: 'adrenaline' },
      { label: 'Adrenaline infusion', text: 'IV `4 mg` to `50 mL` with saline (`80 mcg/mL`). Titrate `0.05–0.5 mcg/kg/min` for anaphylaxis. The [calculator](#/tools/infusions) range is for blood pressure support, not anaphylaxis.', drug: 'adrenaline' },
      { label: 'Crystalloid', text: 'Rapid `20 mL/kg` IV (`1.4 L` at `70 kg`). Repeat as needed.' },
      { label: 'Salbutamol', text: 'See [bronchospasm](#/crisis/bronchospasm).', drug: 'salbutamol' },
      { label: 'Vasopressin', text: 'Refractory shock. `1–2 units` IV bolus then consultant-directed infusion if needed.', drug: 'vasopressin' },
      { label: 'Glucagon', text: 'Beta-blocked, adrenaline ineffective. `1 mg` IV, repeat as needed.' },
    ],
    pitfalls: [
      'Never delay adrenaline. Announce dose and strength (three strengths). Never `1 mg` IV with pulse.',
      'Drapes hide rash. Sugammadex cannot treat rocuronium anaphylaxis.',
      'Monitor in high dependency/ICU for recurrence hours later.',
      'Once the crisis is controlled, your consultant may give hydrocortisone `2–4 mg/kg` or dexamethasone `0.1–0.4 mg/kg` IV, especially if the reaction is prolonged. An antihistamine can relieve urticaria, angioedema and itch.',
    ],
    after: [
      'Send a serum tryptase `1–2 h` after the reaction and label the time.',
      'Your consultant refers to the allergy clinic for testing.',
      'Time preceding drugs/products in anaesthetic record. Epic entry “Suspected perioperative anaphylaxis, cause under investigation”.',
      'Avoid all suspects pending testing. Defer individual drug labels.',
      'Inform patient, provide letter, report adverse drug reaction.',
    ],
    related: ['bronchospasm', 'hypotension', 'cardiac-arrest'],
  },

  // ---------------------------------------------------------------- CICO
  {
    id: 'cico',
    title: "Can't intubate, can't oxygenate (CICO)",
    summary: 'Failed oxygenation from above. Cut now.',
    recognise: [
      '**Failed intubation**, **failed** supraglottic airway (SGA), then **failed** two-person facemask with oral airway.',
      '**Low/falling SpO2**, absent capnogram.',
      '**Bradycardia**, then arrest.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Declare CICO.** “Front of neck airway now.”',
        '**Assign most experienced anaesthetist present.** Never wait for surgeon.',
        '**Open emergency front of neck airway kit.** Scalpel blade `10`, bougie, `6.0` cuffed tube.',
        '**Continue oxygenation** during preparation. `100%` oxygen via two-person facemask/SGA plus nasal `15 L/min`.',
        '**Ensure full paralysis.** Use suxamethonium after sugammadex.',
        '**Extend neck.** Roll/pillow under shoulders, head back.',
      ] },
      { title: 'Scalpel, bougie, tube (vertical cut default)', items: [
        '**Stand on patient’s left** if right-handed. Stabilise with laryngeal handshake.',
        '**Cut vertically** `8–10 cm` upwards in midline.',
        '**Spread tissues bimanually.** Palpate cricothyroid membrane and grip larynx firmly.',
        '**Stab membrane horizontally**, edge towards you. Rotate `90°`, edge towards feet.',
        '**Slide bougie tip** along blade into trachea.',
        '**Railroad lubricated `6.0` cuffed tube.** Inflate cuff, ventilate, confirm waveform capnography, secure.',
      ] },
    ],
    doses: [
      { label: 'Rocuronium', text: 'Incomplete paralysis without sugammadex. `1–1.2 mg/kg` IV.', drug: 'rocuronium' },
      { label: 'Suxamethonium', text: 'After sugammadex give `1.5 mg/kg` IV. Rocuronium ineffective.', drug: 'suxamethonium' },
    ],
    pitfalls: [
      'Cut promptly with failed oxygenation and falling SpO2. Sugammadex may fail to restore breathing or airway patency in time.',
      'Landmarks mislead. Default to single vertical incision. Direct transverse stab only for clearly palpable or ultrasound-premarked membrane.',
      'Scalpel standard. Needle techniques fail more often and require high-pressure oxygen.',
      'Maintain laryngeal grip. Retain bougie until tube inserted.',
    ],
    after: [
      'ICU and surgical airway review for possible formal tracheostomy.',
      'Document failures, successes, times and difficult airway alert.',
      'Consultant informs patient and provides airway letter for future anaesthetics. Debrief team.',
    ],
    related: ['failed-intubation', 'hypoxia', 'neck-haematoma'],
  },

  // ---------------------------------------------------------------- hypoxia
  {
    id: 'hypoxia',
    title: 'Hypoxia (low SpO2)',
    summary: 'Falling SpO2. Hand-ventilate.',
    recognise: [
      '**SpO2** <`94%` or falling steadily. Cyanosis late.',
      '**Falsely low readings** with poor trace (cold hands, hypotension, movement).',
      '**Check for** absent capnogram, high airway pressure, hypotension.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Treat low SpO2 as real** until disproved. Give `100%` oxygen at high fresh gas flow.',
        '**Hand-ventilate.** Assess resistance, airflow and bilateral chest movement.',
        '**Check capnogram.** Absent? Feel pulse. Exclude arrest, displacement, disconnection, obstruction.',
        '**Trace oxygen path** through pipeline, cylinder, machine, circuit, filter and tube.',
        '**Sit awake patients up** (recovery/ward). Mask oxygen, jaw thrust for snoring/obstruction.',
      ] },
      { title: 'Then: find the cause', items: [
        '**Check depth at teeth**, auscultate bilaterally, pass suction catheter. Exclude endobronchial placement, kinking, biting, blockage.',
        '**Exclude** bronchospasm, aspiration, collapse, pneumothorax, pulmonary oedema.',
        'Check for low cardiac output, anaphylaxis and pulmonary or gas embolism.',
        '**Check awake patients** for residual paralysis, opioids, sedation, airway obstruction.',
        'Avoid recruitment if BP is too low or you suspect pneumothorax.',
        '**Recruit with consultant.** Hold slow breath `30–40 cmH2O` several seconds, then PEEP `5–10 cmH2O`.',
      ] },
      { title: 'If not improving', items: [
        '**Bypass machine and attachments.** Remove circuit, filter, angle piece and catheter mount.',
        '**Connect self-inflating bag** directly to tube connector with separate oxygen cylinder. Maintain IV anaesthesia.',
        '**Remove tube** if position doubtful. Oxygenate via facemask or supraglottic airway.',
        '**Pause surgery.** Review pneumoperitoneum, positioning, retractors.',
        '**Obtain** arterial blood gas and chest X-ray.',
      ] },
    ],
    pitfalls: [
      'Flat post-intubation capnogram? Assume oesophageal placement until disproved despite visualised passage through cords.',
      'SpO2 may keep falling for `1 min` after correction. It falls fast below `90%`.',
      'Oxygen buys time. Treat cause. Hypoxic bradycardia signals late danger.',
    ],
    after: [
      'Document event and solution. Withdraw, label and report faulty equipment.',
      'Increased oxygen need persists? Chest X-ray, blood gas, plan high dependency/ICU with consultant.',
    ],
    related: ['high-airway-pressure', 'bronchospasm', 'aspiration', 'laryngospasm', 'cico'],
  },

  // ---------------------------------------------------------------- failed intubation
  {
    id: 'failed-intubation',
    title: 'Failed intubation',
    summary: 'Failed view or tube passage. Prioritise oxygenation.',
    recognise: [
      '**Can’t see the larynx or pass the tube** after induction, even with a normal airway exam.',
      '**Falling SpO2** with repeated attempts.',
    ],
    steps: [
      { title: 'Plan A: intubation', items: [
        '**Call consultant** after first failure.',
        '**Use videolaryngoscopy first** if available. Prepare bougie/stylet.',
        '**Oxygenate between attempts** with `100%` oxygen. Maintain nasal oxygen `15 L/min` or high-flow throughout.',
        '**Change each attempt.** Align ear with sternal notch, change blade, use bougie under vision or external laryngeal manipulation.',
        '**Release cricoid pressure** during rapid sequence induction if hindering view or passage.',
        '**Limit attempts to `3`** (fourth only by more experienced operator).',
        '**Declare failure.** Bring emergency front of neck airway (eFONA) kit.',
        '**Maintain anaesthesia and full paralysis.**',
      ] },
      { title: 'Plan B: supraglottic airway', items: [
        '**Insert second-generation supraglottic airway (SGA)** with drain tube. Maximum `3` attempts, varying size/type.',
        '**Pause with consultant if successful.** Usually wake elective patients.',
        'Discuss options with your consultant: fibrescope intubation through the SGA, rarely continuing with the SGA, or a surgical airway.',
        '**Declare Plan B failure** if SGA ineffective. Open eFONA kit while moving to C.',
      ] },
      { title: 'Plan C: facemask', items: [
        'Make one final two-person mask attempt. Use oral or nasal adjuncts and `100%` oxygen. Ensure the patient is deep enough and fully paralysed.',
        '**Wake if successful.** Reverse rocuronium fully with sugammadex.',
        '**Declare [CICO](#/crisis/cico)** (cannot intubate or oxygenate) as soon as mask ventilation fails. Never wait for SpO2 to fall. Proceed immediately to Plan D.',
      ] },
    ],
    doses: [
      { label: 'Sugammadex', text: 'Immediate rocuronium reversal `16 mg/kg` IV (`100 mg/mL`, approximately `11 mL` at `70 kg`).', drug: 'sugammadex' },
    ],
    pitfalls: [
      'Repeated attempts worsen swelling and difficulty. Stop at three attempts, or sooner if SpO2 falls.',
      'Never await suxamethonium recovery (minutes). Sugammadex reverses neither suxamethonium nor atracurium.',
    ],
    after: [
      'Record view, devices tried, outcomes, attempts and difficult airway alert in notes.',
      'Consultant informs patient and provides letter.',
      'Suspect rare serious tear with worsening sore throat, neck pain/swelling, fever or subcutaneous crepitus.',
    ],
    related: ['cico', 'hypoxia', 'aspiration'],
  },

  // ---------------------------------------------------------------- laryngospasm
  {
    id: 'laryngospasm',
    title: 'Laryngospasm',
    summary: 'Stridor becoming silent during light anaesthesia.',
    recognise: [
      '**Stridor** becomes silent with complete obstruction.',
      '**See-saw breathing**, absent airflow, stiff bag, flat capnogram.',
      '**Desaturation** then bradycardia.',
      '**Induction, instrumentation or early post-extubation** with light anaesthesia or blood/secretions on cords.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Stop stimulation.** Pause surgery.',
        '**Apply tight mask** with `100%` oxygen. Partly close adjustable pressure-limiting valve for continuous positive airway pressure (CPAP).',
        '**Thrust jaw.** Press firmly behind earlobe between jaw and mastoid (laryngospasm notch).',
        '**Suction mouth gently** for blood/secretions.',
      ] },
      { title: 'Then', items: [
        '**Deepen anaesthesia** with propofol `0.25–0.5 mg/kg` IV.',
        '**Maintain mask CPAP** until spasm resolves.',
      ] },
      { title: 'If not improving', items: [
        '**Prepare suxamethonium early.** Your consultant decides when to give it.',
        '**Suxamethonium** `0.25–0.5 mg/kg` IV (consultant-directed) for complete obstruction or falling SpO2. Never await severe desaturation.',
        '**Prepare atropine** for hypoxia/suxamethonium bradycardia.',
        '**Mask-ventilate** until spontaneous breathing. Intubate if needed.',
        '**Pass orogastric tube afterwards** for gastric inflation.',
      ] },
    ],
    doses: [
      { label: 'Propofol', text: '`0.25–0.5 mg/kg` IV, up to `1 mg/kg` if haemodynamically stable.', drug: 'propofol' },
      { label: 'Suxamethonium', text: 'Spasm `0.25–0.5 mg/kg` IV (handbook `0.1–0.5 mg/kg`). Intubation `1–1.5 mg/kg` IV. Without IV access `4 mg/kg` IM (maximum `150 mg`, slower).', drug: 'suxamethonium' },
      { label: 'Atropine', text: 'Bradycardia `0.6 mg` IV (`1 mL` of `600 mcg/mL`).', drug: 'atropine' },
    ],
    pitfalls: [
      'Partial spasm squeaks. Silence is worse. Forced high-pressure breaths inflate stomach. Maintain steady CPAP.',
      'Avoid suxamethonium with malignant hyperthermia risk, hyperkalaemia or muscle disease. Consultant chooses deeper propofol anaesthesia or rocuronium.',
      'Suction before extubation. Extubate fully awake unless consultant chooses deep extubation. Never midway.',
    ],
    after: [
      'Monitor recovery for aspiration and negative pressure pulmonary oedema (pink froth, desaturation) minutes to hours later.',
      'Document and inform patient.',
    ],
    related: ['hypoxia', 'aspiration', 'cico'],
  },

  // ---------------------------------------------------------------- bronchospasm
  {
    id: 'bronchospasm',
    title: 'Bronchospasm',
    summary: 'High pressures with wheeze or silent chest.',
    recognise: [
      '**High pressures**, low tidal volumes, stiff bag.',
      '**Wheeze** or silent chest when severe.',
      '**Shark-fin capnogram**, rising EtCO2.',
      '**Falling SpO2**, hypotension with air trapping.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Hand-ventilate** with `100%` oxygen. Feel resistance.',
        '**Exclude** kinked, blocked or deep tube. Pass suction catheter, auscultate bilaterally.',
        '**Deepen anaesthesia.** Increase sevoflurane (bronchodilator) or give propofol.',
        '**Ventilate slowly** `8–10/min`. Prolong expiration (I:E `1:3` or longer). Accept hypercapnia.',
        '**Follow [anaphylaxis](#/crisis/anaphylaxis)** for hypotension/rash.',
      ] },
      { title: 'Then', items: [
        '**Give salbutamol** `6–10` puffs into inspiratory limb. Repeat.',
        '**Give magnesium** `2 g` IV over `20 min`.',
        '**Give hydrocortisone** `100 mg` IV.',
      ] },
      { title: 'If not improving', items: [
        '**Give salbutamol** `250 mcg` IV over `5–10 min` with consultant.',
        '**Give adrenaline** `10–50 mcg` IV boluses for severe spasm. Use anaphylaxis doses if indicated.',
        '**Ask consultant** about ketamine `0.5–1 mg/kg` IV.',
        '**Disconnect** `10–30 s` for rising pressures with falling BP. Allow exhalation, resume slower.',
        '**Obtain** arterial blood gas and chest X-ray for pneumothorax.',
      ] },
    ],
    doses: [
      { label: 'Salbutamol inhaler', text: '`100 mcg` per puff. `6–10` puffs via inspiratory adaptor every few minutes.', drug: 'salbutamol' },
      { label: 'Salbutamol IV', text: 'Consultant-directed `250 mcg` over `5–10 min` (`500 mcg` to `10 mL`, give `5 mL`), then `5–20 mcg/min`.', drug: 'salbutamol' },
      { label: 'Magnesium sulphate', text: '`2 g` IV over `20 min`. Dilute (e.g. `100 mL` saline). Verify strength. Never neat `50%`.', drug: 'magnesium' },
      { label: 'Hydrocortisone', text: '`100 mg` IV every `6 h` if persistent.', drug: 'hydrocortisone' },
      { label: 'Adrenaline', text: 'Severe spasm `10–50 mcg` IV (`1–5 mL` of `1:100,000`). Use anaphylaxis dosing if causal.', drug: 'adrenaline' },
      { label: 'Ketamine', text: 'Consultant-directed bronchodilator `0.5–1 mg/kg` IV.', drug: 'ketamine' },
    ],
    pitfalls: [
      'Triggers include instrumentation during light anaesthesia, asthma, chronic obstructive pulmonary disease (COPD), anaphylaxis and aspiration.',
      'Wheeze also suggests blocked/deep tube, pulmonary oedema or pneumothorax.',
      'Tubing traps salbutamol, requiring extra puffs. At NTFGH we stock it in drug trolley drawer three.',
      'Rapid ventilation traps air, risking hypotension and arrest.',
    ],
    after: [
      'Severe/prolonged? ICU, gas, chest X-ray.',
      'Possible [anaphylaxis](#/crisis/anaphylaxis) warrants a tryptase sample.',
      'Document the event and discuss a review of asthma or COPD treatment.',
    ],
    related: ['anaphylaxis', 'high-airway-pressure', 'hypoxia'],
  },

  // ---------------------------------------------------------------- high airway pressure
  {
    id: 'high-airway-pressure',
    title: 'High airway pressure',
    summary: 'High pressure alarm. Hand-ventilate.',
    recognise: [
      '**High peak pressure**, small tidal volumes or stiff bag.',
      '**Capnogram** slopes upwards (bronchospasm) or disappears (blocked tube).',
      '**Falling SpO2 and BP** if persistent.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Hand-ventilate** with `100%` oxygen.',
        '**Check ventilator and settings** if bag easy.',
        '**Connect self-inflating bag directly to tube** if stiff. Easy suggests circuit/filter, stiff suggests tube/patient.',
        '**Inspect mouth** for kinking or biting. Check depth and pass suction catheter for blockage.',
        '**Ask surgeon** about pneumoperitoneum, steep head-down tilt, retractors or chest pressure.',
      ] },
      { title: 'Then', items: [
        '**Auscultate bilaterally.** Wheeze (bronchospasm), unilateral silence (deep tube/pneumothorax).',
        '**Deepen anaesthesia** for coughing/straining. Check paralysis.',
        '**Give muscle relaxant** for chest rigidity after large opioid doses, with consultant.',
        '**Replace filter** (heat and moisture exchanger) or circuit blocked by water/secretions.',
      ] },
      { title: 'If not improving', items: [
        '**Suspect tension pneumothorax** with hypotension and unilateral chest immobility.',
        '**Request consultant/surgical decompression** by needle/finger in 4th/5th interspace just anterior to mid-axillary line, then chest drain.',
        '**Exchange uncleared blocked tube** with consultant or remove and use facemask/supraglottic airway.',
        'Check for anaphylaxis, aspiration and pulmonary oedema.',
      ] },
    ],
    doses: [
      { label: 'Propofol', text: 'Deepen anaesthesia `0.5–1 mg/kg` IV.', drug: 'propofol' },
      { label: 'Rocuronium', text: 'Cough/rigidity top-up `0.1–0.2 mg/kg` IV. Ask consultant first.', drug: 'rocuronium' },
      { label: 'Salbutamol', text: 'See [bronchospasm](#/crisis/bronchospasm).', drug: 'salbutamol' },
    ],
    pitfalls: [
      'Avoid squeezing harder. Check adjustable pressure-limiting valve. Closure rapidly inflates lungs and raises manual pressures.',
      'Asthma/chronic lung disease with rising pressures/EtCO2 and falling BP suggests air trapping. Disconnect `10–30 s`.',
      'Depth at teeth typically `21 cm` women, `23 cm` men. Deeper risks one-lung ventilation.',
    ],
    after: [
      'Chest X-ray for suspected pneumothorax or malposition.',
      'Withdraw, label and report faulty equipment. Document cause and correction.',
    ],
    related: ['bronchospasm', 'hypoxia', 'anaphylaxis'],
  },

  // ---------------------------------------------------------------- aspiration
  {
    id: 'aspiration',
    title: 'Aspiration',
    summary: 'Gastric contents in airway. Suction head-down.',
    recognise: [
      '**Food or gastric fluid** in mouth/pharynx from induction through emergence.',
      '**Cough**, laryngospasm, wheeze, high airway pressures.',
      '**Desaturation** and crackles.',
      '**Risks** include full stomach, bowel obstruction, pregnancy, reflux, obesity, poorly controlled diabetes.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Tilt table head down.**',
        '**Suction mouth and pharynx** with wide-bore sucker.',
        '**Maintain existing cricoid pressure.** Release during active vomiting to prevent oesophageal tear.',
        '**Give `100%` oxygen.**',
        '**Leave supraglottic airway in place** at first. Suction down the device and gastric drain port head-down. If vomitus keeps filling the tube or you cannot ventilate, remove it, suction and bag by mask. Consultant decides on intubation.',
      ] },
      { title: 'Then', items: [
        '**Intubate with consultant.** Suction tube before ventilation if possible.',
        '**Ventilate** with positive end-expiratory pressure. Treat bronchospasm.',
        '**Drain stomach** via gastric tube.',
        '**Ask consultant** about bronchoscopy for solids and proceeding with surgery.',
      ] },
      { title: 'If not improving', items: [
        '**Follow [hypoxia](#/crisis/hypoxia) and [bronchospasm](#/crisis/bronchospasm) cards.**',
        '**Obtain** arterial blood gas and chest X-ray.',
        '**Arrange ICU** for ongoing oxygen or ventilation needs.',
      ] },
    ],
    doses: [
      { label: 'Salbutamol', text: 'See [bronchospasm](#/crisis/bronchospasm).', drug: 'salbutamol' },
    ],
    pitfalls: [
      'Avoid routine steroids/antibiotics. Reserve antibiotics for pneumonia or aspirate from obstructed bowel.',
      'Never lavage lungs with saline. Signs may take hours.',
    ],
    after: [
      'Observe ≥`2 h`. Serious pneumonitis unlikely then with normal chest, no cough, wheeze or additional oxygen need.',
      'Otherwise obtain chest X-ray. Consultant selects high dependency or ICU.',
      'Document and inform patient.',
    ],
    related: ['hypoxia', 'bronchospasm', 'failed-intubation'],
  },

  // ---------------------------------------------------------------- hypotension
  {
    id: 'hypotension',
    title: 'Low blood pressure',
    summary: 'Falling BP. Confirm and support circulation.',
    recognise: [
      '**Systolic** <`90 mmHg`, mean <`65 mmHg` or fall >`20–30%` from baseline.',
      '**Heart rate** guides diagnosis and treatment.',
      '**Falling EtCO2** suggests falling cardiac output.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Repeat BP.** Verify cuff size/position and pulse. Flush arterial line, level transducer.',
        '**Check** rate, rhythm, EtCO2, SpO2 and airway pressure.',
        '**Reduce** volatile or propofol.',
        '**Elevate legs.** Give crystalloid `250–500 mL` IV.',
        '**Select emergency vasopressor.** Slow pulse, ephedrine `5 mg` IV. Normal/fast, phenylephrine `50–100 mcg` IV.',
      ] },
      { title: 'Then: find the cause', items: [
        '**Ask surgeon** about bleeding, caval compression, pneumoperitoneum, traction.',
        '**Assess** fasting, bowel preparation, blood loss, excess anaesthetic, spinal/epidural block.',
        '**Exclude** arrhythmia, ischaemia, failure, tension pneumothorax, embolism, tamponade, air trapping.',
        'Check for anaphylaxis or sepsis.',
        '**Discuss vasopressin** with consultant if ACE inhibitors or angiotensin receptor blockers blunt ephedrine/phenylephrine response.',
      ] },
      { title: 'If not improving', items: [
        '**Give adrenaline** `10–20 mcg` IV boluses.',
        'Your consultant may start a noradrenaline infusion.',
        '**Insert arterial line.** Obtain 12-lead ECG and blood gas (haemoglobin, lactate).',
        '**Start [CPR](#/crisis/cardiac-arrest)** if systolic <`50 mmHg` or pulseless.',
      ] },
    ],
    doses: [
      { label: 'Phenylephrine', text: '`50–100 mcg` IV every `1–2 min` (`0.5–1 mL` of `100 mcg/mL`). Verify pharmacy syringe strength.', drug: 'phenylephrine' },
      { label: 'Ephedrine', text: '`5 mg` IV every `2–5 min` (`1 mL` at `5 mg/mL`, `30 mg` plus `5 mL` saline).', drug: 'ephedrine' },
      { label: 'Adrenaline', text: '`10–20 mcg` IV (`1–2 mL` of `1:100,000`). Repeat or increase the dose as needed.', drug: 'adrenaline' },
      { label: 'Noradrenaline', text: 'IV `4 mg` in `50 mL` (`80 mcg/mL`). [Infuse](#/tools/infusions) `0.01–0.2 mcg/kg/min`.', drug: 'noradrenaline' },
      { label: 'Vasopressin', text: 'Consultant-directed IV infusion `0.6–2.4 units/h` (`20 units` in `20 mL`, `1 unit/mL`).', drug: 'vasopressin' },
      { label: 'Fluid', text: 'Crystalloid `250–500 mL` IV. Reassess each bolus.' },
    ],
    pitfalls: [
      'Vasopressors buy time. Check field, suction and swabs for bleeding.',
      'Ephedrine waning after `30 mg`? Stop giving more and investigate the cause.',
      'High airway pressure or rash suggests anaphylaxis.',
      'At NTFGH we bring the E-drug tray every case (phenylephrine, ephedrine, atropine, sometimes adrenaline).',
      'Elective lists, draw up only on consultant request or immediate need.',
    ],
    after: [
      'Hand over event/response to recovery, high dependency or ICU.',
      'Prolonged/severe hypotension with heart disease? Consultant decides on 12-lead ECG and troponin.',
      'Document nadir, duration and treatment.',
    ],
    related: ['haemorrhage', 'anaphylaxis', 'high-spinal', 'bradycardia', 'cardiac-arrest'],
  },

  // ---------------------------------------------------------------- haemorrhage
  {
    id: 'haemorrhage',
    title: 'Major haemorrhage',
    summary: 'Major bleeding. Control, transfuse early, warm.',
    recognise: [
      '**Surgeon reports bleeding**, full suction canisters, soaked swabs.',
      '**Tachycardia**, low/falling BP, narrow pulse pressure, respiratory arterial waveform swings.',
      '**Low EtCO2**, rising lactate, falling haemoglobin (may initially appear normal).',
      '**Massive loss** about half blood volume within `3 h` or `150 mL/min`.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Direct surgeon** to compress, pack, clamp immediately.',
        '**Give `100%` oxygen.** Reduce anaesthesia.',
        '**Insert two `14–16 G` cannulas** or rapid infusion line.',
        '**Ask consultant to activate massive transfusion protocol (MTP).**',
        '**Send** crossmatch, full blood count, coagulation, fibrinogen and blood gas (haemoglobin, lactate, calcium, potassium).',
      ] },
      { title: 'Then', items: [
        '**Start red cells and plasma** approximately `1:1`. Limit clear fluids.',
        '**Use emergency uncrossmatched group O red cells** if needed. If the group is unknown, RhD-negative is for non-Chinese females of childbearing age and everyone else gets RhD-positive. Never delay blood to find RhD-negative.',
        '**Use Hotline fluid warmer and forced air.** Maintain >`36 °C`.',
        '**Give tranexamic acid** `1 g` IV within `3 h` of bleeding onset.',
        '**Replace calcium** to maintain ionised calcium >`1.1 mmol/L`.',
        '**Insert arterial line.** Repeat gas every `30 min`.',
      ] },
      { title: 'If not improving', items: [
        '**Replace platelets and fibrinogen** per results.',
        '**Target** haemoglobin `7–9 g/dL` (`70–90 g/L`), platelets >`75 × 10⁹/L`, fibrinogen >`1.5 g/L`.',
        '**Keep** PT/APTT <`1.5` times normal, pH >`7.2`.',
        '**Use vasopressors briefly** during volume replacement only.',
        '**Discuss damage control** with consultant and surgeon. Pack, close, return later.',
        '**Start [CPR](#/crisis/cardiac-arrest)** if systolic <`50 mmHg` or pulseless.',
      ] },
    ],
    doses: [
      { label: 'Tranexamic acid', text: '`1 g` IV over `10 min` then `1 g` over `8 h`.', drug: 'tranexamic-acid' },
      { label: 'Calcium chloride 10%', text: '`5–10 mL` IV over `5–10 min` per ionised calcium. Large vein, extravasation burns.', drug: 'calcium-chloride' },
      { label: 'Calcium gluconate 10%', text: '`10–30 mL` IV. `30 mL` approximates `10 mL` calcium chloride.', drug: 'calcium-gluconate' },
      { label: 'Blood', text: 'Red cells/plasma initially `1:1`, then per results.' },
      { label: 'Fibrinogen', text: 'Cryoprecipitate or fibrinogen concentrate.' },
    ],
    pitfalls: [
      'Young fit patients maintain BP despite losses. Age/beta-blockade may mask early tachycardia.',
      'Clear fluids cool and dilute clotting factors. Warm early. Hypothermia, acidosis and coagulopathy interact adversely.',
      'Citrate binds calcium with each unit. Monitor and replace.',
    ],
    after: [
      'Once controlled, deactivate MTP. Return unused products promptly.',
      'Record all products, fluid balance and estimated loss.',
      'Recheck haemoglobin, coagulation, calcium, potassium and temperature. High dependency or ICU. Debrief team.',
    ],
    related: ['hypotension', 'hyperkalaemia', 'cardiac-arrest'],
  },

  // ---------------------------------------------------------------- bradycardia
  {
    id: 'bradycardia',
    title: 'Bradycardia',
    summary: 'Slow pulse. Check oxygenation.',
    recognise: [
      '**Rate** <`50/min` or marked slowing. BP may fall.',
      '**Danger signs** include shock, syncope, myocardial ischaemia, heart failure.',
      '**Vagal triggers** include ocular/peritoneal/bowel traction, pneumoperitoneum, laryngoscopy, cervical dilatation.',
      '**Drug triggers** include repeat suxamethonium, neostigmine, remifentanil, dexmedetomidine, beta-blockers.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Check oxygenation/ventilation first.** Hypoxic bradycardia signals late danger.',
        '**Check pulse and BP.** Pulseless? Follow [cardiac arrest](#/crisis/cardiac-arrest).',
        '**Pause surgery.** Release traction, deflate abdomen.',
        '**Reduce/stop culprit** (remifentanil, dexmedetomidine).',
      ] },
      { title: 'Then', items: [
        '**Give emergency tray atropine** `0.6 mg` IV every `3–5 min` to `3 mg`.',
        'If the patient is stable, your consultant may give glycopyrrolate `0.2–0.4 mg` IV (slower onset).',
        '**Give ephedrine** `5–10 mg` IV for hypotension.',
        '**Obtain 12-lead ECG** for heart block.',
      ] },
      { title: 'If not improving', items: [
        '**Give adrenaline** `10 mcg` IV boluses. Consultant decides on infusion.',
        '**Pace transcutaneously** with consultant. Apply pads, demand `70/min`. Increase current until each spike produces pulse.',
        'Check for high spinal, hyperkalaemia, infarction, raised intracranial pressure, hypothermia and overdose of beta-blockers or calcium channel blockers.',
      ] },
    ],
    doses: [
      { label: 'Atropine', text: '`0.6 mg` IV (`1 mL` of `600 mcg/mL`) every `3–5 min` to `3 mg`.', drug: 'atropine' },
      { label: 'Glycopyrrolate', text: '`0.2–0.4 mg` IV.', drug: 'glycopyrrolate' },
      { label: 'Ephedrine', text: '`5–10 mg` IV (`1–2 mL` of `5 mg/mL`).', drug: 'ephedrine' },
      { label: 'Adrenaline', text: '`10 mcg` IV boluses (`1 mL` of `1:100,000`) or `2–10 mcg/min` (`1.5–7.5 mL/h` of `80 mcg/mL`).', drug: 'adrenaline' },
      { label: 'Pacing', text: 'Transcutaneous demand `70/min`. Increase current to capture. Confirm pulse.' },
    ],
    pitfalls: [
      'Vagal slowing usually resolves off traction. If recurrent, give atropine before pulling again.',
      'Diathermy may inhibit an implanted pacemaker. Ask the surgeon to stop. Your consultant decides whether to place a magnet over the pacemaker.',
      'A magnet over a pacemaker usually gives fixed-rate pacing. Over an implanted defibrillator, it disables shocks without changing pacing. Apply external defibrillator pads.',
      'NTFGH magnet in OT control room. Ask nurse in charge.',
    ],
    after: [
      'Obtain 12-lead ECG. Refer new heart block to cardiology.',
      'Recheck affected devices postoperatively. Document trigger and treatment.',
    ],
    related: ['hypotension', 'high-spinal', 'hyperkalaemia', 'cardiac-arrest'],
  },

  // ---------------------------------------------------------------- tachycardia
  {
    id: 'tachycardia',
    title: 'Tachycardia',
    summary: 'Tachycardia. Check pulse and stability.',
    recognise: [
      '**Rate** >`100/min`. Below about `150/min` usually secondary.',
      '**Narrow QRS** with sinus/supraventricular tachycardia, atrial fibrillation or flutter.',
      '**Broad QRS** often ventricular tachycardia (VT).',
      '**Danger signs** include shock (systolic <`90 mmHg`), syncope, myocardial ischaemia, heart failure.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Check pulse.** Pulseless? Follow [cardiac arrest](#/crisis/cardiac-arrest).',
        '**Give `100%` oxygen.** Check airway and ventilation.',
        '**Record 12-lead ECG.** Regular? Narrow?',
        '**Treat causes of sinus tachycardia:** light anaesthesia, pain, bleeding, hypoxia, hypercapnia, drugs, anaphylaxis, sepsis, malignant hyperthermia.',
      ] },
      { title: 'Danger signs: unstable', items: [
        '**Synchronise consultant-led shocks** (maximum `3`). Sedate/anaesthetise awake patients first.',
        '**Polymorphic VT or torsades:** immediate unsynchronised shock. Do not wait to synchronise.',
        '**Give amiodarone** `300 mg` IV over `10–20 min` after failed shocks. Shock again.',
      ] },
      { title: 'No danger signs: stable', items: [
        '**Try vagal manoeuvre** for regular narrow rhythm if awake.',
        '**Give rapid IV adenosine** next for regular narrow rhythm. `6 mg`, `12 mg` then `18 mg` with flushes.',
        '**Ask consultant** to slow irregular narrow atrial fibrillation with beta-blocker, or amiodarone if heart failure.',
        '**Treat regular broad VT** with amiodarone `150 mg` IV over `15 min`. Repeat once if needed.',
        '**Treat torsades de pointes** with magnesium `2 g` IV over `10 min`.',
        '**Check and correct** potassium (target `4–5 mmol/L`), magnesium, calcium. Potassium chloride via pumped bag only. Never bolus.',
      ] },
    ],
    doses: [
      { label: 'Adenosine', text: 'Rapid large-vein IV `6 mg`, `12 mg`, `18 mg` sequentially. Flush `20 mL` saline.', drug: 'adenosine' },
      { label: 'Amiodarone', text: 'Stable VT: `150 mg` IV in `100 mL` of `5%` glucose over `15 min`, repeated once. After failed shocks: `300 mg` over `10–20 min`, then `900 mg` over `24 h`.', drug: 'amiodarone' },
      { label: 'Esmolol', text: '`0.5 mg/kg` IV over `1 min` or `10–20 mg` boluses (`10 mg/mL`).', drug: 'esmolol' },
      { label: 'Magnesium', text: 'Torsades/hypomagnesaemia. `2 g` IV over `10 min`. Dilute (e.g. `100 mL` saline). Never neat `50%`.', drug: 'magnesium' },
      { label: 'Synchronised shock', text: 'Biphasic broad `120–150 J`, flutter/regular narrow `70–120 J`, atrial fibrillation start high (up to maximum). Maximum `3`.' },
    ],
    pitfalls: [
      'Usually sinus intraoperatively. Identify cause before beta-blockade. Assume regular broad VT until disproved.',
      'Adenosine causes brief distress. Warn awake patients. It can cause bronchospasm: avoid in asthma or active bronchospasm and ask your consultant for another drug. Caution in other COPD. Reduce doses after heart transplant.',
      'Never give adenosine for irregular broad rhythms. Pre-excited atrial fibrillation (Wolff–Parkinson–White) risks ventricular fibrillation.',
      'Verify synchronisation before every synchronised shock to avoid T-wave discharge.',
    ],
    after: [
      '12-lead ECG during and afterwards.',
      'New atrial fibrillation/VT requires medical/cardiology review and anticoagulation plan.',
      'Consultant decides on electrolytes and troponin.',
    ],
    related: ['hypotension', 'mh', 'haemorrhage', 'cardiac-arrest'],
  },

  // ---------------------------------------------------------------- LAST
  {
    id: 'last',
    title: 'Local anaesthetic systemic toxicity (LAST)',
    summary: 'Neurological symptoms or collapse after local anaesthetic. Stop injection.',
    recognise: [
      '**Numb lips/tongue**, metallic taste, tinnitus, light-headedness, anxiety, confusion.',
      '**Seizures or unconsciousness** within minutes, sometimes up to `1 h` after large-volume blocks.',
      '**Sudden cardiac signs** include bradycardia, tachycardia, widening QRS, ventricular arrhythmias, hypotension or arrest.',
      '**Unexplained post-block arrhythmia/collapse.** Anaesthesia/sedation masks neurological signs.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Stop local anaesthetic injection.**',
        '**Open and protect airway.** Give `100%` oxygen. Intubate if necessary.',
        'Maintain ventilation. Hypercapnia and acidosis worsen toxicity.',
        '**Fetch Intralipid `20%`.** Secure IV access.',
        '**Treat seizures.** Midazolam `2–5 mg` IV or, only if BP stable, propofol `20–50 mg` IV.',
      ] },
      { title: 'Give lipid', items: [
        '**Give lipid** `1.5 mL/kg` IV over `2–3 min` (over `1 min` in cardiac arrest).',
        '**Infuse** `15 mL/kg/h` IV.',
        '**Repeat bolus** if unstable after `5 min` (up to twice, `5 min` apart). Double infusion to `30 mL/kg/h`.',
        '**Limit total lipid** to `12 mL/kg`.',
      ] },
      { title: 'Cardiac arrest', items: [
        '**Start CPR.** Continue lipid as above.',
        '**Limit adrenaline** to `1 mcg/kg` IV per dose.',
        '**Use amiodarone** for arrhythmias. Avoid lignocaine (local anaesthetic).',
        '**Avoid** vasopressin, calcium channel blockers and beta-blockers.',
        '**Continue CPR.** Recovery may exceed `1 h`. Discuss bypass/extracorporeal membrane oxygenation with consultant.',
      ] },
    ],
    doses: [
      { label: 'Lipid emulsion 20%', text: '`1.5 mL/kg` IV over `2–3 min`, or `1 min` in cardiac arrest (`105 mL` at `70 kg`). Repeat up to twice `5 min` apart.', drug: 'intralipid' },
      { label: 'Lipid infusion', text: 'IV `15 mL/kg/h` (`1050 mL/h` at `70 kg`), double to `30 mL/kg/h` if unstable. Total limit `12 mL/kg` (`840 mL` at `70 kg`).', drug: 'intralipid' },
      { label: 'Midazolam', text: 'Seizures `2–5 mg` IV. Repeat as needed.', drug: 'midazolam' },
      { label: 'Propofol', text: 'Seizures with stable BP only `20–50 mg` IV.', drug: 'propofol' },
      { label: 'Adrenaline', text: 'Arrest ≤`1 mcg/kg` IV per dose. At `70 kg` maximum `70 mcg` (`0.7 mL` of `1:10,000` or `7 mL` of `1:100,000`). Never standard `1 mg`.', drug: 'adrenaline' },
      { label: 'Amiodarone', text: 'Ventricular arrhythmias `300 mg` IV.', drug: 'amiodarone' },
    ],
    pitfalls: [
      'Never substitute propofol for lipid (hypotension).',
      'NTFGH limits. Lignocaine `3 mg/kg` plain or `7 mg/kg` with adrenaline, ropivacaine `3 mg/kg`, bupivacaine `2 mg/kg`.',
      'Toxicity adds across agents. [Calculate maxima](#/tools/la-max). Delayed onset after plane blocks/catheter infusions.',
      'Use ultrasound, aspirate, inject slowly in increments, maintain conversation.',
    ],
    after: [
      'Monitor ≥`2 h` after isolated seizures, `4–6 h` after cardiac involvement. ICU after arrest.',
      'After lipid monitor pancreatitis (daily amylase/lipase for `2 days`).',
      'Record drug, dose, site and timing. Inform patient and file hospital incident report.',
    ],
    related: ['cardiac-arrest', 'bradycardia', 'tachycardia', 'high-spinal'],
  },

  // ---------------------------------------------------------------- high spinal
  {
    id: 'high-spinal',
    title: 'High or total spinal',
    summary: 'Ascending weakness or hypotension after neuraxial block.',
    recognise: [
      '**Onset** after spinal, epidural top-up, intrathecal catheter migration or nearby block.',
      '**Hypotension**, bradycardia, nausea, anxiety.',
      '**Arm/hand tingling or weakness**, weak voice, inability to cough, breathlessness.',
      '**Drowsiness**, apnoea, unconsciousness, arrest.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Stop epidural injection/infusion.**',
        '**Reassure.** Give `100%` mask oxygen.',
        '**Bag-mask ventilate** for weak breathing.',
        '**Treat hypotension and bradycardia immediately** with fluid, ephedrine, phenylephrine, atropine.',
      ] },
      { title: 'Then', items: [
        '**Intubate with consultant** using rapid sequence induction (RSI) for impaired speech, cough, breathing or declining consciousness.',
        '**Elevate legs.** Avoid steep head-down tilt (further hyperbaric spread).',
        '**Give adrenaline early** `10–50 mcg` IV for persistent hypotension.',
      ] },
      { title: 'If not improving', items: [
        '**Start [CPR](#/crisis/cardiac-arrest)** if pulseless.',
        '**Maintain ventilation and anaesthesia** until block resolves.',
      ] },
    ],
    doses: [
      { label: 'Ephedrine', text: '`5–10 mg` IV (`1–2 mL` of `5 mg/mL`).', drug: 'ephedrine' },
      { label: 'Phenylephrine', text: '`50–100 mcg` IV (`0.5–1 mL` of `100 mcg/mL`).', drug: 'phenylephrine' },
      { label: 'Atropine', text: '`0.6 mg` IV (`1 mL` of `600 mcg/mL`). Repeat to `3 mg`.', drug: 'atropine' },
      { label: 'Adrenaline', text: '`10–50 mcg` IV (`1–5 mL` of `1:100,000`). Increase for severe hypotension.', drug: 'adrenaline' },
      { label: 'Suxamethonium', text: 'RSI `1–1.5 mg/kg` IV. Reduce induction agent dose for hypotension.', drug: 'suxamethonium' },
    ],
    pitfalls: [
      'Reassure the patient and explain every action even if they cannot speak or breathe. Maintain anaesthesia/sedation after intubation to prevent awareness.',
      'Use test doses. Aspirate epidural catheter before each top-up. Inject slowly in small increments.',
    ],
    after: [
      'Ventilate until block recedes and breathing/cough strengthen (possibly hours).',
      'Document drugs, doses, block height and times. Await consultant catheter check before reuse.',
      'Consultant discusses event and possible awareness with patient.',
    ],
    related: ['hypotension', 'bradycardia', 'last', 'cardiac-arrest'],
  },

  // ---------------------------------------------------------------- MH
  {
    id: 'mh',
    title: 'Malignant hyperthermia (MH)',
    summary: 'Rising EtCO2 and tachycardia during or soon after volatile anaesthesia or suxamethonium.',
    recognise: [
      '**Rising EtCO2 despite increased ventilation** often comes first. Hot, rapidly exhausted soda lime.',
      '**Tachycardia**, arrhythmias, increased oxygen need, sweating, mottling.',
      '**Rigidity** or masseter spasm after suxamethonium. Temperature often rises late and rapidly.',
      '**Mixed respiratory/metabolic acidosis**, hyperkalaemia, later raised creatine kinase (CK).',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Stop suxamethonium and volatiles.** Switch off and remove vaporiser.',
        '**Hyperventilate** at `2–3` times normal minute volume with `100%` oxygen, maximum fresh gas flow.',
        '**Fit activated charcoal filters** on both limbs if available. Avoid machine-change delays.',
        '**Maintain total intravenous anaesthesia (TIVA)** with propofol and opioid.',
        '**Fetch dantrolene.** Recruit several people to mix.',
        '**Ask surgeon** to finish or abandon promptly when safe.',
      ] },
      { title: 'Then', items: [
        '**Give dantrolene** `2.5 mg/kg` IV immediately once mixed.',
        '**Repeat `1 mg/kg` IV every `5 min`** until EtCO2 <`6 kPa` (`45 mmHg`) and core temperature <`38.5 °C`.',
        '**Insert core probe, arterial line and urinary catheter.** Check gas, potassium, CK and clotting.',
        '**Cool above `38.5 °C`**, especially >`39 °C`. Use cold IV saline, groin/axillary ice packs and cold washouts.',
        '**Stop cooling** below `38 °C` to prevent overshoot.',
      ] },
      { title: 'If not improving', items: [
        '**Treat [hyperkalaemia](#/crisis/hyperkalaemia)** with calcium, insulin and glucose.',
        '**Treat arrhythmias** with amiodarone or beta-blocker. Avoid calcium channel blockers (collapse with dantrolene).',
        '**Give fluid** for dark urine (myoglobin). Target output >`2 mL/kg/h`.',
        '**Continue dantrolene** to `10 mg/kg`. Review the diagnosis if treatment fails. Exceed this dose only with consultant approval.',
      ] },
    ],
    doses: [
      { label: 'Dantrolene', text: '`2.5 mg/kg` IV (`175 mg` at `70 kg`), then `1 mg/kg` every `5 min` as needed, usually ≤`10 mg/kg` total.', drug: 'dantrolene' },
      { label: 'Mixing dantrolene', text: 'Verify label. Sterile water only, never saline/glucose. Classic `20 mg` plus `60 mL` (about `9` vials initially at `70 kg`). Faster mixing Agilus `120 mg` plus `20 mL`, Ryanodex `250 mg` in `5 mL`.' },
      { label: 'Calcium chloride 10%', text: 'Hyperkalaemia `10 mL` IV.', drug: 'calcium-chloride' },
      { label: 'Insulin and glucose', text: 'Hyperkalaemia. Soluble insulin `10 units` with glucose `25 g` IV.', drug: 'insulin' },
      { label: 'Amiodarone', text: 'Arrhythmias `300 mg` IV.', drug: 'amiodarone' },
      { label: 'Sodium bicarbonate 8.4%', text: 'Metabolic acidosis pH <`7.2`. Consultant-directed `50 mL` (`50 mmol`) IV.' },
    ],
    pitfalls: [
      'Rising EtCO2 has other causes too: check CO2 insufflation, light anaesthesia, sepsis, thyroid storm and exhausted soda lime.',
      'Treat unexplained rising EtCO2 with tachycardia as MH. Never await fever.',
      'Classic vials mix slowly. Mannitol causes diuresis.',
      'Alert consultant immediately for post-suxamethonium jaw rigidity. Possible MH requires TIVA if continuing.',
    ],
    after: [
      'ICU/HD ≥`24 h`. Continue dantrolene `1 mg/kg` every `4–6 h`, or `0.25 mg/kg/h`, for ≥`24 h`. Redose for recurrence.',
      'Check CK, potassium, renal function, coagulation and urine myoglobin.',
      'Consultant decides on 24-hour MH expert hotline (MHAUS).',
      'Consultant refers patient then family for MH testing. Record “MH susceptible” in Epic pending testing.',
      'Provide letter and alert card. Record times, drugs, doses, temperatures and blood results.',
    ],
    related: ['hyperkalaemia', 'tachycardia', 'cardiac-arrest'],
  },

  // ---------------------------------------------------------------- hyperkalaemia
  {
    id: 'hyperkalaemia',
    title: 'Hyperkalaemia',
    summary: 'Severe hyperkalaemia or ECG changes with raised potassium.',
    recognise: [
      '**Potassium** ≥`6.5 mmol/L` (severe) or raised with ECG changes.',
      '**ECG** peaked T waves, flat/absent P waves, wide QRS, sinusoidal pattern.',
      '**Bradycardia**, ventricular tachycardia/fibrillation, asystole.',
      '**Triggers** include renal failure, missed dialysis, suxamethonium in at-risk patients, massive transfusion, tourniquet/clamp release, malignant hyperthermia, acidosis.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Stop potassium**, including potassium chloride infusions.',
        '**Check blood gas potassium and ECG.** Haemolysis falsely elevates results.',
        '**Give calcium IV immediately** for ECG changes.',
        '**Increase mechanical ventilation.** Lower CO2 shifts potassium intracellularly.',
      ] },
      { title: 'Then', items: [
        '**Give soluble insulin** `10 units` with glucose `25 g` IV.',
        '**Nebulise salbutamol** `10–20 mg` if awake.',
        '**Discuss bicarbonate** with consultant for acidosis.',
        '**Recheck potassium and glucose.**',
      ] },
      { title: 'If not improving', items: [
        '**Repeat calcium** if ECG remains abnormal after `5–10 min`.',
        '**Request consultant referral** for dialysis.',
        'Treat arrest with rapid `10 mL` calcium chloride `10%` IV, insulin, glucose and bicarbonate. Your consultant may arrange dialysis during CPR.',
      ] },
    ],
    doses: [
      { label: 'Calcium chloride 10%', text: '`10 mL` IV over `5–10 min` via large vein (rapid in arrest). Repeat for persistent ECG changes.', drug: 'calcium-chloride' },
      { label: 'Calcium gluconate 10%', text: '`30 mL` IV over `10 min` equals `10 mL` calcium chloride.', drug: 'calcium-gluconate' },
      { label: 'Insulin and glucose', text: 'Soluble insulin `10 units` with glucose `25 g` IV (`250 mL` of `10%` over `15 min` or `50 mL` of `50%` via large vein).', drug: 'insulin' },
      { label: 'Dextrose infusion', text: 'If baseline glucose <`7 mmol/L`, consultant decides on a follow-up `10%` dextrose infusion.', drug: 'dextrose' },
      { label: 'Salbutamol', text: 'Awake `10–20 mg` nebulised.', drug: 'salbutamol' },
      { label: 'Sodium bicarbonate 8.4%', text: 'Severe acidosis/arrest `50 mL` (`50 mmol`) IV.' },
    ],
    pitfalls: [
      'Calcium protects for `30–60 min` without lowering potassium. Calcium chloride burns if extravasated. Use large/central vein.',
      'Calcium and bicarbonate precipitate together. Flush between or separate lines.',
      'Insulin is high alert. Use an insulin syringe and vial. Write “units” in full and have a second person check the dose.',
      '`10 units` equals only `0.1 mL`.',
      'Hypoglycaemia risk. Check glucose before insulin, every `30 min` for `2 h`, then hourly to ≥`6 h`.',
      '**No suxamethonium** in hyperkalaemia or after burns, crush injury, immobility or neuromuscular disease. Consultant intubates with rocuronium.',
    ],
    after: [
      'Recheck potassium at `1`, `2`, `4` and `6 h`. Continue glucose checks.',
      'Correct cause. Review drugs raising potassium. Persistent elevation/renal failure? Medical team decides on dialysis or binder.',
    ],
    related: ['cardiac-arrest', 'bradycardia', 'mh', 'haemorrhage'],
  },

  // ---------------------------------------------------------------- opioid overdose
  {
    id: 'opioid-overdose',
    title: 'Opioid overdose',
    summary: 'Drowsiness and slow breathing after opioids.',
    recognise: [
      '**Drowsy/unrousable**, shallow breathing `8/min` or less, snoring or obstruction.',
      '**Pinpoint pupils.**',
      '**CO2 rises first.** Oxygen delays desaturation.',
      '**Recovery or ward** after boluses, patient-controlled analgesia (PCA), intrathecal/epidural morphine (up to `24 h`).',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Stimulate.** Call name, shake, rub sternum.',
        '**Lift chin and thrust jaw.** Mask oxygen `15 L/min`.',
        '**Bag-mask ventilate** for severe bradypnoea/apnoea.',
        '**Stop opioids** (PCA, infusions, epidural).',
        '**Check glucose** and anaesthetic/drug charts.',
      ] },
      { title: 'Then', items: [
        '**Treat apnoea immediately.** Ventilate, give naloxone `400 mcg` IV.',
        '**On PCA** (RR `8` or less or sedation score `2` or above): stop PCA, give oxygen, call the acute pain service (APS) and give naloxone `100 mcg` IV every `5 min`. If RR is `6` or less, give the first dose immediately.',
        '**After epidural opioid:** give naloxone `40 mcg` IV, repeated as needed.',
        'After **other opioids**, if breathing slowly, titrate naloxone `40 mcg` IV every `2 min` until they rouse and ventilate effectively.',
        '**Give naloxone** `400 mcg` IM without IV access.',
        '**Exclude** residual paralysis, hypoglycaemia, stroke, hypercapnia, sepsis and benzodiazepines.',
      ] },
      { title: 'If not improving', items: [
        '**Reassess diagnosis** if unresponsive after `400 mcg` total. Continue ventilation.',
        '**Repeat boluses** for recurrent sedation. Start infusion. Arrange high dependency.',
        'For benzodiazepines, give flumazenil only if your consultant approves.',
      ] },
    ],
    doses: [
      { label: 'Naloxone IV, PCA', text: '`400 mcg` (`1 mL`) plus `3 mL` saline (`100 mcg/mL`). Give `100 mcg` every `5 min` until RR is above `8` and sedation score below `2`. If RR is `6` or less, give the first dose immediately. Call APS.', drug: 'naloxone' },
      { label: 'Naloxone IV, epidural', text: '`40 mcg` bolus, repeated as needed.', drug: 'naloxone' },
      { label: 'Naloxone IV, other opioids', text: 'Dilute `400 mcg` to `10 mL` with saline (`40 mcg/mL`). Give `40 mcg` (`1 mL`) every `2 min`. Apnoea requires ventilation and `400 mcg` immediately.', drug: 'naloxone' },
      { label: 'Naloxone IM', text: '`400 mcg` IM. Repeat after `2–3 min` if needed.', drug: 'naloxone' },
      { label: 'Naloxone infusion', text: 'Two-thirds effective cumulative dose hourly IV in saline. Titrate to breathing/sedation.', drug: 'naloxone' },
      { label: 'Flumazenil', text: 'Consultant only: `200 mcg` IV then `100 mcg` every minute to `1 mg`.', drug: 'flumazenil' },
    ],
    pitfalls: [
      'Risks include advanced age, renal failure, obstructive sleep apnoea, sedatives (benzodiazepines, gabapentinoids).',
      'Morphine/oxycodone outlast naloxone (`30–60 min`). Count breaths and assess sedation despite normal SpO2 on oxygen.',
      'Avoid full awakening. Excess reversal risks severe pain, agitation, hypertension, pulmonary oedema and arrhythmias.',
      'Chronic opioids? Use smaller increments to limit withdrawal. Flumazenil risks seizures, especially with chronic benzodiazepines.',
    ],
    after: [
      'Monitor ≥`4 h` after last naloxone, longer after slow-release, intrathecal or epidural opioids.',
      'Review with acute pain service. Reduce/stop PCA and add non-opioid analgesia.',
      'Document. Report contributing drug errors via hospital incident system.',
    ],
    related: ['hypoxia', 'hypoglycaemia', 'hypotension'],
  },

  // ---------------------------------------------------------------- hypoglycaemia
  {
    id: 'hypoglycaemia',
    title: 'Hypoglycaemia',
    summary: 'Low glucose or delayed awakening.',
    recognise: [
      '**Glucose** <`4 mmol/L`.',
      '**Awake** sweating, tremor, hunger, confusion, odd behaviour, drowsiness, seizures.',
      '**Anaesthesia masks signs.** Sweating, tachycardia, hypertension, delayed awakening, seizures.',
      '**Risks** include insulin infusion, fasting with insulin/sulphonylurea, liver disease, sepsis, alcohol, frailty, small size.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Check capillary glucose.** If uncertain send laboratory sample without delaying treatment.',
        '**Pause insulin infusion.**',
        '**Give glucose** `15–20 g` IV if anaesthetised, fasting or unable to swallow.',
        '**Give oral quick sugar** `15–20 g` if awake, swallowing safely and oral intake permitted.',
      ] },
      { title: 'Then', items: [
        '**Recheck after `10–15 min`.** Repeat glucose if <`4 mmol/L`.',
        '**Start glucose infusion** once >`4 mmol/L` if still fasting.',
        '**Restart insulin** at consultant-directed lower rate. Never omit insulin in type 1 diabetes.',
        '**Identify cause.**',
      ] },
      { title: 'If not improving', items: [
        '**Give glucagon** `1 mg` IM without IV access.',
        'Investigate recurrence. Check for sulphonylurea, long-acting insulin, liver failure, adrenal insufficiency and sepsis.',
        '**Recheck glucose** every `15–30 min` until stable.',
      ] },
    ],
    doses: [
      { label: 'Glucose 10% (or 20%)', text: 'Preferred `150–200 mL` of `10%` or `75–100 mL` of `20%` if available. IV over `15 min` (`15–20 g`).', drug: 'dextrose' },
      { label: 'Glucose 50%', text: 'Only without `10%` or `20%`. `30–40 mL` IV (`15–20 g`) via free-flowing large vein. Flush afterwards. Extravasation damages veins.', drug: 'dextrose' },
      { label: 'Glucagon', text: '`1 mg` IM. Less effective with liver disease, alcohol excess or starvation.' },
      { label: 'By mouth', text: 'Quick sugar `15–20 g` (fruit juice `150–200 mL`), then longer-acting snack.' },
    ],
    pitfalls: [
      'Mimics light anaesthesia. Check glucose in diabetes with tachycardia, sweating or delayed awakening.',
      'Beta-blockers mask warnings. Sulphonylureas/long-acting insulin risk recurrence for ≥`24 h`.',
      'Check anaesthetic chart for insulin given for hyperkalaemia.',
    ],
    after: [
      'Check glucose hourly until stable, then follow diabetes plan.',
      'Review medicines and fasting plan with medical team. Document episode and cause.',
    ],
    related: ['opioid-overdose', 'hyperkalaemia'],
  },

  // ---------------------------------------------------------------- neck haematoma
  {
    id: 'neck-haematoma',
    title: 'Neck haematoma after surgery',
    summary: 'Postoperative neck swelling with respiratory distress.',
    recognise: [
      '**Typically hours** after thyroid, parathyroid, carotid or anterior cervical spine surgery.',
      '**Tense swelling**, pain, pressure, wound/drain bleeding.',
      '**Dysphagia**, voice change, stridor, anxiety, tachypnoea.',
      '**SpO2 falls late.**',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Call surgeon and consultant immediately.** Bring difficult airway trolley.',
        '**Sit patient upright.** Mask oxygen `15 L/min`.',
        '**Open wound at bedside now** for stridor/worsening breathing. Never await theatre.',
      ] },
      { title: 'SCOOP: open the wound', items: [
        '**Skin exposure:** remove dressing to inspect wound.',
        '**Cut sutures** or remove clips.',
        '**Open skin.**',
        '**Open muscle layer.**',
        '**Pack loosely** with swab or leave open.',
      ] },
      { title: 'Then', items: [
        '**Transfer to theatre** for haemostasis.',
        '**Assign most experienced anaesthetist** for difficult intubation. Prepare front of neck airway.',
        '**Anticipate persistent airway swelling** despite decompression.',
        '**Follow [CICO](#/crisis/cico)** if oxygenation fails.',
      ] },
    ],
    pitfalls: [
      'External swelling underestimates laryngeal oedema from obstructed venous drainage.',
      'Avoid sedatives. Agitation may indicate hypoxia.',
      'Anyone trained can open wound safely and quickly for threatened airway.',
    ],
    after: [
      'High dependency or ICU. Rebleeding possible within `24 h`.',
      'Record times, actions and operators. Debrief team.',
    ],
    related: ['cico', 'failed-intubation', 'hypoxia'],
  },

  // ---------------------------------------------------------------- equipment failure
  {
    id: 'equipment-failure',
    title: 'Oxygen, ventilator or power failure',
    summary: 'Equipment failure. Hand-ventilate.',
    recognise: [
      '**Oxygen alarm**, falling pipeline pressure, flow and inspired oxygen. Normal pressure suggests wrong gas.',
      '**Ventilator fault**, absent breaths or persistent low-pressure/disconnection alarm.',
      '**Power loss**, lights/screens/machine off or battery takeover.',
      '**Vaporiser empty, leaking or faulty.** Falling end-tidal agent, rising pulse/BP, movement.',
    ],
    steps: [
      { title: 'Immediately', items: [
        '**Check** SpO2, EtCO2, chest movement, pulse.',
        '**Hand-ventilate.**',
        '**Open backup oxygen cylinder** for oxygen alarm/low inspired oxygen.',
        '**Disconnect wall oxygen too** if inspired oxygen low despite normal pressure. Pipeline takes priority.',
        '**Disconnect machine** for ventilation failure unexplained within seconds.',
        '**Use self-inflating bag** with portable oxygen cylinder or room air without oxygen supply.',
      ] },
      { title: 'Then', items: [
        '**Switch to IV propofol** without fresh gas/vaporiser or on self-inflating bag.',
        '**Conserve cylinder oxygen.** Lower fresh gas flow, monitor gauge, hand-ventilate if ventilator oxygen-driven.',
        '**Check machine/monitor batteries** during blackout. Get torch/phone light. Monitor failure? Palpate pulse, measure BP manually.',
        '**Pause surgery** when safe.',
        '**Ask theatre team** to call technicians and fetch spare machine, monitor, cylinders and suction.',
      ] },
      { title: 'If not improving', items: [
        '**Switch machines** or use portable ventilator with consultant.',
        '**Follow [hypoxia](#/crisis/hypoxia)** for persistent desaturation on self-inflating bag.',
        '**Check pump function** and pump/suction power or batteries. Prepare manual suction.',
      ] },
    ],
    doses: [
      { label: 'Propofol', text: 'After volatile stops, `0.5–1 mg/kg` IV then `4–10 mg/kg/h` or target-controlled infusion. Reduce for hypotension.', drug: 'propofol' },
    ],
    pitfalls: [
      'Before lists check each theatre’s self-inflating bag, mask and full portable oxygen cylinder.',
      'Flowmeters cannot restore supply. Air provides only `21%` oxygen.',
      'Give propofol early to prevent awakening/awareness.',
      'Notify theatre coordinator. Pipeline/power failure may affect several theatres.',
    ],
    after: [
      'Withdraw and label faulty equipment. File hospital incident report.',
      'Record event, times, lowest SpO2 and treatment.',
      'Consultant informs patient of any awareness/harm risk. Debrief team.',
    ],
    related: ['hypoxia', 'high-airway-pressure', 'cardiac-arrest'],
  },
];
