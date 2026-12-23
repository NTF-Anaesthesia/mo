export default {
  "id": "preop",
  "title": "Pre-op assessment",
  "group": "workflow",
  "summary": "Assess the patient, agree preparation with your consultant and explain the options.",
  "topics": [
    {
      "id": "premeds",
      "title": "Seeing premeds and PEC",
      "level": "core",
      "summary": "Use one assessment for the clinic and tomorrow’s list.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "See your own premeds after your list. During the list, get consultant permission and return afterwards.",
            "In the pre-operative evaluation clinic (PEC), assess days to weeks ahead.",
            "Lead with concerns when briefing the next consultant."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "Clinic and weekend cover",
          "items": [
            "Before your first clinic read departmental guidance on Teams. Usually two medical officers (MOs) work with one consultant. Stay to help if patients are waiting.",
            "On Friday brief Monday’s consultant and flag concerns to Sunday’s half-call MO for follow-up."
          ]
        },
        {
          "t": "h",
          "text": "From referral to plan"
        },
        {
          "t": "steps",
          "items": [
            "Check urgency, order, side and bookings in Epic. Read the national electronic health record, letters, PEC form, old anaesthetic charts and results.",
            "Introduce yourself. Confirm identity and expected operation. Take a [history and examine the airway](#/learn/preop/history-exam). Record blood pressure (BP), pulse, saturation, weight, height and body mass index. Examine heart, lungs and veins.",
            "Choose [tests and physical status grade](#/learn/preop/investigations-asa) using the American anaesthesia society (ASA) scale. Identify what could improve before surgery.",
            "Write exact [fasting times](#/learn/preop/fasting) and [medication instructions](#/learn/preop/medicines). [Explain options, risks and pain relief](#/learn/preop/counselling).",
            "Complete the PEC form or Epic note for rapid review on surgery day. Include disease control, consultant advice and agreed plan."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Flag problems today",
          "items": [
            "Discuss uncertain fitness before the patient leaves. Phone the PEC consultant if absent. Early action can prevent delay."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "text": "Only the consultant decides. Never refer, postpone or cancel independently or tell patients their operation is off."
        },
        {
          "t": "details",
          "title": "Findings to discuss for optimisation",
          "blocks": [
            {
              "t": "p",
              "text": "Use glycated haemoglobin (HbA1c) for diabetes control and [STOP-BANG](#/tools/stopbang) for sleep apnoea risk."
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
                  "Repeat systolic BP `≥180 mmHg` or diastolic `≥110 mmHg`",
                  "Consider delaying elective surgery for control"
                ],
                [
                  "Poor diabetes control (HbA1c above about `8.5%`)",
                  "Infection, poor healing, unstable glucose"
                ],
                [
                  "Anaemia",
                  "Investigate. Preoperative iron may prevent transfusion in major surgery"
                ],
                [
                  "New or worsening chest pain, recent infarction, uncompensated heart failure, new murmur, fast or irregular pulse",
                  "May need cardiology review or an echo first"
                ],
                [
                  "Recent cold, chest infection or flare of asthma or chronic obstructive pulmonary disease (COPD)",
                  "Irritable airway. Often delay elective surgery several weeks"
                ],
                [
                  "High STOP-BANG score (likely sleep apnoea)",
                  "May need sleep studies, continuous positive airway pressure (CPAP) or a monitored bed"
                ]
              ]
            },
            {
              "t": "script",
              "title": "Presenting to the PEC consultant",
              "lines": [
                "Could I discuss a patient I'm not sure about?",
                "She's 72 with hypertension and type 2 diabetes, for elective total knee replacement in `4 weeks`.",
                "After rest BP is `186/104 mmHg`, HbA1c `9.4%`. Knee pain limits stairs to one flight. Airway looks straightforward.",
                "Is she ready for surgery? What do you suggest?"
              ]
            }
          ]
        },
        {
          "t": "table",
          "head": [
            "Think about",
            "For example"
          ],
          "rowHead": true,
          "rows": [
            [
              "Drugs",
              "Total intravenous anaesthesia (TIVA) with propofol and remifentanil, vasopressor infusion, insulin plan, alternative antibiotic for allergy"
            ],
            [
              "Equipment",
              "Video laryngoscope, arterial line, ultrasound, block trolley, fluid warmer, target-controlled infusion (TCI) pumps, depth monitor (bispectral index or SedLine)"
            ],
            [
              "Blood",
              "Group and screen or crossmatch for major surgery"
            ],
            [
              "After surgery",
              "High dependency (HD) or intensive care (ICU) booking, own continuous positive airway pressure (CPAP) device for sleep apnoea"
            ]
          ]
        },
        {
          "t": "check",
          "id": "preop-premeds-check",
          "title": "Before you call your consultant",
          "items": [
            "Number, order, procedures, sides and surgeons",
            "ASA grade and reasons",
            "Morning medication plan including anticoagulants, antiplatelets and diabetes drugs",
            "Allergens and reactions",
            "Previous anaesthetic problems",
            "Airway findings",
            "Key and missing results",
            "Fasting times given",
            "Drugs, kit, blood and beds",
            "Problems to flag"
          ]
        },
        {
          "t": "script",
          "title": "Updating your consultant",
          "lines": [
            "Hello, I'm your MO tomorrow. Is now a good time?",
            "Four general surgery cases. One concern first. Our third patient took apixaban this morning.",
            "First is a 68-year-old man for bowel resection. ASA 3 for diabetes with poor control. Mallampati III with full neck movement. Potassium `4.1 mmol/L`. High dependency bed booked. Anything else to arrange?"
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
              "q": "In PEC, a woman for an elective hip replacement has a BP of `188/112 mmHg` on two readings after rest. What do you do?",
              "options": [
                "Pass her and write the BP in the notes",
                "Tell her the operation is off and refer her to the polyclinic",
                "Discuss with the PEC consultant before she leaves clinic",
                "Start amlodipine and pass her"
              ],
              "answer": 2,
              "explain": "Systolic BP `≥180 mmHg` or diastolic `≥110 mmHg` may warrant delaying elective surgery. Your consultant decides on delay and referral. Discuss before departure to agree a plan in one visit."
            },
            {
              "q": "You're unsure whether a patient is fit, and the PEC consultant isn't in the clinic room. What do you do?",
              "options": [
                "Pass the patient assuming the anaesthetist on the day will decide",
                "Phone the consultant",
                "Ask the patient to come back another day",
                "Decide yourself using the guidelines"
              ],
              "answer": 1,
              "explain": "Phone an absent consultant. Passing doubtful cases risks cancellation on surgery day when it costs patients most."
            }
          ]
        }
      ]
    },
    {
      "id": "history-exam",
      "title": "History, exam and airway",
      "level": "core",
      "summary": "Identify disease and airway findings that change preparation or rescue plans.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "For each condition ask about severity, control, treatment, tests and follow-up.",
            "Two flights without stopping suggests at least `4` metabolic equivalents. Ask what limits effort.",
            "Combine airway tests. Report suspected difficulty and abnormal findings the day before."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Tell your consultant today",
          "items": [
            "Heart attack within `6 months`, unstable angina or resting chest pain",
            "Severe aortic or mitral stenosis, or a new murmur with symptoms",
            "Uncompensated heart failure with breathlessness lying flat, swollen legs, crackles",
            "A family history that suggests malignant hyperthermia"
          ]
        },
        {
          "t": "script",
          "title": "Questions that work",
          "lines": [
            "Can you climb two flights without stopping? What limits you, breathing, chest pain or legs?",
            "Any chest pain or breathlessness walking? Can you sleep flat or need extra pillows?",
            "Any problems with past anaesthetics, like waking up, severe sickness or difficulty placing a breathing tube?",
            "Has a relative had a high fever or needed prolonged breathing support after a short operation?"
          ]
        },
        {
          "t": "details",
          "title": "Why ask about activities?",
          "blocks": [
            {
              "t": "list",
              "items": [
                "Self-reported stairs can miss poor fitness. Consider Duke Activity Status Index (DASI) if unclear.",
                "**Knee pain limiting stairs?** Capacity remains unknown. Ask about brisk walking, shopping bags and housework."
              ]
            }
          ]
        },
        {
          "t": "h",
          "text": "Systems review"
        },
        {
          "t": "list",
          "items": [
            "**Heart** — examine pulse, murmurs and congestion. Ask about hypertension, ischaemia, rhythm, valves, heart failure, stents, blood thinners and latest scan. Check device type, indication and last review. Flag poor effort or overdue checks.",
            "**Lungs** — listen for wheeze and crackles. Ask about smoking, sleep apnoea, inhalers and admissions. Flag recent colds or flares, previous asthma intubation, home oxygen, untreated apnoea or right heart strain.",
            "**Gut and liver** — ask about alcohol, cirrhosis, reflux, vomiting and early fullness. Assess [aspiration risk](#/learn/preop/fasting).",
            "**Kidneys** — review creatinine, clearance, potassium and last dialysis. Protect the fistula arm from cuffs and drips.",
            "**Endocrine** — diabetes type, control, low glucose episodes and complications. Check thyroid symptoms, tests and steroid exposure.",
            "**Neurology** — document deficits, treatment and adherence for stroke, epilepsy and Parkinson’s disease. Flag recent stroke, neuromuscular disease and swallowing difficulty.",
            "**Other** — possible pregnancy, fasting, [medicines](#/learn/preop/medicines), [allergy reactions and family history](#/learn/patients/allergy-history)."
          ]
        },
        {
          "t": "h",
          "text": "Airway examination"
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Screen the neck first",
          "items": [
            "Never move the neck if you suspect cervical injury."
          ]
        },
        {
          "t": "steps",
          "items": [
            {
              "title": "Face and neck.",
              "text": "Trauma, deformity, beard, small jaw (micrognathia), large tongue (macroglossia), obesity, swelling, scars, radiotherapy changes."
            },
            {
              "title": "Nose.",
              "text": "Septal deviation or polyps complicate nasal airways and tubes."
            },
            {
              "title": "Mouth opening.",
              "text": "Measure maximal inter-incisor gap."
            },
            {
              "title": "Teeth.",
              "text": "Note poor or loose teeth, crowns, bridges, removable dentures and prominent upper incisors."
            },
            {
              "title": "Mallampati.",
              "text": "Sit upright, head neutral, mouth wide, tongue fully out, no “ah”. Inspect at eye level."
            },
            {
              "title": "Upper lip bite.",
              "text": "Bite upper lip with lower incisors. Class II reaches lip below red border. See extremes below."
            },
            "Rheumatoid arthritis, Down syndrome or neck disease — comfortable movement only. Ask about arm pain, numbness and tingling.",
            {
              "title": "Thyromental distance.",
              "text": "If safe, extend neck and measure chin tip to thyroid notch."
            },
            {
              "title": "Neck movement.",
              "text": "If safe, look at ceiling then chest. Assess atlanto-occipital extension. Record and report arm pain, numbness or tingling."
            },
            {
              "title": "Lying flat.",
              "text": "Check breathlessness, back pain or spinal stiffness limiting supine positioning."
            }
          ]
        },
        {
          "t": "figure",
          "id": "airway-tests",
          "caption": "Measuring jaw, mouth opening and lip bite."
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
              "`3 cm` or more (2 fingers)",
              "Less than `3 cm`"
            ],
            [
              "Thyromental distance",
              "`6 cm` or more (3 fingers)",
              "Less than `6 cm`"
            ],
            [
              "Upper lip bite",
              "I reaches red border",
              "III cannot bite lip"
            ],
            [
              "Neck extension",
              "`35°` or more",
              "Less than `35°`, or arm symptoms on movement"
            ]
          ]
        },
        {
          "t": "figure",
          "id": "mallampati",
          "caption": "Mallampati I–IV. Fauces form the posterior arch. Pillars are its lateral folds."
        },
        {
          "t": "callout",
          "kind": "warn",
          "text": "Review charts and alert letters. Suspected or known difficulty may need video laryngoscopy, flexible scope, awake technique or extra help."
        },
        {
          "t": "details",
          "title": "Why assess rescue options? (Beyond)",
          "blocks": [
            {
              "t": "p",
              "text": "Plan for mask ventilation, supraglottic airway (SGA) and front of neck access alongside intubation."
            },
            {
              "t": "table",
              "head": [
                "Difficult",
                "Look for"
              ],
              "rowHead": true,
              "rows": [
                [
                  "Mask ventilation",
                  "Beard, obesity, no teeth, age over 55, snoring or sleep apnoea, also Mallampati III–IV, poor jaw protrusion, neck radiotherapy"
                ],
                [
                  "Supraglottic airway",
                  "Small mouth opening, upper airway obstruction or distortion, stiff lungs or a stiff neck"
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
              "explain": "Saying “ah” raises the soft palate and falsely improves the view. Old charts may record Cormack and Lehane grade, which describes laryngeal view during laryngoscopy."
            },
            {
              "q": "A collar is in place for suspected neck injury. Measure extension?",
              "options": [
                "Yes, gently",
                "No"
              ],
              "answer": 1,
              "explain": "Keep the neck still and alert your consultant."
            }
          ]
        }
      ]
    },
    {
      "id": "medicines",
      "title": "Medicines before surgery",
      "level": "core",
      "summary": "Agree last doses, morning instructions and restart plans.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Most regular medicines continue with a morning sip of water.",
            "Agree diabetes treatment before fasting.",
            "Your consultant and surgeon decide when to stop and restart blood thinners."
          ]
        },
        {
          "t": "h",
          "text": "Morning doses"
        },
        {
          "t": "table",
          "head": [
            "Medicine",
            "Usual plan"
          ],
          "rowHead": true,
          "caption": "Medicines that continue",
          "rows": [
            [
              "Inhalers",
              "Continue and bring to theatre"
            ],
            [
              "Antiepileptics",
              "Continue and give on time"
            ],
            [
              "Parkinson's drugs",
              "Continue on time and bring Madopar to theatre"
            ],
            [
              "Thyroid drugs",
              "Continue"
            ],
            [
              "Proton pump inhibitors, H2 blockers",
              "Continue (reduce stomach acid)"
            ],
            [
              "Liver medicines",
              "Continue"
            ],
            [
              "Beta blockers",
              "Include morning dose. Abrupt withdrawal risks tachycardia and ischaemia."
            ],
            [
              "Statins",
              "Continue"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Follow pre-operative evaluation clinic (PEC) guidance for hypertension and diabetes."
        },
        {
          "t": "list",
          "items": [
            "**Take** calcium channel blockers (e.g. amlodipine) alongside usual continuing medicines above.",
            "**Hypertension** — often withhold angiotensin-converting enzyme (ACE) inhibitors (lisinopril) and angiotensin receptor blockers (losartan). They worsen post-induction hypotension.",
            "**Heart failure with reduced ejection fraction** — often continue these instead. Follow PEC or consultant.",
            "**Diuretics** — often withhold to avoid dehydration and low potassium."
          ]
        },
        {
          "t": "h",
          "text": "Blood thinners"
        },
        {
          "t": "callout",
          "kind": "local",
          "text": "Balance bleeding against thrombosis. Record drug, dose, indication, last dose time and who advised stopping."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Coronary stents",
          "text": "Flag even written stop orders. Early interruption risks thrombosis and infarction. Recent stents require agreement from surgeon and cardiology."
        },
        {
          "t": "table",
          "head": [
            "Drug",
            "Stop before surgery"
          ],
          "rowHead": true,
          "caption": "General surgery only. Confirm individual intervals with your consultant.",
          "rows": [
            [
              "Aspirin",
              "Usually continue for stent, heart disease or stroke. If surgeon requests withholding, `5–7 days`"
            ],
            [
              "Clopidogrel",
              "`7–10 days` (current `5–7 days`)"
            ],
            [
              "Prasugrel",
              "`7–10 days` (current `7 days`)"
            ],
            [
              "Ticlopidine",
              "`10–14 days` (rarely seen now)"
            ],
            [
              "Ticagrelor",
              "`3–5 days` (often `5 days`) by surgical and cardiology agreement."
            ],
            [
              "Dabigatran",
              "Handbook `5 days`. Current bleeding-risk protocols `1–2 days` if creatinine clearance `≥50 mL/min`, otherwise `2–4 days`"
            ],
            [
              "Rivaroxaban, apixaban",
              "Handbook `2 days`. Low–moderate bleeding risk `1 day`, high `2 days`"
            ],
            [
              "Edoxaban",
              "`1–2 days` by bleeding risk (`2–3 days` with renal impairment)."
            ],
            [
              "Low molecular weight heparin (LMWH), treatment dose",
              "`24 h`"
            ],
            [
              "LMWH, prophylactic dose",
              "`12 h`"
            ],
            [
              "Warfarin",
              "Usually `5 days`. Check international normalised ratio (INR) on surgery day. Surgical and medical teams select heparin bridging (mechanical valves or very high clot risk, not routine atrial fibrillation)."
            ]
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "items": [
            "**Direct oral anticoagulants (DOACs)** — rivaroxaban, apixaban, edoxaban and particularly dabigatran need longer gaps with renal impairment or high bleeding risk.",
            "**Normal prothrombin time (PT) or activated partial thromboplastin time (APTT)** cannot exclude DOAC activity.",
            "**Spinal, epidural, deep block or catheter removal** — use [separate intervals](../../spinal/#tq-anticoag), often longer. Warfarin requires normal INR."
          ]
        },
        {
          "t": "h",
          "text": "Diabetes and weight loss"
        },
        {
          "t": "list",
          "items": [
            "**Sodium–glucose co-transporter 2 (SGLT2) inhibitors** — ask by name even without diabetes (heart failure or kidney disease).",
            "**Stop** dapagliflozin, empagliflozin and canagliflozin `3 days` before surgery, ertugliflozin `4 days`.",
            "**Late dose?** Alert consultant. Euglycaemic ketoacidosis can occur with near-normal glucose. If unwell or fasted check blood ketones and blood gas.",
            "**Metformin, sulphonylureas and insulin** — follow PEC diabetes guideline.",
            "**While fasting** — usually omit sulphonylureas (gliclazide) and mealtime insulin to avoid hypoglycaemia. Continue reduced long-acting insulin.",
            "**Type 1 diabetes** — never omit basal insulin."
          ]
        },
        {
          "t": "list",
          "items": [
            "Ask about glucagon-like peptide-1 (GLP-1) medicines including semaglutide, liraglutide and dulaglutide, and dual agonists such as tirzepatide. Include oral and weekly treatments for weight loss.",
            "Record dose, last dose time, recent increases, nausea and fullness. Flag [delayed emptying](#/learn/preop/fasting). Consultant decides whether to continue or withhold and whether to use a `24 h` clear-fluid diet."
          ]
        },
        {
          "t": "h",
          "text": "Steroids"
        },
        {
          "t": "list",
          "items": [
            "**Surgical stress can exceed cortisol reserves** with primary adrenal insufficiency or prolonged steroids (e.g. prednisolone `≥5 mg/day` for over `4 weeks`).",
            "Continue the usual morning dose. For moderate or major surgery your consultant may add intravenous [hydrocortisone](#/drugs/hydrocortisone) `100 mg` at induction, then `200 mg` intravenously over `24 h` or `50 mg` intravenously every `6 h` until eating and back on oral steroids."
          ]
        },
        {
          "t": "details",
          "title": "Traditional medicines and supplements",
          "blocks": [
            {
              "t": "list",
              "items": [
                "**Ask by name** — patients may overlook traditional Chinese medicines, herbs and supplements.",
                "**Bleeding risk** — usually stop ginkgo, garlic, ginseng, dong quai and vitamin E about `2 weeks` beforehand.",
                "**Standard fish oil** carries much lower risk. Surgeons differ."
              ]
            }
          ]
        },
        {
          "t": "script",
          "title": "Telling the patient what to take",
          "lines": [
            "At `6 am` tomorrow take amlodipine with a sip of water. Use your inhaler and bring it along.",
            "Skip gliclazide and losartan tomorrow morning. I'll write this down."
          ]
        },
        {
          "t": "quiz",
          "id": "preop-medicines-q",
          "items": [
            {
              "q": "Empagliflozin taken today before surgery tomorrow. Glucose is normal. What now?",
              "options": [
                "Proceed without review",
                "Alert your consultant"
              ],
              "answer": 1,
              "explain": "Normal glucose does not exclude ketoacidosis."
            },
            {
              "q": "A recent stent and written instructions to stop ticagrelor. Who reviews?",
              "options": [
                "Surgeon and cardiology with your consultant",
                "No review needed"
              ],
              "answer": 0,
              "explain": "Interruption risks stent thrombosis."
            }
          ]
        }
      ]
    },
    {
      "id": "fasting",
      "title": "Fasting and aspiration risk",
      "level": "core",
      "summary": "Set cut-offs from anaesthesia time and recognise a possible full stomach.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Give exact times for solids, milk and clear drinks.",
            "Encourage clear fluids until cut-off to reduce thirst, low glucose and low blood pressure.",
            "Ask what the patient actually ate or drank and when."
          ]
        },
        {
          "t": "table",
          "head": [
            "What",
            "Minimum time before anaesthesia"
          ],
          "rowHead": true,
          "caption": "Elective fasting at NTFGH (6-4-2)",
          "rows": [
            [
              "Heavy, fried or fatty meal",
              "`8 h`"
            ],
            [
              "Light food, milk (even in tea), infant formula",
              "`6 h`"
            ],
            [
              "Breast milk",
              "`4 h`"
            ],
            [
              "Clear fluids including water, pulp-free juice, black tea or coffee and clear carbohydrate drinks",
              "`2 h`"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Agreed [morning medicines](#/learn/preop/medicines) may be taken with a sip of water even within `2 h`."
        },
        {
          "t": "list",
          "items": [
            "**Children** — many pathways allow clear fluids until `1 h`, some breast milk until `3 h`. Follow consultant.",
            "**Gum** — discard before theatre. Inform consultant. Delay usually unnecessary.",
            "**Swallowed sweets or chocolate** count as food."
          ]
        },
        {
          "t": "script",
          "title": "First case at `8.30 am`",
          "lines": [
            "No light food, milk or sweets after `2.30 am`. Heavy meals must finish earlier.",
            "Water, clear apple juice or black tea or coffee without milk until `6.30 am`, then nothing.",
            "At `6 am` take your tablets with a sip of water, except those we discussed."
          ]
        },
        {
          "t": "callout",
          "kind": "tip",
          "title": "If the list changes",
          "text": "Midnight fasting can mean `15 h` without water. Update ward so later patients can drink when permitted."
        },
        {
          "t": "details",
          "title": "Why give carbohydrate drinks?",
          "blocks": [
            {
              "t": "p",
              "text": "**Enhanced recovery after surgery (ERAS)** — clear carbohydrate drinks until clear-fluid cut-off reduce hunger, thirst and stress response. Usually avoid in diabetes unless consultant advises."
            }
          ]
        },
        {
          "t": "h",
          "text": "A full stomach despite fasting"
        },
        {
          "t": "p",
          "text": "Tell your consultant about inadequate fasting, significant reflux, acute abdomen including appendicitis, or bowel or gastric outlet obstruction. From mid-pregnancy the stomach valve relaxes."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Delayed emptying",
          "items": [
            "Trauma, poorly controlled diabetes, labour, opioids and severe pain may slow emptying.",
            "Glucagon-like peptide-1 (GLP-1) medicines and dual agonists can leave food in the stomach despite fasting, absent symptoms or a withheld dose."
          ]
        },
        {
          "t": "p",
          "text": "Discuss gastric ultrasound, regional anaesthesia or [rapid sequence induction (RSI)](#/learn/induction/rsi). Obesity adds concern but alone does not mandate RSI."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Ate too recently?",
          "text": "Tell consultant before sending for patient. Elective cases may move later or be postponed. Emergencies that cannot wait usually proceed with RSI."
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
                "Alert consultant before transfer. Food interval `4½ h` falls short of `6 h`",
                "Give metoclopramide and go ahead",
                "Cancel the case and tell the ward"
              ],
              "answer": 1,
              "explain": "Light food needs `6 h`, leaving a `1½ h` shortfall. Water is fine. Your consultant may move him later. Drugs cannot make an elective full stomach safe. Never cancel independently."
            },
            {
              "q": "Who risks a full stomach despite `6 h` fasting?",
              "options": [
                "A man with appendicitis who has been vomiting",
                "A woman on weekly semaglutide injections",
                "A fit woman for a knee arthroscopy who had black coffee `3 h` ago",
                "A man with poorly controlled diabetes",
                "A woman with a broken hip who has needed morphine"
              ],
              "answer": [
                0,
                1,
                3,
                4
              ],
              "explain": "Acute abdomen, GLP-1 agents, poor diabetes control, trauma and opioids delay emptying. Tell your consultant, who may choose RSI. Black coffee is clear and `3 h` exceeds `2 h`."
            },
            {
              "q": "A healthy adult with no aspiration risk is confirmed for a `2 pm` elective list. At `10 am` you find the ward has kept him nil by mouth since midnight. What is best?",
              "options": [
                "Assume fasting from midnight is safest",
                "Tell the ward he may drink clear fluids until 12 noon",
                "Let him have a light breakfast now",
                "Ask the ward to start a drip"
              ],
              "answer": 1,
              "explain": "Clear fluids until `2 h` before limit thirst, post-induction hypotension and hypoglycaemia. Breakfast would leave just `4 h`. If order might change, confirm timing with your consultant first."
            }
          ]
        }
      ]
    },
    {
      "id": "investigations-asa",
      "title": "Investigations and ASA grading",
      "level": "core",
      "summary": "Select tests, act on abnormal results and explain the physical status grade.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Order a test only if the result could change management. Healthy minor cases usually need none.",
            "Report abnormal results yourself. Include new electrocardiogram (ECG) changes.",
            "Grade health on the American anaesthesia society (ASA) scale independently of airway and operation size."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "text": "**Tell consultant immediately** for potassium `≥6.0 mmol/L` or any hyperkalaemia with ECG changes."
        },
        {
          "t": "callout",
          "kind": "local",
          "text": "Dialyse the day before elective surgery. Check post-dialysis potassium on surgery morning."
        },
        {
          "t": "crisis",
          "id": "hyperkalaemia"
        },
        {
          "t": "table",
          "head": [
            "Test",
            "Usually for"
          ],
          "rowHead": true,
          "caption": "Common pre-op tests",
          "rows": [
            [
              "Full blood count (FBC)",
              "Major anticipated blood loss, anaemia symptoms, renal or liver disease, bleeding history, older age"
            ],
            [
              "Renal panel",
              "Kidney disease, diabetes, heart failure, major surgery, potassium or renal medicines (diuretics, angiotensin-converting enzyme inhibitors, angiotensin receptor blockers)"
            ],
            [
              "ECG",
              "Cardiac disease or symptoms, diabetes, kidney disease, multiple risks. Often older patients beyond minor surgery"
            ],
            [
              "Chest X-ray",
              "New chest findings or changing disease only"
            ],
            [
              "Clotting screen",
              "Prothrombin time (PT), international normalised ratio (INR), activated partial thromboplastin time (APTT) for warfarin, liver disease, bleeding history or uncertain clotting before spinal or epidural"
            ],
            [
              "Group and screen",
              "Possible transfusion"
            ],
            [
              "Glycated haemoglobin (HbA1c)",
              "All diabetes, within `3 months`"
            ],
            [
              "Pregnancy test",
              "Offer with consent to women of childbearing potential if pregnancy is possible and would change management"
            ],
            [
              "Echo",
              "Ask consultant about new murmur, unexplained breathlessness, suspected failure or valve disease without recent echo"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**Stable** — usually accept results within `3 months`.",
            "**Repeat** if unwell, disease changes, after dialysis or bleeding, or after changing drugs affecting potassium or kidneys.",
            "**Group and screen** expires within days, sooner after recent pregnancy or transfusion. Verify validity on surgery day."
          ]
        },
        {
          "t": "table",
          "head": [
            "Tell your consultant if",
            "Why it matters"
          ],
          "rowHead": true,
          "caption": "Results to act on",
          "rows": [
            [
              "Potassium `>5.5 mmol/L` or `<3.0 mmol/L`",
              "Arrhythmia risk. Suxamethonium raises potassium"
            ],
            [
              "Sodium `<130 mmol/L`",
              "Risk of confusion and seizures. Investigate cause"
            ],
            [
              "Haemoglobin `<10 g/dL` or falling",
              "Less reserve for blood loss. Investigate cause"
            ],
            [
              "Platelets `<100 × 10⁹/L`",
              "Bleeding risk may preclude spinal or epidural"
            ],
            [
              "INR `>1.5`",
              "Bleeding risk usually precludes spinal or epidural. Consultant decides"
            ],
            [
              "New creatinine rise or kidney impairment",
              "Review drug doses and fluids. Avoid non-steroidal anti-inflammatory drugs (NSAIDs)"
            ],
            [
              "New ECG changes including ischaemia, new or fast atrial fibrillation, heart block",
              "May need a cardiology review first"
            ]
          ]
        },
        {
          "t": "h",
          "text": "ASA physical status"
        },
        {
          "t": "p",
          "text": "Give the reason for your grade. Append E if delay increases the threat to life or a body part. Examples use body mass index (BMI) and chronic obstructive pulmonary disease (COPD)."
        },
        {
          "t": "table",
          "head": [
            "Grade",
            "Means",
            "Examples"
          ],
          "rowHead": true,
          "caption": "ASA physical status grades",
          "rows": [
            [
              "ASA 1",
              "Healthy",
              "Fit non-smoker, normal effort, no obesity or disease"
            ],
            [
              "ASA 2",
              "Mild systemic disease, no functional limitation",
              "Controlled hypertension or diabetes without organ damage, current smoking, social drinking, BMI `30` to under `40`, mild lung disease"
            ],
            [
              "ASA 3",
              "Severe systemic disease, some functional limitation",
              "Poor control, COPD, BMI `≥40`, regular dialysis, pacemaker or implantable defibrillator, infarction, stroke or transient ischaemic attack over `3 months` ago, coronary stent over `3 months` ago"
            ],
            [
              "ASA 4",
              "Severe systemic disease constantly threatening life",
              "Heart attack, stroke or stent within `3 months`, active cardiac ischaemia, severe valve disease, severely reduced ejection fraction, shock, sepsis, disseminated intravascular coagulation, renal failure without regular dialysis"
            ],
            [
              "ASA 5",
              "Moribund and not expected to survive without the operation",
              "Ruptured aortic aneurysm, major trauma, brain haemorrhage with mass effect, ischaemic bowel with multi-organ failure"
            ],
            [
              "ASA 6",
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
                  "Obstructive sleep apnoea",
                  "Snoring, obesity or daytime sleepiness"
                ],
                [
                  "[Revised Cardiac Risk Index (RCRI)](#/tools/rcri)",
                  "Infarction, arrest or death within `30 days`",
                  "Cardiac disease or risks before intermediate or major surgery"
                ],
                [
                  "[Apfel](#/tools/apfel)",
                  "Postoperative nausea and vomiting (PONV)",
                  "Every general anaesthetic. Increase prevention with risk factors"
                ],
                [
                  "Clinical Frailty Scale",
                  "Complications, delirium, longer stay",
                  "Age `>65`"
                ]
              ]
            },
            {
              "t": "list",
              "items": [
                "**Frailty (beyond handbook)** — score function `2 weeks` before illness from `1` (very fit) to `9` (terminally ill).",
                "**`≥5` means frail** — warn consultant for planning and counselling about complications, delirium and slower recovery."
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
              "q": "Potassium `6.4 mmol/L` after dialysis. What next?",
              "options": [
                "Wait until theatre",
                "Contact your consultant immediately"
              ],
              "answer": 1,
              "explain": "There is a risk of dangerous arrhythmia."
            },
            {
              "q": "A fit 25-year-old woman with uncomplicated appendicitis and normal observations for an emergency appendicectomy. ASA grade?",
              "options": [
                "ASA 1",
                "ASA 1E",
                "ASA 2E",
                "ASA 3E"
              ],
              "answer": 1,
              "explain": "She's healthy (ASA 1) with an emergency (E). Appendicitis adds full-stomach risk without changing her physical status."
            }
          ]
        }
      ]
    },
    {
      "id": "counselling",
      "title": "Counselling and consent",
      "level": "core",
      "summary": "Explain what to expect, discuss material risks and agree a pain plan.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Explain the options, benefits and risks that matter to this patient.",
            "Ask about concerns. Check understanding in the patient’s own words.",
            "The patient and anaesthetist decide together on the day. Avoid promises."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Tell your consultant if",
          "items": [
            "**Unable to understand or decide** (confusion, dementia, learning disability) — consultant directs consent",
            "**Language barrier** — use trained interpreter or staff fluent in the language. Avoid relatives for risk discussions",
            "**Blood products refused**",
            "**Severe anxiety** or requests for guarantees"
          ]
        },
        {
          "t": "script",
          "title": "Explaining a general anaesthetic",
          "lines": [
            "Tomorrow we'll put a drip in your hand and heart monitor stickers on your chest. You'll breathe oxygen through a mask.",
            "Medicine through the drip puts you to sleep within a minute. An anaesthetist stays throughout to keep you asleep and comfortable.",
            "Afterwards we stop the medicine and you'll wake up in recovery.",
            "Drowsiness is common. Some people have a sore throat or feel sick for a day. We give medicine to prevent sickness.",
            "Serious problems like severe allergy are rare. We're equipped and trained to treat them.",
            "What questions do you have? Could you explain tomorrow's plan back to me?"
          ]
        },
        {
          "t": "table",
          "head": [
            "Technique",
            "Risks to explain"
          ],
          "rowHead": true,
          "caption": "The handbook's risks by technique",
          "rows": [
            [
              "General anaesthesia (GA)",
              "Common — sore throat, minor lip or tongue bruising, nausea, vomiting, dizziness, headache, confusion in older patients. Uncommon — dental injury requiring treatment. Rare — anaphylaxis, awareness. Very rare — heart attack, stroke, death."
            ],
            [
              "Spinal or epidural",
              "Bleeding, infection, haematoma, post-dural puncture headache (PDPH), nerve injury or paralysis, failure, possible GA"
            ],
            [
              "Nerve block",
              "Bleeding, infection, adjacent structure or nerve injury, local anaesthetic systemic toxicity (LAST), failure, possible GA"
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
                "Roughly"
              ],
              "rowHead": true,
              "caption": "Approximate healthy adult risks (beyond handbook)",
              "rows": [
                [
                  "Nausea or vomiting after GA",
                  "`1 in 3` without prevention, fewer with antiemetics"
                ],
                [
                  "Damage to teeth needing treatment",
                  "`1 in 4,500`"
                ],
                [
                  "Severe allergic reaction (anaphylaxis)",
                  "`1 in 10,000`"
                ],
                [
                  "Awareness during a GA",
                  "`1 in 20,000` (higher with relaxants)"
                ],
                [
                  "Anaesthesia-related death",
                  "`1 in 100,000`"
                ],
                [
                  "Headache after a spinal",
                  "`<1 in 100` with modern fine needles"
                ],
                [
                  "Permanent nerve damage after a spinal or epidural",
                  "`1 in 25,000` to `1 in 50,000`"
                ],
                [
                  "Permanent nerve damage after a nerve block",
                  "`1 in 2,000` to `1 in 5,000`"
                ]
              ]
            }
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "Recording a preference",
          "text": "“I'll note that you'd prefer a spinal. Tomorrow's anaesthetist will talk it through with you.”"
        },
        {
          "t": "h",
          "text": "Pain relief"
        },
        {
          "t": "p",
          "text": "Discuss [pain relief](#/learn/pacu/analgesics) suited to the operation, including patient-controlled analgesia (PCA) when appropriate."
        },
        {
          "t": "list",
          "items": [
            "**Match to procedure** — paracetamol, non-steroidal anti-inflammatory drugs (NSAIDs), tramadol (weak opioid), morphine or oxycodone (strong opioids).",
            "**PCA** — fentanyl or morphine. Add nerve blocks or spinal analgesia as appropriate."
          ]
        },
        {
          "t": "script",
          "title": "Explaining a PCA",
          "lines": [
            "When you hurt after surgery, press the pump button for a small painkiller dose through your drip.",
            "It locks for a few minutes after each dose to prevent excess. Only you may press it. Never let anyone press while you're asleep.",
            "You may feel sick, itchy, giddy or sleepy. Breathing may slow, so you'll have oxygen and frequent nursing checks.",
            "Tell your nurse about sickness or itching. We can help."
          ]
        },
        {
          "t": "h",
          "text": "Record the conversation"
        },
        {
          "t": "p",
          "text": "Document techniques, named risks, pain plan, questions answered, preferences and agreement. Include interpreter or family involvement."
        },
        {
          "t": "details",
          "title": "Example counselling note",
          "blocks": [
            {
              "t": "list",
              "items": [
                "**General anaesthesia (GA)** with supraglottic airway, possible tracheal tube. Discussed sore throat, nausea, vomiting, drowsiness and dental injury (upper incisor crown).",
                "**Rare** severe allergy and awareness. Very rarely heart attack, stroke or death.",
                "**Analgesia** — paracetamol, anti-inflammatory and oxycodone as needed. Questions answered. Patient agrees."
              ]
            }
          ]
        },
        {
          "t": "quiz",
          "id": "preop-consent-q",
          "items": [
            {
              "q": "A patient wants a spinal. What can you promise?",
              "options": [
                "A spinal",
                "To record the preference and discuss suitability"
              ],
              "answer": 1,
              "explain": "The day’s anaesthetist reviews the options with the patient."
            },
            {
              "q": "Who presses the pain pump button?",
              "options": [
                "Only the patient",
                "Family while the patient sleeps"
              ],
              "answer": 0,
              "explain": "Someone else pressing could give more opioid when the patient is already too sleepy."
            }
          ]
        }
      ]
    }
  ]
};
