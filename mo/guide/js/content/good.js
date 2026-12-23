// Good practice: documentation and Epic, infection control and sharps, when something goes wrong, green anaesthesia,
// learning in the posting and looking after yourself. Handbook sources: conduct (page 4), recommended reading (page 3),
// green note (page 12), inhalational agents (page 33), PACU discharge note (page 30), smartphrases (page 38).
// Format: ../../../CONTENT.md.
export default {
  id: 'good',
  title: 'Good practice',
  group: 'good',
  summary: 'Habits that last: good notes, infection control, what to do when something goes wrong, greener anaesthesia, learning and looking after yourself.',
  topics: [
    // ------------------------------------------------------------------ documentation
    {
      id: 'documentation',
      title: 'Documentation and Epic',
      level: 'core',
      summary: 'The anaesthetic chart, the pre-clerk and plan smartphrases, procedure notes, the PACU discharge note and recording counselling.',
      blocks: [
        { t: 'key', items: [
          "**Chart each drug immediately** once hands are free. Use actual administration times.",
          "**Record facts** for your consultant, recovery team, ward and next anaesthetist. Exclude blame and opinions.",
          "**Document counselling**, risks and agreement.",
          "**Correct openly** with a dated, timed late entry. Never alter or delete earlier entries.",
        ] },
        { t: 'h', text: "The anaesthetic chart" },
        { t: 'table', head: ["Record","Include"], rows: [
          ["Times","Anaesthesia start, induction, airway secured, incision, surgery end, airway removal, theatre exit."],
          ["Drugs","Name, dose, unit, route, time. Infusion strength, rate and changes. Time antibiotics for redosing."],
          ["Airway","Mask difficulty, device and size, Cormack–Lehane view, attempts, bougie or video aids, tube depth at teeth."],
          ["Access and monitoring","Cannula size and site, arterial or central lines, temperature, bispectral index or other monitors."],
          ["Balance","Fluids, transfusions, estimated blood loss and catheter urine output."],
          ["Vital signs","Verify automatic charting or record at least every `5 min`. Mark artefacts like compressed cuff or displaced probe."],
          ["Protection","Position, pressure checks, taped eyes, warming, tourniquet times."],
          ["Events","Time, facts, intervention and response."],
        ] },
        { t: 'callout', kind: "stop", title: "In a crisis", items: [
          "**Treat first.** Ask the anaesthetic unit (AU) nurse or available colleague to record drugs and times on paper.",
          "**Chart once stable.** Never claim drugs, checks or events you did not give, perform or witness.",
        ] },
        { t: 'callout', kind: "local", title: "Epic smartphrases", items: [
          "At NTFGH we use department templates for pre-clerking (premeds and emergencies), plan, examination and post-block instructions.",
        ] },
        { t: 'h', text: "Pre-operative note" },
        { t: 'list', items: [
          "**History** — ASA physical status, disease severity and control, previous anaesthetics and problems, allergies with reactions.",
          "**Medicines** — continued, stopped and last doses.",
          "**Assessment** — airway, fasting times, relevant results, plan and consultant consulted.",
          "**Counselling** — all possible techniques, named risks, pain plan, questions answered, interpreter or family involvement and agreement.",
          "**Avoid promises.** The day’s anaesthetist decides.",
        ] },
        { t: 'details', title: "Example counselling note", blocks: [
          { t: 'list', items: [
            "**General anaesthesia (GA)** with supraglottic airway, possible tracheal tube. Discussed sore throat, nausea, vomiting, drowsiness and dental injury (upper incisor crown).",
            "**Rare** severe allergy and awareness. Very rarely heart attack, stroke or death.",
            "**Analgesia** — paracetamol, anti-inflammatory and oxycodone as needed. Questions answered. Patient agrees.",
          ] },
        ] },
        { t: 'h', text: "After a block or spinal" },
        { t: 'list', items: [
          "**Procedure** — consent, asepsis, block, side, ultrasound use, needle, drug, strength, volume, attempts, problems, operator and supervisor.",
          "**Aftercare** — use peripheral nerve block or spinal instruction smartphrase. Refer to acute pain service for follow-up.",
        ] },
        { t: 'callout', kind: "local", title: "Post-anaesthesia care unit (PACU)", items: [
          "**PACU MO checks chart before any drug.** Missing morphine entries risk duplicate dosing. Record assessments, drugs, indications and responses.",
          "**Every patient needs a PACU discharge note**, including high dependency transfers escorted by the primary anaesthetic MO.",
        ] },
        { t: 'h', text: "When something unusual happens" },
        { t: 'list', items: [
          "**[Difficult airway](#/crisis/failed-intubation)** — specify mask, laryngoscopy or tube difficulty, grade, successful and failed devices, blades and aids.",
          "**Consultant leads** telling the patient and providing an airway alert letter.",
          "**[Suspected anaphylaxis](#/crisis/anaphylaxis)** — time all drugs and tryptase samples. Record signs and treatment. Consultant arranges allergy referral.",
          "**Drug errors, dental injury or unplanned intensive care** — see [When something goes wrong](#/learn/good/incidents).",
        ] },
        { t: 'quiz', id: "good-doc-q", items: [
          {
            q: "At induction you give phenylephrine `100 mcg` and ephedrine `5 mg`. When do you chart them?",
            options: ["At the end of the case, from memory","As soon as your hands are free, with the times they were actually given","Only if the blood pressure stays low","Leave it to the AU nurse"],
            answer: 1,
            explain: "Memory fades quickly. Your consultant and PACU MO rely on accurate administration times. Record each drug promptly. During crises ask someone to note times while you treat.",
        },
          {
            q: "Next morning you discover yesterday’s morphine `5 mg` at about 10.40 went uncharted. What now?",
            options: ["Nothing: the patient is fine now","Edit yesterday's record so it looks as if it was written at the time","Add a late entry, dated and timed now, saying morphine `5 mg` IV was given at about 10.40, and tell your consultant","Ask the PACU nurse to add it to her notes"],
            answer: 2,
            explain: "Date and time a clearly marked late entry. Never disguise it as contemporaneous. Epic tracks every change. Alert your consultant because the missing dose may affect current opioid decisions.",
        },
          {
            q: "Which counselling note helps most?",
            options: ["Risks explained. Consent taken.","GA risks discussed. Patient happy.","Counselled for spinal with sedation, possible conversion to GA. Discussed: failure and conversion to GA, headache, low blood pressure, rare nerve damage; for GA: sore throat, nausea, damage to teeth, rare severe allergy. Questions answered; agrees.","Patient counselled as per department guidelines."],
            answer: 2,
            explain: "Name the techniques offered and risks discussed. Specific notes show future readers what the patient heard and help resolve later questions about consent.",
        },
          {
            q: "After difficult intubation using video laryngoscopy and bougie, what should you document? Choose all that apply.",
            options: ["The Cormack–Lehane grade","What worked: the device, the blade and the bougie","How easy mask ventilation was, and the number of attempts","Your view on whose fault it was","That the patient will be told and given an airway alert letter"],
            answer: [0,1,2,4],
            explain: "Knowing difficulties and successful techniques lets the next anaesthetist prepare before induction. Your consultant leads disclosure so the patient can warn future teams. Keep opinions and blame out.",
        },
        ] },
        { t: 'links', items: [
          { text: 'Seeing your premeds', href: '#/learn/preop/premeds' },
          { text: 'Counselling and consent', href: '#/learn/preop/counselling' },
          { text: 'Handing over to PACU', href: '#/learn/emergence/handover' },
          { text: 'Discharge from PACU', href: '#/learn/pacu/discharge' },
          { text: 'Premed summary builder', href: '#/tools/premed' },
          { text: 'PACU handover builder', href: '#/tools/handover' },
          { text: 'Flashcards: NTFGH rules and where things are', href: '#/practice/cards/local', note: 'includes the smartphrases' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ infection
    {
      id: 'infection',
      title: 'Infection control and sharps',
      level: 'core',
      summary: 'One needle, one syringe, one patient; clean hands and aseptic technique; protection for aerosol-generating procedures; sharps and needlestick injuries.',
      blocks: [
        { t: 'key', items: [
          "**One needle, one syringe, one patient, once.** Never share ampoules, bags, vials or prepared syringes.",
          "**Clean hands** before touching patients, lines or medicines. Change gloves after airway contact.",
          "**Dispose of your own sharps immediately.** Never resheath by hand.",
          "**Needlestick or splash** — first aid, tell your consultant and report immediately.",
        ] },
        { t: 'callout', kind: "stop", title: "Every draw", items: [
          "Use a fresh needle and syringe even for the same patient. Never re-enter a vial or bag with used equipment.",
          "Never pocket syringes.",
        ] },
        { t: 'h', text: "Clean hands" },
        { t: 'p', text: "Use alcohol rub or, for visible dirt, soap and water." },
        { t: 'list', items: [
          "**Before** touching patients and before clean or aseptic tasks (drawing up, injections, cannulation).",
          "**After** possible body fluid exposure, patient contact and touching surroundings.",
          "**After intubation or supraglottic airway placement**, remove gloves and clean hands before touching drugs, intravenous (IV) lines or machine.",
          "**Isolate used blades** from clean equipment.",
        ] },
        { t: 'h', text: "Aseptic non-touch technique for drugs and lines" },
        { t: 'steps', items: [
          "**Never touch** syringe tip, needle, plunger shaft, cannula hub or injection port.",
          "**Wipe vial tops** with alcohol. Let dry before puncturing.",
          "**Draw up near use** on clean tray. Cap tips and three-way taps. Replace dropped or touched caps.",
          "**Prepare propofol immediately before use.** Discard at case end or `6 h`, whichever comes first (bacterial growth).",
          "**Scrub injection ports** with alcohol and let dry before each injection, especially central lines.",
        ] },
        { t: 'h', text: "Spinals, epidurals and central lines: full asepsis" },
        { t: 'list', items: [
          "**Operator** scrubs, wears cap, mask, sterile gown and gloves and uses a large sterile drape.",
          "**Everyone near the field masks.** Oral bacteria can cause meningitis. Other risks include epidural abscess and bloodstream infection.",
        ] },
        { t: 'callout', kind: "warn", title: "Chlorhexidine is neurotoxic", items: [
          "**Spinals and epidurals** — prefer `0.5%` chlorhexidine in alcohol. Central lines use `2%`. Dry fully before needle insertion.",
          "**Keep away from spinal needles and drugs.** Apply before opening pack or separate as your consultant demonstrates.",
        ] },
        { t: 'h', text: "Personal protective equipment (PPE)" },
        { t: 'list', items: [
          "**Everyone** — gloves for blood, body fluids, mucosa or broken skin. Protect eyes against splashes.",
          "**Contact precautions** (meticillin-resistant Staphylococcus aureus) — gown and gloves. Clean or discard kit afterwards.",
          "**Remove PPE slowly** in taught order, cleaning hands throughout. Most self-contamination happens here.",
        ] },
        { t: 'callout', kind: "warn", title: "Aerosol-generating procedures", items: [
          "Mask ventilation, intubation, extubation, open suctioning, high-flow nasal oxygen and bronchoscopy.",
          "**Suspected or known airborne or droplet infection** includes tuberculosis, influenza and COVID-19.",
          "**Everyone present** wears fit-tested N95 respirator, eye protection or face shield, gown and gloves.",
          "**Minimise personnel.** Most experienced operator manages airway. Keep circuit filter in place.",
        ] },
        { t: 'h', text: "Sharps" },
        { t: 'list', items: [
          "**Bring bin bedside** for blocks and cannulas. Never leave needles on bed, trolley or drapes.",
          "**Unavoidable recapping** — one-handed scoop with cap on tray. Close and replace bins at fill line.",
        ] },
        { t: 'h', text: "After a needlestick or splash" },
        { t: 'steps', items: [
          "**Wound** — encourage gentle bleeding under running water. Wash with soap. Never scrub or suck.",
          "**Eye or mouth splash** — rinse generously with water.",
          "**Tell consultant.** Secure patient care and cover. Follow hospital needlestick pathway immediately, day or night. Emergency department can direct you.",
          "**Blood tests** for you and, with consent, patient. Know your hepatitis B vaccination and antibody status.",
          "**Possible human immunodeficiency virus (HIV)** exposure — post-exposure prophylaxis works best within hours. Never wait.",
          "**File incident report** and attend all follow-up.",
        ] },
        { t: 'quiz', id: "good-infection-q", items: [
          {
            q: "Your `20 mL` propofol syringe empties mid-case. Your consultant requests more for this patient. What next?",
            options: ["Refill the same syringe from a new ampoule: it is the same patient","Use a new syringe and needle with a new ampoule, and label it","Draw it from the open vial left over from the last patient","Ask the anaesthetic unit nurse to refill your syringe using the needle from before"],
            answer: 1,
            explain: "Connected syringes may carry blood and bacteria. Reusing needles or syringes has caused hepatitis and bloodstream infection outbreaks. Always draw fresh with new equipment. Propofol supports bacterial growth. Never share vials between patients.",
        },
          {
            q: "Your gloves touched the mouth inserting a supraglottic airway. Antibiotic due now. What comes first?",
            options: ["Give it now: the gloves look clean","Take off the gloves, clean your hands, then give it through a port you have wiped","Wipe your gloves with an alcohol wipe and give it","Put a new pair of gloves on over the old ones"],
            answer: 1,
            explain: "Saliva contaminates apparently clean gloves. Remove them and clean hands before touching IV lines to avoid introducing bacteria directly into blood.",
        },
          {
            q: "What protection does emergency intubation for suspected tuberculosis require? Choose all that apply.",
            options: ["A fit-tested N95 respirator","Eye protection or a face shield","A gown and gloves","A surgical mask is enough for intubation"],
            answer: [0,1,2],
            explain: "Mask ventilation and intubation spread infectious aerosols. Surgical masks lack the required seal and filtration. Use a respirator fit-tested for you.",
        },
          {
            q: "A used hollow cannula needle pricks you during clearing up. The patient is stable. What next?",
            options: ["Carry on and report it at the end of the list","Squeeze it hard and scrub it with an alcohol wipe","Let it bleed gently under running water, wash with soap, tell your consultant and report it at once","Wait to see whether the patient has any infections on their blood tests"],
            answer: 2,
            explain: "Hollow needles used intravenously pose greatest risk. HIV prevention works best within hours. Report immediately so your consultant can arrange cover. Scrubbing or squeezing hard damages skin without benefit.",
        },
        ] },
        { t: 'links', items: [
          { text: 'Drug safety', href: '#/learn/start/drug-safety' },
          { text: 'How a list runs, start to finish', href: '#/learn/start/the-list', note: 'between cases' },
          { text: 'Helping with a spinal', href: '#/learn/regional/spinal-help' },
          { text: 'Antibiotic prophylaxis', href: '#/learn/maintenance/antibiotics' },
          { text: 'When something goes wrong', href: '#/learn/good/incidents' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ incidents
    {
      id: 'incidents',
      title: 'When something goes wrong',
      level: 'core',
      summary: 'A drug error, a near miss or a critical event: treat, tell, keep the evidence, record, report, explain, debrief, and look after yourself.',
      blocks: [
        { t: 'key', items: [
          "**Treat first.** Call for help and open the relevant crisis card.",
          "**Tell your consultant immediately**, including near misses. Never hide or minimise errors.",
          "**Preserve evidence** and chart facts once stable.",
          "**Report the same day** through the hospital system, even without harm. Ask your consultant for help.",
        ] },
        { t: 'callout', kind: "stop", title: "Muscle relaxant given to an awake patient", items: [
          "Say it aloud, summon help and arrange immediate anaesthesia and ventilation.",
        ] },
        { t: 'h', text: "What needs attention now?" },
        { t: 'list', items: [
          "**Syringe swap or wrong dose** — treat effects, give available antidote and monitor throughout drug action.",
          "**Reversal options** include naloxone for opioids, flumazenil for benzodiazepines and sugammadex for rocuronium block.",
          "**Missing tooth fragment** — search mouth, airway device and floor. Alert consultant. Consider chest X-ray if missing.",
          "**Dental injury** — document, inform patient and arrange dental review.",
          "**Possible awareness** — listen seriously. Record memories verbatim. Notify responsible anaesthetist. Offer follow-up and support.",
          "**[Equipment failure](#/crisis/equipment-failure)** — protect patient. Remove device from service, label and report. Never reset or clean it.",
        ] },
        { t: 'h', text: "Once stable" },
        { t: 'steps', items: [
          "**Retain** ampoules, syringes and infusion bags throughout the incident.",
          "**Document** times, events, actions and patient response without blame. Mark retrospective entries. Never alter the chart.",
          "**Include near misses** in incident reporting. Describe what happened objectively.",
          "**Open disclosure** — consultant leads explanation, apology, current treatment and next steps with patient and family. Attend if asked.",
          "**Debrief immediately** with team, then review in depth with consultant.",
        ] },
        { t: 'script', title: "Telling your consultant", lines: [
          "I’ve made a drug error. At 10.15 I gave ondansetron `8 mg` instead of dexamethasone. The ampoules look alike.",
          "She’s stable, pulse `72/min`, blood pressure `118/70 mmHg`. I’ve kept both ampoules.",
          "I haven’t given dexamethasone yet. What would you like me to do?",
        ] },
        { t: 'details', title: "Why report near misses?", blocks: [
          { t: 'p', text: "Honest reporting protects you and patients. Near misses expose similar ampoules, confusing pumps or missed checks before anyone gets hurt." },
        ] },
        { t: 'p', text: "Even experienced doctors make mistakes. Feeling shaken, replaying events or dreading another case is common. Talk with your consultant, colleagues or people at home. See [Looking after yourself](#/learn/good/wellbeing)." },
        { t: 'quiz', id: "good-incidents-q", items: [
          {
            q: "You gave ondansetron `8 mg` instead of dexamethasone `8 mg`. The patient is stable. What comes first?",
            options: ["Nothing: ondansetron at that dose is harmless","Tell your consultant now, keep the ampoules, and record what was actually given","Quietly give the dexamethasone as well and chart both","File an anonymous incident report later without telling anyone"],
            answer: 1,
            explain: "Report even harmless errors. Your consultant needs an accurate drug history and may still want dexamethasone. Reporting helps the department address similar packaging before anyone gets hurt.",
        },
          {
            q: "After intubation you notice a chipped upper incisor. The fragment is missing. What comes first?",
            options: ["Write it up after the case","Look for the fragment in the mouth, the airway device and the floor, and tell your consultant now","Assume the tooth was already damaged","Mention it to the patient in PACU if they ask"],
            answer: 1,
            explain: "Patients can inhale fragments. Your consultant may request a chest X-ray if searches fail. Document the injury, tell the patient and arrange dental review.",
        },
          {
            q: "In recovery a patient recalls hearing voices but being unable to move during surgery. What next?",
            options: ["Reassure her it was a dream caused by the drugs","Listen, record what she remembers in her own words, and tell the consultant who gave the anaesthetic","Tell her to raise it with the surgeon","Give her midazolam so she forgets"],
            answer: 1,
            explain: "Awareness can cause lasting distress. Believe her, record her words and arrange anaesthetic follow-up and support. Dismissal or sedation can worsen distress.",
        },
          {
            q: "Who leads disclosure after a drug error harms a patient?",
            options: ["You, alone, because you gave the drug","Your consultant, and you may be asked to be there","The surgeon","No one: the incident report covers it"],
            answer: 1,
            explain: "Your consultant explains honestly, apologises and outlines the plan. Taking part with support helps you learn how to lead disclosure in future.",
        },
        ] },
        { t: 'links', items: [
          { text: 'Drug safety', href: '#/learn/start/drug-safety' },
          { text: 'How to call for help and speak up', href: '#/learn/start/calling-for-help' },
          { text: 'Documentation and Epic', href: '#/learn/good/documentation' },
          { text: 'Looking after yourself', href: '#/learn/good/wellbeing' },
          { text: 'Crisis cards', href: '#/crisis' },
          { text: 'Opioid overdose', href: '#/crisis/opioid-overdose', note: 'crisis card' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ green
    {
      id: 'green',
      title: 'Green anaesthesia',
      level: 'core',
      summary: 'Why anaesthesia warms the planet, and what you can do: the right agent, low flows, less waste and proper recycling.',
      blocks: [
        { t: 'key', items: [
          "**All inhalational anaesthetics trap heat.** Desflurane has the largest impact.",
          "**Reduce fresh gas flow** once steady, as your consultant directs.",
          "**Prepare only likely drugs** and open kit only when needed.",
          "**Separate clean recyclables** or they become general waste.",
        ] },
        { t: 'details', title: "Why theatre emissions add up", blocks: [
          { t: 'p', text: "Patients metabolise little volatile agent. Almost all is exhaled, scavenged and vented to the atmosphere. Plastics, drugs and packaging add to theatre’s high carbon footprint." },
        ] },
        { t: 'table', head: ["Agent","Atmospheric lifetime","Warming","At NTFGH"], rows: [
          ["Sevoflurane","About `1 year`","Lowest here","Usual volatile"],
          ["Desflurane","About `14 years`","Tens of times sevoflurane for equivalent anaesthesia","Request only, unavailable in theatre stock"],
          ["Nitrous oxide","About `109 years`","High volumes, also damages ozone","Only with clear indication"],
        ] },
        { t: 'callout', kind: "local", title: "Agent choice", items: [
          "**Desflurane** acts and clears rapidly but costs more and irritates airways (laryngospasm, bronchospasm).",
          "**Sevoflurane** smells sweet and avoids irritation during gas induction.",
          "**Nitrous oxide** is cheap, depresses myocardium less and reduces volatile requirements.",
          "**Drawbacks** include expanding gas spaces, increased pulmonary vascular resistance, vomiting and lower inspired oxygen.",
        ] },
        { t: 'h', text: "What you can do in theatre" },
        { t: 'list', items: [
          "**Discuss alternatives** with your consultant. Total intravenous anaesthesia (TIVA) or regional techniques avoid volatiles where appropriate.",
          "**Use high flows** for wash-in and wash-out. Many consultants choose `0.5–1 L/min` once stable.",
          "**Monitor end-tidal agent and inspired oxygen** at low flows. Dial settings alone can mislead.",
          "**Below `2 L/min`** sevoflurane forms compound A, nephrotoxic in rats. Human kidney harm remains unproven. Follow consultant preference.",
          "**Switch gas off** whenever disconnected, including between cases. Switch off idle forced-air warmers and other devices.",
          "**Elective theatre** — keep emergency drugs in vials unless consultant requests preparation. Leave syringes, giving sets and airways wrapped until needed.",
        ] },
        { t: 'callout', kind: "local", title: "Waste at NTFGH", items: [
          "**Ask the anaesthetic unit (AU) nurse** for missing containers and correct drug bins. Never pour drugs including propofol down sinks.",
        ] },
        { t: 'table', head: ["Item","Destination"], rows: [
          ["Clean syringe or glove wrappers and plastic packaging","Plastic recycling bags"],
          ["Clean cardboard boxes and paper","Separate recycling bags or boxes"],
          ["Empty intravenous fluid bags","Beside recycling bags for AU nurse collection"],
          ["Sharps and glass ampoules","Sharps bin"],
          ["Blood, body fluids or possible infection","Clinical waste, never recycling"],
          ["Patient labels","Confidential waste"],
        ] },
        { t: 'quiz', id: "good-green-q", items: [
          {
            q: "For equivalent anaesthesia, which has the greatest greenhouse effect?",
            options: ["Sevoflurane","Desflurane","Propofol TIVA","Oxygen and air"],
            answer: 1,
            explain: "Desflurane traps more heat than sevoflurane, persists about `14 years` and requires roughly triple the concentration. This helps explain why NTFGH theatres don’t stock it. TIVA’s footprint is smaller. Never discard propofol down sinks.",
        },
          {
            q: "After `15 min` on sevoflurane, end-tidal levels are stable at fresh gas flow `6 L/min`. What saves gas?",
            options: ["Leave it: high flows are always safer","Ask your consultant about turning the flow down, then watch the end-tidal agent and inspired oxygen","Switch to desflurane so the patient wakes faster","Turn the vaporiser off for a while"],
            answer: 1,
            explain: "High flows change concentrations quickly but waste gas through scavenging once stable. Lower flows reduce waste. Follow your consultant’s preference given compound A formation below `2 L/min`. Monitor end-tidal values instead of relying on the dial.",
        },
          {
            q: "Which items can you recycle after surgery? Choose all that apply.",
            options: ["The cardboard box from a giving set","Clean plastic syringe wrappers","A drape wrapper with blood on it","An empty glass ampoule"],
            answer: [0,1],
            explain: "Separate clean items. Blood contamination can divert an entire bag to general or clinical waste. Glass ampoules belong in sharps bins.",
        },
        ] },
        { t: 'links', items: [
          { text: 'Depth of anaesthesia', href: '#/learn/maintenance/depth', note: 'the agents and MAC values' },
          { text: 'Ventilator basics and fresh gas flow', href: '#/learn/maintenance/ventilation' },
          { text: 'TIVA, TCI pumps and EEG monitoring', href: '#/learn/setup/tiva-eeg' },
          { text: 'The drug trolley and E-drugs', href: '#/learn/setup/trolley' },
          { text: 'Sevoflurane', href: '#/drugs/sevoflurane' },
          { text: 'Nitrous oxide', href: '#/drugs/nitrous-oxide' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ learning
    {
      id: 'learning',
      title: 'Learning in the posting',
      level: 'core',
      summary: "Reading the night before, the department's books and websites, teaching, feedback, the Baby MO test and this guide's Practice section.",
      blocks: [
        { t: 'key', items: [
          "**Prepare tonight** for tomorrow’s patients, operations and drugs.",
          "**Choose one skill daily** and tell your consultant.",
          "**Attend department teaching** and seek specific feedback regularly.",
          "**Pass the [Baby MO test](../../babymo/)** before starting calls.",
        ] },
        { t: 'h', text: "The evening before" },
        { t: 'steps', items: [
          "**Review premeds.** How does each patient’s main problem change anaesthesia?",
          "**Check [Common operations](#/learn/cases)** for position, duration, blood loss, postoperative pain and usual technique.",
          "**Calculate patient doses** using [Drugs](#/drugs).",
          "**Read one or two relevant [crisis cards](#/crisis)** covering difficult airway, bleeding or bronchospasm.",
          "**Bring a question** or plan to practise mask ventilation, supraglottic airway insertion or premed presentation.",
        ] },
        { t: 'h', text: "In theatre" },
        { t: 'list', items: [
          "**Ask teaching questions** during quiet periods. Avoid induction, emergence and crises.",
          "**Log cases and procedures** without names or identifying information.",
          "**Reflect for two minutes** after each case. What worked? What would you change? Resolve uncertainties that evening.",
        ] },
        { t: 'details', title: "Department reading list", blocks: [
          { t: 'callout', kind: "local", title: "Recommended by the department", items: [
            "**Oxford Handbook of Anaesthesia**: the pocket reference for conditions and operations.",
            "**Drugs in Anaesthesia and Intensive Care**: the facts on each drug.",
            "**Clinical Anesthesia Procedures of the Massachusetts General Hospital**: practical, step by step.",
            "**BJA Education** (bjaed.org): short, evidence-based reviews.",
            "**WFSA tutorial of the week** (wfsahq.org): free tutorials, one topic each.",
            "**NYSORA** (nysora.com) and **RA-UK** (ra-uk.org): regional anaesthesia.",
          ] },
          { t: 'p', text: "Explore [airway](../../airway.html) and [regional anaesthesia](../../regional.html) teaching, including interactive [spinal](../../spinal/) and nerve block guides." },
        ] },
        { t: 'h', text: "Teaching and feedback" },
        { t: 'list', items: [
          "**Presenting?** Prepare early and request consultant review. Department teaching attendance is monitored.",
          "**After a case or list**, ask for specific feedback while fresh. Write down one suggestion and try it tomorrow.",
        ] },
        { t: 'script', title: "Asking for feedback", lines: [
          "Could you give me one thing I did well in that induction, and one thing to do differently next time?",
          "Tomorrow I would like to work on mask ventilation. Could you watch and tell me what to change?",
        ] },
        { t: 'h', text: "Prepare for the test" },
        { t: 'list', items: [
          "**Start with [Learn](#/learn)** core topics, drug doses and crisis cards.",
          "**Use Practice daily.** Spend `10 min` on flashcards to learn doses and numbers over the month.",
          "**Try questions first**, then read about missed answers. Repeat scenarios safely to practise crisis decisions.",
          "**Mark topics read** and tick checklists. Progress stays on this phone.",
        ] },
        { t: 'scenario', id: "first-induction" },
        { t: 'check', id: "good-learning-month1", title: "My first month of learning", items: [
          "Read every topic in Start here.",
          "Read every crisis card once.",
          "Learn the drug doses and how-to-draw-up flashcards.",
          "Learn the numbers-to-know flashcards.",
          "Do every core scenario.",
          "Ask for specific feedback at least once a week.",
          "Go to the department teaching sessions.",
          "Present a premed list to a consultant clearly in under two minutes.",
          "Pass the Baby MO test.",
        ] },
        { t: 'links', items: [
          { text: 'The functional MO', href: '#/learn/start/competencies', note: 'what you should be able to do' },
          { text: 'Flashcards: drug doses', href: '#/practice/cards/doses' },
          { text: 'Flashcards: numbers to know', href: '#/practice/cards/numbers' },
          { text: 'Practice: scenarios, flashcards and check yourself', href: '#/practice' },
          { text: 'Baby MO test', href: '../../babymo/' },
          { text: 'MMed exam prep', href: '../../exams/', note: 'for those heading for anaesthesia training' },
        ] },
      ],
    },

    // ------------------------------------------------------------------ wellbeing
    {
      id: 'wellbeing',
      title: 'Looking after yourself',
      level: 'beyond',
      summary: 'Fatigue after calls, food and breaks, asking for relief, coping after a bad event, and looking out for each other.',
      blocks: [
        { t: 'key', items: [
          "**Treat fatigue as a safety risk** in theatre and driving home.",
          "**Ask for relief early.** Breaks are expected.",
          "**Debrief difficult cases** and check on colleagues.",
          "**Tell someone early** if you’re struggling.",
        ] },
        { t: 'h', text: "Fatigue and calls" },
        { t: 'list', items: [
          "**Before calls**, sleep well and nap if possible. Early starts, unfamiliar skills and responsibility make the first months tiring.",
          "**Quiet night?** A `20 min` nap helps while keeping you rousable.",
          "**Caffeine** helps briefly. Avoid it for several hours before sleep.",
          "**Rereading lines or losing track?** Tell your senior immediately.",
        ] },
        { t: 'details', title: "Why fatigue is hard to judge", blocks: [
          { t: 'p', text: "You may underestimate impaired judgement and reactions. After `17 h` awake, impairment resembles moderate alcohol intake. At `24 h` it can resemble exceeding the driving limit." },
        ] },
        { t: 'h', text: "Food, drink and breaks" },
        { t: 'list', items: [
          "**Eat before lists.** Hunger, fatigue and distress increase errors. Keep snacks and water in the staff room, outside theatre.",
          "**Reliever covers breaks.** Ask your consultant or operating theatre coordinator (OTC), the consultant running theatres, if overdue.",
          "**Stay in the post-anaesthesia care unit** throughout recovery duty. Before urgent breaks notify OTC and advanced practice nurse.",
        ] },
        { t: 'callout', kind: "stop", title: "Before stepping away", items: [
          "Never leave an anaesthetised or sedated patient without full handover to another anaesthetist who accepts care, even briefly.",
        ] },
        { t: 'script', title: "Asking for a break", lines: [
          "I have not had a break since seven and I am getting tired. Could someone relieve me for fifteen minutes once she is stable?",
        ] },
        { t: 'h', text: "After a bad event" },
        { t: 'p', text: "Death, arrest, serious errors and difficult airways can affect everyone. Replay, poor sleep, guilt, anger and dread (“second victim” reactions) usually ease over weeks." },
        { t: 'list', items: [
          "**Join the team debrief** and review later with your consultant. Ask for a break before the next case.",
          "**Talk** with colleagues, seniors, friends or family without patient details. Protect meals, sleep and activities outside work.",
        ] },
        { t: 'callout', kind: "warn", title: "Get help early", items: [
          "**Persistent distress after weeks, dread, poor sleep or low mood** — contact a trusted senior or consultant and confidential hospital staff support.",
          "**Thoughts of self-harm** — tell someone today or go to the emergency department.",
          "**Concerned about your own or a colleague’s drug use?** Speak to a trusted consultant early. Ready access makes this urgent.",
        ] },
        { t: 'h', text: "The team" },
        { t: 'list', items: [
          "**Learn names**, thank colleagues, offer help when finished early and check in after difficult cases or busy calls.",
          "**Facing mistreatment?** Step away and tell a trusted consultant. You can ask for support.",
        ] },
        { t: 'script', title: "Checking in on a colleague", lines: [
          "That was a tough case. Have you got ten minutes for a coffee and to talk it through?",
        ] },
        { t: 'check', id: "good-wellbeing-postcall", title: "Before you go home post call", items: [
          "Every patient handed over, and the remaining cases on the e-board (the electronic emergency list) pre-clerked.",
          "Something to eat and drink.",
          "Too sleepy to drive? Nap first or take a taxi or public transport.",
          "Anything from the night still on your mind? Tell your consultant or a colleague before you go.",
          "Sleep first; plan the rest of the day after.",
        ] },
        { t: 'links', items: [
          { text: 'How to call for help and speak up', href: '#/learn/start/calling-for-help' },
          { text: 'When something goes wrong', href: '#/learn/good/incidents' },
          { text: 'On call', href: '#/learn/emergencies/on-call' },
          { text: 'What each duty involves', href: '#/learn/start/duties' },
        ] },
      ],
    },
  ],
};
