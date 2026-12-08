# Audit: Week 11, Privacy, Economics and Environment

Room: *The Price of the Model* (`lib/sessions/footprint.ts`, slug `privacy-economics-environment`).
Deck: `lectures/Privacy Economics Environment.pptx` (59 slides, "Model Design for Private, Economic and Environmentally Friendly Modelling").

Slides 20, 24, 30, 32, 44, 48, 50, 53 and 55 carry their content as images or charts that the text extractor cannot read; where a slide's definition is an image (personalised federated learning, differential privacy) I have not asserted anything about its exact wording.

## 1. What the lecture covers

| Slides | Section | Topics |
|---|---|---|
| 1–7 | Motivation | Governance vs bigger datasets (Dayan COVID-19 FL); frontier AI is expensive (GPT-4 about $78.4M and 42.4 GWh, roughly 10,000 households); "bigger is better" assumption (tree-based models vs deep learning on tabular data); "what are we optimising?" (accuracy, least-worst accuracy on imbalanced data, explainability, privacy, cheapest/greenest, usability, legal); technical problems need technical solutions; learning objectives |
| 8–9 | Centralised learning | Definition and example (five trusts, AKI model); why avoid centralisation: breach impact, not trusted/secure/consented, massive datasets, biasing via aggregation, conflicting standards |
| 10 | Distributed learning | One model trained by workers in parallel; the host owns the data and splits it; a performance technique, not a privacy technique |
| 11–15 | Federated learning | Model sent to each data controller; only updates return; the COVID-19 (20 centres) and rare-cancer (71 centres, N = 6,314) case studies |
| 16–17 | Federated averaging | Unweighted: equal contribution, overrepresents small datasets; weighted: proportional to local observations, introduces bias |
| 18 | Activity | Federated learning in practice |
| 19–20 | Global vs local; personalised FL | Global generalises but may miss local patterns and can magnify bias; local from scratch is weaker, fine-tuned from global may be stronger; personalised FL (definition is an image) |
| 21 | Pros and cons of FL | Admin burden, heterogeneity, network cost; data stays put, larger and more diverse data, local fine-tuning or calibration |
| 22–26 | Differential privacy | Sweeney and linkage re-identification (voter records vs medical records), HIPAA; names removed is not enough; DP perturbs output; definition (image); DP for neural networks; combining FL with DP (noise added to weights before aggregation) |
| 27 | Split learning | Encoders at each trust; representation sent to the host; not completely private |
| 28 | Privacy vs utility | The balance between what the model may know and how well it performs |
| 29–30 | Privacy to computational efficiency | Privacy methods cost compute; moving models between sites slows training; comparison of privacy-preserving distributed methods (chart) |
| 31–33 | Resources | What resources does training use? Hardware matters; hard to define the "best" model for resource use (LMICs may have CPU but no GPU) |
| 34 | Training vs inference | Most models take longer to train than to infer; some (LOESS, KNN, kernel regression, some Bayesian) are the reverse |
| 35–37 | Model size, dataset size, iterations | Parameters (under 10 to trillions), not strictly correlated with time; big-O dataset dimension; repeated iterations over the data |
| 38–40 | Early stopping | Definition; why not (no like-for-like comparison, local optima); grokking warning (Power et al.) |
| 41–42 | Hyperparameter searching | Definition; many strategies, all train multiple models |
| 43–44 | Transfer learning / fine-tuning | Retrain a fitted model; faster, less data (RadImageNet) |
| 45–46 | Small language models | Fewer parameters, cheaper training and inference, suits secure environments; fine-tuned 350M model beats GPT-4o on specific tasks |
| 47–48 | Quantisation | Lower precision weights (16, 8, 4, 2, 1, 1.58 bit), about 10% accuracy drop from 16-bit to 1-bit |
| 49–50 | Pruning / feature selection | Remove low-magnitude weights, often combined with quantisation; feature selection |
| 51 | Distillation | Train a small model on a larger model's generated data |
| 52–53 | Model cascades | Sequence of progressively more expensive models; more efficient and more accurate? |
| 54–55 | Carbon-aware training | When and where training happens; greener models without technical changes |
| 56 | Activity | Model costing scenario |
| 57–59 | Close | Accuracy is not the only thing; what are we optimising for? |

## 2. How the OLD room matched the lecture

**Covered, but largely through reference notes.** Centralised/distributed/federated/split, weighted vs unweighted averaging, global/local/personalised, differential privacy and ε, privacy vs utility, training vs inference, model size, dataset size, iterations, hyperparameter search, early stopping and grokking, transfer learning, small language models, quantisation, pruning, distillation, cascades and carbon-aware scheduling all appeared. Most of them arrived as three long briefings written to re-teach the slides: the "four ways to train a model across five trusts" ticket, the differential privacy briefing and the "what a model actually costs to run" report. Several questions were true/false lists whose answers were those briefings restated.

**Missing or under-tested.** "Bigger is better" and "what are we optimising?" (slides 4–5) were not tested; case-study evidence (slides 12–15) appeared only as reference text; network cost (29–30), the difficulty of measuring resource use (33) and dataset size (36) were mentioned but not tested; quantisation and pruning were only true/false statements, never worked; there was no classification exercise at all.

**Claims that are not in the lecture (beyond the slides), and were assumed rather than introduced:**
- k-anonymity as the test of anonymity (Question 1). The lecture teaches linkage re-identification, not k.
- The legal conclusions: "pseudonymous personal data", "falls outside the scope of the UK GDPR", Article 6 and 9 lawful bases, national data opt-out, the DPIA.
- Memorisation and training-data extraction, and the red-team log: not in the lecture.
- The data sharing agreement (clause 9) and model ownership.
- The savings calculator and the cashable vs non-cashable benefits restatement (£878k, minus £386k). Economics in the lecture means the cost of training, not business cases.
- Data-centre PUE, cooling water, UK grid intensity figures, the Health and Care Act 2022 net-zero duty and DCB0129/0160.
- The personalised-FL hybrid formula `f_hybrid = α·f_local + (1−α)·f_global` and the ε-privacy formula in the DP note: both sit on slides whose definitions are images, so I cannot confirm them.
- Comparative claims about Dayan and Pati results presented as findings (these are on slides, but were asserted in a reference note rather than shown).

Also noted: slide 22 of the deck gives the year of Sweeney's re-identification as 1966; the study was in the late 1990s. The new room does not quote a year.

## 3. What changed in the rewrite

- **Structure:** 3 stages of 4 questions (12), about 10 minutes each, no override code. Formats unchanged: brochure → tickets → papers.
- **Reference material removed:** the architectures briefing, the differential privacy briefing and the efficiency briefing are gone. The lecture is the reference.
- **Beyond-slides material removed:** k-anonymity, the UK GDPR and DPIA material, memorisation, the data sharing agreement, the benefits restatement, the procurement file and the net-zero duty. The room now contains only things the lecture teaches, plus arithmetic and units that are stated in the evidence (PUE; carbon = energy × intensity; the GPU price).
- **New classification and calculation questions:** two drag-and-drop sorts (architectures; efficiency techniques), and seven numeric questions where each answer combines at least two figures.
- **Decoys:** retained and extended so each stage remains about half decoy (8 decoys against 9 real items in Stage A; 6 against 5 in Stage B; 6 against 5 in Stage C).

## 4. New questions mapped to the lecture

| # | Question | Type | Answer | Slides tested |
|---|---|---|---|---|
| 1 | Nobody needs a name | single | Margaret Ellison → alcohol-related liver disease; David Price → cannot be pinned down (three-table linkage chain A → B → C) | 22–23 (Sweeney; linkage; names removed is not enough) |
| 2 | Name the architecture | drag-and-drop | Network = federated; Unified = centralised; Layered = split; Parallel = distributed | 8–11, 27 (also 9, 10) |
| 3 | How big a crowd? | numeric | 6 percentage points (Option C) | 22–23, 28 (linkage; privacy vs utility). Replaced the differential-privacy question, which was removed after teaching problems |
| 4 | Is bigger better? | single | Random forest (AUC 0.86, 1.5 Wh) | 4, 5, 35 (bigger is better; what are we optimising; model size) |
| 5 | How much say does Trust E get? | numeric | about 95 times | 16–17 (unweighted vs weighted averaging) |
| 6 | Global, local or fine-tuned? | single | Fine-tuned best everywhere; gain largest at Trust E | 19–21 (global vs local; fine-tuning; benefits of FL) |
| 7 | The price of a search | numeric | £4,368 more for the combined 48-configuration sweep | 41–43 (hyperparameter searching; transfer learning); 3 (economic cost) |
| 8 | What did stopping early stop? | single | Saved about £936; a late jump from 0.71 to 0.91 in validation accuracy was missed | 37–40 (iterations; early stopping; grokking) |
| 9 | 'We trained it once' | numeric | 12.8 days | 3, 34 (training vs inference; scale of training energy) |
| 10 | Name the technique | drag-and-drop | E1 quantisation; E2 and E5 pruning / feature selection; E3 distillation; E4 transfer learning | 43, 47–51 (quantisation; pruning; distillation; transfer learning; also 45–46 small language models) |
| 11 | The two-tier model | numeric | break-even escalation rate ≈ 23.4% against option B | 52–53 (model cascades; small models) |
| 12 | Run it when the grid is clean | numeric | 13.6 kg CO₂e | 54–55 (carbon-aware training) |

## 5. Lecture topics deliberately not covered, with reasons

| Slides | Topic | Reason |
|---|---|---|
| 2, 12–15 | Dayan and Pati FL case studies | Results are reported in the lecture as cited papers; testing them would mean quoting numbers from the slides rather than working from in-world evidence. Referenced through question 6's pilot instead. |
| 21 | Pros and cons of FL (admin, heterogeneity, network cost) | A list of qualitative points; question 6 touches the fine-tuning benefit, but a separate question would be recall. |
| 25–26 | DP applied to neural networks; FL combined with DP | Used as debrief content in question 3 rather than a separate question, because the lecture presents it descriptively. |
| 29–30 | Privacy methods cost compute; moving models site to site | Descriptive; the evidence for the cost is not numeric in the lecture. A communication-volume question is possible but would introduce quantities (rounds, model size) not in the slides. |
| 31–33 | Resources; hardware; difficulty measuring "best" | Open discussion slides; not a testable fact. Hardware appears indirectly in questions 9 and 12. |
| 36 | Dataset size and big-O | Covered through the iterations/epochs arithmetic in question 8 rather than a separate question. |
| 42, 44, 46, 48, 50, 53 | Citations and figures (Hyperband, RadImageNet, Zheng 350M, OneBit, Malik pruning, Hammoud cascade) | Chart or citation slides; their content is used in debriefs, not as the object of a question. |
| 18, 56 | Lecture activities | They are the in-class activities; the room replaces rather than repeats them. |
| 57–59 | Conclusion, next time, reflection | Closing remarks. The finale echoes "what are we optimising for?". |

## 6. Things I was unsure about

- Slide 24 (differential privacy definition) and slide 20 (personalised FL definition) are images; question 3 no longer touches differential privacy at all, and question 6 does not use the hybrid formula.
- Question 9's cumulative comparison (days until inference overtakes training) is arithmetic on the telemetry, not a lecture claim; the debrief says so explicitly.
- Question 12 needs PUE and carbon intensity, which are not in the lecture; both are supplied in the evidence and flagged in the debrief.
