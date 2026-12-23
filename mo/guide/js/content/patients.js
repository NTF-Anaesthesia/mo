export default {
  id: 'patients',
  group: 'special',
  title: 'Special patients',
  summary: 'Adapt assessment, anaesthesia, recovery and transfers to the patient’s condition.',
  topics: [
    {
      id: 'sick-patient',
      title: 'The sick patient',
      level: 'core',
      summary: 'Recognise shock on either list, prepare for induction and organise blood early.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Elective or emergency list** — call immediately for deterioration. Never induce a sick, septic or bleeding patient without your consultant in the room.',
            '**Check aspiration risk** — unwell or emergency patients often have a full stomach and may need [rapid sequence induction](#/learn/induction/rsi) (RSI).',
            '**Resuscitate before induction** where possible. Your consultant and surgeons decide when surgery cannot wait.',
            '**Major bleeding** — call early for help fetching and checking blood.',
          ],
        },
        {
          t: 'p',
          text: 'Young patients may hide shock until collapse. Beta-blockers mask tachycardia and apparently normal blood pressure (BP) may represent shock in hypertension.',
        },
        {
          t: 'table',
          caption: 'Signs that a patient is sick',
          head: ['Look at', 'Worry if'],
          rowHead: true,
          rows: [
            ['Heart rate', 'Above `100 beats/min` or numerically higher than systolic pressure'],
            ['Blood pressure', 'Systolic below `90 mmHg`, mean below `65 mmHg`, or well below their usual'],
            ['Breathing', 'Above `22 breaths/min` or falling oxygen saturation'],
            ['Perfusion', 'Cold, mottled skin; capillary refill over `3 s`; urine below `0.5 mL/kg/h`'],
            ['Brain', 'New confusion or drowsiness'],
            [
              'Blood gas',
              'Lactate above `2 mmol/L` (`4 mmol/L` or more is severe), a large base deficit, high potassium',
            ],
          ],
        },
        {
          t: 'p',
          text: 'Flag ventilation, vasopressor or close monitoring needs at pre-clerking. Your senior decides and books high dependency (HD) or intensive care (ICU) beds early as availability takes time.',
        },
        {
          t: 'h',
          text: 'Before induction',
        },
        {
          t: 'list',
          items: [
            '**Agree RSI with your consultant.** Aspirate any nasogastric tube. In bowel obstruction ask about insertion first as stomach may hold litres.',
            '**Access:** two large cannulas (`18 G` or larger, `14–16 G` for bleeding). Warm fluids.',
            'Give intravenous (IV) Hartmann’s in `250–500 mL` boluses as directed. Reassess pulse, pressure and perfusion each time. Bleeding needs blood.',
            '**Septic shock:** verify antibiotics within `1 h`. Alert surgeons and consultant if outstanding.',
            '**Blood gas:** lactate, potassium, haemoglobin and glucose. Correct high or low potassium as directed.',
            '**Shock:** your consultant often inserts an arterial line first for continuous BP and gases. [Set up transducer](#/learn/setup/airway-kit).',
            '**Draw up and label** phenylephrine and ephedrine. Prepare noradrenaline infusion if consultant anticipates need.',
          ],
        },
        {
          t: 'h',
          text: 'Induction in shock',
        },
        {
          t: 'steps',
          items: [
            '**Any agent** — vasopressor in hand first. Cycle BP every `1–2 min` or use arterial line. Announce changes.',
            '**Give smaller doses slowly** for both induction agent and opioid. Your consultant decides doses and repeats.',
            '**Full relaxant dose:** slow circulation delays onset. Confirm sleep before paralysis or intubation.',
            '**Once tube confirmed:** start maintenance immediately as BP permits under consultant guidance. Small doses wear off quickly, risking awareness during paralysis.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          text: 'Ketamine and etomidate usually preserve BP better, but BP may still fall if the stress response is exhausted.',
        },
        {
          t: 'details',
          title: 'Why usual doses can mislead',
          blocks: [
            {
              t: 'p',
              text: 'Hypovolaemia triggers vasoconstriction. Sepsis dilates vessels and causes leakage, leaving BP dependent on tachycardia and stress responses.',
            },
            {
              t: 'p',
              text: 'Induction suppresses compensation, dilates vessels and weakens contraction. Positive pressure ventilation compresses chest veins, reducing venous return.',
            },
            {
              t: 'p',
              text: 'Slow circulation delays brain delivery but intensifies effect. Early repeats stack doses.',
            },
          ],
        },
        {
          t: 'details',
          title: 'Drug cards for preparation',
          blocks: [
            {
              t: 'drugs',
              title: 'Induction drugs (usual doses: much less in shock)',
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
          text: 'Surgery itself may be essential for resuscitation, particularly with uncontrolled bleeding or ischaemic bowel.',
        },
        {
          t: 'h',
          text: 'Major bleeding and massive transfusion',
        },
        {
          t: 'list',
          items: [
            '**Report losses:** check suction, swabs, drapes and floor. Assign someone solely to collect and check blood.',
            '**Consultant or surgeon activates massive transfusion protocol (MTP).** Blood bank sends packs of red cells, plasma and platelets without individual orders.',
            'Start red cells and plasma at about `1:1`, then adjust to results. For bleeding trauma give tranexamic acid (TXA) `1 g` IV as early as possible within `3 h` of injury under consultant direction.',
          ],
        },
        {
          t: 'crisis',
          id: 'haemorrhage',
        },
        {
          t: 'list',
          items: [
            '**Blood gases** roughly every `30 min` for haemoglobin, lactate, glucose, potassium (stored blood raises it) and ionised calcium.',
            '**Each gas:** replace calcium to normal (above about `1.1 mmol/L`). Stored blood citrate binds calcium.',
            '**Send clotting and fibrinogen** to guide platelets and cryoprecipitate.',
            '**Warm room, Hotline and forced-air warming:** cold, acidosis and poor clotting compound each other.',
            '**Chart** each unit, time and cumulative blood loss.',
            '**Bleeding trauma without head injury:** consultant may accept systolic `80–90 mmHg` until control. Raising BP with fluid worsens bleeding.',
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
              options: ['Paralyse', 'Tell the consultant and confirm sleep before paralysis', 'Repeat the full dose'],
              answer: 1,
              explain: 'Slow circulation delays onset. Rapid repeats can cause collapse.',
            },
            {
              q: 'Who initiates massive transfusion?',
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
      title: 'Moving a sick patient',
      level: 'beyond',
      summary: 'Plan the escort, oxygen reserve and handover, including for scans.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Stabilise first:** secure airway, settle breathing and check lines and infusions before leaving help and equipment behind.',
            '**First months:** ask your consultant before every transfer. Experienced staff must accompany unstable or ventilated patients.',
            '**Prepare for delays:** calculate oxygen needs before leaving for imaging, high dependency (HD) or intensive care (ICU).',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          text: 'At NTFGH the primary anaesthetic medical officer (MO) who gave the anaesthetic escorts patients from post-anaesthesia care unit (PACU) to HD after discharge documentation. The PACU MO always stays in PACU.',
        },
        {
          t: 'check',
          id: 'emergencies-transfer-check',
          title: 'Ready to move',
          items: [
            'Receiving team informed, bed and ventilator ready',
            'Consultant confirms stability and escort',
            'Tube position and tape secure or awake and protecting airway',
            'Charged battery monitor with electrocardiogram, oxygen saturation (SpO2) and non-invasive blood pressure (BP)',
            'Capnography if intubated, arterial monitoring if line present',
            'Full oxygen cylinder on, with at least twice the expected journey time in reserve',
            'Airway kit, self-inflating bag and mask, portable suction, spare tube and laryngoscope if intubated',
            'Emergency drugs including vasopressor, plus sedation and muscle relaxant if ventilated',
            'Intravenous access patent, pumps charged, labelled infusions sufficient. Replace low vasopressor syringe before leaving',
            'Notes, anaesthetic chart, PACU discharge note, imaging and enough hands for bed',
          ],
        },
        {
          t: 'h',
          text: 'How long will the oxygen last?',
        },
        {
          t: 'steps',
          items: [
            '**Read gauge and label:** check size, full contents and pressure. Some newer cylinders show contents directly and fill to `230 bar`.',
            '**Litres left:** full contents × (gauge pressure ÷ full pressure).',
            '**Oxygen-driven ventilator:** confirm consumption with consultant. Allow patient minute volume plus driving gas.',
            '**Minutes available:** divide remaining litres by total flow in `L/min`.',
            '**Take at least twice expected needs** for lift or scan delays. Take another cylinder if unsure.',
          ],
        },
        {
          t: 'details',
          title: 'Worked example – size E',
          blocks: [
            {
              t: 'p',
              text: 'Full size E holds about `680 L` at `137 bar` (`2000 psi`). Half pressure means `680 L × 0.5 = 340 L`.',
            },
            {
              t: 'p',
              text: 'At `10 L/min`, `340 ÷ 10 = 34 min` before allowing for reserve.',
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
            '**Continuously watch** patient and visible monitor. Recheck tube, lines and monitor after each move including bed, trolley and lift transitions.',
            '**Computed tomography (CT)** allow tubing and cable slack for table movement. Observe through window and on monitor during scan.',
            '**Magnetic resonance imaging** never enter without radiographer’s metal safety checks.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Falling SpO2',
          items: [
            '**Call for help.** Stop or reach nearest help and phone consultant.',
            '**Disconnect ventilator.** Hand-ventilate with self-inflating bag on `100%` oxygen.',
            '**Cylinder:** open and gas remaining?',
            '**Tube:** confirm capnography trace, check kinks or blockage and suction.',
            '**Chest:** bilateral movement? Consider pneumothorax.',
            '**Circulation:** check pulse, BP and end-tidal carbon dioxide. Falling cardiac output lowers SpO2.',
          ],
        },
        {
          t: 'h',
          text: 'Arrival and handover',
        },
        {
          t: 'steps',
          items: [
            'Switch to receiving oxygen then monitor, one at a time without interruption.',
            'Ask team to listen before starting tasks. Use PACU structure ([handover builder](#/tools/handover)).',
            'Stay until acceptance. Document times, vital signs and events.',
          ],
        },
        {
          t: 'quiz',
          id: 'emergencies-transfers-q',
          items: [
            {
              q: 'An intubated patient needs `40 min` for CT and return at `10 L/min`. The cylinder is half full (`340 L`). What next?',
              options: [
                'Go: `34 min` is close enough',
                'Take enough cylinders for at least twice the expected oxygen use',
                'Turn the oxygen down to `5 L/min` to make it last',
                'Go, and ask CT to lend you a cylinder if you run low',
              ],
              answer: 1,
              explain:
                '`340 L ÷ 10 L/min = 34 min` falls short. Allow twice expected use (`800 L` here) for lift or scan delays. Reducing flow risks hypoxia.',
            },
            {
              q: 'Who escorts a discharged PACU patient to HD?',
              options: ['The PACU MO', 'The primary anaesthetic MO', 'A porter alone'],
              answer: 1,
              explain: 'Complete discharge documentation first. The PACU MO stays to cover recovery.',
            },
            {
              q: 'In the lift a ventilated patient’s SpO2 drops to `88%`. First action?',
              options: [
                'Turn up the ventilator rate',
                'Call for help, hand-ventilate on `100%` oxygen and check cylinder and tube',
                'Wait until you reach ICU, two floors up',
                'Give a muscle relaxant',
              ],
              answer: 1,
              explain:
                'Call early. Bagging with oxygen bypasses ventilator problems and reveals clues like resistance or absent capnography. Check oxygen supply, tube and chest.',
            },
          ],
        },
      ],
    },
    {
      id: 'obesity-osa',
      title: 'Obesity and sleep apnoea (OSA)',
      level: 'core',
      summary: 'Choose dosing weights and plan for obstruction from induction through the first night.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Screen everyone** with STOP-BANG. Obstructive sleep apnoea (OSA) often goes undiagnosed.',
            '**Known OSA** — ask patients to bring their continuous positive airway pressure (CPAP) machine and mask.',
            '**Expect difficult masking and intubation**, rapid desaturation and sensitivity to opioids and sedatives.',
            '**Calculate doses** using the [weights tool](#/tools/weights). Record all four weights.',
          ],
        },
        {
          t: 'tool',
          id: 'stopbang',
        },
        {
          t: 'list',
          items: [
            '**Risk** is low at `0–2`, intermediate at `3–4`, high at `5–8`. Report intermediate or high scores to your consultant.',
            '**Known OSA** — check sleep study severity, CPAP pressure and actual nightly use.',
            '**Flag** oxygen saturation (SpO2) `< 94%` on air or serum bicarbonate `> 27 mmol/L` (possible obesity hypoventilation).',
            '**Look for** right heart strain, poorly controlled hypertension and atrial fibrillation.',
            '**Suspected OSA** — manage as confirmed. Your consultant decides whether to delay for testing, usually only with complications.',
          ],
        },
        {
          t: 'p',
          text: 'Check neck size, reflux, diabetes and hypertension. Record body mass index (BMI) for [physical status grading](#/learn/preop/investigations-asa).',
        },
        {
          t: 'tool',
          id: 'weights',
        },
        {
          t: 'check',
          id: 'patients-obesity-check',
          title: 'Set-up for a patient with obesity',
          items: [
            'Weights worked out (total, ideal, lean, adjusted) and doses written down',
            'Blood pressure (BP) cuff that fits, or a forearm cuff',
            'Table rated for the weight, with side extensions and arm boards',
            'Ramp pillows or a ramping device on the table',
            'Video laryngoscope, bougie and oral airways in the room',
            'Second-generation supraglottic airway ready as rescue',
            'Extra staff and a slide sheet for transfer',
          ],
        },
        {
          t: 'details',
          title: 'Choosing a dosing weight',
          blocks: [
            {
              t: 'list',
              items: [
                'Lean weight for induction propofol, fentanyl and local anaesthetic limits. Agree maintenance propofol model and weight with your consultant.',
                'Ideal or lean for rocuronium. For rapid sequence induction the handbook uses `1 mg/kg` intravenously on lean weight.',
                'Total for suxamethonium and usually sugammadex. Ask about adjusted weight in severe obesity. See [reversal](#/learn/maintenance/nmb-reversal).',
                'Intravenous cefazolin `2 g`, increasing to `3 g` at `120 kg` or more.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Rapid sequence induction (RSI)?',
          items: [
            'The handbook lists obesity. Ask your consultant case by case. Prepare suction and RSI doses regardless.',
            'Reflux, poorly controlled diabetes, emergencies and glucagon-like peptide-1 drugs (semaglutide delays gastric emptying) favour RSI.',
          ],
        },
        {
          t: 'list',
          items: [
            '**Avoid sedative premedication** unless requested by your consultant. Prefer regional or local anaesthesia when suitable.',
            '**Keep [sedation](#/learn/regional/mac-sedation) light.** Expect early obstruction. Use capnography and keep a nasal airway ready.',
            '**Combine** paracetamol, a suitable non-steroidal anti-inflammatory drug, dexamethasone, infiltration or block. Titrate small short-acting opioid doses.',
          ],
        },
        {
          t: 'steps',
          items: [
            '**Difficult intravenous access** merits early help or ultrasound. Protect nerves and pressure areas during long cases.',
            '**Ramp shoulders and head** until ear canal aligns with sternal notch. Tilt head up `25–30°`.',
            '**Preoxygenate** with tight seal and `3 min` tidal breathing. End-tidal oxygen must exceed `80%`. Aim for `≥ 90%`.',
            '**Ask your consultant** about continuous positive airway pressure (CPAP) or high-flow nasal oxygen.',
            '**Expect difficult masking and intubation.** Use two people, two-handed grip and oral airway. Review [failed intubation](#/crisis/failed-intubation) before starting.',
            '**Ventilate** at `6–8 mL/kg` ideal body weight with positive end-expiratory pressure, head up if feasible.',
          ],
        },
        {
          t: 'h',
          text: 'Waking up and the first night',
        },
        {
          t: 'steps',
          items: [
            '**Confirm full reversal** before waking (quantitative train-of-four ratio `≥ 0.9`). Extubate fully awake, sitting up with your consultant. Avoid deep extubation.',
            '**Recover semi-upright or lateral** with oxygen. Apply their CPAP when dozing in the post-anaesthesia care unit (PACU).',
            '**Snoring, pauses, see-saw chest or falling SpO2** — jaw thrust, sit up, apply CPAP and call for help.',
            '**Wait between opioid doses** for effect. No background infusion on patient-controlled analgesia.',
            '**Moderate to severe OSA** after major surgery or with regular opioids may need high dependency or ward VitalScout monitoring.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Oxygen can mask rising carbon dioxide',
          items: [
            'Assess respiratory rate and rousability even with normal SpO2. Drowsy with slow breathing after opioids? See [opioid overdose](#/crisis/opioid-overdose).',
          ],
        },
        {
          t: 'list',
          items: [
            '**High venous thromboembolism risk** warrants stockings or calf pumps, early walking and surgeon-planned prophylaxis, sometimes weight-adjusted.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Discharge',
          items: [
            'At NTFGH a high body mass index or sleep apnoea excludes nurse-led discharge. The PACU medical officer assesses readiness and discharges the patient.',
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
              q: 'End-tidal oxygen stalls at `75%` lying flat. What helps?',
              options: ['Ramp and reseal the mask', 'Induce now', 'Lower the head'],
              answer: 0,
              explain: 'Head-up positioning improves oxygen reserve.',
            },
            {
              q: 'A patient snores and barely rouses on oxygen with saturation `96%`. What next?',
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
      title: 'Older, frail and neurological patients',
      level: 'beyond',
      summary: 'Establish baseline function, preserve medicine timing and anticipate weakness during recovery.',
      blocks: [
        {
          t: 'key',
          items: [
            'Score frailty and report baseline cognition, speech, swallowing, weakness and sensation.',
            'Discuss uncertain capacity with consultant and surgeon before consent.',
            'Reduce induction and opioid doses, sometimes by half. Give slowly and protect blood pressure (BP).',
            'Continue Parkinson’s medicines on time and antiepileptics even on surgery morning.',
          ],
        },
        {
          t: 'h',
          text: 'Reserve and consent',
        },
        {
          t: 'list',
          items: [
            '**Clinical Frailty Scale** runs from `1` (very fit) to `9` (terminally ill).',
            '**Frail at `≥ 5`** — needs help shopping, doing housework or going out alone.',
            '**Record and report** the score to your consultant for planning, counselling and postoperative placement.',
          ],
        },
        {
          t: 'list',
          items: [
            '**Face the patient**, check hearing aids and speak slowly. Deafness, mild confusion or dementia alone cannot establish incapacity.',
            '**Assess this decision.** Can they understand, retain and weigh information and communicate a choice?',
            '**Without capacity**, decide in their best interests with family and any lasting power of attorney donee (Singapore Mental Capacity Act).',
          ],
        },
        {
          t: 'list',
          items: [
            '**Use ward or clinic baseline**, excluding anxious spikes. Stay within about `20%`. Act before mean arterial pressure drops below `65 mmHg`.',
            '**Locate phenylephrine and ephedrine** on the emergency tray. Draw up if requested. Alert your consultant early.',
            '**Beta-blockers** can mask tachycardia during bleeding.',
          ],
        },
        {
          t: 'scenario',
          id: 'hypotension-induction',
        },
        {
          t: 'details',
          title: 'Prevent delirium and injury',
          blocks: [
            {
              t: 'p',
              text: 'Warn about fluctuating confusion and possible longer-term memory problems. Restore glasses and hearing aids, involve family and encourage sleep, drinking and early movement. Check oxygen, infection, pain, hydration, sodium, constipation and bladder filling. Avoid pethidine and unnecessary benzodiazepines.',
            },
            {
              t: 'list',
              items: [
                '**Check neck movement**, loose teeth and dentures at premed. Tell your consultant about dental risks.',
                '**Protect fragile skin and stiff joints.** Tape can tear skin. Pad, lift without dragging and position gently. Warm immediately.',
              ],
            },
          ],
        },
        {
          t: 'h',
          text: 'Stroke or impaired swallowing',
        },
        {
          t: 'p',
          text: 'Report stroke within `3 months` as [physical status grade 4](#/learn/preop/investigations-asa). Risk remains raised up to `9 months`. Your consultant decides timing. Maintain usual pressure. Agree [blood thinners](#/learn/preop/medicines) with surgeon and neurologist.',
        },
        {
          t: 'list',
          items: [
            '**Ask about** choking with food or drink, wet voice and chest infections.',
            '**Consultant may choose rapid sequence induction.** Extubate carefully when fully awake. Recover upright with chest physiotherapy.',
          ],
        },
        {
          t: 'h',
          text: "Parkinson's disease",
        },
        {
          t: 'list',
          items: [
            'List early. Ask patients to bring Madopar to theatre. Give morning levodopa with water and the next dose on time in recovery.',
            '**Unable to swallow for prolonged periods?** Tell your consultant. Consider rotigotine patch or nasogastric tube.',
            '**Never give dopamine blockers** metoclopramide or haloperidol. Avoid prochlorperazine and droperidol. They worsen Parkinson’s.',
            '**Use** dexamethasone, domperidone or ondansetron (avoid ondansetron with apomorphine).',
            '**Selegiline or rasagiline** — avoid pethidine, use tramadol cautiously (serotonin syndrome).',
            '**Expect** postural and anaesthetic hypotension, aspiration, postoperative confusion or hallucinations. Ask your consultant about diathermy with deep brain stimulators.',
          ],
        },
        {
          t: 'h',
          text: 'Epilepsy',
        },
        {
          t: 'list',
          items: [
            '**Ask** seizure type, frequency, last episode and medicines. Consultant plans intravenous alternatives (levetiracetam) if prolonged fasting.',
            '**Triggers** include missed doses, sleep deprivation, low glucose or sodium, pethidine, high-dose tramadol and local anaesthetic toxicity.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Seizure in recovery',
          items: [
            'Secure airway, give oxygen, call for help, time seizure and check glucose.',
            'Give benzodiazepine as directed by consultant. Any seizure lasting `5 min` needs one.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Suxamethonium and denervation',
          text: 'Paralysis after stroke or spinal injury can make suxamethonium fatal. Check [all contraindications and timing](#/learn/maintenance/nmb-reversal) with your consultant.',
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
                  'Cardiac involvement common. Suxamethonium and sometimes volatiles cause muscle breakdown, severe hyperkalaemia and arrest. Usually total intravenous anaesthesia.',
                ],
                [
                  'Myotonic dystrophy',
                  'Suxamethonium, cold and shivering trigger spasm. Watch for conduction problems and marked opioid and sedative sensitivity.',
                ],
                [
                  'Myasthenia gravis',
                  'Continue pyridostigmine. Resistant to suxamethonium but very sensitive to rocuronium and atracurium. Use small doses with train-of-four monitoring.',
                ],
                [
                  'Myasthenia recovery',
                  'Sugammadex reverses rocuronium but has no effect on atracurium. Weakness may require high dependency care.',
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
              q: 'Which antiemetic must you avoid in Parkinson’s disease in recovery?',
              options: ['Ondansetron', 'Dexamethasone', 'Metoclopramide', 'Domperidone'],
              answer: 2,
              explain:
                'Metoclopramide blocks brain dopamine, worsening Parkinson’s like haloperidol, prochlorperazine and droperidol. Dexamethasone is suitable. Avoid ondansetron with apomorphine.',
            },
            {
              q: 'Which drug endangers a boy with Duchenne muscular dystrophy having hernia repair?',
              options: ['Propofol', 'Rocuronium', 'Suxamethonium', 'Fentanyl'],
              answer: 2,
              explain:
                'Suxamethonium risks severe hyperkalaemia and arrest. Your consultant usually plans total intravenous anaesthesia to avoid triggers.',
            },
          ],
        },
      ],
    },
    {
      id: 'cardiorespiratory',
      title: 'Heart and lung disease',
      level: 'core',
      summary: 'Identify unstable disease, prepare cardiac devices and adjust ventilation.',
      blocks: [
        {
          t: 'key',
          items: [
            'Ask about climbing two flights without stopping. Report poor effort tolerance or [cardiac risk score](#/tools/rcri) of `1` or more.',
            '**Alert your consultant** to infarction within `6 months`, unstable angina, severe aortic or mitral stenosis or uncompensated heart failure.',
            'Report wheeze now, recent respiratory infection or exacerbation. Continue inhalers and bring the reliever.',
          ],
        },
        {
          t: 'h',
          text: 'Review symptoms, electrocardiogram and latest echocardiogram',
        },
        {
          t: 'list',
          items: [
            'Repeat high blood pressure and compare previous readings. At `≥ 180/110 mmHg` alert the pre-operative evaluation clinic consultant. Never refer or cancel independently.',
            'Report stent date and indication. Avoid elective surgery within `30 days`. Aim for at least `3–6 months` after planned stenting for stable angina or `12 months` after acute coronary syndrome. Involve cardiology if sooner.',
            'Rest breathlessness, crackles or new swelling suggest decompensation. Treat before elective surgery. Induce slowly, avoid fluid overload and prepare a vasopressor.',
            'New murmur or unexplained breathlessness? Ask about echocardiography. With aortic stenosis preserve sinus rhythm, avoid tachycardia and treat hypotension early. A spinal may drop pressure abruptly.',
            'Atrial fibrillation — continue rate control, report resting rate above `100 beats/min` and check same-day international normalised ratio for warfarin.',
          ],
        },
        {
          t: 'drug',
          id: 'phenylephrine',
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Blood thinners',
          items: [
            'Surgeon decides [when to stop](#/learn/preop/medicines), involving cardiology for stents. [Spinals and deep blocks](../../spinal/#tq-anticoag) have different intervals.',
            'Usually continue aspirin for stents, heart disease or previous stroke unless surgeon requests otherwise.',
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
            'Interference may stop pacing in dependent patients or trigger implantable cardioverter-defibrillator (ICD) shocks.',
            'Magnets usually fix pacemaker rate or disable ICD shocks without changing ICD pacing. Responses vary. Involve device company if needed.',
          ],
        },
        {
          t: 'check',
          id: 'patients-device-check',
          title: 'Patient with a cardiac device',
          items: [
            'Type (pacemaker, ICD or combined) and maker, from the card',
            'Why it was put in, and whether the patient depends on it (no rhythm of their own)',
            'Date and result of the last check (battery and leads)',
            'Plan agreed with the consultant: reprogramming or magnet, bipolar diathermy or short bursts, return plate placed away from the device',
            'ICD shocks off: defibrillator pads on the patient, and the device switched back on and checked afterwards',
            'Where the nearest magnet is',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Where the magnets are',
          items: [
            'Accident and emergency (A&E), P1: one, with the nurse in charge',
            'Operating theatre (OT) control room: one, with the nurse in charge',
            'Intensive care unit (ICU) pods 2 and 3: two, with the nurse in charge',
            'Cardiac lab control room (CVL 2): one, with the technician or sister in charge',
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
            'Ask severity, triggers, control, treatment including continuous positive airway pressure, recent exacerbations, admissions, intensive care and previous intubations.',
          ],
        },
        {
          t: 'list',
          items: [
            'Fever, sputum, wheeze or chest signs often delay elective cases. Encourage smoking cessation even the night before.',
            'Asthma — check night symptoms, reliever use and [steroid cover](#/learn/preop/medicines). Ensure adequate depth before instrumentation. Avoid non-steroidal anti-inflammatory drugs including parecoxib after previous respiratory reactions.',
            'Chronic obstructive pulmonary disease — check baseline saturation, home oxygen and carbon dioxide retention. Allow long expiration (`1:3` or longer). Avoid nitrous oxide with bullae. Target `88–92%` in known retainers during recovery.',
            'Rising airway pressure and wheeze or a silent chest? Call for help, hand-ventilate with `100%` oxygen and check tube and circuit. Consider anaphylaxis.',
          ],
        },
        {
          t: 'figure',
          id: 'capnography',
          caption:
            'A sloping, shark-fin trace means narrowed airways. No trace at all: assume the tube is not in the trachea until proven otherwise; a disconnection, a blocked tube, very severe bronchospasm or no circulation also flatten it.',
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
              options: ['Reduce gas trapping', 'Increase chest pressure', 'Accelerate the pulse'],
              answer: 0,
              explain: 'Trapping can impair venous return and lower pressure.',
            },
          ],
        },
      ],
    },
    {
      id: 'metabolic-organ',
      title: 'Diabetes, kidney and liver disease',
      level: 'core',
      summary: 'Recognise metabolic emergencies and protect dialysis access and organ function.',
      blocks: [
        {
          t: 'key',
          items: [
            'Review diabetes control, last doses and delayed gastric emptying. Poor control favours [rapid sequence induction](#/learn/induction/rsi).',
            'Dialyse the day before elective surgery. Check potassium on surgery day.',
            'Escalate new or worsening acute kidney injury or decompensated cirrhosis. Seniors decide elective timing.',
          ],
        },
        {
          t: 'h',
          text: 'Diabetes',
        },
        {
          t: 'list',
          items: [
            '**Confirm type**, every diabetes medicine and last dose. Check home readings, hypo frequency and awareness.',
            '**Flag glycated haemoglobin (HbA1c) above about `8.5%`** as poor control. Your consultant decides whether to proceed.',
            '**Screen for** silent heart disease, kidney disease, foot ulcers and neuropathy.',
            '**Autonomic clues** include postural dizziness, early fullness and vomiting old food. Expect induction hypotension and silent cardiac ischaemia.',
            '**Prayer sign** — palms cannot meet flat with stiff joints. Anticipate harder laryngoscopy.',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          title: 'Medicines',
          items: [
            'At NTFGH we follow the hospital peri-operative diabetes guideline used at the pre-operative evaluation clinic. Never start insulin independently.',
            'Never stop basal insulin in type 1 diabetes. Ask for first place on the list where possible.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Sodium–glucose co-transporter 2 (SGLT2) inhibitors',
          items: [
            'Check [withholding and restart times](#/learn/preop/medicines).',
            '**Missed deadline?** Tell your consultant immediately. Minor surgery may proceed with ketone monitoring. Major surgery often waits.',
            '**Nausea, vomiting, abdominal pain, rapid breathing or unexpected illness** warrant blood ketones and blood gas even with normal glucose.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Glucagon-like peptide-1 drugs and tirzepatide',
          items: [
            '**Flag early** — weekly, daily or oral preparations (semaglutide, dulaglutide, liraglutide, tirzepatide). Food may remain despite withholding or absent symptoms.',
            '**Consultant decides** whether to hold or continue, considering `24 h` clear fluids, gastric ultrasound, regional anaesthesia or full-stomach precautions.',
          ],
        },
        {
          t: 'list',
          items: [
            '**Measure capillary glucose** before induction, every `1–2 h` during long cases and in recovery. Anaesthesia hides sweating, shaking and confusion.',
            '**Target `6–10 mmol/L`**, acceptable up to `12 mmol/L`. Above this, tell your consultant. Check ketones in type 1 or taking gliflozins.',
            '**Protect numb feet and pressure areas.** Higher infection risk makes timely antibiotics vital.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Treat hypoglycaemia immediately',
          items: [
            'Below `4 mmol/L`, treat now and tell your consultant. Use intravenous dextrose if swallowing is unsafe, anaesthesia has started or theatre is imminent. Recheck in `15 min` and repeat if still low. Follow the [hypoglycaemia crisis card](#/crisis/hypoglycaemia).',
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
          text: 'Kidney disease',
        },
        {
          t: 'list',
          items: [
            '**Check** cause (often diabetes or hypertension), creatinine, estimated glomerular filtration rate, urine output and fluid restriction.',
            '**Dialysis** — haemodialysis or peritoneal, schedule, last session, dry weight and access problems. Immediately afterwards expect dehydration, instability and residual heparin.',
            '**Fistula arm** — no cuff, cannula, blood sampling or tourniquet. Pad, keep visible and feel thrill before and after surgery.',
            '**Before dialysis starts**, ask before cannulating non-dominant forearm veins needed for future access.',
            '**Preserve function** with adequate blood pressure and hydration. Avoid nephrotoxins including non-steroidal anti-inflammatory drugs (NSAIDs).',
            '**Low urine output** limits fluid clearance. Give only necessary, modest volumes of Hartmann’s or saline.',
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Potassium',
          items: [
            '**Above `5.5 mmol/L`**, tell your consultant. No suxamethonium (raises potassium about `0.5 mmol/L`).',
            '**At `≥ 6.0 mmol/L`**, your consultant usually postpones elective surgery.',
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
            '**Ask directly** about alcohol and recent admissions. Decompensation includes jaundice, ascites, encephalopathy or recent variceal bleeding (vomiting blood).',
            '**Check** international normalised ratio (INR), platelets, albumin, bilirubin, sodium and creatinine. High INR and low platelets increase bleeding risk.',
            '**Ask your consultant** before any neuraxial block. With varices, also ask before inserting a nasogastric tube.',
            '**Ascites** restricts diaphragm movement and increases aspiration risk. Consultant often chooses rapid sequence induction.',
            '**Encephalopathy (confusion)** worsens with constipation, infection, bleeding or sedatives. Avoid benzodiazepines and use opioids very cautiously.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Alcohol withdrawal',
          items: [
            '**After last drink** — tremor, sweating and agitation `6–24 h`, seizures `12–48 h`, delirium tremens `2–3 days`.',
            '**Heavy drinkers** need thiamine before or with glucose. Never delay hypoglycaemia treatment.',
          ],
        },
        {
          t: 'details',
          title: 'Drug selection',
          blocks: [
            {
              t: 'p',
              text: 'Atracurium breaks down spontaneously. Rocuronium lasts longer. Sugammadex is not recommended with creatinine clearance below `30 mL/min`. Avoid pethidine and non-steroidal anti-inflammatory drugs. Morphine metabolites accumulate in kidney failure. Discuss small fentanyl doses and reduced daily paracetamol in liver failure.',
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
              q: 'A gliflozin user vomits and breathes rapidly with normal glucose. What test now?',
              options: ['Glucose tomorrow', 'Blood ketones and gas', 'Urine culture alone'],
              answer: 1,
              explain: 'Ketoacidosis can occur with normal glucose.',
            },
            {
              q: 'Where should the cuff go after fistula creation?',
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
      title: 'Children and pregnancy basics',
      level: 'beyond',
      summary: 'Prepare for rapid desaturation in children and protect maternal circulation during pregnancy.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Always anaesthetise children with a consultant.** Prepare and assist.',
            '**Weigh the child.** Check every per-kg dose with a second person.',
            '**Assume hypoxia with bradycardia** until proven otherwise. Small lungs and high oxygen demand mean desaturation within seconds of apnoea.',
            '**Never delay urgent surgery** such as appendicitis. Diagnostic delay threatens the baby more than anaesthesia.',
          ],
        },
        {
          t: 'h',
          text: 'Before a child arrives',
        },
        {
          t: 'list',
          items: [
            'Replace temporary weight estimates with measured weight promptly. Confirm [fasting](#/learn/preop/fasting) with your consultant.',
            '**Report runny nose, cough or fever within `2–4 weeks`** to your consultant (laryngospasm and desaturation risk).',
            '**Ask about** prematurity, snoring, sleep apnoea, loose teeth, previous anaesthetics and family malignant hyperthermia or suxamethonium apnoea.',
            '**Parent or legal guardian consents.** Explain simply, invite questions and involve the child at their level.',
            '**One parent** often attends induction. Consultant decides sedative premedication.',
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
              head: ['Age', 'Heart rate (beats/min)', 'Systolic BP (mmHg)'],
              rowHead: true,
              rows: [
                ['Newborn', '`110–160`', '`60–80`'],
                ['1–12 months', '`110–160`', '`70–90`'],
                ['1–2 years', '`100–150`', '`80–95`'],
                ['2–5 years', '`95–140`', '`80–100`'],
                ['5–12 years', '`80–120`', '`90–110`'],
                ['Over 12 years', '`60–100`', '`100–120`'],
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
                '**Large infant occiput** — small shoulder roll, no pillow. Infants breathe nasally. Oral airway helps once deep.',
                '**Large tongue** — hold mask against jawbone. Pressure on soft tissue obstructs.',
                '**Short trachea** risks endobronchial placement. Listen bilaterally after every move.',
                '**Over `2 years`** — cuffed internal diameter `age/4 + 3.5 mm`, oral depth at lips `age/2 + 12 cm`. Prepare adjacent sizes.',
                '**Laryngeal mask sizes** — `1` below `5 kg`, `1.5` at `5–10 kg`, `2` at `10–20 kg`.',
                '**Larger sizes** — `2.5` at `20–30 kg`, `3` at `30–50 kg`. Check i-gel packet for different ranges.',
              ],
            },
          ],
        },
        {
          t: 'steps',
          items: [
            '**Mask induction** often uses sevoflurane in oxygen, sometimes with nitrous oxide.',
            '**Wriggling, breath-holding or roving eyes** signal excitation. Keep quiet. Avoid touch and stimulation.',
            '**Once deep**, prioritise intravenous (IV) cannulation. Consultant then places airway and adjusts agent.',
          ],
        },
        {
          t: 'p',
          text: 'Blood, secretions or stimulation can close cords during light induction or emergence. Look for crowing or absent airflow, throat and chest tug, flat capnograph and falling oxygen saturation. Call immediately, stop stimulation, thrust the jaw and apply mask positive pressure with `100%` oxygen. For persistent laryngospasm or falling saturation, prepare suxamethonium for your consultant and atropine `20 mcg/kg` IV for bradycardia.',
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
            '**Maintenance** — [4-2-1 rule](#/tools/fluids). Use isotonic balanced Hartmann’s intraoperatively. Never replace losses with hypotonic fluid (dangerous hyponatraemia).',
            '**Hypotension or dehydration** — give an intravenous fluid bolus of `10 mL/kg`, reassess.',
            '**Check glucose** in infants, small or sick children and after prolonged fasting. Neonates and small infants often need maintenance glucose.',
            '**Prevent rapid cooling** with warm room, warming blanket and head cover. Monitor temperature.',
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
          text: 'Suspect hidden bleeding with abdominal pain, hypotension and a positive pregnancy test. Call your consultant now. Prepare two large cannulas, crossmatch and [blood](#/crisis/haemorrhage). The surgeon must be scrubbed and ready before consultant-led rapid sequence induction because circulation may collapse.',
        },
        {
          t: 'p',
          text: 'Ask everyone of child-bearing age (roughly `12–55 years`) about last period and possible pregnancy. Offer urine testing with consent. Report positive results immediately.',
        },
        {
          t: 'list',
          items: [
            '**Elective** — wait until after birth. If unable to wait but non-urgent, prefer second trimester.',
            '**From `18–20 weeks`:** treat as full stomach and use `15°` left lateral tilt (or right-hip wedge) to avoid aortocaval compression.',
            '**Expect difficult intubation and rapid desaturation.** Preoxygenate well. Consultant leads with difficult airway trolley nearby.',
            'For general anaesthesia from mid-pregnancy discuss antacid prophylaxis and [rapid sequence induction](#/learn/induction/rsi). Ramp and prepare a smaller tube.',
            '**Protect placental flow** with normal maternal oxygen, blood pressure and carbon dioxide. Obstetrics checks fetal heart before and after and decides monitoring.',
            '**Avoid non-steroidal anti-inflammatory drugs (NSAIDs)** including parecoxib. From `20 weeks`, fetal kidney function may fall.',
            '**Final trimester** — NSAIDs can prematurely close the fetal ductus arteriosus.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'Maternal collapse',
          items: [
            'Call for help and obstetrics immediately. During [cardiac arrest](#/crisis/cardiac-arrest) resuscitation manually displace uterus left to restore venous return.',
          ],
        },
        {
          t: 'details',
          title: 'Caesarean spinal',
          blocks: [
            {
              t: 'list',
              items: [
                '**Usual spinal** — heavy bupivacaine plus opioid. Confirm loss of light touch to `T5` (usually cold to `T4`, nipple level).',
                'Keep the uterus displaced left. Check blood pressure every `1–2 min` until delivery. Nausea may signal hypotension. Aim for baseline systolic pressure with consultant-directed phenylephrine.',
                '**Weak hands, difficulty breathing or speaking** — emergency [high spinal](#/crisis/high-spinal).',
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
          text: 'After the birth',
        },
        {
          t: 'p',
          text: 'Aspiration risk persists `1–2 days`. After standard anaesthesia, breastfeed when awake and alert. Minimal drug enters milk, so no need to discard it.',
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
              q: 'At `30 weeks` a supine patient becomes faint. What positioning helps?',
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
      title: 'Allergies and anaesthetic family history',
      level: 'core',
      summary: 'Distinguish side effects from allergy and recognise inherited anaesthetic risks.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Chart the reaction** to each suspected allergy. Distinguish side effects from immediate and delayed allergy.',
            '**Ask everyone** about previous surgery, anaesthetic problems and family reactions.',
            '**Tell your consultant** about severe reactions, unexplained events or concerning family history.',
            'Suspected personal or family malignant hyperthermia (MH) — avoid volatile agents and suxamethonium.',
          ],
        },
        {
          t: 'script',
          title: 'Asking about allergies and family history',
          lines: [
            'Are you allergic to any medicines, plasters, latex or foods?',
            'What happened when you had it? How soon after? Did you need treatment, or go to hospital?',
            'Have you had an anaesthetic before? Any problems waking up, with your breathing, or feeling very sick?',
            'Has anyone in your family had a serious problem with an anaesthetic, such as a very high temperature, or needing a breathing machine for hours after a short operation?',
          ],
        },
        {
          t: 'table',
          head: ['History', 'Interpretation and action'],
          rows: [
            ['Vomiting or dizziness after morphine or codeine', 'Side effect. Usually reusable cautiously.'],
            ['Red venous flare after morphine or atracurium', 'Local histamine release. Usually harmless, document.'],
            ['Itchy rash days into antibiotics', 'Probable mild delayed allergy. Related drugs usually low risk.'],
            [
              'Hives, swelling, wheeze or collapse within minutes',
              'Likely immediate allergy. Avoid culprit and close relatives. Alert consultant.',
            ],
            ['Blistering, peeling or organ damage', 'Severe delayed reaction. Avoid entire class.'],
          ],
        },
        {
          t: 'details',
          title: 'Hidden exposures and common triggers',
          blocks: [
            {
              t: 'list',
              items: [
                '**Antibiotics** lead in many countries. Give slowly under monitoring and watch for anaphylaxis.',
                '**Muscle relaxants** commonly implicated include rocuronium and suxamethonium.',
                '**Chlorhexidine** occurs in skin prep, catheter gel, coated central lines and mouthwash. Flag at sign-in. Use povidone-iodine and chlorhexidine-free kit.',
                '**Patent blue dye** in breast surgery can cause reactions `15–30 min` later.',
                '**Latex allergy** is now rare with latex-free kit. Risk rises with spina bifida, repeated operations and banana, kiwi or avocado allergy.',
                '**Arrange latex-safe theatre**, ideally first case, for latex allergy.',
                '**Egg or soy allergy** permits propofol. Seafood allergy is unrelated to iodine preparation or contrast.',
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
            '**Mild rash, vomiting or vague remote history** — usually give standard cefazolin prophylaxis.',
            '**Anaphylaxis or blistering** — consultant chooses antibiotic. Usual alternatives include clindamycin or vancomycin (infuse over at least `1 h`).',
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
            '**MH usually comes from one parent.** Siblings and children may share susceptibility.',
            '**Runaway muscle metabolism** raises end-tidal carbon dioxide (EtCO2) despite increased ventilation. Look for tachycardia, rigidity or jaw spasm.',
            '**Later signs** include fever, hyperkalaemia and acidosis.',
            '**Safe options** include propofol for total intravenous anaesthesia, opioids, rocuronium, atracurium, local anaesthetics and nitrous oxide.',
            '**Plan first case.** Remove vaporisers, replace circuit and absorbent, flush with high-flow oxygen per machine instructions or fit charcoal filters.',
          ],
        },
        {
          t: 'callout',
          kind: 'warn',
          title: 'MH preparation',
          items: [
            'Locate dantrolene (initial dose `2.5 mg/kg` intravenously) and the [MH crisis card](#/crisis/mh) before the case.',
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
          title: 'Still paralysed: paralysis may hide awareness',
          items: [
            '**Still paralysed when suxamethonium should have worn off?** Tell your consultant immediately. Maintain anaesthesia and ventilation until full train-of-four recovery, and arrange patient and family testing.',
          ],
        },
        {
          t: 'details',
          title: 'Why paralysis can last hours',
          blocks: [
            {
              t: 'p',
              text: 'Deficient plasma cholinesterase (pseudocholinesterase) prolongs suxamethonium paralysis from `5–10 min` to hours. Mivacurium is similarly affected.',
            },
            {
              t: 'p',
              text: 'Causes include inheritance, pregnancy, liver disease and malnutrition. Ask about relatives taking hours to wake after brief operations.',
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
                'A true allergy: never give her opioids',
                'A side effect: record it as such; morphine can be used with antiemetics, or another opioid chosen',
                'Anaphylaxis',
                'A reason to postpone',
              ],
              answer: 1,
              explain:
                'Vomiting and nausea are common opioid side effects. Document accurately to preserve treatment options. Plan antiemetics. Your consultant may choose another opioid.',
            },
            {
              q: 'Thirty minutes after brief surgery with suxamethonium alone for relaxation, train-of-four remains absent. What next?',
              options: [
                'Turn off the anaesthetic and wake them',
                'Give neostigmine',
                'Keep them anaesthetised and ventilated, call your consultant, and wait for full recovery',
                'Extubate and give oxygen by mask',
              ],
              answer: 2,
              explain:
                'Assume suxamethonium apnoea lasting hours. Waking risks awareness and respiratory failure. Neostigmine is unreliable and may worsen paralysis. Maintain anaesthesia and ventilation, monitor train-of-four and arrange testing.',
            },
          ],
        },
      ],
    },
  ],
};
