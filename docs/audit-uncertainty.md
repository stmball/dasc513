# Audit: Week 12 (Uncertainty) room against `lectures/Uncertainty.pptx`

## Which week and title is it?

`Uncertainty.pptx` slide 1 reads **"Responsible AI For Health, Week 12: Uncertainty and Calibration"**, which matches `AGENTS.md` and the room's `theme`. The "Week 12: Confounding Variables" line is only in the *agenda slide (slide 3) of `Bias.pptx`*, which is a stale list; it is not this deck's title. No change needed to the room's theme.

## 1. What the deck teaches (58 slides)

| Slides | Topic |
|---|---|
| 2-3 | Motivation: models are overconfident (Naderi et al. 2026, LLMs in gastroenterology); output probabilities are not automatically a measure of certainty |
| 4 | Objectives: identify sources of uncertainty in a pipeline; why it matters in high-risk health modelling; evaluate approaches for estimating, validating and communicating uncertainty |
| 5 | Why models struggle: LLMs trained to predict the next word, with no incentive to report certainty; statistical models have it "built in" |
| 6 | Uncertainty is **actionable** (high: take more measurements / retrain / trust your own judgement; low: trust more, depending on calibration) |
| 7 | Uncertainty is **patient-specific** (under-represented groups: confidently incorrect) |
| 8 | Uncertainty is **controllable** (more data, fewer parameters, better balance, more accurate measurements) |
| 9-12 | Definitions: **uncertainty**, **variability**, **error** (needs a reference outcome, which may be debatable); how they relate |
| 13-17 | Four types: **aleatoric**, **epistemic**, **specification**, **distributional** |
| 18-25 | Where uncertainty enters: population, selection, sampling, feature measurement (many-to-one aggregates), labels, missing data / preprocessing, model design and evaluation |
| 26-27 | Activity; what uncertainty should we quantify (population, sampling, measurement, preprocessing, modelling, evaluation) |
| 28-31 | **Uncertainty decomposition**: law of total variance, `Var(Y) = E[Var(Y|θ)] (aleatoric) + Var(E[Y|θ]) (epistemic)` |
| 32-34 | **Bootstrapping**; limitations (no systematic uncertainty; expensive) |
| 35-37 | **Cross-validation**; choosing folds (2 folds = bad split; too many = tiny test sets; 5 or 10); limitations (folds not independent; data leakage) |
| 38-39 | Bootstrap / CV **at inference** (ensemble); uncertainty around performance metrics (differences of ~0.01) |
| 40-41 | **Monte Carlo propagation** |
| 42-43 | **Probabilistic sensitivity analysis** |
| 44 | **Bayesian** uncertainty (prior, likelihood, posterior, marginal) |
| 45-46 | **Specification curves** |
| 47 | Activity |
| 48-50 | Evaluating uncertainty; **discrimination vs calibration** (Guo 2017; Mehrtash 2020) |
| 51 | **Calibration plots** |
| 52-54 | **Brier score**, **ECE**, **ECE vs Brier** table |
| 55 | **Platt scaling** recalibration |
| 56-58 | Activity; conclusion; reflection (communicating uncertainty to clinicians) |

Equations on slides 28, 52 and 53 are native maths objects and were read from the slide XML. Notes pages are generic boilerplate and add no content.

## 2. The previous room (10 questions) against the deck

**Covered:** the vocabulary (A1); the pipeline stages (A2); aleatoric uncertainty (A3, single question); discrimination vs calibration (B1); ECE and Brier (B2); bootstrap and cross-validation (B3); the four types (C3); Platt scaling and communication (C4).

**Missing or thin:**
- Actionable / patient-specific / controllable (slides 6-8): absent.
- Epistemic, specification and distributional: only tested together inside one multi-select.
- Error needing a reference outcome (slide 11): stated in a definitions chat, never tested.
- Law of total variance: only quoted in a briefing, never calculated.
- Monte Carlo propagation, probabilistic sensitivity analysis, Bayesian methods and specification curves: all packed into a single, very long single-choice question (C2).
- Brier score: only quoted, never computed.
- Platt scaling: described in the report, with only one cohort's improvement examined.
- Slide 39 (uncertainty around performance metrics) appears only as a sentence in a briefing.

**Reference material in the evidence** (re-teaching what the slides already say): the briefing chat (`vocab-note`), `calibration-note`, `resampling-note`, `interval-note`, `advanced-methods-note`, and the Platt paragraph in the recalibration report. All removed.

**Claims not in the lecture, presented as fact:**
- Confidence vs prediction intervals, empirical coverage, and the whole of conformal prediction (exchangeability, marginal coverage). They were introduced explicitly, but none is in the deck. Removed.
- "A softmax is a normaliser, not a detector", and the argument that classification accuracy depends on prevalence.
- "About a third of the data is absent from any bootstrap sample."
- "Multiplying outputs by 0.5 leaves AUC unchanged": true, but not on the slides (the new Q10 states it as part of the scenario's data instead).
- "A single unknown input can outweigh every known risk factor combined" (attributed to White et al. 2026, which the slides show only as figures).
- Survival distributions having long right tails; "three significant figures" as a claim.

## 3. The rebuilt room: 12 questions, 3 stages of 4, no code

Formats unchanged (pager, board, register). Each stage is about half decoy.

| # | Stage | Question | Type | Answer | Lecture slides / topic |
|---|---|---|---|---|---|
| 1 | A | How wrong was it, on average? | numeric | 4.9 months (mean signed error) | 9-12 |
| 2 | A | Four kinds of not knowing | match | 2 per kind | 13-17 |
| 3 | A | Who never made it into the data? | numeric | 20.9% excluded (selection stage) | 18-25, 27 |
| 4 | A | Which number did the family hear? | text | survival head | 2-3, 6-8, 17 |
| 5 | B | Splitting the variance | numeric | 27.9% epistemic | 28-31 |
| 6 | B | What resampling can and cannot see | multi | statements 1-5 | 32-39 |
| 7 | B | A missing input, as a distribution | text | median in the 8 to under 10 bin | 24, 40-41 |
| 8 | B | Which method for which question? | match | 6 requests to 6 methods | 32-46 (bootstrap, CV, Monte Carlo, PSA, Bayesian, specification curve) |
| 9 | C | Which choice mattered most? | text | performance status | 16, 45-46 |
| 10 | C | Same ranking, different Brier score | numeric | 0.094 | 49-50, 52, 54 |
| 11 | C | Does 0.31 mean 31%? | numeric | 3.64 percentage points | 3, 50-51, 53-54 |
| 12 | C | What can recalibration fix? | multi | statements 1-4 | 3, 17, 50, 55 |

## 4. Deck topics deliberately not covered as questions

- **Slide 5 (why LLMs lack incentives):** present only as the overconfidence point in Q4 and Q12; no separate question, since it is context rather than a skill.
- **Slides 26, 47, 56 (class activities):** the classification question (Q2) and the method-matching question (Q8) do the same job, but the room does not reproduce the in-class model activities.
- **Slide 27 (what uncertainty should we quantify):** folded into Q3 (selection) and the Stage A debriefs, which walk through the other pipeline stages.
- **Slides 29-31 (decomposition figures from the OCT paper) and slide 33 (small vs large bootstrap):** images, no data to compute with.
- **Bayesian methods and probabilistic sensitivity analysis:** tested at recognition level only (Q8). The slides give no formula beyond Bayes' theorem and a figure, so a calculation would need material beyond the lecture.
- **Slide 36 fold size:** one statement in Q6 (two folds, too many folds) rather than a calculation.
- **Slide 58 (reflection: communicating to clinicians):** carried by the finale debrief and the daughter's letter (Q11); it is a discussion prompt, not an answerable question.
- **Conformal prediction, prediction vs confidence intervals, empirical coverage:** removed because they are not in the deck.
