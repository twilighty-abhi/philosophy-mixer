---
module: 12
week: 3
lesson: 3
title: Updating the model, calibration and forecasting
objectives:
  - Explain calibration and Brier-style scoring in plain terms
  - Summarise what the Good Judgment research found about better forecasters
  - Write testable predictions from your personal model and a plan to check them
---

## Hook
You say you are "90 percent sure". If you say that about 100 different things, how many should turn out true? And if it is only 70, what does that say about your model of yourself?

## Core ideas
1. **Calibration** means your confidence matches how often you are right. Among all the claims you rate 80 percent, about 80 percent should be true. Overconfidence (being right less often than you feel) is a common finding in judgment research (Module 4).
2. **Scoring forecasts.** A *probability forecast* states a chance of an event ("30 percent that I will finish this week"). A *Brier score* is the average squared gap between the forecast probability and the outcome (1 if it happened, 0 if not); lower is better. It rewards both being right and being honest about uncertainty. You do not need the formula to use the idea: write the probability, record what happened, and compare.
3. **Good Judgment research.** In a large forecasting tournament of geopolitical questions, teams that used probability training, worked in teams, and had the best forecasters tracked together outperformed controls (Mellers and colleagues 2014). A recent follow-up (OpenAlex lists a 2024 paper on the roles of teams and training; I did not verify its details) examines which of those parts matter. The pattern fits a general finding: forecasting is a learnable skill that rewards feedback, base rates, breaking questions into parts and updating in small steps.
4. **Base rates and reference classes.** Before you adjust for specifics, ask how often things like this happen. Applied to yourself: how often have you actually kept a new habit for two months? That is a stronger starting estimate than your hopes.
5. **Updating.** A rational forecaster changes their view in proportion to the strength of new evidence, not completely and not never. Bayesian updating (Module 4) formalises this; informally: start with a prior, ask how much more likely the evidence is if you are right than if you are wrong, move accordingly.
6. **Testing your personal model.** Take predictions from Lesson W3-L1 ("sleep under 6 hours raises my irritability"), assign probabilities, define in advance what counts as success, log outcomes for 4 weeks, then compute a simple hit rate by confidence band. A model that predicts nothing you can check is a story.
7. **Intellectual humility.** Holding views with calibrated uncertainty, seeking disconfirming evidence and revising openly are habits; they connect to the replication-aware attitude from Module 0 and to critical thinking in Module 11.
8. **Guardrails.** Keep sample sizes in mind: ten predictions say little. Do not over-read noise, and do not treat your own record as science; treat it as structured self-observation.

## Key studies
- **Mellers et al. (2014), Psychological Science 25(5), 1106-1115. DOI 10.1177/0956797614524255.** "Psychological strategies for winning a geopolitical forecasting tournament." Five university groups competed in a 2-year tournament; this group tested training, teaming and tracking (placing the top 2% from Year 1 in elite teams), and each improved calibration and resolution. The abstract does not state the number of forecasters or the random-assignment design, so those are not recorded. Replication status: `replicated` in the sense that the replication library lists a follow-up (Mellers et al. 2015) in which culled top performers kept their accuracy for two years; the library entry rests on abstracts. Verified: true (abstract read via Europe PMC; volume 25(5) and pages 1106-1115 confirmed on Crossref).
- **Wilson and Gilbert (2005)** on forecasting feelings, see Lesson W3-L2.
- Book (not verified as a paper): Tetlock and Gardner, Superforecasting (2015). The book's existence is confirmed in Open Library (Tetlock and Gardner, 2015); details of its claims are not used beyond the general point, and the replication library's superforecasting entry rests on Mellers et al. (2014, 2015) abstracts instead.

## Common misconceptions
- **"Confidence shows competence."** It often does not; check calibration.
- **"Forecasting needs special talent."** Training and practice help.
- **"Changing your mind is weakness."** Calibrated updating is a feature of better forecasters.

## Disagreements and open questions
- How much of forecasting skill generalises across domains?
- Are Brier-style rules suitable for self-prediction with tiny samples?
- Do debiasing techniques last outside the lab (Module 4 discusses mixed evidence)?

## Visual and lab ideas
- **Calibration curve (Lab 3).** The learner answers 20 trivia questions with a probability slider; a chart plots stated confidence against actual accuracy with the ideal diagonal.
- **Prediction ledger.** A table of dated self-predictions with probabilities; outcomes entered later feed an automatic Brier-style score and a calibration plot.

## Quiz seeds
1. Good calibration means: (a) confidence matches the frequency of being right (correct); (b) always being 100 percent sure (wrong); (c) never guessing (wrong); (d) being cautious about everything (wrong).
2. A lower Brier score means: (a) better probabilistic forecasts (correct); (b) worse forecasts (wrong); (c) more confident forecasts (wrong); (d) more events (wrong).
3. In the Mellers study, which factors improved forecasting? (a) Training, teaming and tracking (correct); (b) Age only (wrong); (c) Larger bets (wrong); (d) None (wrong).
4. A base rate is: (a) how often events like this usually happen (correct); (b) interest on a loan (wrong); (c) the lowest score (wrong); (d) a measure of height (wrong).
5. Written: Write three dated, checkable predictions from your personal model, each with a probability.

## Flashcard seeds
- Calibration? Matching confidence to actual accuracy.
- Brier score? Average squared gap between forecast probability and the 0/1 outcome; lower is better.
- Base rate? How often similar events happen in general.
- What helped in the forecasting tournament? Training, teaming and tracking top performers.
- Overconfidence? Being right less often than your confidence suggests.
- Updating? Changing your estimate in proportion to new evidence.
- Why define success before testing? To avoid fitting the story to the result.

## Go deeper
- Primary paper: Mellers et al. 2014, https://doi.org/10.1177/0956797614524255.
- Book chapter: Tetlock and Gardner, Superforecasting, chapters on calibration (library or purchase; no free legal copy confirmed).
- Free lecture: no free lecture on forecasting was found in library/courses.

## Sources
mellers2014, wilson2005, tetlock2015
