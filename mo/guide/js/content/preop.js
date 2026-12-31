export default {
  "id": "preop",
  "title": "Pre-op assessment",
  "group": "workflow",
  "summary": "Assess your patient, agree on a plan with your consultant and counsel the patient.",
  "topics": [
    {
      "id": "premeds",
      "title": "Premeds and PEC",
      "level": "core",
      "summary": "Assess patients in PEC and present tomorrow’s list.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "See your own premeds after your list. During the list, get consultant permission and return to OT afterwards.",
            "In PEC, assess patients days to weeks before surgery.",
            "Start your update to the consultant with any problems."
          ]
        },
        {
          "t": "h",
          "text": "Before clinic and over the weekend"
        },
        {
          "t": "list",
          "items": [
            "Read the PEC guidelines on Teams before your first clinic. Usually 2 MOs work with 1 consultant. Stay and help if patients are waiting.",
            "On Friday, update Monday’s consultant and flag concerns to the Sunday half-call MO for follow-up."
          ]
        },
        {
          "t": "h",
          "text": "Seeing the patient"
        },
        {
          "t": "steps",
          "items": [
            "Check urgency, order, side and bookings in Epic. Review NEHR, letters, the PEC form, old anaesthetic charts and results.",
            "Introduce yourself and confirm the patient’s identity and operation. Take a [history and assess the airway](#/learn/preop/history-exam). Record BP, pulse, SpO2, weight, height and BMI. Examine the heart, lungs and veins.",
            "Decide on [investigations and ASA status](#/learn/preop/investigations-asa). What needs optimisation?",
            "Document exact [fasting times](#/learn/preop/fasting) and [medication instructions](#/learn/preop/medicines). [Discuss options, risks and analgesia](#/learn/preop/counselling).",
            "Summarise disease control, consultant advice and the agreed plan on the PEC form or Epic note for review on the day."
          ]
        },
        {
          "t": "h",
          "text": "Unsure whether to pass the patient?"
        },
        {
          "t": "list",
          "items": [
            "Discuss this before the patient leaves. Phone the PEC consultant if absent. Early discussion may prevent delays."
          ]
        },
        {
          "t": "p",
          "text": "Only the consultant decides. Never refer, postpone or cancel independently or tell the patient the operation is off."
        },
        {
          "t": "details",
          "title": "What may need optimisation?",
          "blocks": [
            {
              "t": "p",
              "text": "Review HbA1c for DM control and use [STOP-BANG](#/tools/stopbang) to assess OSA risk."
            },
            {
              "t": "table",
              "head": [
                "Finding",
                "Why it matters"
              ],
              "rowHead": true,
              "rows": [
                [
                  "Repeat SBP `≥180 mmHg` or DBP `≥110 mmHg`",
                  "Discuss delaying elective surgery for BP control"
                ],
                [
                  "Type 2 DM outside NTFGH PEC criteria: HbA1c `9%` or more, random glucose `15 mmol/L` or more, or fasting glucose `10 mmol/L` or more",
                  "Infection, poor wound healing and unstable glucose"
                ],
                [
                  "Anaemia",
                  "Investigate the cause. Preoperative iron may avert transfusion in major surgery."
                ],
                [
                  "New or worsening chest pain, recent AMI, decompensated CHF, a new murmur or a fast or irregular pulse",
                  "Your consultant may request cardiology review or echo before surgery"
                ],
                [
                  "Recent URTI, chest infection or exacerbation of asthma or COPD",
                  "Airway hyperreactivity often warrants deferring elective surgery for several weeks"
                ],
                [
                  "High STOP-BANG score (likely OSA)",
                  "Your consultant may arrange sleep studies, CPAP or a monitored bed"
                ]
              ]
            },
            {
              "t": "script",
              "title": "Presenting to the PEC consultant",
              "lines": [
                "Could I discuss a patient I’m unsure about?",
                "She’s `72` with hypertension and type 2 DM, for elective total knee replacement in `4 weeks`.",
                "Her BP after rest is `186/104 mmHg` and HbA1c is `9.4%`. Knee pain limits her to one flight of stairs. Her airway looks straightforward.",
                "Would you pass her for surgery? What would you suggest?"
              ]
            }
          ]
        },
        {
          "t": "table",
          "head": [
            "What to arrange",
            "Examples"
          ],
          "rowHead": true,
          "rows": [
            [
              "Drugs",
              "Propofol and remifentanil TIVA, vasopressor infusion, insulin regimen, alternative antibiotic for drug allergy"
            ],
            [
              "Equipment",
              "Video laryngoscope, arterial line, ultrasound, block trolley, fluid warmer, TCI pumps, BIS or SedLine"
            ],
            [
              "Blood",
              "Group and screen or GXM for major surgery"
            ],
            [
              "Postoperative care",
              "HD or ICU booking, patient’s own CPAP machine for OSA"
            ]
          ]
        },
        {
          "t": "check",
          "id": "preop-premeds-check",
          "title": "Before you call your consultant",
          "items": [
            "Number and order of cases, procedures, sides and surgeons",
            "ASA status and rationale",
            "Morning medications, including anticoagulants, antiplatelets and DM drugs",
            "Allergies and reactions",
            "Previous anaesthetic problems",
            "Airway findings",
            "Important results and outstanding investigations",
            "Fasting instructions and times",
            "Drugs, equipment, blood and beds needed",
            "Problems to discuss"
          ]
        },
        {
          "t": "script",
          "title": "Updating your consultant",
          "lines": [
            "Hi, I’m your MO for tomorrow’s list. Is this a good time?",
            "We have 4 general surgery cases. One concern first. Our third patient took apixaban this morning.",
            "First is a man aged `68` for bowel resection, ASA `3` for poorly controlled DM. He’s Mallampati III with full neck movement. K is `4.1 mmol/L`. We’ve booked an HD bed. Anything else to arrange?"
          ]
        },
        {
          "t": "tool",
          "id": "premed"
        },
        {
          "t": "scenario",
          "id": "premed-flags"
        },
        {
          "t": "quiz",
          "id": "preop-pec-q",
          "items": [
            {
              "q": "In PEC, a patient for elective hip replacement has a BP of `188/112 mmHg` twice after rest. What do you do?",
              "options": [
                "Pass her and write the BP in the notes",
                "Tell her the operation is off and refer her to the polyclinic",
                "Discuss with the PEC consultant before she leaves clinic",
                "Start amlodipine and pass her"
              ],
              "answer": 2,
              "explain": "SBP `≥180 mmHg` or DBP `≥110 mmHg` may warrant deferring elective surgery. Discuss this before she leaves so the consultant can decide on delay and referral today."
            },
            {
              "q": "You’re unsure whether to pass a patient and the PEC consultant is out of clinic. What do you do?",
              "options": [
                "Pass the patient assuming the anaesthetist on the day will decide",
                "Phone the consultant",
                "Ask the patient to come back another day",
                "Decide yourself using the guidelines"
              ],
              "answer": 1,
              "explain": "Call your consultant. Passing a doubtful case risks cancellation on the day of surgery."
            }
          ]
        }
      ]
    },
    {
      "id": "history-exam",
      "title": "History, examination and airway assessment",
      "level": "core",
      "summary": "Identify comorbidities and airway findings that affect anaesthesia or rescue plans.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "For each condition, ask about severity, control, treatment, investigations and follow-up.",
            "Climbing `2` flights without stopping suggests at least `4 METs`. Ask what limits effort.",
            "Assess airway findings together. No single test reliably predicts difficulty. Inform your consultant of abnormal findings and anticipated difficulty the day before surgery."
          ]
        },
        {
          "t": "h",
          "text": "Tell your consultant today"
        },
        {
          "t": "list",
          "items": [
            "AMI within `6 months`, unstable angina or chest pain at rest",
            "Severe AS or MS, or a new murmur with symptoms",
            "Decompensated CHF with orthopnoea, leg oedema or crepitations",
            "Family history suggestive of MH"
          ]
        },
        {
          "t": "script",
          "title": "Taking the history",
          "lines": [
            "Can you climb `2` flights without stopping? If you stop, is it because of breathlessness, chest pain or your legs?",
            "Any chest pain or breathlessness walking? Can you sleep flat or do you need extra pillows?",
            "Any previous anaesthetic problems such as awareness, severe PONV or difficult intubation?",
            "Has a relative had a high fever or needed prolonged ventilation after a short operation?"
          ]
        },
        {
          "t": "h",
          "text": "Assessing effort tolerance"
        },
        {
          "t": "list",
          "items": [
            "A history of climbing stairs may mask poor effort tolerance. Use the Duke Activity Status Index (DASI) if unsure.",
            "**Knee pain on stairs?** Effort tolerance remains unclear. Ask about brisk walking, carrying shopping bags and housework."
          ]
        },
        {
          "t": "h",
          "text": "History and examination by system"
        },
        {
          "t": "list",
          "items": [
            "Check the pulse and look for murmurs and congestion. Ask about hypertension, IHD, arrhythmias, valve disease, CHF, stents, antiplatelets and anticoagulants. Review the latest scan, device type, indication and last check. Flag poor effort tolerance or overdue checks.",
            "Listen for wheeze and crepitations. Ask about smoking, OSA, inhalers and admissions. Flag recent URTI, asthma or COPD exacerbations, previous intubation for asthma, home O2, untreated OSA or right heart strain.",
            "Ask about alcohol, cirrhosis, reflux, vomiting and early satiety. Assess [aspiration risk](#/learn/preop/fasting).",
            "Check creatinine, CrCl, K and last dialysis. Avoid BP cuffs and IV lines on the fistula arm.",
            "Ask about DM type, control, hypoglycaemia and complications. Review thyroid symptoms, TFTs and steroid use.",
            "For CVA, epilepsy or Parkinson’s disease, document deficits, medications and adherence. Flag recent CVA, neuromuscular disease or dysphagia.",
            "Check for possible pregnancy, fasting status, [medications](#/learn/preop/medicines), [allergic reactions and family history](#/learn/patients/allergy-history)."
          ]
        },
        {
          "t": "h",
          "text": "Airway examination"
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Check for cervical spine injury first",
          "items": [
            "If you suspect a cervical spine injury, do not move the neck."
          ]
        },
        {
          "t": "steps",
          "items": [
            {
              "title": "Face and neck.",
              "text": "Look for trauma, deformity, a beard, micrognathia, macroglossia, obesity, swelling, scars and radiotherapy changes."
            },
            {
              "title": "Nose.",
              "text": "Septal deviation or polyps may hinder nasal airway or ETT insertion."
            },
            {
              "title": "Mouth opening.",
              "text": "Measure the maximal inter-incisor distance."
            },
            {
              "title": "Dentition.",
              "text": "Note poor dentition, loose teeth, crowns, bridges, removable dentures and prominent upper incisors."
            },
            {
              "title": "Mallampati.",
              "text": "Sit the patient upright with the head neutral. Ask them to open wide and protrude the tongue fully without saying “ah”. Assess at eye level."
            },
            "In rheumatoid arthritis, Down syndrome or neck disease, allow only comfortable movement. Ask about arm pain, numbness or tingling.",
            {
              "title": "Thyromental distance.",
              "text": "If safe, extend the neck and measure from the mentum to the thyroid notch."
            },
            {
              "title": "Neck movement.",
              "text": "If safe, ask the patient to look at the ceiling, then the chest. Assess atlanto-occipital extension. Record and report arm pain, numbness or tingling."
            },
            {
              "title": "Ability to lie flat.",
              "text": "Check whether breathlessness, back pain or spinal stiffness limits supine positioning."
            }
          ]
        },
        {
          "t": "figure",
          "id": "airway-tests",
          "caption": "Assessing thyromental distance, mouth opening and neck extension."
        },
        {
          "t": "table",
          "head": [
            "Test",
            "Normal",
            "Suggests difficulty"
          ],
          "rowHead": true,
          "caption": "Airway tests",
          "rows": [
            [
              "Mallampati",
              "Class I–II",
              "Class III–IV"
            ],
            [
              "Mouth opening",
              "`≥3 cm` (`2` fingerbreadths)",
              "`<3 cm`"
            ],
            [
              "Thyromental distance",
              "`≥6 cm` (`3` fingerbreadths)",
              "`<6 cm`"
            ],
            [
              "Neck extension",
              "`≥35°`",
              "`<35°` or arm symptoms on movement"
            ]
          ]
        },
        {
          "t": "figure",
          "id": "mallampati",
          "caption": "Mallampati I–IV. Estimates tongue size relative to oral space: less room makes it harder to displace the tongue on direct laryngoscopy. Do not let the patient say “ah” (lifting the soft palate falsely lowers the class), and never rely on Mallampati alone."
        },
        {
          "t": "p",
          "text": "Review previous charts and airway alert letters. Known or anticipated difficulty may require video laryngoscopy, a flexible scope, awake intubation or extra help."
        },
        {
          "t": "details",
          "title": "Assessing rescue options (beyond the handbook)",
          "blocks": [
            {
              "t": "p",
              "text": "Plan for mask ventilation, SGA and front of neck access alongside intubation."
            },
            {
              "t": "table",
              "head": [
                "Potential difficulty",
                "Look for"
              ],
              "rowHead": true,
              "rows": [
                [
                  "Mask ventilation",
                  "Beard, obesity, edentulism, age `>55`, snoring or OSA, Mallampati III–IV, poor jaw protrusion, neck radiotherapy"
                ],
                [
                  "SGA",
                  "Limited mouth opening, upper airway obstruction or distortion, poor lung compliance or a stiff neck"
                ],
                [
                  "Front of neck access",
                  "Previous neck surgery, haematoma, obesity, radiotherapy, tumour"
                ]
              ]
            }
          ]
        },
        {
          "t": "quiz",
          "id": "preop-exam-q",
          "items": [
            {
              "q": "How do you assess the Mallampati class?",
              "options": [
                "Patient lying flat, saying 'ah'",
                "Patient sitting, head neutral, mouth wide open, tongue fully out, no 'ah'",
                "Patient sitting with the neck fully extended and the tongue in",
                "During laryngoscopy, after induction"
              ],
              "answer": 1,
              "explain": "Saying “ah” elevates the soft palate and falsely improves the view. The Cormack and Lehane grade in old charts describes the laryngoscopic view."
            },
            {
              "q": "A cervical collar is in place for suspected neck injury. Assess extension?",
              "options": [
                "Yes, gently",
                "No"
              ],
              "answer": 1,
              "explain": "Keep the neck still and inform your consultant."
            }
          ]
        }
      ]
    },
    {
      "id": "medicines",
      "title": "Preoperative medications",
      "level": "core",
      "summary": "Confirm last doses, morning instructions and restart plans.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Continue most regular medications with a sip of water on the morning of surgery.",
            "Agree on the DM plan before fasting.",
            "Your consultant and the surgeon decide when to stop and restart antiplatelets and anticoagulants."
          ]
        },
        {
          "t": "h",
          "text": "Morning doses"
        },
        {
          "t": "table",
          "head": [
            "Medication",
            "Usual plan"
          ],
          "rowHead": true,
          "caption": "Medications to continue",
          "rows": [
            [
              "Inhalers",
              "Continue all inhalers and bring them to OT"
            ],
            [
              "Antiepileptics",
              "Give all doses on time"
            ],
            [
              "Parkinson’s medications",
              "Continue on time and bring Madopar to OT"
            ],
            [
              "Thyroid medications",
              "Continue"
            ],
            [
              "PPIs and H2 antagonists",
              "Continue to reduce gastric acidity"
            ],
            [
              "Liver medications",
              "Continue"
            ],
            [
              "Beta blockers",
              "Give the morning dose. Abrupt withdrawal risks tachycardia and ischaemia."
            ],
            [
              "Statins",
              "Continue"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Follow the PEC guidelines for hypertension and DM."
        },
        {
          "t": "list",
          "items": [
            "Continue **calcium channel blockers** such as amlodipine with the medications above.",
            "For **hypertension**, we often withhold ACE inhibitors (lisinopril) and ARBs (losartan) as they worsen post-induction hypotension.",
            "For **heart failure with reduced EF**, we often continue them. Follow the PEC or consultant’s plan.",
            "Serve **thiazides** at `0600h` on the day of surgery unless the patient is hypotensive (PEC hypertension guideline). We often withhold other **diuretics** to avoid dehydration and hypokalaemia."
          ]
        },
        {
          "t": "h",
          "text": "Antiplatelets and anticoagulants"
        },
        {
          "t": "p",
          "text": "Balance bleeding against thrombosis. Record the drug, dose, indication, last dose time and who advised stopping."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Coronary stents",
          "text": "Inform your consultant even if there is a written stop order. Early interruption risks stent thrombosis and AMI. Recent stents require agreement from the surgeon and cardiologist."
        },
        {
          "t": "table",
          "head": [
            "Drug",
            "If withholding before surgery"
          ],
          "rowHead": true,
          "caption": "For general surgery only. Confirm each interval with your consultant.",
          "rows": [
            [
              "Aspirin",
              "Usually continue for stents, IHD or previous CVA. If withholding at the surgeon’s request, allow `5–7 days`."
            ],
            [
              "Clopidogrel",
              "`7–10 days`"
            ],
            [
              "Prasugrel",
              "Handbook `7–10 days` (current practice `7 days`)"
            ],
            [
              "Ticlopidine",
              "`10–14 days` (rarely used)"
            ],
            [
              "Ticagrelor",
              "`3–5 days` (often `5 days`), as agreed with surgery and cardiology"
            ],
            [
              "Dabigatran",
              "Handbook `5 days`. Bleeding risk protocols use `1–2 days` for CrCl `≥50 mL/min`, otherwise `2–4 days`."
            ],
            [
              "Rivaroxaban, apixaban",
              "Handbook `2 days`. Allow `1 day` for low to moderate bleeding risk, `2 days` for high risk."
            ],
            [
              "Edoxaban",
              "`1–2 days` depending on bleeding risk (`2–3 days` with renal impairment)"
            ],
            [
              "LMWH, therapeutic dose",
              "`24 h`"
            ],
            [
              "LMWH, prophylactic dose",
              "`12 h`"
            ],
            [
              "Warfarin",
              "Usually `5 days`. Check INR on the day of surgery. Surgical and medical teams decide on heparin bridging for mechanical valves or very high thrombotic risk. Bridging isn’t routine for AF."
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**DOACs** (rivaroxaban, apixaban, edoxaban and especially dabigatran) need longer intervals with renal impairment or high bleeding risk.",
            "**Normal PT or APTT does not exclude residual DOAC activity.**",
            "For **spinals, epidurals, deep blocks or catheter removal**, follow [separate intervals](../../spinal/#tq-anticoag), often longer. Warfarin requires normal INR."
          ]
        },
        {
          "t": "h",
          "text": "DM and weight loss medications"
        },
        {
          "t": "list",
          "items": [
            "Ask about **SGLT2 inhibitors** by name even without DM. Indications include heart failure and renal disease.",
            "**NTFGH, minor day surgery** (eating straight away): stop the SGLT2 inhibitor on the day of surgery and check the blood glucose.",
            "**NTFGH, moderate or major surgery:** stop dapagliflozin, empagliflozin or canagliflozin at least `48 h` before the day of surgery (`3` doses omitted, counting that day). Stop ertugliflozin at least `3 days` before.",
            "Avoid dexamethasone around surgery and ask for an early slot on the list.",
            "**Taken too recently?** Alert your consultant. Euglycaemic ketoacidosis can occur with near-normal glucose. If unwell or fasted, check blood ketones and a blood gas.",
            "**Restart SGLT2 inhibitors** only once stable, eating and drinking normally with normal blood ketones. Confirm with your consultant.",
            "**Check the plan for oral agents and insulin on the day with the consultant or PEC.** That plan controls. The next two points follow the NTFGH DM guideline.",
            "**Oral agents:** omit all of them on the day of surgery, including metformin and DPP-4 inhibitors (e.g. sitagliptin). SGLT2 inhibitors often stop earlier, as above. Sulphonylureas (e.g. gliclazide) cause hypoglycaemia while fasting.",
            "**Insulin on the morning of surgery:** give half the usual morning dose of long-acting, intermediate-acting or premixed insulin. Omit short-acting insulin. Evening long-acting or intermediate-acting doses usually need no change. Confirm the regimen and monitor glucose.",
            "**Never omit basal insulin in type 1 DM.**"
          ]
        },
        {
          "t": "list",
          "items": [
            "Ask about GLP-1 agonists (semaglutide, liraglutide, dulaglutide) and dual agonists such as tirzepatide. Include oral and weekly preparations for weight loss.",
            "Record dose, last dose time, recent increases, nausea and fullness. Flag [delayed gastric emptying](#/learn/preop/fasting).",
            "**NTFGH, with DM:** omit short-acting agents (liraglutide, lixisenatide) on the day of surgery and long-acting ones (semaglutide, dulaglutide, tirzepatide) `1 week` before.",
            "**NTFGH, weight loss without DM:** omit short-acting agents `2 days` before and long-acting ones `3 weeks` before.",
            "**Not withheld long enough?** With severe gut symptoms, consider delaying elective surgery after discussion with the surgeon and patient. Without them, discuss full-stomach precautions or gastric ultrasound."
          ]
        },
        {
          "t": "h",
          "text": "Steroids"
        },
        {
          "t": "list",
          "items": [
            "**Surgical stress may exceed cortisol reserves** in primary adrenal insufficiency or after prolonged steroid use (e.g. prednisolone `≥5 mg/day` for over `4 weeks`).",
            "Continue the usual morning dose. For moderate or major surgery your consultant may add IV [hydrocortisone](#/drugs/hydrocortisone) `100 mg` at induction. The follow-on dose is `200 mg` IV over `24 h` or `50 mg` IV every `6 h`. Continue until the patient is eating and back on oral steroids."
          ]
        },
        {
          "t": "h",
          "text": "Traditional medications and supplements"
        },
        {
          "t": "list",
          "items": [
            "**Ask by name** about TCM, herbs and supplements. Patients may overlook them.",
            "To reduce **bleeding risk**, we usually stop ginkgo, garlic, ginseng, dong quai and vitamin E about `2 weeks` beforehand.",
            "**Standard fish oil** carries a much lower risk. Check the surgeon’s preference."
          ]
        },
        {
          "t": "script",
          "title": "Giving the patient instructions",
          "lines": [
            "Take your amlodipine at `6 am` tomorrow with a sip of water. Use your inhaler and bring it to OT.",
            "Omit gliclazide and losartan tomorrow morning. I’ll write this down for you."
          ]
        },
        {
          "t": "quiz",
          "id": "preop-medicines-q",
          "items": [
            {
              "id": "sglt2-major",
              "q": "Your patient took empagliflozin today before major surgery tomorrow. Glucose is normal. What now?",
              "options": [
                "Proceed without review",
                "Alert your consultant"
              ],
              "answer": 1,
              "explain": "Major surgery needs `3` doses omitted, counting the day of surgery. Normal glucose does not exclude euglycaemic ketoacidosis."
            },
            {
              "q": "Who reviews written instructions to stop ticagrelor after recent coronary stenting?",
              "options": [
                "Your consultant, the surgeon and cardiology",
                "No review needed"
              ],
              "answer": 0,
              "explain": "Stopping ticagrelor early risks stent thrombosis."
            }
          ]
        }
      ]
    },
    {
      "id": "fasting",
      "title": "Fasting and aspiration risk",
      "level": "core",
      "summary": "Calculate fasting times from induction and recognise a possible full stomach.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Give exact fasting times for solids, milk and clear fluids.",
            "Encourage clear fluids up to the cut-off to reduce thirst, hypoglycaemia and hypotension.",
            "Ask what the patient last ate and drank, and when."
          ]
        },
        {
          "t": "table",
          "head": [
            "Oral intake",
            "Minimum fast before anaesthesia"
          ],
          "rowHead": true,
          "caption": "Elective fasting at NTFGH",
          "rows": [
            [
              "Full fatty meal, including heavy or fried food",
              "`8 h`"
            ],
            [
              "Light meal (adults: up to 2 slices of bread or 4 biscuits, with tea or coffee without milk)",
              "`6 h`"
            ],
            [
              "Infant formula or non-human milk (including milk in tea)",
              "`6 h`"
            ],
            [
              "Breast milk",
              "`4 h`"
            ],
            [
              "Clear fluids: water, non-pulp fruit juice, black tea or coffee",
              "`2 h`"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Patients may take [agreed morning medications](#/learn/preop/medicines) with a sip of water even within `2 h`."
        },
        {
          "t": "list",
          "items": [
            "Remove **chewing gum** before OT and inform your consultant. Delay is usually unnecessary.",
            "Count swallowed **sweets or chocolate** as food."
          ]
        },
        {
          "t": "script",
          "title": "First case at `8.30 am`",
          "lines": [
            "Finish light food, milk and sweets by `2.30 am`. Finish heavy meals earlier.",
            "You may drink water, clear apple juice or black tea or coffee without milk until `6.30 am`, then nothing.",
            "Take your tablets with a sip of water at `6 am`, except for those we discussed."
          ]
        },
        {
          "t": "p",
          "text": "**If the list changes.** Fasting from midnight can mean `15 h` without water. Update the ward so later patients can drink when permitted."
        },
        {
          "t": "h",
          "text": "Why give carbohydrate drinks?"
        },
        {
          "t": "p",
          "text": "In **ERAS** protocols, clear carbohydrate drinks reduce hunger, thirst and the stress response. The NTFGH fasting list doesn’t mention them, so check with your consultant first. Usually avoid carbohydrate drinks in DM."
        },
        {
          "t": "h",
          "text": "A full stomach despite fasting"
        },
        {
          "t": "p",
          "text": "Inform your consultant if the patient has not met fasting requirements. Also report significant reflux, an acute abdomen (including appendicitis), bowel obstruction or gastric outlet obstruction. Lower oesophageal sphincter tone falls from mid-pregnancy."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Delayed gastric emptying",
          "items": [
            "Trauma, poorly controlled DM, opioids and severe pain may delay gastric emptying.",
            "Patients on GLP-1 or dual agonists may retain gastric contents despite fasting, absent symptoms or withholding a dose."
          ]
        },
        {
          "t": "p",
          "text": "Discuss gastric ultrasound, RA or [RSI](#/learn/induction/rsi). Obesity adds risk but alone does not mandate RSI."
        },
        {
          "t": "p",
          "text": "**Unmet fasting requirements.** Tell your consultant before sending for the patient. Elective cases may move later or be postponed. Emergencies that cannot wait usually proceed with RSI."
        },
        {
          "t": "scenario",
          "id": "rsi-appendix"
        },
        {
          "t": "quiz",
          "id": "preop-fasting-q",
          "items": [
            {
              "q": "An elective patient is first on the list at `8.30 am`. He ate a slice of toast at `4 am` and drank water at `6 am`. What do you do?",
              "options": [
                "Proceed because water was over `2 h` ago",
                "Alert your consultant before transfer. He’s fasted `4½ h` for solids and needs `6 h`.",
                "Give metoclopramide and go ahead",
                "Cancel the case and tell the ward"
              ],
              "answer": 1,
              "explain": "Toast requires `6 h`, leaving a `1½ h` shortfall. Water is fine. Your consultant may move him down the list. Medication cannot make a full stomach safe for elective surgery. Never cancel independently."
            },
            {
              "q": "Who may still have a full stomach after fasting for `6 h`?",
              "options": [
                "A man with appendicitis who has been vomiting",
                "A woman on weekly semaglutide injections",
                "A fit woman for a knee arthroscopy who had black coffee `3 h` ago",
                "A man with poorly controlled DM",
                "A man with a hip fracture who required morphine"
              ],
              "answer": [
                0,
                1,
                3,
                4
              ],
              "explain": "Acute abdomen, GLP-1 agonists, poorly controlled DM, trauma and opioids may delay gastric emptying. Tell your consultant, who may choose RSI. Black coffee is clear and `3 h` exceeds `2 h`."
            },
            {
              "q": "A healthy adult without aspiration risk is confirmed for a `2 pm` elective list. At `10 am` you find he’s been NBM since midnight. What should you do?",
              "options": [
                "Assume fasting from midnight is safest",
                "Tell the ward he can have clear fluids until `12 noon`",
                "Let him have a light breakfast now",
                "Ask the ward to start IV fluids"
              ],
              "answer": 1,
              "explain": "Clear fluids until `2 h` before anaesthesia reduce thirst, post-induction hypotension and hypoglycaemia. Breakfast leaves only `4 h`. Confirm timing with your consultant if the order may change."
            }
          ]
        }
      ]
    },
    {
      "id": "investigations-asa",
      "title": "Investigations and ASA status",
      "level": "core",
      "summary": "Choose relevant investigations, act on abnormal results and justify the ASA grade.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Order a test only if the result could change management. Healthy patients for minor surgery usually need none.",
            "Tell your consultant about abnormal results yourself, including any new ECG changes.",
            "Base ASA status on the patient’s health, independently of airway difficulty or the extent of surgery."
          ]
        },
        {
          "t": "p",
          "text": "**Call your consultant immediately** for K `≥6.0 mmol/L` or any hyperkalaemia with ECG changes."
        },
        {
          "t": "p",
          "text": "Ensure dialysis is done the day before elective surgery. Check post-dialysis K on the morning of surgery."
        },
        {
          "t": "crisis",
          "id": "hyperkalaemia"
        },
        {
          "t": "table",
          "head": [
            "Test",
            "Usual indications"
          ],
          "rowHead": true,
          "caption": "Common pre-op tests",
          "rows": [
            [
              "FBC",
              "Anticipated major blood loss, symptoms of anaemia, renal or liver disease, bleeding history or advanced age"
            ],
            [
              "Renal panel",
              "Renal disease, DM, CHF, major surgery or drugs affecting K or renal function (diuretics, ACE inhibitors, ARBs)"
            ],
            [
              "ECG",
              "Cardiac disease or symptoms, DM, renal disease or multiple risk factors. Often indicated in older patients having more than minor surgery."
            ],
            [
              "CXR",
              "New chest findings or a change in respiratory status only"
            ],
            [
              "Coagulation screen",
              "PT, INR and APTT for warfarin use, liver disease, bleeding history or uncertain coagulation status before a spinal or epidural"
            ],
            [
              "Group and screen",
              "Possible transfusion"
            ],
            [
              "HbA1c",
              "All patients with DM, within `3 months`"
            ],
            [
              "Urine pregnancy test",
              "Offer with consent to women of childbearing potential if pregnancy is possible and the result would change management"
            ],
            [
              "Echo",
              "Ask your consultant about echo for a new murmur, unexplained dyspnoea, suspected CHF or valve disease without recent imaging"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "If the patient is **stable**, results within `3 months` are usually acceptable.",
            "**Repeat relevant tests** for intercurrent illness, changes in disease status, recent dialysis or bleeding, or changes to drugs affecting K or renal function.",
            "A **group and screen** expires within days and sooner after recent pregnancy or transfusion. Check validity on the day of surgery."
          ]
        },
        {
          "t": "table",
          "head": [
            "Findings to discuss with your consultant",
            "Why it matters"
          ],
          "rowHead": true,
          "caption": "Abnormal results",
          "rows": [
            [
              "K `>5.5 mmol/L` or `<3.0 mmol/L`",
              "Both predispose to arrhythmias. Suxamethonium raises K."
            ],
            [
              "Na `<130 mmol/L`",
              "Investigate the cause given the risk of confusion and seizures"
            ],
            [
              "Hb `<10 g/dL` or falling",
              "Investigate the cause. The patient has less reserve for blood loss."
            ],
            [
              "Platelets `<100 × 10⁹/L`",
              "Bleeding risk may preclude a spinal or epidural"
            ],
            [
              "INR `>1.5`",
              "Bleeding risk usually precludes a spinal or epidural. Your consultant decides."
            ],
            [
              "New rise in creatinine or renal impairment",
              "Review drug doses and fluids. Avoid NSAIDs."
            ],
            [
              "New ECG changes including ischaemia, new or fast AF or heart block",
              "Your consultant may request cardiology review before surgery"
            ]
          ]
        },
        {
          "t": "h",
          "text": "ASA physical status"
        },
        {
          "t": "p",
          "text": "Explain why you assigned the grade. Add E if delaying surgery increases the threat to life or a body part."
        },
        {
          "t": "table",
          "head": [
            "Grade",
            "Description",
            "Examples"
          ],
          "rowHead": true,
          "caption": "ASA physical status grades",
          "rows": [
            [
              "ASA `1`",
              "Healthy",
              "Fit, non-obese non-smoker with good effort tolerance and no underlying disease"
            ],
            [
              "ASA `2`",
              "Mild systemic disease, no functional limitation",
              "Well-controlled hypertension or DM without end-organ damage, current smoking, social alcohol intake, BMI `30` to `<40`, mild lung disease"
            ],
            [
              "ASA `3`",
              "Severe systemic disease, some functional limitation",
              "Poorly controlled disease, COPD, BMI `≥40`, regular dialysis, PPM or ICD, AMI, CVA or TIA over `3 months` ago, coronary stenting over `3 months` ago"
            ],
            [
              "ASA `4`",
              "Severe systemic disease that is a constant threat to life",
              "AMI, CVA or coronary stenting within `3 months`, ongoing myocardial ischaemia, severe valvular disease, severely reduced EF, shock, sepsis, DIC, renal failure without regular dialysis"
            ],
            [
              "ASA `5`",
              "Moribund and not expected to survive without the operation",
              "Ruptured aortic aneurysm, polytrauma, intracranial haemorrhage with mass effect, ischaemic bowel with multiorgan failure"
            ],
            [
              "ASA `6`",
              "Declared brain-dead organ donor",
              "Organ retrieval"
            ]
          ]
        },
        {
          "t": "details",
          "title": "Additional risk scores",
          "blocks": [
            {
              "t": "table",
              "head": [
                "Score",
                "Predicts",
                "Use it for"
              ],
              "rowHead": true,
              "rows": [
                [
                  "[STOP-BANG](#/tools/stopbang)",
                  "OSA",
                  "Snoring, obesity or daytime drowsiness"
                ],
                [
                  "[RCRI](#/tools/rcri)",
                  "AMI, cardiac arrest or death within `30 days`",
                  "Cardiac disease or risk factors before intermediate or major surgery"
                ],
                [
                  "[Apfel](#/tools/apfel)",
                  "PONV",
                  "Assess before every GA and increase prophylaxis as risk factors accumulate"
                ],
                [
                  "Clinical Frailty Scale",
                  "Complications, delirium and prolonged hospital stay",
                  "Age `>65 years`"
                ]
              ]
            },
            {
              "t": "list",
              "items": [
                "The Clinical Frailty Scale goes beyond the handbook. Rate function `2 weeks` before illness from `1` (very fit) to `9` (terminally ill).",
                "A score of **`≥5` indicates frailty**. Alert your consultant to plan care and counsel about complications, delirium and slower recovery."
              ]
            }
          ]
        },
        {
          "t": "tool",
          "id": "stopbang"
        },
        {
          "t": "quiz",
          "id": "preop-grade-q",
          "items": [
            {
              "q": "Your patient’s K after dialysis is `6.4 mmol/L`. What do you do?",
              "options": [
                "Wait until the patient reaches OT",
                "Contact your consultant immediately"
              ],
              "answer": 1,
              "explain": "Severe hyperkalaemia can cause life-threatening arrhythmias."
            },
            {
              "q": "A fit woman aged `25` with uncomplicated appendicitis and normal vital signs needs an emergency appendicectomy. What’s her ASA grade?",
              "options": [
                "ASA `1`",
                "ASA `1E`",
                "ASA `2E`",
                "ASA `3E`"
              ],
              "answer": 1,
              "explain": "She’s healthy (ASA `1`) and needs emergency surgery (E). Appendicitis increases the risk of a full stomach without changing her ASA status."
            }
          ]
        }
      ]
    },
    {
      "id": "counselling",
      "title": "Counselling and consent",
      "level": "core",
      "summary": "Discuss the anaesthetic, material risks and postoperative analgesia with your patient.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Explain the options, benefits and risks relevant to this patient.",
            "Ask what concerns the patient and get them to explain the plan in their own words.",
            "Record preferences without making promises. The patient and primary anaesthetist decide together on the day of surgery."
          ]
        },
        {
          "t": "h",
          "text": "When to involve your consultant"
        },
        {
          "t": "list",
          "items": [
            "If **capacity is in doubt** (e.g. confusion, dementia or learning disability), your consultant directs the consent process.",
            "For a **language barrier**, use a trained interpreter or fluent staff member. Avoid using relatives to discuss risks.",
            "Inform your consultant if the patient **declines blood products**.",
            "Flag severe anxiety or requests for guarantees."
          ]
        },
        {
          "t": "script",
          "title": "Explaining GA to the patient",
          "lines": [
            "Tomorrow we’ll put an IV cannula in your hand and ECG stickers on your chest. We’ll give you oxygen through a mask.",
            "The IV drug will put you to sleep within a minute. An anaesthetist stays with you throughout to keep you asleep and comfortable.",
            "At the end of the operation, we’ll stop the anaesthetic. You’ll be awake in recovery.",
            "You may feel drowsy afterwards. A sore throat or nausea can last a day. We’ll give you medication to prevent nausea and vomiting.",
            "Serious complications such as a severe allergic reaction are rare. We have the equipment and training to treat them.",
            "What questions do you have? Could you tell me in your own words what we’ve planned for tomorrow?"
          ]
        },
        {
          "t": "table",
          "head": [
            "Technique",
            "Risks to explain"
          ],
          "rowHead": true,
          "caption": "Risks to discuss by technique",
          "rows": [
            [
              "GA",
              "Common: sore throat, minor lip or tongue bruising, PONV, giddiness, headache and confusion in older patients. Uncommon: dental injury requiring treatment. Rare: anaphylaxis and awareness. Very rare: AMI, CVA and death."
            ],
            [
              "Spinal or epidural",
              "Bleeding, infection, haematoma, PDPH, nerve injury or paralysis, block failure and possible conversion to GA"
            ],
            [
              "PNB",
              "Bleeding, infection, injury to adjacent structures or nerves, LAST, block failure and possible conversion to GA"
            ]
          ]
        },
        {
          "t": "details",
          "title": "How common are these risks?",
          "blocks": [
            {
              "t": "table",
              "head": [
                "Risk",
                "Approximate frequency"
              ],
              "rowHead": true,
              "caption": "Estimates for healthy adults (beyond the handbook)",
              "rows": [
                [
                  "PONV after GA",
                  "`1 in 3` without prophylaxis, less often with antiemetics"
                ],
                [
                  "Dental injury requiring treatment",
                  "`1 in 4,500`"
                ],
                [
                  "Anaphylaxis",
                  "`1 in 10,000`"
                ],
                [
                  "Awareness under GA",
                  "`1 in 20,000` (higher with muscle relaxants)"
                ],
                [
                  "Anaesthesia-related death",
                  "`1 in 100,000`"
                ],
                [
                  "PDPH after a spinal",
                  "`<1 in 100` with modern fine needles"
                ],
                [
                  "Permanent nerve injury after a spinal or epidural",
                  "`1 in 25,000` to `1 in 50,000`"
                ],
                [
                  "Permanent nerve injury after a PNB",
                  "`1 in 2,000` to `1 in 5,000`"
                ]
              ]
            }
          ]
        },
        {
          "t": "p",
          "text": "To record a preference, you can say: “I’ll document that you’d prefer a spinal. Tomorrow’s anaesthetist will discuss whether it’s suitable for you.”"
        },
        {
          "t": "h",
          "text": "Postoperative analgesia"
        },
        {
          "t": "p",
          "text": "Discuss [analgesia](#/learn/pacu/analgesics) suited to the surgery, including PCA if it fits the plan."
        },
        {
          "t": "list",
          "items": [
            "Options include paracetamol, NSAIDs, tramadol (weak opioid), morphine and oxycodone (strong opioids).",
            "[Explain how to use PCA](#/learn/pacu/pca-opioids) with fentanyl or morphine. Discuss PNBs or spinal analgesia if they suit the surgery."
          ]
        },
        {
          "t": "h",
          "text": "Documenting the discussion"
        },
        {
          "t": "p",
          "text": "Record techniques, specific risks, analgesia, questions answered, preferences and agreement. Include any interpreter or family involvement."
        },
        {
          "t": "h",
          "text": "Example counselling note"
        },
        {
          "t": "list",
          "items": [
            "**GA with SGA, possible ETT.** Discussed sore throat, PONV, drowsiness and dental injury given the upper incisor crown.",
            "Discussed rare risks of anaphylaxis and awareness and very rare risks of AMI, CVA and death.",
            "Analgesia: paracetamol, an NSAID and oxycodone as required. I’ve answered the patient’s questions and the patient agrees."
          ]
        },
        {
          "t": "quiz",
          "id": "preop-consent-q",
          "items": [
            {
              "q": "Your patient requests a spinal. What can you promise?",
              "options": [
                "A spinal",
                "To document the preference and discuss suitability"
              ],
              "answer": 1,
              "explain": "The primary anaesthetist reviews the options with the patient on the day of surgery."
            },
            {
              "q": "Who should press the PCA button?",
              "options": [
                "Only the patient",
                "A relative while the patient is asleep"
              ],
              "answer": 0,
              "explain": "If someone else presses the button, the patient may receive more opioid despite being oversedated."
            }
          ]
        }
      ]
    }
  ]
};
