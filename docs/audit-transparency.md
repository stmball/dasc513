# Audit: Transparency room against Week 10 (`lectures/Transparency.pptx`)

Room: *Black Box, Open Inquest* (`lib/sessions/transparency.ts`). The deck has 66 slides. Some slides are images only, and their content could not be read as text (slides 13, 14, 16, 17, 33–35, 55–57, 62).

## 1. What the lecture covers

| Slides | Topic | Emphasis |
|---|---|---|
| 2–5 | Why it matters: Caruana et al. 2015 pneumonia/asthma case (accurate model almost deployed, rules-based model exposed the asthma artefact); clinicians cite lack of interpretability as a barrier | Motivating case |
| 6 | Learning objectives: three concepts; inherent interpretability vs post-hoc explainability; model selection; xAI in practice; regulation | Framing |
| 7–10 | Transparency, interpretability, explainability: definitions and examples (closed-source LLMs vs OLMo; logistic regression vs BART/random forest; XGBoost + SHAP) | Core definitions |
| 11 | Why regulators care: MHRA expects transparency and information about bias and limitations | Regulation |
| 12 | Why clinicians care: prediction vs inference | Definition |
| 13–14 | Why patients care (images only) | Image |
| 15–17 | Statistics is explainable; linear and logistic regression; odds ratio reading | Core |
| 18 | Forest plots and 95% CIs | Core |
| 19 | Interaction terms | Core |
| 20–21 | Variable selection: forward, reverse; Ridge/LASSO | Core |
| 22 | Clinical risk scores: QRISK3, NEWS2, CURB-65 | Context |
| 23–24 | Rules-based systems (GOFAI); decision trees | Core |
| 25–28 | Choosing simple explainable models; accuracy vs explainability trade-off; the dementia screening activity and star-rating summary table | Core, with activity |
| 29–32 | Post-hoc explainability; global vs local; feature importance (Gini); feature selection vs importance | Core |
| 33–37 | PDP, 2D PDP, ICE, ALE; ICE vs PDP vs ALE pros and cons | Heavy (5 slides) |
| 38–42 | SHAP: intuition (average contribution across coalitions), summary, force and dependence plots | Heavy (5 slides) |
| 43–44 | LIME; SHAP vs LIME | Core |
| 45 | Counterfactual explanations (not causal) | Core |
| 46 | Surrogate models | Core |
| 47–48 | Limitations of post-hoc explanations; activity comparing two models' explanations | Core |
| 49–54 | Imaging case study: saliency, Grad-CAM, occlusion sensitivity, attention maps, two-step models | Heavy (6 slides) |
| 55–58 | Imaging case studies (images); strengths and weaknesses | Core |
| 59–61 | Communicating to non-technical experts; dashboards; technologies | Context |
| 62–63 | Model cards; proprietary / open-weight / open-source | Core |
| 64–66 | Conclusion, next time, reflection | Closing |

## 2. The previous room (ten questions): coverage and problems

**Covered, in some form:** the three definitions (Q1), open-source/open-weight/proprietary (Q2), model-type choice and GOFAI/statistical/tree options (Q3), the SHAP global ranking and Caruana parallel (Q4), LIME variance (Q5), imaging methods (Q6), global vs local, PDP/ICE/ALE and feature selection vs importance (one multi-select, Q7), model cards (Q8), regulation (Q9), accuracy vs interpretability (Q10).

**Missing or thin:**

- Odds ratios, forest plots and interaction terms (slides 15–19) had no calculation; they sat in a briefing document.
- Counterfactuals and surrogate models (slides 45–46) were not tested.
- SHAP was never calculated (slide 38's coalition intuition), and PDP/ICE/ALE were one multi-select among many with no data.
- Prediction vs inference (slide 12) was only in a wiki glossary.
- Classification-style content (global/local, imaging methods, model types) was done by long multi-selects rather than sorting.

**Reference material re-teaching the slides** (removed): the wiki glossary, the openness-spectrum page, the xAI methods page, the imaging aside, the Trust's statistics briefing and the "what regulators expect" extract. These repeated definitions students should take from the slides.

**Claims not in the lecture** (removed, or no longer assumed):

- UK GDPR Article 22, the ICO position on "solely automated" and the ICO/Turing six explanation types. The deck's regulation content is the MHRA slide only. These were introduced in the evidence, but are beyond the slides, so they are dropped.
- Rudin (2019) and the claim that the accuracy/interpretability gap is "often close to zero".
- Explainable boosting machines and monotonic constraints (not in the deck).
- An 8-point "NEWS2 vs transformer" framing and a summed "twelve points of AUROC" figure, which was an artificial calculation.
- Debrief and distractor statements that went beyond the slides (for example that a statistical model's explanation is "the same as" an interpretable one in all respects).

**Caruana (2015)** is in the deck (slides 2–4), so it stays, now grounded in the slide's own account.

## 3. The new room: twelve questions, mapped to the deck

| # | Stage | Question | Type | Answer | Slides |
|---|---|---|---|---|---|
| A1 | Wiki | Three words that are not synonyms | Match | 6 requests sorted: 2 transparency, 2 interpretability, 2 explainability | 7–10 |
| A2 | Wiki | Which category is SENTINEL? | Single | Atlas-7 and SENTINEL proprietary, Brisa-13 open-weight, Corvid-3 open-source | 8, 63 |
| A3 | Wiki | Reading the odds ratios | Numeric | 3.15 | 15–19 |
| A4 | Wiki | Readable, or needs a second technique? | Match | Rules, regression, shallow tree interpretable; random forest, transformer need post-hoc | 9, 20, 23–24, 29 |
| B1 | Blog | The score that reads the ward | Single | Model has learned the care process; no feature selection; importance revealed it | 2–4, 31–32 |
| B2 | Blog | Splitting the score between two features | Numeric | 0.315 | 38, 41 |
| B3 | Blog | Global or local? | Match | 3 global (importance, PDP, summary), 3 local (force, LIME, patient-why) | 30, 39–44 |
| B4 | Blog | How far can a local explanation be trusted? | Multi | Statements 1, 2, 4, 5 true | 43–47 |
| C1 | Archive | What the average hides: PDP, ICE and ALE | Numeric | 15.3 percentage points | 33–37 |
| C2 | Archive | Which imaging method is which? | Match | Saliency, Grad-CAM, occlusion, attention | 49–53, 58 |
| C3 | Archive | The card that isn't | Multi | Statements 1, 2, 3, 4 true | 11, 62–63 |
| C4 | Archive | Pricing the black box | Single | Sparse logistic regression (LASSO) | 21, 25–28 |

Four questions use the drag-and-drop `match` type (A1, A4, B3, C2), three are numeric (A3, B2, C1), three are single-choice and two are multi-select.

## 4. Deck topics deliberately not given their own question

| Topic | Slides | Reason |
|---|---|---|
| Dashboards, communication technologies, audience-specific presentation (clinician, data scientist, patient) | 27, 59–61 | Judgement and design topics with no data to compute or classify; mentioned nowhere in the evidence. Better done in tutor-led discussion. |
| Two-step imaging models; imaging case studies; skin-cancer t-SNE; patient-facing slides | 13–14, 54–57 | Image-only or illustrative slides with no text to base a question on. |
| Surrogate models as a method | 46 | Covered indirectly: the LIME surrogate and its R² feature in B4. |
| SHAP dependence plot; 2D PDP; Gini-based importance | 34, 31, 42 | Mentioned in B1 and B3 debriefs only; they add no new idea beyond what B2, B3 and C1 test. |
| Forward selection, reverse elimination, Ridge, QRISK3 / NEWS2 / CURB-65 | 20–22 | Appear in the A4 evidence, and in the C4 debrief (LASSO, forward/reverse, risk scores); not tested separately so the room stays at twelve questions. |
| Linear regression reading | 16 | Logistic regression (A3) is the same idea with a harder step. |
| Reflection question, next-time slide | 65–66 | Not assessable. |
| UK GDPR Article 22 and the ICO/Turing six explanation types | not in deck | Beyond the slides; removed rather than introduced. |
