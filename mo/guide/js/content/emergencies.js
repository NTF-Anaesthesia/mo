export default {
  id: 'emergencies',
  title: 'On call and EOT',
  group: 'special',
  summary: 'Pre-clerk the cases on the e-board, attend to blue letters and hand over to the incoming EOT team.',
  topics: [
    {
      id: 'eot',
      title: 'The emergency list',
      level: 'core',
      summary:
        'Prepare EOT, pre-clerk the list and send for the next patient in good time.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Before EOT handover**, check the machine and prepare the emergency drugs.',
            'Check the e-board (emergency list) throughout the list and after each case. Pre-clerk new cases before sending for them.',
            '**If you find anything amiss**, inform your OT consultant and the OTC (OT coordinator) early.',
            '**Never start, reorder or cancel cases on your own.**',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          text: 'Sick patients may arrive in EOT at short notice, so draw up emergency drugs beforehand. In elective OT, set out the vials and draw up only on your consultant’s request.',
        },
        {
          t: 'check',
          id: 'emergencies-eot-check',
          title: 'Before the 8.30 am EOT handover',
          items: [
            'Check the machine, backup O2 cylinder and self-inflating bag.',
            'Check that suction works and have a rigid sucker ready.',
            'Prepare and label phenylephrine, ephedrine, atropine ± adrenaline. Check which induction drugs your consultant wants.',
            'Prepare for RSI. Check the laryngoscopes and have `2` ETT sizes, a bougie, an SGA and a video laryngoscope handy.',
            'Have the Hotline and Bair Hugger in OT.',
            'Open the e-board in Epic and locate the difficult airway trolley.',
          ],
        },
        {
          t: 'h',
          text: 'Handover at OT reception',
        },
        {
          t: 'list',
          items: [
            '**Take handover from the post-call team.** Note each operation, urgency, location and pre-clerking status. Follow up outstanding results, blood, consent and beds.',
            '**Confirm your tasks** and whom to pre-clerk first with your consultant. The surgeons, consultant and OTC prioritise bleeding or limb ischaemia over stable abscesses.',
          ],
        },
        {
          t: 'h',
          text: 'Pre-clerking an emergency case',
        },
        {
          t: 'p',
          text: 'See patients in the ward before sending for OT. They may be sicker, less optimised or may not have met fasting requirements. Add these checks to your usual premed.',
        },
        {
          t: 'list',
          items: [
            '**Confirm the operation and urgency** and do a full airway assessment.',
            '**Assume a full stomach in most cases.** Ask about last food and drink, vomiting and any NGT in situ.',
            '**[Assess how sick the patient is](#/learn/patients/sick-patient).** Check HR, BP, RR, temperature, urine output and lactate.',
            '**Review the FBC**, renal panel including K and creatinine, glucose and a pregnancy test if pregnancy is possible.',
            '**Check antiplatelets and anticoagulants** including the last dose. Check coagulation if on either or if bleeding.',
            '**Check that the group and screen is valid.** Arrange GXM if you anticipate major blood loss.',
            '**Check that surgical consent is signed** and the site marked. Explain the anaesthetic risks.',
            '**Plan for postoperative care.** Will the patient need an HD or ICU bed?',
          ],
        },
        {
          t: 'callout',
          kind: 'local',
          text: 'Use the NTFGH pre-clerking smartphrase in Epic for handover.',
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Inform your consultant and the OTC immediately',
          items: [
            'The patient is **unwell or deteriorating**, has a predicted difficult airway or may need HD or ICU.',
            '**K** is above `5.5 mmol/L` or below `3.0 mmol/L`.',
            '**Hb** is below `10 g/dL` or falling, platelets are below `100 × 10⁹/L` or INR is above `1.5`.',
            'There’s **recent antiplatelet or anticoagulant use**, or a risk of bleeding without a valid group and screen.',
            '**Consent is outstanding** or the patient declines surgery.',
          ],
        },
        {
          t: 'script',
          title: 'Presenting a pre-clerked case to your consultant',
          lines: [
            '“Our most urgent case is a `72`-year-old gentleman for laparotomy for a perforated bowel.”',
            '“He has DM on insulin and AF on apixaban. His last dose was last night and his last meal was yesterday evening. He’s vomiting and has an NGT in situ. His airway looks straightforward.”',
            '“HR `115 beats/min`, BP `95/60 mmHg`, lactate `4 mmol/L`, K `3.2 mmol/L`, creatinine `180 micromol/L` and Hb `11 g/dL`. We’ve done a group and screen and crossmatched `2 units`.”',
            '“I’m concerned he’s septic. He’s had `1 L` of fluid and antibiotics. We haven’t booked an ICU bed yet. Could you review him with me?”',
          ],
        },
        {
          t: 'h',
          text: 'Sending for the next case',
        },
        {
          t: 'steps',
          items: [
            'Towards the end of the case, check the next patient’s pre-clerking, consent, site marking and blood availability if needed.',
            'Sort out any issues with your consultant and the OTC. Once your consultant agrees, send for the patient promptly.',
          ],
        },
        {
          t: 'scenario',
          id: 'rsi-appendix',
        },
        {
          t: 'quiz',
          id: 'emergencies-eot-q',
          items: [
            {
              q: 'At `11 am` a `24`-year-old woman is listed for laparoscopic appendicectomy. Your current case has another `2 h` to go. What do you do?',
              options: [
                'Wait until the case is called, then see her in reception',
                'Pre-clerk her as soon as your consultant can spare you, and tell them about any problems',
                'Send for her now so she is waiting in reception',
                'Ask the surgeon to postpone her to tomorrow',
              ],
              answer: 1,
              explain:
                'Early review gives you time to address aspiration risk, a missing pregnancy test or abnormal results. Waiting till reception delays OT. Sending now keeps her waiting. Only leave OT with your consultant’s agreement.',
            },
            {
              q: 'The patient you’re pre-clerking for a below-knee amputation has a K of `6.4 mmol/L`. What do you do?',
              options: [
                'Leave it for the anaesthetist to review on the day',
                'Give insulin and dextrose yourself on the ward',
                'Tell your consultant and the OTC now',
                'Cancel the case',
              ],
              answer: 2,
              explain:
                'Hyperkalaemia risks arrhythmias and suxamethonium raises K further. Alert the primary team too. You’ll usually repeat K to exclude haemolysis and get an ECG. Treat ECG changes immediately ([hyperkalaemia card](#/crisis/hyperkalaemia)). Your consultant and the surgeons decide treatment and timing. Never cancel on your own.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            {
              text: 'On call',
              href: '#/learn/emergencies/on-call',
            },
            {
              text: 'The sick patient',
              href: '#/learn/patients/sick-patient',
            },
            {
              text: 'The anaesthetic machine and its check',
              href: '#/learn/setup/machine',
            },
            {
              text: 'Fasting',
              href: '#/learn/preop/fasting',
            },
            {
              text: 'RSI',
              href: '#/learn/induction/rsi',
            },
            {
              text: 'Which tests and which results matter',
              href: '#/learn/preop/investigations-asa',
            },
          ],
        },
      ],
    },
    {
      id: 'on-call',
      title: 'On call',
      level: 'core',
      summary:
        'Pre-clerk the e-board cases, see blue letters and hand over to the morning team.',
      blocks: [
        {
          t: 'key',
          items: [
            '**Report to the on-call specialist** and check what you need to do. Call for help however late it is.',
            'Pre-clerk all remaining cases on the e-board before handover. Inform the specialist promptly of any problems.',
            '**Hand over to the incoming EOT team** before you leave in the morning.',
          ],
        },
        {
          t: 'p',
          text: 'In your first month, do supervised tag calls only. Familiarise yourself with after-hours work and equipment locations. Pass the [Baby MO test](../../babymo/) before starting calls.',
        },
        {
          t: 'table',
          head: ['When', 'Action'],
          rows: [
            ['Before taking over', 'Check which patients still need review.'],
            [
              '5 pm on weekdays or 8.30 am on weekends',
              'Go through the e-board, ongoing OT cases and priorities with the specialist.',
            ],
            [
              '5.30 pm',
              'The PACU MO hands over the remaining patients. If you take over, you’re responsible until discharge.',
            ],
            [
              'Evening and night',
              'Assist the specialist in EOT, pre-clerk cases as soon as they appear on the e-board and see the referrals assigned to you.',
            ],
            ['8.30 am the next morning', 'Hand over each case to the incoming team.'],
          ],
        },
        {
          t: 'callout',
          kind: 'stop',
          title: 'Call the specialist at any hour',
          items: [
            'Call **before sending for a patient** and before starting any anaesthetic or procedure.',
            'Call **immediately** for any sick or deteriorating EOT or PACU patient or unresolved PACU problem.',
            'Call if the patient **may need HD or ICU**, or if you’re unsure what to do.',
          ],
        },
        {
          t: 'script',
          title: 'Calling the specialist at night',
          lines: [
            '“Hi, it’s the on-call MO. We have an urgent laparotomy for bowel obstruction.”',
            '“She’s vomiting despite the NGT. HR is `110 beats/min`, BP `100/60 mmHg` and K `3.0 mmol/L`. Her creatinine is raised and the group and screen is valid.”',
            '“I’m concerned she’s hypovolaemic and will need RSI. The surgeons would like to start at `2 am`.”',
            '“Can you come in now? What should I do first?”',
          ],
        },
        {
          t: 'h',
          text: 'Clinical cover',
        },
        {
          t: 'list',
          items: [
            '**On 1–9 duty**, ask the OTC at 1 pm which OTs need relief and which blue letters you need to see.',
            '**From 4 pm on 1–9 duty**, liaise with the on-call specialist when taking over patients in PACU or EOT. Cover until 9 pm unless relieved earlier.',
            '**On Sunday half call (10 am–7 pm)**, tell the specialist how many of Monday’s inpatients need premeds. See the patients and help with EOT and OT relief.',
            '**As the Sunday half-call MO**, follow up concerns from the elective MOs and update Monday’s consultants.',
          ],
        },
        {
          t: 'h',
          text: 'Answering a blue letter',
        },
        {
          t: 'p',
          text: 'A blue letter is an inpatient referral for anaesthetic advice, e.g. a pre-op assessment or pain review.',
        },
        {
          t: 'steps',
          items: [
            'Confirm who referred the patient, the patient’s particulars and the reason for referral.',
            'Review the notes, results and drug chart, then take a focused history and examine the patient.',
            'Discuss any advice that will change management with the OTC or on-call specialist first.',
            'Document your findings, discussion with your senior and plan in Epic.',
            'Update the referring team and hand over anything outstanding.',
          ],
        },
        {
          t: 'h',
          text: 'The morning handover',
        },
        {
          t: 'list',
          items: [
            '**Identify the patient** and give the ward, operation and urgency.',
            '**Confirm pre-clerking**, consent and fasting status. Go through the results and availability of blood products.',
            'Record the concerns raised and the specialist’s decisions. Include pending results, decisions and HD or ICU bed requests.',
          ],
        },
        {
          t: 'callout',
          kind: 'tip',
          title: 'Fatigue slows responses',
          text: 'Eat, drink and take turns with your fellow MO for short breaks. Tell the specialist if you’re too tired to work safely. After a night on call, nap before driving or take a taxi.',
        },
        {
          t: 'quiz',
          id: 'emergencies-oncall-q',
          items: [
            {
              q: 'There are 2 patients left in PACU at 5.30 pm. Who takes over?',
              options: [
                'Leave both patients to the PACU nurses',
                'The on-call team member who receives the handover, until both patients leave',
                'The primary anaesthetists, who must come back',
                'The surgeons',
              ],
              answer: 1,
              explain:
                'At 5.30 pm the PACU MO hands over to the on-call team. If you take over, look after these patients until they leave PACU, including their discharge.',
            },
            {
              q: 'At `1 am` a patient you pre-clerked becomes more breathless on the ward. You’re unsure how significant this is. What next?',
              options: [
                'Mention it at the morning handover',
                'Call the specialist now and say what you found',
                'Ask the ward to repeat the observations in `4 h`',
                'Change the plan to a spinal anaesthetic',
              ],
              answer: 1,
              explain:
                'Report deterioration immediately at any hour. Explain your findings and concerns so the specialist can decide. Don’t wait or change the plan yourself.',
            },
          ],
        },
        {
          t: 'links',
          items: [
            {
              text: 'The emergency list',
              href: '#/learn/emergencies/eot',
            },
            {
              text: 'What each duty involves',
              href: '#/learn/start/duties',
            },
            {
              text: 'How to call for help and speak up',
              href: '#/learn/start/calling-for-help',
            },
            {
              text: 'Your job in PACU',
              href: '#/learn/pacu/pacu-job',
            },
            {
              text: 'Looking after yourself',
              href: '#/learn/start/good-practice',
            },
          ],
        },
      ],
    },
  ],
};
