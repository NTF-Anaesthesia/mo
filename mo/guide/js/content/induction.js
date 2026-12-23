export default {
  id: 'induction',
  title: 'Induction and airway',
  group: 'workflow',
  summary: 'Follow a supervised induction, confirm ventilation and recognise when to change airway plans.',
  topics: [
    {
      id: 'ga-steps',
      title: 'GA induction and preoxygenation',
      level: 'core',
      summary: 'Follow the 16 steps of a routine general anaesthetic (GA), including oxygen checks before drugs.',
      blocks: [
        {
          t: 'key',
          items: [
            'Never induce alone. Agree the plan before sign-in.',
            'Preoxygenate every patient. Report end-tidal oxygen (EtO2) before drugs.',
            'Announce falling oxygen saturation immediately. Never wait for `85%`.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          text: 'Get consultant permission for each case. They stay beside you in your first weeks. Agree what to draw up to avoid waste.',
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'Sign in before step one',
          items: [
            'Start the surgical safety checklist with the anaesthetic unit (AU) nurse. Confirm identity, operation, side, site marking and consent.',
            'Check machine, drugs, working pulse oximeter, allergies, airway and aspiration risks and expected blood loss.',
          ],
        },
        {
          t: 'steps',
          items: [
            'Check intravenous (IV) access. Flush freely without pain or swelling. Add a three-way extension if needed.',
            'Record baseline pulse oximetry, electrocardiogram (ECG) and blood pressure. Confirm AU nurse ready, airway agreed, suction on, oral and nasal airways handy.',
            'Raise the head `20–30°` if safe. Give `100%` oxygen at `10 L/min` or more. Seal over nose and mouth. Watch reservoir bag and capnography. Allow `3 min` of normal breathing or, if rushed, `8` deep breaths in `60 s`.',
            'Read EtO2 aloud. Handbook minimum `>80%`. Aim for `≥90%`.',
            {
              title: 'Give IV drugs slowly.',
              text: 'Follow prescribed order and doses (usually opioid then induction agent). Watch patient and monitor.',
            },
            {
              title: 'Confirm unconsciousness.',
              text: 'Call their name, tap shoulder or stroke lashes gently for loss of blink.',
            },
            'Begin [mask ventilation](#/learn/induction/mask-sga) as agreed.',
            'Give the agreed relaxant if needed. The handbook checks bagging first. Your consultant may give it immediately as relaxation often improves ventilation. Report difficulty without delay.',
            'Maintain oxygenation and anaesthesia with vapour or propofol throughout paralysis.',
            'Insert the planned [supraglottic airway](#/learn/induction/mask-sga) or [tracheal tube](#/learn/induction/intubation).',
            'Bag by hand. Confirm bilateral chest rise, bilateral air entry on auscultation and sustained capnography.',
            'Switch to ventilator. Set inspired oxygen (FiO2), total fresh gas flow, end-tidal sevoflurane if used and ventilator settings.',
            'Tape airway and eyes.',
            'Add gastric tube, temperature probe and bite block as needed.',
            'Help with [positioning](#/learn/maintenance/temp-pos-abx). Hold airway and circuit. Recheck capnography after every move.',
            'Secure circuit on angle board after final positioning.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: "The EtO2 won't rise?",
          items: [
            'A motionless reservoir bag or low EtO2 suggests leakage. Check beard, missing teeth, nasogastric tube, mask size and grip.',
            'Reseat with two hands or patient help. Tell your consultant.',
          ],
        },
        {
          t: 'details',
          title: 'Who loses oxygen reserve quickly?',
          blocks: [
            {
              t: 'p',
              text: 'Preoxygenation replaces nitrogen in the lungs with oxygen. Saturation can fall rapidly below `90%`. Your consultant chooses extra support.',
            },
            {
              t: 'dl',
              items: [
                {
                  term: 'Obese',
                  def: 'Less oxygen reserve when lying flat. Ramp until the ear is level with the top of the breastbone, add gentle positive mask pressure and nasal oxygen.',
                },
                {
                  term: 'Late pregnancy',
                  def: 'Uterus elevates diaphragm and demand rises. Tilt left, head up for the full `3 min`.',
                },
                { term: 'Children', def: 'High demand for size. Work quickly with a skilled consultant.' },
                {
                  term: 'Sick (sepsis, bleeding, lung disease)',
                  def: 'Little reserve and poorly ventilated lung. Prepare everything before maximising preoxygenation.',
                },
              ],
            },
            {
              t: 'dl',
              items: [
                {
                  term: 'Apnoeic oxygenation',
                  def: 'Nasal oxygen reaches lungs through an open airway even without breathing, extending safe apnoea.',
                },
                {
                  term: 'Nasal prongs during laryngoscopy',
                  def: 'Fit under mask. Increase to `15 L/min` once asleep.',
                },
                {
                  term: 'High-flow nasal oxygen (HFNO)',
                  def: 'Wide prongs deliver warmed humidified oxygen up to `50–70 L/min` before and during apnoea in high-risk patients.',
                },
              ],
            },
          ],
        },
        {
          t: 'script',
          title: 'Words at induction',
          lines: [
            'To the patient: "This mask is just oxygen. It will feel snug. Take normal, easy breaths for me."',
            'To the patient: "You may feel a cold or stinging feeling in your arm. That\'s the medicine. You\'ll start to feel sleepy."',
            'To the team: "Fentanyl in. Propofol going in now."',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'What goes wrong at induction',
          items: [
            'Low blood pressure, most of all in older, frail and sick patients: [hypotension](#/crisis/hypotension).',
            'Difficult bagging, falling saturation or laryngospasm: [hypoxia](#/crisis/hypoxia), [laryngospasm](#/crisis/laryngospasm).',
            'A reaction to a drug just given (often the antibiotic or the muscle relaxant): [anaphylaxis](#/crisis/anaphylaxis).',
          ],
        },
        { t: 'scenario', id: 'first-induction' },
        {
          t: 'quiz',
          id: 'induction-ga-steps-q',
          items: [
            {
              q: 'EtO2 remains `72%` after `3 min`. The bag barely moves. What next?',
              options: [
                'Induce now',
                'Reseat the mask, check flow and report the reading',
                'Ask for a breath hold',
              ],
              answer: 1,
              explain: 'Air leaking around the mask dilutes the oxygen. Use two hands if necessary.',
            },
            {
              q: 'Saturation falls from `99%` to `93%` during laryngoscopy. When do you speak up?',
              options: ['Immediately', 'Below `90%`', 'After the next attempt'],
              answer: 0,
              explain: 'An early warning gives the team time to pause and oxygenate.',
            },
            {
              q: 'Your consultant steps out before induction. What can you do?',
              options: [
                'Give the opioid',
                'Induce with the nurse',
                'Prepare monitors and call your consultant back',
              ],
              answer: 2,
              explain: 'Wait for your consultant before giving induction drugs.',
            },
          ],
        },
      ],
    },
    {
      id: 'induction-drugs',
      title: 'Induction drug choices',
      level: 'core',
      summary: 'Compare agents, anticipate hypotension and time each injection.',
      blocks: [
        {
          t: 'key',
          items: [
            'Agree each intravenous (IV) dose, dilution and volume before drawing up.',
            'Reduce doses in older, frail, sick or hypovolaemic patients.',
            'Titrate slowly during routine induction. Watch blood pressure (BP) and response.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          text: 'Always obtain consultant approval. For sick, bleeding or septic patients they must be present.',
        },
        { t: 'h', text: 'Which drug, when' },
        {
          t: 'dl',
          items: [
            {
              term: 'Propofol',
              def: 'Suppresses airway reflexes for easy laryngeal mask insertion. Hypotension, apnoea and injection pain.',
            },
            {
              term: 'Ketamine',
              def: 'Shock or asthma. Bronchodilates, usually preserves breathing. Raises pulse, BP and secretions. Vivid dreams. Severe catecholamine depletion risks hypotension or apnoea.',
            },
            {
              term: 'Etomidate',
              def: 'Sick or cardiac patients. Jerking, nausea, injection pain and adrenal suppression.',
            },
            {
              term: 'Thiopentone',
              def: 'Classic rapid sequence induction agent. Stops seizures. Hypotension, severe extravasation or intra-arterial injury. Dangerous in porphyria.',
            },
          ],
        },
        {
          t: 'drugs',
          ids: ['propofol', 'ketamine', 'etomidate', 'thiopentone', 'fentanyl', 'midazolam'],
          title: 'Induction doses for this patient',
        },
        { t: 'h', text: 'Before the first injection' },
        {
          t: 'list',
          items: [
            'Resuscitate first in bleeding, hypovolaemia or sepsis. Have a vasopressor ready. A weak heart or tight aortic valve tolerates hypotension poorly.',
            'Ask about earlier sedatives and opioids. Both reduce requirements. Slower circulation delays the effect, so wait before repeating a dose.',
            'Discuss anxiety or heavy alcohol use. Your consultant may request midazolam for anxiety.',
          ],
        },
        { t: 'h', text: 'Giving it safely' },
        {
          t: 'steps',
          items: [
            'Read each label every time. Verify patient, drug, dose, dilution, route, timing, speed and allergies.',
            'Check free cannula flow. Extravasation prevents effect and thiopentone damages tissue.',
            'Cycle BP every `1–2 min` around induction.',
            'Give fentanyl a few minutes before laryngoscopy if planned. Peak at `3–5 min` blunts the response and reduces induction dose.',
            'Talk during slow induction. Stop at loss of response. You may need only part of the syringe.',
            'Flush cannula and extension to prevent accidental dosing later, even in recovery.',
            'Watch closely. BP often bottoms out minutes later before surgery.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Falling blood pressure',
          items: [
            'Announce readings. Ask your consultant about reducing excessive vapour or propofol while maintaining anaesthesia.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'At NTFGH',
          items: [
            'Give fluid and IV boluses as directed. We usually use [phenylephrine](#/drugs/phenylephrine) for a normal or fast pulse and [ephedrine](#/drugs/ephedrine) for a slow pulse.',
          ],
        },
        { t: 'scenario', id: 'hypotension-induction' },
        {
          t: 'quiz',
          id: 'induction-drugs-q',
          items: [
            {
              q: 'A frail patient has barely responded to the first small dose. What should you consider?',
              options: [
                'Give the rest at once',
                'Check access and allow time for circulation',
                'Switch immediately to another agent',
              ],
              answer: 1,
              explain:
                'Delayed onset can lead to accidental overdosing. Check for swelling and discuss the response.',
            },
            {
              q: 'Why give planned fentanyl a few minutes before laryngoscopy?',
              options: ['To time its peak effect', 'To cause paralysis', 'To prevent hypotension'],
              answer: 0,
              explain:
                'Its peak helps blunt the pulse and pressure response. Rapid large doses risk chest rigidity.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { text: 'All drugs and doses', href: '#/drugs' },
            { text: 'Drug safety', href: '#/learn/start/drug-safety', note: 'the rights, labels and checks' },
            { text: 'Rapid sequence induction', href: '#/learn/induction/rsi' },
            { text: 'The sick patient', href: '#/learn/patients/sick-patient' },
            { text: 'TIVA, TCI pumps and EEG monitoring', href: '#/learn/setup/tiva-eeg' },
            { text: 'Crisis card: hypotension', href: '#/crisis/hypotension' },
          ],
        },
      ],
    },
    {
      id: 'mask-sga',
      title: 'Bag-mask and supraglottic airways',
      level: 'core',
      summary: 'Establish a seal, recognise poor ventilation and insert a supraglottic airway (SGA).',
      blocks: [
        {
          t: 'key',
          items: [
            'Watch chest movement, bag resistance and capnography with every breath.',
            'Ask for help early. Use two hands if the seal is poor.',
            'An SGA sits above the cords and cannot reliably prevent aspiration.',
          ],
        },
        { t: 'h', text: 'Ventilate by mask' },
        {
          t: 'steps',
          items: [
            'Position in sniffing position or ramp in obesity. Your consultant may keep dentures for the seal. Remove before laryngoscopy.',
            'Check suction, `100%` oxygen and full reservoir. Set adjustable pressure-limiting valve near `20 cmH2O`.',
            '**C grip** with thumb and index finger holding mask.',
            '**E grip** with remaining fingers along jawbone. Under-chin pressure pushes tongue back.',
            'Lift face into mask without pushing down.',
            'Squeeze over `1 s` at `10–12` breaths per minute. Aim for `6–8 mL/kg` ideal body weight.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: "Don't push hard",
          text: 'Pushing above `20 cmH2O` inflates the stomach, worsens bagging and risks regurgitation. Troubleshoot immediately.',
        },
        { t: 'h', text: 'Stiff bag, leak or tiny trace' },
        {
          t: 'list',
          items: [
            'Call your consultant immediately. Tilt head, lift chin and reseat mask. Hold with both thumbs and thrust jaw forwards. Ask an assistant to bag.',
            'Use an [oral airway](#/learn/setup/airway-kit) only when deeply asleep. Avoid nasal airways with suspected skull base fracture. Your consultant decides on deepening, relaxation or an SGA.',
            'If ventilation fails and saturation falls, say “I cannot ventilate”. Follow the [difficult airway plan](#/learn/induction/difficult-airway).',
          ],
        },
        {
          t: 'details',
          title: 'Why bagging gets hard',
          blocks: [
            {
              t: 'list',
              items: [
                'Light anaesthesia: coughing, laryngospasm (the vocal cords clamp shut).',
                'The tongue falling back.',
                'A poor seal: beard, no teeth, nasogastric tube.',
                'Obesity and sleep apnoea.',
                'A stiff chest (bronchospasm, opioid chest wall rigidity) or a stomach full of gas.',
              ],
            },
          ],
        },
        {
          t: 'figure',
          id: 'lma',
          caption: 'Tip at the oesophageal entrance behind the larynx, bowl facing the laryngeal opening.',
        },
        {
          t: 'p',
          text: 'Prefer a second-generation device with a gastric drain for rescue. A laryngeal mask airway (LMA) or i-gel suits many short, fasted elective cases. Discuss a cuffed tube for [aspiration risk](#/learn/preop/fasting), high pressures or limited airway access.',
        },
        { t: 'h', text: 'Putting it in' },
        {
          t: 'steps',
          items: [
            {
              title: 'LMA.',
              text: 'Flatten fully deflated cuff. Lubricate back only. Gel in bowl risks blockage or coughing.',
            },
            {
              title: 'i-gel.',
              text: 'Lubricate non-inflatable cuff back, sides and front per packet. Avoid airway opening.',
            },
            {
              title: 'Confirm depth.',
              text: 'Regular breathing, absent eyelash reflex, no response to firm jaw thrust. Propofol suppresses reflexes well.',
            },
            'Open mouth in sniffing position or request jaw thrust.',
            'Grip LMA like a pen at cuff junction or i-gel along bite block.',
            'Slide tip smoothly against hard palate then down posterior throat to firm resistance.',
            {
              title: 'Inflate LMA only.',
              text: 'Gauge pressure at most `60 cmH2O`, usually well below printed maximum volume.',
            },
            {
              title: 'Bag gently.',
              text: 'Easy ventilation, chest rise, square capnography and no audible leak at normal tidal volumes.',
            },
            'Add bite block unless integrated. Tape.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          text: 'First weeks require consultant beside you. After one or two failed tries, stop, oxygenate by mask and let them take over.',
        },
        { t: 'h', text: 'Problems and fixes' },
        {
          t: 'dl',
          items: [
            {
              term: 'Coughing, gagging, breath-holding',
              def: 'Likely light. Stop pushing, maintain oxygen and alert consultant to consider deepening.',
            },
            {
              term: 'Noisy, high-pitched breathing (or none), oxygen saturation (SpO2) falling',
              def: 'Likely laryngospasm (closed cords). Call help, `100%` oxygen, jaw thrust, tight seal and gentle continuous pressure. [Laryngospasm](#/crisis/laryngospasm).',
            },
            {
              term: 'Big leak, small tidal volumes',
              def: 'Check size, insertion depth and cuff pressure (overfilled or underfilled). With your consultant, advance, reinsert or change size.',
            },
            {
              term: 'Hard to ventilate, sloping capnograph',
              def: 'Folded tip, displaced epiglottis or bronchospasm. Listen to the chest. Try jaw thrust, withdraw slightly and advance or reinsert with your consultant.',
            },
            {
              term: 'Gurgling over the stomach',
              def: 'Reduce excessive pressure, check position and pass gastric tube through drain.',
            },
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Fluid in the tube or vomiting',
          text: 'Call immediately. Head down, suction through SGA, `100%` oxygen. Leave SGA unless consultant directs otherwise. They decide on intubation. [Aspiration](#/crisis/aspiration).',
        },
        { t: 'crisis', id: 'laryngospasm' },
        { t: 'scenario', id: 'laryngospasm-emergence' },
        {
          t: 'quiz',
          id: 'induction-mask-q',
          items: [
            {
              q: 'One-handed bagging gives little chest movement. What next?',
              options: ['Squeeze harder', 'Speak up, reposition and use two hands', 'Wait for saturation to fall'],
              answer: 1,
              explain: 'An assistant can squeeze while you lift the jaw and seal the mask.',
            },
            {
              q: 'Coughing, gagging and breath-holding follow LMA insertion after propofol. Why?',
              options: [
                'The LMA is too big',
                'The patient is not deep enough',
                'The patient has a difficult airway',
                'The cuff is not inflated enough',
              ],
              answer: 1,
              explain:
                'Active reflexes suggest light anaesthesia. Stop pushing, maintain oxygen, watch for laryngospasm and alert your consultant to consider deepening.',
            },
          ],
        },
      ],
    },
    {
      id: 'intubation',
      title: 'Tracheal intubation',
      level: 'core',
      summary: 'Position the patient, obtain a view and confirm tube position and depth.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Position** sniffing for most. Ramp in obesity until ear aligns with top of breastbone.',
            '**Poor view or tube stuck:** stop, mask oxygenate and tell your consultant.',
            '**Confirm tracheal placement:** require sustained capnography even if you saw the tube pass.',
            '**Document:** record view, technique and depth for the next anaesthetist.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          items: [
            'Never work alone without prior consultant permission. They stay beside you initially and may take over anytime.',
            'Let them decide after a poor first view. Repeated attempts bruise the airway and worsen conditions.',
          ],
        },
        {
          t: 'check',
          id: 'induction-intubation-check',
          title: 'Ready to intubate',
          items: [
            'Suction on, the sucker within reach of your right hand',
            'Laryngoscope light bright. Blades size `3` and `4`. Video laryngoscope if planned',
            'Tube chosen and its cuff tested. Stylet or bougie. A tube one size smaller at hand',
            'Cuff syringe, tape or tie, bite block, filter and catheter mount',
            'Capnography connected and working',
            'Patient preoxygenated, positioned and fully relaxed. Your consultant beside you',
          ],
        },
        { t: 'h', text: 'Positioning' },
        {
          t: 'p',
          text: 'Flex the neck on a firm `7–10 cm` pillow and extend the head to align mouth, throat and larynx. Raise the patient’s face to your lower breastbone level.',
        },
        { t: 'h', text: 'Direct laryngoscopy' },
        {
          t: 'steps',
          items: [
            'Scissor mouth open with right thumb on lower teeth and index finger on upper teeth.',
            'Left hand holds laryngoscope. Enter from right, sweep tongue left.',
            'Follow tongue to uvula then epiglottis.',
            'Place Macintosh tip in vallecula between tongue base and epiglottis.',
            'Lift along handle up and away. **Never lever on upper teeth** (fracture risk).',
            'Report Cormack–Lehane grade to consultant.',
            'Enter from right mouth corner. Watch cuff pass `1–2 cm` beyond cords.',
            'Hold at teeth. Request stylet removal, inflate cuff, connect and bag.',
          ],
        },
        {
          t: 'details',
          title: 'Cormack–Lehane grades',
          blocks: [
            {
              t: 'dl',
              items: [
                { term: 'Grade `1`', def: 'Most of the glottis seen.' },
                { term: 'Grade `2`', def: 'Only the back of the glottis (or just the cartilages behind it) seen.' },
                {
                  term: 'Grade `3`',
                  def: 'Epiglottis only. Tell your consultant, optimise position and external manipulation, then switch to video. Never pass a bougie blindly.',
                },
                { term: 'Grade `4`', def: 'Not even the epiglottis: stop and oxygenate.' },
              ],
            },
          ],
        },
        { t: 'h', text: 'Improving the view' },
        {
          t: 'list',
          items: [
            '**Video first where available** improves view and first-pass success. Match stylet or bougie to blade. Watch tip cross cords onscreen.',
            '**External manipulation** with right hand on thyroid cartilage. Ask assistant to hold best position.',
            '**Bougie** for restricted view (grade `2b`) or video. Direct or video vision only. Never advance blindly or seek hold-up (trauma, pneumothorax).',
            '**Railroad** tube over bougie with scope in place. If caught on cords, rotate tube quarter-turn anticlockwise.',
          ],
        },
        { t: 'h', text: 'Confirming and securing' },
        {
          t: 'steps',
          items: [
            'Confirm sustained normal waveform. Reject one or two fading breaths.',
            'Check bilateral rise, equal axillary breath sounds and silence over stomach.',
            'At teeth, women usually size `7.0` at `21 cm`, men `8.0` at `23 cm`.',
            'Suspect right main bronchus if left chest stops moving, oxygen saturation (SpO2) falls and pressures rise.',
            'Gauge cuff `20–30 cmH2O`. Higher injures trachea, lower leaks.',
            'Tape or tie. Add bite block if needed.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'No sustained waveform',
          items: [
            'Announce presumed oesophageal placement and call your consultant. Remove the tube and mask ventilate unless tracheal placement is immediately confirmed by a valid alternative. If in doubt, take it out.',
            'Your consultant may confirm with video laryngoscopy or bronchoscopy while the team checks circuit and sampling line. With proven tracheal placement consider complete obstruction or cardiac arrest. Effective compressions usually produce a trace.',
          ],
        },
        {
          t: 'figure',
          id: 'capnography',
          caption: 'Look for a sustained square trace. Check sudden loss immediately.',
        },
        { t: 'h', text: 'Record it' },
        {
          t: 'list',
          items: [
            '**Chart** grade, blade/device, bougie or external pressure, attempts, tube size and depth at teeth.',
            '**Difficult airway** document findings, successes and failures. Consultant informs patient, flags notes and supplies alert letter.',
          ],
        },
        { t: 'scenario', id: 'desat-intubated' },
        {
          t: 'quiz',
          id: 'induction-intubation-q',
          items: [
            {
              q: 'Two small waves then a flat trace despite breath sounds. What next?',
              options: [
                'Wait for desaturation',
                'Announce possible oesophageal placement and prepare to remove the tube',
                'Advance the tube',
              ],
              answer: 1,
              explain: 'Transmitted sounds and transient gastric gas can mislead.',
            },
            {
              q: 'A `1.6 m` woman has a tube at `26 cm` at teeth, falling SpO2 and only right chest movement. Why?',
              options: [
                'Bronchospasm',
                'A pneumothorax on the left',
                'The tube is in the right main bronchus',
                'The tube is in the oesophagus',
              ],
              answer: 2,
              explain:
                'Deep tubes favour the wider, straighter right main bronchus, excluding the left lung. Alert your consultant. They usually deflate, withdraw to `21 cm`, reinflate and listen again.',
            },
            {
              q: 'Only the epiglottis is visible. What do you do?',
              options: [
                'Pass a bougie blindly',
                'Lift against the teeth',
                'Report grade `3`, oxygenate and optimise with your consultant',
              ],
              answer: 2,
              explain: 'Blind advancement risks trauma. Change position or technique before another attempt.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { text: 'Rapid sequence induction', href: '#/learn/induction/rsi' },
            { text: "When it's difficult", href: '#/learn/induction/difficult-airway' },
            { text: 'Airway equipment', href: '#/learn/setup/airway-kit' },
            { text: 'When breathing or oxygen goes wrong', href: '#/learn/maintenance/intraop-problems' },
            { text: 'Airway 3D models', href: '../../airway-3d-models.html', note: 'the anatomy, in 3D' },
          ],
        },
      ],
    },
    {
      id: 'rsi',
      title: 'Rapid sequence induction (RSI)',
      level: 'core',
      summary: 'Prepare for aspiration risk and agree the rescue plan before induction.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Aspiration risk** — rapid sequence induction (RSI) minimises time from lost reflexes to cuffed tube to protect lungs.',
            '**Consultant leads** — prepare precise doses and voice the failed-intubation plan.',
            '**Oxygen first** — report falling saturation immediately. Agree any gentle ventilation with your consultant.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          text: 'Never start an RSI without your consultant in the room. If the patient regurgitates, head down, suction, call out, and use the [aspiration](#/crisis/aspiration) card.',
        },
        { t: 'h', text: 'Assess aspiration risk' },
        {
          t: 'p',
          text: 'Flag inadequate [fasting](#/learn/preop/fasting), acute abdomen, obstruction, trauma, poorly controlled diabetes, significant reflux, obesity and pregnancy from mid-term. Report opioids and [medicines that delay gastric emptying](#/learn/preop/medicines), even without symptoms. Your consultant decides whether RSI is needed.',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Bleeding tonsil',
          text: 'Call your consultant now. Swallowed blood hides the loss and means a full stomach. Resuscitate first with large-bore access, crossmatch and fluid or blood. Test two suctions and prepare for consultant-led RSI.',
        },
        {
          t: 'check',
          id: 'induction-rsi-check',
          title: 'RSI ready',
          items: [
            'Plan agreed with your consultant and said to the team, including what happens if intubation fails',
            'Suction switched on, the sucker under the pillow or in your hand',
            'Drugs precalculated, drawn up and labelled. Vasopressor ready',
            'Sugammadex dose worked out and in the room if rocuronium is used',
            'Bougie, smaller tube, video laryngoscope and supraglottic airway (SGA) at hand',
            'Head up `20–30°` (aim for `30°` when feasible). Nasogastric tube aspirated if one is in',
            'Preoxygenated to end-tidal oxygen (EtO2) `90%` or more',
          ],
        },
        { t: 'h', text: 'Intravenous relaxants' },
        {
          t: 'compare',
          cols: [
            {
              title: 'Suxamethonium',
              items: [
                '`1–1.5 mg/kg` total body weight.',
                'Onset `45–60 s`. Wait for twitching (fasciculations) to stop, though it may be absent. Lasts `5–10 min`.',
                'Check [suxamethonium contraindications](#/learn/maintenance/nmb-reversal) with your consultant before drawing up.',
              ],
            },
            {
              title: 'Rocuronium',
              items: [
                'Aim `1–1.2 mg/kg` ideal body weight. Handbook `1 mg/kg` lean body weight.',
                'Onset `60–90 s`, duration `45–60 min` or longer.',
                '[Sugammadex](#/drugs/sugammadex) `16 mg/kg` reverses within minutes.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Confirm the weight used for rocuronium',
          items: [
            'Without obesity ideal weight approximates actual. Lean weight often reaches only `65–80%` of actual, risking underdosing and delayed onset.',
            'In obesity consultant chooses ideal or lean. Always confirm dose and basis.',
            'Enter height and sex. Calculator uses ideal weight for rocuronium. At a body mass index of `30` or more induction agents and fentanyl use lean weight.',
          ],
        },
        { t: 'tool', id: 'rsi' },
        { t: 'h', text: 'Step by step' },
        {
          t: 'steps',
          items: [
            'Give an intravenous opioid if requested, induction agent then immediate relaxant. Flush between and after. Coordinate cricoid pressure below.',
            'Handbook withholds bagging until confirmation. With desaturation risk or onset, consultant may allow gentle ventilation ≤ `15 cmH2O`, always below `20 cmH2O`.',
            'Intubate at full relaxation (see onset times above).',
            'Inflate cuff. Confirm sustained capnography and bilateral air entry. Await instruction to release cricoid unless earlier release needed below.',
            'Declare [failed intubation](#/crisis/failed-intubation) if necessary. Follow plan, oxygenate by mask or supraglottic airway (SGA). Consultant decides whether to wake.',
          ],
        },
        { t: 'h', text: 'Cricoid pressure' },
        {
          t: 'list',
          items: [
            '**Consultant decides** as benefit is debated. Anaesthetic unit nurse presses cricoid towards spine to occlude oesophagus.',
            '**Landmark** complete cartilage ring just below thyroid cartilage.',
            '**Pressure** about `10 N` (`1 kg`) during induction, then `30 N` (`3 kg`) once unconscious.',
            '**Release** on intubator request after confirmation. Release earlier if pressure impedes mask ventilation, laryngoscopy or tube passage.',
            '**Also release** before rescue SGA insertion or with active vomiting (oesophageal tear risk).',
          ],
        },
        { t: 'scenario', id: 'rsi-appendix' },
        {
          t: 'quiz',
          id: 'induction-rsi-q',
          items: [
            {
              q: 'Who needs RSI? Select all that apply.',
              options: [
                'A man with small bowel obstruction who has been vomiting',
                'A fasted, fit woman for an elective knee arthroscopy',
                'A man who ate a full lunch `2 h` ago, for an urgent fracture fixation',
                'A young woman with acute appendicitis',
              ],
              answer: [0, 2, 3],
              explain:
                'Obstruction, recent food and acute abdomen are handbook indications. The fit fasted elective patient has no added risk.',
            },
            {
              q: 'Saturation falls before intubation. What comes first?',
              options: [
                'Continue in silence',
                'Announce the fall and support oxygenation with your consultant',
                'Apply more cricoid pressure',
              ],
              answer: 1,
              explain: 'Gentle ventilation may be needed. Release pressure if it impedes ventilation.',
            },
            {
              q: 'Why have sugammadex in the room?',
              options: [
                'To reverse suxamethonium',
                'To guarantee breathing',
                'To allow urgent rocuronium reversal if waking is necessary',
              ],
              answer: 2,
              explain: 'Reversal cannot overcome obstruction or residual anaesthetic effects. Keep oxygenating.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { text: 'Preoxygenation and apnoea time', href: '#/learn/induction/ga-steps' },
            { text: "When it's difficult", href: '#/learn/induction/difficult-airway' },
            { text: 'The sick patient', href: '#/learn/patients/sick-patient' },
            { text: 'Fasting', href: '#/learn/preop/fasting' },
            { text: 'Thyroidectomy and waking', href: '#/learn/maintenance/emergence' },
            { text: 'RSI drug sheet', href: '#/tools/rsi' },
          ],
        },
      ],
    },
    {
      id: 'difficult-airway',
      title: 'Difficult and failed airway',
      level: 'beyond',
      summary: 'Recognise failed oxygenation and help the team move through Plans A to D.',
      blocks: [
        {
          t: 'key',
          items: [
            'Share predicted difficulty before induction. Screening can miss problems.',
            'Call early. Track attempts, time and oxygen saturation (SpO2).',
            'Anyone can declare “cannot intubate, cannot oxygenate” (CICO).',
          ],
        },
        { t: 'h', text: 'The predicted difficult airway' },
        {
          t: 'list',
          items: [
            '**Day before** report restricted mouth opening, stiff neck, previous difficulty, neck tumour or radiotherapy to consultant.',
            '**Options** second anaesthetist, surgeon standing by or awake flexible scope/video intubation with airway local anaesthetic and light sedation.',
            '**After difficulty** consultant informs patient and [records an alert](#/learn/induction/intubation) in notes and patient letter.',
          ],
        },
        { t: 'h', text: 'Difficult Airway Society (DAS) 2025 plans' },
        {
          t: 'steps',
          items: [
            '**A · Intubate.** Prepare video laryngoscopy. Limit attempts to `3` plus `1` by the most experienced operator. On failure declare [failed intubation](#/crisis/failed-intubation) and bring the emergency front of neck access kit.',
            '**B · Supraglottic airway (SGA).** Prepare a second-generation device. Maximum `3` attempts. If oxygenation returns, pause. Usually wake for elective surgery. If unsuccessful, announce failure and open the kit.',
            '**C · Mask.** Assist one final optimised two-person attempt with adjuncts, adequate depth and full relaxation. If successful, wake. Otherwise declare [CICO](#/crisis/cico).',
            '**D · Emergency front of neck access.** The most skilled operator acts immediately. Pass equipment and continue oxygen from above.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: "Don't keep trying the same thing",
          text: 'Repeated laryngoscopy causes bleeding and swelling, risking CICO. Watch time and SpO2 and speak up if the team fixates on intubation.',
        },
        { t: 'h', text: 'Your role as the medical officer' },
        {
          t: 'list',
          items: [
            'Ask anaesthetic or circulating nurse for consultant if absent and another anaesthetist immediately.',
            'Bring the difficult airway trolley into theatre. Learn location in week one.',
            'Give `100%` oxygen. Two-handed mask between attempts and nasal oxygen if available.',
            'Announce attempts and time since induction.',
            'Report oxygen saturation (SpO2), pulse, blood pressure and capnography.',
            'Have a smaller tube, bougie and sugammadex ready. Repeat instructions back and confirm completion.',
          ],
        },
        {
          t: 'script',
          title: 'Words that move the team on',
          lines: [
            '"I need help in theatre 5 now: we can\'t intubate."',
            '"SpO2 is `82%` and falling. We can\'t ventilate with the mask or the SGA. This is CICO."',
            '“Front of neck access kit open. Scalpel, bougie and size `6` tube ready.”',
          ],
        },
        { t: 'crisis', id: 'failed-intubation' },
        { t: 'crisis', id: 'cico' },
        { t: 'scenario', id: 'cant-intubate' },
        {
          t: 'quiz',
          id: 'induction-difficult-q',
          items: [
            {
              q: 'Three failed intubations, SpO2 `94%` and falling. Next DAS step?',
              options: [
                'A fourth attempt with the same blade',
                'A second-generation SGA to oxygenate (plan B)',
                'Front of neck access straight away',
                'More propofol and keep trying',
              ],
              answer: 1,
              explain:
                'Declare failed intubation and oxygenate via Plan B SGA. Only the most experienced operator may attempt a fourth intubation. Front of neck access follows inability to oxygenate.',
            },
            {
              q: 'Which of these is CICO?',
              options: [
                "Can't intubate, but the mask keeps the SpO2 at `95%`",
                "Can't intubate. The SGA and two-handed mask ventilation both fail. SpO2 falling",
                'A grade `3` view at the first look',
                'SpO2 `92%` with the tube in and a good capnography trace',
              ],
              answer: 1,
              explain:
                'CICO requires failed intubation and failed oxygenation by SGA and mask. Declare aloud and proceed to front of neck access. If either oxygenates, pause and usually wake.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            {
              text: 'Airway assessment',
              href: '#/learn/preop/history-exam',
              note: 'spotting it before induction',
            },
            { text: 'Supraglottic airways', href: '#/learn/induction/mask-sga' },
            { text: 'Airway equipment', href: '#/learn/setup/airway-kit', note: 'the difficult airway trolley' },
            { text: 'How to call for help and speak up', href: '#/learn/start/calling-for-help' },
            { text: 'Crisis card: hypoxia', href: '#/crisis/hypoxia' },
            { text: 'Airway blocks for awake intubation', href: '../../airway.html' },
          ],
        },
      ],
    },
  ],
};
