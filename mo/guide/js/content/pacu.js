export default {
  "id": "pacu",
  "title": "PACU and acute pain",
  "group": "workflow",
  "summary": "Assess recovery, manage pain and nausea and decide who needs more help before discharge.",
  "topics": [
    {
      "id": "pacu-job",
      "title": "PACU duties, discharge and day surgery",
      "level": "core",
      "summary": "Cover recovery, choose a discharge route and check readiness for home.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "**Stay physically present** throughout your post-anaesthesia care unit (PACU) shift, 8.30 am to 5.30 pm.",
            "**Every call** needs immediate bedside assessment. Never prescribe by phone for an unseen patient.",
            "**Before any drug**, check allergies, notes and anaesthetic chart to prevent repeat doses.",
            "**Escalate** severe or persistent problems. A senior decides high dependency (HD) or intensive care (ICU)."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "PACU cover",
          "items": [
            "The advanced practice nurse (APN) usually helps, teaches and provides relief.",
            "**Urgent break** — first tell the APN and operating theatre coordinator (OTC), the consultant running theatres."
          ]
        },
        {
          "t": "check",
          "id": "pacu-job-check",
          "title": "Start of a PACU day",
          "items": [
            "Arrest trolley and defibrillator",
            "Difficult airway trolley and a self-inflating bag",
            "Suction working at the bed spaces",
            "Where naloxone and the other PACU drugs are kept",
            "The nurse-led discharge criteria list",
            "Glucose meter and bladder scanner",
            "How to reach the OTC and each OT’s anaesthetist"
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Falling SpO2 or barely breathing",
          "items": [
            "Call for help now. Start jaw thrust, oxygen and bag-mask ventilation immediately."
          ]
        },
        {
          "t": "p",
          "text": "Start with the nurse in charge. Take [handover](#/learn/maintenance/handover) for each arrival. Supervise observations after general anaesthesia (GA), regional anaesthesia or sedation."
        },
        {
          "t": "steps",
          "items": [
            "Check airway, breathing, circulation, oxygen saturation (SpO2), respiratory rate, pulse, blood pressure (BP), temperature, alertness and pain.",
            "Check comorbidities, theatre events and all doses and times, including opioids, paracetamol, antiemetics, reversal, blocks and spinals.",
            "Treat [pain](#/learn/pacu/analgesics), [nausea](#/learn/pacu/ponv) or [other problems](#/learn/pacu/pacu-problems) and reassess. If worried or no improvement, call the primary anaesthetist or OTC.",
            "Document findings, drugs, doses and times."
          ]
        },
        {
          "t": "p",
          "text": "At 5.30 pm hand over all remaining patients, concerns, events and outstanding tasks to on-call staff."
        },
        {
          "t": "h",
          "text": "Who can discharge?"
        },
        {
          "t": "p",
          "text": "Use the [ASA physical status grade](#/learn/preop/investigations-asa). Confirm whether the patient received monitored anaesthesia care (MAC)."
        },
        {
          "t": "table",
          "head": [
            "Route",
            "Who",
            "Who decides"
          ],
          "rowHead": true,
          "rows": [
            [
              "Fast track",
              "Stable MAC eye cases, topical drops only, no sedation or systemic drugs",
              "Primary anaesthetist"
            ],
            [
              "Nurse-led",
              "ASA physical status I–II after GA, regional or MAC, plus exception below",
              "PACU nurse using full criteria list"
            ],
            [
              "Other routine discharge",
              "Everyone else stable",
              "You"
            ],
            [
              "High dependency (HD) or ICU",
              "Closer care",
              "Senior decides, primary anaesthetic MO transports"
            ]
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "Not for nurse-led discharge (handbook)",
          "items": [
            "ASA III or IV (except ASA III cataract patients under MAC)",
            "Obstructive sleep apnoea (OSA)",
            "A high BMI",
            "Ear, nose and throat (ENT), major abdominal, chest or vascular surgery",
            "A difficult airway",
            "Any complication in theatre, or one expected afterwards",
            "The full list is in the post-anaesthesia care unit (PACU)."
          ]
        },
        {
          "t": "check",
          "id": "pacu-discharge-check",
          "title": "Before a patient leaves PACU",
          "items": [
            "Stay ≥ `30 min` unless fast-tracked. Allow full IV opioid effect (morphine peaks at `15–20 min`).",
            "Awake or easily roused, airway clear, breathing comfortably",
            "SpO2 at their usual level, on air or the oxygen they will have on the ward",
            "BP and heart rate stable and near their pre-op values",
            "Pain and nausea controlled",
            "Temperature `36 °C` or more",
            "Wound and drains not bleeding",
            "Spinal or block regressing as expected. Post-spinal or post-block instructions written",
            "Aldrete score `9` or more",
            "Ward orders written: analgesia, antiemetics, fluids, oxygen",
            "PACU discharge note done"
          ]
        },
        {
          "t": "tool",
          "id": "aldrete"
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Recheck before departure and after changes",
          "items": [
            "Reassess after fainting on sitting, fresh bleeding or new pain.",
            "**Naloxone** wears off before morphine (`30–60 min`). Sedation may return.",
            "Observe ≥ `2 h` after last naloxone, longer after intrathecal or slow-release opioids. Primary anaesthetist decides timing and destination."
          ]
        },
        {
          "t": "scenario",
          "id": "pacu-discharge"
        },
        {
          "t": "p",
          "text": "Stay in PACU and complete the discharge note even for HD. Consider ward VitalScout monitoring for sleep apnoea with opioids."
        },
        {
          "t": "h",
          "text": "Day surgery"
        },
        {
          "t": "p",
          "text": "Choose stable patients with low bleeding risk, early oral intake, a phone and clear instructions. For [sleep apnoea](#/learn/patients/obesity-osa), discuss home breathing support and opioid needs with your consultant."
        },
        {
          "t": "p",
          "text": "Before home confirm orientation, steady walking, a dry wound, oral pain control and minimal nausea. Check voiding after spinal, hernia, anal or urological surgery."
        },
        {
          "t": "list",
          "items": [
            "**Spinal** — sensation and strength restored, steady walking, urine passed. Bladder recovers last. Scan if full and uncomfortable before discharge.",
            "**Numb limb** — discharge only with protection (sling, crutches) and [post-block instructions](#/learn/pacu/regional-pain). No driving until normal function."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "No escort after GA or sedation",
          "items": [
            "Even by taxi, never discharge alone. Admit and inform nurses, surgeon and primary anaesthetist.",
            "For `24 h` avoid driving, machinery, alcohol and important decisions."
          ]
        },
        {
          "t": "p",
          "text": "Arrange adult supervision for `24 h`. Seek help for soaked dressings, uncontrolled pain, persistent vomiting, retention or fever. Call an ambulance for chest pain or breathlessness."
        },
        {
          "t": "quiz",
          "id": "pacu-pacu-job-review",
          "items": [
            {
              "q": "Stable cataract patient with ASA III status and topical drops alone. Who approves fast track?",
              "options": [
                "Primary anaesthetist",
                "PACU nurse",
                "Surgeon"
              ],
              "answer": 0,
              "explain": "Nurse-led discharge uses separate criteria."
            },
            {
              "q": "Walking after spinal but uncomfortable and unable to void. Next step?",
              "options": [
                "Send home",
                "Scan bladder",
                "Give more opioid"
              ],
              "answer": 1,
              "explain": "Bladder recovery can lag behind motor recovery."
            }
          ]
        }
      ]
    },
    {
      "id": "ponv",
      "title": "Nausea and vomiting (PONV)",
      "level": "core",
      "summary": "Plan prevention by risk and choose rescue from the anaesthetic chart.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "**Score** postoperative nausea and vomiting (PONV) risk with Apfel.",
            "**Prevent** in theatre with at least two classes for most at-risk adults.",
            "**Rescue** with a different class. Check causes and [Parkinson’s disease](#/learn/patients/older-neuro) precautions first.",
            "**Protect the airway** immediately if vomiting while drowsy."
          ]
        },
        {
          "t": "tool",
          "id": "apfel"
        },
        {
          "t": "list",
          "items": [
            "**Apfel** — one point each for female sex, non-smoking, previous PONV or motion sickness, and postoperative opioids.",
            "**Scores** `0–4` give approximate risks of `10%, 20%, 40%, 60%, 80%` respectively.",
            "**Additional risks** — laparoscopy, gynaecological surgery, prolonged anaesthesia, volatile agents and nitrous oxide."
          ]
        },
        {
          "t": "h",
          "text": "Prevention in theatre by intravenous (IV) injection"
        },
        {
          "t": "table",
          "head": [
            "Drug",
            "Class",
            "Dose",
            "When"
          ],
          "rowHead": true,
          "rows": [
            [
              "Dexamethasone",
              "Steroid",
              "`4 mg` or `8 mg` IV",
              "After induction (it takes about `2 h` to work)"
            ],
            [
              "Ondansetron",
              "5-HT3 antagonist",
              "`4 mg` IV (handbook `4 mg` or `8 mg`)",
              "Near the end of surgery"
            ]
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "At NTFGH",
          "items": [
            "Top trolley drawer. Use dexamethasone (`4 mg/mL`) and metoclopramide (`5 mg/mL`) neat. Clarify “dual antiemetics” at handover.",
            "Higher risk? Your consultant may add a third agent or use propofol total intravenous anaesthesia (TIVA), avoiding volatiles.",
            "Other options include avoiding nitrous oxide and reducing opioids with blocks or local anaesthetic."
          ]
        },
        {
          "t": "h",
          "text": "Rescue in the post-anaesthesia care unit (PACU)"
        },
        {
          "t": "steps",
          "items": [
            {
              "title": "Safety first.",
              "text": "Drowsy and vomiting: on their side, suction, oxygen. A threatened airway: call for help now."
            },
            "Check blood pressure (BP) and oxygen saturation (SpO2). Sudden nausea can signal hypotension, especially after spinal.",
            "Consider pain, opioids, anxiety, swallowed blood after nose/mouth/throat surgery or gastric air from mask ventilation.",
            {
              "title": "Read the chart:",
              "text": "which antiemetics, and when."
            },
            {
              "title": "Rescue with a different class",
              "text": "(table below), slowly."
            },
            "**Still vomiting?** Tell the primary anaesthetist."
          ]
        },
        {
          "t": "table",
          "head": [
            "Rescue drug",
            "Dose",
            "Watch for"
          ],
          "rowHead": true,
          "rows": [
            [
              "Metoclopramide",
              "`10 mg` IV over at least `3 min`",
              "Dystonia and restlessness (young women). Avoid in bowel obstruction"
            ],
            [
              "Haloperidol",
              "`0.5–1 mg` IV",
              "Long QT. Ask your senior first"
            ],
            [
              "Ondansetron",
              "`4 mg` IV",
              "Only if none was given in the past `6 h`"
            ]
          ],
          "caption": "A repeat of the same class within `6 h` adds little. Dexamethasone is for prevention: too slow for rescue."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Parkinson’s disease or Lewy body dementia",
          "items": [
            "Never use metoclopramide, haloperidol or prochlorperazine. Dopamine blockade risks severe stiffness and confusion.",
            "Give Parkinson’s medicines on time. Use ondansetron unless taking apomorphine. See [neurological disease](#/learn/patients/older-neuro).",
            "**Apomorphine** — avoid ondansetron too (severe hypotension). Ask your senior."
          ]
        },
        {
          "t": "callout",
          "kind": "tip",
          "title": "Treat the cause",
          "items": [
            "Fluid bolus if dry or hypotensive, analgesia for pain, oxygen for low SpO2.",
            "Plan ward antiemetics from different classes."
          ]
        },
        {
          "t": "details",
          "title": "Intravenous (IV) dose cards",
          "blocks": [
            {
              "t": "drugs",
              "title": "Antiemetics",
              "ids": [
                "dexamethasone",
                "ondansetron",
                "metoclopramide",
                "haloperidol"
              ]
            }
          ]
        },
        {
          "t": "quiz",
          "id": "pacu-ponv-review",
          "items": [
            {
              "q": "A 35-year-old non-smoking woman who gets car sick is having a laparoscopic cholecystectomy and will need opioids afterwards. What is her simplified Apfel score?",
              "options": [
                "1",
                "2",
                "3",
                "4"
              ],
              "answer": 3,
              "explain": "Female, non-smoker, motion sickness, opioids after surgery: 4 points, a risk of about `80%`. Your consultant will plan several antiemetics and may choose TIVA."
            },
            {
              "q": "After spinal anaesthesia for transurethral prostate resection, a man suddenly feels sick and looks pale in PACU. First check?",
              "options": [
                "Nothing: give ondansetron",
                "His BP",
                "His temperature",
                "When he last ate"
              ],
              "answer": 1,
              "explain": "Sudden nausea can signal hypotension. Lie flat, give fluid and a vasopressor as directed by the primary anaesthetist. Nausea usually settles."
            },
            {
              "q": "Vomiting persists despite dexamethasone `8 mg` and ondansetron `4 mg` in theatre `40 min` ago. BP, SpO2 and pain normal. Best rescue?",
              "options": [
                "Ondansetron `4 mg` IV",
                "Dexamethasone `8 mg` IV",
                "Metoclopramide `10 mg` IV slowly",
                "Nothing more can be given"
              ],
              "answer": 2,
              "explain": "Choose a class she hasn’t had. Repeating ondansetron within `6 h` adds little, and dexamethasone is too slow for rescue."
            },
            {
              "q": "Which antiemetic is safe for a patient with Parkinson’s disease (not taking apomorphine)?",
              "options": [
                "Metoclopramide",
                "Haloperidol",
                "Ondansetron",
                "Prochlorperazine"
              ],
              "answer": 2,
              "explain": "Metoclopramide, haloperidol and prochlorperazine block dopamine and worsen Parkinson’s disease. Ondansetron doesn’t (but not with apomorphine: ask your senior)."
            }
          ]
        }
      ]
    },
    {
      "id": "pacu-problems",
      "title": "Other PACU problems",
      "level": "core",
      "summary": "Investigate changes in breathing, alertness, circulation and temperature in recovery.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "**Attend immediately** — airway, breathing, circulation, oxygen. Call early, compare observations with baseline and review the chart.",
            "**Low blood pressure (BP) and tachycardia** mean bleeding until excluded.",
            "**Agitation** can signal hypoxia. Never sedate first.",
            "**Swollen neck and breathing difficulty** after neck surgery — call surgeon and consultant now. Bring difficult airway trolley."
          ]
        },
        {
          "t": "h",
          "text": "Low oxygen saturation"
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Oxygen can mask slow breathing",
          "items": [
            "Oxygen saturation (SpO2) may stay normal as carbon dioxide (CO2) rises. Count breaths and assess rousability."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Obstruction** — snoring, see-saw chest. Jaw thrust, chin lift, sit up. Oral airway if tolerated.",
            "**Nasal airway** unless nasal/skull-base surgery. For sleep apnoea use their continuous positive airway pressure (CPAP) machine.",
            "**Opioid** — slow breathing, pinpoint pupils. Call for help, stop opioids, rouse, open airway and give oxygen. Immediately bag-mask ventilate for apnoea or very slow breathing.",
            "**Slow breathing** — titrate naloxone `40 mcg` IV every `2 min` until rousable and ventilating adequately. **Apnoea** — ventilate and give `400 mcg` IV immediately. Monitor for recurrent sedation.",
            "**Residual muscle relaxant** — awake, frightened, shallow jerky breaths, weak grip/head lift. Sit up, oxygen, reassure, bag-mask ventilate if needed.",
            "Check [quantitative monitoring](#/learn/maintenance/nmb-reversal). The primary anaesthetist decides further reversal.",
            "**Atelectasis** (lung collapse) — sit up, breathe deeply, cough.",
            "**Call for help** for laryngospasm, stridor (noisy inspiration), bronchospasm (wheeze), aspiration, pulmonary oedema, embolism or pneumothorax (central line/near-lung block)."
          ]
        },
        {
          "t": "crisis",
          "id": "opioid-overdose"
        },
        {
          "t": "scenario",
          "id": "pacu-drowsy"
        },
        {
          "t": "crisis",
          "id": "neck-haematoma"
        },
        {
          "t": "h",
          "text": "Drowsy, confused or restless"
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Before diagnosing delirium or emergence agitation",
          "items": [
            "**Possible stroke** — new weakness, facial droop or slurred speech. Tell a senior immediately.",
            "**Before sedation** exclude hypoxia, high CO2, hypoglycaemia, pain and bladder distension (scan). Speak to primary anaesthetist.",
            "**Glucose** — check every diabetic patient and anyone slow to wake.",
            "**Also check** low BP, cold, opioids, benzodiazepines, atropine, hyoscine and residual muscle relaxant.",
            "**After transurethral resection or hysteroscopy** irrigation absorption can lower sodium. Check blood gas sodium and tell a senior."
          ]
        },
        {
          "t": "crisis",
          "id": "hypoglycaemia"
        },
        {
          "t": "p",
          "text": "For suspected retention, scan the bladder, check catheter drainage and discuss persistent distension with the primary team."
        },
        {
          "t": "h",
          "text": "Blood pressure and heart rate"
        },
        {
          "t": "table",
          "head": [
            "Problem",
            "Think of",
            "First steps"
          ],
          "rowHead": true,
          "rows": [
            [
              "Low BP",
              "Bleeding, too little fluid, a spinal or epidural, drugs, sepsis, anaphylaxis, the heart",
              "Lie flat, legs up, oxygen, fluid bolus `250 mL` if likely hypovolaemic (not in heart failure or fluid overload). Check drains, wound and chart. Tell the primary anaesthetist"
            ],
            [
              "High BP",
              "Pain, a full bladder, high CO2 or low oxygen, cold, missed usual BP medicines",
              "Treat the cause and recheck. Still above about `180/110 mmHg`, or symptoms: primary anaesthetist (labetalol or hydralazine as they ask)"
            ],
            [
              "Fast heart",
              "Pain, bleeding, fever or sepsis, low oxygen, atrial fibrillation, atropine",
              "Treat the cause. 12-lead ECG if irregular or new. Tell the primary anaesthetist"
            ],
            [
              "Slow heart",
              "Low oxygen (a late, dangerous sign), opioids, neostigmine, beta-blockers, a high spinal, vomiting",
              "Check the airway, oxygen and BP first. Low BP or unwell: call for help. Atropine or glycopyrrolate as the anaesthetist advises"
            ]
          ]
        },
        {
          "t": "h",
          "text": "Cold and shivering"
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Rigors with fever or during or after transfusion",
          "items": [
            "**Stop any transfusion immediately**. Maintain IV access with saline.",
            "Check airway, breathing, circulation and patient/unit identity. Call primary anaesthetist and blood bank."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Hypothermia** below `36 °C` increases bleeding, wound infection, discomfort and delayed waking. Use forced-air warming, warm blankets and warmed fluids.",
            "**Shivering** increases oxygen consumption. Give oxygen.",
            "**Persistent despite warming** — pethidine `12.5–25 mg` IV once (lower dose if older). Repeat once if needed.",
            "**Never** combine with monoamine oxidase inhibitors or linezolid. Avoid in kidney failure."
          ]
        },
        {
          "t": "drug",
          "id": "pethidine"
        },
        {
          "t": "quiz",
          "id": "pacu-pacu-problems-review",
          "items": [
            {
              "q": "A 68-year-old after a cholecystectomy is restless and pulling off his mask. SpO2 `89%`. The nurse asks for midazolam. What first?",
              "options": [
                "Midazolam `1 mg` IV",
                "Airway and oxygen, then check breathing, glucose and bladder",
                "Haloperidol `1 mg` IV",
                "Restrain his arms"
              ],
              "answer": 1,
              "explain": "Hypoxia alone can cause agitation. Correct it and investigate. Sedation risks apnoea."
            },
            {
              "q": "Ten minutes after neostigmine reversal, a woman is awake but frightened, breathing shallowly and jerkily, and can’t lift her head. Most likely cause?",
              "options": [
                "Too much opioid",
                "Leftover muscle relaxant",
                "Anxiety",
                "Asthma"
              ],
              "answer": 1,
              "explain": "Suspect residual block in an awake, weak patient breathing shallowly. Sit up, oxygen, reassure, check TOF ratio and alert primary anaesthetist."
            },
            {
              "q": "Thirty minutes after a laparoscopic hysterectomy: BP `82/45` (pre-op `140/80`), heart rate `118`, pale. What do you do?",
              "options": [
                "Ephedrine and recheck in an hour",
                "Treat as bleeding: lie flat, oxygen, fluid bolus, check drains and abdomen, tell the primary anaesthetist and the surgeon",
                "Reassure her: it is anxiety",
                "Nothing: normal after anaesthesia"
              ],
              "answer": 1,
              "explain": "Low BP with a fast heart after surgery is bleeding until proven otherwise. Resuscitate and escalate."
            }
          ]
        }
      ]
    },
    {
      "id": "analgesics",
      "title": "Post-op pain and the acute pain service",
      "level": "core",
      "summary": "Build a pain plan from recovery through the acute pain service round.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Aim for an alert patient who can breathe deeply, cough and move.",
            "Check the chart for all routes, doses, times and blocks before prescribing.",
            "Reassess pain, alertness and breathing before each intravenous (IV) opioid dose."
          ]
        },
        {
          "t": "p",
          "text": "Score pain `0–10` at rest and moving. Ask where it hurts. Reposition, warm and reassure. Scan for a full bladder."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Unexpected site, disproportionate pain or worsening despite opioid",
          "items": [
            "Examine before redosing. Tell the primary anaesthetist and surgeon.",
            "Consider bleeding, tight cast, compartment syndrome, full bladder, leak, perforation or myocardial infarction (chest pain)."
          ]
        },
        {
          "t": "h",
          "text": "Build the plan in the post-anaesthesia care unit (PACU)"
        },
        {
          "t": "list",
          "items": [
            "Start regular oral paracetamol. Count combination tablets and ward doses. If using IV paracetamol, allow `6 h` since any dose. Reduce the daily limit for low weight, liver disease, malnutrition or heavy alcohol use.",
            "Add one non-steroidal anti-inflammatory drug (NSAID) if safe. Exclude pre-op doses and confirm surgeon agreement.",
            "Discuss infiltration or a [regional technique](#/learn/pacu/regional-pain). Report patchy blocks. After intrathecal morphine ask the primary anaesthetist before any further opioid."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Avoid NSAIDs, including parecoxib, with",
          "items": [
            "Kidney impairment, dehydration, hypovolaemia or major bleeding, especially with an angiotensin-converting enzyme (ACE) inhibitor, an angiotensin receptor blocker or a diuretic.",
            "An active peptic ulcer or gut bleeding.",
            "A bleeding risk: coagulopathy, low platelets, or surgery where bleeding would be disastrous (ask the surgeon).",
            "Asthma made worse by aspirin or other NSAIDs. Most people with asthma take NSAIDs safely: ask.",
            "Late pregnancy (third trimester).",
            "A previous reaction to an NSAID. For parecoxib, also a sulphonamide allergy.",
            "COX-2 drugs (cyclo-oxygenase-2 inhibitors) such as parecoxib, also: after coronary bypass surgery, and with ischaemic heart disease, stroke or heart failure."
          ]
        },
        {
          "t": "details",
          "title": "Dose cards and kidney impairment",
          "blocks": [
            {
              "t": "drugs",
              "ids": [
                "paracetamol",
                "parecoxib",
                "tramadol",
                "morphine",
                "fentanyl",
                "oxycodone"
              ]
            },
            {
              "t": "table",
              "head": [
                "Drug",
                "With poor kidney function"
              ],
              "rowHead": true,
              "rows": [
                [
                  "Paracetamol",
                  "Usual dose. Space IV doses at least `6 h` apart when impairment is severe."
                ],
                [
                  "NSAIDs",
                  "Avoid."
                ],
                [
                  "Tramadol",
                  "Reduce and space doses. Clearance below `30 mL/min` — every `12 h`, maximum `200 mg` daily."
                ],
                [
                  "Morphine",
                  "Avoid or markedly reduce. Morphine-6-glucuronide accumulates, causing delayed prolonged sedation and slow breathing."
                ],
                [
                  "Oxycodone",
                  "Reduce and space doses. Accumulates in severe impairment."
                ],
                [
                  "Fentanyl",
                  "Preferred in small IV increments. No active metabolites."
                ],
                [
                  "Pethidine",
                  "Avoid: its metabolite norpethidine causes seizures."
                ]
              ]
            }
          ]
        },
        {
          "t": "h",
          "text": "Titrate one IV opioid"
        },
        {
          "t": "table",
          "head": [
            "IV opioid",
            "Morphine",
            "Fentanyl"
          ],
          "rowHead": true,
          "rows": [
            [
              "Dose",
              "`1–2 mg` every `5–10 min` (`0.5–1 mg` in older patients)",
              "`10–25 mcg` every `5 min`"
            ],
            [
              "PACU total — stop and call at about",
              "`0.1 mg/kg` (`7 mg` for `70 kg`, less if older or frail)",
              "`1 mcg/kg`"
            ],
            [
              "Peak effect",
              "`15–20 min`",
              "`3–5 min`"
            ],
            [
              "Lasts",
              "`3–4 h`",
              "`30–60 min`"
            ],
            [
              "Good for",
              "Lasting relief before the ward",
              "Fast relief of severe pain, including in kidney impairment"
            ]
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Stop and call the primary anaesthetist",
          "items": [
            "Stop for drowsiness, fewer than `10 breaths/min` or the total above. Never shorten intervals. Doses accumulate with age, renal impairment or sleep apnoea.",
            "Observe at least `20–30 min` after the last dose. For [opioid overdose](#/crisis/opioid-overdose) support breathing immediately."
          ]
        },
        {
          "t": "p",
          "text": "Titrate before [patient-controlled analgesia (PCA)](#/learn/pacu/pca-opioids). Once eating, continue regular non-opioids and use immediate-release oral opioid only as needed."
        },
        {
          "t": "scenario",
          "id": "pacu-pain-ponv"
        },
        {
          "t": "h",
          "text": "Acute pain service (APS)"
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "At NTFGH",
          "items": [
            "Cover a full week. Round with the consultant and pain nurses on weekdays. Round alone at weekends then report to the duty operating theatre specialist.",
            "Notify your consultant of every referral, including uncontrolled ward pain. Update the list with pain nurses on theatre arrivals and APS discharge. Refill prescribed infusions. Only the APS consultant approves changes to settings or technique."
          ]
        },
        {
          "t": "p",
          "text": "Check Epic for anticoagulants, observations and previous plans. Review side effects, function, PCA use, catheter site, cold levels and strength. Agree next steps, record in Epic and brief the ward nurse."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Call now, even between rounds",
          "items": [
            "Escalate reduced responsiveness, slow breathing, persistent hypotension, new back pain, leg weakness or a rising block immediately.",
            "Weak hands, breathlessness or speech difficulty suggest [high block](#/crisis/high-spinal). Tingling lips, metallic taste, ringing ears, confusion, fits or arrhythmia suggest [toxicity](#/crisis/last)."
          ]
        },
        {
          "t": "check",
          "id": "pain-aps-handover-check",
          "title": "Handing over to the next APS MO",
          "items": [
            "Every patient on the list: ward and bed, operation, day number",
            "Technique: PCA, epidural, nerve catheter, single shot, intrathecal morphine",
            "Drug, strength and rate in each pump, and when a syringe is due",
            "When each catheter comes out, and the anticoagulant timing for it",
            "Problems so far and what was done: poor block, low blood pressure, sedation, nausea",
            "Referrals waiting, and patients to see again",
            "Who steps down to oral pain relief next"
          ]
        },
        {
          "t": "quiz",
          "id": "pacu-analgesics-review",
          "items": [
            {
              "q": "Pain persists but breathing slows to `9 breaths/min`. What now?",
              "options": [
                "Stop opioid and call",
                "Repeat morphine",
                "Switch opioid"
              ],
              "answer": 0,
              "explain": "Breathing takes priority."
            },
            {
              "q": "New leg weakness during an epidural at weekends. Who needs to know?",
              "options": [
                "Monday team",
                "APS consultant immediately",
                "Next shift"
              ],
              "answer": 1,
              "explain": "Stop the infusion. Suspect haematoma."
            }
          ]
        }
      ]
    },
    {
      "id": "pca-opioids",
      "title": "PCA and opioid-tolerant patients",
      "level": "core",
      "summary": "Check the pump, recognise sedation and cover baseline opioid needs.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Only the patient presses for patient-controlled analgesia (PCA). Exclude anyone unable to understand or press independently.",
            "The acute pain service (APS) or consultant prescribes pump settings.",
            "Watch for falling asleep mid-sentence. Oxygen can mask slow breathing.",
            "Verify regular opioid doses and plan extra surgical analgesia with APS."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "At NTFGH",
          "items": [
            "At premed explain PCA use, nausea, vomiting, giddiness, itch, sedation, slow breathing and oxygen needs."
          ]
        },
        {
          "t": "details",
          "title": "Explaining the handset",
          "blocks": [
            {
              "t": "script",
              "title": "Explaining PCA to a patient",
              "lines": [
                "“When pain starts, press once. The pump gives a little strong painkiller through your drip. It works within minutes.”",
                "“Press too soon and the safety lock holds back the next dose.”",
                "Press before things that hurt, like moving, coughing or physiotherapy.",
                "Only you press it: not your family, not the nurses. If you're too sleepy to press, you don't need more.",
                "It can make you sick, itchy, giddy or sleepy. Tell the nurse and we'll treat it. It can slow your breathing, so you'll have oxygen and regular checks.",
                "The aim is that you can breathe deeply, cough and move, not that the pain is zero."
              ]
            }
          ]
        },
        {
          "t": "table",
          "head": [
            "Drug",
            "Bolus",
            "Lockout",
            "Background"
          ],
          "rowHead": true,
          "caption": "Common intravenous (IV) starting settings",
          "rows": [
            [
              "Morphine",
              "`1 mg`",
              "`5 min`",
              "None"
            ],
            [
              "Fentanyl",
              "`10–20 mcg`",
              "`5 min`",
              "None"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**Extra opioids or sedatives** by any route require APS consultant prescription.",
            "**Always prescribe** as-needed naloxone and antiemetic.",
            "**Constipation** is common. Prescribe regular laxatives with regular opioids unless contraindicated.",
            "**Two people** verify syringe drug, strength and pump settings against prescription at setup and every change.",
            "**Dedicated line or one-way valve** prevents backflow and sudden delivery of accumulated doses.",
            "**Renal impairment** — APS usually prefers fentanyl."
          ]
        },
        {
          "t": "p",
          "text": "Nurses record pain, sedation, respiratory rate and saturation regularly, often hourly initially. Saturation falls late and supplemental oxygen can mask rising carbon dioxide."
        },
        {
          "t": "table",
          "head": [
            "Score",
            "Patient",
            "Action"
          ],
          "caption": "A common sedation score",
          "rows": [
            [
              "S",
              "Normal sleep, easy to rouse",
              "Continue"
            ],
            [
              "0",
              "Awake and alert",
              "Continue"
            ],
            [
              "1",
              "Mildly drowsy, easy to rouse",
              "Continue. Watch closely"
            ],
            [
              "2",
              "Rousable but falls asleep mid-sentence",
              "Stop PCA and act below"
            ],
            [
              "3",
              "Hard to rouse",
              "Emergency help and overdose card"
            ]
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Suspected overdose",
          "items": [
            "Stop PCA, remove handset, give oxygen, stay and call a senior at score `2` or below `10 breaths/min`.",
            "Score `3` or below `8 breaths/min` needs immediate help, airway support and [emergency naloxone](#/crisis/opioid-overdose). Ventilate for apnoea and start resuscitation if pulseless.",
            "Monitor at least `2 h` after the last dose. Sedation can return."
          ]
        },
        {
          "t": "crisis",
          "id": "opioid-overdose"
        },
        {
          "t": "scenario",
          "id": "pacu-drowsy"
        },
        {
          "t": "details",
          "title": "Pain despite PCA",
          "blocks": [
            {
              "t": "steps",
              "items": [
                "**Examine** for bleeding, tight cast, bladder distension or compartment syndrome. Alert surgeons for disproportionate pain.",
                "**Check** connections, cannula patency, remaining drug and settings against prescription.",
                "**Compare total and successful presses**. Many attempts, few doses suggest uncontrolled pain, small bolus or misunderstood lockout.",
                "**Few attempts** suggest fear, nausea or misunderstanding. Explain again.",
                "**Add missing basics** — regular paracetamol and NSAID if safe.",
                "**Discuss** loading dose, larger bolus or alternative technique with APS consultant. Never adjust independently."
              ]
            }
          ]
        },
        {
          "t": "p",
          "text": "**Stopping** (often day `1–3`) when eating, drinking and needing few doses. Chart regular oral analgesia and as-needed oral oxycodone before stopping PCA, avoiding late-night changes."
        },
        {
          "t": "h",
          "text": "Regular opioid use"
        },
        {
          "t": "p",
          "text": "Record dose, route, last dose and patch details. Verify with records or prescriber. Ask what worked before. Refer to APS."
        },
        {
          "t": "table",
          "head": [
            "Drug",
            "Around surgery"
          ],
          "rowHead": true,
          "caption": "Their usual drugs",
          "rows": [
            [
              "Oral oxycodone, morphine, tramadol",
              "Continue including surgery morning. APS converts to IV for prolonged fasting."
            ],
            [
              "Fentanyl patch",
              "Leave on and hand over. Keep forced-air warmers and heat pads away as heat increases absorption."
            ],
            [
              "Buprenorphine patch/tablet",
              "Usually maintain dose. Tight binding blunts other opioids. APS emphasises regional and non-opioid options, carefully titrating other opioids."
            ],
            [
              "Methadone",
              "Continue verified daily dose. Long acting, risks arrhythmia through QT prolongation. Review ECG and beware other QT-prolonging drugs including ondansetron and haloperidol."
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "APS may increase patient-controlled analgesia (PCA) bolus or replace missed oral doses with background infusion.",
            "Watch sedation as for anyone. Tolerance protects only partly, and needs fall as the surgical pain settles.",
            "**Withdrawal** — restlessness, yawning, sweating, rhinorrhoea, goosebumps, dilated pupils, tachycardia, diarrhoea, cramps. Check baseline dose given."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Treat dangerous sedation",
          "items": [
            "**Breathing** — titrate naloxone `20–40 mcg` IV to adequate ventilation. Large doses risk abrupt withdrawal, severe pain, vomiting and agitation.",
            "**Apnoea** — ventilate and give standard emergency naloxone. Buprenorphine may require much more. Call for help."
          ]
        },
        {
          "t": "drug",
          "id": "naloxone"
        },
        {
          "t": "h",
          "text": "Going home"
        },
        {
          "t": "list",
          "items": [
            "**Taper** extra opioid over days to baseline with clear end date. Write for usual prescriber and give only a short supply.",
            "**Never discharge** on slow-release opioids started for acute pain."
          ]
        },
        {
          "t": "quiz",
          "id": "pacu-pca-opioids-review",
          "items": [
            {
              "q": "A relative presses while the patient sleeps. What next?",
              "options": [
                "Stop them and assess sedation",
                "Allow occasional presses",
                "Shorten lockout"
              ],
              "answer": 0,
              "explain": "Proxy dosing risks overdose."
            },
            {
              "q": "Does maintenance methadone cover surgery?",
              "options": [
                "Yes",
                "Plan additional analgesia",
                "Stop it for surgery"
              ],
              "answer": 1,
              "explain": "Baseline treatment prevents withdrawal."
            }
          ]
        }
      ]
    },
    {
      "id": "regional-pain",
      "title": "Epidurals, nerve blocks and PDPH",
      "level": "beyond",
      "summary": "Review block recovery and recognise urgent neurological complications.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Ask the acute pain service (APS) consultant before any epidural bolus or rate change.",
            "Compare sensation on both sides and document leg strength, site, pump and observations.",
            "Report every suspected post-dural puncture headache (PDPH) to the APS consultant today."
          ]
        },
        {
          "t": "check",
          "id": "pain-aps-after-block-check",
          "title": "After every block or spinal",
          "items": [
            "Procedure note: block, side, drug, dose and volume, any problems",
            "Epic instructions using `POSTPNBINSTR1` for nerve blocks or `POSTSPINAL` for spinals",
            "APS referral made",
            "Regular oral analgesia charted, with an opioid as needed",
            "Limb protection and rebound pain explained to the patient and the nurse",
            "The ward knows what to watch for and when to call"
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "At NTFGH",
          "items": [
            "Referral triggers next-day APS MO and pain nurse review of every single-shot block or spinal for resolution, analgesia and complications."
          ]
        },
        {
          "t": "p",
          "text": "Start tablets before sensation returns. Protect the arm in a sling, avoid heat and ice, assist walking and check pressure areas. Avoid driving or machinery until normal. Disproportionate pain needs urgent surgical review."
        },
        {
          "t": "details",
          "title": "Bromage score for leg strength",
          "blocks": [
            {
              "t": "list",
              "items": [
                "`0` — lifts the straight leg off the bed.",
                "`1` — bends the knee but cannot lift the straight leg.",
                "`2` — moves the ankle but cannot bend the knee.",
                "`3` — cannot move the leg or foot."
              ]
            }
          ]
        },
        {
          "t": "details",
          "title": "Expected recovery",
          "blocks": [
            {
              "t": "table",
              "head": [
                "Technique",
                "Usually wears off",
                "Worry if"
              ],
              "rowHead": true,
              "rows": [
                [
                  "Heavy bupivacaine spinal",
                  "Movement in `2–4 h`",
                  "Dense at `6 h` or recurrent"
                ],
                [
                  "Long-acting nerve block",
                  "`8–24 h`, longer with additives",
                  "Worse or persistent at `48 h`"
                ],
                [
                  "Catheter",
                  "Hours after stopping",
                  "Dense next day"
                ]
              ]
            }
          ]
        },
        {
          "t": "p",
          "text": "After spinal anaesthesia check blood pressure and bladder function. After intrathecal morphine monitor sedation and breathing for `24 h`, initially hourly."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Call your senior or the APS consultant now",
          "items": [
            "**Spinal or epidural** — new/severe back pain, spreading or recurrent weakness/numbness, bowel/bladder dysfunction. Suspect [haematoma or abscess](../../spinal/#cx-red-flags).",
            "**Local anaesthetic systemic toxicity (LAST)** — tingling lips, metallic taste, tinnitus, confusion, twitching, seizure, slow/irregular pulse. Stop infusion and summon help.",
            "**Timing** — usually minutes, up to about an hour after large-volume blocks or anytime during infusion.",
            "**Intrathecal morphine** — drowsiness or slow breathing even hours later.",
            "**Breathlessness** after supraclavicular or interscalene block. One-sided diaphragm weakness is common, almost universal after interscalene, poorly tolerated with obesity/lung disease."
          ]
        },
        {
          "t": "crisis",
          "id": "last"
        },
        {
          "t": "scenario",
          "id": "last-block"
        },
        {
          "t": "h",
          "text": "Epidural problems"
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Leg weakness that is new, dense or getting worse",
          "items": [
            "**Stop the infusion and call the APS consultant now.**",
            "Suspect haematoma or abscess, especially with dilute thoracic epidural. Recheck strength and sensation every `30 min`.",
            "**Urgent MRI and neurosurgical review** via consultant immediately for deterioration, back pain or bladder/bowel dysfunction.",
            "Otherwise arrange urgently if strength fails to improve clearly soon after stopping. Never wait overnight.",
            "**Haematoma needs surgery within hours**. Best recovery with decompression within about `6–8 h` of weakness onset.",
            "**Abscess** usually presents days later with fever, back pain, tenderness or pus at site, then weakness."
          ]
        },
        {
          "t": "crisis",
          "id": "high-spinal"
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Prevent wrong-route errors",
          "items": [
            "Clearly label port-free epidural lines. Only prescribed epidural solutions. Never give IV drugs epidurally or epidural solutions IV."
          ]
        },
        {
          "t": "details",
          "title": "Checking the catheter",
          "blocks": [
            {
              "t": "p",
              "text": "Map cold bilaterally. Check skin mark, dressing and delivery. If patchy, provide analgesia and call APS. Cover disconnected ends with sterile gauze. Never reconnect."
            },
            {
              "t": "p",
              "text": "For hypotension assess block height, bleeding and sepsis. Call for help. Stop infusion for high block or opioid depression and support breathing."
            }
          ]
        },
        {
          "t": "details",
          "title": "Removing a catheter",
          "blocks": [
            {
              "t": "p",
              "text": "Agree analgesia and [neuraxial anticoagulant intervals](../../spinal/#tq-anticoag) for removal and restart with APS. Check last dose, regimen and renal function. Apply insertion precautions."
            },
            {
              "t": "steps",
              "items": [
                "**Low molecular weight heparin (LMWH)** — before removal wait ≥ `12 h` after a prophylactic dose or ≥ `24 h` after a treatment dose. Renal impairment may require longer.",
                "**Restart LMWH** ≥ `4 h` after removal and only when safe after surgery. Avoid treatment doses with a catheter in place.",
                "**Prepare** — stop infusion, explain. Curl patient sitting or side-lying to open vertebral spaces.",
                "**Remove** — clean hands, gloves, dressing off. Pull gently and steadily. Resistance? Stop, curl further and retry.",
                "**Still stuck?** Call consultant. Force can break the catheter.",
                "**Show nurse** intact marked tip. Report missing tip to consultant.",
                "**Dress** and document time, tip and site. Continue leg checks `24 h` as removal also risks haematoma."
              ]
            }
          ]
        },
        {
          "t": "h",
          "text": "Headache after spinal or dural puncture"
        },
        {
          "t": "p",
          "text": "PDPH typically worsens upright and eases lying down. Ask about neck pain, nausea and hearing changes. Explain and document findings."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Call senior now for any red flag",
          "items": [
            "Fever with stiff neck, or back pain with leg weakness or numbness (see above).",
            "Confusion, drowsiness, seizure, focal weakness or numbness, sudden worst-ever or non-postural headache, or high BP after childbirth (pre-eclampsia)."
          ]
        },
        {
          "t": "p",
          "text": "Offer oral fluids, regular paracetamol, anti-inflammatory treatment if safe and an antiemetic. Lie flat for relief and mobilise as able."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Early consultant review for severe symptoms",
          "items": [
            "Consider a patch if severe, bedbound, unimproved after `24–48 h`, or with double vision or hearing loss.",
            "Only the consultant decides and performs the epidural blood patch."
          ]
        },
        {
          "t": "quiz",
          "id": "pacu-regional-pain-review",
          "items": [
            {
              "q": "New leg weakness during an epidural. First action?",
              "options": [
                "Stop infusion and call APS",
                "Reassess tomorrow",
                "Increase rate"
              ],
              "answer": 0,
              "explain": "Compression needs urgent assessment."
            },
            {
              "q": "Which headache fits PDPH?",
              "options": [
                "Sudden worst ever",
                "Worse upright after spinal",
                "Fever with confusion"
              ],
              "answer": 1,
              "explain": "Lying down typically helps."
            }
          ]
        }
      ]
    }
  ]
};
