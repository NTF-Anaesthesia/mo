export default {
  "id": "maintenance",
  "title": "Maintenance and emergence",
  "group": "workflow",
  "summary": "Anticipate changes during surgery, prepare for emergence and hand over to PACU.",
  "topics": [
    {
      "id": "vigilance-depth",
      "title": "Vigilance, depth and ventilation",
      "level": "core",
      "summary": "Relate monitor and ventilator changes to the stage of surgery.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Keep the patient, monitors and operative field in view. Check all three every few minutes and after any change.",
            "Paralysis masks movement. Check anaesthetic delivery throughout.",
            "Base tidal volume on height and follow EtCO2."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "Monitoring during TIVA",
          "items": [
            "At NTFGH we strongly recommend EEG monitoring with BIS or SedLine throughout [TIVA](#/learn/setup/tiva-eeg)."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "When to call",
          "text": "If anything seems amiss, **call for help first**. Ask your consultant early if unsure."
        },
        {
          "t": "check",
          "id": "maintenance-settle-check",
          "title": "After induction",
          "items": [
            "Check that alarms are on and set the limits for the patient.",
            "Set NIBP to cycle every `3–5 min`.",
            "Check IV flow and keep the cannula site visible or inspect it.",
            "Tape the eyes and pad the arms and pressure points.",
            "For cases over `30 min`, insert a temperature probe and start warming.",
            "Confirm the planned agent, FiO2 and ventilator settings.",
            "Confirm antibiotic administration and chart the time.",
            "For TIVA, trace the line from pump to cannula and ensure BIS or SedLine is on.",
            "Update the anaesthetic chart."
          ]
        },
        {
          "t": "steps",
          "items": [
            {
              "title": "Look at the patient.",
              "text": "Check that the chest rises with ventilation. Note colour, movement or frowning, eye tapes, arm position, pressure areas and any swelling at the IV site."
            },
            {
              "title": "Check the monitors.",
              "text": "Check SpO2 and its trace, capnogram, EtCO2, airway pressures, HR and rhythm."
            },
            {
              "title": "Follow the trends.",
              "text": "Review the latest BP and trend, end-tidal agent, FiO2 and temperature."
            },
            {
              "title": "Check the machine and infusions.",
              "text": "Check delivered ventilation, vaporiser level, pump targets and volumes left. Ensure infusions are running, especially after syringe changes."
            },
            {
              "title": "Anticipate the next step.",
              "text": "Check the stage of surgery, what comes next and blood loss in suction and gauze."
            },
            "Chart drugs, doses and times immediately."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Throughout the case",
          "items": [
            "Hand over to your consultant in person before leaving OT, even briefly.",
            "Never silence an alarm without checking the patient and finding the cause.",
            "Ask your consultant before each muscle relaxant top-up. The surgeon may be closing."
          ]
        },
        {
          "t": "h",
          "text": "Is the patient deep enough?"
        },
        {
          "t": "p",
          "text": "Compare the end-tidal agent with age-adjusted MAC, the concentration preventing movement at incision in half of patients. Watch for rising HR or BP, tearing and sweating, especially during difficult intubation, RSI, shock and emergence."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "If the patient moves or coughs",
          "items": [
            "Ask the surgeon to pause and call your consultant.",
            "The usual approach is a small propofol or opioid bolus and an increase in agent concentration. Your consultant decides how much.",
            "Look for an empty syringe, a disconnected line, a dislodged IV cannula or an empty or switched-off vaporiser."
          ]
        },
        {
          "t": "details",
          "title": "MAC and inhalational agents",
          "blocks": [
            {
              "t": "list",
              "items": [
                "At age `40`, `1 MAC` is roughly [sevoflurane](#/drugs/sevoflurane) `2–2.2%`, [desflurane](#/drugs/desflurane) `6–6.6%` or nitrous oxide (N2O) `104%`. MAC falls about `6%` per decade after `40`.",
                "At **MAC-awake**, half of patients respond to commands. This is usually `0.3–0.4 MAC` (handbook `0.2 MAC`).",
                "**N2O** limits FiO2, raises pulmonary artery pressure, increases PONV and expands trapped gas. Avoid it in pneumothorax, bowel obstruction, middle ear surgery or if there is an intraocular gas bubble."
              ]
            }
          ]
        },
        {
          "t": "details",
          "title": "Interpreting processed EEG",
          "blocks": [
            {
              "t": "list",
              "items": [
                "On frontal EEG, a BIS of `40–60` or SedLine reading of `25–50` suggests the patient is sufficiently anaesthetised.",
                "A **BIS** above `60` may indicate light anaesthesia. Sustained readings below `40` suggest excessive anaesthesia and a risk of hypotension.",
                "**Interpret the trend clinically.** Ketamine and muscle activity raise readings. N2O has little effect."
              ]
            }
          ]
        },
        {
          "t": "h",
          "text": "Set the ventilator"
        },
        {
          "t": "p",
          "text": "Volume control delivers a set volume at varying pressure. Pressure control limits pressure, so watch for falling expired tidal volumes. Monitor EtCO2 and FiO2."
        },
        {
          "t": "table",
          "caption": "Initial adult settings to discuss with your consultant",
          "head": [
            "Setting",
            "Start with",
            "Why"
          ],
          "rows": [
            [
              "Tidal volume",
              "`6–8 mL/kg` predicted body weight (PBW)",
              "Use height to calculate PBW below. High volumes risk lung injury"
            ],
            [
              "PEEP",
              "`5 cmH2O`",
              "PEEP keeps small airways open and limits collapse"
            ],
            [
              "RR",
              "`10–14` per minute",
              "Adjust RR according to EtCO2"
            ],
            [
              "EtCO2",
              "`35–45 mmHg`",
              "Increase RR or tidal volume to lower EtCO2. Laparoscopy often requires more ventilation"
            ],
            [
              "FiO2",
              "`0.3–0.5` if stable",
              "Avoid excess oxygen"
            ],
            [
              "Plateau pressure",
              "Below `30 cmH2O`",
              "Measure with an inspiratory hold at zero flow. Investigate higher readings for overdistension"
            ],
            [
              "I:E ratio",
              "`1:2`",
              "Allow longer expiration (`1:3` or longer) in asthma and COPD to avoid breath stacking"
            ]
          ]
        },
        {
          "t": "tool",
          "id": "weights"
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Check with your consultant first",
          "text": "Recruitment uses sustained high pressure to reopen alveoli. Recruitment, large PEEP changes and mode changes can all drop BP abruptly."
        },
        {
          "t": "callout",
          "kind": "tip",
          "text": "With an SGA, keep peak airway pressure below about `20 cmH2O` to avoid cuff leaks and gastric insufflation."
        },
        {
          "t": "details",
          "title": "Fresh gas flow in a circle system",
          "blocks": [
            {
              "t": "figure",
              "id": "circle-system",
              "caption": "Fresh gas enters the circle system and exhaled gas is reused after CO2 absorption."
            },
            {
              "t": "callout",
              "kind": "local",
              "text": "The handbook warns of compound A formation with sevoflurane at flows below `2 L/min`. It caused renal injury in rats."
            },
            {
              "t": "list",
              "items": [
                "With **modern absorbents**, many departments use `0.5–1 L/min` once stable to reduce cost and emissions. Renal injury in humans remains unproven.",
                "At **low flows**, FiO2 may drop and agent levels may differ from dial settings. Set the FiO2 alarm ≥ `0.3` and follow end-tidal levels."
              ]
            }
          ]
        },
        {
          "t": "p",
          "text": "For sudden changes, see [intraoperative respiratory and circulatory problems](#/learn/maintenance/intraop-problems)."
        },
        {
          "t": "quiz",
          "id": "maintenance-vigilance-depth-review",
          "items": [
            {
              "q": "After NMB you notice tearing, a rising HR and low end-tidal agent levels. What comes first?",
              "options": [
                "Call for help and check anaesthetic delivery",
                "Give more muscle relaxant",
                "Silence alarms"
              ],
              "answer": 0,
              "explain": "Paralysis can conceal awareness."
            },
            {
              "q": "In pressure control, what can indicate worsening compliance?",
              "options": [
                "Rising expired volume",
                "Falling expired volume",
                "Stable volume"
              ],
              "answer": 1,
              "explain": "At a fixed pressure, tidal volume falls as compliance worsens."
            }
          ]
        }
      ]
    },
    {
      "id": "fluids-blood",
      "title": "Fluids, ABL and blood transfusion",
      "level": "core",
      "summary": "Estimate losses, judge the response to fluid and check each unit at the bedside.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Use balanced crystalloid for modest losses. Reassess after each bolus.",
            "Use ABL to plan ahead. You may need to transfuse earlier if bleeding is brisk.",
            "Check each unit with a second person. Warm the blood and watch for reactions."
          ]
        },
        {
          "t": "list",
          "items": [
            "Subtract irrigation fluid from **suction** volume.",
            "Weigh the **gauze**. Each gram above dry weight is about `1 mL` of blood.",
            "Check the **drapes, gowns and floor**. Visual estimates tend to be low."
          ]
        },
        {
          "t": "details",
          "title": "Handbook estimates can overstate fluid needs",
          "blocks": [
            {
              "t": "table",
              "caption": "Handbook fluid estimates",
              "head": [
                "Component",
                "Calculation for `70 kg`"
              ],
              "rows": [
                [
                  "Maintenance (`4–2–1`)",
                  "First `10 kg` at `4 mL/kg/h`, next `10 kg` at `2 mL/kg/h`, remainder `1 mL/kg/h`. At `70 kg`, `40 + 20 + 50 = 110 mL/h`"
                ],
                [
                  "Fasting deficit",
                  "Hours fasted × hourly maintenance (`880 mL` after `8 h` at `70 kg`)"
                ],
                [
                  "Insensible losses",
                  "`3–15 mL/kg/h` depending on surgery (`210–1050 mL/h` at `70 kg`)"
                ],
                [
                  "Traditional replacement for blood loss",
                  "Colloid `1:1` or crystalloid `1:3`"
                ]
              ]
            }
          ]
        },
        {
          "t": "tool",
          "id": "fluids"
        },
        {
          "t": "list",
          "items": [
            "Adult **maintenance** requirements are closer to `25–30 mL/kg` daily (`75–90 mL/h` at `70 kg`).",
            "**Clear fluids** up to `2 h` pre-op leave little deficit. Avoid full replacement.",
            "For **modest blood loss**, start at about `1:1.5` (`1.5 mL` balanced crystalloid per `1 mL` lost) and reassess.",
            "Your consultant may give a further bolus of about `250 mL` for hypotension with tachycardia, ongoing bleeding or oliguria with other signs of hypovolaemia. Reassess afterwards.",
            "Aim for **urine output** of `0.5 mL/kg/h` if catheterised. Stress hormones can cause oliguria, so avoid fluid for oliguria alone."
          ]
        },
        {
          "t": "h",
          "text": "When might we need blood?"
        },
        {
          "t": "p",
          "text": "**ABL = blood volume × (initial − minimum haematocrit) ÷ initial haematocrit.** Haemoglobin works too. Your consultant sets the minimum."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Which blood volume should I use?",
          "items": [
            "The handbook uses adult blood volumes of `60 mL/kg` for men and `50 mL/kg` for women. These give a lower ABL than the `70 mL/kg` and `65 mL/kg` used by the calculator and texts.",
            "Follow the patient and blood loss. ABL is a guide."
          ]
        },
        {
          "t": "tool",
          "id": "abl"
        },
        {
          "t": "list",
          "items": [
            "In **stable patients**, the usual transfusion threshold is a haemoglobin of about `7 g/dL`, or `8 g/dL` for cardiovascular disease or orthopaedic surgery.",
            "With **rapid bleeding or acute myocardial ischaemia**, use point-of-care haemoglobin and trends to decide if earlier transfusion is needed.",
            "For **massive haemorrhage**, call early and follow the [haemorrhage card](#/crisis/haemorrhage)."
          ]
        },
        {
          "t": "details",
          "title": "Ordering blood and recording refusal",
          "blocks": [
            {
              "t": "compare",
              "cols": [
                {
                  "title": "Group and screen",
                  "items": [
                    "Check ABO and RhD and screen for atypical antibodies.",
                    "No units are reserved.",
                    "If the screen is negative, blood can be issued quickly on request."
                  ]
                },
                {
                  "title": "GXM",
                  "items": [
                    "The blood bank reserves specific crossmatched units.",
                    "Request GXM if transfusion is likely."
                  ]
                }
              ]
            },
            {
              "t": "list",
              "items": [
                "Refer to the hospital’s maximum surgical blood ordering schedule and check sample expiry.",
                "If **antibodies** are detected, inform your consultant immediately. Matching can take hours or days.",
                "For **life-threatening bleeding**, your consultant may request emergency uncrossmatched group O blood."
              ]
            },
            {
              "t": "p",
              "text": "Respect a competent refusal even if life is at risk. Involve your consultant early. Document the advance decision, accepted products, cell salvage and ways to minimise blood loss."
            }
          ]
        },
        {
          "t": "h",
          "text": "At the bedside"
        },
        {
          "t": "steps",
          "items": [
            "Bring the unit and prescription or transfusion form to the bedside.",
            "Match the name, identification number and date of birth on the wristband, label and form.",
            "Check the blood group, unit number, prescribed product, expiry and special requirements against the form.",
            "Check that the bag is intact. Look for coagulated blood or discolouration.",
            "Record the start time and observations. Monitor closely for the first `15 min` if awake and throughout anaesthesia."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "text": "If in doubt or details differ, return the unit unused. ABO incompatibility usually follows a checking error and can kill."
        },
        {
          "t": "h",
          "text": "If you suspect a reaction"
        },
        {
          "t": "steps",
          "items": [
            "Stop the transfusion and keep the IV line patent with saline.",
            "Call for help and inform your consultant and the blood bank immediately.",
            "Support the airway and BP, give `100%` O2 and treat [anaphylaxis](#/crisis/anaphylaxis) with adrenaline.",
            "Recheck patient and unit details. Report any mismatch to the blood bank immediately as another patient may have the wrong unit.",
            "Return the bag and giving set with the requested fresh samples. Document the reaction."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "text": "Fever with hypotension or rigors suggests incompatibility or contamination, particularly with platelets. Never restart without clearance from the blood bank and your senior."
        },
        {
          "t": "details",
          "title": "Distinguishing reactions",
          "blocks": [
            {
              "t": "table",
              "caption": "Transfusion reactions",
              "head": [
                "Reaction",
                "What you see",
                "When"
              ],
              "rows": [
                [
                  "ABO incompatibility",
                  "Hypotension, tachycardia, fever, dark red urine, wound or IV site oozing. Awake patients may report cannula pain, back pain or dread",
                  "Within minutes, even after a few mL"
                ],
                [
                  "Allergic or anaphylactic",
                  "Pruritic rash through to wheeze, high airway pressures and hypotension",
                  "Minutes"
                ],
                [
                  "Febrile (non-haemolytic)",
                  "Fever and shivering in an otherwise stable patient. Stop the transfusion and exclude haemolysis and sepsis first",
                  "During or within hours"
                ],
                [
                  "Fluid overload (TACO)",
                  "Dyspnoea or desaturation, hypertension and pulmonary oedema in elderly or small patients or those with cardiac or renal disease. Responds to O2, sitting up and diuretics",
                  "Within `12 h`"
                ],
                [
                  "Lung injury (TRALI)",
                  "Desaturation and pulmonary oedema without overload, often with fever and hypotension. Support with O2 or ventilation. Diuretics are ineffective",
                  "Within `6 h`"
                ]
              ]
            }
          ]
        },
        {
          "t": "quiz",
          "id": "maintenance-fluids-blood-review",
          "items": [
            {
              "q": "What is the `4–2–1` maintenance rate at `60 kg`?",
              "options": [
                "`100 mL/h`",
                "`60 mL/h`",
                "`120 mL/h`"
              ],
              "answer": 0,
              "explain": "Add `40 + 20 + 40 mL/h`."
            },
            {
              "q": "Urine output is low but the patient is warm and haemodynamically stable. What would you do?",
              "options": [
                "Give colloid immediately",
                "Reassess perfusion and losses",
                "Replace the entire fasting deficit"
              ],
              "answer": 1,
              "explain": "Stress alone can reduce urine output."
            }
          ]
        }
      ]
    },
    {
      "id": "nmb-reversal",
      "title": "Muscle relaxants and reversal",
      "level": "core",
      "summary": "Choose reversal with your consultant based on the muscle relaxant and depth of block.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Muscle relaxants provide neither hypnosis nor analgesia. Maintain anaesthesia and ventilation.",
            "Measure TOF at the thumb. Four visible twitches can mask weakness.",
            "Confirm a quantitative TOFR above `0.9` before emergence and extubation."
          ]
        },
        {
          "t": "details",
          "title": "Choice of muscle relaxant and IV doses",
          "blocks": [
            {
              "t": "p",
              "text": "All muscle relaxants can cause anaphylaxis, particularly rocuronium and suxamethonium."
            },
            {
              "t": "drugs",
              "ids": [
                "suxamethonium",
                "rocuronium",
                "atracurium"
              ],
              "title": "Doses for your patient"
            }
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "When to avoid suxamethonium",
          "items": [
            "A rise in K can cause **cardiac arrest**. Avoid suxamethonium in hyperkalaemia, prolonged immobility and the injuries below.",
            "Avoid it from `1–2 days` after burns, crush injury or denervation (including spinal cord injury or stroke with paralysis). Avoid it in motor neurone disease and Guillain–Barré syndrome.",
            "Avoid it if there is a personal or family history of malignant hyperthermia or suxamethonium apnoea. A rare enzyme deficiency can prolong the block for hours.",
            "Avoid in muscular dystrophies, myotonia and other muscle disorders.",
            "Discuss raised ICP or IOP with your consultant before deciding."
          ]
        },
        {
          "t": "p",
          "text": "If the patient strains, check anaesthetic depth. Check how much surgery remains and ask your consultant before each top-up. Avoid late doses. For persistent weakness, maintain anaesthesia and ventilation and call your consultant."
        },
        {
          "t": "h",
          "text": "Measure recovery"
        },
        {
          "t": "p",
          "text": "Stimulate the ulnar nerve at the wrist and measure thumb movement. The eye muscles recover earlier."
        },
        {
          "t": "dl",
          "items": [
            {
              "term": "TOF count",
              "def": "Count the thumb twitches (`0–4`)."
            },
            {
              "term": "TOFR",
              "def": "The fourth-to-first twitch amplitude ratio quantifies fade."
            },
            {
              "term": "Post-tetanic count (PTC)",
              "def": "If there are no TOF twitches, count the responses to single stimuli after tetanic stimulation. A higher count suggests earlier recovery."
            }
          ]
        },
        {
          "t": "figure",
          "id": "tof",
          "caption": "Without NMB the twitches are equal. As non-depolarising block deepens, you see fade followed by fewer twitches."
        },
        {
          "t": "h",
          "text": "IV reversal"
        },
        {
          "t": "table",
          "head": [
            "What you find",
            "Neostigmine",
            "Sugammadex after rocuronium"
          ],
          "rowHead": true,
          "rows": [
            [
              "TOF `0`, PTC `0` (very deep)",
              "Ineffective",
              "Maintain anaesthesia and wait. Only in emergencies may your consultant use `16 mg/kg`"
            ],
            [
              "TOF `0`, PTC ≥ `1` (deep)",
              "Ineffective",
              "`4 mg/kg`"
            ],
            [
              "TOF `1`",
              "Wait as reversal is unreliable",
              "Ask your consultant whether to give `4 mg/kg` or wait for the second twitch"
            ],
            [
              "TOF `2–3` (moderate)",
              "Wait",
              "`2 mg/kg`"
            ],
            [
              "TOF `4`, TOFR below `0.4` (shallow)",
              "Wait as reversal is slow and unreliable",
              "`2 mg/kg` preferred"
            ],
            [
              "TOF `4`, TOFR `0.4` to below `0.9` (minimal)",
              "`0.05 mg/kg` with an anticholinergic (`0.02–0.04 mg/kg` may suffice)",
              "`2 mg/kg`"
            ],
            [
              "Measured TOFR ≥ `0.9`",
              "Unnecessary and may cause weakness",
              "Unnecessary"
            ]
          ],
          "caption": "Use only neostigmine after atracurium. Sugammadex reverses only rocuronium and vecuronium. The handbook requires a measured TOFR above `0.9` before emergence and extubation."
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "Where to find reversal agents",
          "items": [
            "At NTFGH, reversal agents are in the top drawer of the drug trolley. Locate sugammadex in your first week."
          ]
        },
        {
          "t": "h",
          "text": "Neostigmine"
        },
        {
          "t": "list",
          "items": [
            "Neostigmine increases available acetylcholine to compete with the muscle relaxant. It cannot reverse deep block. Never exceed `5 mg` as toxicity increases.",
            "Always add atropine or glycopyrrolate to counter bradycardia, secretions and bronchospasm."
          ]
        },
        {
          "t": "steps",
          "items": [
            "Confirm minimal block quantitatively and agree on reversal with your consultant.",
            "The handbook dose is neostigmine `2.5 mg` (`1 mL`) with glycopyrrolate `0.4 mg` (`2 mL`) or atropine `0.9 mg` (`1.5 vials`, `1.5 mL`).",
            "If you combine neostigmine and glycopyrrolate, label the syringe with both drugs.",
            "Give over `1 min` while monitoring HR and ECG.",
            "Allow `7–10 min` for peak effect and recheck TOFR before emergence."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "items": [
            "Glycopyrrolate acts more slowly, causes less tachycardia and does not cross the blood–brain barrier.",
            "Atropine acts faster and causes transient tachycardia. Bradycardia may follow as neostigmine peaks.",
            "Watch for bronchospasm and bradycardia in patients with asthma, heart block or a low baseline HR."
          ]
        },
        {
          "t": "h",
          "text": "Sugammadex"
        },
        {
          "t": "list",
          "items": [
            "Dose according to **TBW** unless your consultant chooses a lower weight in severe obesity. Rounding down to save vials risks recurrent block in PACU.",
            "For **emergency reversal**, `16 mg/kg` about `3 min` after rocuronium `1.2 mg/kg` allows emergence. This exceeds `1 g` in a `70 kg` adult, so have several vials ready.",
            "In **CICO**, reversal does not guarantee that you can secure the airway or oxygenate the patient.",
            "If repeating **NMB within `24 h`**, warn your consultant that rocuronium may act unpredictably.",
            "**Monitor during injection** for rare anaphylaxis or profound bradycardia. Sugammadex is not recommended in severe renal failure."
          ]
        },
        {
          "t": "details",
          "title": "Dose cards",
          "blocks": [
            {
              "t": "drugs",
              "ids": [
                "neostigmine",
                "glycopyrrolate",
                "atropine"
              ]
            },
            {
              "t": "drug",
              "id": "sugammadex"
            }
          ]
        },
        {
          "t": "script",
          "title": "Counselling a patient on hormonal contraception after sugammadex",
          "lines": [
            "“The drug we gave to reverse your muscle relaxant can make hormonal contraception less reliable.”",
            "“If you take the pill, follow your missed-pill instructions. Keep taking it and use condoms for `7 days`.”",
            "“For an implant, injection, patch, ring or hormonal coil, use an extra barrier such as condoms for `7 days`.”"
          ]
        },
        {
          "t": "p",
          "text": "Explain this once the patient is alert enough to remember and hand over to PACU."
        },
        {
          "t": "p",
          "text": "**Suxamethonium** cannot be reversed. It usually wears off in `5–10 min`. If apnoea persists, maintain anaesthesia and ventilation and call your consultant."
        },
        {
          "t": "quiz",
          "id": "maintenance-nmb-reversal-review",
          "items": [
            {
              "q": "Surgery ends `25 min` after rocuronium. There are no TOF twitches and the PTC is `2`. Which reversal would you use?",
              "options": [
                "Neostigmine `2.5 mg` with glycopyrrolate `0.4 mg`",
                "Sugammadex `2 mg/kg`",
                "Sugammadex `4 mg/kg`",
                "Sugammadex `16 mg/kg`"
              ],
              "answer": 2,
              "explain": "Deep block requires sugammadex `4 mg/kg`. Neostigmine is ineffective, `2 mg/kg` risks recurrent block and `16 mg/kg` is reserved for immediate reversal after an intubating dose."
            },
            {
              "q": "After atracurium, the TOF count is `4` and TOFR is `0.5`. Which reversal would you use?",
              "options": [
                "Sugammadex `2 mg/kg`",
                "Neostigmine with glycopyrrolate or atropine",
                "Wait for spontaneous recovery",
                "Naloxone"
              ],
              "answer": 1,
              "explain": "Sugammadex cannot reverse atracurium. At this TOFR you can use neostigmine with an anticholinergic."
            }
          ]
        }
      ]
    },
    {
      "id": "temp-pos-abx",
      "title": "Temperature, positioning and antibiotics",
      "level": "core",
      "summary": "Plan warming and antibiotic prophylaxis before incision. Recheck the patient after positioning.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Maintain a core temperature of at least `36 °C`.",
            "Agree on antibiotic prophylaxis with the surgeon and your consultant. Check allergies before giving it.",
            "The anaesthetist leads each move and protects the head and airway."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Check the temperature** before induction. For cases over `30 min`, monitor continuously or at least every `30 min` with a nasopharyngeal, oesophageal or bladder probe.",
            "Use **forced-air warming** from the start, or before induction if already hypothermic.",
            "**Warm all blood.** Warm IV fluids as well if giving more than about `500 mL`.",
            "**Cover the patient** outside the operative field."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "items": [
            "The Bair Hugger is in the last drawer of the drug trolley with the tourniquet and sevoflurane. Request a Hotline fluid warmer.",
            "Once the airway is secure, insert the temperature probe, gastric tube and bite block as required ([induction step `14`](#/learn/induction/ga-steps))."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "items": [
            "Never place the warming hose under the drapes without the blanket as this can cause burns.",
            "A rising EtCO2 despite ventilation with tachycardia suggests [malignant hyperthermia](#/crisis/mh). Call for help immediately as fever is often a late sign."
          ]
        },
        {
          "t": "h",
          "text": "Before incision"
        },
        {
          "t": "callout",
          "kind": "local",
          "text": "At NTFGH the antibiotics are in the second drawer of the drug trolley."
        },
        {
          "t": "table",
          "caption": "Timing and redosing",
          "head": [
            "Situation",
            "What to do"
          ],
          "rows": [
            [
              "Routine",
              "Give within `60 min` before incision, usually at or just after induction"
            ],
            [
              "Tourniquet",
              "Complete the dose before inflation"
            ],
            [
              "Vancomycin",
              "Start `60–120 min` before incision. Infuse at no more than `10 mg/min` over at least `60 min`, longer for larger doses. Rapid infusion can cause flushing and hypotension"
            ],
            [
              "Long case",
              "If renal function is normal, repeat cefazolin every `4 h` from the first dose"
            ],
            [
              "Blood loss over `1.5 L`",
              "Redose cefazolin"
            ],
            [
              "Adult cefazolin",
              "`2 g` IV, or `3 g` IV if ≥ `120 kg`"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "Recheck allergies at sign-in and before giving the antibiotic.",
            "Give cefazolin or amoxicillin–clavulanate as a **slow bolus** over `3–5 min`.",
            "**Never bolus** clindamycin or metronidazole (infuse over `20–60 min`) or vancomycin (see table).",
            "For the **next `10 min`**, watch for flushing, rash, hypotension, rising airway pressure or wheeze.",
            "**Suspect anaphylaxis early.** BP or airway pressure may change before you see a rash under the drapes."
          ]
        },
        {
          "t": "details",
          "title": "Penicillin reactions and alternatives",
          "blocks": [
            {
              "t": "list",
              "items": [
                "If the history is of **nausea, diarrhoea or a remote non-pruritic rash**, inform your consultant. Cefazolin is usually suitable as its different side chains make cross-reactivity rare.",
                "If there was **penicillin anaphylaxis** with swelling, wheeze or collapse, inform your consultant before dosing. They may still choose cefazolin.",
                "For **blistering, desquamation, oral ulcers or any cephalosporin reaction**, withhold cefazolin until your consultant decides. Protocol alternatives include clindamycin or vancomycin."
              ]
            },
            {
              "t": "drugs",
              "ids": [
                "cefazolin",
                "clindamycin",
                "vancomycin",
                "metronidazole",
                "amoxicillin-clavulanate"
              ],
              "title": "Common prophylactic antibiotics"
            }
          ]
        },
        {
          "t": "crisis",
          "id": "anaphylaxis"
        },
        {
          "t": "scenario",
          "id": "anaphylaxis-antibiotic"
        },
        {
          "t": "h",
          "text": "Positioning the patient"
        },
        {
          "t": "steps",
          "items": [
            "Get enough help. The anaesthetist at the head calls “Ready, steady, move.” Disconnect the circuit only if your consultant asks.",
            "Recheck monitor attachments and use the checklist below. Fit the angle board at step `16`."
          ]
        },
        {
          "t": "details",
          "title": "Risks by position",
          "blocks": [
            {
              "t": "table",
              "caption": "Positions and what to protect",
              "head": [
                "Position",
                "Watch for",
                "Precautions"
              ],
              "rows": [
                [
                  "Supine",
                  "Ulnar nerve at elbow, brachial plexus stretch",
                  "Keep palms up or facing inwards. Pad the occiput and limbs as below"
                ],
                [
                  "Lithotomy",
                  "Common peroneal nerve compression at the lateral knee and hypotension on lowering the legs",
                  "Have two people move both legs together. Pad the lateral knees and keep fingers clear of the OT table hinge"
                ],
                [
                  "Lateral",
                  "Pressure on the dependent shoulder, arm, eye and ear, and ETT displacement",
                  "Place a roll below the axilla, align the head on a pillow and cushion the knees apart"
                ],
                [
                  "Prone",
                  "Pressure on the eyes (risk of blindness), face or abdomen, and ETT displacement",
                  "Check the eyes frequently. Support the chest and pelvis with the abdomen free. Limit arm abduction as below"
                ],
                [
                  "Head down",
                  "Endobronchial intubation, rising airway pressure and facial oedema",
                  "Recheck ETT depth and bilateral air entry"
                ],
                [
                  "Head up",
                  "Hypotension. Arm cuff BP overestimates BP at brain level",
                  "Agree on a BP target with your consultant and treat hypotension early"
                ]
              ]
            }
          ]
        },
        {
          "t": "check",
          "id": "maintenance-position-check",
          "title": "After every position change",
          "items": [
            "Check that the capnogram and airway pressures are unchanged.",
            "Confirm unchanged ETT depth at the teeth and bilateral chest rise.",
            "Check IV flow and look for kinks in cannulae and lines.",
            "Ensure the eyes are taped and free of pressure.",
            "Keep arm abduction below `90°` and pad the elbows, knees and heels.",
            "Check that skin is clear of metal and the diathermy plate is secure.",
            "Place the angle board and secure the circuit.",
            "Check that the temperature probe is in and warming is on."
          ]
        },
        {
          "t": "quiz",
          "id": "maintenance-temp-pos-abx-review",
          "items": [
            {
              "q": "When should you give cefazolin for a knee replacement with a thigh tourniquet?",
              "options": [
                "Just after the tourniquet goes up",
                "Before the tourniquet is inflated, within `60 min` before incision",
                "At the end, when the tourniquet comes down",
                "Only if the case lasts more than `4 h`"
              ],
              "answer": 1,
              "explain": "Inflation stops cefazolin reaching the leg. Complete the dose first so cefazolin reaches the leg before incision."
            },
            {
              "q": "You gave cefazolin `2 g` at `08:45` for a `09:00` laparotomy. At `12:45` another hour remains. What is due?",
              "options": [
                "Do nothing as one dose covers the operation",
                "Tell your consultant that the cefazolin is due again, `4 h` after the first dose",
                "Switch to a different antibiotic",
                "Wait until blood loss reaches `1.5 L`"
              ],
              "answer": 1,
              "explain": "Repeat cefazolin every `4 h` from the first dose or after blood loss exceeding `1.5 L` to maintain cover until closure. Document the time."
            }
          ]
        }
      ]
    },
    {
      "id": "intraop-problems",
      "title": "Intraoperative respiratory and circulatory problems",
      "level": "core",
      "summary": "While waiting for help, work out what changed first.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Look at the patient first. Check the pulse and confirm the readings.",
            "Ask about recent changes in surgery, drugs, patient position or equipment.",
            "Interpret the capnogram together with airway pressures and BP."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Call for help immediately",
          "items": [
            "SpO2 continues to fall or fails to recover on `100%` O2.",
            "You cannot ventilate the patient or the capnogram disappears.",
            "Airway pressure rises abruptly or the patient develops wheeze, a rash or hypotension. Suspect anaphylaxis."
          ]
        },
        {
          "t": "p",
          "text": "If **SpO2 falls**, call for help, give `100%` O2 and ventilate manually. Check the pulse, capnogram, chest rise and bilateral air entry. Check ETT depth and pass a suction catheter."
        },
        {
          "t": "table",
          "head": [
            "Finding",
            "Look for"
          ],
          "rows": [
            [
              "[Desaturation](#/crisis/hypoxia)",
              "Check **DOPES** (displacement, obstruction, pneumothorax, equipment failure, stacked breaths). For severe stacking, disconnect briefly for full exhalation, reconnect and ventilate more slowly. Check for collapse and aspiration."
            ],
            [
              "[High airway pressure](#/crisis/high-airway-pressure)",
              "If only peak pressure rises, suspect increased resistance from a kink, secretions or [bronchospasm](#/crisis/bronchospasm). High plateau pressure suggests poor compliance. Check position and both sides of the chest."
            ],
            [
              "Flat capnogram",
              "Check the pulse immediately. If absent, follow the [cardiac arrest algorithm](#/crisis/cardiac-arrest). Check for disconnection or ETT displacement."
            ],
            [
              "Rising EtCO2",
              "Check minute ventilation and look for rebreathing. A persistent rise despite increased ventilation, with tachycardia, suggests [malignant hyperthermia](#/crisis/mh)."
            ],
            [
              "Wheeze and hypotension",
              "Suspect [anaphylaxis](#/crisis/anaphylaxis) even without a visible rash."
            ]
          ],
          "rowHead": true
        },
        {
          "t": "figure",
          "id": "capnography",
          "caption": "Capnograms may be normal, sloping (bronchospasm), raised at baseline (rebreathing) or flat (disconnection, oesophageal intubation or no circulation)."
        },
        {
          "t": "scenario",
          "id": "desat-intubated"
        },
        {
          "t": "h",
          "text": "Circulation"
        },
        {
          "t": "p",
          "text": "Confirm the MAP target with your consultant. Usually aim for above `65 mmHg` and within `20%` of baseline, higher in patients with hypertension, cardiac or renal disease."
        },
        {
          "t": "steps",
          "items": [
            "For **hypotension**, call your consultant. Check the pulse, cuff or arterial trace, rhythm and blood loss. Reduce excessive anaesthesia as directed.",
            "Follow the agreed plan. If HR is normal or high, give phenylephrine `50–100 mcg` IV. If bradycardic, give ephedrine `5 mg` IV. For hypovolaemia, give `250 mL` balanced crystalloid and reassess.",
            "Call for help immediately if the patient deteriorates or fails to respond to `2–3` doses. Look for bleeding or anaphylaxis."
          ]
        },
        {
          "t": "table",
          "caption": "Clues to the cause",
          "head": [
            "Cause",
            "Clues"
          ],
          "rows": [
            [
              "Excessive anaesthetic depth",
              "High end-tidal agent or propofol target, low depth reading after induction or during minimal stimulation"
            ],
            [
              "Haemorrhage or hypovolaemia",
              "Tachycardia, full suction bottle, prolonged fasting or respiratory variation in the arterial trace"
            ],
            [
              "Pneumoperitoneum or position",
              "BP falls with insufflation, head-up tilt or lowering of the legs"
            ],
            [
              "Anaphylaxis",
              "Within minutes of a drug, colloid or chlorhexidine, with wheeze or high airway pressures. Rash may be absent"
            ],
            [
              "Cardiac cause or embolism",
              "New arrhythmia or ST changes on ECG, or a sudden fall in EtCO2"
            ]
          ]
        },
        {
          "t": "crisis",
          "id": "hypotension"
        },
        {
          "t": "list",
          "items": [
            "During **laparoscopy**, CO2 insufflation may increase airway pressure and EtCO2. If [vagal bradycardia](#/crisis/bradycardia) occurs, ask the surgeon to stop insufflation immediately and release the gas. Call your consultant.",
            "For **other causes of bradycardia**, check oxygenation, spinal level, surgical traction and recent opioid or reversal doses.",
            "For **[tachycardia](#/crisis/tachycardia) or hypertension**, check anaesthetic delivery, pain, ventilation, temperature and rhythm. Look for [occult bleeding](#/crisis/haemorrhage) if BP falls."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "text": "Never give a beta-blocker for tachycardia until you know the cause. In a hypotensive patient, tachycardia may be compensating for haemorrhage, anaphylaxis or sepsis."
        },
        {
          "t": "callout",
          "kind": "local",
          "items": [
            "In elective OT, put out phenylephrine, ephedrine, atropine and sometimes adrenaline on the emergency drug tray. Draw them up only if your consultant asks.",
            "Read every label. Pharmacy-prepared phenylephrine may differ in concentration from your own dilution."
          ]
        },
        {
          "t": "details",
          "title": "Vasoactive drugs to use under consultant direction",
          "blocks": [
            {
              "t": "drug",
              "id": "phenylephrine"
            },
            {
              "t": "drug",
              "id": "ephedrine"
            },
            {
              "t": "drugs",
              "ids": [
                "atropine",
                "glycopyrrolate",
                "labetalol",
                "esmolol",
                "hydralazine"
              ],
              "title": "Drugs for HR and BP control"
            }
          ]
        },
        {
          "t": "h",
          "text": "Procedure-specific risks"
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Bone cement implantation syndrome (BCIS)",
          "items": [
            "Ask the surgeon to alert you before cementing a hip or other joint. Acknowledge the warning, increase FiO2 and have a vasopressor ready.",
            "Watch for a sudden drop in EtCO2, SpO2 or BP, arrhythmias or loss of consciousness. Tell the team you suspect BCIS, call your consultant and give `100%` O2.",
            "Support BP with a vasopressor and fluids as directed. If there is no pulse, start [CPR](#/crisis/cardiac-arrest)."
          ]
        },
        {
          "t": "list",
          "items": [
            "For a **tourniquet**, complete antibiotics before inflation. Record the time and pressure and alert the surgeon at `60 min` and `90 min`. Have a vasopressor ready before release and watch for hypotension and a rise in EtCO2.",
            "For **hysteroscopy**, agree on limits beforehand and track the irrigation deficit. Ask the surgeon to stop at `1000 mL` for glycine or `2500 mL` for saline in healthy adults. Use lower limits for older patients or cardiac or renal disease."
          ]
        },
        {
          "t": "quiz",
          "id": "maintenance-intraop-problems-review",
          "items": [
            {
              "q": "The capnogram goes flat but the ECG still shows sinus rhythm at `80`. What do you suspect and what should you check first?",
              "options": [
                "Suspect disconnection or ETT displacement. Check the circuit and ETT immediately and feel for a pulse",
                "Malignant hyperthermia",
                "Light anaesthesia",
                "Hypothermia"
              ],
              "answer": 0,
              "explain": "No CO2 is reaching the sampling port. Check for disconnection, ETT displacement or oesophageal intubation, a blocked sampling line and loss of circulation. Always feel for a pulse even if the ECG looks normal."
            },
            {
              "q": "During insufflation, HR drops to `38` and BP to `85/50`. What would you do first?",
              "options": [
                "Ask the surgeon to stop and let the gas out",
                "Give esmolol",
                "Deepen the anaesthetic",
                "Turn up the oxygen"
              ],
              "answer": 0,
              "explain": "Peritoneal stretch can trigger vagal bradycardia. Removing the stimulus usually resolves it. If bradycardia persists, give atropine or glycopyrrolate as directed by your consultant."
            }
          ]
        }
      ]
    },
    {
      "id": "emergence",
      "title": "Emergence and extubation",
      "level": "core",
      "summary": "Prepare for extubation during closure and recognise problems during emergence.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Call your consultant early. In your first month, never end a case or extubate on your own.",
            "Agree on deep or awake airway removal, analgesia and [antiemetics](#/learn/pacu/ponv).",
            "Watch the patient’s breathing continuously until the PACU nurse takes over."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Call your consultant and wait",
          "items": [
            "If your consultant is away, maintain anaesthesia, monitoring and O2. Do not give reversal or turn off the anaesthetic.",
            "Serious airway problems can occur during emergence and in PACU. Flag any difficult airway or loose teeth during handover."
          ]
        },
        {
          "t": "p",
          "text": "Prepare suction, a face mask, an oral airway and reversal. Aim to keep the patient comfortable and above `36 °C`."
        },
        {
          "t": "check",
          "id": "emergence-end-check",
          "title": "Before extubation or LMA removal",
          "items": [
            "Confirm the plan with your consultant, who must be present during your first month.",
            "Check that the agent is off, O2 is at `100%` and flow is set for washout.",
            "Confirm quantitative TOFR `> 0.9` after reversal or spontaneous recovery.",
            "Check for regular spontaneous breathing with RR above `10` and below `30` per minute and tidal volumes of `5–8 mL/kg` IBW.",
            "Confirm haemodynamic stability and SpO2 above `98%` on O2, or your consultant’s target if baseline SpO2 is lower.",
            "Have suction on and in hand, with a face mask and oral airway ready.",
            "Ensure the bite block is in, the throat pack is out and the AU nurse is present.",
            "For awake extubation, check that the patient obeys commands."
          ]
        },
        {
          "t": "steps",
          "items": [
            "Insert the bite block while the patient is deep. Biting can occlude the ETT. Forceful inspiration against obstruction risks negative pressure pulmonary oedema.",
            "Call the AU nurse back if needed.",
            "Follow the [reversal plan](#/learn/maintenance/nmb-reversal) and confirm recovery with quantitative TOF monitoring to avoid awake paralysis.",
            "Stop the volatile or IV agent when instructed. For TIVA, stop the pumps and **disconnect the lines at the IV cannula**.",
            "With monitoring in place, flush only the IV cannula. Never flush the TIVA tubing as residual remifentanil or propofol can cause apnoea in PACU.",
            "Give `100%` O2 and increase fresh gas flow to above `6 L/min` to speed up washout.",
            "Suction gently under vision, ideally while deep. Confirm the throat pack is out.",
            "For awake removal, watch for breathing, swallowing and eye opening. Wait for the patient to obey “Open your eyes.”",
            "Untape the ETT. Give or allow a deep breath, then fully deflate the cuff and remove the ETT at peak inspiration.",
            "Exhalation or coughing helps clear the cords. For an LMA, ask your consultant whether to deflate the cuff before removal.",
            "Seal the O2 mask immediately. Check bag movement, capnography and stable SpO2. If ventilation is poor or SpO2 falls, apply jaw thrust and chin lift and alert the team.",
            "Support the head and lead transfer (“Ready, steady, slide”). Follow your consultant’s advice on head-up or lateral positioning. Watch breathing throughout.",
            "Continue O2 and portable SpO2, ECG and BP monitoring. Continue capnography if the airway device is still in situ. [Hand over](#/learn/maintenance/handover) in PACU."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Deep or awake, never in between",
          "items": [
            "Breath-holding, coughing, swallowing and purposeless movement suggest **light anaesthesia**. Suction, airway removal or movement may trigger laryngospasm.",
            "Avoid stimulation and continue O2 until the patient is awake. Alert your consultant immediately if the patient becomes apnoeic or SpO2 falls."
          ]
        },
        {
          "t": "h",
          "text": "Problems during emergence"
        },
        {
          "t": "p",
          "text": "Stridor or silent inspiratory effort without airflow suggests laryngospasm. Call for help immediately and stop stimulation. Apply jaw thrust and CPAP with `100%` O2 via a tight-fitting mask. If spasm persists, prepare for your consultant to deepen anaesthesia and give suxamethonium. Never suction or pull on the ETT while the patient is bucking. If agitated, protect the patient and lines. Exclude hypoxia, pain, hypercapnia and bladder distension before sedation."
        },
        {
          "t": "crisis",
          "id": "laryngospasm"
        },
        {
          "t": "scenario",
          "id": "laryngospasm-emergence"
        },
        {
          "t": "p",
          "text": "For **delayed emergence**, call your consultant, maintain the airway and ventilate. Check drug doses, pumps, end-tidal agent concentration and quantitative TOFR. Check CO2, temperature, glucose and blood gas including sodium. Look for asymmetry of the pupils or limb movements. Call for help immediately if you find focal signs."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Thyroidectomy",
          "text": "Avoid further muscle relaxant after intubation if monitoring the recurrent laryngeal nerve. Report new hoarseness after extubation. Stridor or neck swelling is an airway emergency. Call for help immediately. Perioral or finger paraesthesia and cramps after total thyroidectomy suggest hypocalcaemia."
        },
        {
          "t": "p",
          "text": "Snoring suggests soft tissue obstruction. Perform a chin lift and jaw thrust. Call immediately for [wheeze](#/crisis/bronchospasm) or [aspiration](#/crisis/aspiration). Check for residual NMB if respiratory effort is weak. Inform your consultant immediately of any asymmetrical neurological signs."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Naloxone and flumazenil",
          "items": [
            "For **severe bradypnoea**, call for help, open the airway and bag-mask ventilate with O2 first.",
            "Your consultant decides on **reversal in OT**. Rapid naloxone administration can cause severe pain and hypertension. In PACU, see [opioid overdose](#/crisis/opioid-overdose)."
          ]
        },
        {
          "t": "quiz",
          "id": "maintenance-emergence-review",
          "items": [
            {
              "q": "Your patient coughs, holds their breath and moves aimlessly. You hear gurgling but the patient does not open their eyes to voice. What now?",
              "options": [
                "Remove the ETT before the patient bites it",
                "Suction the mouth thoroughly now",
                "Continue `100%` O2, avoid stimulation, inform your consultant and wait for the patient to be fully awake",
                "Give a small dose of suxamethonium"
              ],
              "answer": 2,
              "explain": "Suction or extubation during light anaesthesia risks laryngospasm. Continue O2, keep the bite block in and alert your consultant. Wait until the patient is awake unless your consultant deepens anaesthesia. Suction earlier while deep."
            },
            {
              "q": "The LMA comes out while the patient is still coughing and breath-holding. Stridor gives way to silence, paradoxical breathing and a flat capnogram. What comes first?",
              "options": [
                "Reinsert the LMA",
                "Call for help, apply jaw thrust and give `100%` O2 with gentle CPAP and a tight two-handed mask seal",
                "Give naloxone",
                "Sit the patient up and ask them to cough"
              ],
              "answer": 1,
              "explain": "LMA removal during light anaesthesia triggered laryngospasm. Call for help, apply jaw thrust and give `100%` O2 with CPAP and a tight seal. Your consultant may give propofol and suxamethonium if spasm persists."
            }
          ]
        }
      ]
    },
    {
      "id": "handover",
      "title": "Handing over to PACU",
      "level": "core",
      "summary": "Tell the PACU team what to expect and what to do over the next hour.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "The primary anaesthetic team hands over **every patient** to the PACU nurse and MO.",
            "**Stabilise the patient first.** Call for help and attend to the airway before starting handover.",
            "**Follow the handbook sequence.** Include allergies, drug timings, problems, plans and destination."
          ]
        },
        {
          "t": "list",
          "items": [
            "Attach the monitors, give O2 and check breathing and initial observations.",
            "Complete the anaesthetic chart, including events, fluids, drugs, doses and times.",
            "Ask the nurse “Ready for handover?” and wait until you have their attention."
          ]
        },
        {
          "t": "table",
          "head": [
            "Item",
            "What to say"
          ],
          "rowHead": true,
          "rows": [
            [
              "History",
              "Age, sex, allergies, ASA status and reason, OSA, DM and airway concerns"
            ],
            [
              "Operation",
              "Procedure and side"
            ],
            [
              "Anaesthetic",
              "GA, airway device and details of any spinal or block"
            ],
            [
              "Analgesia",
              "Drugs, doses and times, particularly the last opioid dose"
            ],
            [
              "Antiemetics",
              "Drugs and times so the team can choose a different class for rescue"
            ],
            [
              "Fluids",
              "Crystalloid, colloid, blood products, losses and urine output"
            ],
            [
              "Problems",
              "Hypotension, airway difficulty, bleeding or unexpected events, if any"
            ],
            [
              "Watch for",
              "Anticipated problems, plans for pain, PONV and O2, and when to call for help"
            ],
            [
              "Destination",
              "General ward with or without VitalScout, HD or ICU"
            ]
          ],
          "caption": "PACU handover in the order given in the handbook"
        },
        {
          "t": "tool",
          "id": "handover"
        },
        {
          "t": "script",
          "title": "Example of a PACU handover",
          "lines": [
            "“This gentleman is `30`, NKDA, ASA `2` for smoking and BMI `33`.”",
            "“He had a right ankle ORIF under GA with a size `4` i-gel and no muscle relaxant. We did a right popliteal sciatic block at `09:05` with `20 mL` of `0.375%` ropivacaine.”",
            "“He had IV paracetamol `1 g` at `09:15`, parecoxib `40 mg` at `09:20` and morphine `5 mg` in total, last at `10:40`. We gave dexamethasone `8 mg` after induction and ondansetron `4 mg` at `10:45`.”",
            "“He had `1.5 L` Hartmann’s with minimal blood loss and no issues.”",
            "“Protect his numb right foot and lower leg. Start oral analgesia before the block wears off tonight. He’s for the general ward. Any questions?”"
          ]
        },
        {
          "t": "h",
          "text": "What else should I hand over?"
        },
        {
          "t": "list",
          "items": [
            "For a **difficult airway**, give the Cormack–Lehane grade and the technique that worked.",
            "For a **block or spinal**, include the LA, dose, time, expected duration and how to protect the numb limb.",
            "Give the **pump settings** for PCA, epidural or insulin infusions.",
            "State which **antibiotic** was given, when and when to repeat it.",
            "After **sugammadex**, advise extra protection for `7 days` with hormonal contraception.",
            "Mention the latest results for haemoglobin, glucose or K.",
            "Include **instructions** for the patient’s own CPAP for OSA, glucose monitoring, positioning and drains.",
            "Specify **whom to call** and how to reach them."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "items": [
            "The PACU MO manages straightforward pain and PONV. Inform the primary anaesthetist if problems persist or are severe.",
            "The primary anaesthetic MO escorts patients to HD. Complete the PACU discharge note even for HD patients."
          ]
        },
        {
          "t": "details",
          "title": "Taking over a case in OT",
          "blocks": [
            {
              "t": "p",
              "text": "Hand over during a quiet period. Never hand over during induction, emergence or a crisis."
            },
            {
              "t": "list",
              "items": [
                "Summarise the history, allergies, airway device and any airway difficulty.",
                "Check the agent or TIVA settings, other infusions and lines together.",
                "Give the times of opioids, the last muscle relaxant, antibiotic and antiemetics, including when to repeat the antibiotic.",
                "Update your colleague on fluids, blood loss and any blood products given.",
                "Mention problems so far and the plan for analgesia, emergence and postoperative disposition.",
                "Explain whom to call and where to find the consultant."
              ]
            },
            {
              "t": "p",
              "text": "Ask the person taking over to repeat the key points. Stay until they say “I have the patient.”"
            }
          ]
        },
        {
          "t": "check",
          "id": "emergence-handover-check",
          "title": "Before you leave PACU",
          "items": [
            "Check that monitoring and O2 are in place and breathing and observations are stable.",
            "Ensure the nurse has heard the full handover and answer any questions.",
            "Confirm allergies, drugs given and timings.",
            "Explain the analgesia, PONV and block plans.",
            "Confirm the destination and when to call.",
            "Complete the anaesthetic chart and write postoperative orders as directed by your consultant."
          ]
        },
        {
          "t": "quiz",
          "id": "maintenance-handover-review",
          "items": [
            {
              "q": "As the PACU nurse attaches the monitors, the patient is snoring and SpO2 is `90%`. What should you do first?",
              "options": [
                "Start the handover so the nurse knows the history",
                "Open the airway with jaw thrust and chin lift, check O2 delivery and alert the team. Hand over once stable",
                "Leave it to the nurse as the patient is already in PACU",
                "Write the post-operative orders first"
              ],
              "answer": 1,
              "explain": "You are responsible until handover. Relieve the obstruction and ensure the patient is stable before handing over."
            },
            {
              "q": "What belongs in PACU handover?",
              "options": [
                "Allergies",
                "The time of the last opioid dose",
                "The block given and when it will wear off",
                "Where the patient goes next",
                "Every intraoperative BP reading"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "Include all except the full list of BP readings. Summarise the problem and response, e.g. “BP dropped after induction and settled with two doses of ephedrine.” Individual readings are on the chart."
            }
          ]
        }
      ]
    }
  ]
};
