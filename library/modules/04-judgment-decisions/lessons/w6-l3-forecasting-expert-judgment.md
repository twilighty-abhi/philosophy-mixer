---
module: 4
week: 6
lesson: 3
title: Forecasting and expert judgment
objectives:
  - Summarise Tetlock's findings on expert political judgment.
  - Describe the Good Judgment Project results and what a Brier score measures.
  - Summarise the evidence on clinical versus mechanical prediction.
---

## Hook
Pundits make confident predictions on television every night. Does anyone ever check them? In the 1980s one psychologist began doing exactly that, and kept score for twenty years. What did he find, and who turned out to be good at it?

## Core ideas
1. **Calibration** means your stated probabilities match reality: of the events you call 70% likely, about 70% should happen. **Resolution** (discrimination) means you separate events that happen from those that do not, by giving them different probabilities.
2. **Brier score** (Brier, 1950): the mean squared difference between your probability forecast and the outcome (1 if it happened, 0 if not). Lower is better; always saying 50% scores 0.25. It rewards both calibration and resolution and punishes confident misses.
3. **Expert political judgment** (Tetlock, 2005): a long-running study in which many experts made probability forecasts about world events. According to Tetlock's own later summary (Tetlock, Mellers, Rohrbaugh and Chen, 2014), he elicited about 29,000 predictions from 284 subject-matter experts (an earlier version of this lesson said roughly 28,000 from memory; the source gives about 29,000). Main findings: overconfidence, hindsight bias and the difficulty of outperforming even simple statistical models were all found; experts who scored high on need for closure exaggerated how far they beat chance on long-range forecasts; and the 2014 summary notes the study is often cited as showing experts do no better than chance, but it was not designed to reward optimal performance and had no public winners and losers. **Fox-style** thinkers (who draw on many ideas, hedge, and update) did better than **hedgehog-style** thinkers (who apply one big theory).
4. **Good Judgment Project** (GJP): one of five teams in a US government-sponsored forecasting tournament (it began in 2011; the 2014 summary of the tournament says 2011 through 2013, and a 2015 Tetlock talk describes it as running to 2015). Mellers et al. (2014) found that training, teaming and tracking improved accuracy; the best forecasters from each year were placed in elite teams. **Superforecasters** (about the top 2%) stayed accurate in later years rather than regressing to the mean (Mellers et al., 2015), and explanations included cognitive style, skill at the task, motivation and good team environments.
5. **Aggregation**: averaging many forecasts, sometimes giving extra weight to good forecasters, beats most individuals (Atanasov et al., 2017 compared prediction markets and polls).
6. **Clinical versus mechanical prediction**: Meehl (1954) argued that simple statistical formulas can match or beat expert judgment. Grove et al. (2000) meta-analysed studies in human health and behaviour: mechanical prediction was on average about 10% more accurate, substantially better in 33% to 47% of studies, and clinicians were substantially better in only 6% to 16%. Dawes, Faust and Meehl (1989) explained why: people use cues inconsistently and overweight vivid case details.
7. **Limits**: forecasting skill is domain specific, questions were short-term (up to a year or so) and well defined; long-term or vague forecasts are not tested this way.

## Key studies
- **Tetlock (2005), Expert Political Judgment: How Good Is It? How Can We Know?, Princeton University Press.** Book, multi-year forecasting study: 284 experts and about 29,000 predictions (from Tetlock et al. 2014, full text read). The 2014 summary reports that the lower-need-for-closure "foxes" outperformed the higher-need-for-closure "hedgehogs". Replication status: `mixed`. Findings of modest expert accuracy are supported by the later tournament, but the fox/hedgehog split is a single-study result. verified: true (book found in Open Library: Philip E. Tetlock, Princeton University Press, first published 2004-2005; the numbers come from the 2014 paper, not the book itself).
- **Mellers et al. (2014), "Psychological strategies for winning a geopolitical forecasting tournament", Psychological Science.** DOI 10.1177/0956797614524255. Training, teaming and tracking (top 2% from year 1 placed in elite teams) improved calibration and resolution. Status: `replicated` within the tournament across two years (the abstract describes a 2-year tournament; this is within-project consistency, not an independent replication; the replication file lists it as `replicated`, agrees). verified: true (abstract read).
- **Mellers et al. (2015), "Identifying and cultivating superforecasters as a method of improving probabilistic predictions", Perspectives on Psychological Science.** DOI 10.1177/1745691615577794. Superforecasters kept high accuracy for two years in a row, defying regression to the mean. Abstract: top performers culled each year and placed in elite teams kept high accuracy across hundreds of questions for two years running, with four mutually reinforcing explanations (cognitive abilities and styles, task-specific skills, motivation and commitment, enriched environments). Status: `replicated` across years within the tournament; external replication is limited. verified: true (abstract read).
- **Atanasov et al. (2017), "Distilling the wisdom of crowds: prediction markets vs. prediction polls", Management Science.** DOI 10.1287/mnsc.2015.2374. Compared markets and polls with statistical aggregation (title and authors confirmed; the abstract was not available to me, so the lesson's claim that aggregated forecasts beat most individuals rests on the general wisdom-of-crowds literature, see the replication file's wisdom-of-crowds entry: independent averages are accurate, social influence erodes the benefit). verified: true (citation).
- **Grove, Zald, Lebow, Snitz and Nelson (2000), "Clinical versus mechanical prediction: a meta-analysis", Psychological Assessment.** DOI 10.1037/1040-3590.12.1.19. Meta-analysis described above. Status: `replicated` (meta-analysis; consistent with Meehl 1954 and Dawes et al. 1989). verified: true (abstract read).
- **Dawes, Faust and Meehl (1989), "Clinical versus actuarial judgment", Science.** DOI 10.1126/science.2648573. Review of why statistical rules often beat clinical judgment; the abstract says research comparing the two shows the actuarial method to be superior and discusses the factors underlying that accuracy and sources of resistance (abstract read). verified: true.
- **Brier (1950), "Verification of forecasts expressed in terms of probability", Monthly Weather Review.** DOI 10.1175/1520-0493(1950)078<0001:VOFEIT>2.0.CO;2. Introduced the scoring rule. verified: true.

## Common misconceptions
- "Experts are no better than chance." In many domains experts beat laypeople; the finding is about long-range political and economic prediction.
- "Superforecasters have special genius." The research points to habits (updating, using base rates, breaking problems down) plus practice and feedback.
- "Formulas replace judgment." Judgment is still needed to choose the cues and handle cases the model does not cover; the finding is that combining cues by rule beats combining them by feel.

## Disagreements and open questions
- How well does superforecasting skill transfer to long-term or unprecedented events?
- When should experts override the formula (the "broken leg" exception)?
- How much of the GJP gain came from training, selection or aggregation?

## Visual and lab ideas
- **Calibration trainer (lab w6).** The learner gives probabilities for 30 true/false statements and short-term events; the app draws a calibration curve (stated probability versus actual frequency) with a Brier score, plus a comparison with a typical forecaster profile.
- **Brier score explorer.** A slider changes the stated probability for an event that happened or not; a curve shows the squared penalty.
- **Formula versus expert.** The learner predicts student outcomes from 5 cues; the app compares them with an equal-weight formula over 50 cases.

## Quiz seeds
1. A well-calibrated forecaster's 70% predictions come true: (a) always - wrong; (b) **about 70% of the time** - correct; (c) never - wrong; (d) 50% - wrong.
2. A lower Brier score means: (a) **better forecasts** - correct; (b) worse forecasts - wrong; (c) more confident forecasts - wrong; (d) longer forecasts - wrong.
3. Grove et al. (2000) found mechanical prediction: (a) always worse - wrong; (b) **equal or better in nearly all cases and clearly better in about a third to a half** - correct; (c) useless - wrong; (d) only for physicians - wrong.
4. Superforecasters: (a) regressed to the mean quickly - wrong; (b) **kept high accuracy across years** - correct; (c) were all experts - wrong; (d) never updated - wrong.
5. Written: give two habits that might make a forecaster better. Model answer: starting from base rates and updating in small steps when evidence changes, and keeping score so mistakes provide feedback.

## Flashcard seeds
- Calibration? Stated probabilities match long-run frequencies.
- Resolution? Ability to separate events that happen from ones that do not.
- Brier score? Mean squared error of probability forecasts; lower is better.
- Fox versus hedgehog? Many-ideas flexible thinker versus one-big-idea thinker.
- Superforecasters? Top performers (about the top 2%) in the Good Judgment Project.
- Three GJP levers? Training, teaming, tracking.
- Clinical versus mechanical prediction? Mechanical rules about 10% more accurate on average (Grove et al., 2000).
- Why do rules beat experts? Rules combine cues consistently and ignore irrelevant vividness.

## Go deeper
- Primary paper: Mellers et al. (2015), https://doi.org/10.1177/1745691615577794.
- Book chapter: Tetlock and Gardner, Superforecasting (2015) (book; no free copy known); Edge Master Class transcript on superforecasting, https://www.edge.org/node/26464 (reachable).
- Free lecture: Tetlock, "Superforecasting", Long Now, recorded 23 November 2015, https://longnow.org/talks/02015-tetlock/ (page opened and confirmed; audio offered). He describes the 2011-2015 IARPA forecasting tournament with thousands of amateur forecasters answering about 500 questions, scoring forecasts in probabilities, outside-view analysis and team aggregation, so it fits this lesson directly. No other lecture on forecasting is in library/courses/.

## Sources
tetlock2005, tetlock2014, mellers2014, mellers2015, atanasov2017, grove2000, dawes1989, brier1950, meehl1954
