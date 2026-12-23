---
module: 4
week: 3
lesson: 3
title: The bias-variance view, noise, and when to trust intuition
objectives:
  - Explain the bias-variance trade-off in plain terms.
  - Distinguish noise (scatter) from bias (systematic error) in judgments.
  - State Kahneman and Klein's conditions under which intuition can be trusted.
---

## Hook
Four archers fire at a target. Archer A clusters tightly but off-centre. Archer B scatters widely around the centre. Archer C is off-centre and scattered. Archer D hits the bullseye. Most talk about "biases" describes archer A. Many real errors look like archer B. Which one should you worry about?

## Core ideas
1. **Error has components.** For a prediction, total error can be split into **bias** (average miss in one direction), **variance** (how much the prediction would change if trained on different data), and unavoidable randomness. This is the **bias-variance trade-off** (Geman, Bienenstock and Doursat, 1992).
2. **Flexible models** fit past data closely (low bias) but chase accidental quirks (high variance). **Simple models** fit less closely (more bias) but are stable (low variance). With little data and a noisy world, the stable, biased model often predicts new cases better. That is the formal reason "less" can be "more" in w3-l2.
3. This gives a technical sense in which a "biased" mind can make better inferences (Gigerenzer and Brighton, 2009). It does not say all biases are good; it says bias is the price of stability and may be worth paying in some environments.
4. **Noise** (Kahneman, Sibony and Sunstein, 2021) is unwanted variability in judgments that should be identical, such as two doctors diagnosing the same patient differently or the same judge sentencing differently on different days. A **noise audit** gives several professionals the same cases and measures how far they differ.
5. **Equal weights and simple rules**: Dana and Dawes (2004) found that simple alternatives such as equal-weighted combinations often match or beat regression on small social-science data. Lesson w6-l3 shows the same logic for mechanical versus clinical prediction.
6. **When to trust intuition** (Kahneman and Klein, 2009): intuition tends to be reliable when (a) the environment is regular enough to be predictable and (b) the person has had lots of practice with quick, clear feedback. Chess, firefighting and nursing can meet these; stock picking and long-range political forecasting generally do not. Confidence is a poor guide: subjective feeling of certainty does not track accuracy.
7. **Practical upshot**: reduce noise by averaging independent judgments, using structured checklists and scoring before holistic impressions.

## Key studies
- **Geman, Bienenstock and Doursat (1992), "Neural networks and the bias/variance dilemma", Neural Computation.** DOI 10.1162/neco.1992.4.1.1. A statistics and machine learning paper formalising the trade-off; no human subjects. Replication status: `not-tested` (mathematical result). verified: true.
- **Gigerenzer and Brighton (2009), "Homo heuristicus"**, see w3-l1. Shows heuristics can outperform in specific tasks. Status: `mixed`. verified: true.
- **Dana and Dawes (2004), "The superiority of simple alternatives to regression for social science predictions", Journal of Educational and Behavioral Statistics.** DOI 10.3102/10769986029003317. Compared regression with simple weighting methods on many data sets; for small samples, simple methods were often as good or better. I could not obtain this paper's abstract, so this summary is unconfirmed; the nearby claim that simple formulas match or beat expert judgment is confirmed in w6-l3 (Grove et al., 2000). Status: `not-tested` (no replication found). verified: true (citation).
- **Kahneman and Klein (2009), "Conditions for intuitive expertise: a failure to disagree", American Psychologist.** DOI 10.1037/a0016755. A joint paper by a heuristics-and-biases researcher and a naturalistic decision-making researcher; no data, but a shared framework: judgment quality depends on how predictable the environment is and whether the person has had the opportunity to learn its regularities, and subjective confidence is not a reliable indicator of accuracy (abstract read). Status: `not-tested` (conceptual); the replication file lists the conditions as `mixed` with few direct tests, and its evidence for that entry was not fully read, so I keep `not-tested` for the paper itself. verified: true.
- **Kahneman, Sibony and Sunstein (2021), Noise: A Flaw in Human Judgment, Little, Brown.** Book; reports noise audits, including one in an insurance company where the median difference between underwriters' prices for identical policies was 55 percent, while the median answer of 828 senior executives asked how much variation they would expect was 10 percent (both figures read in an article by the authors in strategy+business, "How noisy is your company?"; the article does not give the number of underwriters, and one other account says 48 underwriters, which I did not confirm). Status: `not-tested` as a peer-reviewed claim here. verified: true (book found in Open Library: Daniel Kahneman, Olivier Sibony and Cass R. Sunstein, 2021, Little, Brown Spark; the 55% figure is from the authors' own article, not the book's text).
- **Kahneman and Tversky (1996) and Gigerenzer (1996)**, see w1-l3 for the broader debate.

## Common misconceptions
- "Bias is always worse than noise." In many organisations noise is as costly as bias, and easier to measure.
- "Simple rules beat complex ones everywhere." They win when data are limited and the world is uncertain.
- "Experts' feelings of certainty show they are right." Certainty is only trustworthy in regular environments with feedback.
- "The two camps (Kahneman and Gigerenzer) cannot agree." On when intuition can be trusted, Kahneman and Klein explicitly agree on conditions.

## Disagreements and open questions
- How do you tell whether an environment is regular enough to trust intuition?
- Is the bias-variance argument for human heuristics supported by human data or only simulations?
- How much of professional noise is reducible without losing useful judgment?

## Visual and lab ideas
- **Archery target plot.** Four target diagrams (bias only, noise only, both, neither). The learner drags a slider for "number of judges averaged" and watches scatter shrink while bias stays.
- **Overfitting curve.** The learner increases the flexibility of a curve fitted to 10 noisy points; training error falls while test error rises. The learner picks the sweet spot.
- **Noise audit mini-game.** The learner rates 8 fictitious cases twice, a day apart, and sees their own self-noise.

## Quiz seeds
1. Bias in judgment is: (a) random scatter - wrong, that is noise; (b) **systematic error in one direction** - correct; (c) lack of confidence - wrong; (d) anchoring only - wrong.
2. Simple models can beat complex ones when: (a) data are abundant and clean - wrong; (b) **data are limited and noisy** - correct; (c) environments never change - wrong; (d) experts are unavailable - wrong.
3. Kahneman and Klein say intuition is trustworthy when: (a) feeling confident - wrong; (b) **the environment is regular and the person has had feedback-rich practice** - correct; (c) the decision is fast - wrong; (d) the expert is old - wrong.
4. A noise audit measures: (a) **how much professionals' judgments of the same case differ** - correct; (b) their average error direction - wrong; (c) their speed - wrong; (d) their confidence only - wrong.
5. Written: explain why averaging five independent judgments reduces noise but not bias. Model answer: random scatter cancels across judges, but a shared systematic error remains in the average.

## Flashcard seeds
- Bias (statistics sense)? Systematic average miss in one direction.
- Variance? How much predictions change with different training data.
- Bias-variance trade-off? Simple models risk bias; flexible ones risk variance; the best lies between.
- Noise? Unwanted variability in judgments that should be the same.
- Noise audit? Several people judge the same cases and the spread is measured.
- Two conditions for trustworthy intuition? A regular environment and practice with feedback.
- Why does averaging help? Independent random errors partly cancel.
- Overfitting? Fitting the quirks of past data so well that new predictions get worse.

## Go deeper
- Primary paper: Kahneman and Klein (2009), https://doi.org/10.1037/a0016755.
- Book chapter: Kahneman, Sibony and Sunstein (2021), Noise (book; no free copy known); alternatively the HBR article "Noise: how to overcome the high, hidden cost of inconsistent decision making" (Kahneman, Rosenfield, Gandhi and Blaser, 2016), https://hbr.org/2016/10/noise (page opened; it describes a financial services firm whose offices returned very different quotes for one application, but I did not find the insurance figures there).
- Free lecture: no free lecture on the bias-variance trade-off or on noise was found in library/courses/. Tetlock's Long Now talk "Superforecasting", https://longnow.org/talks/02015-tetlock/ (page opened and confirmed; audio offered), is adjacent: it covers scoring forecasts in probabilities, outside-view analysis and team aggregation, which is the practical side of reducing noise.

## Sources
geman1992, gb2009, dana2004, kk2009, kahneman2021noise, kss2016sb
