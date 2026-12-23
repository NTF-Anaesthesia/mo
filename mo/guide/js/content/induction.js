export default {
  id: 'induction',
  title: 'Induction and airway',
  group: 'workflow',
  summary: 'Induce GA with your consultant, confirm ventilation and recognise when to change plans.',
  topics: [
    {
      id: 'ga-steps',
      title: 'GA induction and preoxygenation',
      level: 'core',
      summary: 'Follow the sixteen steps of routine GA induction, including preoxygenation.',
      blocks: [
        {
          t: 'key',
          items: [
            'Never induce alone. Agree on the plan with your consultant before sign-in.',
            'Preoxygenate every patient and report EtO2 before giving drugs.',
            'Announce any fall in SpO2 immediately. Do not wait for `85%`.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          text: 'Obtain your consultant’s permission for each case. They stay beside you in your first few weeks. Check what to draw up to avoid wastage.',
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'Sign in before induction',
          items: [
            'Start the surgical safety checklist with the AU nurse. Confirm identity, operation, side, site marking and consent.',
            'Check the machine, drugs and pulse oximeter function. Review allergies, airway and aspiration risks and expected blood loss.',
          ],
        },
        {
          t: 'steps',
          items: [
            'Check that the IV line flushes freely without pain or swelling. Attach a three-way extension if needed.',
            'Record baseline SpO2, ECG and BP. Check that the AU nurse is ready and suction is on. Confirm the airway device and have oral and nasal airways on standby.',
            'Raise the head `20–30°` if safe. Preoxygenate with `100%` O2 at `10 L/min` or more. Seal the mask over the nose and mouth. Watch the bag and capnogram during `3 min` of normal breathing or, if rushed, `8` deep breaths in `60 s`.',
            'Read out the EtO2. Aim for `>80%` as per the handbook, ideally `≥90%`.',
            {
              title: 'Give the IV drugs slowly.',
              text: 'Follow the agreed doses and sequence, usually opioid then induction agent. Watch the patient and monitors.',
            },
            {
              title: 'Check for loss of consciousness.',
              text: 'Call the patient’s name, gently tap the shoulder or check for loss of the eyelash reflex.',
            },
            'Start [mask ventilation](#/learn/induction/mask-sga) as agreed with your consultant.',
            'If a muscle relaxant is needed, the handbook advises confirming adequate bagging first. Your consultant may give it immediately as muscle relaxation often improves ventilation. Report any difficulty promptly.',
            'Maintain oxygenation throughout NMB and continue anaesthesia with a volatile agent or propofol.',
            'Insert the planned [SGA](#/learn/induction/mask-sga) or [ETT](#/learn/induction/intubation).',
            'Bag by hand. Check for bilateral chest rise, bilateral air entry on auscultation and a sustained capnogram.',
            'Switch to the ventilator. Adjust FiO2, total fresh gas flow, end-tidal sevoflurane if used and ventilator settings.',
            'Secure the airway device with tape and tape the eyes closed.',
            'Insert a gastric tube, temperature probe and bite block as required.',
            'Support the airway and circuit during [positioning](#/learn/maintenance/temp-pos-abx). Recheck capnography after each move.',
            'Secure the circuit on the angle board after final positioning.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'If EtO2 remains low',
          items: [
            'Poor bag movement or low EtO2 suggests a leak. Check mask size and grip. A beard, missing teeth or an NGT may affect the seal.',
            'Reapply the mask with both hands or ask the patient to help. Inform your consultant.',
          ],
        },
        {
          t: 'details',
          title: 'Who desaturates quickly?',
          blocks: [
            {
              t: 'p',
              text: 'Preoxygenation replaces nitrogen in the lungs with O2. SpO2 can drop rapidly below `90%`. Your consultant decides on additional support.',
            },
            {
              t: 'dl',
              items: [
                {
                  term: 'Obesity',
                  def: 'O2 reserve falls when supine. Ramp till the ear is level with the sternal notch. Add gentle positive mask pressure and nasal O2.',
                },
                {
                  term: 'Late pregnancy',
                  def: 'The uterus elevates the diaphragm and O2 demand rises. Preoxygenate head up with left tilt for the full `3 min`.',
                },
                { term: 'Children', def: 'O2 requirements are high for their size. Work quickly with an experienced consultant.' },
                {
                  term: 'Sepsis, haemorrhage or lung disease',
                  def: 'These patients have little reserve and may ventilate poorly. Prepare everything before maximising preoxygenation.',
                },
              ],
            },
            {
              t: 'dl',
              items: [
                {
                  term: 'Apnoeic oxygenation',
                  def: 'Nasal O2 can reach the lungs through a patent airway during apnoea, prolonging safe apnoea time.',
                },
                {
                  term: 'Nasal prongs during laryngoscopy',
                  def: 'Place the prongs under the mask. Increase O2 flow to `15 L/min` once the patient loses consciousness.',
                },
                {
                  term: 'HFNO',
                  def: 'Wide prongs deliver warmed, humidified O2 at up to `50–70 L/min` before and during apnoea in high-risk patients.',
                },
              ],
            },
          ],
        },
        {
          t: 'script',
          title: 'At induction',
          lines: [
            '**Patient** “This mask is for oxygen. It’ll feel snug. Just breathe normally.”',
            '**Patient** “Your arm may feel cold or sting a little as the drug goes in. You’ll start to feel drowsy.”',
            '**Team** “I’ve given the fentanyl. I’m giving propofol now.”',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'What to look out for at induction',
          items: [
            'Watch for [hypotension](#/crisis/hypotension), particularly in elderly, frail or unwell patients.',
            'If bagging is difficult or SpO2 falls, refer to [hypoxia](#/crisis/hypoxia) and consider [laryngospasm](#/crisis/laryngospasm).',
            'Consider [anaphylaxis](#/crisis/anaphylaxis) after a drug, especially an antibiotic or muscle relaxant.',
          ],
        },
        { t: 'scenario', id: 'first-induction' },
        {
          t: 'quiz',
          id: 'induction-ga-steps-q',
          items: [
            {
              q: 'EtO2 is still `72%` after `3 min` and the bag barely moves. What next?',
              options: [
                'Induce now',
                'Reseat the mask, check flow and report the reading',
                'Ask for a breath hold',
              ],
              answer: 1,
              explain: 'A leak dilutes inspired O2. Use both hands to improve the seal if needed.',
            },
            {
              q: 'SpO2 falls from `99%` to `93%` during laryngoscopy. When should you alert the team?',
              options: ['Immediately', 'Below `90%`', 'After the next attempt'],
              answer: 0,
              explain: 'Early warning gives the team time to pause and oxygenate.',
            },
            {
              q: 'Your consultant steps out before induction. What can you do?',
              options: [
                'Give the opioid',
                'Induce with the AU nurse',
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
      title: 'Choosing the induction drugs',
      level: 'core',
      summary: 'Choose drugs and doses with your senior and anticipate hypotension.',
      blocks: [
        {
          t: 'key',
          items: [
            'Confirm each IV dose, dilution and volume with your senior before drawing up.',
            'Reduce doses in elderly, frail, unwell or hypovolaemic patients.',
            'For routine induction, titrate slowly and watch the patient’s response and BP.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          text: 'Always get consultant approval. Your consultant must be present for unwell, bleeding or septic patients.',
        },
        { t: 'h', text: 'Choice of induction agent' },
        {
          t: 'dl',
          items: [
            {
              term: 'Propofol',
              def: 'Propofol suppresses airway reflexes and facilitates LMA insertion. Watch for hypotension, apnoea and pain on injection.',
            },
            {
              term: 'Ketamine',
              def: 'Ketamine is useful in shock or asthma. It causes bronchodilatation and usually preserves spontaneous ventilation. HR, BP and secretions increase. Vivid dreams may occur. Severe catecholamine depletion predisposes to hypotension or apnoea.',
            },
            {
              term: 'Etomidate',
              def: 'Consider etomidate in unwell or cardiac patients. It may cause myoclonus, nausea, injection pain and adrenal suppression.',
            },
            {
              term: 'Thiopentone',
              def: 'This traditional RSI agent also terminates seizures. It can cause hypotension and is dangerous in porphyria. Extravasation or intra-arterial injection risks severe injury.',
            },
          ],
        },
        {
          t: 'drugs',
          ids: ['propofol', 'ketamine', 'etomidate', 'thiopentone', 'fentanyl', 'midazolam'],
          title: 'Induction doses for this patient',
        },
        { t: 'h', text: 'Before induction' },
        {
          t: 'list',
          items: [
            'Resuscitate first in haemorrhage, hypovolaemia or sepsis. Have a vasopressor ready. Patients with poor cardiac function or severe AS tolerate hypotension poorly.',
            'Prior sedatives and opioids reduce requirements. Ask what was given. Allow for prolonged circulation time before repeating a dose.',
            'Discuss anxiety and heavy alcohol intake with your consultant, who may request midazolam for anxiety.',
          ],
        },
        { t: 'h', text: 'Giving the induction drugs' },
        {
          t: 'steps',
          items: [
            'Read each label every time. Verify patient, drug, dose, dilution, route, timing, rate and allergies.',
            'Ensure free IV flow. Extravasation prevents the intended effect and thiopentone can damage tissue.',
            'Cycle BP every `1–2 min` around induction.',
            'Give fentanyl a few minutes before laryngoscopy if planned. It peaks at `3–5 min`, blunts the response and reduces induction requirements.',
            'Talk to the patient as you titrate slowly. Stop at loss of response. You may need only part of the syringe.',
            'Flush the IV cannula and extension to prevent inadvertent dosing later, even in PACU.',
            'Watch the BP closely. It is often lowest minutes later, before surgery starts.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'If BP falls',
          items: [
            'Read out the BP. Ask your consultant about reducing excessive volatile agent or propofol while maintaining anaesthesia.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'At NTFGH',
          items: [
            'Give fluids and IV boluses as directed. We usually use [phenylephrine](#/drugs/phenylephrine) for normal or high HR and [ephedrine](#/drugs/ephedrine) for low HR.',
          ],
        },
        { t: 'scenario', id: 'hypotension-induction' },
        {
          t: 'quiz',
          id: 'induction-drugs-q',
          items: [
            {
              q: 'A frail patient has barely responded to a small initial dose. What should you do?',
              options: [
                'Give the rest at once',
                'Check the IV line and allow for a prolonged circulation time',
                'Switch immediately to another agent',
              ],
              answer: 1,
              explain:
                'Repeating too soon risks overdose. Check for IV site swelling and discuss the response with your consultant.',
            },
            {
              q: 'Why give fentanyl a few minutes before laryngoscopy?',
              options: ['To time its peak effect', 'To cause paralysis', 'To prevent hypotension'],
              answer: 0,
              explain:
                'At peak effect, fentanyl blunts the rise in HR and BP. Large doses given rapidly may cause chest wall rigidity.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { text: 'All drugs and doses', href: '#/drugs' },
            { text: 'Drug safety', href: '#/learn/start/drug-safety', note: 'drug checks and labelling' },
            { text: 'RSI', href: '#/learn/induction/rsi' },
            { text: 'The sick patient', href: '#/learn/patients/sick-patient' },
            { text: 'TIVA, TCI pumps and EEG monitoring', href: '#/learn/setup/tiva-eeg' },
            { text: 'Hypotension crisis card', href: '#/crisis/hypotension' },
          ],
        },
      ],
    },
    {
      id: 'mask-sga',
      title: 'Mask ventilation and SGAs',
      level: 'core',
      summary: 'Obtain a good mask seal, recognise inadequate ventilation and insert an SGA.',
      blocks: [
        {
          t: 'key',
          items: [
            'Feel the bag resistance and watch chest movement and capnography with each breath.',
            'Ask for help early. Use both hands if the seal is poor.',
            'An SGA sits above the cords and does not reliably protect against aspiration.',
          ],
        },
        { t: 'h', text: 'Bagging by mask' },
        {
          t: 'steps',
          items: [
            'Use the sniffing position or ramp in obesity. Your consultant may retain dentures for a better seal. Remove them before laryngoscopy.',
            'Check suction, `100%` O2 and a full reservoir bag. Set the APL valve near `20 cmH2O`.',
            'Form a **C** with your thumb and index finger to hold the mask.',
            'Form an **E** along the mandible with your other fingers. Pressure under the chin pushes the tongue back.',
            'Lift the face into the mask without pressing down.',
            'Squeeze over `1 s` at `10–12` breaths/min. Aim for `6–8 mL/kg` IBW.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Avoid excessive pressure',
          text: 'Pressures above `20 cmH2O` may distend the stomach, worsen bagging and precipitate regurgitation. Identify the cause of difficult ventilation immediately.',
        },
        { t: 'h', text: 'Stiff bag, mask leak or small capnogram' },
        {
          t: 'list',
          items: [
            'Call your consultant immediately. Tilt the head, lift the chin and reseat the mask. Hold with both thumbs and apply jaw thrust while an assistant bags.',
            'Use an [oral airway](#/learn/setup/airway-kit) only in a deeply unconscious patient. Avoid nasal airways in suspected skull base fracture. Your consultant decides on deeper anaesthesia, a muscle relaxant or an SGA.',
            'If ventilation fails and SpO2 falls, say “I cannot ventilate” and follow the [difficult airway plan](#/learn/induction/difficult-airway).',
          ],
        },
        {
          t: 'details',
          title: 'Why is bagging difficult?',
          blocks: [
            {
              t: 'list',
              items: [
                'Light anaesthesia may cause coughing or laryngospasm.',
                'The tongue may fall back and obstruct the airway.',
                'A beard, missing teeth or an NGT can impair the seal.',
                'Bagging may be difficult in patients with obesity or OSA.',
                'Consider bronchospasm, opioid-induced chest wall rigidity or gastric distension.',
              ],
            },
          ],
        },
        {
          t: 'figure',
          id: 'lma',
          caption: 'The tip sits at the oesophageal inlet behind the larynx, with the bowl facing the glottis.',
        },
        {
          t: 'p',
          text: 'An LMA or i-gel suits many short elective cases in fasted patients. For rescue, prefer a second-generation SGA with a gastric drain. Discuss a cuffed ETT for [aspiration risk](#/learn/preop/fasting), high pressures or limited airway access.',
        },
        { t: 'h', text: 'Inserting an SGA' },
        {
          t: 'steps',
          items: [
            {
              title: 'LMA.',
              text: 'Deflate and flatten the cuff. Lubricate the back only. Gel in the bowl can cause obstruction or coughing.',
            },
            {
              title: 'i-gel.',
              text: 'Lubricate the back, sides and front of the non-inflatable cuff as directed. Avoid the airway opening.',
            },
            {
              title: 'Look for regular breathing, loss of the eyelash reflex and no response to firm jaw thrust. Propofol suppresses airway reflexes well.',
              text: 'Regular breathing, absent eyelash reflex, no response to firm jaw thrust. Propofol suppresses reflexes well.',
            },
            'Open the mouth in the sniffing position or ask for jaw thrust.',
            'Hold the LMA like a pen at the cuff junction or the i-gel along the bite block.',
            'Slide the tip along the hard palate and down the posterior pharyngeal wall till you feel firm resistance.',
            {
              title: 'Inflate LMA only.',
              text: 'Use a manometer to keep cuff pressure at or below `60 cmH2O`. You usually need less than the stated maximum volume.',
            },
            {
              title: 'Bag gently.',
              text: 'Check for easy ventilation, chest rise, a square capnogram and no audible leak at normal tidal volumes.',
            },
            'Add a bite block unless built in. Tape the SGA in place.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          text: 'Have your consultant beside you in the first few weeks. After one or two failed attempts, stop, oxygenate by mask and let your consultant take over.',
        },
        { t: 'h', text: 'Problems after SGA insertion' },
        {
          t: 'dl',
          items: [
            {
              term: 'Coughing, gagging, breath-holding',
              def: 'Suspect light anaesthesia. Stop advancing, maintain oxygenation and alert your consultant to consider deepening anaesthesia.',
            },
            {
              term: 'High-pitched or absent breath sounds with falling SpO2',
              def: 'Suspect [laryngospasm](#/crisis/laryngospasm) with closure of the cords. Call for help, give `100%` O2, apply jaw thrust and maintain gentle continuous positive pressure with a tight mask seal.',
            },
            {
              term: 'Large leak with low tidal volumes',
              def: 'Check size, depth and cuff pressure for overinflation or underinflation. Advance, reinsert or change size with your consultant.',
            },
            {
              term: 'Difficult ventilation with a sloping capnogram',
              def: 'Consider a folded tip, displaced epiglottis or bronchospasm. Auscultate the chest. With your consultant, try jaw thrust, withdraw slightly and readvance, or reinsert the SGA.',
            },
            {
              term: 'Gurgling over the stomach',
              def: 'Reduce excessive airway pressure, check the SGA position and pass a gastric tube through the drain channel.',
            },
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Vomiting or fluid in the SGA',
          text: 'Call for help immediately. Tilt head down, suction through the SGA and give `100%` O2. Leave it in place unless your consultant directs otherwise. They decide on intubation. See [aspiration](#/crisis/aspiration).',
        },
        { t: 'crisis', id: 'laryngospasm' },
        { t: 'scenario', id: 'laryngospasm-emergence' },
        {
          t: 'quiz',
          id: 'induction-mask-q',
          items: [
            {
              q: 'There is minimal chest rise with a one-handed mask seal. What do you do next?',
              options: ['Squeeze harder', 'Speak up, reposition and use two hands', 'Wait for SpO2 to fall'],
              answer: 1,
              explain: 'Ask an assistant to bag while you lift the jaw and maintain a two-handed seal.',
            },
            {
              q: 'The patient coughs, gags and holds their breath after LMA insertion with propofol. Why?',
              options: [
                'The LMA is too big',
                'Anaesthesia is too light',
                'The patient has a difficult airway',
                'The cuff is not inflated enough',
              ],
              answer: 1,
              explain:
                'Active reflexes suggest light anaesthesia. Stop advancing, maintain oxygenation, watch for laryngospasm and alert your consultant to consider deepening anaesthesia.',
            },
          ],
        },
      ],
    },
    {
      id: 'intubation',
      title: 'Tracheal intubation',
      level: 'core',
      summary: 'Position the patient, obtain a view and confirm ETT position and depth.',
      blocks: [
        {
          t: 'key',
          items: [
            'Use the **sniffing position** for most patients. In obesity, ramp till the ear is level with the sternal notch.',
            'If the **view is poor or the ETT sticks**, stop, oxygenate by mask and tell your consultant.',
            '**Confirm a sustained capnogram** even if you saw the ETT pass the cords.',
            '**Document** the view, technique and ETT depth for the next anaesthetist.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          items: [
            'Never intubate alone without prior consultant approval. Initially your consultant stays beside you and may take over anytime.',
            'If the first view is poor, let your consultant decide. Repeated attempts cause bruising and make intubation harder.',
          ],
        },
        {
          t: 'check',
          id: 'induction-intubation-check',
          title: 'Before intubation',
          items: [
            'Switch on suction and keep the Yankauer within reach of your right hand.',
            'Check for a bright laryngoscope light. Prepare size `3` and `4` blades and a video laryngoscope if planned.',
            'Select the ETT and test its cuff. Prepare a stylet or bougie and an ETT one size smaller.',
            'Prepare the cuff syringe, tape or tie, bite block, filter and catheter mount.',
            'Check that capnography is connected and working.',
            'Ensure your consultant is beside you and the patient is preoxygenated, positioned and fully relaxed.',
          ],
        },
        { t: 'h', text: 'Positioning' },
        {
          t: 'p',
          text: 'Flex the neck on a firm `7–10 cm` pillow and extend the head to align the oral, pharyngeal and laryngeal axes. Raise the face to your lower sternum level.',
        },
        { t: 'h', text: 'Direct laryngoscopy' },
        {
          t: 'steps',
          items: [
            'Scissor the mouth open with your right thumb on the lower teeth and index finger on the upper teeth.',
            'Hold the laryngoscope in your left hand. Enter from the right and sweep the tongue left.',
            'Follow the tongue to the uvula, then the epiglottis.',
            'Place the Macintosh blade tip in the vallecula between the tongue base and epiglottis.',
            'Lift up and away along the handle. **Never lever on the upper teeth** as you may fracture them.',
            'Tell your consultant the Cormack–Lehane grade.',
            'Pass the ETT from the right corner of the mouth. Watch the cuff pass `1–2 cm` beyond the cords.',
            'Hold the ETT at the teeth. Ask for stylet removal, inflate the cuff, connect and bag.',
          ],
        },
        {
          t: 'details',
          title: 'Cormack–Lehane grades',
          blocks: [
            {
              t: 'dl',
              items: [
                { term: 'Grade `1`', def: 'You can see most of the glottis.' },
                { term: 'Grade `2`', def: 'You can see only the posterior glottis or arytenoids.' },
                {
                  term: 'Grade `3`',
                  def: 'Only the epiglottis is visible. Inform your consultant, optimise position and external laryngeal manipulation, then switch to video. Never pass a bougie blindly.',
                },
                { term: 'Grade `4`', def: 'You cannot see the epiglottis. Stop and oxygenate.' },
              ],
            },
          ],
        },
        { t: 'h', text: 'Improving the view' },
        {
          t: 'list',
          items: [
            'Use **video laryngoscopy** first where available for a better view and first-pass success. Match the stylet or bougie to the blade. Watch the tip pass the cords on screen.',
            '**Manipulate the thyroid cartilage** with your right hand. Ask your assistant to maintain the best position.',
            'Use a **bougie** for a limited view (grade `2b`) or with video. Advance under direct or video vision only. Blind passage or seeking hold-up risks trauma and pneumothorax.',
            '**Railroad the ETT** over the bougie with the scope in place. If it catches on the cords, rotate it a quarter turn anticlockwise.',
          ],
        },
        { t: 'h', text: 'Confirming and securing the ETT' },
        {
          t: 'steps',
          items: [
            'Confirm a sustained normal capnogram. One or two fading waveforms are insufficient.',
            'Check for bilateral chest rise, equal air entry in both axillae and no breath sounds over the stomach.',
            'At the teeth, usual ETT sizes and depths are `7.0` at `21 cm` for women and `8.0` at `23 cm` for men.',
            'Suspect right main bronchus intubation if the left chest stops moving, SpO2 falls and airway pressures rise.',
            'Measure cuff pressure and aim for `20–30 cmH2O`. Higher pressures risk tracheal injury and lower pressures risk leaks.',
            'Tape or tie the ETT and insert a bite block if needed.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'No sustained capnogram',
          items: [
            'Announce presumed oesophageal intubation and call your consultant. Remove the ETT and bag by mask unless a valid alternative immediately confirms tracheal placement. **If in doubt, take it out.**',
            'Your consultant may use video laryngoscopy or bronchoscopy while the team checks the circuit and sampling line. If tracheal placement is confirmed, consider complete obstruction or cardiac arrest. Effective compressions usually produce a trace.',
          ],
        },
        {
          t: 'figure',
          id: 'capnography',
          caption: 'Look for a sustained square waveform. Investigate sudden loss of the trace immediately.',
        },
        { t: 'h', text: 'What to document' },
        {
          t: 'list',
          items: [
            '**Record** the grade, blade or device, bougie use, external pressure, attempts, ETT size and depth at the teeth.',
            'For a **difficult airway**, document findings, successes and failures. Your consultant informs the patient, flags the notes and issues an alert letter.',
          ],
        },
        { t: 'scenario', id: 'desat-intubated' },
        {
          t: 'quiz',
          id: 'induction-intubation-q',
          items: [
            {
              q: 'You hear breath sounds but see two small waves then a flat trace. What next?',
              options: [
                'Wait for desaturation',
                'Announce possible oesophageal intubation and prepare to remove the ETT',
                'Advance the ETT',
              ],
              answer: 1,
              explain: 'Transmitted breath sounds and transient CO2 from the stomach can be misleading.',
            },
            {
              q: 'A `1.6 m` woman has an ETT at `26 cm` at the teeth. SpO2 falls and only the right chest moves. Why?',
              options: [
                'Bronchospasm',
                'A pneumothorax on the left',
                'The ETT is in the right main bronchus',
                'The ETT is in the oesophagus',
              ],
              answer: 2,
              explain:
                'A deep ETT favours the wider, straighter right main bronchus, excluding the left lung. Alert your consultant, who usually deflates the cuff, withdraws to `21 cm`, reinflates and auscultates again.',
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
            { text: 'RSI', href: '#/learn/induction/rsi' },
            { text: 'Difficult airway', href: '#/learn/induction/difficult-airway' },
            { text: 'Airway equipment', href: '#/learn/setup/airway-kit' },
            { text: 'Ventilation and oxygenation problems', href: '#/learn/maintenance/intraop-problems' },
            { text: 'Airway 3D models', href: '../../airway-3d-models.html', note: 'airway anatomy' },
          ],
        },
      ],
    },
    {
      id: 'rsi',
      title: 'RSI',
      level: 'core',
      summary: 'Assess aspiration risk and agree on a rescue plan before induction.',
      blocks: [
        {
          t: 'key',
          items: [
            'In patients at **high aspiration risk**, RSI shortens the interval between loss of airway reflexes and securing a cuffed ETT.',
            '**Your consultant leads RSI.** Precalculate doses and brief the team on the failed intubation plan.',
            '**Prioritise oxygenation.** Report falling SpO2 immediately. Agree on any gentle ventilation with your consultant.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          text: 'Never start RSI without your consultant in OT. If the patient regurgitates, tilt head down, suction, call for help and follow the [aspiration](#/crisis/aspiration) card.',
        },
        { t: 'h', text: 'Assess aspiration risk' },
        {
          t: 'p',
          text: 'Highlight inadequate [fasting](#/learn/preop/fasting), acute abdomen, obstruction, trauma, poorly controlled DM, significant GERD, obesity and pregnancy from mid-term. Report opioids and [drugs that delay gastric emptying](#/learn/preop/medicines) even without symptoms. Your consultant decides on RSI.',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Bleeding tonsil',
          text: 'Call your consultant now. Swallowed blood masks blood loss. Assume a full stomach. Resuscitate first with large-bore IV access, GXM and fluids or blood. Test both suction units and prepare for consultant-led RSI.',
        },
        {
          t: 'check',
          id: 'induction-rsi-check',
          title: 'Before RSI',
          items: [
            'Brief the team on the plan agreed with your consultant, including failed intubation.',
            'Switch on suction and keep the Yankauer under the pillow or in your hand.',
            'Precalculate doses, draw up and label the drugs. Keep a vasopressor ready.',
            'If using rocuronium, calculate the sugammadex dose and have it in OT.',
            'Keep a bougie, smaller ETT, video laryngoscope and SGA handy.',
            'Tilt head up `20–30°`, aiming for `30°` where feasible. Aspirate the NGT if present.',
            'Preoxygenate to an EtO2 of `90%` or more.',
          ],
        },
        { t: 'h', text: 'IV muscle relaxants' },
        {
          t: 'compare',
          cols: [
            {
              title: 'Suxamethonium',
              items: [
                'Give `1–1.5 mg/kg` TBW.',
                'Onset is `45–60 s` and duration `5–10 min`. Wait for fasciculations to cease, though they may be absent.',
                'Check [suxamethonium contraindications](#/learn/maintenance/nmb-reversal) with your consultant before drawing up.',
              ],
            },
            {
              title: 'Rocuronium',
              items: [
                'Aim for `1–1.2 mg/kg` IBW. The handbook quotes `1 mg/kg` LBW.',
                'Onset is `60–90 s` and the block lasts `45–60 min` or longer.',
                '[Sugammadex](#/drugs/sugammadex) `16 mg/kg` reverses the block within minutes.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Which weight to use for rocuronium',
          items: [
            'Without obesity, IBW approximates TBW. LBW may be only `65–80%` of TBW, risking underdosing and delayed onset.',
            'In obesity, your consultant chooses IBW or LBW. Confirm the dose and weight used.',
            'Enter height and sex. The calculator uses IBW for rocuronium. At BMI `30` or above it uses LBW for induction agents and fentanyl.',
          ],
        },
        { t: 'tool', id: 'rsi' },
        { t: 'h', text: 'Conduct of RSI' },
        {
          t: 'steps',
          items: [
            'Give an IV opioid if requested, then the induction agent followed immediately by the muscle relaxant. Flush between and after drugs. Coordinate cricoid pressure as below.',
            'The handbook advises no bagging until ETT placement is confirmed. If desaturation is likely or SpO2 falls, your consultant may allow gentle ventilation at `≤15 cmH2O`, always below `20 cmH2O`.',
            'Intubate at full muscle relaxation (see onset times above).',
            'Inflate the cuff. Confirm sustained capnography and bilateral air entry. Await instructions to release cricoid pressure unless earlier release is indicated below.',
            'Declare [failed intubation](#/crisis/failed-intubation) if necessary. Follow the plan and oxygenate by mask or SGA. Your consultant decides whether to allow emergence.',
          ],
        },
        { t: 'h', text: 'Cricoid pressure' },
        {
          t: 'list',
          items: [
            '**Your consultant decides** as the benefit is debated. The AU nurse presses the cricoid towards the spine to occlude the oesophagus.',
            'Feel for the **cricoid**, the complete ring just below the thyroid cartilage.',
            'Apply about `10 N` (`1 kg`) during induction, then `30 N` (`3 kg`) once unconscious.',
            '**Release** at the intubator’s request after confirmation, or earlier if pressure impedes mask ventilation, laryngoscopy or ETT passage.',
            '**Release before rescue SGA insertion** and if the patient actively vomits. Maintaining pressure during vomiting risks an oesophageal tear.',
          ],
        },
        { t: 'scenario', id: 'rsi-appendix' },
        {
          t: 'quiz',
          id: 'induction-rsi-q',
          items: [
            {
              q: 'Which patients would you consider for RSI? Select all that apply.',
              options: [
                'A man with small bowel obstruction who has been vomiting',
                'A fasted, fit woman for an elective knee arthroscopy',
                'A man for urgent fracture fixation who ate a full lunch `2 h` ago',
                'A young woman with acute appendicitis',
              ],
              answer: [0, 2, 3],
              explain:
                'Obstruction, inadequate fasting and acute abdomen are handbook indications. The fit, fasted elective patient has no added risk.',
            },
            {
              q: 'SpO2 falls before intubation. What takes priority?',
              options: [
                'Continue in silence',
                'Announce the fall and support oxygenation with your consultant',
                'Apply more cricoid pressure',
              ],
              answer: 1,
              explain: 'Gentle mask ventilation may be necessary. Release cricoid pressure if it impedes ventilation.',
            },
            {
              q: 'Why have sugammadex in OT?',
              options: [
                'To reverse suxamethonium',
                'To guarantee breathing',
                'To reverse rocuronium urgently if the patient needs to regain consciousness',
              ],
              answer: 2,
              explain: 'Maintain oxygenation. Reversal cannot relieve obstruction or overcome residual anaesthetic effects.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { text: 'Preoxygenation and apnoea time', href: '#/learn/induction/ga-steps' },
            { text: 'Difficult airway', href: '#/learn/induction/difficult-airway' },
            { text: 'The sick patient', href: '#/learn/patients/sick-patient' },
            { text: 'Fasting', href: '#/learn/preop/fasting' },
            { text: 'Thyroidectomy and emergence', href: '#/learn/maintenance/emergence' },
            { text: 'RSI drug sheet', href: '#/tools/rsi' },
          ],
        },
      ],
    },
    {
      id: 'difficult-airway',
      title: 'Difficult and failed airway',
      level: 'beyond',
      summary: 'Recognise failed oxygenation and assist with Plans A to D.',
      blocks: [
        {
          t: 'key',
          items: [
            'Highlight predicted difficulty before induction. Screening may miss a difficult airway.',
            'Call for help early and keep track of attempts, elapsed time and SpO2.',
            'Anyone can declare “cannot intubate, cannot oxygenate” (CICO).',
          ],
        },
        { t: 'h', text: 'Anticipated difficult airway' },
        {
          t: 'list',
          items: [
            '**The day before**, alert your consultant to limited mouth opening, restricted neck movement, previous difficulty, neck tumours or radiotherapy.',
            'Consider a **second anaesthetist**, a surgeon on standby or awake flexible scope or video intubation with topical LA and light sedation.',
            '**After a difficult airway**, your consultant informs the patient and [records an alert](#/learn/induction/intubation) in the notes and a letter for the patient.',
          ],
        },
        { t: 'h', text: 'Difficult Airway Society (DAS) `2025` plans' },
        {
          t: 'steps',
          items: [
            '**A · Intubation.** Prepare for video laryngoscopy. Limit attempts to `3` plus `1` by the most experienced operator. On failure, declare [failed intubation](#/crisis/failed-intubation) and bring the emergency front of neck access kit.',
            '**B · SGA.** Use a second-generation SGA for up to `3` attempts. If oxygenation returns, pause and usually allow emergence for elective cases. If unsuccessful, announce failure and open the kit.',
            '**C · Mask ventilation.** Assist with one final optimised two-person attempt using adjuncts, adequate depth and full muscle relaxation. If successful, allow emergence. Otherwise declare [CICO](#/crisis/cico).',
            '**D · Emergency front of neck access.** The most skilled operator acts immediately. Pass equipment and continue O2 from above.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Avoid repeated attempts',
          text: 'Repeated laryngoscopy causes bleeding and oedema, risking CICO. Track time and SpO2 and speak up if the team fixates on intubation.',
        },
        { t: 'h', text: 'Your role as the MO' },
        {
          t: 'list',
          items: [
            'Ask the AU or circulating nurse to call another anaesthetist immediately and your consultant if absent.',
            'Bring the difficult airway trolley into OT. Locate it in your first week.',
            'Give `100%` O2. Use a two-handed mask seal between attempts and nasal O2 if available.',
            'Call out the number of attempts and time since induction.',
            'Report SpO2, pulse rate, BP and the capnogram.',
            'Prepare a smaller ETT, bougie and sugammadex. Repeat instructions back and confirm completion.',
          ],
        },
        {
          t: 'script',
          title: 'What to tell the team',
          lines: [
            '“We can’t intubate. I need help in OT `5` now.”',
            '“SpO2 is `82%` and falling. We can’t ventilate by mask or SGA. This is CICO.”',
            '“The front of neck access kit is open. The scalpel, bougie and size `6` ETT are ready.”',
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
              q: 'After three failed intubations, SpO2 is `94%` and falling. Which DAS step is next?',
              options: [
                'A fourth attempt with the same blade',
                'Oxygenate with a second-generation SGA (Plan B)',
                'Front of neck access straight away',
                'More propofol and keep trying',
              ],
              answer: 1,
              explain:
                'Declare failed intubation and oxygenate with an SGA (Plan B). Only the most experienced operator may attempt a fourth intubation. Front of neck access follows failed oxygenation.',
            },
            {
              q: 'Which of these is CICO?',
              options: [
                'Intubation fails but mask ventilation maintains SpO2 at `95%`',
                'Intubation, SGA and two-handed mask ventilation all fail and SpO2 is falling',
                'A grade `3` view at the first look',
                'SpO2 is `92%` with the ETT in place and a good capnogram',
              ],
              answer: 1,
              explain:
                'If intubation and oxygenation by SGA and mask all fail, declare CICO aloud and proceed to front of neck access. If either method restores oxygenation, pause and usually allow emergence.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            {
              text: 'Airway assessment',
              href: '#/learn/preop/history-exam',
              note: 'recognising difficulty before induction',
            },
            { text: 'Mask ventilation and SGAs', href: '#/learn/induction/mask-sga' },
            { text: 'Airway equipment', href: '#/learn/setup/airway-kit', note: 'the difficult airway trolley' },
            { text: 'How to call for help and speak up', href: '#/learn/start/calling-for-help' },
            { text: 'Hypoxia crisis card', href: '#/crisis/hypoxia' },
            { text: 'Airway blocks for awake intubation', href: '../../airway.html' },
          ],
        },
      ],
    },
  ],
};
