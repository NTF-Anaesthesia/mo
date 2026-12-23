export default {
  id: 'regional',
  title: 'RA and MAC',
  group: 'techniques',
  summary:
    'Prepare for a block, recognise LAST and look after patients having surgery awake or under sedation, including eye cases.',
  topics: [
    {
      id: 'spinal-regional',
      title: 'Assisting with a spinal',
      level: 'core',
      summary: 'Prepare the patient, assist your consultant and monitor BP and block height after a spinal.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Do not attempt a block on your own.** Your consultant selects the patient and performs or directly supervises the block.',
            'Keep talking to the patient. Stop if they complain of shooting pain or tingling during needle placement.',
            'Yawning or nausea after a spinal may indicate hypotension. Check BP immediately.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Before the patient comes to OT',
          items: [
            'At the premed update, confirm the block, trolley and ultrasound requirements with your consultant. Read the [block guide](../../regional.html) the night before. Prepare the spinal trolley in advance only on request.',
            'Your consultant decides when you’re ready for supervised placement. Keep [sedation](#/learn/regional/mac-sedation) light enough for conversation.',
          ],
        },
        {
          t: 'p',
          text: '[Discuss the options](#/learn/preop/counselling), including block failure and conversion to GA. Don’t promise a technique. The patient and anaesthetist decide together on the day.',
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
                '“Risks include headache, bleeding, infection and rarely nerve damage. Very rarely, blood or pus can collect and press on the nerves, causing paralysis.”',
              ],
            },
          ],
        },
        {
          t: 'check',
          id: 'regional-before-block',
          title: 'Before any block',
          items: [
            'Confirm your consultant is present and has chosen the block.',
            'Explain the risks and obtain consent for the anaesthetic and the block.',
            'Check [contraindications](#/learn/regional/la-safety) including allergy, site infection, coagulation and last doses of antiplatelets or anticoagulants.',
            'Document any pre-existing weakness or numbness.',
            'Check the site marking against the consent and OT list. Reconfirm the patient and side together just before needle insertion.',
            'Check the IV line runs well. Apply ECG, NIBP and SpO2 monitoring and give O2 if sedated.',
            'Label the LA syringes and [calculate the maximum dose](#/tools/la-max).',
            'Have resuscitation drugs, airway equipment and [lipid emulsion](#/drugs/intralipid) within reach.',
          ],
        },
        {
          t: 'h',
          text: 'Helping with a spinal',
        },
        {
          t: 'list',
          items: [
            'Record baseline HR and BP. Start IV fluids, usually via an `18 G` or larger cannula.',
            '**Agree with your consultant** on the BP target (often within `20%` of baseline) and which drugs to prepare and give. We usually draw up phenylephrine.',
            '**Locate ephedrine and atropine** on the emergency drug tray.',
            '**Prepare the spinal pack**, cap, mask, sterile gown and gloves, a `25–27 G` pencil-point needle, filter needle, `1%` lignocaine for skin infiltration and the spinal drug.',
            'Support the patient sitting with feet on a stool, shoulders relaxed and lower back flexed. If lateral, align hips and shoulders with knees towards the chest. Maintain strict asepsis.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Chlorhexidine damages nerves',
          items: [
            'For spinals and epidurals, prefer `0.5%` chlorhexidine in alcohol to the `2%` central line preparation.',
            'Prep the skin before opening the tray or well away from it. Allow the skin to dry completely. Keep chlorhexidine away from the drug pots and needles.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Spinal drug errors are irreversible',
          items: [
            '**Never give tranexamic acid (TXA) intrathecally.** Keep TXA off the spinal tray.',
            'Use a single-use spinal ampoule and a filter needle.',
            'Read the label aloud. Confirm the strength and preparation (heavy or plain) with your consultant before injection.',
          ],
        },
        {
          t: 'details',
          title: 'Spinal drug choice',
          blocks: [
            {
              t: 'p',
              text: 'Your consultant usually selects `0.5%` heavy (hyperbaric) bupivacaine `2–3 mL`, less in elderly or frail patients. Some prefer plain at this strength for frail hip fracture patients.',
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
            'The patient usually lies flat. Heavy bupivacaine sinks in CSF, so a head-down tilt can raise the block. Tilt head down only on your consultant’s instructions.',
            '**Cycle NIBP** every `2–3 min` for `20 min`, then every `3–5 min`. Watch the pulse, colour and speech. Treat any fall in BP or HR immediately.',
            '**Test sensation to cold** with ice or spray up both legs at `5 min`, `10 min` and `20 min`. Repeat before incision.',
            'Compare with the arm and document the level on each side. Your consultant will confirm that the block is adequate for surgery.',
            '**Dermatome landmarks** are the perineum (`S2–S4`), umbilicus (`T10`) and nipples (`T4`). Spread to the hands or arms (`C6–T1`) suggests a high spinal. Call immediately.',
            '**Heat redistributes to the legs.** For longer cases, use forced-air warming, warmed fluids and a temperature probe.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'TURP',
          items: [
            'Check for a bilateral `T10` block (umbilicus). New confusion, restlessness or nausea suggests irrigation fluid absorption (TURP syndrome). Inform your consultant and surgeon immediately.',
            '**If you suspect TURP syndrome**, ask the surgeon to stop irrigation, secure haemostasis and finish promptly. Give O2 and check Na and Hb on a blood gas immediately.',
            'Restrict IV fluids if overloaded while replacing blood loss. For severe hyponatraemia with seizures or coma, support the airway and give `3%` saline only as directed by your consultant.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'TURBT for a lateral wall tumour',
          items: [
            'Despite a spinal, diathermy can cause forceful thigh adduction (obturator jerk) and bladder perforation. Discuss an obturator block or GA with full muscle relaxation before resection.',
            'If the leg jerks, ask the surgeon to stop and check for perforation. Call your consultant.',
          ],
        },
        {
          t: 'table',
          head: ['Hypotension after a spinal', 'What to do'],
          rows: [
            ['Normal or high HR', 'Give phenylephrine `50–100 mcg` IV.'],
            ['Bradycardia', 'Give ephedrine `5 mg` IV, then atropine `0.3–0.6 mg` IV if still bradycardic.'],
            ['In all cases', 'Run in IV fluids, elevate the legs and inform your consultant.'],
            ['No response after `2` doses or patient unwell', 'Ask your consultant to attend immediately.'],
          ],
          caption: 'Give only the drugs agreed with your consultant.',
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
          title: 'Suspected high spinal',
          text: 'Call for help immediately, announce “High spinal”, give `100%` O2 and get the crisis card.',
          items: [
            'Tingling, numbness or weakness in the hands or arms',
            'Breathlessness, weak voice, whisper or weak cough',
            'Rapidly falling HR and severe hypotension',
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
          items: ['Alert the ward to the risk of respiratory depression up to `24 h` after spinal morphine.'],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'After any block',
          items: [
            '**In the Epic procedure note**, record time, block, side, drug, strength, volume, additives, ultrasound or nerve stimulator use, needle and attempts.',
            'Record any pain, paraesthesia or blood on aspiration.',
            '**Give post-block instructions** using `POSTPNBINSTR1` for a PNB or `POSTSPINAL` for a spinal.',
            'Refer all single-shot blocks and spinals to APS for [ward review](#/learn/pacu/regional-pain).',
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
              q: 'You’ve repositioned the patient after time out. What should you do next?',
              options: ['Proceed', 'Recheck mark and side together', 'Rely on ultrasound'],
              answer: 1,
              explain: 'Repositioning increases the risk of a wrong-sided block.',
            },
            {
              q: 'After a spinal, the patient can only whisper and complains of tingling fingers. What do you do first?',
              options: ['Sedate', 'Tilt head down', 'Call for help and give oxygen'],
              answer: 2,
              explain: 'Paraesthesia in the hands with a change in voice suggests a high spinal.',
            },
          ],
        },
      ],
    },
    {
      id: 'la-safety',
      title: 'LA safety and contraindications to RA',
      level: 'core',
      summary: 'Check for contraindications, work out how much LA you can give and recognise LAST.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Check with your consultant** for contraindications before preparing for a block.',
            'Use the lowest effective dose. Reduce it in elderly or frail patients and in those with cardiac, liver or renal disease.',
            '**LAST** may present with sudden collapse, especially if the patient is sedated.',
          ],
        },
        {
          t: 'compare',
          cols: [
            {
              title: 'Do not proceed',
              items: [
                'The patient refuses',
                'Infection at the injection site',
                'True LA allergy (very rare)',
                'Raised ICP if planning a spinal or epidural',
                'Uncorrected severe bleeding or dehydration if planning a spinal or epidural',
              ],
            },
            {
              title: 'Discuss with your consultant before proceeding',
              items: [
                'Antiplatelets, anticoagulants, coagulopathy or thrombocytopenia',
                'Sepsis or fever (risk of abscess or meningitis with a spinal or epidural)',
                'Existing nerve damage or neurological disease',
                'Severe AS (BP may fall abruptly with a spinal)',
                'Inability to keep still or understand instructions',
                'Limb fractures where a dense block may mask compartment syndrome',
                'Previous back surgery or marked spinal curvature if planning a spinal',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Shoulder surgery',
          items: [
            'An interscalene block almost always weakens the ipsilateral diaphragm. Highlight severe lung disease when planning the block.',
          ],
        },
        {
          t: 'h',
          text: 'Neuraxial and deep bleeding',
        },
        {
          t: 'p',
          text: 'A spinal haematoma can cause paralysis within hours. Deep bleeding may be impossible to compress. Check [antiplatelets and anticoagulants](#/learn/preop/medicines). Report indication, dose, last dose date and time, CrCl and restart plan. Never interrupt recent stent treatment without cardiology input.',
        },
        {
          t: 'callout',
          kind: 'warn',
          title: '[Check anticoagulant intervals](../../spinal/#tq-anticoag) every time',
          items: [
            'The handbook intervals for surgery may be too short for a spinal or epidural, particularly for DOACs.',
            'Check the timing of needle insertion, catheter removal and the next dose. Ultrasound guidance does not shorten these intervals.',
          ],
        },
        {
          t: 'details',
          title: 'Coagulation and platelet count',
          blocks: [
            {
              t: 'list',
              items: [
                '**Check recent results**, including platelets and INR if the patient is on warfarin, has liver disease or bleeds easily.',
                '**If the patient is on a heparin infusion**, check the APTT.',
                '**There’s no universal platelet cut-off.** A stable count above about `75 × 10⁹/L` usually suffices for a spinal without other bleeding risks. Below this, your consultant decides.',
                '**A normal platelet count** may mask platelet dysfunction due to antiplatelets, renal or liver failure.',
              ],
            },
          ],
        },
        {
          t: 'h',
          text: 'Maximum systemic LA doses for adult blocks and infiltration',
        },
        {
          t: 'p',
          text: 'These limits don’t apply to spinal doses. Use **LBW in obesity** and observe absolute caps at any weight. The calculator does both. Levobupivacaine follows bupivacaine limits.',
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
          text: 'Check the chart and block note. Add the fractions of each LA maximum used across all sites. Half the bupivacaine maximum leaves at most half the lignocaine maximum. Confirm with your consultant and tell the surgeon how much is left before infiltration.',
        },
        {
          t: 'details',
          title: 'Lignocaine, bupivacaine, ropivacaine and levobupivacaine',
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
          title: 'Who is at higher risk of LAST?',
          items: [
            'Take care in elderly, frail, small, thin or pregnant patients and those with poor cardiac function, heart block or liver disease.',
            'The risk is also higher with vascular sites, e.g. intercostal blocks, and large-volume fascial plane blocks.',
          ],
        },
        {
          t: 'h',
          text: 'Injecting safely',
        },
        {
          t: 'list',
          items: [
            'Use grey labels for the LA drug and concentration. Keep block syringes separate from IV syringes.',
            '[Stop before you block](#/learn/regional/spinal-regional). Recheck the site marking and side immediately before needle insertion.',
            '**Use ultrasound** to visualise the needle and LA spread and reduce the risk of intravascular injection.',
            '**Aspirate** before each slow `3–5 mL` increment and pause between injections. If you get blood, stop and tell your consultant. Negative aspiration doesn’t exclude intravascular placement.',
            '**Keep talking to the patient** as you observe their response, ECG and LA spread.',
            '**Stop if there’s pain or marked resistance** as the needle may be intraneural.',
            'Monitor for at least `30 min` after large doses. Peak levels may be delayed after fascial plane blocks.',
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
            'For perioral numbness, metallic taste, tinnitus, confusion, seizures or cardiovascular changes, stop injecting, call for help and use the [LAST crisis card](#/crisis/last).',
            'Give `100%` O2 and support ventilation. Start lipid emulsion promptly for arrhythmias, persistent seizures or falling BP. Never give lignocaine for these arrhythmias. Avoid vasopressin, calcium channel blockers and beta-blockers.',
            'In cardiac arrest, start CPR and limit IV adrenaline to `1 mcg/kg` per dose. Recovery can take over `1 h`.',
          ],
        },
        {
          t: 'crisis',
          id: 'last',
        },
        {
          t: 'details',
          title: 'Intralipid dosing by patient weight',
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
            '**Monitor for at least `2 h`** after isolated neurological signs and `4–6 h` after cardiac signs. Your consultant decides where. Arrange ICU care after arrest.',
            '**After lipid emulsion**, check amylase or lipase daily for `2 days` as there’s a risk of pancreatitis.',
            'Report the incident and debrief with your consultant.',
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
              q: 'You’ve used half the maximum dose of bupivacaine. What fraction of the maximum lignocaine dose can you still give?',
              options: ['All', 'Half', 'Three quarters'],
              answer: 1,
              explain: 'LA toxicity is additive across drugs and injection sites.',
            },
            {
              q: 'The anticoagulant has been withheld long enough for surgery. Can you proceed with a spinal?',
              options: ['Yes', 'Only after ultrasound', 'Check neuraxial timing with your consultant'],
              answer: 2,
              explain: 'Check the timing of needle insertion, catheter removal and restarting anticoagulation separately.',
            },
          ],
        },
      ],
    },
    {
      id: 'mac-sedation',
      title: 'MAC and sedation',
      level: 'core',
      summary: 'Assess the depth of sedation, titrate slowly and support ventilation before giving reversal.',
      blocks: [
        {
          t: 'key',
          items: [
            '**During MAC**, the anaesthetist supervises LA or RA with or without sedation.',
            '**Ask your senior** about sedation before drawing up drugs. Usually aim for minimal or moderate sedation with a response to voice.',
            '**Monitor as for GA** with capnography. Be prepared to rescue a patient one level deeper than intended.',
            'Never leave a sedated patient alone.',
          ],
        },
        {
          t: 'check',
          id: 'sedation-mac-check',
          title: 'Before sedation starts',
          items: [
            'Agree on drugs, doses and depth of sedation with your consultant.',
            'Explain what to expect and check fasting as for GA unless your consultant advises otherwise.',
            'Keep the IV cannula in view and check that the line runs well.',
            'Monitor SpO2 and ECG, cycle BP every `3–5 min` and sample EtCO2 via nasal prongs or a face mask.',
            'Check the machine and turn on O2 and suction. Have a bag and mask, oral and nasal airways and an SGA ready.',
            'Have naloxone and flumazenil in OT.',
            'Make sure you can see and reach the patient’s face under the drapes.',
            'Pad pressure points, keep the patient warm and check that they’ve emptied their bladder.',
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
                ['GA', 'Unrousable even to pain', 'Often needs support', 'Often inadequate'],
              ],
              caption:
                'Withdrawal from pain is a reflex. BP is usually maintained with light sedation but may fall with deeper sedation, particularly in the elderly.',
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Depth can change quickly',
          items: [
            'The same dose may leave one patient talking and another apnoeic. Sedation deepens faster in elderly or frail patients and those with OSA.',
            'Watch for deeper sedation during pauses in surgery and restlessness when the surgeon resumes.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'At NTFGH',
          items: [
            'Your consultant may use a combination of TCI propofol, dexmedetomidine, ketamine, midazolam, fentanyl or alfentanil. Many patients having cataract surgery need no sedation.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Check the indication before using a dose range',
          items: [
            'Induction and infusion doses may far exceed sedation requirements. Reduce doses when combining drugs. Opioids potentiate respiratory depression. Elderly, frail or sick patients may need half or less, given slowly.',
            'Take particular care in patients with OSA, obesity, lung disease or liver or renal failure.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Remifentanil',
          items: [
            'Use TCI only. Never give a bolus. When stopping the infusion, ask your consultant to clear the residual drug safely. Flushing it into the patient can cause apnoea.',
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
          text: '**Start small and wait for peak effect.** Allow `1 min` for ketamine, `90 s` for alfentanil, `1–2 min` for propofol, `3–5 min` for midazolam or fentanyl and `10–20 min` for dexmedetomidine.',
        },
        {
          t: 'list',
          items: [
            '**Talk to the patient** every few minutes. The response is your best guide to depth of sedation.',
            '**Follow the waveform and RR.** Nasal prongs can underestimate EtCO2. Supplemental O2 may maintain SpO2 for minutes after apnoea.',
            'Chart the observations, doses and times. Reassess before giving more.',
            '**If the patient is restless**, check SpO2 and capnography first for hypoxia or hypercapnia. Consider a full bladder or drug-induced disinhibition.',
            '**For pain or movement**, ask for more LA within the [maximum dose](#/tools/la-max). Avoid deeper sedation. If symptoms persist, tell your consultant.',
          ],
        },
        {
          t: 'figure',
          id: 'capnography',
          caption:
            'A regular waveform indicates airflow. If the trace goes flat, check for apnoea, airway obstruction or a displaced sampling line.',
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Fire risk',
          items: [
            'O2 trapped under facial drapes increases fire risk with diathermy. Use the lowest adequate flow and alert the surgeon.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'No response to voice and touch, flat capnogram, RR below `8 breaths/min` or falling SpO2',
          items: [
            'Stop sedation and call your consultant immediately.',
            'Open the airway with a chin lift or jaw thrust and give high-flow O2. If apnoeic, start bag-mask ventilation.',
            '**In OT**, your consultant decides on reversal. Continue to support ventilation while waiting.',
            '**In PACU**, call for help and titrate naloxone yourself for [opioid overdose](#/crisis/opioid-overdose).',
            'Continue supportive care for propofol, dexmedetomidine or ketamine as there’s no antidote.',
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
                'Check with your consultant before giving flumazenil. Seizure risk is higher with regular benzodiazepine use, epilepsy or tricyclic overdose.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Watch for recurrent sedation',
          items: [
            'Naloxone (`30–60 min`) and flumazenil (`45–90 min`) wear off before many opioids and sedatives.',
            'Usually monitor for at least `2 h` after the last dose. Your consultant decides when the patient can leave PACU.',
          ],
        },
        {
          t: 'h',
          text: 'After sedation',
        },
        {
          t: 'p',
          text: 'Hand over for [recovery and day surgery discharge](#/learn/pacu/pacu-job). Allow at least `30 min` unless eligible for [eye fast track](#/learn/regional/eye-cases). Day patients need a responsible adult escort. Advise against driving, alcohol and signing legal documents for `24 h`.',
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
              q: 'Your patient is snoring and the capnogram goes flat. SpO2 is still normal. What do you do first?',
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
      summary: 'Assess cooperation before surgery, monitor under the drapes and recognise the oculocardiac reflex.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Most cataract cases** are done under topical LA or a sub-Tenon’s block with little or no sedation.',
            '**Before sending for the patient**, check that they can cooperate and lie flat and still throughout.',
            '**Keep the patient awake** during surgery as sudden movement can injure the eye.',
            '**If the patient becomes bradycardic suddenly**, ask the surgeon to release pressure on the eye or traction on the muscle immediately.',
          ],
        },
        {
          t: 'details',
          title: 'Choosing a technique',
          blocks: [
            {
              t: 'p',
              text: 'Phacoemulsification usually takes `15–30 min`. Risk depends largely on cooperation and comorbidities in elderly patients, e.g. hypertension, DM, cardiac or lung disease, dementia and deafness.',
            },
            {
              t: 'table',
              rowHead: true,
              head: ['Technique', 'How', 'Points'],
              rows: [
                [
                  'Topical',
                  'Drops or gel ± intraocular LA',
                  'No needle is needed, but the eye can move. The patient must cooperate.',
                ],
                [
                  'Sub-Tenon’s',
                  'A blunt cannula delivers `3–5 mL` LA behind the eye via a conjunctival incision.',
                  'Expect good analgesia and partial akinesia. Conjunctival bruising and oedema are common and usually harmless.',
                ],
                [
                  'Peribulbar or retrobulbar',
                  'A sharp needle passes beside or behind the eye.',
                  'This gives akinesia. Rare risks include globe perforation, retrobulbar haemorrhage and brainstem spread.',
                ],
                [
                  'GA',
                  'Children, patients unable to cooperate or keep still, prolonged or complex surgery',
                  'Discuss with your consultant, who decides on GA.',
                ],
              ],
            },
          ],
        },
        {
          t: 'check',
          id: 'sedation-eye-check',
          title: 'Before eye surgery under LA',
          items: [
            'Can the patient lie flat for `30–45 min` without dyspnoea or severe back pain? If unsure, try this briefly on the trolley.',
            'Check for an uncontrollable cough or tremor.',
            'Make sure the patient can hear and follow instructions. Leave the hearing aid in the contralateral ear and arrange an interpreter if needed.',
            'Agree on a signal. “Raise your hand if you need to cough or move, and we’ll let the surgeon know.”',
            'Check that the patient can tolerate the drapes without undue claustrophobia.',
            'Check glucose, BP and [usual medications](#/learn/preop/medicines), including DM medications.',
            'Check with the surgeon. We usually continue anticoagulants for topical LA or a sub-Tenon’s block. Ensure INR is therapeutic if on warfarin.',
          ],
        },
        {
          t: 'p',
          text: 'Highlight problems to your consultant before the patient arrives. Discuss treating the cough, changing technique or postponing surgery.',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'When to call immediately after an eye block',
          items: [
            'Watch for drowsiness, confusion, apnoea or a sudden change in HR or BP within minutes of the block, especially after a needle block.',
            'Suspect brainstem spread or [LAST](#/crisis/last). Support the airway and ventilation. If apnoeic, start bag-mask ventilation.',
          ],
        },
        {
          t: 'h',
          text: 'During the case',
        },
        {
          t: 'list',
          items: [
            '**Monitor ECG, SpO2 and BP.** Add capnography under the drapes if the patient is sedated.',
            '**Run air under the drapes** for comfort and to clear CO2. Add O2 if required for SpO2.',
            '**Stay beside the patient** as the surgeon is at the head end. Hold the patient’s hand so you can feel them tense up before they move.',
            'Explain what’s coming. “You’ll see bright lights and feel water on your face.”',
          ],
        },
        {
          t: 'callout',
          kind: 'tip',
          title: 'Claustrophobia',
          items: [
            'Reassure the patient throughout and hold their hand. Lift the drape off the nose and mouth, maintain airflow and let them know how much longer the case will take.',
            'If needed, the consultant may choose light [sedation](#/learn/regional/mac-sedation) for the block only.',
          ],
        },
        {
          t: 'h',
          text: 'The oculocardiac reflex',
        },
        {
          t: 'p',
          text: 'Ocular pressure or muscle traction can cause vagal bradycardia, heart block or asystole. This is commonest in squint surgery but also occurs during blocks or retinal surgery.',
        },
        {
          t: 'steps',
          items: [
            '“HR is `38 beats/min`. Please release traction now.”',
            'Check the pulse, BP and SpO2 and inform your consultant. HR usually recovers within seconds. **If there’s no pulse**, follow the [cardiac arrest card](#/crisis/cardiac-arrest).',
            '**If [bradycardia](#/crisis/bradycardia) persists or recurs**, call your consultant and get atropine from the emergency drug tray.',
            'As directed, give atropine `0.6 mg` IV (`0.3 mg` for mild bradycardia). Glycopyrrolate `0.2–0.4 mg` IV has a slower onset.',
            '**If severe bradycardia with hypotension persists** before your consultant arrives, give the full IV atropine dose yourself.',
          ],
        },
        {
          t: 'drugs',
          title: 'Drugs for bradycardia',
          ids: ['atropine', 'glycopyrrolate'],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'At NTFGH',
          items: [
            '**Fast track** allows discharge from PACU before `30 min` after MAC if the primary anaesthetist agrees.',
            'This applies only to stable eye patients who received no medications during the procedure.',
            '**Nurse-led discharge** excludes [ASA](#/learn/preop/investigations-asa) III patients except those having cataract surgery under MAC.',
          ],
        },
        {
          t: 'quiz',
          id: 'sedation-eye-q',
          items: [
            {
              q: 'During a sub-Tenon’s block, HR drops from `72 beats/min` to `38 beats/min`. The SpO2 trace is still good. What do you do first?',
              options: [
                'Give adrenaline',
                'Announce the bradycardia and ask the surgeon to release pressure on the eye',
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
                'A fully awake patient after eye surgery under GA',
              ],
              answer: 1,
              explain:
                'Fast track requires a stable MAC eye patient, no medications during the procedure and primary anaesthetist approval. Otherwise, monitor for at least `30 min`.',
            },
          ],
        },
      ],
    },
  ],
};
