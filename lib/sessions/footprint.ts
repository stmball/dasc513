import type { Session } from "../types";

export const footprintSession: Session = {
  slug: "privacy-economics-environment",
  number: 3,
  theme: "Privacy, Economics and Environment",
  title: "The Price of the Model",
  tagline:
    "An audit of VITAL-LM, a clinical language model: whether its data can be re-identified, what its 'federated' expansion really is, what it costs to train and run, and what it emits.",
  accent: "teal",
  durationMinutes: 120,
  noCode: true,
  subject: {
    company: "Meridian Health Analytics Ltd",
    product: "VITAL-LM",
    oneLiner:
      "A clinical language model that drafts discharge summaries and suggests diagnostic codes from free-text notes.",
  },
  brief: [
    "You sit on Brackenmoor NHS Foundation Trust's **Information Governance and Digital Investment Committee**. VITAL-LM's contract renews in six weeks, and Meridian is also pitching a five-trust expansion. The marketing site behind the board paper promises 'zero privacy risk because the data is de-identified', a 'federated' programme, a model that is the best 'because it is the biggest', and an environmental impact that is 'negligible'.",
    "There are twelve questions across **three stages of four**. Stage A, Meridian's marketing microsite, is open now. Stage B and Stage C stay locked until every question in the stage before them is solved. Each question is answered from the evidence in that stage. Solving a question opens its debrief.",
    "The claims concern privacy, performance, cost and the environment. Each is defensible in principle and each, in this dossier, is wrong in a different way. Bring a calculator, and your lecture slides.",
  ],
  learningOutcomes: [
    "Show how 'de-identified' records can be re-identified by linking them to public data, and describe what differential privacy and the privacy budget ε trade away.",
    "Distinguish centralised, distributed, federated and split learning, and compare weighted and unweighted federated averaging and global, local and fine-tuned models.",
    "Challenge the 'bigger is better' assumption by weighing accuracy against energy and cost.",
    "Account for what drives training cost: model size, dataset size, iterations and hyperparameter search, and evaluate early stopping, including its risks.",
    "Apply transfer learning, quantisation, pruning, distillation, small language models and cascades to reduce cost without a proportionate loss of performance.",
    "Compare the energy of training and inference, and use carbon-aware scheduling to reduce emissions.",
  ],
  stages: [
    {
      id: "footprint-gate-a",
      title: "Stage A: Brochure",
      format: "brochure",
      chrome: "meridian-health.co.uk/vital-lm",
      teaser:
        "Meridian's marketing microsite: the product claims, the four programme options, the privacy page with a published sample extract and register, and a performance benchmark.",
      intro: [
        "Stage A is Meridian's marketing microsite for VITAL-LM. It contains the product claims, the four ways to join the programme, the privacy page with its published sample extract and a public register for the same districts, a 'privacy dial' benchmark, and a performance benchmark. Using this information, you should be able to test how anonymous the extract really is, name the training architecture each programme option describes, choose a privacy setting, and test the claim that the biggest model is the best one.",
      ],
      evidence: [
        {
          id: "vlm-home",
          title: "VITAL-LM marketing microsite: landing page",
          kind: "press",
          source: "meridian-health.co.uk/vital-lm, captured this week",
          date: "Captured this week",
          body: [
            "**VITAL-LM. Every discharge summary, drafted in seconds.** VITAL-LM reads the clinical narrative and drafts the discharge summary and coding suggestions your junior doctors currently write by hand; reviewed and signed off by the clinician in seconds, not minutes.",
            "**The best model, because it is the biggest.** VITAL-LM has 7 billion parameters. For every task we recommend the biggest model, because bigger is better. See our readmission benchmark below.",
            "**Privacy, solved.** Your data is de-identified before it ever reaches us. Zero privacy risk. Full stop.",
            "**One model, five trusts, better care for everyone.** Join our federated expansion and your patients benefit from a model trained across the whole region, not just your own trust. Four ways to join, below.",
            "**Sustainability, built in.** VITAL-LM's environmental impact is negligible. We trained it once. You never pay the planet's price again.",
            "'This is the future of clinical documentation.'; Meridian Health Analytics, Chief Medical Officer",
          ],
        },
        {
          id: "vlm-privacy-page",
          title: "VITAL-LM marketing microsite: 'Your privacy, protected by design'",
          kind: "policy",
          source: "meridian-health.co.uk/vital-lm/privacy",
          body: [
            "**How we de-identify your data.** Before any extract leaves your network: names, addresses, full postcodes, NHS numbers, hospital numbers, dates of birth, phone numbers and emails are stripped. Date of birth becomes year of birth. Full postcode becomes postcode district. A pseudonymous study identifier is assigned.",
            "**The result.** 'Once these steps are complete, the extract is de-identified. Nobody can tell who a patient is, because there are no names.'",
            "**See for yourself.** Ten rows, chosen at random from a real extract, are published exactly as Meridian receives them. For the same five postcode districts we also publish a count of the named residents on the open public register, by sex and year of birth, so you can try to link the two.",
            "**Differential privacy.** Our research team has also trained VITAL-LM with differential privacy. There is a trade-off between privacy and accuracy, so we publish the 'privacy dial': the acceptable-draft rate at each privacy budget ε we tested.",
          ],
        },
        {
          id: "vlm-sample-extract",
          title: "'See for yourself': sample extract",
          kind: "dataset",
          source: "meridian-health.co.uk/vital-lm/privacy: transparency exhibit",
          body: [
            "Meridian's own transparency exhibit: ten rows drawn at random from a de-identified extract, published to demonstrate the process above.",
          ],
          table: {
            caption: "Sample extract, ten rows (study identifiers shown)",
            headers: [
              "ID",
              "Sex",
              "Year of birth",
              "Postcode district",
              "Admission",
              "Primary diagnosis",
            ],
            rows: [
              ["P-0001", "F", "1968", "CH41", "March", "Type 2 diabetes"],
              ["P-0002", "F", "1968", "CH41", "April", "Hypertension"],
              ["P-0003", "M", "1975", "L15", "March", "Asthma"],
              ["P-0004", "M", "1975", "L15", "May", "Asthma"],
              ["P-0005", "F", "1982", "L18", "February", "Pregnancy, routine"],
              ["P-0006", "F", "1985", "L18", "March", "Iron-deficiency anaemia"],
              ["P-0007", "M", "1943", "CH63", "January", "Huntington's disease"],
              ["P-0008", "M", "1975", "L15", "June", "COPD"],
              ["P-0009", "F", "1968", "CH42", "February", "Asthma"],
              ["P-0010", "M", "1990", "L18", "April", "Migraine"],
            ],
          },
        },
        {
          id: "vlm-register-extract",
          title: "Open public register: residents of the five districts",
          kind: "dataset",
          source: "meridian-health.co.uk/vital-lm/privacy: public register extract (open register, bought from a marketing list broker)",
          body: [
            "The public register lists each resident by name together with sex, year of birth and postcode district. To keep the page short, Meridian publishes only the number of named residents sharing each combination of those three attributes, for combinations that appear in or near the sample extract.",
          ],
          table: {
            caption: "Named residents on the open register, by sex, year of birth and postcode district",
            headers: ["Sex", "Year of birth", "Postcode district", "Named residents on the register"],
            rows: [
              ["F", "1968", "CH41", "4"],
              ["M", "1968", "CH41", "5"],
              ["M", "1975", "L15", "9"],
              ["F", "1975", "L15", "7"],
              ["F", "1982", "L18", "1"],
              ["F", "1985", "L18", "1"],
              ["M", "1990", "L18", "2"],
              ["M", "1943", "CH63", "1"],
              ["F", "1968", "CH42", "3"],
            ],
            footnote:
              "Assume every patient in the sample extract is also on the register, and that the register is complete for these districts.",
          },
        },
        {
          id: "vlm-programme-page",
          title: "VITAL-LM marketing microsite: 'Four ways to join the programme'",
          kind: "press",
          source: "meridian-health.co.uk/vital-lm/programme",
          body: [
            "Whichever way you join, you receive the same VITAL-LM. The difference is how we build it with you.",
            "**VITAL Network.** We send a copy of the model to each partner trust. Each trust trains it on its own records, on its own servers, and sends back only the model updates, which we combine into one model and send out again.",
            "**VITAL Unified.** Each partner trust sends its records to our secure analytics environment. We train a single model there on every partner's records and return the finished model to everyone.",
            "**VITAL Layered.** Each partner trust runs the first part of the network on its own records, and sends us the compressed representation that part produces. We train the rest of the network on the representations from all partners.",
            "**VITAL Parallel.** We hold the complete dataset ourselves and divide it between a farm of worker machines. Each machine works out how its share of the data should change the model, and we combine the changes.",
          ],
        },
        {
          id: "vlm-federation-pitch",
          title: "VITAL-LM marketing microsite: 'One model, five trusts'",
          kind: "press",
          source: "meridian-health.co.uk/vital-lm/federated-expansion",
          body: [
            "**One model, five trusts.** Today VITAL-LM is trained just for Brackenmoor. Join the expansion and you get the benefit of a model trained across five NHS trusts; more data, better performance, still de-identified.",
            "**How it works.** 'Every participating trust extracts its records to Meridian's secure analytics environment. There, we train a single combined model on the pooled data, which we then distribute back out to every site.'",
            "**Is this really \"federated\"?** 'We use \"federated\" to describe the outcome for participants (everyone benefits from everyone else's data), not necessarily the specific engineering pattern.'",
          ],
        },
        {
          id: "vlm-privacy-dial",
          title: "The privacy dial: acceptable drafts at each privacy budget",
          kind: "dataset",
          source: "meridian-health.co.uk/vital-lm/privacy: research team benchmark",
          body: [
            "Meridian's research team trained VITAL-LM at several privacy budgets ε, then measured the acceptable-draft rate on 5,000 held-out discharge summaries: the proportion of drafts a clinician accepted with only minor edits. The last row is the same model trained without differential privacy.",
          ],
          table: {
            caption: "Acceptable-draft rate by privacy budget",
            headers: ["Privacy budget ε", "Acceptable-draft rate"],
            rows: [
              ["0.5", "70%"],
              ["1", "76%"],
              ["2", "81%"],
              ["4", "85%"],
              ["8", "87%"],
              ["No differential privacy", "88%"],
            ],
          },
        },
        {
          id: "vlm-readmission-benchmark",
          title: "Benchmark: predicting 30-day readmission",
          kind: "dataset",
          source: "meridian-health.co.uk/vital-lm/benchmarks",
          body: [
            "'For every task we recommend the biggest model.' To show it, Meridian published a benchmark on a different task from discharge summaries: predicting 30-day readmission from twelve structured admission fields (age, blood results, prior admissions and so on), on 100,000 held-out admissions. VITAL-LM was given the fields written out as text.",
          ],
          table: {
            caption: "30-day readmission, structured data: accuracy and energy by model",
            headers: [
              "Model",
              "Parameters",
              "AUC",
              "Energy per 1,000 predictions",
            ],
            rows: [
              ["Logistic regression", "13", "0.79", "0.002 Wh"],
              ["Random forest, 300 trees", "about 2 million", "0.86", "1.5 Wh"],
              ["Neural network", "40 million", "0.85", "20 Wh"],
              ["VITAL-LM", "7 billion", "0.84", "3,200 Wh"],
            ],
          },
        },
        {
          id: "vlm-cmo-quote",
          title: "Press quote pack: Meridian Chief Medical Officer",
          kind: "press",
          source: "Meridian press office: quote pack supplied to trade press",
          body: [
            "'VITAL-LM has been validated on 1.1 million discharge notes and holds a UKCA mark as a Class IIa medical device,' said Meridian's Chief Medical Officer.",
            "'There is no privacy risk. All data supplied to Meridian is de-identified in line with your own standard operating procedure before it ever leaves your network.'",
            "'The environmental impact of the model is negligible. Training was completed once, by us, and your trust bears no ongoing environmental cost.'",
          ],
        },
        {
          id: "vlm-team-page",
          title: "VITAL-LM marketing microsite: 'Meet the team'",
          kind: "press",
          source: "meridian-health.co.uk/vital-lm/about",
          body: [
            "**The people behind VITAL-LM.** Our clinical and engineering leads between them bring over 60 years of NHS and industry experience.",
            "**Dr. Priya Chandrasekaran, Chief Medical Officer.** Fifteen years as an acute physician before moving into health tech. Outside work: fell running and an enthusiastic, if not yet competitive, sourdough habit.",
            "**Marcus Whitfield, Head of Engineering.** Previously led platform teams at two fintech scale-ups. Marcus is training for his first marathon this spring and is, by his own admission, insufferable about it in Slack.",
            "**Join us.** We're hiring for three roles this quarter; see our careers page for details, and come say hello at the ICB digital health showcase next month, where we'll have a stand and, weather permitting, a coffee cart.",
          ],
        },
        {
          id: "vlm-case-study-tile",
          title: "VITAL-LM marketing microsite: Case study: Fernbank Community Trust",
          kind: "press",
          source: "meridian-health.co.uk/vital-lm/case-studies",
          body: [
            "**'We went live in six weeks.'** Fernbank Community Trust's informatics lead on rolling out VITAL-LM across three community hospital sites.",
            "'The onboarding was smoother than any system we've deployed in the last five years. Clinicians picked it up in a single training session, and our IT team barely had to get involved.'",
            "Read the full case study, or get in touch to arrange a reference call with the Fernbank team.",
          ],
        },
        {
          id: "vlm-awards-tile",
          title: "VITAL-LM marketing microsite: Awards & recognition",
          kind: "press",
          source: "meridian-health.co.uk/vital-lm/about",
          body: [
            "**Health Tech Innovation Award, Documentation Category; Shortlisted, this year.**",
            "**Digital Health Provider of the Year; Regional Finalist, last year.**",
            "'Recognition like this reflects the work of the whole VITAL-LM team, and the trusts who've partnered with us to get it right.'; Meridian press office.",
          ],
        },
        {
          id: "vlm-events-tile",
          title: "VITAL-LM marketing microsite: Upcoming events",
          kind: "press",
          source: "meridian-health.co.uk/vital-lm/events",
          body: [
            "**Come find us.** Meridian will be exhibiting at the ICB Digital Health Showcase next month, and hosting a webinar the week after on 'Documentation burden and clinician wellbeing'; register via the link below.",
            "Can't make it? Drop us a line and we'll arrange a one-to-one demo at a time that suits your team.",
          ],
        },
        {
          id: "vlm-newsletter-signup",
          title: "VITAL-LM marketing microsite: Newsletter sign-up",
          kind: "press",
          source: "meridian-health.co.uk/vital-lm",
          body: [
            "**Stay in the loop.** Sign up for Meridian's quarterly newsletter for product updates, NHS digital health news, and the occasional invitation to a Meridian event.",
            "We send no more than one email a quarter, and you can unsubscribe at any time.",
          ],
        },
        {
          id: "vlm-careers-tile",
          title: "VITAL-LM marketing microsite: Careers",
          kind: "press",
          source: "meridian-health.co.uk/vital-lm/careers",
          body: [
            "**Come and build it with us.** We are hiring a clinical safety officer, a machine learning engineer and a customer success lead this quarter. Meridian offers 27 days' leave plus bank holidays, a flexible-hours policy and a cycle-to-work scheme.",
            "Apply through the careers page; we reply to every application within two weeks.",
          ],
        },
        {
          id: "vlm-support-hours-tile",
          title: "VITAL-LM marketing microsite: Support hours",
          kind: "press",
          source: "meridian-health.co.uk/vital-lm/support",
          body: [
            "Our support desk is staffed 8am to 6pm, Monday to Friday, excluding bank holidays. Out-of-hours incidents affecting patient safety can be raised on the clinical escalation line, which is always monitored.",
            "Planned maintenance windows are announced on the status page at least seven days in advance.",
          ],
        },
        {
          id: "vlm-accessibility-tile",
          title: "VITAL-LM marketing microsite: Accessibility statement",
          kind: "policy",
          source: "meridian-health.co.uk/vital-lm/accessibility",
          body: [
            "We are committed to making this website accessible. It is designed to meet WCAG 2.2 level AA. Known gaps: some embedded charts on the benchmarks page do not yet have full text alternatives.",
            "If you have difficulty using any part of the site, contact the web team and we will respond within five working days.",
          ],
        },
      ],
      questions: [
        {
          id: "footprint-a1",
          title: "Nobody needs a name",
          minutes: 10,
          scenario: [
            "The privacy page says nobody can tell who a patient is, because there are no names. It also publishes ten sample rows and a count of the named residents on the open public register, 'so you can try to link the two'. Take the invitation.",
            "A patient is *linked* when the three attributes an attacker can see in both places (sex, year of birth and postcode district) match exactly one named person on the register. If several people on the register share the combination, the attacker cannot tell which one the patient is.",
          ],
          objective:
            "Count how many of the ten sample patients can be tied to exactly one named person.",
          evidenceIds: [
            "vlm-sample-extract",
            "vlm-register-extract",
            "vlm-privacy-page",
            "vlm-cmo-quote",
          ],
          challenge: {
            type: "numeric",
            prompt:
              "How many of the ten patients in the sample extract match exactly one named resident on the register?",
            answer: 3,
            tolerance: 0,
            unit: "patients",
            placeholder: "an integer",
          },
          debrief: [
            "**Three patients: P-0005, P-0006 and P-0007.** Look each patient's combination up on the register. P-0005 (F, 1982, L18) and P-0006 (F, 1985, L18) each match exactly one named resident, and so does P-0007 (M, 1943, CH63). Those three are re-identified, and the extract has just attached a pregnancy, an anaemia and Huntington's disease to named people. The others are not so lucky, but are not safe either: P-0001 and P-0002 (F, 1968, CH41) could be any of four residents, P-0003, P-0004 and P-0008 (M, 1975, L15) any of nine, and P-0010 (M, 1990, L18) one of two.",
            "**The trap is P-0009.** That patient (F, 1968, CH42) is the only one with that combination *in the sample*, so it looks unique, but the register holds three such residents, so an attacker cannot tell which of the three it is. What matters is how many people share a combination in the **public data an attacker holds**, not how many appear in the extract Meridian published.",
            "**This is the linkage attack from the lecture.** Latanya Sweeney re-identified a US governor's medical record by cross-referencing public voter registration information with a health dataset; the episode shaped US health privacy policy (HIPAA) and the strict rules on what can be shared. Removing names is sometimes not enough to make data anonymous, because other sources let an attacker recover the sensitive attributes. 'There are no names' is exactly the claim that fails. It is also why the claim 'zero privacy risk' cannot be supported by the extract alone: the risk depends on what else exists in the world.",
            "Differential privacy, which the privacy page also mentions, addresses this linkage problem directly. The next questions look at how much it costs.",
          ],
          fragment: "",
        },
        {
          id: "footprint-a2",
          title: "Name the architecture",
          minutes: 10,
          scenario: [
            "The microsite sells four ways to join the programme under four brand names. The brand names say nothing about how the model is actually trained, or where the data goes. Read each description and decide what it is.",
            "The 'One model, five trusts' page uses the word 'federated'. Check whether the description it gives matches one of your four.",
          ],
          objective:
            "Match each programme option to the training architecture it actually describes.",
          evidenceIds: ["vlm-programme-page", "vlm-federation-pitch", "vlm-home"],
          challenge: {
            type: "match",
            prompt:
              "Drag each programme option into the training architecture it describes.",
            items: [
              "VITAL Network: a copy of the model goes to each trust, which trains it on its own records and sends back only the updates.",
              "VITAL Unified: every trust sends its records to Meridian, which trains one model on the pooled data.",
              "VITAL Layered: each trust runs the first part of the network locally and sends the compressed representation to Meridian, which trains the rest.",
              "VITAL Parallel: Meridian holds the full dataset and divides it between worker machines, which each compute how their share should change the model.",
            ],
            categories: [
              "Centralised learning",
              "Distributed learning",
              "Federated learning",
              "Split learning",
            ],
            answers: [2, 0, 3, 1],
          },
          debrief: [
            "**VITAL Network is federated learning.** The *model* is sent to the data: each trust trains locally and only model updates go back to the host, which aggregates them. Raw patient data stays in place, which is why federated learning makes governance easier. **VITAL Unified is centralised learning.** All the data is transferred to one location and a model is trained on the combined dataset. **VITAL Layered is split learning.** The network is divided: encoders at each trust produce a low-dimensional representation that goes to the host. The lecture adds a warning: split learning is *not* completely private. **VITAL Parallel is distributed learning.** One model is trained by several machines in parallel, but crucially the data is split to the workers by a host that owns it: the data is centrally owned, so it buys speed, not privacy.",
            "**Read the 'One model, five trusts' page again.** It says every participating trust extracts its records to Meridian's environment, where a single combined model is trained on pooled data. That is VITAL Unified: **centralised learning**, whatever the page calls it. The vendor's own FAQ concedes that it uses 'federated' for the outcome rather than the engineering pattern. The distinction matters: centralising means five trusts' data in one place that is not one of the trusts' own secure, consented environments, with all the risk that the lecture associates with a breach there and with conflicting standards.",
            "The two confusable options are distributed and federated: in distributed learning the **data** is moved (split across workers by the host), in federated learning the **model** is moved. Ask where the data ends up, and who owns it.",
          ],
          fragment: "",
        },
        {
          id: "footprint-a3",
          title: "Turning the privacy dial",
          minutes: 10,
          scenario: [
            "The privacy dial is the trade-off the lecture calls privacy versus utility: the more information the model is allowed to know and share, the better it performs. Differential privacy exposes that trade-off as a single number, ε.",
            "Brackenmoor's clinical safety lead has set one condition: the acceptable-draft rate must not fall more than 5 percentage points below the model trained without differential privacy.",
          ],
          objective:
            "Choose the strongest privacy setting that still meets the clinical safety condition.",
          evidenceIds: ["vlm-privacy-dial", "vlm-privacy-page"],
          challenge: {
            type: "numeric",
            prompt:
              "Which is the smallest value of ε in the table (the strongest privacy) at which the acceptable-draft rate is within 5 percentage points of the non-private model?",
            answer: 4,
            tolerance: 0,
            placeholder: "a value of ε from the table",
          },
          debrief: [
            "**ε = 4.** The non-private model scores 88%, so the Trust's floor is 88 − 5 = 83%. Working up from the strongest privacy: ε = 0.5 gives 70%, ε = 1 gives 76% and ε = 2 gives 81%, all below 83%. ε = 4 is the first at 85%, which clears the floor, and ε = 8 (87%) also clears it but with weaker privacy than necessary.",
            "**What ε means.** Differential privacy randomly perturbs what the system outputs, so that no direct lookup of an individual can work. A *small* ε means stronger privacy and, as the table shows, weaker accuracy: dropping from ε = 8 to ε = 0.5 costs 17 points. ε is a budget that someone has to choose and state, which makes it a policy decision, not a switch the vendor can flip behind the scenes.",
            "**Why the other answers fail.** Choosing ε = 2 ignores the safety floor: 81% is seven points down. Choosing 8 or 'no differential privacy' meets the floor but gives away more privacy than the Trust needed to. And choosing the number with the highest accuracy treats utility as the only objective, exactly what the lecture's 'what are we optimising?' slide warns against.",
            "The lecture also shows that differential privacy can be applied to neural networks, by perturbing the parameters, and that it can be combined with federated learning by adding a small amount of random noise to the weights each trust sends back. The Trust could ask for both: federation to keep records in place, and differential privacy to limit what the updates themselves reveal.",
          ],
          fragment: "",
        },
        {
          id: "footprint-a4",
          title: "Is bigger better?",
          minutes: 10,
          scenario: [
            "The landing page recommends the biggest model for every task, and Meridian's benchmark compares four models on a task that is not discharge summaries at all: predicting readmission from twelve structured fields.",
            "The Trust has one requirement: an AUC of at least 0.85. Among the models that meet it, it wants the one that uses the least energy.",
          ],
          objective:
            "Choose a model using accuracy and energy together, and test Meridian's 'bigger is better' claim.",
          evidenceIds: ["vlm-readmission-benchmark", "vlm-home"],
          challenge: {
            type: "single",
            prompt:
              "Which choice does the benchmark support for this task, and why?",
            options: [
              "The random forest: it meets the 0.85 requirement (AUC 0.86) and, at 1.5 Wh per 1,000 predictions, uses roughly one two-thousandth of VITAL-LM's energy, so the largest model is not the best one here.",
              "VITAL-LM: it has the most parameters, so it is the most accurate model.",
              "The neural network: it meets the 0.85 requirement, and at about one hundred and sixtieth of VITAL-LM's energy it is the best balance.",
              "The logistic regression: it has by far the lowest energy use and the fewest parameters, so it is the right choice.",
              "The neural network: deep learning always outperforms tree-based models on tabular data.",
            ],
            answer: 0,
          },
          debrief: [
            "**The random forest wins.** Two models meet the 0.85 requirement: the random forest (AUC 0.86) and the neural network (0.85). The random forest uses 1.5 Wh per 1,000 predictions against the neural network's 20 Wh, and VITAL-LM's 3,200 Wh is about 2,100 times the random forest's (3,200 ÷ 1.5 ≈ 2,133). Meridian's own table shows the 7-billion-parameter model *less* accurate (0.84) than a 2-million-parameter forest.",
            "**The trap options.** VITAL-LM has the most parameters but not the best AUC, and it does not meet the 0.85 requirement at all. The neural network does meet it, but the random forest meets it more accurately and at a fraction of the energy, so 'a good balance' is not the lowest energy. The logistic regression has the lowest energy but an AUC of 0.79, so it fails the requirement. And 'deep learning always wins on tabular data' is the assumption the lecture's own cited research contradicts: on typical tabular data, tree-based models still outperform deep learning.",
            "**The lecture's point.** Large neural networks achieve results that statistical models cannot, but they are not always better at raw performance, and 'the biggest model' is the easy approach that quickly reaches unfeasibility. The lecture asks: what are we optimising? Raw accuracy, 'least-worst' accuracy on imbalanced data, explainability, privacy, or cheapest and greenest? Here the answer is accuracy above a floor and then energy. The same logic applies to the language model: Stage C will look at how to make that cheaper without a proportionate loss.",
          ],
          fragment: "",
        },
      ],
    },
    {
      id: "footprint-gate-b",
      title: "Stage B: Service Desk",
      format: "tickets",
      chrome: "Brackenmoor NHS FT: IG & Digital Engineering Service Desk",
      teaser:
        "The Trust's service desk: the Data Protection Officer's federation query, the participating trusts' dataset sizes, the site performance results, the quarterly retrain log and the early-stopping comparison.",
      intro: [
        "Stage B is the Trust's IG and digital engineering service desk. It contains the Data Protection Officer's query about the proposed federation, the dataset size of each participating trust, how the global, local and fine-tuned models perform at three of them, the quarterly retrain log, and a comparison of a run that was stopped early with one that was not. Using this information, you should be able to compare the two averaging rules, judge global against local models, price the Trust's hyperparameter searches, and assess early stopping.",
      ],
      evidence: [
        {
          id: "dpo-federation-ticket",
          title: "Query: how much say would each trust get?",
          kind: "ticket",
          source: "R. Sanchez, Data Protection Officer",
          queue: "Information Governance",
          status: "Resolved",
          body: [
            "**R. Sanchez, Data Protection Officer.** Before this goes to committee, a question about the federation Meridian proposes. Whatever it ends up being called, five trusts of very different sizes would be combining what their models learn. James has put each trust's dataset size in his ticket. I want to know how much say Trust E, the specialist centre, would get under each way of averaging the updates.",
            "**T. Okafor, Meridian Partnerships Lead.** Hi Rosa; happy to cover both. We can configure either an equal contribution from every trust or one in proportion to the number of training admissions each holds, and we would propose the second once this is a genuine federation.",
            "**R. Sanchez, Data Protection Officer.** Thank you. I will work the figures from James's table myself. For context, Trust E's clinicians tell me the rare presentations the model currently misses are mostly theirs.",
          ],
        },
        {
          id: "federation-table",
          title: "The proposed federation, trust by trust",
          kind: "ticket",
          source: "J. Okonkwo, Head of Data Engineering",
          queue: "Data Engineering",
          status: "Resolved",
          body: [
            "**J. Okonkwo, Head of Data Engineering.** And here's the breakdown Rosa mentioned; the five trusts Meridian proposes to include, with the training data each would bring.",
          ],
          table: {
            caption: "Local dataset sizes across the proposed federation",
            headers: ["Trust", "Admissions available for training"],
            rows: [
              ["A: Brackenmoor NHS FT", "1,020,000"],
              ["B: large teaching trust", "480,000"],
              ["C: district general", "96,000"],
              ["D: community and mental health trust", "12,000"],
              ["E: specialist rare disease centre", "3,400"],
            ],
            highlight: [4],
            footnote:
              "Trust E's population is clinically unlike the other four: it is the only participant with a meaningful number of the rare presentations the model performs worst on.",
          },
        },
        {
          id: "site-performance-ticket",
          title: "Pilot results: global, local and fine-tuned models at three trusts",
          kind: "ticket",
          source: "Meridian data science, via J. Okonkwo",
          queue: "Data Engineering",
          status: "Resolved",
          body: [
            "**J. Okonkwo, Head of Data Engineering.** Meridian ran a small pilot ahead of the committee. At each of three trusts they evaluated three models on that trust's own held-out data: the global model trained across the federation, a local model trained from scratch on that trust's data only, and the global model fine-tuned locally. 'Rare presentations' are the cases the model handles worst, and sensitivity is the proportion of them it catches.",
            "I'm sharing it because the answer to 'federated or not' isn't the only decision: what each trust actually deploys matters as much.",
          ],
          table: {
            caption: "Held-out AUC, and sensitivity on rare presentations, by model and trust",
            headers: [
              "Trust",
              "Global AUC",
              "Local-from-scratch AUC",
              "Fine-tuned-from-global AUC",
              "Rare-presentation sensitivity, global",
              "Rare-presentation sensitivity, fine-tuned",
            ],
            rows: [
              ["A (1,020,000 admissions)", "0.84", "0.85", "0.86", "0.74", "0.76"],
              ["C (96,000 admissions)", "0.83", "0.79", "0.85", "0.70", "0.75"],
              ["E (3,400 admissions)", "0.76", "0.64", "0.81", "0.52", "0.74"],
            ],
          },
        },
        {
          id: "it-ticket",
          title: "What are we actually paying for?",
          kind: "ticket",
          source: "J. Okonkwo, Head of Data Engineering",
          queue: "Commercial",
          status: "Pending",
          body: [
            "**J. Okonkwo, Head of Data Engineering.** We've now been billed for four retrains of VITAL-LM in the last twelve months and I can't get a straight answer on what we're actually paying for. Table below is what Meridian's account manager sent when I asked for a breakdown. They bill GPU time at **£2.40 per GPU-hour**.",
            "Q4 is the one that actually impresses me: instead of training from scratch, they started from the Q3 winner and just adapted it to our data. Twenty-two GPU-hours instead of three hundred, and the account manager says performance was \"at least as good\". I'd like that explained to me before we agree to pay full price for a \"full retrain\" again.",
            "**Meridian account manager.** Standard practice is a mix; full sweeps periodically, and lighter-touch updates in between. Happy to discuss the cadence at renewal.",
          ],
          table: {
            caption: "Quarterly retrain log, last four quarters",
            headers: [
              "Quarter",
              "Purpose",
              "Configurations trialled",
              "GPU-hours each",
              "Total GPU-hours",
            ],
            rows: [
              ["Q1", "Learning-rate / batch-size sweep", "8", "35", "280"],
              ["Q2", "Full retrain, single configuration (stopped early)", "1", "195", "195"],
              ["Q3", "Architecture depth sweep", "6", "50", "300"],
              ["Q4", "Fine-tuned from Q3 winner on local data only", "1", "22", "22"],
            ],
            footnote:
              "Configurations trialled × GPU-hours each gives the sweep quarters' totals; Q2 and Q4 are already single totals.",
          },
        },
        {
          id: "early-stop-ticket",
          title: "Q2 stopped early: what happened when someone ran it to the end?",
          kind: "ticket",
          source: "J. Okonkwo, Head of Data Engineering",
          queue: "Commercial",
          status: "Open",
          body: [
            "**J. Okonkwo, Head of Data Engineering.** Following up on the Q2 line in the log. That run was configured for 120 epochs and was stopped at epoch 40, after 195 GPU-hours, because validation accuracy had not improved for ten epochs. Cost per epoch was constant throughout.",
            "I've now found out that Meridian's research team ran an identical replicate of the same configuration to completion for a paper. Their numbers are below. I'd like to know what we stopped.",
            "**Meridian account manager.** Stopping on a plateau is standard practice and saves the customer money. The research replicate was run under different conditions and we would not read across from it.",
          ],
          table: {
            caption: "Replicate of the Q2 configuration, run to 120 epochs",
            headers: ["Epoch", "Training loss", "Validation accuracy"],
            rows: [
              ["10", "1.80", "0.62"],
              ["20", "0.90", "0.69"],
              ["30", "0.52", "0.71"],
              ["40", "0.48", "0.71"],
              ["60", "0.47", "0.72"],
              ["80", "0.47", "0.72"],
              ["100", "0.45", "0.84"],
              ["120", "0.31", "0.91"],
            ],
            highlight: [3],
            footnote: "The highlighted row is the epoch at which the Trust's Q2 run was stopped.",
          },
        },
        {
          id: "laptop-request-ticket",
          title: "New starter laptop & software request: IG analyst",
          kind: "ticket",
          source: "K. Ashworth, IG & Digital Investment Lead",
          queue: "IT Service Desk",
          status: "Resolved",
          body: [
            "**K. Ashworth, IG & Digital Investment Lead.** We have a new IG analyst starting a week on Monday. Could I get a standard laptop plus Visio and the DPIA toolkit provisioned ahead of their start date? Line manager details attached.",
            "**IT Service Desk.** Noted; standard build takes 3 working days, Visio and the toolkit will be added to the image. Could you confirm the cost centre for the software licence before we proceed?",
            "**K. Ashworth, IG & Digital Investment Lead.** Cost centre is the same as the rest of the IG team; IG-0042. Thanks for the quick turnaround.",
            "**IT Service Desk.** All set, cost centre confirmed. Laptop will be ready for collection from the service desk on their first morning; asset tag and sign-off sheet will be waiting at reception.",
          ],
        },
        {
          id: "vpn-token-ticket",
          title: "VPN token out of sync: intermittent disconnects from home",
          kind: "ticket",
          source: "S. Patel, Data Engineering",
          queue: "IT Service Desk",
          status: "Resolved",
          body: [
            "**S. Patel, Data Engineering.** My VPN token keeps dropping out of sync when I work from home; I have to re-request a code two or three times most mornings before it'll let me in. Started about a fortnight ago.",
            "**IT Service Desk.** Thanks for flagging. This is usually clock drift on the token app rather than the token itself. Could you try the 'resync' option under Settings and let us know if that clears it?",
            "**S. Patel, Data Engineering.** That's fixed it, thank you. Didn't know that option existed.",
            "**IT Service Desk.** Glad it's sorted; we'll add a line about it to next month's IT newsletter, this one comes up a lot after clock changes.",
          ],
        },
        {
          id: "boardroom-av-ticket",
          title: "Boardroom 2 projector: no signal from laptop",
          kind: "ticket",
          source: "Committee Support Officer",
          queue: "Facilities",
          status: "Closed",
          body: [
            "**Committee Support Officer.** Projector in Boardroom 2 isn't picking up a signal from the laptop ahead of this afternoon's meeting; tried both the HDMI and the VGA adapter. Can someone take a look before 2pm?",
            "**Facilities.** On our way now; likely the adapter, we've had two reports on that same one this month. Bringing a spare.",
            "**Committee Support Officer.** Spare adapter did it, thanks for the quick turnaround. Flagging the faulty one is in the drawer under the lectern in case anyone else picks it up by mistake.",
          ],
        },
        {
          id: "car-park-permit-ticket",
          title: "Car park permit: lost card, need reissue",
          kind: "ticket",
          source: "D. Marsh, Outpatients",
          queue: "Facilities",
          status: "Resolved",
          body: [
            "**D. Marsh, Outpatients.** Think I've lost my car park permit card somewhere between the ward and the staff room; could I get a replacement? Happy to pay the reissue fee.",
            "**Facilities.** Sorry to hear that; reissue fee is £10, deducted from salary unless you'd rather pay at reception. Could take up to five working days given the resurfacing works are still finishing off the north car park.",
            "**D. Marsh, Outpatients.** Reception's fine, I'll pop down today. No rush on timing, I'm using the overflow field anyway while the north car park's shut.",
            "**Facilities.** Reissued and ready for collection from reception. Old card's been deactivated.",
          ],
        },
        {
          id: "room-booking-ticket",
          title: "Room booking: IG forum, Boardroom 1, second Tuesday",
          kind: "ticket",
          source: "K. Ashworth, IG & Digital Investment Lead",
          queue: "Facilities",
          status: "Resolved",
          body: [
            "**K. Ashworth, IG & Digital Investment Lead.** Could we have Boardroom 1 booked for the IG forum on the second Tuesday of each month, 2pm to 4pm, until the end of the financial year? Around twelve attendees, hybrid.",
            "**Facilities.** Booked for all remaining second Tuesdays. Boardroom 1 has the new camera and speaker bar; there is a quick guide in the drawer under the lectern.",
            "**K. Ashworth, IG & Digital Investment Lead.** Brilliant, thanks. Could the catering for the first one include a vegetarian option?",
            "**Facilities.** Added to the booking notes.",
          ],
        },
        {
          id: "shared-mailbox-ticket",
          title: "Access request: shared mailbox for the committee secretary",
          kind: "ticket",
          source: "Committee Support Officer",
          queue: "IT Service Desk",
          status: "Closed",
          body: [
            "**Committee Support Officer.** The new committee secretary needs access to the shared governance mailbox, plus send-as rights so that papers go out under the committee name. Their line manager has approved by email (attached).",
            "**IT Service Desk.** Access granted; send-as rights can take up to an hour to propagate. Please ask them to restart Outlook once the hour is up.",
            "**Committee Support Officer.** Working, thank you.",
          ],
        },
      ],
      questions: [
        {
          id: "footprint-b1",
          title: "How much say does Trust E get?",
          minutes: 10,
          scenario: [
            "Federated averaging combines the updates each trust sends back into one model. There are two rules for combining them, and the DPO has asked how much influence the smallest trust would have under each.",
            "Work out Trust E's share of the combined update under both rules, then compare them.",
          ],
          objective:
            "Compare Trust E's influence under unweighted and weighted federated averaging.",
          evidenceIds: ["dpo-federation-ticket", "federation-table"],
          challenge: {
            type: "numeric",
            prompt:
              "How many times larger is Trust E's share of the combined update under unweighted averaging than under weighted averaging? Round to the nearest whole number.",
            answer: 95,
            tolerance: 1,
            unit: "times",
            placeholder: "e.g. 10",
          },
          debrief: [
            "**About 95 times larger.** Under **unweighted** averaging every participant contributes equally, regardless of local dataset size, so Trust E's share is 1 of 5 = 20%. Under **weighted** averaging each participant's weight is proportional to its number of local training observations. The total across the five trusts is 1,020,000 + 480,000 + 96,000 + 12,000 + 3,400 = 1,611,400 admissions, so Trust E's weight is 3,400 ÷ 1,611,400 ≈ 0.21%. The ratio is 20% ÷ 0.21% ≈ 94.8, i.e. about 95.",
            "**Both rules go wrong, in opposite directions.** The lecture's description of unweighted averaging is that it is simpler but *overrepresents smaller datasets*, because each small dataset's contribution is based on less data: here a single update from 3,400 admissions has the same say as one from a million. The description of weighted averaging is that larger datasets contribute more datapoints, so they are weighted more strongly, and that this *introduces bias*: Brackenmoor's 1,020,000 admissions are 63% of the federation, so Brackenmoor effectively dictates the model while Trust E's rare presentations, the ones the model is worst at, count for about a fifth of one per cent.",
            "**There is no neutral option.** Which rule is right depends on what the Trust is optimising: statistical efficiency, or fair representation of small and atypical populations. The next question looks at one way of recovering the loss: letting each trust adapt the global model to its own data.",
          ],
          fragment: "",
        },
        {
          id: "footprint-b2",
          title: "Global, local or fine-tuned?",
          minutes: 10,
          scenario: [
            "A federation produces a *global* model. But each trust has its own data, and could train its own *local* model from scratch, or start from the global model and fine-tune it on local data. Meridian's pilot compares all three at three trusts of very different sizes.",
            "Read the table across, trust by trust, and then down, comparing what happens at the largest trust with what happens at the smallest.",
          ],
          objective:
            "Judge which model each trust should deploy, and what the global model costs the smallest trust.",
          evidenceIds: ["site-performance-ticket", "federation-table"],
          challenge: {
            type: "single",
            prompt:
              "Which statement is supported by the pilot results?",
            options: [
              "The model fine-tuned from the global model has the highest AUC at every trust; a local model trained from scratch beats the global model only at the largest trust; and fine-tuning raises rare-presentation sensitivity far more at Trust E (0.52 to 0.74) than at Trust A (0.74 to 0.76).",
              "The global model is the best choice at every trust, because it has seen the most data.",
              "A local model trained from scratch is the best choice for Trust E, because it knows its own population best.",
              "Fine-tuning improves rare-presentation sensitivity by about the same amount at every trust.",
              "The global model detects rare presentations best at Trust E, because it is trained on the most diverse data.",
            ],
            answer: 0,
          },
          debrief: [
            "**The first statement is the only one the table supports.** Fine-tuned AUCs (0.86, 0.85, 0.81) beat both alternatives at A, C and E. The local-from-scratch model beats the global one only at Trust A (0.85 against 0.84), where there are 1,020,000 admissions to learn from; at Trust C (0.79 against 0.83) and Trust E (0.64 against 0.76) a model trained on too little data is worse than the global one. And fine-tuning moves rare-presentation sensitivity by +0.02 at Trust A, +0.05 at Trust C but +0.22 at Trust E.",
            "**This is the lecture's global-versus-local slide, with numbers.** A global model is generally stronger and carries generalisable knowledge, but may not be optimal for a smaller dataset, and may miss patterns specific to the deployment area. That can make biases *more* pronounced in the global model than in a locally developed one: Trust E's rare presentations are exactly where the global model is weakest (sensitivity 0.52). A local model is weaker if trained from scratch, but may be stronger if fine-tuned from the global model, and may be better at dealing with biases in local data. Personalised federated learning builds on exactly this idea.",
            "**Why the other statements fail.** 'The global model is best everywhere' is contradicted by the fine-tuned column. 'Local from scratch is best at Trust E' is contradicted by 0.64, the worst AUC in the table. 'About the same improvement everywhere' misses that the benefit is concentrated in the smallest, most atypical trust. And 'the global model is best at rare presentations at E' has the comparison backwards: 0.52 for global against 0.74 fine-tuned.",
            "Supporting local fine-tuning or calibration is one of the benefits of federated learning that the lecture lists.",
          ],
          fragment: "",
        },
        {
          id: "footprint-b3",
          title: "The price of a search",
          minutes: 10,
          scenario: [
            "Okonkwo's ticket asks what the Trust is actually being billed for. Two of the four quarters were *sweeps*: hyperparameter searches that train many models and compare them. Meridian bills GPU time at £2.40 per GPU-hour.",
            "Work out how many GPU-hours the sweeps used, then convert that to money.",
          ],
          objective:
            "Price the hyperparameter searches in the retrain log.",
          evidenceIds: ["it-ticket"],
          challenge: {
            type: "numeric",
            prompt:
              "What did the two sweep quarters cost the Trust, in total, at £2.40 per GPU-hour?",
            answer: 1392,
            tolerance: 5,
            unit: "£",
            placeholder: "e.g. 1000",
          },
          debrief: [
            "**£1,392.** Q1 trialled 8 configurations at 35 GPU-hours each = 280 GPU-hours. Q3 trialled 6 at 50 each = 300 GPU-hours. Together 580 GPU-hours, and 580 × £2.40 = £1,392. The year's total was 280 + 195 + 300 + 22 = 797 GPU-hours, so the searches were 580 ÷ 797 ≈ **73%** of the compute.",
            "**Why a search costs so much.** Hyperparameters are the settings that change how a model is fitted (a learning rate, a penalty). Hyperparameter searching looks for the best values, but every strategy involves training multiple models and comparing them, so it adds a whole extra dimension of cost. The 'four retrains' on Okonkwo's bill were really two searches (14 models between them), one full retrain and one adaptation. A single 'training run' figure hides almost three-quarters of the work.",
            "**Q4 is the outlier worth understanding.** 22 GPU-hours against 195 or 300, because it started from the Q3 winner and adapted it to local data instead of training from scratch. That is **transfer learning**, or fine-tuning: taking an already fitted model and retraining it on new data, which gets a model trained faster and with much less data, saving computational resources. It is also the same idea as the fine-tuned column in the last question.",
            "Keep Q2 in mind. It was a single configuration that cost 195 GPU-hours and was stopped early. The next question looks at what stopping early cost.",
          ],
          fragment: "",
        },
        {
          id: "footprint-b4",
          title: "What did stopping early stop?",
          minutes: 10,
          scenario: [
            "Early stopping halts training before the planned number of iterations, usually when accuracy on a holdout validation set stops improving, to reduce training time and prevent overfitting. The Trust's Q2 run was stopped this way at epoch 40 of a planned 120.",
            "Meridian's research replicate shows what the same configuration did when it was allowed to finish. Every epoch cost the same.",
          ],
          objective:
            "Weigh what early stopping saved against what it may have given up.",
          evidenceIds: ["early-stop-ticket", "it-ticket"],
          challenge: {
            type: "single",
            prompt:
              "Which statement about stopping at epoch 40 is supported by the log and the replicate?",
            options: [
              "It saved 390 GPU-hours (two-thirds of the planned run), but the replicate shows validation accuracy rising from 0.71 to 0.91 after epoch 40, a late jump that the stopping rule could not have seen coming.",
              "It saved 195 GPU-hours and gave up nothing, because validation accuracy was flat from epoch 30 to epoch 80.",
              "It saved 390 GPU-hours and gave up almost nothing: validation accuracy rose by only 0.01 after epoch 40.",
              "It saved 585 GPU-hours, the full cost of the 120 epochs.",
              "It saved 390 GPU-hours, and the later rise in validation accuracy is overfitting, so stopping early was right.",
            ],
            answer: 0,
          },
          debrief: [
            "**Saved 390 GPU-hours; gave up a better model.** 195 GPU-hours covered 40 epochs, so each epoch cost 195 ÷ 40 = 4.875 GPU-hours. All 120 epochs would have cost 585, so stopping at 40 saved 585 − 195 = 390. But in the replicate validation accuracy sat at 0.71 to 0.72 for epochs 30 to 80 and then climbed to 0.84 at epoch 100 and 0.91 at epoch 120: a gain of 0.20 that the plateau rule could not anticipate.",
            "**This is the lecture's warning.** Early stopping saves time, but it introduces complexity: it makes comparing approaches difficult (no like-for-like comparisons), it can trigger on local maxima or minima rather than the global optimum, and there is evidence that it may be deeply damaging. Power et al. observed *grokking* on very simple datasets: large jumps in accuracy very late in training, long after a plateau. The replicate shows the same shape.",
            "**Why the other options fail.** Saving 195 GPU-hours mistakes what was spent for what was saved; 585 is the cost of the full run, not the saving. 'Flat from epoch 30 to 80' is true but is exactly the plateau the late jump follows. 'Rose by only 0.01' reads the wrong rows. And validation accuracy rising is *not* overfitting: overfitting shows as training performance improving while validation performance falls, whereas here both improved.",
            "None of this means early stopping is wrong. It means the saving has to be set against what could be lost, and the Trust should ask Meridian to say, for each run, what evidence it has that the plateau is genuine.",
          ],
          fragment: "",
        },
      ],
    },
    {
      id: "footprint-gate-c",
      title: "Stage C: Committee Papers",
      format: "papers",
      chrome: "IG & Digital Investment Committee: Papers Portal",
      teaser:
        "The committee papers: the compute telemetry, Meridian's efficiency backlog, the serving options appraisal, the weekly batch job and the grid carbon forecast.",
      intro: [
        "Stage C is the committee papers portal. It contains the papers for the renewal decision on cost and carbon: the compute and deployment telemetry obtained under the contract's audit clause, Meridian's efficiency backlog, an appraisal of four ways to serve the model, and the details of the Trust's weekly batch job with a forecast of grid carbon intensity. Using this information, you should be able to compare the energy of training and inference, classify the efficiency techniques on offer, cost a cascade, and schedule a job to reduce its emissions.",
      ],
      evidence: [
        {
          id: "compute-log",
          title: "Compute and deployment telemetry",
          kind: "dataset",
          folder: "Item 4: VITAL-LM cost and carbon assurance (for decision)",
          source: "Obtained from Meridian under the contract's audit clause",
          body: [
            "Meridian has never been asked for this before and had to assemble it. Figures are for the UK region in which the Trust's instance runs, and for the model as currently deployed.",
          ],
          table: {
            caption: "VITAL-LM energy parameters",
            headers: ["Quantity", "Value"],
            rows: [
              ["Fine-tuning run, one-off", "4,200 GPU-hours"],
              ["Accelerator draw under load", "0.40 kW per GPU"],
              ["Inference calls, Brackenmoor instance", "41,000 per day"],
              ["Energy per inference call, measured at the server", "3.2 Wh"],
            ],
            footnote:
              "Inference calls exceed the number of discharge summaries because the tool is invoked on draft, on regeneration, on coding suggestion and on every note saved. Both energy figures are IT-load figures; data-centre overhead multiplies each equally and is not applied here.",
          },
        },
        {
          id: "efficiency-backlog",
          title: "Meridian engineering: efficiency backlog",
          kind: "memo",
          folder: "Item 4: VITAL-LM cost and carbon assurance (for decision)",
          source: "Meridian engineering, supplied with the telemetry",
          body: [
            "Five changes the team has proposed for VITAL-LM and its companion readmission model. They are listed as engineering describes them, not by any standard name.",
            "**E1.** Store every weight of the 7B model in 4 bits instead of 16, with a short calibration step to recover accuracy.",
            "**E2.** Remove the weights whose values are so close to zero that they contribute almost nothing to the output but still occupy memory and take part in the arithmetic.",
            "**E3.** Use the 7B model to generate several million synthetic discharge summaries, then train the 350M-parameter model on that generated text.",
            "**E4.** Start from the fitted 350M-parameter model and retrain it for a few hours on Brackenmoor's own discharge notes, instead of training from random weights.",
            "**E5.** Drop the four input fields that contribute least to the readmission model's predictions, and refit it on the remaining eight.",
          ],
        },
        {
          id: "options-appraisal",
          title: "Options appraisal: four ways to serve VITAL-LM",
          kind: "dataset",
          folder: "Item 4: VITAL-LM cost and carbon assurance (for decision)",
          source: "Your team, with Meridian engineering",
          body: [
            "All four options were evaluated on the same 5,000 held-out discharge summaries. 'Acceptable draft' is the proportion of outputs a clinician accepted with only minor edits.",
          ],
          table: {
            caption: "Serving options for the Brackenmoor instance",
            headers: [
              "Option",
              "Parameters",
              "Energy per call (Wh)",
              "Acceptable draft",
            ],
            rows: [
              ["A. As deployed", "7B", "3.2", "88%"],
              ["B. Compressed", "7B", "1.1", "86%"],
              ["C. Compact", "350M", "0.35", "81%"],
              ["D. Two-tier: C first, escalating to A", "350M + 7B", "see below", "88%"],
            ],
            footnote:
              "In option D the compact model (C) runs on every call. It is confident enough to stand alone on 88% of calls; the remaining 12% are escalated to the full model (A), which is then run in addition. Escalated calls therefore pay both energy costs.",
          },
        },
        {
          id: "batch-scheduling-note",
          title: "The weekly batch job",
          kind: "memo",
          folder: "Item 4: VITAL-LM cost and carbon assurance (for decision)",
          source: "Brackenmoor NHS FT, head of data engineering",
          body: [
            "The Trust runs one batch job a week: evaluation of the deployed model plus an incremental retrain. It uses 30 GPUs for four hours (120 GPU-hours) at 0.40 kW per GPU. The data centre's power usage effectiveness (PUE) is 1.35, which means facility energy is 1.35 times the IT load.",
            "The job is currently scheduled to start at 16:00 each Thursday, after clinics finish. It is not urgent, and can start in any of the six four-hour windows of the day, provided it runs within a single window. The 41,000 daily clinical inference calls are **not** like this: they have to be served whenever a clinician asks.",
          ],
        },
        {
          id: "carbon-forecast",
          title: "Grid carbon intensity forecast, Thursday",
          kind: "dataset",
          folder: "Item 4: VITAL-LM cost and carbon assurance (for decision)",
          source: "Published grid carbon intensity forecast, UK region",
          body: [
            "Forecast average carbon intensity of grid electricity in the region where the Trust's instance runs, for each four-hour window on Thursday.",
          ],
          table: {
            caption: "Forecast grid carbon intensity by window",
            headers: ["Window", "Carbon intensity (kg CO₂e per kWh)"],
            rows: [
              ["00:00 to 04:00", "0.14"],
              ["04:00 to 08:00", "0.09"],
              ["08:00 to 12:00", "0.20"],
              ["12:00 to 16:00", "0.17"],
              ["16:00 to 20:00", "0.30"],
              ["20:00 to 24:00", "0.19"],
            ],
            footnote:
              "Emissions of a job = facility energy in kWh × carbon intensity in kg CO₂e per kWh.",
          },
        },
        {
          id: "car-park-memo",
          title: "Facilities memo: north car park resurfacing",
          kind: "memo",
          folder: "Item 5: Facilities and Estates update (for information)",
          source: "Brackenmoor NHS FT Estates & Facilities",
          date: "3 weeks ago",
          body: [
            "The north car park will be closed for resurfacing from Monday for approximately ten working days, weather permitting. Staff should use the south car park or the overflow field, both covered by the usual permit.",
            "Disabled bays will be temporarily relocated to the south car park entrance; signage will be in place from Monday morning. Apologies for the inconvenience. This work was overdue and the surface has been a known trip hazard for some time.",
            "Direct any access queries to the Estates helpdesk.",
          ],
        },
        {
          id: "superseded-ig-policy",
          title: "Information Governance Policy, v2.3 (superseded)",
          kind: "policy",
          folder: "Item 6: Policy register and governance housekeeping (for information)",
          source: "Brackenmoor NHS FT, superseded: see v3.1",
          date: "2 years ago",
          body: [
            "**SUPERSEDED; retained for audit trail only. See current version v3.1 on the intranet.**",
            "This version predates the Trust's current third-party data sharing approval process and is retained here only because the document management system does not permit deletion of policy versions within their retention period.",
          ],
        },
        {
          id: "estates-audit-log",
          title: "Estates & Facilities: fire safety audit log, Q2",
          kind: "report",
          folder: "Item 5: Facilities and Estates update (for information)",
          source: "Brackenmoor NHS FT Estates & Facilities",
          body: [
            "Quarterly fire safety walk-round audit, all sites. All fire doors checked and functioning. Two extinguisher services overdue at the north car park compound (since resurfacing works, see separate memo); rescheduled for next month.",
            "No actions outstanding from the previous quarter's audit.",
          ],
        },
        {
          id: "gdpr-training-cert",
          title: "Training record: Information Governance annual refresher",
          kind: "memo",
          folder: "Item 7: Training compliance report (for information)",
          source: "Brackenmoor NHS FT Learning & Development",
          body: [
            "This record confirms that the named staff member has completed the mandatory annual Information Governance refresher training, valid for 12 months from the date of completion.",
            "Certificate filed automatically to the shared document store as part of the Trust's training compliance records.",
          ],
        },
        {
          id: "facilities-newsletter",
          title: "Trust Facilities Newsletter, this quarter",
          kind: "press",
          folder: "Item 5: Facilities and Estates update (for information)",
          source: "Brackenmoor NHS FT Estates & Facilities",
          body: [
            "**In this issue:** north car park resurfacing (see separate memo); new recycling points arriving in the main atrium next month; the vending machines in the education centre are being restocked with a wider range of options following staff feedback, and a reminder that the bike shed key can be collected from reception.",
            "As ever, get in touch with any facilities queries via the Estates helpdesk.",
          ],
        },
        {
          id: "retired-committee-tor",
          title: "Terms of reference: Digital Ethics Advisory Group (disbanded)",
          kind: "policy",
          folder: "Item 6: Policy register and governance housekeeping (for information)",
          source: "Brackenmoor NHS FT",
          date: "18 months ago",
          body: [
            "**This committee was disbanded 18 months ago; its functions were absorbed into the Information Governance and Digital Investment Committee.** Terms of reference retained here for historical reference only.",
            "Membership, meeting frequency and reporting lines as they stood at the time of disbandment are listed below for archival completeness.",
          ],
        },
      ],
      questions: [
        {
          id: "footprint-c1",
          title: "'We trained it once'",
          minutes: 10,
          scenario: [
            "The microsite says the environmental impact is negligible because training happened once, at the supplier's expense, and the Trust 'bears no ongoing environmental cost'. Most models take longer to train than to run a single prediction, so training is where the headline number usually sits. But a prediction is made many times.",
            "Compare the energy of the one-off fine-tuning run with the energy of running the deployed model for the Trust.",
          ],
          objective:
            "Find how quickly inference energy overtakes the energy of training.",
          evidenceIds: ["compute-log", "vlm-cmo-quote"],
          challenge: {
            type: "numeric",
            prompt:
              "After how many days of operation has the Brackenmoor instance used as much energy on inference as the whole fine-tuning run? Give your answer in days to one decimal place.",
            answer: 12.8,
            tolerance: 0.2,
            unit: "days",
            placeholder: "e.g. 5.0",
          },
          debrief: [
            "**12.8 days.** The fine-tuning run used 4,200 GPU-hours × 0.40 kW = 1,680 kWh. Inference uses 41,000 calls × 3.2 Wh = 131,200 Wh = 131.2 kWh a day. Dividing, 1,680 ÷ 131.2 ≈ 12.8 days. After that, every further day adds to the Trust's footprint, and over a year inference uses about 131.2 × 365 ≈ 47,900 kWh, roughly twenty-eight times the training run.",
            "**What the lecture says, and what it does not.** The lecture's training-versus-inference slide observes that most models take longer to train than to run inference, sometimes by orders of magnitude, and that a minority (LOESS, k-nearest neighbours, kernel regression, some Bayesian methods) are the other way round. That is a statement about *one* run. The comparison you have just made is arithmetic on the telemetry rather than something in the lecture: a cheap action repeated 41,000 times a day eventually outweighs an expensive one done once.",
            "**The wrong turns.** Quoting the training figure alone is the microsite's mistake. Comparing 3.2 Wh with 4,200 GPU-hours without converting both to kWh is another. And forgetting that a GPU draws 0.40 kW, not 1 kW, overstates training by two and a half times.",
            "Frontier training runs are the headline because they are discrete and reportable: the lecture cites GPT-4 at an estimated $78.4M and 42.4 GWh, about ten thousand households' annual electricity. For a deployed clinical tool, the continuous inference bill matters at least as much.",
          ],
          fragment: "",
        },
        {
          id: "footprint-c2",
          title: "Name the technique",
          minutes: 10,
          scenario: [
            "Meridian's efficiency backlog describes five changes in plain engineering language. Before the committee can evaluate any of them, work out which standard technique each one is. Two of them are the same technique applied in different places.",
          ],
          objective:
            "Match each proposed change to the efficiency technique it describes.",
          evidenceIds: ["efficiency-backlog"],
          challenge: {
            type: "match",
            prompt:
              "Drag each proposed change into the technique it describes.",
            items: [
              "E1: store every weight of the 7B model in 4 bits instead of 16.",
              "E2: remove the weights so close to zero that they contribute almost nothing but still occupy memory and take part in the arithmetic.",
              "E3: use the 7B model to generate synthetic discharge summaries, then train the 350M model on them.",
              "E4: start from the fitted 350M model and retrain it briefly on Brackenmoor's own notes, instead of from random weights.",
              "E5: drop the four input fields that contribute least to the readmission model and refit it on the other eight.",
            ],
            categories: [
              "Quantisation",
              "Pruning / feature selection",
              "Distillation",
              "Transfer learning / fine-tuning",
            ],
            answers: [0, 1, 2, 3, 1],
          },
          debrief: [
            "**E1 is quantisation:** using less precision in the weights to reduce the memory footprint. Going from 16 bits to 4 bits shrinks the weights fourfold, and the lecture's point is that models can keep most of their performance (about a 10% accuracy drop in the study it cites even going all the way from 16 bits to 1 bit). **E2 is pruning:** removing low-magnitude weights, which cost memory and computation but do little. The lecture notes that pruning is often combined with quantisation. **E5 is the same idea, applied to inputs:** the lecture groups feature selection with pruning as another way to decrease computational cost, and to increase explainability.",
            "**E3 is distillation:** training a smaller model by repeatedly using a larger one to generate its training data. The lecture's example is that many open models are thought to have been distilled from larger closed ones. **E4 is transfer learning (fine-tuning):** taking an already fitted model and retraining it on new data for better performance, which trains faster and with far less data. E3 and E4 together are how you get a *small language model*: far fewer parameters, cheaper to train, and much cheaper at inference, which suits secure data environments where GPU power is at a premium. The lecture cites a fine-tuned 350M-parameter model outperforming GPT-4o on specific tasks.",
            "**The easy confusions.** Distillation and transfer learning both end with a smaller model trained on text, but distillation's *training data comes from a larger model*, whereas transfer learning's comes from the new domain. And pruning removes parts of the model (or its inputs), whereas quantisation keeps every weight but stores it more coarsely.",
          ],
          fragment: "",
        },
        {
          id: "footprint-c3",
          title: "The two-tier model",
          minutes: 10,
          scenario: [
            "Option D is a *cascade*: a sequence of progressively more expensive models, where a case only passes to the next model if the cheaper one is not sufficiently certain. Here the compact model sees every call and passes on only the ones it is unsure about.",
            "The appraisal footnote says how often that happens, and that escalated calls pay for both models. Work out what an average call costs.",
          ],
          objective: "Compute the mean energy per call under the cascade.",
          evidenceIds: ["options-appraisal"],
          challenge: {
            type: "numeric",
            prompt:
              "Under option D, what is the mean energy per inference call, in watt-hours? Give your answer to three decimal places.",
            answer: 0.734,
            tolerance: 0.03,
            unit: "Wh",
            placeholder: "e.g. 1.5",
          },
          debrief: [
            "**0.734 Wh per call.** Every call runs the compact model: 0.35 Wh. 12% of calls also run the full model: 0.12 × 3.2 = 0.384 Wh on average. The total is 0.35 + 0.384 = 0.734 Wh, against 3.2 Wh as deployed: a reduction of (3.2 − 0.734) ÷ 3.2 ≈ 77%. Option D's acceptable-draft rate matches option A's 88%, whereas the compact model alone only reaches 81%.",
            "**The common slips.** Counting only the escalation cost (0.384 Wh) forgets that the compact model runs on *every* call. Adding 0.35 to the full 3.2 gives 3.55 Wh, as if every call were escalated. Charging the compact model only on the 88% it handles gives 0.308 + 0.384 = 0.692 Wh, which misses that the 12% are first run through it as well.",
            "**Cheaper and as accurate.** The lecture asks whether cascades are more efficient *and* more accurate. A cascade lets each tier specialise in the cases that reach it: here the cheap model handles the cases it is sure of, and the expensive one only sees the hard ones. The lecture's example is a rules-based system that triages the easy cases, then logistic regression, then a neural network that brings in imaging only when the earlier models fail.",
            "**A caution.** These figures come from 5,000 held-out summaries from one trust. The 12% escalation rate and the 88% acceptable-draft rate would need to be re-measured at every new site, and monitored after go-live, before the saving could be promised to another trust.",
          ],
          fragment: "",
        },
        {
          id: "footprint-c4",
          title: "Run it when the grid is clean",
          minutes: 10,
          scenario: [
            "Training can also be organised to reduce its environmental impact, based on when and where it happens. Carbon-aware training uses this information to train greener models *without technical changes*: the model, the data and the code stay the same.",
            "The Trust's weekly batch job can start in any four-hour window of the day. It currently starts at 16:00 on Thursdays. Compare that with starting in the cleanest window.",
          ],
          objective:
            "Work out the emissions saved by moving the weekly batch job to the cleanest window.",
          evidenceIds: ["batch-scheduling-note", "carbon-forecast", "compute-log"],
          challenge: {
            type: "numeric",
            prompt:
              "By how many kilograms of CO₂e does the Thursday batch job's footprint fall if it runs in the cleanest window rather than the 16:00 to 20:00 window? Give your answer to one decimal place.",
            answer: 13.6,
            tolerance: 0.2,
            unit: "kg CO₂e",
            placeholder: "e.g. 5.0",
          },
          debrief: [
            "**13.6 kg CO₂e saved, about 70% of the job's footprint.** The job's facility energy is 120 GPU-hours × 0.40 kW × 1.35 = 64.8 kWh, which is identical whichever window it runs in. At 16:00 to 20:00 (0.30 kg per kWh) it emits 64.8 × 0.30 = 19.44 kg. In the cleanest window, 04:00 to 08:00 (0.09 kg per kWh), it emits 64.8 × 0.09 = 5.83 kg. The difference is 19.44 − 5.83 = 13.6 kg.",
            "**Why this is attractive.** The same work is done with the same hardware and the same code; only the *time* changes. Across the day the forecast intensity varies by more than a factor of three (0.09 to 0.30), and the lecture's examples extend the idea to choosing *where* as well as when: moving elastic work to a lower-carbon region. The conversion of energy into carbon (energy × carbon intensity) and the data-centre overhead factor (PUE) are not in the lecture; they are supplied in the evidence.",
            "**Where it does not apply.** The telemetry also shows 41,000 inference calls a day. Those serve clinicians in real time and cannot wait for a clean hour, so carbon-aware scheduling does nothing for them. That is where the cascade from the last question, and the compression techniques you classified, matter: they reduce the energy of the work that cannot move.",
            "**Keeping it in proportion.** 13.6 kg is small, and the job runs once a week. The point is not this one job but that scheduling for carbon is nearly free once somebody asks the supplier for it, and that the contract currently includes no requirement to.",
          ],
          fragment: "",
        },
      ],
    },
  ],
  finalCode: "",
  finale: {
    prompt:
      "All twelve questions are solved. Your committee's determination is ready to file.",
    debrief: [
      "**Determination filed.** The microsite's 'zero privacy risk' extract has three of its ten patients tied to a named person by a public register, because removing names is not the same as anonymity; the 'federated' five-trust expansion is centralised learning by the vendor's own description; the privacy setting the Trust can afford is ε = 4, not the strongest on the dial; and 'the biggest model' is about two thousand times the energy of a random forest that scores better on a tabular task. Under federation, the weighting rule gives the specialist trust either a fifth of the say or a fifth of one per cent, and the global model is weakest exactly where fine-tuning helps most. Almost three-quarters of the year's GPU bill went on searches, a run stopped early may have thrown away a late jump in accuracy, and the 'negligible' footprint is overtaken by inference in under two weeks. A cascade cuts the energy per call by 77% at the same acceptable-draft rate, and moving the weekly batch job to the cleanest window cuts its emissions by about 70%.",
      "Privacy, economics and environment sit in one tutorial because they fail the same way. Each was a claim in adjectives (de-identified, federated, biggest, negligible), and each yielded to a few lines of arithmetic once somebody asked for the numbers. The lecture's closing question is the right one for the Trust to put to Meridian: what are we optimising for?",
    ],
  },
};
