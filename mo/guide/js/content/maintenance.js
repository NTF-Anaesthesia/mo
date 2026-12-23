export default {
  "id": "maintenance",
  "title": "Maintenance and emergence",
  "group": "workflow",
  "summary": "Monitor the patient, respond to changes and guide a safe wake-up and handover.",
  "topics": [
    {
      "id": "vigilance-depth",
      "title": "Vigilance, depth and ventilation",
      "level": "core",
      "summary": "Connect what you see at the table to the monitor and ventilator.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Keep the patient, monitors and surgical field in view. Repeat your scan every few minutes and after any change.",
            "Paralysis hides movement. Check that anaesthetic is reaching the patient.",
            "Set tidal volume by height and follow the trend in expired carbon dioxide."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "Total intravenous anaesthesia (TIVA)",
          "items": [
            "At NTFGH we strongly recommend electroencephalogram (EEG) monitoring with bispectral index (BIS) or SedLine throughout [TIVA](#/learn/setup/tiva-eeg)."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "The handbook's rule",
          "text": "At NTFGH we call for help first for anything unusual. Even if just uneasy, ask your consultant early."
        },
        {
          "t": "check",
          "id": "maintenance-settle-check",
          "title": "Before you settle after induction",
          "items": [
            "Alarms on, with sensible limits",
            "Non-invasive blood pressure (BP) cycling every `3–5 min`",
            "Drip running. Cannula site visible or checked",
            "Eyes taped. Arms and pressure points padded",
            "Temperature probe in and warming on for cases over `30 min`",
            "Agent, oxygen and ventilator set to the plan",
            "Antibiotic given and its time charted",
            "TIVA: line traced from pump to cannula. Brain-wave depth monitor (BIS or SedLine) on",
            "Chart up to date"
          ]
        },
        {
          "t": "steps",
          "items": [
            {
              "title": "Patient.",
              "text": "Colour, chest following ventilator, movement or frowning, taped eyes, arm position, pressure points and cannula swelling."
            },
            {
              "title": "Monitors.",
              "text": "Oxygen saturation (SpO2) and trace, capnogram and end-tidal carbon dioxide (EtCO2), airway pressure, pulse and rhythm."
            },
            {
              "title": "Trends.",
              "text": "Last blood pressure (BP) cycle and trend, end-tidal agent, inspired oxygen and temperature."
            },
            {
              "title": "Machine and drugs.",
              "text": "Check delivered ventilation, vaporiser level, pump targets, running status and remaining volumes."
            },
            {
              "title": "Surgery.",
              "text": "Current and next stage, suction and swabs."
            },
            "Chart drugs, doses and times immediately."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Never",
          "items": [
            "Hand over face to face to your consultant before leaving even briefly.",
            "Never silence alarms without checking patient and cause.",
            "Ask consultant before every relaxant top-up. Surgery may be ending."
          ]
        },
        {
          "t": "h",
          "text": "Is the patient deep enough?"
        },
        {
          "t": "p",
          "text": "Check age and end-tidal agent against age-adjusted minimum alveolar concentration (MAC), the level preventing movement at incision in half of patients. Look for rising pulse or blood pressure (BP), tears and sweating. Watch especially during difficult intubation, rapid sequence induction, shock and emergence."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "The patient moves or coughs during surgery",
          "items": [
            "Ask the surgeon to pause and call your consultant.",
            "The usual fix is a small bolus of propofol or opioid and more agent: your consultant decides how much.",
            "Find the cause: empty syringe, disconnected line, cannula out of the vein, vaporiser empty or off."
          ]
        },
        {
          "t": "details",
          "title": "MAC and inhaled agents",
          "blocks": [
            {
              "t": "list",
              "items": [
                "At age `40`, `1 MAC` is roughly [sevoflurane](#/drugs/sevoflurane) `2–2.2%`, [desflurane](#/drugs/desflurane) `6–6.6%` or nitrous oxide (N2O) `104%`. MAC falls about `6%` per decade after `40`.",
                "**MAC-awake** is the concentration at which half respond to a command. Typically `0.3–0.4 MAC` (handbook `0.2 MAC`).",
                "**N2O** limits inspired oxygen, raises pulmonary pressure and increases nausea and vomiting. It expands trapped gas. Avoid with pneumothorax, obstructed bowel, middle ear surgery or an intraocular gas bubble."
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
                "**Frontal EEG** suggests adequate depth at BIS `40–60` or SedLine `25–50`.",
                "**BIS** above `60` may indicate light anaesthesia. Prolonged readings below `40` suggest excess drug and hypotension risk.",
                "**Interpret trends clinically** as ketamine and muscle activity raise readings. Nitrous oxide barely affects them."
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
          "text": "Volume control delivers a set volume at varying pressure. Pressure control limits pressure, so watch for falling expired volumes. Follow end-tidal carbon dioxide (EtCO2) and inspired oxygen fraction (FiO2)."
        },
        {
          "t": "table",
          "caption": "Starting settings for an adult (adjust with your consultant)",
          "head": [
            "Setting",
            "Start with",
            "Why"
          ],
          "rows": [
            [
              "Tidal volume",
              "`6–8 mL/kg` predicted body weight (PBW)",
              "Use height-based PBW below. Large breaths injure lungs"
            ],
            [
              "Positive end-expiratory pressure (PEEP)",
              "`5 cmH2O`",
              "Keeps small airways open, limits collapse"
            ],
            [
              "Rate",
              "`10–14` per minute",
              "Then adjust to the EtCO2"
            ],
            [
              "EtCO2",
              "`35–45 mmHg`",
              "Raise the rate or volume to bring it down. Laparoscopy often needs more"
            ],
            [
              "FiO2",
              "`0.3–0.5` if well",
              "Avoid excess oxygen"
            ],
            [
              "Plateau",
              "Below `30 cmH2O`",
              "Inspiratory hold measures pressure without flow. Investigate higher values (overstretch)"
            ],
            [
              "Breathing in : out (I:E ratio)",
              "`1:2`",
              "Longer breathing out (`1:3` or more) in asthma and chronic obstructive pulmonary disease (COPD), to avoid stacking breaths"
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
          "title": "Ask first",
          "text": "Recruitment (sustained high pressure to reopen lung), major PEEP changes and mode switches can sharply drop blood pressure. Involve your consultant."
        },
        {
          "t": "callout",
          "kind": "tip",
          "text": "Keep supraglottic airway peak pressure below about `20 cmH2O` to prevent cuff leaks and gastric inflation."
        },
        {
          "t": "details",
          "title": "Fresh gas flow in a circle system",
          "blocks": [
            {
              "t": "figure",
              "id": "circle-system",
              "caption": "The circle system: fresh gas joins the circuit, CO2 is absorbed, and exhaled gas is reused."
            },
            {
              "t": "callout",
              "kind": "local",
              "text": "The handbook warns that sevoflurane forms compound A at fresh gas flows below `2 L/min`, which damaged kidneys in rats."
            },
            {
              "t": "list",
              "items": [
                "**Modern absorbents** allow many departments `0.5–1 L/min` once stable, reducing cost and emissions. Human kidney injury remains unproven.",
                "**Low flows** risk falling inspired oxygen and dial mismatch. Set inspired oxygen alarm ≥ `0.3`. Watch end-tidal levels."
              ]
            }
          ]
        },
        {
          "t": "p",
          "text": "For a sudden change, use [breathing and circulation problems](#/learn/maintenance/intraop-problems)."
        },
        {
          "t": "quiz",
          "id": "maintenance-vigilance-depth-review",
          "items": [
            {
              "q": "Tears, rising pulse and low end-tidal agent after paralysis. What first?",
              "options": [
                "Call and check anaesthetic delivery",
                "Give more relaxant",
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
              "explain": "At fixed pressure a stiffer lung accepts less gas."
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
            "Allowable blood loss (ABL) guides planning. Rapid bleeding may need blood earlier.",
            "Check every unit with a second person. Warm blood and watch for reactions."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Suction** subtract wash fluid.",
            "**Swabs** each gram above dry weight ≈ `1 mL` blood.",
            "**Drapes, gowns and floor** visual estimates usually underestimate."
          ]
        },
        {
          "t": "details",
          "title": "Handbook estimates can overstate fluid needs",
          "blocks": [
            {
              "t": "table",
              "caption": "The handbook numbers (they overestimate: see below)",
              "head": [
                "What",
                "Rule, and a `70 kg` example"
              ],
              "rows": [
                [
                  "Maintenance (4-2-1)",
                  "First `10 kg` at `4 mL/kg/h`, next `10 kg` at `2 mL/kg/h`, remainder `1 mL/kg/h`. At `70 kg`, `40 + 20 + 50 = 110 mL/h`"
                ],
                [
                  "Fasting deficit",
                  "Hours fasted × maintenance. At `70 kg` after `8 h`, `880 mL`"
                ],
                [
                  "Insensible losses",
                  "`3–15 mL/kg/h` by surgical extent. At `70 kg`, `210–1050 mL/h`"
                ],
                [
                  "Classic blood replacement",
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
            "**Maintenance** adults need nearer `25–30 mL/kg` daily (`75–90 mL/h` at `70 kg`).",
            "**Clear fluids** until `2 h` preoperatively leave little deficit. Avoid full replacement.",
            "**Modest bleeding** start around `1:1.5` (`1.5 mL` balanced crystalloid per `1 mL` lost). Assess response.",
            "**Further boluses** about `250 mL` for low blood pressure (BP) with tachycardia, ongoing bleeding or oliguria with other signs. Reassess.",
            "**Catheter target** `0.5 mL/kg/h`. Stress hormones alone reduce urine. Avoid fluid for isolated low output."
          ]
        },
        {
          "t": "h",
          "text": "When might we need blood?"
        },
        {
          "t": "p",
          "text": "**ABL = blood volume × (initial − minimum haematocrit) ÷ initial haematocrit.** Haemoglobin works too. Consultant sets minimum."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Blood volume: the handbook figures look low",
          "items": [
            "**Adults** handbook men `60 mL/kg`, women `50 mL/kg` give more cautious ABL than calculator and texts (respectively `70 mL/kg`, `65 mL/kg`).",
            "**Handbook** newborns `90 mL/kg`, infants `80 mL/kg`. Watch patient and bleeding. ABL only guides."
          ]
        },
        {
          "t": "tool",
          "id": "abl"
        },
        {
          "t": "list",
          "items": [
            "**Stable patients:** most are transfused around haemoglobin `7 g/dL`, or `8 g/dL` with cardiovascular disease or orthopaedic surgery.",
            "**Rapid bleeding or acute myocardial ischaemia** individualise earlier transfusion using point-of-care haemoglobin and trends.",
            "**Massive bleeding** call early and use [haemorrhage card](#/crisis/haemorrhage)."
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
                    "ABO, RhD and unusual antibodies.",
                    "No units reserved.",
                    "Negative screen allows rapid issue on request."
                  ]
                },
                {
                  "title": "Crossmatch",
                  "items": [
                    "Tests and reserves specific compatible units for patient.",
                    "For likely transfusion."
                  ]
                }
              ]
            },
            {
              "t": "list",
              "items": [
                "Use hospital maximum surgical blood ordering schedule. Check sample expiry.",
                "**Antibodies** notify consultant immediately. Matching may take hours or days.",
                "**Life-threatening bleeding** consultant may request unmatched emergency group O."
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
            "Bring unit and prescription or transfusion form.",
            "Match name, identity number and birth date across band, label and form.",
            "Verify group, unit number, prescribed product, expiry and special requirements against form.",
            "Check bag intact without clots or discolouration.",
            "Record start and observations. Monitor closely first `15 min` if awake and throughout anaesthesia."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "text": "Any discrepancy or doubt, return unused. ABO incompatibility usually reflects checking errors and can kill."
        },
        {
          "t": "h",
          "text": "If you suspect a reaction"
        },
        {
          "t": "steps",
          "items": [
            "Stop transfusion. Maintain intravenous access with saline.",
            "Call help, consultant and blood bank immediately.",
            "Support airway and BP, `100%` oxygen. Give adrenaline for [anaphylaxis](#/crisis/anaphylaxis).",
            "Recheck patient against unit. Warn blood bank of mismatch immediately as another patient may have swapped blood.",
            "Return bag and giving set with requested fresh samples. Document."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "text": "Fever with low BP or rigors suggests incompatibility or contamination, especially platelets. Never restart without blood bank and senior clearance."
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
                  "Wrong blood (ABO incompatible)",
                  "Low BP, tachycardia, fever, dark red urine, wound or drip oozing. Awake patients report cannula or back pain or dread",
                  "Within minutes, even after a few mL"
                ],
                [
                  "Allergic or anaphylactic",
                  "From an itchy rash to wheeze, high airway pressure and low BP",
                  "Minutes"
                ],
                [
                  "Febrile (non-haemolytic)",
                  "Fever and shivering, otherwise stable (diagnosis of exclusion: still stop and check for haemolysis or sepsis)",
                  "During or within hours"
                ],
                [
                  "Fluid overload (TACO)",
                  "Breathlessness or falling saturation, high BP, fluid on the lungs. Elderly, small, heart or kidney disease (responds to oxygen, sitting up and diuretics)",
                  "Within `12 h`"
                ],
                [
                  "Lung injury (TRALI)",
                  "Falling saturation and fluid on the lungs without overload, often with fever and low BP (supportive oxygen or ventilation. Diuretics do not fix it)",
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
              "q": "Hourly 4-2-1 estimate at `60 kg`?",
              "options": [
                "`100 mL/h`",
                "`60 mL/h`",
                "`120 mL/h`"
              ],
              "answer": 0,
              "explain": "Add `40 + 20 + 40 mL/h`."
            },
            {
              "q": "Low urine output alone with warm hands and stable circulation?",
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
      "summary": "Use measured block depth and the relaxant given to choose reversal with your consultant.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Muscle relaxants provide neither sleep nor pain relief. Maintain anaesthesia and ventilation.",
            "Measure train-of-four (TOF) at the thumb. Four visible twitches can hide weakness.",
            "Confirm a measured ratio above `0.9` before waking and extubation."
          ]
        },
        {
          "t": "details",
          "title": "Relaxant choice and intravenous (IV) doses",
          "blocks": [
            {
              "t": "p",
              "text": "All can cause anaphylaxis, especially rocuronium and suxamethonium."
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
          "title": "Suxamethonium: when to avoid it",
          "items": [
            "**Arrest risk from potassium rise** avoid with high potassium, prolonged immobility or injuries below.",
            "Avoid from `1–2 days` after burns, crush injury or denervation (including spinal cord injury or stroke with paralysis). Avoid in motor neurone disease and Guillain–Barré syndrome.",
            "Avoid with personal or family history of malignant hyperthermia or suxamethonium apnoea (rare enzyme deficiency prolonging block for hours).",
            "Avoid in muscular dystrophies, myotonia and other muscle disorders.",
            "Raised intracranial or eye pressure requires consultant decision."
          ]
        },
        {
          "t": "p",
          "text": "Check anaesthetic depth if the patient strains. Ask your consultant before every top-up and confirm how much surgery remains. Avoid late doses. If weakness persists, keep the patient asleep and ventilated and call your consultant."
        },
        {
          "t": "h",
          "text": "Measure recovery"
        },
        {
          "t": "p",
          "text": "Stimulate the ulnar nerve at the wrist and measure thumb movement. Eye muscles recover earlier."
        },
        {
          "t": "dl",
          "items": [
            {
              "term": "TOF count",
              "def": "Thumb twitches (`0–4`)."
            },
            {
              "term": "TOF ratio",
              "def": "Fourth twitch divided by first quantifies fade."
            },
            {
              "term": "Post-tetanic count (PTC)",
              "def": "With zero TOF twitches, count single responses after rapid stimulation. Higher counts suggest earlier recovery."
            }
          ]
        },
        {
          "t": "figure",
          "id": "tof",
          "caption": "Equal twitches without block, fade then fewer twitches as non-depolarising block deepens."
        },
        {
          "t": "h",
          "text": "Intravenous reversal"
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
              "Wait asleep. Emergency only, consultant may choose `16 mg/kg`"
            ],
            [
              "TOF `0`, PTC ≥ `1` (deep)",
              "Ineffective",
              "`4 mg/kg`"
            ],
            [
              "TOF `1`",
              "Unreliable, wait",
              "Ask consultant (`4 mg/kg` or wait for second twitch)"
            ],
            [
              "TOF `2–3` (moderate)",
              "Wait",
              "`2 mg/kg`"
            ],
            [
              "TOF `4`, TOF ratio below `0.4` (shallow)",
              "Slow, unreliable. Wait",
              "`2 mg/kg` preferred"
            ],
            [
              "TOF `4`, TOF ratio `0.4` to below `0.9` (minimal)",
              "`0.05 mg/kg` with anticholinergic (`0.02–0.04 mg/kg` may suffice)",
              "`2 mg/kg`"
            ],
            [
              "Measured TOF ratio ≥ `0.9`",
              "Unnecessary, may cause weakness",
              "Unnecessary"
            ]
          ],
          "caption": "After atracurium use only neostigmine. Sugammadex reverses rocuronium and vecuronium only. Handbook target before waking and extubation is a measured ratio above `0.9`."
        },
        {
          "t": "callout",
          "kind": "local",
          "title": "Reversal stock",
          "items": [
            "At NTFGH we keep reversal agents in the top drug drawer. Locate sugammadex in week one."
          ]
        },
        {
          "t": "h",
          "text": "Neostigmine"
        },
        {
          "t": "list",
          "items": [
            "Neostigmine preserves acetylcholine to compete with relaxant. It cannot overcome deep block. Never exceed `5 mg` as toxicity increases.",
            "Always add atropine or glycopyrrolate to counter bradycardia, secretions and bronchospasm."
          ]
        },
        {
          "t": "steps",
          "items": [
            "Confirm minimal block quantitatively and consultant choice.",
            "Handbook neostigmine `2.5 mg` (`1 mL`) with glycopyrrolate `0.4 mg` (`2 mL`) or atropine `0.9 mg` (`1.5` vials, `1.5 mL`).",
            "Label both drugs if combining neostigmine and glycopyrrolate.",
            "Give over `1 min` monitoring pulse and electrocardiogram.",
            "Plan ahead for peak at `7–10 min`. Recheck TOF before waking."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "items": [
            "Glycopyrrolate acts slower with less tachycardia and stays outside brain.",
            "Faster atropine briefly accelerates pulse. Bradycardia may follow at peak neostigmine.",
            "Watch for bronchospasm and bradycardia with asthma, heart block or slow pulse."
          ]
        },
        {
          "t": "h",
          "text": "Sugammadex"
        },
        {
          "t": "list",
          "items": [
            "**Total body weight** unless consultant chooses lower weight in severe obesity. Underdosing to save vials risks recurrent block in recovery.",
            "**Emergency reversal (`16 mg/kg`):** about `3 min` after rocuronium `1.2 mg/kg` permits waking (over `1 g` for a `70 kg` adult — several vials).",
            "**Can’t intubate, can’t oxygenate (CICO)** reversal cannot guarantee airway rescue.",
            "**Repeat paralysis within `24 h`** warn consultant rocuronium may act unpredictably.",
            "**Monitor during injection** for rare anaphylaxis or profound bradycardia. Not recommended in severe kidney failure."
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
          "title": "After sugammadex: a woman on hormonal contraception",
          "lines": [
            "“Your muscle relaxant reversal can make hormonal contraception less reliable.”",
            "“If you take the pill, follow your missed-pill instructions. Keep taking it and use condoms for `7 days`.”",
            "“For an implant, injection, patch, ring or hormonal coil, use an extra barrier such as condoms for `7 days`.”"
          ]
        },
        {
          "t": "p",
          "text": "Explain when awake enough to remember. Hand over to the post-anaesthesia care unit (PACU)."
        },
        {
          "t": "p",
          "text": "**Suxamethonium** cannot be reversed. It normally wears off in `5–10 min`. If it does not (suxamethonium apnoea), keep the patient asleep and ventilated and call your consultant."
        },
        {
          "t": "quiz",
          "id": "maintenance-nmb-reversal-review",
          "items": [
            {
              "q": "Surgery ends early, `25 min` after rocuronium. There are no TOF twitches and post-tetanic count is `2`. Which reversal fits?",
              "options": [
                "Neostigmine `2.5 mg` with glycopyrrolate `0.4 mg`",
                "Sugammadex `2 mg/kg`",
                "Sugammadex `4 mg/kg`",
                "Sugammadex `16 mg/kg`"
              ],
              "answer": 2,
              "explain": "Deep block requires sugammadex `4 mg/kg`. Neostigmine fails, `2 mg/kg` risks recurrent block and `16 mg/kg` is reserved for immediate reversal after intubating doses."
            },
            {
              "q": "After atracurium, TOF count `4`, ratio `0.5`. Which reversal?",
              "options": [
                "Sugammadex `2 mg/kg`",
                "Neostigmine with glycopyrrolate or atropine",
                "Nothing: wait for it to wear off",
                "Naloxone"
              ],
              "answer": 1,
              "explain": "Sugammadex cannot reverse atracurium. This measured ratio permits neostigmine with an anticholinergic."
            }
          ]
        }
      ]
    },
    {
      "id": "temp-pos-abx",
      "title": "Temperature, positioning and antibiotics",
      "level": "core",
      "summary": "Plan warming and prophylaxis before incision and protect the patient during each move.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Keep core temperature at least `36 °C`.",
            "Agree prophylaxis with the surgeon and consultant. Check allergies before giving it.",
            "The anaesthetist leads each move and protects the head and airway."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Measure** before induction. For cases over `30 min` monitor continuously or at least every `30 min` with nasopharyngeal, oesophageal or bladder probe.",
            "**Forced air** from start for these cases, before induction if already cold.",
            "**Warm** fluids above about `500 mL` and all blood.",
            "**Cover** everything outside surgical field."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "items": [
            "At NTFGH we keep the Bair Hugger with tourniquet and sevoflurane in last drug drawer. Request Hotline fluid warmer.",
            "After securing airway insert temperature probe with gastric tube and bite block ([induction step 14](#/learn/induction/ga-steps))."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "items": [
            "Never use the warming hose under drapes without blanket (burns).",
            "Rising end-tidal CO2 despite ventilation plus fast pulse suggests [malignant hyperthermia](#/crisis/mh). Call now. Fever often comes late."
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
              "Within `60 min` before incision, usually at or just after induction"
            ],
            [
              "Tourniquet",
              "Finish before inflation"
            ],
            [
              "Vancomycin",
              "Start `60–120 min` before incision. Maximum `10 mg/min` over at least `60 min`, longer for larger doses. Rapid infusion risks flushing and hypotension"
            ],
            [
              "Long case",
              "Repeat cefazolin every `4 h` from first dose with normal renal function"
            ],
            [
              "Blood loss over `1.5 L`",
              "Redose cefazolin"
            ],
            [
              "Adult cefazolin",
              "`2 g` intravenously (IV), `3 g` at ≥ `120 kg`"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "Recheck allergies at sign in and before dosing.",
            "**Bolus** cefazolin or amoxicillin–clavulanate over `3–5 min`.",
            "**Never push** clindamycin or metronidazole (infuse `20–60 min`) or vancomycin (see table).",
            "**Watch `10 min`** for flushing, rash, falling blood pressure (BP), rising airway pressure or wheeze.",
            "**Under drapes** BP or airway pressure changes may precede visible rash. Suspect anaphylaxis early."
          ]
        },
        {
          "t": "details",
          "title": "Penicillin reactions and alternatives",
          "blocks": [
            {
              "t": "list",
              "items": [
                "**Nausea, diarrhoea or remote non-itchy rash** cefazolin usually suitable. Different allergy-recognised side chains make cross-reaction rare. Inform consultant.",
                "**Penicillin anaphylaxis** swelling, wheeze or collapse. Tell consultant before dosing. They may still choose cefazolin.",
                "**Blisters, peeling, mouth ulcers or any cephalosporin reaction** withhold cefazolin pending consultant decision. Protocol alternatives include clindamycin or vancomycin."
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
          "text": "Moving together"
        },
        {
          "t": "steps",
          "items": [
            "Gather enough people. Person at head calls “Ready, steady, move.” Disconnect circuit only on consultant request.",
            "Check monitors attached and complete checklist below. Fit angle board at step 16."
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
                "Protect by"
              ],
              "rows": [
                [
                  "Supine",
                  "Ulnar nerve at elbow, brachial plexus stretch",
                  "Palms up or in. Pad occiput and limbs as below"
                ],
                [
                  "Lithotomy",
                  "Outer knee (common peroneal nerve), falling blood pressure (BP) lowering legs",
                  "Two people move both legs together. Pad outer knees. Fingers clear of table break"
                ],
                [
                  "Lateral",
                  "Lower shoulder, arm, eye and ear. Tube movement",
                  "Chest roll below armpit. Align head on pillow, cushion knees apart"
                ],
                [
                  "Prone",
                  "Eye pressure risks blindness, face compression, tube slip, compressed abdomen",
                  "Check eyes often. Support chest and pelvis, leave abdomen free. Observe arm limit below"
                ],
                [
                  "Head down",
                  "Bronchial intubation, rising airway pressure, facial swelling",
                  "Recheck depth and bilateral air entry"
                ],
                [
                  "Head up",
                  "Low BP, arm cuff overestimates brain pressure",
                  "Treat early. Ask consultant target"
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
            "Capnograph trace and airway pressure as before",
            "Tube depth at the teeth unchanged. Both sides of the chest moving",
            "Drip running. Cannula and lines not kinked",
            "Eyes taped, nothing pressing on them",
            "Arms out at less than `90°`. Elbows, knees and heels padded",
            "No skin touching metal. Diathermy plate secure",
            "Angle board in place and circuit secured",
            "Temperature probe in and warming on"
          ]
        },
        {
          "t": "quiz",
          "id": "maintenance-temp-pos-abx-review",
          "items": [
            {
              "q": "When should cefazolin precede knee replacement with a thigh tourniquet?",
              "options": [
                "Just after the tourniquet goes up",
                "Before the tourniquet is inflated, within `60 min` before incision",
                "At the end, when the tourniquet comes down",
                "Only if the case lasts more than `4 h`"
              ],
              "answer": 1,
              "explain": "Inflation prevents drug reaching the leg. Finish beforehand for adequate levels at incision."
            },
            {
              "q": "Cefazolin `2 g` at 08:45, laparotomy from 09:00. At 12:45 another hour remains. Next step?",
              "options": [
                "Nothing: one dose covers the whole operation",
                "Tell your consultant that the cefazolin is due again, `4 h` after the first dose",
                "Switch to a different antibiotic",
                "Wait until blood loss reaches `1.5 L`"
              ],
              "answer": 1,
              "explain": "Repeat every `4 h` from first dose or after blood loss over `1.5 L` to maintain cover through closure. Chart timing."
            }
          ]
        }
      ]
    },
    {
      "id": "intraop-problems",
      "title": "Intra-op breathing and circulation problems",
      "level": "core",
      "summary": "Use the sequence of changes to narrow the cause while help arrives.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Look at the patient first. Check the pulse and confirm the readings.",
            "Ask what changed last in the surgery, drugs, position or equipment.",
            "Read the capnogram alongside airway pressure and blood pressure (BP)."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Call for help now if",
          "items": [
            "Saturation is falling and not recovering on `100%` oxygen.",
            "You can't ventilate, or the capnograph trace has gone.",
            "Airway pressure is suddenly very high, or there is wheeze, rash or low blood pressure (BP): think anaphylaxis."
          ]
        },
        {
          "t": "p",
          "text": "**Falling saturation** — call for help, give `100%` oxygen and hand-ventilate. Check pulse, capnogram, chest movement and both breath sounds. Inspect tube depth and pass a suction catheter."
        },
        {
          "t": "table",
          "head": [
            "Finding",
            "Look for"
          ],
          "rows": [
            [
              "[Falling saturation](#/crisis/hypoxia)",
              "**DOPES** — displacement, obstruction, pneumothorax, equipment failure, stacked breaths. For severe breath stacking disconnect briefly to allow full exhalation, reconnect and ventilate more slowly. Consider collapse and aspiration."
            ],
            [
              "[High pressure](#/crisis/high-airway-pressure)",
              "Peak alone rising suggests resistance from kink, secretions or [bronchospasm](#/crisis/bronchospasm). High plateau suggests reduced compliance. Check position and both sides of the chest."
            ],
            [
              "Flat carbon dioxide trace",
              "Disconnection, displaced tube or loss of circulation. Check pulse immediately. If pulseless use [cardiac arrest](#/crisis/cardiac-arrest)."
            ],
            [
              "Rising end-tidal carbon dioxide",
              "Check minute ventilation and rebreathing. Persistent rise despite more ventilation with tachycardia suggests [malignant hyperthermia](#/crisis/mh)."
            ],
            [
              "Wheeze and low BP",
              "Consider [anaphylaxis](#/crisis/anaphylaxis) even without a visible rash."
            ]
          ],
          "rowHead": true
        },
        {
          "t": "figure",
          "id": "capnography",
          "caption": "Capnograph shapes: normal, sloping (bronchospasm), raised baseline (rebreathing) and flat (disconnection, oesophageal tube or no circulation)."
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
          "text": "Confirm mean arterial pressure (MAP) goal. Usually above `65 mmHg` within `20%` of baseline, higher with hypertension, cardiac or renal disease."
        },
        {
          "t": "steps",
          "items": [
            "**Hypotension** — call your consultant. Check pulse, cuff or arterial trace, rhythm and blood loss. Reduce excessive anaesthetic as directed.",
            "Follow the agreed plan. For a normal or fast pulse give phenylephrine `50–100 mcg` IV, for a slow pulse ephedrine `5 mg` IV. If dry, give `250 mL` balanced crystalloid and reassess.",
            "Escalate immediately for deterioration or after `2–3` ineffective doses. Look for bleeding or anaphylaxis."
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
              "Too deep",
              "High end-tidal agent or propofol target, low depth-monitor reading, after induction or in a quiet spell"
            ],
            [
              "Bleeding or dry",
              "Fast heart, full suction, long fast, arterial trace swinging with breaths"
            ],
            [
              "Pneumoperitoneum or position",
              "Starts with insufflation, head-up tilt or legs coming down"
            ],
            [
              "Anaphylaxis",
              "Minutes after a drug, colloid or chlorhexidine. Wheeze, high airway pressure. The rash may be missing"
            ],
            [
              "Heart or embolism",
              "New arrhythmia or ST-segment changes on the electrocardiogram (ECG). Sudden fall in end-tidal CO2"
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
            "**Laparoscopy** — carbon dioxide pneumoperitoneum can raise airway pressure and end-tidal carbon dioxide. Sudden [vagal bradycardia](#/crisis/bradycardia) during insufflation needs an immediate pause. Ask the surgeon to release the gas and call your consultant.",
            "**Other slow pulses** — check oxygenation, spinal height, traction and recent opioids or reversal.",
            "**[Tachycardia](#/crisis/tachycardia) or high BP** — assess anaesthetic delivery, pain, ventilation, temperature and rhythm. Look for [hidden bleeding](#/crisis/haemorrhage) if pressure falls."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "text": "Never give a beta-blocker for a fast heart before you know why it is fast. With low BP, the fast heart is compensating for bleeding, anaphylaxis or sepsis."
        },
        {
          "t": "callout",
          "kind": "local",
          "items": [
            "Elective emergency tray holds phenylephrine, ephedrine, atropine and sometimes adrenaline. Draw up only on consultant request.",
            "Read every label. Pharmacy and hand-diluted phenylephrine strengths vary."
          ]
        },
        {
          "t": "details",
          "title": "Circulation drugs for consultant-directed treatment",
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
              "title": "Heart rate and BP drugs"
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
            "Before cementing a hip or other joint, ask the surgeon to warn you. Acknowledge the warning, increase inspired oxygen (FiO2) and have a vasopressor ready.",
            "Watch for sudden falls in end-tidal CO2, saturation or BP, arrhythmia or loss of consciousness. Announce suspected BCIS, call your consultant and give `100%` oxygen.",
            "Support BP with vasopressor and fluids as directed. If pulseless start [CPR](#/crisis/cardiac-arrest)."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Tourniquet** — finish antibiotics before inflation. Record time and pressure. Alert the surgeon at `60 min` and `90 min`. Prepare a vasopressor before release and watch for hypotension and rising end-tidal CO2 (EtCO2).",
            "**Hysteroscopy** — agree limits before starting and track irrigation fluid deficit. Ask the surgeon to stop at `1000 mL` for glycine or `2500 mL` for saline in healthy adults. Set lower limits for older patients or cardiac or renal disease."
          ]
        },
        {
          "t": "quiz",
          "id": "maintenance-intraop-problems-review",
          "items": [
            {
              "q": "Flat capnography with electrocardiogram (ECG) showing sinus rhythm at `80`. Likely cause and first checks?",
              "options": [
                "Disconnection or a displaced tube: check the circuit and tube now, and feel for a pulse",
                "Malignant hyperthermia",
                "Light anaesthesia",
                "Low body temperature"
              ],
              "answer": 0,
              "explain": "A flat trace means no CO2 reaches the sampler: disconnection, tube out or in the oesophagus, a blocked line, or no circulation. The ECG can look normal without a pulse, so feel for one."
            },
            {
              "q": "Insufflation drops pulse to `38`, BP to `85/50`. First move?",
              "options": [
                "Ask the surgeon to stop and let the gas out",
                "Give esmolol",
                "Deepen the anaesthetic",
                "Turn up the oxygen"
              ],
              "answer": 0,
              "explain": "Stretching the peritoneum triggers a vagal reflex. Removing the stimulus usually fixes it. If not, atropine or glycopyrrolate as your consultant directs."
            }
          ]
        }
      ]
    },
    {
      "id": "emergence",
      "title": "Ending a case and waking problems",
      "level": "core",
      "summary": "Prepare during closure and recognise an unsafe wake-up.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "Call your consultant early. In your first month never finish or extubate alone.",
            "Agree on deep or awake removal, analgesia and [antiemetics](#/learn/pacu/ponv).",
            "Watch breathing continuously until the recovery nurse takes over."
          ]
        },
        {
          "t": "callout",
          "kind": "stop",
          "title": "Month 1: never alone",
          "items": [
            "If your consultant is absent, maintain anaesthesia, monitoring and oxygen. Do not reverse or turn off anaesthesia.",
            "Serious airway events occur on waking and in recovery. Highlight difficult airways and loose teeth."
          ]
        },
        {
          "t": "p",
          "text": "Prepare suction, mask, oral airway and reversal. Aim for a comfortable patient above `36 °C`."
        },
        {
          "t": "check",
          "id": "emergence-end-check",
          "title": "Before airway removal",
          "items": [
            "Consultant present (month 1), plan agreed",
            "Agent off, `100%` oxygen and wash-out flow set",
            "Quantitative train-of-four (TOF) ratio `> 0.9` after reversal or recovery",
            "Regular spontaneous breaths above `10` and below `30` per minute, tidal volume `5–8 mL/kg` ideal weight",
            "Oxygen saturation (SpO2) above `98%` on oxygen or consultant target for lower baseline, circulation stable",
            "Suction on and in hand, face mask and oral airway ready",
            "Bite block in, throat pack confirmed out, anaesthetic unit (AU) nurse present",
            "For awake extubation, following commands"
          ]
        },
        {
          "t": "steps",
          "items": [
            "Insert bite block while deep. Biting obstructs tube. Forceful inspiration against obstruction risks negative-pressure pulmonary oedema.",
            "Call the AU nurse back if absent.",
            "Confirm recovery with quantitative TOF monitoring. Follow the [reversal plan](#/learn/maintenance/nmb-reversal) to avoid awake paralysis.",
            "Stop volatile or intravenous agent on instruction. For total intravenous anaesthesia (TIVA) stop pumps and **disconnect lines at cannula**.",
            "Flush monitored patient’s cannula only. Never flush TIVA tubing. Residual remifentanil or propofol can cause recovery apnoea.",
            "Give `100%` oxygen. Raise fresh gas flow above `6 L/min` for faster wash-out.",
            "Suction gently under vision, ideally while deep. Confirm throat pack removed.",
            "For awake removal watch breathing, swallowing and eye opening. Wait for response to “Open your eyes.”",
            "Untape tube. Give or allow a large breath. At peak inspiration fully deflate cuff and withdraw.",
            "Exhalation or coughing clears cords. For laryngeal mask (LMA) ask consultant whether to deflate first.",
            "Seal oxygen mask immediately. Check bag movement, capnography and stable SpO2. Otherwise thrust jaw, lift chin and speak up.",
            "Hold head and lead transfer (“Ready, steady, slide”). Head up or lateral per consultant. Watch breathing throughout.",
            "Continue oxygen, portable oximetry, electrocardiogram and blood pressure, plus capnography if airway device remains. [Hand over](#/learn/maintenance/handover) in the post-anaesthesia care unit (PACU)."
          ]
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Deep or awake, never in between",
          "items": [
            "**Light stage** breath-holding, cough, swallowing, purposeless movement. Suction, removal or moving patient can trigger laryngospasm.",
            "Keep hands off and oxygen on while awaiting wakefulness. For apnoea or falling SpO2 speak up and involve consultant immediately."
          ]
        },
        {
          "t": "h",
          "text": "If waking goes wrong"
        },
        {
          "t": "p",
          "text": "Stridor or silent inspiratory effort without airflow suggests laryngospasm. Call immediately and stop stimulation. Thrust the jaw and seal the mask with `100%` oxygen and continuous positive airway pressure. Prepare for consultant-led deepening and suxamethonium if persistent. Never suction or tug on a tube during bucking. For agitation protect the patient and lines and exclude hypoxia, pain, high carbon dioxide and a full bladder before sedation."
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
          "text": "**Slow to wake?** Call your consultant, maintain the airway and ventilate. Check drug doses, pumps, end-tidal agent and residual block by quantitative train-of-four. Check CO2, temperature, glucose and blood gas including sodium. Examine pupils and limb movement for asymmetry. Escalate focal signs immediately."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Thyroidectomy",
          "text": "For recurrent laryngeal nerve monitoring, avoid further relaxant after intubation. Report new hoarseness after extubation. Stridor or neck swelling is an airway emergency. Call for help immediately. Tingling around the lips or fingers and cramps after total thyroidectomy suggest hypocalcaemia."
        },
        {
          "t": "p",
          "text": "Snoring suggests soft tissue obstruction. Lift the chin and thrust the jaw. For [wheeze](#/crisis/bronchospasm) or [aspiration](#/crisis/aspiration) call immediately. Check for residual block if breathing is weak. If neurological signs differ between sides, alert your consultant now."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Naloxone and flumazenil",
          "items": [
            "**Dangerously slow breathing** support with oxygen, airway and bag first. Call for help.",
            "**Theatre reversal** consultant decides. Rapid naloxone risks severe pain and hypertension. In PACU see [opioid overdose](#/crisis/opioid-overdose)."
          ]
        },
        {
          "t": "quiz",
          "id": "maintenance-emergence-review",
          "items": [
            {
              "q": "Coughing, breath-holding, purposeless movement and gurgling secretions. Eyes remain closed to voice. What now?",
              "options": [
                "Pull the tube out before they bite it",
                "Suction the mouth thoroughly now",
                "Keep `100%` oxygen on, stay hands-off, tell your consultant and wait for them to wake",
                "Give a small dose of suxamethonium"
              ],
              "answer": 2,
              "explain": "Suction or removal during light anaesthesia risks laryngospasm. Keep oxygen and bite block in, report findings and wait for wakefulness. Consultant may deepen instead. Suction earlier while deep."
            },
            {
              "q": "Laryngeal mask removed during coughing and breath-holding before full wakefulness. Stridor then silence, rocking chest and abdomen, flat capnography. First action?",
              "options": [
                "Reinsert the laryngeal mask",
                "Call for help. `100%` oxygen with a tight two-handed seal and gentle continuous positive airway pressure and jaw thrust",
                "Give naloxone",
                "Sit the patient up and ask them to cough"
              ],
              "answer": 1,
              "explain": "Light-stage removal triggered laryngospasm. Call help, seal firmly, give `100%` oxygen with steady positive pressure and thrust jaw. Persistent spasm may need consultant-led propofol and suxamethonium."
            }
          ]
        }
      ]
    },
    {
      "id": "handover",
      "title": "Handing over to PACU",
      "level": "core",
      "summary": "Give the recovery team a clear plan for the next hour.",
      "blocks": [
        {
          "t": "key",
          "items": [
            "**Every patient:** primary anaesthetic team hands over to post-anaesthesia care unit (PACU) nurse and MO.",
            "**Stabilise first:** help and airway care take priority over talking.",
            "**Use handbook order:** include allergies, drug times, problems, plans and destination."
          ]
        },
        {
          "t": "list",
          "items": [
            "Attach monitors, give oxygen, check comfortable breathing and first observations.",
            "Complete chart with events, fluids, drugs, doses and times.",
            "Ask “Ready for handover?” Wait for nurse’s attention."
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
              "Age, sex, allergies, ASA physical status and reason, sleep apnoea, diabetes, airway concerns"
            ],
            [
              "Operation",
              "Procedure and side"
            ],
            [
              "Anaesthetic",
              "General anaesthetic (GA), airway device, spinal or block details"
            ],
            [
              "Analgesia",
              "Drugs, doses and times, especially last opioid"
            ],
            [
              "Antiemetics",
              "Drugs and times for different-class rescue"
            ],
            [
              "Fluids",
              "Crystalloid, colloid, blood, losses and urine"
            ],
            [
              "Problems",
              "Hypotension, airway difficulty, bleeding, surprises or none"
            ],
            [
              "Watch for",
              "Expected problems, pain, nausea, oxygen and escalation plans"
            ],
            [
              "Destination",
              "Ward with or without VitalScout, high dependency (HD) or intensive care"
            ]
          ],
          "caption": "The handbook's handover order, with what belongs under each heading."
        },
        {
          "t": "tool",
          "id": "handover"
        },
        {
          "t": "script",
          "title": "The handbook's example, out loud",
          "lines": [
            "“He’s 30, no known drug allergies, ASA 2 for smoking and BMI `33`.”",
            "“Right ankle open reduction and internal fixation under GA, size `4` i-gel, no relaxant. Right popliteal sciatic block at 09:05, `20 mL` of `0.375%` ropivacaine.”",
            "“IV paracetamol `1 g` at 09:15, parecoxib `40 mg` at 09:20, morphine `5 mg` total, last at 10:40. Dexamethasone `8 mg` after induction and ondansetron `4 mg` at 10:45.”",
            "“Hartmann’s `1.5 L`, minimal loss, no problems.”",
            "“Protect his numb right foot and lower leg. Start oral analgesia before the block wears off tonight. General ward. Any questions?”"
          ]
        },
        {
          "t": "h",
          "text": "Add what changes care"
        },
        {
          "t": "list",
          "items": [
            "**Difficult airway** Cormack–Lehane grade and successful technique.",
            "**Block or spinal** local anaesthetic, dose, timing, expected offset and numb limb protection.",
            "**Infusion settings** patient-controlled analgesia, epidural or insulin.",
            "**Antibiotic** drug, time and next dose due.",
            "**Sugammadex** extra protection for `7 days` with hormonal contraception.",
            "**Latest results** haemoglobin, glucose or potassium.",
            "**Instructions** own continuous positive airway pressure machine for sleep apnoea, glucose checks, positioning and drains.",
            "**Contacts** who and how to call."
          ]
        },
        {
          "t": "callout",
          "kind": "local",
          "items": [
            "At NTFGH the PACU medical officer (MO) manages simple pain and nausea, escalating persistent or severe problems to primary anaesthetist.",
            "Primary anaesthetic MO escorts HD patients. Complete PACU discharge note even for HD."
          ]
        },
        {
          "t": "details",
          "title": "Handing over in theatre (breaks and relief)",
          "blocks": [
            {
              "t": "p",
              "text": "Exchange care only during quiet periods. Never during induction, emergence or crisis."
            },
            {
              "t": "list",
              "items": [
                "The patient: history, allergies, the airway (device, and how easy it was).",
                "The anaesthetic: the agent or total intravenous anaesthesia (TIVA) settings, infusions, lines.",
                "Drugs with times: opioids, the last muscle relaxant, the antibiotic and when it is due again, antiemetics.",
                "Fluids and blood loss so far, and any blood products.",
                "Problems so far and the plan for the rest: analgesia, ending, where next.",
                "Who to call, and where the consultant is."
              ]
            },
            {
              "t": "p",
              "text": "The person taking over repeats back the key points, and the one leaving stays until they hear \"I have the patient.\""
            }
          ]
        },
        {
          "t": "check",
          "id": "emergence-handover-check",
          "title": "Before you leave PACU",
          "items": [
            "Patient monitored, oxygen on, breathing and observations stable",
            "Nurse heard the whole handover. Questions answered",
            "Allergies, drugs given and their times said",
            "Plan for pain, nausea and any block said",
            "Where next, and when to call, said",
            "Anaesthetic chart complete and post-operative orders written as your consultant asks"
          ]
        },
        {
          "t": "quiz",
          "id": "maintenance-handover-review",
          "items": [
            {
              "q": "On PACU arrival patient snores with SpO2 `90%` as nurse attaches monitors. First action?",
              "options": [
                "Start the handover so the nurse knows the history",
                "Open the airway (jaw thrust, chin lift), check the oxygen and say what you see. Hand over once the patient is safe",
                "Leave it to the nurse: the patient is in PACU now",
                "Write the post-operative orders first"
              ],
              "answer": 1,
              "explain": "You retain responsibility until handover. Relieve obstruction and confirm safety before talking."
            },
            {
              "q": "What belongs in PACU handover?",
              "options": [
                "Allergies",
                "The time of the last opioid dose",
                "The block given and when it will wear off",
                "Where the patient goes next",
                "Every blood pressure reading during the case"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "All except the full list of readings. Give problems and trends (\"low blood pressure after induction, settled with two doses of ephedrine\"), not every number: the chart has those."
            }
          ]
        }
      ]
    }
  ]
};
