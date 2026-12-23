export default {
  id: 'regional',
  title: 'Regional and MAC',
  group: 'techniques',
  summary:
    'Prepare for a block, recognise toxicity and look after awake or sedated patients, including during eye surgery.',
  topics: [
    {
      id: 'spinal-regional',
      title: 'Regional role and helping with a spinal',
      level: 'core',
      summary: 'Prepare the patient, assist under supervision and track pressure and block height.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Never block alone as a beginner.** Your consultant selects the patient and performs or directly supervises the block.',
            'Keep talking. Stop for shooting pain or tingling during placement.',
            'After a spinal, treat nausea or yawning as possible hypotension. Check pressure immediately.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Before arrival',
          items: [
            'At the premed update, agree the block, trolley and ultrasound with your consultant. Read the [block guide](../../regional.html) overnight. Prepare the spinal trolley in advance only on request.',
            'Your consultant decides when you are ready for supervised placement. Keep [sedation](#/learn/regional/mac-sedation) light enough for conversation.',
          ],
        },
        {
          t: 'p',
          text: '[Discuss options](#/learn/preop/counselling) including failure and conversion to general anaesthesia. Promise no technique. Patient and anaesthetist decide together on the day.',
        },
        {
          t: 'details',
          title: 'Explaining a spinal',
          blocks: [
            {
              t: 'script',
              title: 'Before consent',
              lines: [
                '“We inject anaesthetic into the fluid around the nerves in your lower back. Your legs will feel heavy for several hours.”',
                '“Risks include headache, bleeding, infection and rarely nerve damage. A clot or abscess pressing on nerves can very rarely cause paralysis.”',
              ],
            },
          ],
        },
        {
          t: 'check',
          id: 'regional-before-block',
          title: 'Before any block',
          items: [
            'Consultant present and has chosen the block',
            'Anaesthetic and block consent, risks explained',
            '[Contraindications](#/learn/regional/la-safety) checked including allergy, site infection, last blood thinner dose and clotting',
            'Existing weakness or numbness documented',
            'Mark matches consent and list. Recheck patient and side together immediately before needle contact.',
            'Running intravenous (IV) line, electrocardiogram (ECG), non-invasive blood pressure (NIBP), oxygen saturation (SpO2), oxygen if sedated',
            'Labelled local anaesthetic syringes and [maximum dose calculated](#/tools/la-max)',
            'Resuscitation drugs, airway kit and [lipid emulsion](#/drugs/intralipid) within reach',
          ],
        },
        {
          t: 'h',
          text: 'Helping with a spinal',
        },
        {
          t: 'list',
          items: [
            'Record baseline pulse and pressure. Connect fluid, usually through `18 G` or larger.',
            '**Agree** pressure target (often within `20%` of baseline), permitted drugs and preparation with consultant. Usually draw up phenylephrine.',
            '**Locate** ephedrine and atropine on emergency drug tray.',
            '**Prepare** spinal pack, hat, mask, sterile gown and gloves, `25–27 G` pencil-point needle, filter needle, skin lignocaine `1%` and spinal drug.',
            'Support sitting with feet on a stool, shoulders relaxed, lower back curved out. If lateral, stack hips and shoulders, knees towards chest. Maintain full asepsis.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Chlorhexidine damages nerves',
          items: [
            'Prefer `0.5%` chlorhexidine in alcohol for spinals and epidurals over central-line `2%`.',
            'Clean before opening tray or well away. Dry fully. Keep clear of drug pots and needles.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Spinal drug errors are irreversible',
          items: [
            '**Never give tranexamic acid (TXA) intrathecally.** Keep TXA off the spinal tray.',
            'Use single-use spinal ampoule and filter needle.',
            'Read label aloud. Verify heavy/plain and strength with consultant before injection.',
          ],
        },
        {
          t: 'details',
          title: 'Spinal drug choice',
          blocks: [
            {
              t: 'p',
              text: 'Consultant selects `0.5%` bupivacaine, usually heavy (hyperbaric) `2–3 mL`, less if older or frail. Some choose plain at this strength for frail hip fracture patients.',
            },
            {
              t: 'drug',
              id: 'bupivacaine-heavy',
            },
          ],
        },
        {
          t: 'h',
          text: 'After injection',
        },
        {
          t: 'steps',
          items: [
            'Usually lie flat. Heavy drug sinks in spinal fluid. Head-down tilt risks higher spread and needs consultant direction.',
            '**Cycle NIBP** every `2–3 min` for `20 min`, then every `3–5 min`. Watch pulse, colour and speech. Treat falls immediately.',
            '**Test cold** (ice/spray) up both legs at `5, 10, 20 min` and before incision.',
            'Compare with arm. Record levels both sides. Consultant confirms surgical adequacy.',
            '**Dermatome landmarks** — perineum `S2–S4`, umbilicus `T10`, nipples `T4`. Spread to hands or arms (`C6–T1`) suggests a high spinal. Call immediately.',
            '**Heat shifts to legs**. Use forced-air warming, warm fluids and temperature probe for longer cases.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Transurethral resection of the prostate (TURP)',
          items: [
            'Check for a bilateral `T10` level (umbilicus). New confusion, restlessness or nausea may signal irrigation fluid absorption (TURP syndrome). Alert consultant and surgeon immediately.',
            '**Suspect TURP syndrome?** Ask the surgeon to stop irrigation, control bleeding and finish promptly. Give oxygen and check sodium and haemoglobin on a blood gas now.',
            'Restrict IV fluid for overload while replacing blood losses. For severe hyponatraemia with seizures or coma, support the airway and give `3%` saline only under consultant direction.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Side-wall bladder tumour resection (TURBT)',
          items: [
            'Diathermy can trigger forceful thigh adduction (obturator jerk) despite a spinal and perforate the bladder. Discuss an obturator block or general anaesthesia with full relaxation before resection.',
            'If the leg jerks, alert the surgeon to stop and check for perforation. Call your consultant.',
          ],
        },
        {
          t: 'table',
          head: ['Low blood pressure', 'Do'],
          rows: [
            ['Normal or fast pulse', 'Phenylephrine `50–100 mcg` IV'],
            ['Slow pulse', 'Ephedrine `5 mg` IV, then atropine `0.3–0.6 mg` IV if still slow'],
            ['Always', 'Run fluid, elevate legs, tell consultant'],
            ['Two failed doses or unwell', 'Call consultant to attend immediately'],
          ],
          caption: 'Only give agreed drugs.',
          rowHead: true,
        },
        {
          t: 'details',
          title: 'Drug preparation',
          blocks: [
            {
              t: 'drugs',
              ids: ['phenylephrine', 'ephedrine', 'atropine'],
              title: 'Hypotension or bradycardia',
            },
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'High spinal: call for help now',
          text: 'Declare high spinal, give `100%` oxygen and fetch crisis card.',
          items: [
            'Tingling, numb or weak hands/arms',
            'Breathlessness, weak voice, whisper or weak cough',
            'Rapidly falling pulse, severe hypotension',
            'Nausea and anxiety, then drowsiness',
          ],
        },
        {
          t: 'crisis',
          id: 'high-spinal',
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Spinal morphine',
          items: ['Warn ward of respiratory depression up to `24 h` later.'],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'After any block',
          items: [
            '**Epic procedure note** — time, block, side, drug, strength, volume, additives, ultrasound or stimulator, needle and attempts.',
            'Record pain, tingling or blood on aspiration.',
            '**Instructions** — `POSTPNBINSTR1` for nerve block, `POSTSPINAL` for spinal.',
            'Refer every single-shot block and spinal to the acute pain service for [ward review](#/learn/pacu/regional-pain).',
          ],
        },
        {
          t: 'scenario',
          id: 'spinal-hypotension',
        },
        {
          t: 'quiz',
          id: 'regional-spinal-q',
          items: [
            {
              q: 'The patient turned after time out. What comes next?',
              options: ['Proceed', 'Recheck mark and side together', 'Rely on ultrasound'],
              answer: 1,
              explain: 'Position changes increase wrong-side risk.',
            },
            {
              q: 'After a spinal the patient whispers and reports tingling fingers. What first?',
              options: ['Sedate', 'Tilt head down', 'Call for help and give oxygen'],
              answer: 2,
              explain: 'Hand symptoms and voice change suggest a high spinal.',
            },
          ],
        },
      ],
    },
    {
      id: 'la-safety',
      title: 'Local anaesthetic safety and contraindications',
      level: 'core',
      summary: 'Decide when to stop, calculate the combined dose and recognise toxicity.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Ask your consultant** to assess contraindications before preparing a block.',
            'Use the minimum effective dose. Reduce for frailty, age or cardiac, liver or kidney disease.',
            '**Local anaesthetic systemic toxicity (LAST)** can present as abrupt collapse, especially under sedation.',
          ],
        },
        {
          t: 'compare',
          cols: [
            {
              title: 'No block',
              items: [
                'The patient refuses',
                'Infection at the injection site',
                'True allergy to the local anaesthetic (very rare)',
                'Spinal or epidural: raised pressure inside the head',
                'Spinal or epidural: severe bleeding or dehydration not yet corrected',
              ],
            },
            {
              title: 'Think carefully: consultant decides',
              items: [
                'Blood thinners, a bleeding disorder or low platelets',
                'Sepsis or fever (spinal or epidural: risk of an abscess or meningitis)',
                'Existing nerve damage or neurological disease',
                'Severe aortic stenosis (spinal: the pressure can fall suddenly)',
                'A patient who cannot keep still or understand',
                'Some limb fractures: a dense block could hide compartment syndrome',
                'Previous back surgery or a very curved spine (spinal)',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Shoulder surgery',
          items: [
            'Interscalene block almost always weakens the same-side diaphragm. Flag severe lung disease when choosing technique.',
          ],
        },
        {
          t: 'h',
          text: 'Bleeding near the cord or deep tissues',
        },
        {
          t: 'p',
          text: 'A spinal haematoma can cause paralysis within hours. Deep bleeding may be impossible to compress. Check [blood thinners](#/learn/preop/medicines) and report indication, dose, last date and time, creatinine clearance and restart plan. Never interrupt recent stent treatment without cardiology.',
        },
        {
          t: 'callout',
          kind: 'warn',
          title: '[Check anticoagulant intervals](../../spinal/#tq-anticoag) every time',
          items: [
            'Handbook surgery intervals may be too short for spinals or epidurals, especially direct oral anticoagulants (DOACs).',
            'Check insertion, catheter removal and next dose. Ultrasound never shortens intervals.',
          ],
        },
        {
          t: 'details',
          title: 'Clotting results',
          blocks: [
            {
              t: 'list',
              items: [
                '**Recent tests** — platelets, international normalised ratio (INR) for warfarin, liver disease or easy bleeding.',
                '**Heparin infusion** — activated partial thromboplastin time (APTT).',
                '**Platelets** — no universal cut-off. Stable above about `75 × 10⁹/L` usually acceptable for spinal without additional bleeding risk. Below, consultant decides.',
                '**Normal counts** can mask dysfunction from antiplatelets, kidney or liver failure.',
              ],
            },
          ],
        },
        {
          t: 'h',
          text: 'Adult systemic limits for blocks and infiltration',
        },
        {
          t: 'p',
          text: 'These ceilings are not spinal doses. Use **lean body weight in obesity** and respect absolute caps at every weight. Calculator applies both. Levobupivacaine follows bupivacaine limits.',
        },
        {
          t: 'table',
          head: ['Drug', 'Maximum', 'Cap', '`60 kg`'],
          rowHead: true,
          rows: [
            ['Plain lignocaine', '`3 mg/kg`', '`200 mg`', '`180 mg` (`18 mL` of `1%`)'],
            ['With adrenaline', '`7 mg/kg`', '`500 mg`', '`420 mg` (`42 mL` of `1%`)'],
            ['Bupivacaine', '`2 mg/kg`', '`150 mg`', '`120 mg` (`24 mL` of `0.5%`)'],
            ['Ropivacaine', '`3 mg/kg`', '`200 mg`', '`180 mg` (`24 mL` of `0.75%`)'],
          ],
        },
        {
          t: 'tool',
          id: 'la-max',
        },
        {
          t: 'p',
          text: 'Add fractions of each maximum across all injections. Check chart and block note. With consultant, tell surgeon remaining allowance before infiltration. Half the bupivacaine maximum leaves half the lignocaine maximum.',
        },
        {
          t: 'details',
          title: 'Drug cards: lignocaine, bupivacaine, ropivacaine, levobupivacaine',
          blocks: [
            {
              t: 'drugs',
              ids: ['lignocaine', 'bupivacaine', 'ropivacaine', 'levobupivacaine'],
              title: 'The local anaesthetics',
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Higher risk',
          items: [
            'Older, frail, small, thin or pregnant patients. Poor cardiac function, heart block or liver disease.',
            'Vascular sites (intercostal) or large-volume fascial plane blocks.',
          ],
        },
        {
          t: 'h',
          text: 'Injecting safely',
        },
        {
          t: 'list',
          items: [
            'Label drug and strength in grey. Separate block and intravenous syringes.',
            '[Stop before you block](#/learn/regional/spinal-regional) — recheck mark and side immediately before needle.',
            '**Ultrasound** shows needle and spread, reducing vascular injection risk.',
            '**Aspirate** before each slow `3–5 mL` increment. Pause between injections. Blood? Stop and tell consultant. A clear aspirate cannot exclude intravascular placement.',
            '**Watch** patient, electrocardiogram (ECG) and spread. Keep talking.',
            '**Stop** for pain or marked resistance (possible intraneural injection).',
            'Monitor at least `30 min` after large doses. Peak levels may be delayed after fascial plane blocks.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: '[First-week checklist](#/learn/start/first-week)',
          items: ['Locate lipid emulsion in every work area beforehand.'],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Suspected LAST',
          items: [
            'Numb lips, metallic taste, ringing ears, confusion, seizure or cardiovascular change? Stop injecting, call for help and use the [LAST crisis card](#/crisis/last).',
            'Give `100%` oxygen and support ventilation. Start lipid promptly for arrhythmia, persistent seizures or falling pressure. Never use lignocaine for these arrhythmias. Avoid vasopressin, calcium channel blockers and beta-blockers.',
            'In arrest, start cardiopulmonary resuscitation and limit intravenous adrenaline to `1 mcg/kg` per dose. Recovery can take over an hour.',
          ],
        },
        {
          t: 'crisis',
          id: 'last',
        },
        {
          t: 'details',
          title: "Intralipid drug card: the regimen for your patient's weight",
          blocks: [
            {
              t: 'drug',
              id: 'intralipid',
            },
          ],
        },
        {
          t: 'h',
          text: 'After LAST',
        },
        {
          t: 'list',
          items: [
            '**Monitor** ≥ `2 h` after isolated neurological signs, `4–6 h` after cardiac signs. Consultant selects location. Intensive care after arrest.',
            '**After lipid** check amylase or lipase daily for two days (pancreatitis risk).',
            'Report incident and debrief with consultant.',
          ],
        },
        {
          t: 'scenario',
          id: 'last-block',
        },
        {
          t: 'quiz',
          id: 'regional-la-q',
          items: [
            {
              q: 'Half the bupivacaine maximum was used. How much of the lignocaine maximum remains at most?',
              options: ['All', 'Half', 'Three quarters'],
              answer: 1,
              explain: 'Toxic effects add across drugs and sites.',
            },
            {
              q: 'The surgical withholding interval has elapsed. Can a spinal proceed?',
              options: ['Yes', 'Only after ultrasound', 'Check neuraxial timing with your consultant'],
              answer: 2,
              explain: 'Insertion, catheter removal and restarting treatment each need a plan.',
            },
          ],
        },
      ],
    },
    {
      id: 'mac-sedation',
      title: 'Monitored anaesthesia care (MAC) and sedation',
      level: 'core',
      summary: 'Judge depth, titrate cautiously and rescue breathing before reversal.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Monitored anaesthesia care (MAC)** — anaesthetist supervises local or regional anaesthesia with or without sedation.',
            '**Ask your senior** for the plan before drawing up. Usually aim for minimal or moderate sedation with verbal response.',
            '**Monitor** as for general anaesthesia (GA), adding capnography. Prepare to rescue one level deeper.',
            'Never leave a sedated patient alone.',
          ],
        },
        {
          t: 'check',
          id: 'sedation-mac-check',
          title: 'Before sedation starts',
          items: [
            'Plan agreed with your consultant: which drugs, how much, how deep.',
            'The patient knows what to expect, and is fasted as for a GA unless your consultant decides otherwise.',
            'Intravenous (IV) cannula running freely, where you can see it.',
            'Pulse oximeter, electrocardiogram (ECG), blood pressure every `3–5 min`, and capnography through nasal prongs or a face mask.',
            'Oxygen and suction on; machine checked; bag and mask, oral and nasal airways and a supraglottic airway at hand.',
            'Naloxone and flumazenil in the theatre.',
            'You can see and reach the face under the drapes.',
            'Pressure points padded, patient warm, bladder emptied.',
          ],
        },
        {
          t: 'details',
          title: 'How deep is sedation?',
          blocks: [
            {
              t: 'table',
              rowHead: true,
              head: ['Level', 'Response', 'Airway', 'Breathing'],
              rows: [
                ['Minimal (anxiolysis)', 'Normal response to voice', 'Unaffected', 'Unaffected'],
                [
                  'Moderate (conscious sedation)',
                  'Purposeful response to voice or a light touch',
                  'Needs no help',
                  'Adequate',
                ],
                [
                  'Deep',
                  'Purposeful response only to repeated or painful stimulation',
                  'May need help',
                  'May be inadequate',
                ],
                ['General anaesthesia', 'Not rousable, even by pain', 'Often needs help', 'Often inadequate'],
              ],
              caption:
                'Withdrawal from pain is reflex. Blood pressure usually holds during lighter sedation but may fall with depth, especially in older patients.',
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Depth can change quickly',
          items: [
            'Identical doses may leave one patient talking and another apnoeic. Older, frail and obstructive sleep apnoea (OSA) patients drift deeper faster.',
            'Expect deeper sedation during pauses and restlessness when surgery resumes.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'At NTFGH',
          items: [
            'Consultants may combine propofol target-controlled infusion (TCI), dexmedetomidine, ketamine, midazolam, fentanyl or alfentanil. Many cataracts need no sedation.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Read the indication',
          items: [
            'Induction and infusion ranges may greatly exceed sedation needs. Reduce each dose when combining agents. Opioids amplify respiratory depression. Older, frail or sick patients may need half or less, given slowly.',
            'Obstructive sleep apnoea, obesity, lung disease and liver or kidney failure.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Remifentanil',
          items: [
            'Use target-controlled infusion only. Never bolus. Ask your consultant to clear residual drug safely when stopping. Flushing it into the patient can cause apnoea.',
          ],
        },
        {
          t: 'details',
          title: 'Drug cards',
          blocks: [
            {
              t: 'drugs',
              ids: ['propofol', 'midazolam', 'dexmedetomidine', 'ketamine', 'fentanyl', 'alfentanil', 'remifentanil'],
            },
          ],
        },
        {
          t: 'h',
          text: 'During the case',
        },
        {
          t: 'p',
          text: '**Start small**. Wait for peak — ketamine `1 min`, alfentanil `90 s`, propofol `1–2 min`, midazolam/fentanyl `3–5 min`, dexmedetomidine `10–20 min`.',
        },
        {
          t: 'list',
          items: [
            '**Talk** every few minutes. Responses best indicate depth.',
            '**Capnography** — nasal prongs underestimate values. Follow waveform and rate. Oxygen may preserve saturation for minutes after apnoea.',
            'Chart observations, doses and times. Reassess before repeating.',
            '**Restless** — check saturation and capnography first for hypoxia or high carbon dioxide. Consider full bladder or drug disinhibition.',
            '**Pain or movement** — request more local anaesthetic within [maximum](#/tools/la-max). Avoid deeper sedation. Tell consultant if persistent.',
          ],
        },
        {
          t: 'figure',
          id: 'capnography',
          caption:
            'Regular trace means airflow. Flat trace? Examine for apnoea, obstruction or displaced sampling line.',
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Fire risk',
          items: [
            'Diathermy can ignite pooled oxygen under facial drapes. Use lowest adequate flow and notify surgeon.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'No response to voice and touch, flat trace, fewer than `8 breaths/min` or falling saturation',
          items: [
            'Stop sedation. Call consultant immediately.',
            'Chin lift or jaw thrust, high-flow oxygen and bag-mask ventilation if apnoeic.',
            '**Theatre** — consultant decides reversal. Continue support while waiting.',
            '**Post-anaesthesia care unit (PACU)** — call for help and titrate naloxone yourself for [opioid overdose](#/crisis/opioid-overdose).',
            'Propofol, dexmedetomidine and ketamine have no antidote. Continue support.',
          ],
        },
        {
          t: 'crisis',
          id: 'opioid-overdose',
        },
        {
          t: 'details',
          title: 'Reversal precautions',
          blocks: [
            {
              t: 'drugs',
              title: 'Antidotes',
              ids: ['flumazenil', 'naloxone'],
            },
            {
              t: 'list',
              items: [
                'Large naloxone doses can cause severe pain, agitation, hypertension and rarely pulmonary oedema.',
                'Flumazenil needs consultant approval. Regular benzodiazepines, epilepsy and tricyclic overdose increase seizure risk.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Sedation may return',
          items: [
            'Naloxone (`30–60 min`) and flumazenil (`45–90 min`) wear off before many opioids and sedatives.',
            'Monitor usually ≥ `2 h` after last dose. Consultant decides PACU discharge.',
          ],
        },
        {
          t: 'h',
          text: 'After sedation',
        },
        {
          t: 'p',
          text: 'Hand over for [recovery and day surgery discharge](#/learn/pacu/pacu-job). Allow at least `30 min` unless eligible for [eye fast track](#/learn/regional/eye-cases). A responsible adult must escort day patients. No driving, alcohol or legal signatures for `24 h`.',
        },
        {
          t: 'scenario',
          id: 'pacu-drowsy',
        },
        {
          t: 'quiz',
          id: 'regional-mac-q',
          items: [
            {
              q: 'A patient snores and the trace disappears. Saturation is normal. What first?',
              options: ['Wait', 'Stop sedation, call and open the airway', 'Give fentanyl'],
              answer: 1,
              explain: 'Supplemental oxygen can delay desaturation.',
            },
            {
              q: 'Which drug can flumazenil reverse?',
              options: ['Propofol', 'Ketamine', 'Midazolam'],
              answer: 2,
              explain: 'It antagonises benzodiazepines. Watch for recurrent sedation.',
            },
          ],
        },
      ],
    },
    {
      id: 'eye-cases',
      title: 'Eye cases',
      level: 'core',
      summary: 'Check cooperation, watch the patient under drapes and respond to sudden slowing of the pulse.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Most cataracts** use topical drops or sub-Tenon’s block with little or no sedation.',
            '**Before arrival** confirm cooperation and ability to lie flat and still throughout.',
            '**Keep patients awake** during surgery. Sudden movement risks eye injury.',
            '**Sudden bradycardia** — ask surgeon to release eye pressure or muscle traction immediately.',
          ],
        },
        {
          t: 'details',
          title: 'Choosing a technique',
          blocks: [
            {
              t: 'p',
              text: 'Cataract phacoemulsification usually takes `15–30 min`. Risk mainly reflects older patients’ hypertension, diabetes, cardiac or lung disease, dementia, deafness and ability to cooperate.',
            },
            {
              t: 'table',
              rowHead: true,
              head: ['Technique', 'How', 'Points'],
              rows: [
                [
                  'Topical',
                  'Drops or gel ± intraocular local anaesthetic',
                  'Needle-free. Eye mobile, cooperation essential.',
                ],
                [
                  'Sub-Tenon’s',
                  'Blunt cannula through conjunctival incision, `3–5 mL` local anaesthetic behind eye',
                  'Good analgesia, partial stillness. Harmless conjunctival bruising and swelling common.',
                ],
                [
                  'Peribulbar or retrobulbar',
                  'Sharp needle beside or behind eye',
                  'Still eye. Rare perforation, retrobulbar bleeding or brainstem spread.',
                ],
                [
                  'General anaesthesia (GA)',
                  'Children, poor cooperation/stillness, prolonged or complex surgery',
                  'Consultant decides',
                ],
              ],
            },
          ],
        },
        {
          t: 'check',
          id: 'sedation-eye-check',
          title: 'Before an eye case under local',
          items: [
            'Flat `30–45 min` without breathlessness or severe back pain. If uncertain trial briefly on trolley.',
            'No cough or tremor they cannot control.',
            'Can hear and follow instructions: hearing aid in the ear away from the surgery, an interpreter if needed.',
            'A signal agreed: "Raise your hand if you need to cough or move, and we\'ll tell the surgeon."',
            'Not too claustrophobic for the drapes.',
            'Check glucose, blood pressure and [usual medicines](#/learn/preop/medicines), including diabetes treatment.',
            'Anticoagulation per surgeon, usually continued for topical/sub-Tenon’s. Warfarin requires therapeutic international normalised ratio (INR).',
          ],
        },
        {
          t: 'p',
          text: 'Alert your consultant before arrival if any check fails. Discuss treating the cough, changing technique or postponing.',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Call immediately after eye block for these signs',
          items: [
            'Within minutes, especially after needle blocks — drowsiness, confusion, apnoea or abrupt pulse or blood pressure change.',
            'Suspect brainstem spread or [local anaesthetic toxicity](#/crisis/last). Support airway and breathing. Bag-mask ventilate if apnoeic.',
          ],
        },
        {
          t: 'h',
          text: 'During the case',
        },
        {
          t: 'list',
          items: [
            '**Monitor** electrocardiogram (ECG), saturation and blood pressure. Add under-drape capnography if sedated.',
            '**Flow air** under drapes for comfort and carbon dioxide clearance. Use oxygen if saturation requires.',
            '**Stay alongside** while surgeon sits at head. Hold hand to sense tension before movement.',
            'Explain what’s coming. “You’ll see bright lights and feel water on your face.”',
          ],
        },
        {
          t: 'callout',
          kind: 'tip',
          title: 'Claustrophobia',
          items: [
            'Reassure throughout, hold hand, lift drape clear of nose and mouth, maintain airflow and give time remaining.',
            'If needed, the consultant may choose light [sedation](#/learn/regional/mac-sedation) for the block only.',
          ],
        },
        {
          t: 'h',
          text: 'The oculocardiac reflex',
        },
        {
          t: 'p',
          text: 'Eye pressure or muscle traction triggers vagal slowing, sometimes heart block or asystole. Commonest during squint surgery, also during blocks or retinal surgery.',
        },
        {
          t: 'steps',
          items: [
            '“Heart rate `38 beats/min`, please release traction now.”',
            'Check pulse, pressure and saturation. Tell consultant. Rate usually recovers within seconds. **Pulseless** — [cardiac arrest](#/crisis/cardiac-arrest).',
            '**Persistent or recurrent [bradycardia](#/crisis/bradycardia)** — call consultant. Fetch atropine from emergency drug tray.',
            'As directed, give intravenous (IV) atropine `0.6 mg` (`0.3 mg` for mild slowing). IV glycopyrrolate `0.2–0.4 mg` acts more slowly.',
            '**Persistent severe slowing with hypotension** before consultant arrives — give the full IV atropine dose yourself.',
          ],
        },
        {
          t: 'drugs',
          title: 'For the slow heart',
          ids: ['atropine', 'glycopyrrolate'],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'At NTFGH',
          items: [
            '**Fast track** — primary anaesthetist may approve leaving post-anaesthesia care unit (PACU) before `30 min` after monitored anaesthesia care (MAC).',
            'Only stable eye cases without medication during procedure.',
            '**Nurse-led discharge** excludes [ASA](#/learn/preop/investigations-asa) III except cataract surgery under MAC.',
          ],
        },
        {
          t: 'quiz',
          id: 'sedation-eye-q',
          items: [
            {
              q: "During a sub-Tenon's block the heart rate falls suddenly from `72 beats/min` to `38 beats/min`. The pulse oximeter still shows a good trace. What do you do first?",
              options: [
                'Give adrenaline',
                'Say it out loud and ask the surgeon to stop pressing on the eye',
                'Start chest compressions',
                'Give naloxone',
              ],
              answer: 1,
              explain:
                'Releasing pressure usually restores the pulse within seconds. Check the patient and alert your consultant.',
            },
            {
              q: 'Which eye patient may go through fast track and leave PACU before `30 min`?',
              options: [
                'Any patient after cataract surgery',
                'A stable patient after MAC who received no medication during the procedure, when the primary anaesthetist says it applies',
                'Any eye patient who had only midazolam',
                'An eye patient after general anaesthesia who is fully awake',
              ],
              answer: 1,
              explain:
                'Only stable MAC eye patients without procedural medication qualify with primary anaesthetist approval. Otherwise stay at least `30 min`.',
            },
          ],
        },
      ],
    },
  ],
};
