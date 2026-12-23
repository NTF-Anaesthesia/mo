export default {
  id: 'patients',
  group: 'special',
  title: 'Special patient groups',
  summary: 'Plan the premed, anaesthetic, recovery and transfer according to the patient’s condition.',
  topics: [
    {
      id: 'sick-patient',
      title: 'The sick patient',
      level: 'core',
      summary: 'Recognise shock in elective and EOT patients, prepare for induction and arrange blood early.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Call immediately if the patient deteriorates**, whether in elective OT or EOT. Never induce a sick, septic or bleeding patient without your consultant in OT.',
            '**Assess aspiration risk.** Sick and EOT patients often have a full stomach and may need [RSI](#/learn/induction/rsi).',
            '**Resuscitate before induction** where possible. Your consultant and the surgeons decide how urgently surgery is needed.',
            '**If there’s major bleeding**, call early for help to collect and check blood.',
          ],
        },
        {
          t: 'p',
          text: 'Young patients can compensate until collapse. Beta-blockers may mask tachycardia. A hypertensive patient may be in shock despite an apparently normal BP.',
        },
        {
          t: 'table',
          caption: 'When to suspect shock',
          head: ['Parameter', 'Features of concern'],
          rowHead: true,
          rows: [
            ['HR', 'Above `100 beats/min` or numerically higher than SBP'],
            ['BP', 'SBP below `90 mmHg`, MAP below `65 mmHg` or BP well below baseline'],
            ['Respiration', 'RR above `22 breaths/min` or falling SpO2'],
            ['Perfusion', 'Cold, mottled skin, capillary refill over `3 s` or urine output below `0.5 mL/kg/h`'],
            ['Mental state', 'New confusion or drowsiness'],
            [
              'Blood gas',
              'Lactate above `2 mmol/L` (severe at `4 mmol/L` or more), large base deficit or hyperkalaemia',
            ],
          ],
        },
        {
          t: 'p',
          text: 'At pre-clerking, highlight any need for ventilation, vasopressors or close monitoring. Your senior decides on HD or ICU and books early as beds take time to arrange.',
        },
        {
          t: 'h',
          text: 'Before induction',
        },
        {
          t: 'list',
          items: [
            '**Discuss RSI with your consultant.** Aspirate any NGT in situ. In bowel obstruction, ask about inserting one first as the stomach may contain litres of fluid.',
            '**Site `2` large IV cannulae** (`18 G` or larger, `14–16 G` if bleeding). Warm the fluids.',
            'Give IV Hartmann’s in `250–500 mL` boluses as directed. Reassess HR, BP and perfusion each time. Replace blood loss with blood.',
            '**In septic shock**, check that antibiotics have been given within `1 h`. Inform the surgeons and your consultant if outstanding.',
            '**Check a blood gas** for lactate, K, Hb and glucose. Correct hyperkalaemia or hypokalaemia as directed.',
            '**In shock**, your consultant often inserts an arterial line before induction for continuous BP and blood gases. [Set up the transducer](#/learn/setup/airway-kit).',
            '**Draw up and label** phenylephrine and ephedrine. Prepare a noradrenaline infusion if your consultant anticipates needing it.',
          ],
        },
        {
          t: 'h',
          text: 'Induction in shock',
        },
        {
          t: 'steps',
          items: [
            '**Have a vasopressor in hand** whichever induction agent you use. Cycle BP every `1–2 min` or use an arterial line. Announce any changes.',
            '**Give smaller doses** of the induction agent and opioid slowly. Your consultant decides how much to give and when to repeat.',
            '**Confirm loss of consciousness before paralysis or intubation.** Give the full muscle relaxant dose as slow circulation delays onset.',
            '**Once ETT placement is confirmed**, start maintenance immediately as BP permits, guided by your consultant. Small doses wear off quickly, risking awareness during paralysis.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          text: 'Ketamine and etomidate usually preserve BP better, though BP may still fall if the stress response is exhausted.',
        },
        {
          t: 'details',
          title: 'Why reduce the induction dose?',
          blocks: [
            {
              t: 'p',
              text: 'Hypovolaemia causes vasoconstriction. In sepsis, vasodilatation and capillary leak make BP dependent on tachycardia and the stress response.',
            },
            {
              t: 'p',
              text: 'Induction blunts these responses, causes vasodilatation and depresses myocardial contractility. Positive pressure ventilation compresses the intrathoracic veins and reduces venous return.',
            },
            {
              t: 'p',
              text: 'Slow circulation delays drug delivery to the brain but intensifies the effect. Early repeat doses can accumulate.',
            },
          ],
        },
        {
          t: 'details',
          title: 'Drug cards for preparation',
          blocks: [
            {
              t: 'drugs',
              title: 'Usual induction doses (use much less in shock)',
              ids: ['ketamine', 'etomidate', 'propofol'],
            },
            {
              t: 'drugs',
              title: 'Vasopressors to have ready',
              ids: ['phenylephrine', 'ephedrine', 'noradrenaline'],
            },
          ],
        },
        {
          t: 'p',
          text: 'With uncontrolled haemorrhage or ischaemic bowel, surgery itself may be essential for resuscitation.',
        },
        {
          t: 'h',
          text: 'Major bleeding and massive transfusion',
        },
        {
          t: 'list',
          items: [
            '**Report blood loss.** Check the suction canister, gauze, drapes and floor. Assign someone specifically to collect and check blood.',
            '**Your consultant or the surgeon activates the MTP.** The blood bank sends packs of red cells, plasma and platelets without separate orders.',
            'Start red cells and plasma at about `1:1` and adjust to results. For bleeding trauma, give TXA `1 g` IV as early as possible within `3 h` of injury under consultant direction.',
          ],
        },
        {
          t: 'crisis',
          id: 'haemorrhage',
        },
        {
          t: 'list',
          items: [
            '**Check a blood gas** about every `30 min` for Hb, lactate, glucose, K and ionised calcium. Stored blood can raise K.',
            '**With each gas**, replace calcium to maintain a normal level (above about `1.1 mmol/L`). Citrate in stored blood binds calcium.',
            '**Send a coagulation screen and fibrinogen** to guide platelet and cryoprecipitate transfusion.',
            '**Warm the OT and use the Hotline and forced-air warming.** Hypothermia, acidosis and coagulopathy aggravate one another.',
            '**Chart each unit**, the time given and cumulative blood loss.',
            '**In bleeding trauma without head injury**, your consultant may accept SBP `80–90 mmHg` until haemostasis. Raising BP with fluids can worsen bleeding.',
          ],
        },
        {
          t: 'p',
          text: 'Use the [transfusion guide](#/learn/maintenance/fluids-blood) for products and reactions.',
        },
        {
          t: 'scenario',
          id: 'rsi-appendix',
        },
        {
          t: 'quiz',
          id: 'patients-shock-q',
          items: [
            {
              q: 'The patient is still talking after a reduced induction dose. What now?',
              options: ['Paralyse', 'Inform your consultant and confirm loss of consciousness before paralysis', 'Repeat the full dose'],
              answer: 1,
              explain: 'Slow circulation delays onset. Rapid repeats can cause collapse.',
            },
            {
              q: 'Who activates the MTP?',
              options: ['Consultant or surgeon', 'Porter', 'Any observer independently'],
              answer: 0,
              explain: 'Call early and assign someone to collect and check blood.',
            },
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: 'Transferring a sick patient',
      level: 'beyond',
      summary: 'Arrange the escort, check your O2 supply and plan the handover, including for transfers to radiology.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Stabilise the patient first.** Secure the airway, ensure adequate ventilation and check lines and infusions while help and equipment are at hand.',
            '**In your first few months**, check with your consultant before every transfer. Unstable or ventilated patients need an experienced escort.',
            '**Allow for delays.** Calculate O2 requirements before transferring to radiology, HD or ICU.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          text: 'At NTFGH, complete the PACU discharge note before transfer to HD. The primary anaesthetic MO escorts the patient. The PACU MO stays in PACU.',
        },
        {
          t: 'check',
          id: 'emergencies-transfer-check',
          title: 'Before leaving',
          items: [
            'Inform the receiving team and confirm that the bed and ventilator are ready.',
            'Confirm stability and the escort with your consultant.',
            'Check ETT position and fixation, or that the patient is awake and protecting the airway.',
            'Check the monitor is charged and connect ECG, SpO2 and NIBP.',
            'Use capnography if intubated and monitor arterial BP if there’s an arterial line.',
            'Turn on a full O2 cylinder and allow for at least twice the expected transfer time.',
            'Bring airway equipment, a self-inflating bag and mask and portable suction. If intubated, bring a spare ETT and laryngoscope.',
            'Bring emergency drugs including a vasopressor, plus sedation and a muscle relaxant if ventilated.',
            'Check IV patency, pump batteries, infusion labels and volumes. Change any nearly empty vasopressor syringe before leaving.',
            'Bring notes, the anaesthetic chart, PACU discharge note and imaging. Arrange help to move the bed.',
          ],
        },
        {
          t: 'h',
          text: 'How long will the O2 last?',
        },
        {
          t: 'steps',
          items: [
            '**Read the gauge and cylinder label** for size, full contents and pressure. Some newer cylinders show contents directly and fill to `230 bar`.',
            '**To work out the litres remaining**, multiply the full contents by the ratio of gauge pressure to full pressure.',
            '**For an O2-driven ventilator**, confirm consumption with your consultant. Include the patient’s minute volume and driving gas.',
            '**To get the time in minutes**, divide the remaining litres by total flow in `L/min`.',
            '**Take at least twice the expected requirement** in case of lift or scan delays. Bring a spare cylinder if unsure.',
          ],
        },
        {
          t: 'details',
          title: 'Worked example – size E',
          blocks: [
            {
              t: 'p',
              text: 'A full size E cylinder holds about `680 L` at `137 bar` (`2000 psi`). At half pressure, you have `680 L × 0.5 = 340 L`.',
            },
            {
              t: 'p',
              text: 'At `10 L/min` this gives you `340 ÷ 10 = 34 min` before allowing for a reserve.',
            },
          ],
        },
        {
          t: 'h',
          text: 'On the way',
        },
        {
          t: 'list',
          items: [
            '**Watch the patient and monitor throughout.** Recheck the ETT, lines and monitor after each move, including bed, trolley and lift transfers.',
            '**For CT**, allow slack in tubing and cables for table movement. Watch through the window and on the monitor throughout.',
            '**For MRI**, wait for the radiographer to complete the metal safety checks before entering.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Falling SpO2',
          items: [
            '**Call for help and phone your consultant.** Stop where you are or move to the nearest available help.',
            '**Disconnect the ventilator** and hand-ventilate using a self-inflating bag with `100%` O2.',
            '**Check the O2 cylinder.** Is it open and is there gas left?',
            '**Check the ETT** for kinking or obstruction, confirm the capnogram and suction the ETT.',
            '**Check for bilateral chest rise** and consider pneumothorax.',
            '**Check the pulse, BP and EtCO2.** A fall in cardiac output can lower SpO2.',
          ],
        },
        {
          t: 'h',
          text: 'Arrival and handover',
        },
        {
          t: 'steps',
          items: [
            'Switch to the receiving O2 supply, then the monitor, without interrupting oxygenation or monitoring.',
            'Ask the team to listen to handover before starting other tasks. Use the PACU format in the [handover builder](#/tools/handover).',
            'Stay until the team accepts the patient. Document transfer times, vital signs and events.',
          ],
        },
        {
          t: 'quiz',
          id: 'emergencies-transfers-q',
          items: [
            {
              q: 'An intubated patient needs `40 min` for CT and return at `10 L/min`. The cylinder is half full (`340 L`). What next?',
              options: [
                'Proceed as `34 min` is close enough',
                'Take enough cylinders for at least twice the expected oxygen use',
                'Turn the oxygen down to `5 L/min` to make it last',
                'Go, and ask CT to lend you a cylinder if you run low',
              ],
              answer: 1,
              explain:
                '`340 L ÷ 10 L/min = 34 min` won’t cover the transfer. Take twice the expected requirement (`800 L` here) for lift or scan delays. Reducing flow risks hypoxia.',
            },
            {
              q: 'Who escorts a discharged PACU patient to HD?',
              options: ['The PACU MO', 'The primary anaesthetic MO', 'A porter alone'],
              answer: 1,
              explain: 'Complete discharge documentation first. The PACU MO stays to cover recovery.',
            },
            {
              q: 'In the lift, your ventilated patient’s SpO2 drops to `88%`. What do you do first?',
              options: [
                'Turn up the ventilator rate',
                'Call for help, bag on `100%` O2 and check the cylinder and ETT',
                'Wait till you reach ICU, 2 floors up',
                'Give a muscle relaxant',
              ],
              answer: 1,
              explain:
                'Call early. Bagging with O2 bypasses the ventilator and helps you detect resistance or an absent capnogram. Check the O2 supply, ETT and chest.',
            },
          ],
        },
      ],
    },
    {
      id: 'obesity-osa',
      title: 'Obesity and OSA',
      level: 'core',
      summary: 'Choose the right dosing weight and anticipate airway obstruction from induction through the first night.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Screen everyone with STOP-BANG** as OSA often goes undiagnosed.',
            '**For known OSA**, ask the patient to bring their CPAP machine and mask.',
            '**Anticipate difficult mask ventilation and intubation**, rapid desaturation and increased sensitivity to opioids and sedatives.',
            '**Calculate doses** with the [weights tool](#/tools/weights) and document TBW, IBW, LBW and adjusted body weight (ABW).',
          ],
        },
        {
          t: 'tool',
          id: 'stopbang',
        },
        {
          t: 'list',
          items: [
            '**STOP-BANG scores** of `0–2` indicate low risk, `3–4` intermediate risk and `5–8` high risk. Highlight intermediate or high scores to your consultant.',
            '**For known OSA**, check severity on the sleep study, CPAP pressure and actual nightly use.',
            '**Highlight SpO2 `< 94%` on room air or serum bicarbonate `> 27 mmol/L`** as these may suggest obesity hypoventilation.',
            '**Look for** right heart strain, poorly controlled hypertension and AF.',
            '**Manage suspected OSA as confirmed OSA.** Your consultant decides whether to delay for testing, usually only if there are complications.',
          ],
        },
        {
          t: 'p',
          text: 'Check neck circumference and ask about reflux, DM and hypertension. Record BMI for [ASA grading](#/learn/preop/investigations-asa).',
        },
        {
          t: 'tool',
          id: 'weights',
        },
        {
          t: 'check',
          id: 'patients-obesity-check',
          title: 'Preparing OT',
          items: [
            'Calculate TBW, IBW, LBW and ABW and write down the doses.',
            'Choose the correct BP cuff size or use a forearm cuff.',
            'Check the OT table weight limit and fit side extensions and arm boards.',
            'Have pillows or a ramping device on the table.',
            'Have a video laryngoscope, bougie and oral airways in OT.',
            'Prepare a second-generation SGA for rescue.',
            'Arrange extra help and a slide sheet for transfer.',
          ],
        },
        {
          t: 'details',
          title: 'Choosing a dosing weight',
          blocks: [
            {
              t: 'list',
              items: [
                'Use LBW for induction with propofol, fentanyl dosing and LA limits. Check the propofol maintenance model and weight with your consultant.',
                'Use IBW or LBW for rocuronium. For RSI the handbook uses `1 mg/kg` IV based on LBW.',
                'Use TBW for suxamethonium and usually for sugammadex. In severe obesity, ask your consultant whether to use ABW for sugammadex. See [reversal](#/learn/maintenance/nmb-reversal).',
                'Give cefazolin `2 g` IV or `3 g` if the patient weighs `120 kg` or more.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Does the patient need RSI?',
          items: [
            'The handbook lists obesity as an indication. Discuss each case with your consultant and prepare suction and RSI doses regardless.',
            'Reflux, poorly controlled DM, emergency surgery and GLP-1 drugs favour RSI. Semaglutide delays gastric emptying.',
          ],
        },
        {
          t: 'list',
          items: [
            '**Avoid sedative premedication** unless your consultant requests it. Opt for RA or LA where suitable.',
            '**Keep [sedation](#/learn/regional/mac-sedation) light** as the airway may obstruct early. Use capnography and have a nasal airway ready.',
            '**Combine analgesics** such as paracetamol and a suitable NSAID with dexamethasone, infiltration or a block. Titrate small doses of a short-acting opioid.',
          ],
        },
        {
          t: 'steps',
          items: [
            '**If IV access is difficult**, get help early or use ultrasound. Protect nerves and pressure areas during long cases.',
            '**Ramp the head and shoulders** until the ear canal is level with the sternal notch. Tilt head up `25–30°`.',
            '**Preoxygenate** with a tight mask seal and `3 min` of tidal breathing. EtO2 must exceed `80%`. Aim for `≥ 90%`.',
            '**Ask your consultant** about CPAP or high-flow nasal O2.',
            '**Expect difficult mask ventilation and intubation.** Use a two-person technique, two-handed grip and oral airway. Review [failed intubation](#/crisis/failed-intubation) beforehand.',
            '**Ventilate at `6–8 mL/kg` IBW** with PEEP, keeping the patient head up if possible.',
          ],
        },
        {
          t: 'h',
          text: 'Emergence and the first night',
        },
        {
          t: 'steps',
          items: [
            '**Confirm full reversal** before emergence (quantitative TOFR `≥ 0.9`). Extubate with your consultant when the patient is fully awake and sitting up. Avoid deep extubation.',
            '**Recover the patient semi-upright or lateral** with O2. Apply their CPAP when they doze off in PACU.',
            '**If the patient snores, has apnoeic pauses, paradoxical chest movement or falling SpO2**, apply jaw thrust, sit them up, start CPAP and call for help.',
            '**Allow each opioid dose to take effect** before repeating. Do not use a background infusion with PCA.',
            '**Moderate to severe OSA** may warrant HD or ward VitalScout monitoring after major surgery or with regular opioids.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Supplemental O2 can mask hypercapnia',
          items: [
            'Check RR and rousability even if SpO2 is normal. If the patient is drowsy and bradypnoeic after opioids, see [opioid overdose](#/crisis/opioid-overdose).',
          ],
        },
        {
          t: 'list',
          items: [
            '**VTE risk is high.** Use stockings or calf pumps and encourage early mobilisation. The surgeon plans prophylaxis, which may need weight adjustment.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Discharge',
          items: [
            'At NTFGH, high BMI or OSA excludes nurse-led discharge. The PACU MO assesses and discharges the patient.',
          ],
        },
        {
          t: 'scenario',
          id: 'pacu-drowsy',
        },
        {
          t: 'quiz',
          id: 'patients-airway-weight-q',
          items: [
            {
              q: 'EtO2 remains at `75%` with the patient supine. What would help?',
              options: ['Ramp and reseal the mask', 'Induce now', 'Lower the head'],
              answer: 0,
              explain: 'Head-up positioning improves oxygen reserve.',
            },
            {
              q: 'A patient on O2 is snoring and barely rousable despite an SpO2 of `96%`. What do you do?',
              options: ['Wait', 'Give more opioid', 'Open the airway and call for help'],
              answer: 2,
              explain: 'Oxygen can mask hypoventilation.',
            },
          ],
        },
      ],
    },
    {
      id: 'older-neuro',
      title: 'Frailty, ageing and neurological disease',
      level: 'beyond',
      summary: 'Check baseline function, give medications on time and anticipate weakness in PACU.',
      blocks: [
        {
          t: 'key',
          items: [
            'Assess frailty and report baseline cognition, speech, swallowing, weakness and sensation.',
            'If you’re unsure about capacity, discuss with your consultant and the surgeon before taking consent.',
            'Reduce induction and opioid doses, sometimes by half. Give them slowly and maintain BP.',
            'Continue antiepileptics and give Parkinson’s medications on time, including on the morning of surgery.',
          ],
        },
        {
          t: 'h',
          text: 'Frailty and consent',
        },
        {
          t: 'list',
          items: [
            'The **Clinical Frailty Scale** ranges from `1` (very fit) to `9` (terminally ill).',
            '**A score of `≥ 5` indicates frailty.** Ask if the patient needs help with shopping, housework or going out alone.',
            '**Document the score** and inform your consultant so you can plan the anaesthetic, counselling and postoperative care.',
          ],
        },
        {
          t: 'list',
          items: [
            '**Face the patient**, check their hearing aids and speak slowly. Deafness, mild confusion or dementia alone does not imply lack of capacity.',
            '**Assess capacity for this decision.** Can the patient understand, retain and weigh the information and communicate a choice?',
            '**If the patient lacks capacity**, act in their best interests with the family and any Lasting Power of Attorney donee under Singapore’s Mental Capacity Act.',
          ],
        },
        {
          t: 'list',
          items: [
            '**Use the ward or clinic BP as baseline**, excluding anxious readings. Keep BP within about `20%` of baseline and intervene before MAP falls below `65 mmHg`.',
            '**Locate phenylephrine and ephedrine** on the emergency drug tray and draw up if requested. Alert your consultant early.',
            '**Beta-blockers** can mask tachycardia during bleeding.',
          ],
        },
        {
          t: 'scenario',
          id: 'hypotension-induction',
        },
        {
          t: 'details',
          title: 'Preventing delirium and injury',
          blocks: [
            {
              t: 'p',
              text: 'Counsel about fluctuating confusion and possible longer-term memory problems. Return glasses and hearing aids, involve the family and encourage sleep, oral fluids and early mobilisation. Check oxygenation, infection, pain, hydration, Na, constipation and bladder distension. Avoid pethidine and unnecessary benzodiazepines.',
            },
            {
              t: 'list',
              items: [
                '**Check neck movement**, loose teeth and dentures at premed. Highlight dental risks to your consultant.',
                '**Protect fragile skin and stiff joints.** Tape can tear skin. Pad pressure areas, lift the patient without dragging and position gently. Start warming straight away.',
              ],
            },
          ],
        },
        {
          t: 'h',
          text: 'Previous CVA or dysphagia',
        },
        {
          t: 'p',
          text: 'Highlight a CVA within `3 months` as [ASA `4`](#/learn/preop/investigations-asa). Risk remains raised for up to `9 months`. Your consultant decides timing. Maintain usual BP. Agree on [antiplatelets and anticoagulants](#/learn/preop/medicines) with the surgeon and neurologist.',
        },
        {
          t: 'list',
          items: [
            '**Ask about choking** on food or fluids, a wet voice and chest infections.',
            '**Your consultant may opt for RSI.** Extubate carefully once fully awake. Recover the patient upright and arrange chest physiotherapy.',
          ],
        },
        {
          t: 'h',
          text: 'Parkinson’s disease',
        },
        {
          t: 'list',
          items: [
            'List the patient early and ask them to bring Madopar to OT. Give morning levodopa with water and the next dose on time in PACU.',
            '**If swallowing will be impaired for some time**, inform your consultant and consider a rotigotine patch or NGT.',
            '**Never give metoclopramide or haloperidol.** Avoid prochlorperazine and droperidol as well. Dopamine blockade worsens Parkinson’s disease.',
            '**Use dexamethasone, domperidone or ondansetron.** Avoid ondansetron with apomorphine.',
            '**If on selegiline or rasagiline**, avoid pethidine and use tramadol cautiously because of the risk of serotonin syndrome.',
            '**Anticipate postural and anaesthetic hypotension**, aspiration, postoperative confusion or hallucinations. If the patient has a deep brain stimulator, discuss diathermy with your consultant.',
          ],
        },
        {
          t: 'h',
          text: 'Epilepsy',
        },
        {
          t: 'list',
          items: [
            '**Ask about seizure type**, frequency, last episode and medications. If fasting will be prolonged, your consultant will plan IV alternatives such as levetiracetam.',
            '**Seizure triggers** include missed doses, sleep deprivation, hypoglycaemia, hyponatraemia, pethidine, high-dose tramadol and LAST.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Seizure in PACU',
          items: [
            'Secure the airway, give O2, call for help, time the seizure and check glucose.',
            'Give a benzodiazepine as directed by your consultant. Any seizure lasting `5 min` requires one.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Suxamethonium and denervation',
          text: 'Suxamethonium can be fatal in patients with paralysis after a CVA or spinal injury. Check [all contraindications and timing](#/learn/maintenance/nmb-reversal) with your consultant.',
        },
        {
          t: 'details',
          title: 'Neuromuscular disease',
          blocks: [
            {
              t: 'table',
              head: ['Condition', 'Anaesthetic implications'],
              rows: [
                [
                  'Duchenne or Becker dystrophy',
                  'Cardiac involvement is common. Suxamethonium and occasionally volatiles can cause rhabdomyolysis, severe hyperkalaemia and cardiac arrest. We usually use TIVA.',
                ],
                [
                  'Myotonic dystrophy',
                  'Suxamethonium, cold and shivering can trigger spasm. Watch for conduction abnormalities and marked sensitivity to opioids and sedatives.',
                ],
                [
                  'Myasthenia gravis',
                  'Continue pyridostigmine. Expect resistance to suxamethonium but marked sensitivity to rocuronium and atracurium. Give rocuronium or atracurium in small doses with TOF monitoring.',
                ],
                [
                  'Recovery in myasthenia gravis',
                  'Sugammadex reverses rocuronium but has no effect on atracurium. Persistent weakness may warrant HD care.',
                ],
              ],
            },
          ],
        },
        {
          t: 'quiz',
          id: 'patients-neuro-q',
          items: [
            {
              q: 'Which antiemetic must you avoid in PACU for a patient with Parkinson’s disease?',
              options: ['Ondansetron', 'Dexamethasone', 'Metoclopramide', 'Domperidone'],
              answer: 2,
              explain:
                'Like haloperidol, prochlorperazine and droperidol, metoclopramide blocks central dopamine receptors and worsens Parkinson’s disease. Dexamethasone is suitable. Avoid ondansetron with apomorphine.',
            },
            {
              q: 'Which drug endangers a boy with Duchenne muscular dystrophy having hernia repair?',
              options: ['Propofol', 'Rocuronium', 'Suxamethonium', 'Fentanyl'],
              answer: 2,
              explain:
                'Suxamethonium can cause severe hyperkalaemia and cardiac arrest. Your consultant will usually opt for TIVA to avoid triggers.',
            },
          ],
        },
      ],
    },
    {
      id: 'cardiorespiratory',
      title: 'Cardiac and respiratory disease',
      level: 'core',
      summary: 'Identify unstable disease, plan for cardiac devices and adjust ventilation.',
      blocks: [
        {
          t: 'key',
          items: [
            'Ask if the patient can climb `2` flights of stairs without stopping. Highlight poor effort tolerance or a [cardiac risk score](#/tools/rcri) of `1` or more.',
            '**Alert your consultant** to AMI within `6 months`, unstable angina, severe AS, severe MS or uncompensated CHF.',
            'Highlight current wheeze, recent respiratory infection or exacerbation. Continue all inhalers and ask the patient to bring their reliever.',
          ],
        },
        {
          t: 'h',
          text: 'Review symptoms, ECG and the latest echo',
        },
        {
          t: 'list',
          items: [
            'If BP is high, repeat it and compare with previous readings. Inform the PEC consultant if BP is `≥ 180/110 mmHg`. Do not refer or cancel cases on your own.',
            'Report stent date and indication. Avoid elective surgery within `30 days`. Aim for at least `3–6 months` after elective stenting for stable angina or `12 months` after ACS. Involve cardiology if sooner.',
            'Dyspnoea at rest, crepitations or new oedema suggest decompensated CHF. Optimise before elective surgery. Induce slowly, avoid fluid overload and prepare a vasopressor.',
            'Ask about an echo for a new murmur or unexplained dyspnoea. In AS, maintain sinus rhythm, avoid tachycardia and treat hypotension early. BP can drop abruptly after a spinal.',
            'In AF, continue rate control and highlight a resting HR above `100 beats/min`. If on warfarin, check INR on the day of surgery.',
          ],
        },
        {
          t: 'drug',
          id: 'phenylephrine',
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Antiplatelets and anticoagulants',
          items: [
            'The surgeon decides [when to stop](#/learn/preop/medicines), with cardiology input for stents. Check the separate intervals for [spinals and deep blocks](../../spinal/#tq-anticoag).',
            'We usually continue aspirin for stents, cardiac disease or previous CVA unless the surgeon requests otherwise.',
            'Never stop antiplatelets after recent stenting without cardiology agreement.',
          ],
        },
        {
          t: 'h',
          text: 'Pacemakers and defibrillators',
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Monopolar diathermy',
          items: [
            'Interference may inhibit pacing in a pacing-dependent patient or trigger ICD shocks.',
            'A magnet usually fixes the pacing rate of a pacemaker or disables ICD shocks without affecting ICD pacing. Responses vary, so involve the device company if needed.',
          ],
        },
        {
          t: 'check',
          id: 'patients-device-check',
          title: 'Patient with a cardiac device',
          items: [
            'Check the device card for the type (pacemaker, ICD or combined device) and manufacturer.',
            'Check the indication and whether the patient is pacing-dependent (no intrinsic rhythm).',
            'Note the date and findings of the last battery and lead check.',
            'Discuss reprogramming or magnet use with your consultant. Agree on bipolar diathermy or short bursts and site the return plate away from the device.',
            'If ICD shocks are disabled, apply defibrillator pads. Ensure the ICD is reactivated and checked afterwards.',
            'Locate the nearest magnet.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Where the magnets are',
          items: [
            'A&E P1 has 1 magnet with the nurse in charge.',
            'The OT control room has 1 magnet with the nurse in charge.',
            'ICU pods 2 and 3 have 2 magnets in total with the nurse in charge.',
            'The CVL 2 control room has 1 magnet with the technician or sister in charge.',
            "The device companies' after-hours contacts are on the department intranet.",
          ],
        },
        {
          t: 'h',
          text: 'Airways and ventilation',
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Premed',
          items: [
            'Ask about severity, triggers, control, treatment including CPAP, recent exacerbations, admissions, ICU stays and previous intubations.',
          ],
        },
        {
          t: 'list',
          items: [
            'Fever, sputum, wheeze or abnormal chest findings often delay elective surgery. Encourage smoking cessation even the night before surgery.',
            '**In asthma**, check nocturnal symptoms, reliever use and [steroid cover](#/learn/preop/medicines). Ensure adequate depth before airway instrumentation. Avoid NSAIDs including parecoxib if there’s been a previous respiratory reaction.',
            '**In COPD**, check baseline SpO2, home O2 and CO2 retention. Allow a long expiratory time (I:E `1:3` or longer). Avoid nitrous oxide with bullae. Target SpO2 `88–92%` in PACU for known CO2 retainers.',
            '**If airway pressures rise with wheeze or a silent chest**, call for help, bag with `100%` O2 and check the ETT and circuit. Consider anaphylaxis.',
          ],
        },
        {
          t: 'figure',
          id: 'capnography',
          caption:
            'A shark-fin capnogram suggests airway narrowing. If the trace is flat, assume the ETT is outside the trachea until proven otherwise. Also check for disconnection, ETT obstruction, severe bronchospasm or circulatory arrest.',
        },
        {
          t: 'crisis',
          id: 'bronchospasm',
        },
        {
          t: 'drug',
          id: 'salbutamol',
        },
        {
          t: 'quiz',
          id: 'patients-heart-lung-q',
          items: [
            {
              q: 'Can you stop clopidogrel after recent stenting on a surgical request alone?',
              options: ['Yes', 'Involve cardiology first'],
              answer: 1,
              explain: 'Stent thrombosis can be fatal.',
            },
            {
              q: 'Why prolong expiration in obstructive lung disease?',
              options: ['Reduce gas trapping', 'Increase intrathoracic pressure', 'Increase HR'],
              answer: 0,
              explain: 'Gas trapping can reduce venous return and BP.',
            },
          ],
        },
      ],
    },
    {
      id: 'metabolic-organ',
      title: 'DM, renal and liver disease',
      level: 'core',
      summary: 'Recognise metabolic emergencies and protect dialysis access and organ function.',
      blocks: [
        {
          t: 'key',
          items: [
            'Check DM control, last doses and features of delayed gastric emptying. Poor control favours [RSI](#/learn/induction/rsi).',
            'Ensure dialysis is done the day before elective surgery and check K on the day of surgery.',
            'Highlight new or worsening AKI or decompensated cirrhosis. Your senior decides when elective surgery can proceed.',
          ],
        },
        {
          t: 'h',
          text: 'Diabetes',
        },
        {
          t: 'list',
          items: [
            '**Confirm the type of DM** and the last dose of each DM medication. Ask about home readings, frequency of hypoglycaemia and awareness of symptoms.',
            '**Highlight HbA1c above about `8.5%`** as this suggests poor control. Your consultant decides whether to proceed.',
            '**Screen for silent IHD**, renal disease, foot ulcers and neuropathy.',
            '**Suspect autonomic neuropathy** if there’s postural giddiness, early satiety or vomiting of undigested food hours after a meal. Anticipate hypotension on induction and silent myocardial ischaemia.',
            '**Check the prayer sign.** If joint stiffness prevents the palms from meeting flat, anticipate difficult laryngoscopy.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'DM medications',
          items: [
            'Follow the NTFGH perioperative DM guideline used in PEC. Do not start insulin on your own.',
            'Never stop basal insulin in type 1 DM. Ask for the patient to be listed first where possible.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'SGLT2 inhibitors',
          items: [
            'Check [withholding and restart times](#/learn/preop/medicines).',
            '**If the drug wasn’t withheld in time**, inform your consultant immediately. Minor surgery may proceed with ketone monitoring. Major surgery often has to wait.',
            '**Check blood ketones and a blood gas** for nausea, vomiting, abdominal pain, tachypnoea or unexpected illness even if glucose is normal.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'GLP-1 drugs and tirzepatide',
          items: [
            '**Highlight weekly, daily or oral preparations early**, e.g. semaglutide, dulaglutide, liraglutide and tirzepatide. The stomach may still contain food despite withholding treatment or absent symptoms.',
            '**Your consultant decides whether to withhold or continue.** Discuss clear fluids for `24 h`, gastric ultrasound, RA or full-stomach precautions.',
          ],
        },
        {
          t: 'list',
          items: [
            '**Check capillary glucose** before induction, every `1–2 h` in long cases and in PACU. Anaesthesia may mask sweating, tremor and confusion.',
            '**Aim for `6–10 mmol/L`.** Up to `12 mmol/L` is acceptable. Inform your consultant if higher. Check ketones in type 1 DM or if on an SGLT2 inhibitor.',
            '**Protect insensate feet and pressure areas.** Give antibiotics on time as infection risk is higher.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Treat hypoglycaemia immediately',
          items: [
            'Treat glucose below `4 mmol/L` immediately and inform your consultant. Use IV dextrose if swallowing is unsafe, the patient is already anaesthetised or OT is imminent. Recheck in `15 min` and repeat treatment if still low. Follow the [hypoglycaemia crisis card](#/crisis/hypoglycaemia).',
          ],
        },
        {
          t: 'drug',
          id: 'dextrose',
        },
        {
          t: 'crisis',
          id: 'hypoglycaemia',
        },
        {
          t: 'scenario',
          id: 'premed-flags',
        },
        {
          t: 'h',
          text: 'Renal disease',
        },
        {
          t: 'list',
          items: [
            '**Check the cause** (often DM or hypertension), creatinine, eGFR, urine output and fluid restriction.',
            '**Ask about haemodialysis or peritoneal dialysis**, frequency, last session, dry weight and access problems. Expect dehydration, instability and residual heparin immediately afterwards.',
            '**Protect the fistula arm.** No BP cuff, IV cannula, blood sampling or tourniquet on that side. Pad the arm, keep it visible and check the thrill before and after surgery.',
            '**If dialysis hasn’t started**, ask before cannulating veins in the non-dominant forearm as these may be needed for future access.',
            '**Maintain BP and hydration** to preserve renal function. Avoid nephrotoxins including NSAIDs.',
            '**With oliguria**, fluid clearance is limited. Give small volumes of Hartmann’s or saline only as needed.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Potassium',
          items: [
            '**If K is above `5.5 mmol/L`**, inform your consultant. Do not give suxamethonium as it raises K by about `0.5 mmol/L`.',
            '**If K is `≥ 6.0 mmol/L`**, your consultant will usually postpone elective surgery.',
          ],
        },
        {
          t: 'crisis',
          id: 'hyperkalaemia',
        },
        {
          t: 'h',
          text: 'Liver disease',
        },
        {
          t: 'list',
          items: [
            '**Ask directly about alcohol intake** and recent admissions. Look for jaundice, ascites, encephalopathy or recent haematemesis from varices suggesting decompensation.',
            '**Check INR**, platelets, albumin, bilirubin, Na and creatinine. A raised INR and thrombocytopenia increase bleeding risk.',
            '**Check with your consultant** before any neuraxial block. If there are varices, ask before inserting an NGT as well.',
            '**Ascites restricts diaphragmatic movement** and increases aspiration risk. Your consultant will often opt for RSI.',
            '**Hepatic encephalopathy** can present as confusion and worsen with constipation, infection, bleeding or sedatives. Avoid benzodiazepines and use opioids very cautiously.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Alcohol withdrawal',
          items: [
            '**Ask when the patient last drank.** Expect tremor, sweating and agitation at `6–24 h`, seizures at `12–48 h` and delirium tremens at `2–3 days`.',
            '**Give heavy drinkers thiamine** before or with glucose. Never delay treatment of hypoglycaemia.',
          ],
        },
        {
          t: 'details',
          title: 'Drug selection',
          blocks: [
            {
              t: 'p',
              text: 'Atracurium breaks down spontaneously. Rocuronium lasts longer. Sugammadex is not recommended if CrCl is below `30 mL/min`. Avoid pethidine and NSAIDs. Morphine metabolites accumulate in renal failure. Discuss small doses of fentanyl and a lower daily paracetamol dose in liver failure.',
            },
            {
              t: 'drug',
              id: 'atracurium',
            },
          ],
        },
        {
          t: 'quiz',
          id: 'patients-metabolic-q',
          items: [
            {
              q: 'A patient on an SGLT2 inhibitor has vomiting and tachypnoea despite normal glucose. What should you check now?',
              options: ['Glucose tomorrow', 'Blood ketones and gas', 'Urine culture alone'],
              answer: 1,
              explain: 'Ketoacidosis can occur with normal glucose.',
            },
            {
              q: 'Which arm should you use for the BP cuff after fistula creation?',
              options: ['Fistula arm', 'Other arm'],
              answer: 1,
              explain: 'Protect dialysis access from compression.',
            },
          ],
        },
      ],
    },
    {
      id: 'children-pregnancy',
      title: 'Paediatric patients and pregnancy',
      level: 'beyond',
      summary: 'Prepare for rapid desaturation in children and protect maternal circulation during pregnancy.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Always have your consultant with you for paediatric anaesthesia.** Your role is to prepare and assist.',
            '**Weigh the child** and double-check every weight-based dose with a second person.',
            '**Assume bradycardia is due to hypoxia** until proven otherwise. With small lungs and high O2 demand, children desaturate within seconds of apnoea.',
            '**In pregnancy, never delay urgent surgery** such as appendicectomy. A delay in diagnosis poses more risk to the fetus than anaesthesia.',
          ],
        },
        {
          t: 'h',
          text: 'Before a child arrives',
        },
        {
          t: 'list',
          items: [
            'Obtain a measured weight as soon as possible if you’ve used an estimate. Confirm [fasting](#/learn/preop/fasting) with your consultant.',
            '**Highlight rhinorrhoea, cough or fever in the last `2–4 weeks`** to your consultant as these increase the risk of laryngospasm and desaturation.',
            '**Ask about prematurity**, snoring, OSA, loose teeth, previous anaesthetics and a family history of MH or suxamethonium apnoea.',
            '**Obtain consent from a parent or legal guardian.** Explain simply, invite questions and involve the child according to their age.',
            '**One parent** often accompanies the child for induction. Your consultant decides on sedative premedication.',
          ],
        },
        {
          t: 'tool',
          id: 'paeds',
        },
        {
          t: 'details',
          title: 'Normal observations in an awake child',
          blocks: [
            {
              t: 'table',
              head: ['Age', 'HR (beats/min)', 'SBP (mmHg)'],
              rowHead: true,
              rows: [
                ['Newborn', '`110–160`', '`60–80`'],
                ['`1–12 months`', '`110–160`', '`70–90`'],
                ['`1–2 years`', '`100–150`', '`80–95`'],
                ['`2–5 years`', '`95–140`', '`80–100`'],
                ['`5–12 years`', '`80–120`', '`90–110`'],
                ['Over `12 years`', '`60–100`', '`100–120`'],
              ],
            },
          ],
        },
        {
          t: 'details',
          title: 'Airway preparation',
          blocks: [
            {
              t: 'list',
              items: [
                '**Infants have a large occiput.** Use a small shoulder roll without a pillow. Infants breathe through the nose. An oral airway helps once anaesthesia is deep enough.',
                '**Allow for the large tongue.** Hold the mask against the mandible as pressure on the soft tissues can obstruct the airway.',
                '**The short trachea increases the risk of endobronchial intubation.** Auscultate for bilateral air entry after each move.',
                '**Over `2 years`**, estimate cuffed ETT internal diameter as `age/4 + 3.5 mm` and oral depth at the lips as `age/2 + 12 cm`. Prepare adjacent sizes.',
                '**Choose LMA size by weight.** Use `1` below `5 kg`, `1.5` at `5–10 kg` and `2` at `10–20 kg`.',
                '**For larger children**, use `2.5` at `20–30 kg` and `3` at `30–50 kg`. Check the i-gel packaging as the weight ranges differ.',
              ],
            },
          ],
        },
        {
          t: 'steps',
          items: [
            '**For inhalational induction**, we often use sevoflurane in O2, sometimes with nitrous oxide.',
            '**Wriggling, breath-holding or roving eyes** suggest the excitement phase. Keep the OT quiet and avoid touching or stimulating the child.',
            '**Once the child is deep enough**, secure IV access first. Your consultant then inserts the airway device and adjusts the agent.',
          ],
        },
        {
          t: 'p',
          text: 'Blood, secretions or stimulation during light anaesthesia at induction or emergence can cause laryngospasm. Look for crowing or absent airflow, tracheal tug, chest recession, a flat capnogram and falling SpO2. Call for help immediately, stop stimulation, apply jaw thrust and give positive pressure via mask with `100%` O2. If laryngospasm persists or SpO2 falls, prepare suxamethonium for your consultant and atropine `20 mcg/kg` IV for bradycardia.',
        },
        {
          t: 'crisis',
          id: 'laryngospasm',
        },
        {
          t: 'scenario',
          id: 'laryngospasm-emergence',
        },
        {
          t: 'h',
          text: 'Fluids, glucose and warmth',
        },
        {
          t: 'list',
          items: [
            '**Use the [`4-2-1` rule](#/tools/fluids) for maintenance.** Give isotonic balanced Hartmann’s intraoperatively. Never replace losses with hypotonic fluid as this can cause severe hyponatraemia.',
            '**For hypotension or dehydration**, give an IV fluid bolus of `10 mL/kg` and reassess.',
            '**Check glucose** in infants, small or sick children and after prolonged fasting. Neonates and small infants often need glucose in their maintenance fluids.',
            '**Children cool rapidly.** Warm the OT, use a warming blanket, cover the head and monitor temperature.',
          ],
        },
        {
          t: 'h',
          text: 'Pregnancy',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Ruptured ectopic pregnancy',
          text: 'Suspect concealed haemorrhage with abdominal pain, hypotension and a positive pregnancy test. Call your consultant immediately. Prepare `2` large IV cannulae, arrange GXM and get [blood](#/crisis/haemorrhage) ready. The surgeon must be scrubbed and ready before your consultant proceeds with RSI as the patient may collapse on induction.',
        },
        {
          t: 'p',
          text: 'Ask all patients of childbearing age (roughly `12–55 years`) about their LMP and possible pregnancy. Offer a urine pregnancy test with consent and report positive results immediately.',
        },
        {
          t: 'list',
          items: [
            '**Defer elective surgery** until after delivery. If surgery cannot wait till then but is non-urgent, aim for the second trimester.',
            '**From `18–20 weeks`**, assume a full stomach. Use `15°` left lateral tilt or a wedge under the right hip to prevent aortocaval compression.',
            '**Expect difficult intubation and rapid desaturation.** Preoxygenate well. Your consultant leads induction with the difficult airway trolley nearby.',
            'For GA from mid-pregnancy, discuss antacid prophylaxis and [RSI](#/learn/induction/rsi). Ramp the patient and prepare a smaller ETT.',
            '**Maintain placental perfusion** by keeping maternal oxygenation, BP and CO2 normal. The obstetric team checks the fetal heart before and after surgery and decides on monitoring.',
            '**Avoid NSAIDs**, including parecoxib. They may impair fetal renal function from `20 weeks`.',
            '**In the last trimester**, NSAIDs can cause premature closure of the fetal ductus arteriosus.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Maternal collapse',
          items: [
            'Call for help and alert the obstetric team immediately. During resuscitation for [cardiac arrest](#/crisis/cardiac-arrest), manually displace the uterus to the left to restore venous return.',
          ],
        },
        {
          t: 'details',
          title: 'Spinal anaesthesia for Caesarean section',
          blocks: [
            {
              t: 'list',
              items: [
                '**We usually use heavy bupivacaine with an opioid.** Confirm loss of light touch to `T5` (usually loss of cold sensation to `T4`, at the nipples).',
                'Maintain left uterine displacement and cycle BP every `1–2 min` until delivery. Nausea may indicate hypotension. Aim for baseline SBP with phenylephrine as directed by your consultant.',
                '**Weak hands or difficulty breathing or speaking** suggest a [high spinal](#/crisis/high-spinal). Call for help immediately.',
              ],
            },
            {
              t: 'drug',
              id: 'phenylephrine',
            },
          ],
        },
        {
          t: 'h',
          text: 'After delivery',
        },
        {
          t: 'p',
          text: 'Aspiration risk persists for `1–2 days`. After standard anaesthesia, the patient can breastfeed once awake and alert. Very little drug enters breast milk, so there’s no need to discard it.',
        },
        {
          t: 'links',
          items: [
            { text: 'Hysteroscopy fluid limits', href: '#/learn/maintenance/intraop-problems' },
            { text: 'Blue dye in breast surgery', href: '#/learn/patients/allergy-history' },
          ],
        },
        {
          t: 'quiz',
          id: 'patients-children-pregnancy-q',
          items: [
            {
              q: 'A child becomes bradycardic during induction. What do you suspect first?',
              options: ['Hypoxia', 'Anxiety', 'Pain'],
              answer: 0,
              explain: 'Small oxygen reserves make apnoea dangerous within seconds.',
            },
            {
              q: 'At `30 weeks`, a patient develops presyncope while supine. How should you position her?',
              options: ['Right tilt', 'Left tilt or wedge under right hip', 'Stay flat'],
              answer: 1,
              explain: 'Displacing the uterus left improves venous return.',
            },
          ],
        },
      ],
    },
    {
      id: 'allergy-history',
      title: 'Allergies and family history of anaesthetic problems',
      level: 'core',
      summary: 'Distinguish side effects from allergy and recognise inherited anaesthetic risks.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Document the reaction** for each suspected allergy. Distinguish side effects from immediate and delayed allergic reactions.',
            '**Ask all patients** about previous surgery, anaesthetic problems and any reactions to anaesthesia in the family.',
            '**Highlight severe reactions**, unexplained events or a worrying family history to your consultant.',
            'If you suspect a personal or family history of malignant hyperthermia (MH), avoid volatiles and suxamethonium.',
          ],
        },
        {
          t: 'script',
          title: 'Asking about allergies and family history',
          lines: [
            'Are you allergic to any medications, plasters, latex or foods?',
            'What happened and how soon afterwards? Did you need treatment or a visit to hospital?',
            'Have you had anaesthesia before? Were you slow to wake up? Did you have breathing difficulties or severe nausea or vomiting afterwards?',
            'Has anyone in your family had a serious problem with anaesthesia, e.g. a very high fever or needing help to breathe for hours after a short operation?',
          ],
        },
        {
          t: 'table',
          head: ['History', 'Interpretation and action'],
          rows: [
            ['Vomiting or giddiness after morphine or codeine', 'This is a side effect. You can usually reuse the drug cautiously.'],
            ['Red flare along a vein after morphine or atracurium', 'Local histamine release is usually harmless. Document the reaction.'],
            ['Pruritic rash several days into antibiotics', 'A mild delayed allergy is likely. Related drugs usually carry little risk.'],
            [
              'Urticaria, swelling, wheeze or collapse within minutes',
              'Suspect immediate allergy. Avoid the culprit and closely related drugs and inform your consultant.',
            ],
            ['Blistering, skin peeling or organ injury', 'Treat as a severe delayed reaction and avoid the entire class.'],
          ],
        },
        {
          t: 'details',
          title: 'Hidden exposures and common triggers',
          blocks: [
            {
              t: 'list',
              items: [
                '**Antibiotics** are the commonest trigger in many countries. Give them slowly under monitoring and watch for anaphylaxis.',
                '**Muscle relaxants** such as rocuronium and suxamethonium are common triggers.',
                '**Check for chlorhexidine** in skin prep, catheter gel, coated central lines and mouthwash. Highlight the allergy at sign-in. Use povidone-iodine and chlorhexidine-free equipment.',
                '**Patent blue dye** used in breast surgery can cause a reaction `15–30 min` later.',
                '**Latex allergy** is now rare with latex-free equipment. Risk is higher with spina bifida, repeated surgery or allergy to bananas, kiwi or avocado.',
                '**Arrange a latex-safe OT** for patients with latex allergy. List them first if possible.',
                '**You can give propofol in egg or soya allergy.** Seafood allergy is unrelated to reactions to iodine skin prep or contrast.',
              ],
            },
          ],
        },
        {
          t: 'h',
          text: 'Penicillin allergy and cefazolin',
        },
        {
          t: 'list',
          items: [
            '**With a mild rash, vomiting or a vague remote history**, you can usually give standard cefazolin prophylaxis.',
            '**If there was anaphylaxis or blistering**, your consultant selects the antibiotic. Common alternatives are clindamycin or vancomycin (infuse over at least `1 h`).',
          ],
        },
        {
          t: 'crisis',
          id: 'anaphylaxis',
        },
        {
          t: 'scenario',
          id: 'anaphylaxis-antibiotic',
        },
        {
          t: 'h',
          text: 'Malignant hyperthermia',
        },
        {
          t: 'list',
          items: [
            '**MH susceptibility is usually inherited from one parent.** Siblings and children may also be susceptible.',
            '**Muscle hypermetabolism raises EtCO2** despite increased ventilation. Look for tachycardia, rigidity or masseter spasm.',
            '**Later signs** include fever, hyperkalaemia and acidosis.',
            '**Safe options** include propofol TIVA, opioids, rocuronium, atracurium, LA and nitrous oxide.',
            '**List the patient first.** Remove vaporisers, change the circuit and CO2 absorbent and flush with high-flow O2 according to the machine instructions or fit charcoal filters.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'MH preparation',
          items: [
            'Locate dantrolene (initial dose `2.5 mg/kg` IV) and the [MH crisis card](#/crisis/mh) before the case.',
          ],
        },
        {
          t: 'drug',
          id: 'dantrolene',
        },
        {
          t: 'h',
          text: 'Suxamethonium apnoea',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Persistent paralysis may mask awareness',
          items: [
            '**If paralysis persists beyond the expected duration of suxamethonium**, inform your consultant immediately. Maintain anaesthesia and ventilation until full TOF recovery. Arrange testing for the patient and family.',
          ],
        },
        {
          t: 'details',
          title: 'Why paralysis can last hours',
          blocks: [
            {
              t: 'p',
              text: 'Plasma cholinesterase (pseudocholinesterase) deficiency can prolong suxamethonium paralysis from `5–10 min` to hours. Mivacurium is similarly affected.',
            },
            {
              t: 'p',
              text: 'The deficiency may be inherited or associated with pregnancy, liver disease or malnutrition. Ask if any relatives took hours to wake up after a short operation.',
            },
          ],
        },
        {
          t: 'quiz',
          id: 'patients-allergy-q',
          items: [
            {
              q: 'A patient labelled morphine-allergic describes vomiting after her last operation. How would you classify this?',
              options: [
                'A true allergy requiring avoidance of all opioids',
                'A side effect to document. Consider morphine with antiemetics or another opioid.',
                'Anaphylaxis',
                'A reason to postpone',
              ],
              answer: 1,
              explain:
                'Nausea and vomiting are common opioid side effects. Document the reaction accurately so future options remain open. Plan antiemetics. Your consultant may choose another opioid.',
            },
            {
              q: '`30 min` after a short case, there’s still no TOF response. Suxamethonium was the only muscle relaxant given. What do you do?',
              options: [
                'Stop the anaesthetic and wake the patient',
                'Give neostigmine',
                'Keep them anaesthetised and ventilated, call your consultant, and wait for full recovery',
                'Extubate and give oxygen by mask',
              ],
              answer: 2,
              explain:
                'Assume suxamethonium apnoea, which can last hours. Premature emergence risks awareness and respiratory failure. Neostigmine is unreliable and may prolong paralysis. Maintain anaesthesia and ventilation, monitor TOF and arrange testing.',
            },
          ],
        },
      ],
    },
  ],
};
