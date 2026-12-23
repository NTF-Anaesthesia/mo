// Sedation and MAC. Format: ../../../CONTENT.md.
// Department rules from the MO handbook (4th edition, 2026), pages 30–31 (MAC, PACU fast track and nurse-led discharge)
// and the dose table (pages 34–36). Sedation levels, titration, reversal and eye blocks go beyond the handbook in places.
export default {
  id: 'sedation',
  title: 'Sedation and MAC',
  group: 'techniques',
  summary: 'Looking after patients who stay awake or lightly asleep: monitored anaesthesia care, the sedation drugs and their antidotes, and eye cases.',
  topics: [
    // ------------------------------------------------------------------ 1
    {
      id: 'mac',
      title: 'Monitored anaesthesia care (MAC)',
      level: 'core',
      summary: 'What MAC is, the levels of sedation, and how to keep a sedated patient safe.',
      blocks: [
        { t: 'key', items: [
          '**Monitored anaesthesia care (MAC)** — anaesthetist supervises local or regional anaesthesia with or without sedation.',
          '**Ask your senior** for the plan before drawing up. Usually aim for minimal or moderate sedation with verbal response.',
          '**Monitor** as for general anaesthesia (GA), adding capnography. Prepare to rescue one level deeper.',
          '**No response** — stop drugs, support airway and call for help. Never leave a sedated patient alone.',
        ] },
        { t: 'details', title: 'Why have an anaesthetist without GA?', blocks: [
          { t: 'p', text: 'Cataracts under drops, hernia repair under local and knee replacement under spinal still need reassurance, breathing and circulation monitoring and prompt intervention.' },
          { t: 'p', text: 'MAC here differs from minimum alveolar concentration of a volatile agent.' },
        ] },
        { t: 'callout', kind: 'local', title: 'At NTFGH', items: [
          'Consultants may combine propofol target-controlled infusion (TCI), dexmedetomidine, ketamine, midazolam, fentanyl or alfentanil. Many cataracts need no sedation.',
        ] },
        { t: 'table', rowHead: true, head: ['Level', 'Response', 'Airway', 'Breathing'], rows: [
          ['Minimal (anxiolysis)', 'Normal response to voice', 'Unaffected', 'Unaffected'],
          ['Moderate (conscious sedation)', 'Purposeful response to voice or a light touch', 'Needs no help', 'Adequate'],
          ['Deep', 'Purposeful response only to repeated or painful stimulation', 'May need help', 'May be inadequate'],
          ['General anaesthesia', 'Not rousable, even by pain', 'Often needs help', 'Often inadequate'],
        ], caption: 'Withdrawal from pain is reflex. Blood pressure usually holds during lighter sedation but may fall with depth, especially in older patients.' },
        { t: 'callout', kind: 'warn', title: 'Depth can change quickly', items: [
          'Identical doses may leave one patient talking and another apnoeic. Older, frail and obstructive sleep apnoea (OSA) patients drift deeper faster.',
          'Expect deeper sedation during pauses and restlessness when surgery resumes.',
        ] },
        { t: 'check', id: 'sedation-mac-check', title: 'Before sedation starts', items: [
          'Plan agreed with your consultant: which drugs, how much, how deep.',
          'The patient knows what to expect, and is fasted as for a GA unless your consultant decides otherwise.',
          'Intravenous (IV) cannula running freely, where you can see it.',
          'Pulse oximeter, electrocardiogram (ECG), blood pressure every `3–5 min`, and capnography through nasal prongs or a face mask.',
          'Oxygen and suction on; machine checked; bag and mask, oral and nasal airways and a supraglottic airway at hand.',
          'Naloxone and flumazenil in the theatre.',
          'You can see and reach the face under the drapes.',
          'Pressure points padded, patient warm, bladder emptied.',
        ] },
        { t: 'h', text: 'During the case' },
        { t: 'list', items: [
          '**Talk** every few minutes. Responses best indicate depth.',
          '**Capnography** — nasal prongs underestimate values. Follow waveform and rate. Oxygen may preserve saturation for minutes after apnoea.',
          '**[Titrate](#/learn/sedation/sedation-drugs)** in small steps. Wait for peak. Chart doses, times and observations.',
          '**Restless** — check saturation and capnography first for hypoxia or high carbon dioxide. Consider full bladder or drug disinhibition.',
          '**Pain or movement** — request more local anaesthetic within [maximum](#/tools/la-max). Avoid deeper sedation. Tell consultant if persistent.',
        ] },
        { t: 'figure', id: 'capnography', caption: 'Regular trace means airflow. Flat trace? Examine for apnoea, obstruction or displaced sampling line.' },
        { t: 'callout', kind: 'stop', title: 'No response to voice and touch, flat trace or falling saturation', items: [
          'Stop sedation. Call consultant immediately.',
          'Chin lift or jaw thrust, high-flow oxygen and bag-mask ventilation if apnoeic.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Fire risk', items: [
          'Diathermy can ignite pooled oxygen under facial drapes. Use lowest adequate flow and notify surgeon.',
        ] },
        { t: 'h', text: 'After sedation' },
        { t: 'list', items: [
          'Hand over to post-anaesthesia care unit (PACU). Stay ≥ `30 min`. Fast track only for eye cases without medication.',
          '**Day cases** need responsible adult escort. No driving, alcohol or signing legal documents for `24 h`.',
        ] },
        { t: 'script', title: 'Words to say', lines: [
          "Before: \"You'll feel relaxed and sleepy, but you may still hear us and remember parts of it. That's normal. If anything hurts, or you need to cough or move, tell us.\"",
          'During: "Open your eyes for me. Now a big, deep breath."',
          "To your consultant: \"The sedated patient in OT 3 isn't answering to voice and the capnograph trace is flat. I've stopped the propofol and I'm doing a jaw thrust. Please come now.\"",
        ] },
        { t: 'quiz', id: 'sedation-mac-q', items: [
          {
            q: 'A man aged 70 snores during hernia repair under local anaesthesia with propofol. Capnography trace small and irregular, saturation `97%` on nasal oxygen. First action?',
            options: [
              'Turn up the oxygen and watch the saturation',
              'Pause the propofol, lift his chin or give a jaw thrust, talk to him, and tell your consultant (call them in at once if he does not improve)',
              'Give naloxone',
              'Carry on: his saturation is normal',
            ],
            answer: 1,
            explain: 'Snoring and a small irregular trace suggest partial airway obstruction from excessive sedation. Oxygen delays desaturation. Lighten sedation, open the airway and rouse him now. Tell your consultant to revise the plan. Without opioid exposure, naloxone won’t help.',
          },
          {
            q: 'A sedated woman ignores normal speech but opens her eyes and answers appropriately when you call her name and lightly touch her shoulder. Airway unsupported. What depth?',
            options: ['Minimal', 'Moderate', 'Deep', 'General anaesthesia'],
            answer: 1,
            explain: 'Purposeful response to voice and light touch with an independent airway indicates moderate sedation, usual for MAC. Minimal sedation preserves normal verbal responses. Deep sedation requires repeated or painful stimuli and may require airway support.',
          },
          {
            q: "During a sedation case the surgeon says, \"She moves every time I cut. Can you give her more?\" What is the best response?",
            options: [
              'Give a propofol bolus so she lies still',
              'Ask the surgeon to add local anaesthetic, check the total dose so far, and tell your consultant',
              'Give midazolam `5 mg`',
              'Ask the patient to try harder to keep still',
            ],
            answer: 1,
            explain: 'Movement with cutting suggests pain. Deeper sedation risks obstruction and loss of cooperation while pain persists. Request local anaesthetic within dose limits. Your consultant decides plan changes.',
          },
          {
            q: 'Which must be ready before sedation starts? Select all that apply.',
            options: ['Capnography sampling', 'Suction, switched on', 'A bag and mask with oxygen', 'A nerve stimulator for train-of-four', 'Oral and nasal airways'],
            answer: [0, 1, 2, 4],
            explain: 'Whoever gives sedation must be able to rescue a patient who goes deeper than planned: capnography to spot it, oxygen, suction, a bag and mask, and airway adjuncts. A nerve stimulator monitors muscle relaxants, which are not part of sedation.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Sedation drugs and their reversal', href: '#/learn/sedation/sedation-drugs' },
          { text: 'Eye cases', href: '#/learn/sedation/eye-cases' },
          { text: 'Monitoring', href: '#/learn/setup/monitoring' },
          { text: 'TIVA, TCI pumps and EEG monitoring', href: '#/learn/setup/tiva-eeg' },
          { text: 'Sleep apnoea', href: '#/learn/patients/osa' },
          { text: 'Hypoxia crisis card', href: '#/crisis/hypoxia' },
          { text: 'Local anaesthetic maximum dose', href: '#/tools/la-max' },
        ] },
      ],
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'sedation-drugs',
      title: 'Sedation drugs and their reversal',
      level: 'core',
      summary: 'The drugs used for sedation, how to give them in small steps, why older patients need far less, and the two antidotes.',
      blocks: [
        { t: 'key', items: [
          '**Reduce doses** when combining drugs. Opioids multiply respiratory depression. Dexmedetomidine and ketamine affect breathing least.',
          '**Older, frail or sick patients** often need half or less, given more slowly.',
          '**Airway and breathing first**. Reverse opioids or benzodiazepines only after support starts.',
          '**No antidote** for propofol, dexmedetomidine or ketamine. Support until effects resolve.',
        ] },
        { t: 'p', text: 'Consultant chooses intravenous (IV) drugs. Options include propofol target-controlled infusion (TCI), midazolam with a little fentanyl, or ketamine, alfentanil or remifentanil TCI for painful steps such as local injection.' },
        { t: 'table', rowHead: true, head: ['Drug', 'Good for', 'Watch for'], rows: [
          ['Propofol `10–20 mg` boluses or TCI `0.5–1.5 mcg/mL`', 'Rapid onset/offset, adjustable, little nausea', 'Easily causes apnoea, obstruction and hypotension. No analgesia.'],
          ['Midazolam `0.5–1 mg` steps', 'Simple, reversible anxiolysis and amnesia', 'Stacking, paradoxical confusion, prolonged effects in older patients'],
          ['Dexmedetomidine `0.5–1 mcg/kg` over `20 min`, then `0.2–0.7 mcg/kg/h`', 'Rousable, minimal respiratory effects', 'Slow onset/offset, bradycardia, hypotension'],
          ['Ketamine `0.1–0.3 mg/kg`', 'Analgesia, usually preserves breathing and pressure', 'Vivid dreams, agitation, salivation, nausea, raised pulse and pressure. Apnoea if rapid or combined with sedatives.'],
          ['Fentanyl `25 mcg` or alfentanil `100–250 mcg` steps', 'Brief painful procedures', 'Respiratory slowing worsened by sedatives. Rapid/large doses risk chest rigidity.'],
          ['Remifentanil TCI only, start low e.g. `0.5–1 ng/mL`', 'Potent short adjustable analgesia', 'Higher targets risk apnoea and bradycardia, earlier with propofol or midazolam.'],
        ], caption: 'Starting IV sedation doses for fit adults.' },
        { t: 'callout', kind: 'stop', title: 'Remifentanil', items: [
          'Never bolus. Clear line after stopping. Flushing residual drug can cause apnoea.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Handbook anaesthetic ranges exceed sedation needs', items: [
          'Midazolam `0.05–0.15 mg/kg`, ketamine `0.5–2 mg/kg`, remifentanil TCI `0.5–5 ng/mL`.',
          'Read drug card labels carefully. Induction and total intravenous anaesthesia doses differ from sedation.',
        ] },
        { t: 'details', title: 'Drug cards', blocks: [
          { t: 'drugs', ids: ['propofol', 'midazolam', 'dexmedetomidine', 'ketamine', 'fentanyl', 'alfentanil', 'remifentanil'] },
        ] },
        { t: 'h', text: 'How to give sedation' },
        { t: 'steps', items: [
          '**Before preparation** agree drug, dose, depth and roles with consultant.',
          '**Start small**. Wait for peak — ketamine `1 min`, alfentanil `90 s`, propofol `1–2 min`, midazolam/fentanyl `3–5 min`, dexmedetomidine `10–20 min`.',
          '**Reassess** response, respiratory rate, capnography, saturation and blood pressure before repeating, reducing or withholding. Chart doses and times.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Use extra caution', items: [
          'Obstructive sleep apnoea, obesity, lung disease and liver or kidney failure.',
        ] },
        { t: 'details', title: 'Why reduce each dose?', blocks: [
          { t: 'p', text: 'Opioids slow respiratory rate. Sedatives make breathing shallow and relax the airway. Benzodiazepines amplify opioid effects and propofol compounds both.' },
          { t: 'p', text: 'Older and frail patients have slower circulation, delaying peak effect. Midazolam can last hours and worsen postoperative delirium. Consultants often choose very light propofol, dexmedetomidine or no sedation.' },
        ] },
        { t: 'h', text: 'Reversal' },
        { t: 'drugs', title: 'Antidotes', ids: ['flumazenil', 'naloxone'] },
        { t: 'callout', kind: 'stop', title: 'Unrousable, below `8` breaths/min or falling saturation', items: [
          'Stop sedation, call consultant now, open airway, oxygen, bag-mask ventilation if needed.',
          '**Theatre** — consultant decides reversal. Continue support while waiting.',
          '**Post-anaesthesia care unit (PACU)** — call for help and titrate naloxone yourself for [opioid overdose](#/crisis/opioid-overdose).',
        ] },
        { t: 'h', text: 'Naloxone for opioids' },
        { t: 'list', items: [
          '**Apnoea** — bag-mask ventilate first, give `400 mcg` IV.',
          '**Slow breathing** — `40 mcg` IV every `2 min` to restore breathing while preserving analgesia.',
          '**Dilute** `400 mcg` to `10 mL` (`40 mcg` per `1 mL`).',
          '**Large doses** risk severe pain, tachycardia, hypertension, vomiting, agitation and rarely pulmonary oedema.',
        ] },
        { t: 'h', text: 'Flumazenil for benzodiazepines' },
        { t: 'list', items: [
          '**Only with consultant approval** — `200 mcg` IV over `15 s`, then `100 mcg` every minute as needed, maximum `1 mg`.',
          '**Seizure risk** with regular benzodiazepines, epilepsy or tricyclic antidepressant overdose.',
        ] },
        { t: 'callout', kind: 'warn', title: 'Sedation may return', items: [
          'Naloxone (`30–60 min`) and flumazenil (`45–90 min`) wear off before many opioids and sedatives.',
          'Monitor usually ≥ `2 h` after last dose. Consultant decides PACU discharge.',
        ] },
        { t: 'crisis', id: 'opioid-overdose' },
        { t: 'scenario', id: 'pacu-drowsy' },
        { t: 'quiz', id: 'sedation-drugs-q', items: [
          {
            q: 'An anxious woman aged 82 awaits spinal anaesthesia. She remains anxious `2 min` after consultant-directed midazolam `0.5 mg`. Next step?',
            options: [
              'Give `2 mg` more: the first dose was too small',
              'Wait: midazolam peaks at `3–5 min` and older patients need less; reassess, and ask your consultant before giving more',
              'Add fentanyl `100 mcg`',
              'Give flumazenil and start again',
            ],
            answer: 1,
            explain: 'Midazolam peaks at `3–5 min`, later in older patients. Early redosing stacks effects. Older patients need less and remain sedated longer. Adding fentanyl multiplies respiratory depression.',
          },
          {
            q: 'Which of these sedatives can be reversed with an antidote?',
            options: ['Propofol', 'Dexmedetomidine', 'Midazolam', 'Ketamine'],
            answer: 2,
            explain: 'Flumazenil reverses benzodiazepines such as midazolam, and naloxone reverses opioids. Propofol, dexmedetomidine and ketamine have no antidote: stop the drug and support the airway, breathing and circulation until it wears off.',
          },
          {
            q: 'Ten minutes after fentanyl `50 mcg` and midazolam `2 mg`, a 65-year-old man rouses only to shaking. Breaths `6/min`, saturation `91%` on nasal oxygen. First action?',
            options: [
              'Naloxone `400 mcg` IV at once',
              'Stimulate him, open the airway, give high-flow oxygen (helping his breaths with a bag and mask if needed), tell him to breathe and call your consultant; then naloxone `40 mcg` IV every `2 min`, as your consultant asks, if his breathing stays slow',
              'Flumazenil `1 mg` IV at once',
              'Wait for the drugs to wear off',
            ],
            answer: 1,
            explain: 'Support airway and breathing first. Stimulation and oxygen often help. Persistent slow breathing suggests opioid effect. Titrate naloxone to avoid sudden severe pain, tachycardia and vomiting. If apnoeic, bag-mask ventilate and give the larger dose. Flumazenil risks seizures and requires consultant approval.',
          },
          {
            q: 'A man wakes and breathes well after naloxone in PACU. The ward asks if he can come back in `15 min`. What do you say?',
            options: [
              'Yes: he is awake now',
              'No: naloxone wears off in `30–60 min`, sooner than many opioids; he stays monitored, and the consultant decides when he goes',
              'Yes, if he has a second dose of naloxone first',
              'Yes, if his saturation is above `94%` on air',
            ],
            answer: 1,
            explain: 'Morphine and oxycodone last hours. Naloxone wears off in `30–60 min`, risking recurrent sedation and apnoea with less ward supervision. Monitor usually ≥ `2 h` after last dose.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Monitored anaesthesia care', href: '#/learn/sedation/mac' },
          { text: 'Induction drugs', href: '#/learn/induction/induction-drugs' },
          { text: 'Older and frail patients', href: '#/learn/patients/older' },
          { text: 'Opioid overdose crisis card', href: '#/crisis/opioid-overdose' },
          { text: 'Infusion rates (dexmedetomidine)', href: '#/tools/infusions' },
          { text: 'Dosing weights', href: '#/tools/weights' },
          { text: 'Flashcards: drug doses', href: '#/practice/cards/doses' },
        ] },
      ],
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'eye-cases',
      title: 'Eye cases',
      level: 'beyond',
      summary: 'Cataracts and other eye surgery under local anaesthetic: the blocks, lying flat and still, the oculocardiac reflex and fast-track discharge.',
      blocks: [
        { t: 'key', items: [
          '**Most cataracts** use topical drops or sub-Tenon’s block with little or no sedation.',
          '**Before arrival** confirm cooperation and ability to lie flat and still throughout.',
          '**Keep patients awake** during surgery. Sudden movement risks eye injury.',
          '**Sudden bradycardia** — ask surgeon to release eye pressure or muscle traction immediately.',
        ] },
        { t: 'p', text: 'Cataract phacoemulsification usually takes `15–30 min`. Risk mainly reflects older patients’ hypertension, diabetes, cardiac or lung disease, dementia, deafness and ability to cooperate.' },
        { t: 'table', rowHead: true, head: ['Technique', 'How', 'Points'], rows: [
          ['Topical', 'Drops or gel ± intraocular local anaesthetic', 'Needle-free. Eye mobile, cooperation essential.'],
          ['Sub-Tenon’s', 'Blunt cannula through conjunctival incision, `3–5 mL` local anaesthetic behind eye', 'Good analgesia, partial stillness. Harmless conjunctival bruising and swelling common.'],
          ['Peribulbar or retrobulbar', 'Sharp needle beside or behind eye', 'Still eye. Rare perforation, retrobulbar bleeding or brainstem spread.'],
          ['General anaesthesia (GA)', 'Children, poor cooperation/stillness, prolonged or complex surgery', 'Consultant decides'],
        ] },
        { t: 'callout', kind: 'stop', title: 'Call immediately after eye block for these signs', items: [
          'Within minutes, especially after needle blocks — drowsiness, confusion, apnoea or abrupt pulse or blood pressure change.',
          'Suspect brainstem spread or [local anaesthetic toxicity](#/crisis/last). Support airway and breathing. Bag-mask ventilate if apnoeic.',
        ] },
        { t: 'check', id: 'sedation-eye-check', title: 'Before an eye case under local', items: [
          'Flat `30–45 min` without breathlessness or severe back pain. If uncertain trial briefly on trolley.',
          'No cough or tremor they cannot control.',
          'Can hear and follow instructions: hearing aid in the ear away from the surgery, an interpreter if needed.',
          "A signal agreed: \"Raise your hand if you need to cough or move, and we'll tell the surgeon.\"",
          'Not too claustrophobic for the drapes.',
          'Blood sugar and blood pressure reasonable; usual medicines taken ([diabetes](#/learn/patients/diabetes) medicines as planned).',
          'Anticoagulation per surgeon, usually continued for topical/sub-Tenon’s. Warfarin requires therapeutic international normalised ratio (INR).',
        ] },
        { t: 'p', text: 'Any failed check? Alert consultant before arrival. Options include treating cough, changing technique, GA or postponement.' },
        { t: 'h', text: 'During the case' },
        { t: 'list', items: [
          '**Monitor** electrocardiogram (ECG), saturation and blood pressure. Add under-drape capnography if sedated.',
          '**Flow air** under drapes for comfort and carbon dioxide clearance. Use oxygen if saturation requires.',
          '**Stay alongside** while surgeon sits at head. Hold hand to sense tension before movement.',
          'Explain what’s coming. “You’ll see bright lights and feel water on your face.”',
        ] },
        { t: 'h', text: 'The oculocardiac reflex' },
        { t: 'p', text: 'Eye pressure or muscle traction triggers vagal slowing, sometimes heart block or asystole. Commonest during squint surgery, also during blocks or retinal surgery.' },
        { t: 'steps', items: [
          '“Heart rate `38`, please stop.” Ask surgeon to release pressure or traction.',
          'Check pulse, pressure and saturation. Tell consultant. Rate usually recovers within seconds. **Pulseless** — [cardiac arrest](#/crisis/cardiac-arrest).',
          '**Persistent or recurrent [bradycardia](#/crisis/bradycardia)** — call consultant. Fetch atropine from emergency drug tray.',
          '**Full IV atropine dose** `0.6 mg` (`0.3 mg` for mild slowing), as directed. Glycopyrrolate `0.2–0.4 mg` acts slower.',
          '**Persistent severe slowing with hypotension** before consultant arrives — give the full IV atropine dose yourself.',
        ] },
        { t: 'drugs', title: 'For the slow heart', ids: ['atropine', 'glycopyrrolate'] },
        { t: 'callout', kind: 'tip', title: 'Claustrophobia', items: [
          'Reassure throughout, hold hand, lift drape clear of nose and mouth, maintain airflow and give time remaining.',
          'Usually reassurance suffices. If needed, light sedation for block only with midazolam `0.5–1 mg`, little propofol or alfentanil.',
        ] },
        { t: 'details', title: 'Why avoid deep sedation?', blocks: [
          { t: 'p', text: 'Snoring moves the head with each breath. Confused patients may suddenly sit up.' },
        ] },
        { t: 'callout', kind: 'local', title: 'At NTFGH', items: [
          '**Fast track** — primary anaesthetist may approve leaving post-anaesthesia care unit (PACU) before `30 min` after monitored anaesthesia care (MAC).',
          'Only stable eye cases without medication during procedure.',
          '**Nurse-led discharge** excludes [ASA](#/learn/preop/asa) III except cataract surgery under MAC.',
        ] },
        { t: 'quiz', id: 'sedation-eye-q', items: [
          {
            q: "During a sub-Tenon's block the heart rate falls suddenly from `72` to `38`. The pulse oximeter still shows a good trace. What do you do first?",
            options: [
              'Give adrenaline',
              'Say it out loud and ask the surgeon to stop pressing on the eye',
              'Start chest compressions',
              'Give naloxone',
            ],
            answer: 1,
            explain: 'Removing the oculocardiac trigger usually restores rate within seconds. If persistent or recurrent, call consultant and give atropine `0.6 mg` IV as directed. Reserve adrenaline and compressions for arrest.',
          },
          {
            q: 'A 79-year-old man listed for a cataract under topical anaesthesia has a persistent cough and gets breathless lying flat. What is the best action?',
            options: [
              'Give midazolam to settle him so he lies still',
              'Tell your consultant before he comes in: he may not be able to lie flat and still, and the plan is theirs',
              'Sit him up at 45 degrees for the operation',
              'Give a small dose of opioid to stop the cough',
            ],
            answer: 1,
            explain: 'Cough or breathlessness lying flat risks movement. Sedation adds obstruction and unpredictable coughing or movement. Consultant may treat cough or heart failure first, change technique, choose GA or defer.',
          },
          {
            q: 'Which eye patient may go through fast track and leave PACU before `30 min`?',
            options: [
              'Any patient after cataract surgery',
              'A stable patient after MAC who received no medication during the procedure, when the primary anaesthetist says it applies',
              'Any eye patient who had only midazolam',
              'An eye patient after a GA who is fully awake',
            ],
            answer: 1,
            explain: 'Only stable MAC eye patients without procedural medication qualify with primary anaesthetist approval. Otherwise stay at least `30 min`.',
          },
        ] },
        { t: 'links', items: [
          { text: 'Monitored anaesthesia care', href: '#/learn/sedation/mac' },
          { text: 'Sedation drugs and their reversal', href: '#/learn/sedation/sedation-drugs' },
          { text: 'Eye and limb day cases', href: '#/learn/cases/eye-ortho-day' },
          { text: 'Discharge from PACU', href: '#/learn/pacu/discharge' },
          { text: 'Bradycardia crisis card', href: '#/crisis/bradycardia' },
          { text: 'Local anaesthetic toxicity crisis card', href: '#/crisis/last' },
          { text: 'Aldrete score (PACU discharge)', href: '#/tools/aldrete' },
        ] },
      ],
    },
  ],
};
