export default {
  "id": "pacu",
  "title": "PACU and acute pain",
  "group": "workflow",
  "summary": "Review patients in PACU, manage pain and PONV and assess fitness for discharge.",
  "topics": [
    {
      "id": "pacu-job",
      "title": "PACU duties, discharge and day surgery",
      "level": "core",
      "summary": "Know whom to review, when to call and who can discharge each patient.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "**Be physically present in PACU** from 8.30 am to 5.30 pm.",
            "**See the patient immediately** whenever a nurse calls. Never prescribe over the phone without seeing the patient.",
            "**Before giving any drug**, check allergies, notes and the anaesthetic chart to avoid duplicate doses.",
            "Call the primary anaesthetist for persistent or severe problems. A senior decides on HD or ICU admission."
          ]
        },
        {
          "t": "h",
          "text": "PACU cover"
        },
        {
          "t": "list",
          "items": [
            "The APN is usually around to teach, assist and relieve you.",
            "For an **urgent break**, first inform the APN and OTC (OT coordinator, the consultant running OT)."
          ]
        },
        {
          "t": "check",
          "id": "pacu-job-check",
          "title": "At the start of the day",
          "items": [
            "Locate the arrest trolley and defibrillator.",
            "Locate the difficult airway trolley and self-inflating bag.",
            "Check that suction works at each bed.",
            "Find out where naloxone and other PACU drugs are kept.",
            "Review the nurse-led discharge criteria.",
            "Locate the glucometer and bladder scanner.",
            "Check how to contact the OTC and the anaesthetist in each OT."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Falling SpO2 or minimal respiratory effort",
          "items": [
            "Call for help immediately. Apply jaw thrust and start bag-mask ventilation with O2 at once."
          ]
        },
        {
          "t": "p",
          "text": "Start with the nurse in charge. Take [handover](#/learn/maintenance/handover) from the primary anaesthetic team for every arrival. Oversee monitoring after GA, RA or sedation."
        },
        {
          "t": "steps",
          "items": [
            "Assess airway, breathing and circulation. Check SpO2, RR, HR, BP, temperature, conscious level and pain.",
            "Review comorbidities, intraoperative events and all drug doses and timings, including opioids, paracetamol, antiemetics, reversal, blocks and spinals.",
            "Treat [pain](#/learn/pacu/analgesics), [PONV](#/learn/pacu/ponv) or [other problems](#/learn/pacu/pacu-problems) and reassess. If concerned or the patient fails to improve, call the primary anaesthetist or OTC.",
            "Document findings, drugs, doses and times."
          ]
        },
        {
          "t": "p",
          "text": "At 5.30 pm, hand over all remaining patients to the on-call team. Mention any events, concerns and outstanding tasks."
        },
        {
          "t": "h",
          "text": "Who can discharge the patient?"
        },
        {
          "t": "p",
          "text": "Check the [ASA status](#/learn/preop/investigations-asa) and confirm whether the patient had MAC."
        },
        {
          "t": "table",
          "head": [
            "Route",
            "Patients",
            "Who decides"
          ],
          "rowHead": true,
          "rows": [
            [
              "Fast track",
              "Cataract surgery or pain interventions under MAC without any sedation. Observe `15 min` and meet the PADS criteria",
              "The nurse judges suitability, as the anaesthetist directs"
            ],
            [
              "Nurse-led",
              "ASA I–II, or ASA III eye surgery under MAC (not GA) at the primary anaesthetist’s discretion. Elective or emergency; MAC, RA or GA; inpatient, SDA or day surgery",
              "Primary anaesthetist or PACU MO orders it. PACU nurse discharges when PADS is met"
            ],
            [
              "Doctor or APN",
              "Not suitable for nurse-led discharge, including planned nurse-led patients with complications",
              "PACU doctor or PACU APN"
            ],
            [
              "HD or ICU",
              "Closer monitoring",
              "A senior decides. The primary anaesthetic MO escorts the patient"
            ]
          ]
        },
        {
          "t": "h",
          "text": "Exclusions from nurse-led discharge"
        },
        {
          "t": "list",
          "items": [
            "ASA III and above, except ASA III eye surgery under MAC",
            "Whatever the ASA: brain neurosurgery or C1–C6 cervical surgery",
            "Confirmed OSA or a difficult airway",
            "BMI above `35` with STOP-BANG `4` or more",
            "Normal BMI with STOP-BANG `5` or more",
            "Going to HD after surgery",
            "A significant surgical or anaesthetic event in OT, when the primary team opts against nurse discharge",
            "Nose, mouth, throat, front-of-neck or chest surgery. Wisdom tooth extraction and thoracic spine surgery are exceptions",
            "Refer to the full list in PACU if unsure."
          ]
        },
        {
          "t": "p",
          "text": "At NTFGH, a planned nurse-led patient goes to the PACU doctor or APN after complications such as `3` or more doses of vasopressor or inotrope, antihypertensive or IV opioid, an arrhythmia needing treatment or delirium."
        },
        {
          "t": "check",
          "id": "pacu-discharge-check-pads",
          "title": "Before a patient leaves PACU (NTFGH)",
          "items": [
            "Observe at least `30 min`, or `15 min` if fast-tracked. The anaesthetist may extend the stay.",
            "Also observe `30 min` after an IV opioid bolus, `15 min` after a non-opioid IV analgesic bolus and `30 min` after the last IV sedation dose.",
            "Check the patient is oriented as at baseline, not distressed or delirious, answers appropriately and protects the airway.",
            "SpO2 is above `94%` on air or O2 (home oxygen users: match their home flow and SpO2).",
            "Going out on air: stop O2 and keep SpO2 above `94%` for at least `15 min`. Going out on O2: get a doctor’s approval and continue it in transfer.",
            "Check that BP and HR are stable and close to pre-op values.",
            "Control pain and nausea to the patient’s satisfaction. They can breathe deeply and cough.",
            "After active warming, take the temperature within `15 min` before discharge: `36.0–37.5 °C` or the pre-op baseline.",
            "Dressing dry and intact, drains patent. Report excess drainage, redness or swelling to the surgeon.",
            "With a urinary catheter, output is at least `30 mL/h` (`0.5–1 mL/kg/h`) or the anaesthetist’s target. Not applicable with bladder irrigation.",
            "After a spinal with no significant pain needs: block regressed to at least T10, stable circulation (head up without a significant BP drop, unless contraindicated) and airway protected. The anaesthetist has the final say.",
            "Agree the epidural level with the anaesthetist. Sling after a brachial plexus block; crutches and no weight bearing after femoral, popliteal, sciatic or ankle blocks.",
            "Confirm PADS is at least `15` of `18`, with no item scoring `0`.",
            "Flush the IV cannula. Prescribe ward analgesia, antiemetics, fluids and O2.",
            "Complete the PACU discharge note and check the records."
          ]
        },
        {
          "t": "tool",
          "id": "pads"
        },
        {
          "t": "h",
          "text": "Reassess before discharge and after any change"
        },
        {
          "t": "list",
          "items": [
            "Review the patient again after syncope on sitting up, fresh bleeding or new pain.",
            "**Naloxone** wears off in `30–60 min`, before morphine. Sedation may recur.",
            "Observe ≥ `4 h` after the last naloxone dose, longer for intrathecal or sustained-release opioids. The primary anaesthetist decides timing and destination."
          ]
        },
        {
          "t": "scenario",
          "id": "pacu-discharge"
        },
        {
          "t": "p",
          "text": "Stay in PACU and complete the discharge note even for HD. Your senior may arrange ward VitalScout monitoring for patients with OSA on opioids."
        },
        {
          "t": "h",
          "text": "Day surgery"
        },
        {
          "t": "p",
          "text": "Choose stable patients with low bleeding risk, early oral intake and phone access. Give clear instructions. For [OSA](#/learn/patients/obesity-osa), discuss home respiratory support and opioid needs with your consultant."
        },
        {
          "t": "p",
          "text": "Before discharge home, confirm the patient is oriented, walks steadily and has a dry wound. Check that oral analgesics control pain and nausea is minimal. Check voiding after spinal anaesthesia or hernia, anal or urological surgery."
        },
        {
          "t": "list",
          "items": [
            "After a **spinal**, confirm normal sensation and power, steady gait and voiding. Bladder function returns last. Scan if full and uncomfortable before discharge.",
            "For a **numb limb**, discharge only with protection (sling or crutches) and [post-block instructions](#/learn/pacu/regional-pain). Avoid driving until function is normal."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "No escort after GA or sedation",
          "items": [
            "Never discharge the patient alone, even by taxi. Admit and inform the nurses, surgeon and primary anaesthetist.",
            "Advise against driving, machinery, alcohol and major decisions for `24 h`."
          ]
        },
        {
          "t": "p",
          "text": "Arrange adult supervision for `24 h`. Advise patients to seek help for soaked dressings, uncontrolled pain, persistent vomiting, urinary retention or fever. Tell them to call an ambulance for chest pain or dyspnoea."
        },
        {
          "t": "quiz",
          "id": "pacu-pacu-job-review",
          "items": [
            {
              "id": "fast-track-pads",
              "q": "A patient had cataract surgery under MAC without any sedation. When can they leave on the fast track?",
              "options": [
                "After `15 min`, if PADS criteria are met and the nurse judges them suitable as the anaesthetist directs",
                "Immediately on arrival",
                "Only after `30 min` and a doctor’s review"
              ],
              "answer": 0,
              "explain": "NTFGH fast track covers cataract surgery and pain interventions under MAC without any sedation, after `15 min` of observation."
            },
            {
              "q": "After a spinal, your patient walks steadily but has discomfort and cannot void. What next?",
              "options": [
                "Send home",
                "Scan the bladder",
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
      "title": "PONV",
      "level": "core",
      "summary": "Assess risk before surgery and check the anaesthetic chart before treating PONV.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Use the **Apfel score** to assess PONV risk.",
            "Give **prophylaxis in OT** with at least two drug classes for most adults at risk.",
            "For **rescue**, choose a different class. Check the cause and review the cautions below first.",
            "**Protect the airway** immediately if a drowsy patient vomits."
          ]
        },
        {
          "t": "tool",
          "id": "apfel"
        },
        {
          "t": "list",
          "items": [
            "Give **one point** each for female sex, non-smoking, previous PONV or motion-induced nausea or vomiting, and postoperative opioid use.",
            "**Scores** of `0–4` correspond to approximate risks of `10%, 20%, 40%, 60%, 80%` respectively.",
            "**Additional risks** include laparoscopy, gynaecological surgery, prolonged anaesthesia, volatile agents and N2O."
          ]
        },
        {
          "t": "h",
          "text": "IV prophylaxis in OT"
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
              "After induction"
            ]
          ]
        },
        {
          "t": "h",
          "text": "At NTFGH"
        },
        {
          "t": "list",
          "items": [
            "Antiemetics are in the top drawer. Use dexamethasone (`4 mg/mL`) and metoclopramide (`5 mg/mL`) neat. Clarify “dual antiemetics” at handover.",
            "For higher-risk patients, your consultant may add a third agent or use propofol TIVA to avoid volatile agents.",
            "With SGLT2 inhibitors, avoid dexamethasone and use another class.",
            "You can also avoid N2O and reduce opioid requirements with blocks or LA."
          ]
        },
        {
          "t": "h",
          "text": "Rescue in PACU"
        },
        {
          "t": "steps",
          "items": [
            {
              "title": "Protect the airway.",
              "text": "If drowsy and vomiting, turn the patient lateral, suction and give O2. Call immediately for a threatened airway."
            },
            "Check BP and SpO2. Sudden nausea may indicate hypotension, especially after a spinal.",
            "Check for pain, opioids, anxiety, swallowed blood after nasal, oral or pharyngeal surgery and gastric insufflation during mask ventilation.",
            {
              "title": "Review the anaesthetic chart.",
              "text": "Check which antiemetics were given and when."
            },
            {
              "title": "Choose a different class.",
              "text": "Give the rescue drug slowly as below."
            },
            "If **vomiting persists**, inform the primary anaesthetist."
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
              "A weak antiemetic, better as premedication. Dystonia and restlessness, especially in young women. Avoid in bowel obstruction"
            ],
            [
              "Haloperidol",
              "`0.5–1 mg` IV",
              "Only if your senior asks for it. Check the ECG first and avoid if the QT is long, especially after ondansetron. It is not in the NTFGH PONV guideline"
            ],
            [
              "Ondansetron",
              "`4 mg` IV",
              "Only if none was given in the past `6 h`"
            ]
          ],
          "caption": "Choose a class not already given, especially within `6 h` of that dose. Never repeat dexamethasone for rescue."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Parkinson’s disease or Lewy body dementia",
          "items": [
            "Never give metoclopramide, haloperidol or prochlorperazine. Dopamine blockade can cause severe rigidity and confusion.",
            "Give Parkinson’s medications on time. Use ondansetron unless the patient takes apomorphine.",
            "Avoid ondansetron with **apomorphine** as severe hypotension may occur. Ask your senior."
          ]
        },
        {
          "t": "h",
          "text": "Treat the cause"
        },
        {
          "t": "list",
          "items": [
            "Give a fluid bolus for hypovolaemia or hypotension, analgesia for pain and O2 for low SpO2.",
            "Plan ward antiemetics from different classes."
          ]
        },
        {
          "t": "details",
          "title": "IV doses",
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
              "q": "A `35`-year-old non-smoker gets nauseated on car journeys. She is having a laparoscopic cholecystectomy and will need postoperative opioids. What is her simplified Apfel score?",
              "options": [
                "`1`",
                "`2`",
                "`3`",
                "`4`"
              ],
              "answer": 3,
              "explain": "Female sex, non-smoking, motion-induced nausea and postoperative opioids give `4` points and a risk of about `80%`. Your consultant will plan several antiemetics and may opt for TIVA."
            },
            {
              "q": "After TURP under spinal anaesthesia, a patient in PACU becomes pale and suddenly complains of nausea. What should you check first?",
              "options": [
                "Give ondansetron without further checks",
                "His BP",
                "His temperature",
                "When he last ate"
              ],
              "answer": 1,
              "explain": "Sudden nausea may indicate hypotension. Lie the patient flat and give fluids and a vasopressor as directed by the primary anaesthetist. Nausea usually settles."
            },
            {
              "q": "Vomiting persists despite dexamethasone `8 mg` and ondansetron `4 mg` in OT `40 min` ago. BP and SpO2 are normal and pain is controlled. Which rescue drug?",
              "options": [
                "Ondansetron `4 mg` IV",
                "Dexamethasone `8 mg` IV",
                "Metoclopramide `10 mg` IV slowly",
                "Nothing more can be given"
              ],
              "answer": 2,
              "explain": "Choose a different class. Repeating ondansetron within `6 h` adds little and dexamethasone acts too slowly for rescue."
            },
            {
              "q": "Which antiemetic is suitable for a patient with Parkinson’s disease who is not on apomorphine?",
              "options": [
                "Metoclopramide",
                "Haloperidol",
                "Ondansetron",
                "Prochlorperazine"
              ],
              "answer": 2,
              "explain": "Metoclopramide, haloperidol and prochlorperazine block dopamine and worsen Parkinson’s disease. Ondansetron avoids dopamine blockade. Avoid it with apomorphine and ask your senior."
            }
          ]
        }
      ]
    },
    {
      "id": "pacu-problems",
      "title": "Other PACU problems",
      "level": "core",
      "summary": "Assess changes in respiration, conscious level, haemodynamics and temperature in PACU.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "**See the patient immediately.** Check ABC and give O2. Call early, compare observations with baseline and review the chart.",
            "Assume **hypotension with tachycardia** is due to bleeding until proven otherwise.",
            "**Agitation** can signal hypoxia. Never sedate first.",
            "For **neck swelling with dyspnoea** after neck surgery, call the surgeon and your consultant immediately. Bring the difficult airway trolley."
          ]
        },
        {
          "t": "h",
          "text": "Desaturation"
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Supplemental O2 can mask hypoventilation",
          "items": [
            "SpO2 may remain normal despite rising CO2. Count the RR and check how easily you can rouse the patient."
          ]
        },
        {
          "t": "list",
          "items": [
            "For **obstruction** (snoring, paradoxical chest movement), apply jaw thrust and chin lift. Sit the patient up and use an oral airway if tolerated.",
            "Ask your consultant about a nasal airway unless the patient had nasal or skull base surgery. For OSA, use the patient’s own CPAP machine.",
            "For **opioid excess** (bradypnoea, pinpoint pupils), call for help, stop opioids, rouse the patient, open the airway and give O2. Bag-mask ventilate immediately for apnoea or very slow breathing.",
            "For **bradypnoea** after opioid boluses (not PCA or epidural), titrate naloxone `40 mcg` IV every `2 min` until the patient rouses and ventilates effectively. For **apnoea**, ventilate and give `400 mcg` IV immediately. Watch for recurrent sedation.",
            "**On PCA**, follow the [PCA rescue](#/learn/pacu/pca-opioids): `100 mcg` every `5 min`. **After epidural opioid**, give `40 mcg` IV, repeated as needed.",
            "With **residual NMB**, patients may be awake but frightened with shallow jerky breaths, poor grip or weak head lift. Sit them up, give O2, reassure and bag-mask ventilate if needed.",
            "Check TOFR with [quantitative monitoring](#/learn/maintenance/nmb-reversal). The primary anaesthetist decides on further reversal.",
            "For **atelectasis**, sit the patient up and encourage deep breathing and coughing.",
            "Call for help for laryngospasm, stridor (noisy inspiration), bronchospasm (wheeze), aspiration, pulmonary oedema, embolism or pneumothorax. Suspect pneumothorax after central line insertion or a block near the pleura."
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
          "title": "Possible stroke",
          "text": "New weakness, facial droop or dysarthria may indicate **stroke**. Inform a senior immediately."
        },
        {
          "t": "p",
          "text": "**Before diagnosing delirium or emergence agitation.** **Before sedation**, exclude hypoxia, hypercapnia, hypoglycaemia, pain and bladder distension (scan the bladder). Discuss with the primary anaesthetist."
        },
        {
          "t": "list",
          "items": [
            "Check **glucose** in all patients with DM or delayed emergence.",
            "**Also check** for hypotension, hypothermia, opioids, benzodiazepines, atropine, hyoscine and residual NMB.",
            "After **transurethral resection or hysteroscopy**, absorption of irrigation fluid may cause hyponatraemia. Check sodium on a blood gas and inform a senior."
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
          "text": "BP and HR"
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
              "Hypotension",
              "Bleeding, hypovolaemia, spinal or epidural anaesthesia, drugs, sepsis, anaphylaxis or cardiac causes",
              "Lie the patient flat, raise the legs and give O2. For likely hypovolaemia, give `250 mL` fluid unless in heart failure or fluid overload. Check drains, wound and chart. Inform the primary anaesthetist"
            ],
            [
              "Hypertension",
              "Pain, bladder distension, hypercapnia, hypoxia, hypothermia or missed antihypertensives",
              "Treat the cause and recheck. If BP remains above about `180/110 mmHg` or symptoms occur, call the primary anaesthetist for advice on labetalol or hydralazine"
            ],
            [
              "Tachycardia",
              "Pain, bleeding, fever, sepsis, hypoxia, AF or atropine",
              "Treat the cause. Obtain a 12-lead ECG if new or irregular. Inform the primary anaesthetist"
            ],
            [
              "Bradycardia",
              "Hypoxia (bradycardia is a late, ominous sign), opioids, neostigmine, beta-blockers, high spinal or vomiting",
              "Check airway, oxygenation and BP first. Call for help if hypotensive or unwell. Give atropine or glycopyrrolate as directed by the anaesthetist"
            ]
          ]
        },
        {
          "t": "h",
          "text": "Hypothermia and shivering"
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Rigors with fever or during or after transfusion",
          "items": [
            "**Stop any transfusion immediately**. Maintain IV access with saline.",
            "Check ABC and match the patient’s details against the unit. Call the primary anaesthetist and blood bank."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Hypothermia** below `36 °C` increases bleeding, wound infection, discomfort and delayed emergence. Use forced-air warming, warm blankets and warmed fluids.",
            "**Shivering** increases O2 consumption. Give O2.",
            "If shivering **persists despite warming**, give pethidine `12.5–25 mg` IV once (lower dose in the elderly). Repeat once if needed.",
            "**Never combine pethidine** with MAO inhibitors or linezolid. Avoid it in renal failure."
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
              "q": "A `68`-year-old man is restless after cholecystectomy and keeps removing his mask. SpO2 is `89%`. The nurse asks for midazolam. What would you do first?",
              "options": [
                "Midazolam `1 mg` IV",
                "Open the airway and give O2, then check breathing, glucose and bladder distension",
                "Haloperidol `1 mg` IV",
                "Restrain his arms"
              ],
              "answer": 1,
              "explain": "Hypoxia alone can cause agitation. Correct it and investigate. Sedation risks apnoea."
            },
            {
              "q": "`10 min` after neostigmine, a woman is awake but frightened, breathing shallowly and jerkily. She cannot lift her head. What is the likely cause?",
              "options": [
                "Opioid excess",
                "Residual NMB",
                "Anxiety",
                "Asthma"
              ],
              "answer": 1,
              "explain": "Suspect residual NMB in an awake, weak patient with shallow breathing. Sit the patient up, give O2, reassure, check TOFR and alert the primary anaesthetist."
            },
            {
              "q": "`30 min` after laparoscopic hysterectomy, your patient is pale with BP `82/45` (preoperative `140/80`) and HR `118`. What would you do?",
              "options": [
                "Give ephedrine and recheck in an hour",
                "Assume bleeding. Lie her flat, give O2 and a fluid bolus, check drains and abdomen and alert the primary anaesthetist and surgeon",
                "Reassure her that this is anxiety",
                "Observe as this is normal after anaesthesia"
              ],
              "answer": 1,
              "explain": "Assume postoperative hypotension with tachycardia is due to bleeding until proven otherwise. Resuscitate and call for help."
            }
          ]
        }
      ]
    },
    {
      "id": "analgesics",
      "title": "Postoperative analgesia and APS",
      "level": "core",
      "summary": "Plan analgesia in PACU and follow up on APS rounds.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Aim for an alert patient who can breathe deeply, cough and move.",
            "Check the chart for all drugs, routes, doses, timings and blocks before prescribing.",
            "Reassess pain, sedation and breathing before each IV opioid dose."
          ]
        },
        {
          "t": "p",
          "text": "Ask about pain location and score (`0–10`) at rest and on movement. Reposition, warm and reassure. Scan for bladder distension."
        },
        {
          "t": "h",
          "text": "Pain at an unexpected site, out of proportion or worsening despite opioids"
        },
        {
          "t": "list",
          "items": [
            "Examine before redosing. Inform the primary anaesthetist and surgeon.",
            "Check for bleeding, a tight cast, compartment syndrome, bladder distension, a leak or perforation. Suspect AMI with chest pain."
          ]
        },
        {
          "t": "h",
          "text": "Analgesia in PACU"
        },
        {
          "t": "list",
          "items": [
            "Start regular oral paracetamol. Include combination tablets and ward doses in the total. Allow `6 h` after any dose before giving IV paracetamol. Reduce the daily limit for low body weight, liver disease, malnutrition or heavy alcohol use.",
            "If safe, add one NSAID after checking for preoperative doses and confirming with the surgeon.",
            "Discuss LA infiltration or a [regional technique](#/learn/pacu/regional-pain). Report patchy blocks. After intrathecal morphine, check with the primary anaesthetist before giving any further opioid."
          ]
        },
        {
          "t": "h",
          "text": "When to avoid NSAIDs, including parecoxib"
        },
        {
          "t": "list",
          "items": [
            "Renal impairment, dehydration, hypovolaemia or major bleeding, particularly in patients on an ACE inhibitor, ARB or diuretic.",
            "Active peptic ulcer or GI bleeding.",
            "Coagulopathy, thrombocytopenia or surgery where bleeding would be disastrous. Check with the surgeon.",
            "Asthma exacerbated by aspirin or other NSAIDs. Most patients with asthma tolerate NSAIDs, so ask about previous use.",
            "Third trimester of pregnancy.",
            "Previous NSAID reaction, or sulphonamide allergy if parecoxib is planned.",
            "Also avoid COX-2 inhibitors such as parecoxib after CABG or in IHD, stroke or heart failure."
          ]
        },
        {
          "t": "details",
          "title": "Doses and renal impairment",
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
                "In renal impairment"
              ],
              "rowHead": true,
              "rows": [
                [
                  "Paracetamol",
                  "Give the usual dose. In severe impairment, space IV doses at least `6 h` apart."
                ],
                [
                  "NSAIDs",
                  "Avoid."
                ],
                [
                  "Tramadol",
                  "Reduce the dose and extend the interval. For CrCl below `30 mL/min`, give every `12 h` up to `200 mg` daily."
                ],
                [
                  "Morphine",
                  "Avoid or markedly reduce the dose. Morphine-6-glucuronide accumulates, causing delayed, prolonged sedation and respiratory depression."
                ],
                [
                  "Oxycodone",
                  "Reduce and space doses to avoid accumulation in severe impairment."
                ],
                [
                  "Fentanyl",
                  "Prefer small IV increments of fentanyl as it has no active metabolites."
                ],
                [
                  "Pethidine",
                  "Avoid pethidine as norpethidine can cause seizures."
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
              "Stop and call at a cumulative PACU dose of about",
              "`0.1 mg/kg` (`7 mg` for `70 kg`, less if older or frail)",
              "`1 mcg/kg`"
            ],
            [
              "Peak effect",
              "`15–20 min`",
              "`3–5 min`"
            ],
            [
              "Duration",
              "`3–4 h`",
              "`30–60 min`"
            ],
            [
              "Indication",
              "Longer analgesia before ward transfer",
              "Rapid relief of severe pain, including in renal impairment"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Never shorten intervals. Watch for accumulation in the elderly and in renal impairment or OSA. Stop and call the primary anaesthetist when you reach the cumulative dose above."
        },
        {
          "t": "p",
          "text": "Observe for at least `30 min` after the last IV opioid bolus."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Opioid overdose",
          "text": "Stop dosing and call the primary anaesthetist for drowsiness or RR below `10 breaths/min`. Support ventilation immediately for [opioid overdose](#/crisis/opioid-overdose)."
        },
        {
          "t": "p",
          "text": "Titrate before starting [PCA](#/learn/pacu/pca-opioids). Once the patient is eating, continue regular non-opioid analgesics and give immediate-release oral opioids only as needed."
        },
        {
          "t": "scenario",
          "id": "pacu-pain-ponv"
        },
        {
          "t": "h",
          "text": "APS rounds"
        },
        {
          "t": "h",
          "text": "At NTFGH"
        },
        {
          "t": "list",
          "items": [
            "APS cover runs for a full week. Round with the APS consultant and pain nurses on weekdays. On weekends, round on your own and report to the specialist on duty in OT.",
            "Inform the APS consultant of every referral, including uncontrolled ward pain. Update the list with the pain nurses as patients arrive from OT or leave APS care. Top up prescribed infusions. Only the APS consultant can approve changes to settings or technique."
          ]
        },
        {
          "t": "p",
          "text": "Review anticoagulants, observations and previous plans in Epic. Check side effects, function, PCA use, catheter site, sensory level to cold and power. Agree on a plan, document it in Epic and update the ward nurse."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Call now, even between rounds",
          "items": [
            "Call for help immediately for reduced responsiveness, bradypnoea, persistent hypotension, new back pain, leg weakness or a rising block.",
            "Weak hands, dyspnoea or difficulty speaking suggest a [high block](#/crisis/high-spinal). Perioral tingling, metallic taste, tinnitus, confusion, seizures or arrhythmia suggest [LAST](#/crisis/last)."
          ]
        },
        {
          "t": "check",
          "id": "pain-aps-handover-check",
          "title": "Handing over to the next APS MO",
          "items": [
            "For each patient, give the ward, bed, operation and postoperative day.",
            "Describe the technique (PCA, epidural, nerve catheter, single-shot block or intrathecal morphine).",
            "Give each pump’s drug, concentration, rate and next syringe change.",
            "Give the planned catheter removal time and anticoagulant timings.",
            "Note problems such as a patchy block, hypotension, sedation or nausea and how you managed them.",
            "Flag outstanding referrals and patients needing review.",
            "Identify patients ready to convert to oral analgesia."
          ]
        },
        {
          "t": "quiz",
          "id": "pacu-analgesics-review",
          "items": [
            {
              "q": "Pain persists but RR falls to `9 breaths/min`. What now?",
              "options": [
                "Stop the opioid and call for help",
                "Repeat morphine",
                "Change opioids"
              ],
              "answer": 0,
              "explain": "Ventilation takes priority."
            },
            {
              "q": "Over the weekend, a patient on epidural analgesia develops leg weakness. Whom do you call?",
              "options": [
                "Monday team",
                "APS consultant immediately",
                "Next shift"
              ],
              "answer": 1,
              "explain": "Stop the infusion and suspect an epidural haematoma."
            }
          ]
        }
      ]
    },
    {
      "id": "pca-opioids",
      "title": "PCA",
      "level": "core",
      "summary": "Explain PCA, check its settings and recognise oversedation.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "**Only the patient may press the PCA button.** Exclude patients who cannot understand PCA or press independently.",
            "APS or the consultant prescribes the pump settings.",
            "Watch for patients dozing off mid-sentence. Supplemental O2 can mask hypoventilation."
          ]
        },
        {
          "t": "h",
          "text": "At NTFGH"
        },
        {
          "t": "list",
          "items": [
            "At premed, explain PCA use, nausea, vomiting, giddiness, pruritus, sedation, respiratory depression and O2 requirements."
          ]
        },
        {
          "t": "h",
          "text": "How to explain PCA"
        },
        {
          "t": "script",
          "title": "What to say to the patient",
          "lines": [
            "“Press once when pain starts. The pump gives a small dose of a strong analgesic through your IV line. It works within minutes.”",
            "“If you press too soon, the pump won’t give another dose.”",
            "“Press before moving, coughing or having physiotherapy if you expect it to hurt.”",
            "“Only you should press, never your family or nurses. If you’re too drowsy to press, you don’t need more.”",
            "“Tell the nurse if you feel nauseated, itchy, giddy or drowsy so we can help. The drug can slow your breathing, so we’ll give you oxygen and keep checking your breathing.”",
            "“You may still have some pain. We want you comfortable enough to breathe deeply, cough and move.”"
          ]
        },
        {
          "t": "table",
          "head": [
            "Programme",
            "Dose",
            "Lockout",
            "1-hour limit"
          ],
          "rowHead": true,
          "caption": "NTFGH PCA presets (no background infusion)",
          "rows": [
            [
              "Morphine `1 mg/mL`, standard",
              "`1 mg`",
              "`5 min`",
              "`10 mg`"
            ],
            [
              "Morphine, elderly (half dose)",
              "`0.5 mg`",
              "`8 min`",
              "`5 mg`"
            ],
            [
              "Morphine, OSA or BMI over 30 (half dose)",
              "`0.5 mg`",
              "`5 min`",
              "`5 mg`"
            ],
            [
              "Fentanyl `20 mcg/mL`, standard",
              "`20 mcg`",
              "`5 min`",
              "`200 mcg`"
            ],
            [
              "Fentanyl, OSA or BMI over 30",
              "`20 mcg`",
              "`5 min`",
              "`120 mcg`"
            ],
            [
              "Fentanyl, renal function below `60 mL/min/m²` (half dose)",
              "`10 mcg`",
              "`5 min`",
              "`120 mcg`"
            ],
            [
              "Morphine `1 mg/mL` with ketamine `1 mg/mL`",
              "`1 mL`",
              "`5 min`",
              "`10 mL`"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**Background infusions** are not routine. A consultant must prescribe one; consider HD monitoring.",
            "Other drugs or combinations are a consultant’s decision.",
            "The APS consultant must prescribe any **additional opioids or sedatives**, regardless of route.",
            "**Always prescribe** PRN naloxone and an antiemetic.",
            "**Constipation** is common. Prescribe regular laxatives with regular opioids unless contraindicated.",
            "**Two people** must check the syringe contents, concentration and pump settings against the prescription at setup and every change.",
            "Use a **dedicated IV line** and a set with **anti-reflux and anti-syphon valves** to prevent backflow and sudden delivery of accumulated doses.",
            "In **renal impairment**, APS usually prefers fentanyl."
          ]
        },
        {
          "t": "p",
          "text": "Nurses repeat checks of pain, sedation, RR and SpO2, often hourly at first. SpO2 falls late and supplemental O2 can mask rising CO2."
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
              "`0`",
              "Awake and alert",
              "Continue"
            ],
            [
              "`1`",
              "Mildly drowsy, easy to rouse",
              "Continue with close monitoring"
            ],
            [
              "`2`",
              "Rousable but falls asleep mid-sentence",
              "Stop PCA and follow the steps below"
            ],
            [
              "`3`",
              "Hard to rouse",
              "Stop PCA, call for emergency help and follow the steps below"
            ]
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Suspected over-sedation on PCA (NTFGH)",
          "items": [
            "If RR is `10` or less, check the patient more often.",
            "If RR is `8` or less or sedation score is `2` or above, stop PCA, remove the handset, give O2 by nasal cannulae or mask and call APS. Stay with the patient.",
            "Give naloxone `100 mcg` IV every `5 min` (`400 mcg` in `1 mL` plus `3 mL` saline makes `100 mcg/mL`) until RR is above `8` and sedation score is below `2`. Give it immediately if RR is `6` or less.",
            "Ventilate for apnoea and start resuscitation if pulseless. See the [opioid overdose card](#/crisis/opioid-overdose). If RR stays low, get more medical advice and consider other causes.",
            "Monitor for at least `4 h` after the last naloxone dose as sedation can recur."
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
          "t": "h",
          "text": "Pain despite PCA"
        },
        {
          "t": "steps",
          "items": [
            "**Examine the patient** for bleeding, a tight cast, bladder distension or compartment syndrome. Alert the surgeons if pain is disproportionate.",
            "**Check** connections, IV cannula patency and remaining drug. Compare settings with the prescription.",
            "Compare attempts with doses delivered. Many attempts with few doses suggest uncontrolled pain, a bolus that is too small or misunderstanding of the lockout.",
            "**Few attempts** may reflect fear, nausea or misunderstanding. Explain PCA again.",
            "Add **regular paracetamol and an NSAID** if safe and not already prescribed.",
            "Discuss a **loading dose**, larger bolus or another technique with the APS consultant. Never adjust settings yourself."
          ]
        },
        {
          "t": "p",
          "text": "**Stop PCA** once the patient is eating, drinking and requiring few doses, usually on day `1–3`. Prescribe regular oral analgesia and PRN oral oxycodone first. Avoid late-night changes."
        },
        {
          "t": "quiz",
          "id": "pacu-pca-opioids-review",
          "items": [
            {
              "q": "A relative presses the PCA button while the patient sleeps. What should you do?",
              "options": [
                "Stop them and assess sedation",
                "Allow occasional presses",
                "Shorten lockout"
              ],
              "answer": 0,
              "explain": "Pressing for the patient risks overdose."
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
            "Check with the APS consultant before any epidural bolus or rate change.",
            "Compare sensation bilaterally and document leg power, the catheter site, pump settings and observations.",
            "Report every suspected PDPH to the APS consultant on the same day."
          ]
        },
        {
          "t": "check",
          "id": "pain-aps-after-block-check",
          "title": "After every block or spinal",
          "items": [
            "Document the block, side, drug, dose, volume and any problems.",
            "Enter instructions in Epic using `POSTPNBINSTR1` for PNB or `POSTSPINAL` for spinal anaesthesia.",
            "Refer to APS.",
            "Chart regular oral analgesia and a PRN opioid.",
            "Explain limb protection and rebound pain to the patient and nurse.",
            "Tell the ward team what to watch for and when to call."
          ]
        },
        {
          "t": "h",
          "text": "At NTFGH"
        },
        {
          "t": "list",
          "items": [
            "On referral, the APS MO and pain nurse review every single-shot PNB or spinal the next day. Check block resolution, analgesia and complications."
          ]
        },
        {
          "t": "p",
          "text": "Start oral analgesia before sensation returns. Use a sling for the arm, avoid heat and ice, assist walking and check pressure areas. Avoid driving or machinery until function normalises. Disproportionate pain needs urgent surgical review."
        },
        {
          "t": "details",
          "title": "Bromage score for leg strength",
          "blocks": [
            {
              "t": "list",
              "items": [
                "`0`: lifts the straight leg off the bed.",
                "`1`: bends the knee but cannot lift the straight leg.",
                "`2`: moves the ankle but cannot bend the knee.",
                "`3`: cannot move the leg or foot."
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
                "Expected recovery",
                "When to be concerned"
              ],
              "rowHead": true,
              "rows": [
                [
                  "Heavy bupivacaine spinal",
                  "Motor recovery in `2–4 h`",
                  "Dense block at `6 h` or recurrence"
                ],
                [
                  "Long-acting nerve block",
                  "`8–24 h`, longer with additives",
                  "Worsening block or persistence at `48 h`"
                ],
                [
                  "Catheter",
                  "Hours after stopping",
                  "Dense block the next day"
                ]
              ]
            }
          ]
        },
        {
          "t": "p",
          "text": "Check BP and bladder function after spinal anaesthesia. After intrathecal morphine, record respiratory rate and sedation score hourly for the full `24 h`. At NTFGH the general-ward dose is `100–200 mcg`. Higher doses should be monitored in HD; as department practice, `250 mcg` or more goes to HD."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Suspected LAST",
          "text": "Suspect **LAST** with perioral tingling, metallic taste, tinnitus, confusion, twitching, seizures, bradycardia or arrhythmia. Stop the infusion and call for help."
        },
        {
          "t": "p",
          "text": "**LAST** usually presents within minutes, but may occur up to about an hour after a large-volume block or at any time during an infusion."
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Breathing changes after a block",
          "text": "Call your senior or the APS consultant now.",
          "items": [
            "After **intrathecal morphine**, report drowsiness or bradypnoea even hours later.",
            "Report **dyspnoea** after a supraclavicular or interscalene block."
          ]
        },
        {
          "t": "p",
          "text": "Hemidiaphragmatic weakness is common, almost universal after an interscalene block, and poorly tolerated in obesity or lung disease."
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
          "title": "Suspected haematoma or abscess",
          "text": "Call your senior or the APS consultant now. After a spinal or epidural, suspect [haematoma or abscess](../../spinal/#cx-red-flags) with new or severe back pain. Other warning signs include spreading or recurrent weakness or numbness, or bowel or bladder dysfunction.",
          "items": [
            "For leg weakness that is new, dense or getting worse, **stop the infusion and call the APS consultant now.**",
            "Suspect haematoma or abscess, especially with a dilute thoracic epidural. Recheck power and sensation every `30 min`.",
            "For deterioration, back pain or bladder or bowel dysfunction, get your consultant to arrange **urgent MRI and neurosurgical review** immediately.",
            "Otherwise, arrange both urgently if power fails to improve clearly soon after stopping the infusion. Never wait overnight.",
            "**Haematoma requires surgery within hours.** Recovery is best with decompression within about `6–8 h` of onset of weakness.",
            "An **abscess** usually presents days later with fever, back pain, tenderness or pus at the site, followed by weakness."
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
            "Label port-free epidural lines clearly and use only prescribed epidural solutions. Never give IV drugs epidurally or epidural solutions IV."
          ]
        },
        {
          "t": "h",
          "text": "Checking the catheter"
        },
        {
          "t": "p",
          "text": "Check the level to cold bilaterally, catheter marking at the skin, dressing and infusion. For a patchy block, give analgesia and call APS. Cover disconnected ends with sterile gauze. Never reconnect."
        },
        {
          "t": "p",
          "text": "For hypotension, high block or opioid depression, stop the infusion and call for help. Assess block height, bleeding and sepsis, and support ventilation if needed."
        },
        {
          "t": "h",
          "text": "Removing a catheter"
        },
        {
          "t": "p",
          "text": "Agree on analgesia and [neuraxial anticoagulant intervals](../../spinal/#tq-anticoag) for removal and restart with the APS consultant. Check regimen, last dose and renal function. Use insertion precautions."
        },
        {
          "t": "steps",
          "items": [
            "Before removal, wait at least `12 h` after prophylactic **LMWH** or `24 h` after a therapeutic dose. Allow longer if required in renal impairment.",
            "**Restart LMWH** at least `4 h` after removal and only when safe postoperatively. Avoid therapeutic doses while the catheter is in situ.",
            "**Stop the infusion** and explain the procedure. Ask the patient to curl up sitting or on their side to open the intervertebral spaces.",
            "**Clean your hands**, don gloves and remove the dressing. Pull gently and steadily. If there is resistance, stop, increase flexion and retry.",
            "**If resistance persists**, call your consultant. Forcing the catheter can break it.",
            "**Show the nurse** the intact marked tip. Report a missing tip to your consultant.",
            "**Dress the site** and document the time, tip and site. Continue leg checks for `24 h` as removal also risks haematoma."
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
          "title": "Call your senior immediately for any red flag",
          "items": [
            "Fever with stiff neck, or back pain with leg weakness or numbness (see above).",
            "Confusion, drowsiness, seizures, focal weakness or numbness or sudden worst-ever or non-postural headache."
          ]
        },
        {
          "t": "p",
          "text": "Offer oral fluids, regular paracetamol, an NSAID if safe and an antiemetic. Advise lying flat for relief and mobilisation as tolerated."
        },
        {
          "t": "h",
          "text": "Early consultant review for severe symptoms"
        },
        {
          "t": "list",
          "items": [
            "Discuss a patch with your consultant if symptoms are severe, the patient is bedbound, or there is no improvement after `24–48 h`. Also discuss it if there is diplopia or hearing loss.",
            "Only the consultant decides on and performs the blood patch."
          ]
        },
        {
          "t": "quiz",
          "id": "pacu-regional-pain-review",
          "items": [
            {
              "q": "A patient with an epidural develops new leg weakness. What do you do first?",
              "options": [
                "Stop the infusion and call APS",
                "Reassess tomorrow",
                "Increase rate"
              ],
              "answer": 0,
              "explain": "Suspected cord compression requires urgent assessment."
            },
            {
              "q": "Which presentation suggests PDPH?",
              "options": [
                "Sudden onset of the worst headache ever",
                "Headache worse on sitting up after a spinal",
                "Fever with confusion"
              ],
              "answer": 1,
              "explain": "PDPH typically improves on lying flat."
            }
          ]
        }
      ]
    }
  ]
};
