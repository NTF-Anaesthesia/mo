// On call and EOT: the emergency list and on-call duties. Format: ../../../CONTENT.md.
// Local rules from the MO handbook (4th edition, 2026), pages 9–11 and 30.
export default {
  id: 'emergencies',
  title: 'On call and EOT',
  group: 'oncall',
  summary: 'The emergency list, e-board pre-clerking, on-call duties, blue letters and safe handovers.',
  topics: [
    // ------------------------------------------------------------------ eot
    {
      id: 'eot',
      title: 'The emergency list',
      level: 'core',
      summary: 'Emergency OT from the morning check to sending for the next case: the e-board, pre-clerking and flagging problems early.',
      blocks: [
        { t: 'key', items: [
          '**Emergency operating theatre (EOT):** check machine and prepare emergency drugs before handover.',
          '**Check the electronic emergency list (e-board)** regularly and after each case. Pre-clerk every new patient before sending.',
          '**Escalate problems early** to theatre consultant and operating theatre coordinator (OTC).',
          '**Never start, reorder or cancel** a case independently.',
        ] },
        { t: 'callout', kind: 'local', text: 'At NTFGH we prepare EOT drugs because sick patients may arrive suddenly. For elective lists, set out emergency vials but draw up only on consultant request.' },
        { t: 'check', id: 'emergencies-eot-check', title: 'EOT ready before the 8.30 am handover', items: [
          'Machine checked including backup oxygen cylinder and self-inflating bag',
          'Working suction with rigid sucker',
          'Phenylephrine, ephedrine, atropine ± adrenaline prepared and labelled. Consultant’s induction drug preferences confirmed',
          'Rapid sequence induction (RSI) kit ready. Laryngoscopes checked, two tube sizes, bougie, supraglottic airway and video laryngoscope within reach',
          'Hotline fluid warmer and Bair Hugger forced-air warmer in room',
          'Epic e-board open, difficult airway trolley located',
        ] },
        { t: 'h', text: 'Handover at theatre reception' },
        { t: 'list', items: [
          '**Record post-call report:** procedure, urgency, location, pre-clerk status and outstanding results, blood, consent or beds.',
          '**Confirm tasks** and pre-clerking priorities with consultant. Surgeons, consultant and OTC prioritise bleeding or ischaemic limbs over stable abscesses.',
        ] },
        { t: 'h', text: 'Pre-clerking an emergency case' },
        { t: 'p', text: 'See patients on the ward before sending. Add these checks to routine assessment as emergency patients are often sicker and less prepared or fasted.' },
        { t: 'list', items: [
          '**Confirm** operation, urgency and full airway assessment.',
          '**Assume full stomach in most:** last food and drink, vomiting, nasogastric tube.',
          '**[Assess severity](#/learn/patients/sick-patient):** pulse, blood pressure (BP), respiratory rate, temperature, urine output and lactate.',
          '**Results:** full blood count, renal panel including potassium and creatinine, glucose and pregnancy test if pregnancy possible.',
          '**Blood thinners:** drug and last dose. Check clotting if taking these or bleeding.',
          '**Blood:** valid group and screen. Crossmatch for likely major bleeding.',
          '**Consent:** signed surgical consent, site marked, anaesthetic risks explained.',
          '**Plan recovery:** high dependency (HD) or intensive care unit (ICU) bed needed?',
        ] },
        { t: 'callout', kind: 'local', text: 'At NTFGH we document in Epic using the pre-clerking smartphrase for the next team.' },
        { t: 'callout', kind: 'stop', title: 'Tell consultant and OTC immediately', items: [
          '**Clinical:** sick or deteriorating, predicted difficult airway, possible HD or ICU need.',
          '**Potassium** above `5.5 mmol/L` or below `3.0 mmol/L`.',
          '**Haemoglobin** below `10 g/dL` or falling, platelets below `100 × 10⁹/L` or international normalised ratio (INR) above `1.5`.',
          '**Bleeding risk:** recent blood thinners or possible bleeding without valid group and screen.',
          '**Consent** missing or patient declines surgery.',
        ] },
        { t: 'script', title: 'Presenting a pre-clerked case to your consultant', lines: [
          '“Our most urgent case is a man aged 72 for laparotomy with perforated bowel.”',
          '“Insulin-treated diabetes, atrial fibrillation on apixaban. Last dose last night, last meal yesterday evening. Vomiting, nasogastric tube in, airway unremarkable.”',
          '“Pulse `115`, BP `95/60`, lactate `4`, potassium `3.2`, creatinine `180`, haemoglobin `11`. Group and screen done, two units crossmatched.”',
          '“I suspect sepsis. He’s had a litre of fluid and antibiotics. No ICU bed booked yet. Could you review him with me?”',
        ] },
        { t: 'h', text: 'Sending for the next case' },
        { t: 'steps', items: [
          'Near case end, verify pre-clerk, consent, marking and blood availability if needed.',
          'Resolve concerns with consultant and OTC before sending. Send promptly once consultant agrees.',
        ] },
        { t: 'scenario', id: 'rsi-appendix' },
        { t: 'quiz', id: 'emergencies-eot-q', items: [
          {
            q: "It’s `8.10 am` on your first EOT day. What must happen before `8.30 am` handover?",
            options: [
              'Nothing: wait at reception for the post-call team',
              'Check the anaesthetic machine and prepare the emergency drugs',
              'Send for the first patient on the e-board',
              'Draw up induction drugs for every case on the e-board',
            ],
            answer: 1,
            explain: "The handbook asks the EOT MO to check the machine and prepare the emergency drugs before reporting for handover. Patients are sent for after handover and only once your consultant agrees. Drawing up for every case wastes drugs and invites errors.",
          },
          {
            q: "At `11 am` a 24-year-old woman is listed for laparoscopic appendicectomy. Your current case has two hours left. What next?",
            options: [
              'Wait until the case is called, then see her in reception',
              'Pre-clerk her as soon as your consultant can spare you, and tell them about any problems',
              'Send for her now so she is waiting in reception',
              'Ask the surgeon to postpone her to tomorrow',
            ],
            answer: 1,
            explain: 'Early review allows time to address full stomach, missing pregnancy test or abnormal results. Waiting until reception wastes theatre time, while sending now leaves her waiting. Leave theatre only with consultant agreement.',
          },
          {
            q: "Pre-clerking for below-knee amputation reveals potassium `6.4 mmol/L`. What do you do?",
            options: [
              'Nothing yet: the anaesthetist will see it on the day',
              'Give insulin and dextrose yourself on the ward',
              'Tell your consultant and the OTC now',
              'Cancel the case',
            ],
            answer: 2,
            explain: 'Hyperkalaemia risks arrhythmia and suxamethonium raises potassium further. Alert the primary team too. Usually repeat the sample (haemolysis falsely elevates potassium) and obtain ECG. ECG changes require immediate treatment ([high potassium card](#/crisis/hyperkalaemia)). Consultant and surgeons decide treatment and timing. Never cancel independently.',
          },
        ] },
        { t: 'links', items: [
          { text: 'On call', href: '#/learn/emergencies/on-call' },
          { text: 'The sick patient', href: '#/learn/patients/sick-patient' },
          { text: 'The anaesthetic machine and its check', href: '#/learn/setup/machine' },
          { text: 'Fasting', href: '#/learn/preop/fasting' },
          { text: 'Rapid sequence induction', href: '#/learn/induction/rsi' },
          { text: 'Which tests and which results matter', href: '#/learn/preop/investigations' },
          { text: 'How to call for help and speak up', href: '#/learn/start/calling-for-help' },
          { text: 'Crisis card: hyperkalaemia', href: '#/crisis/hyperkalaemia' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ on-call
    {
      id: 'on-call',
      title: 'On call',
      level: 'core',
      summary: 'Working with the on-call specialist, keeping the e-board pre-clerked, blue letters, and a safe handover in the morning.',
      blocks: [
        { t: 'key', items: [
          '**Report to the on-call specialist:** they direct your work and take your calls, however late.',
          '**Pre-clerk every e-board case** before leaving. Flag problems promptly.',
          '**Finish after morning handover** to the incoming emergency theatre team.',
        ] },
        { t: 'p', text: 'First month means supervised tag calls only. Learn after-hours routines and equipment locations before starting calls after passing the [Baby MO test](../../babymo/).' },
        { t: 'table', head: ['When', 'Action'], rows: [
          ['Weekday morning', 'Work where needed. Eat and rest during any afternoon lull'],
          [
            '`5 pm` weekdays or `8.30 am` weekends',
            'Report to specialist. Review electronic emergency list (e-board), theatre activity and priorities',
          ],
          [
            '`5.30 pm`',
            'Post-anaesthesia care unit (PACU) MO hands over remaining patients. Receiving on-call team member takes responsibility through discharge',
          ],
          [
            'Evening and night',
            'Assist specialist in theatre, pre-clerk new cases as soon as listed on the e-board and see assigned referrals',
          ],
          ['`8.30 am` next day', 'Hand over each case before finishing'],
        ] },
        { t: 'callout', kind: 'stop', title: 'Call specialist at any hour', items: [
          '**Before** sending for a patient and before any anaesthetic or procedure.',
          '**Immediately** for sick or deteriorating e-board or PACU patients or unresolved PACU problems.',
          '**Possible high dependency (HD) or intensive care (ICU) bed** or any uncertainty.',
        ] },
        { t: 'script', title: 'Calling the specialist at night', lines: [
          '“Hello, it’s the on-call MO. Sorry to wake you. We have a new urgent laparotomy for bowel obstruction.”',
          '“She’s 81, vomiting with a nasogastric tube. Pulse `110`, blood pressure `100/60`, potassium `3.0`, raised creatinine, valid group and screen.”',
          '“I’m concerned she’s dry and needs rapid sequence induction. Surgeons want to start at `2 am`.”',
          '“Can you come in now? What should I do first?”',
        ] },
        { t: 'h', text: 'Clinical cover' },
        { t: 'list', items: [
          '**1–9 duty:** report to operating theatre coordinator (OTC, consultant running theatres) at `1 pm`. Cover breaks and blue letters.',
          '**From** `4 pm`, join specialist and team, covering PACU or emergency theatre until `9 pm` unless released earlier.',
          '**Sunday half call** (`10 am–7 pm`) report Monday inpatient pre-op visit count to specialist. Complete visits, help emergency theatre and breaks.',
          '**Relay Monday patient concerns** from elective MOs to Monday consultants.',
        ] },
        { t: 'h', text: 'Answering a blue letter' },
        { t: 'p', text: 'A blue letter requests inpatient anaesthetic advice, such as preoperative assessment or pain review.' },
        { t: 'steps', items: [
          'Identify referrer, patient and question.',
          'Review notes, results and drug chart. Take focused history and examine patient.',
          'Agree any treatment-changing advice with OTC or on-call specialist first.',
          'Document findings, plan and senior discussion in Epic.',
          'Tell referring team and hand over outstanding tasks.',
        ] },
        { t: 'h', text: 'The morning handover' },
        { t: 'list', items: [
          '**Identify** patient, ward, operation and urgency.',
          '**Confirm** pre-clerking, consent, fasting, results and blood products.',
          '**Report** escalated concerns, specialist decisions and pending results, decisions or HD or ICU beds.',
        ] },
        { t: 'callout', kind: 'tip', title: 'Fatigue slows responses', text: 'Eat, drink and alternate short breaks with your fellow MO. Tell specialist if unsafe through fatigue. After nights, nap before driving or take a taxi.' },
        { t: 'quiz', id: 'emergencies-oncall-q', items: [
          {
            q: "At `3 am` theatre is quiet. An 85-year-old woman joins the e-board for morning hip fracture fixation. What next?",
            options: [
              'Leave her for the day team',
              'Pre-clerk her before you go post call, and tell the specialist about any problems',
              'Send for her now so she is first in the morning',
              'Book an ICU bed for her',
            ],
            answer: 1,
            explain: "Remaining e-board cases should be pre-clerked before you go post call, so the day team starts with a known list. Problems (blood thinners, a low haemoglobin, a new murmur) go to the specialist. Sending for patients and booking beds are your seniors' decisions.",
          },
          {
            q: "Who takes over two remaining PACU patients at `5.30 pm`?",
            options: [
              'Nobody: the PACU nurses manage them',
              'The on-call team: whoever takes the handover is responsible until the patients leave',
              'The primary anaesthetists, who must come back',
              'The surgeons',
            ],
            answer: 1,
            explain: "At `5.30 pm` the PACU MO hands the remaining patients to the on-call team. Whoever takes the handover looks after those patients, including their discharge, until they leave PACU.",
          },
          {
            q: "At `1 am` a patient you pre-clerked becomes more breathless on the ward. You’re unsure how significant this is. What next?",
            options: [
              'Mention it at the morning handover',
              'Call the specialist now and say what you found',
              'Ask the ward to repeat the observations in four hours',
              'Change the plan to a spinal anaesthetic',
            ],
            answer: 1,
            explain: 'Report deterioration immediately at any hour. Explain findings and concerns for the specialist to decide. Waiting or changing plans independently is unsafe.',
          },
        ] },
        { t: 'links', items: [
          { text: 'The emergency list', href: '#/learn/emergencies/eot' },
          { text: 'What each duty involves', href: '#/learn/start/duties' },
          { text: 'How to call for help and speak up', href: '#/learn/start/calling-for-help' },
          { text: 'Your job in PACU', href: '#/learn/pacu/pacu-job' },
          { text: 'Looking after yourself', href: '#/learn/good/wellbeing' },
          { text: 'Baby MO test', href: '../../babymo/' },
        ] },
      ],
    },
  ],
};
