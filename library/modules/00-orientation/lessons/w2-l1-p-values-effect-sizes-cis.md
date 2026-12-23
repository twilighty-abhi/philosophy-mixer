---
module: 0
week: 2
lesson: 1
title: p-values, effect sizes and confidence intervals
objectives:
  - Define null hypothesis, p-value, effect size (Cohen's d, r) and confidence interval
  - Name three common misreadings of p-values and of confidence intervals
  - Explain why small studies give noisy and often inflated results (statistical power)
---

## Hook
A study reports "p = .03" and a news site writes "there is only a 3% chance the result is a fluke". Another study with 40,000 people finds a "highly significant" effect on well-being that is too small for anyone to notice. Which of these statements is wrong, and what should we ask for instead?

## Core ideas
1. **Why statistics at all?** Samples are noisy. Two groups will differ a little by luck even if nothing is going on. Statistics asks how surprising our data would be if only luck were at work.
2. **Null hypothesis.** The default claim of "no effect" or "no difference". A **significance test** asks: if the null were true, how often would we see data at least this extreme?
3. **p-value.** That probability. Small p (conventionally below .05) means "this data would be unusual if the null and all the other test assumptions were true". It does **not** tell you the probability the null is true, the probability the result is a fluke, or the size or importance of the effect. The American Statistical Association's 2016 statement set out these points: p-values do not measure the probability a hypothesis is true, and a p below a threshold should not be the only basis for conclusions.
4. **Effect size.** A measure of how big the difference or relationship is, in a unit that does not depend on sample size. **Cohen's d** is the difference between two group averages measured in standard deviations (how spread out scores are); **r** is the correlation coefficient (from -1 to 1). Cohen (1992) suggested rough labels for d: 0.2 small, 0.5 medium, 0.8 large. Cohen himself said these are conventions to use only when you know nothing else. Later work argues that typical effects in individual-differences research are smaller (Gignac and Szodorai, who collated 708 meta-analytic correlations, found the 25th, 50th and 75th percentiles near r = .11, .19 and .29 and suggest .10, .20 and .30 as relatively small, typical and relatively large; Funder and Ozer argue r = .05 can be consequential over time, and label r = .10 small, .20 medium, .30 large and .40 or more very large and probably an overestimate, judged against concrete benchmarks rather than fixed cut-offs).
5. **Confidence interval (CI).** A range computed from the data and a method such that, if you repeated the study many times, 95% of such intervals would contain the true value. Read it as a **plausible range for the effect** that also shows precision: a wide interval means an imprecise estimate. Cumming advocates reporting effect sizes with CIs ("the new statistics") instead of relying on p-values alone.
6. **Misreading CIs.** Common errors: saying "there is a 95% chance the true value is in this particular interval" (the 95% describes the method, not one interval), and thinking a narrower interval always means the true value is nearer. Researchers and students make these mistakes at high rates (Hoekstra and colleagues; Morey and colleagues discuss the issue).
7. **Statistical power.** The probability a study detects a real effect of a given size. Low power means you often miss real effects, and the significant results you do get tend to **overestimate** the effect (a winner's curse). Button and colleagues argued that typical power in neuroscience is low, with consequences for reliability.
8. **Not significant is not zero.** Failing to reject the null is not proof of no effect (Altman and Bland: absence of evidence is not evidence of absence). Also, "significant in group A, not in group B" does not mean A and B differ (Gelman and Stern; Nieuwenhuis and colleagues found this error in neuroscience papers).
9. **The practical habit:** for any result, ask for (a) the effect size, (b) a confidence interval, (c) the sample size and (d) whether the analysis was planned.

## Key studies
**Wasserstein and Lazar (2016), "The ASA statement on p-values: context, process, and purpose", The American Statistician, 70(2).** DOI 10.1080/00031305.2016.1154108. Six principles from the American Statistical Association about what p-values can and cannot show. Policy statement, not an experiment; replication status not applicable. Verified: true (Crossref).

**Cohen (1992), "A power primer", Psychological Bulletin, 112(1).** DOI 10.1037/0033-2909.112.1.155. A short guide to power analysis and conventional effect-size labels. Replication status: not applicable (methods paper). Verified: true (Crossref).

**Cohen (1994), "The earth is round (p < .05)", American Psychologist, 49(12).** DOI 10.1037/0003-066X.49.12.997. A classic critique of null hypothesis testing and misreading of p-values. Not applicable. Verified: true (Crossref).

**Cumming (2014), "The new statistics: why and how", Psychological Science, 25(1).** DOI 10.1177/0956797613504966. Argues for estimation, effect sizes and CIs. Not applicable. Verified: true (Crossref). Note: Crossref gives 2013 as the issued date (online first); the journal year is 2014.

**Hoekstra, Morey, Rouder and Wagenmakers (2014), "Robust misinterpretation of confidence intervals", Psychonomic Bulletin and Review, 21.** DOI 10.3758/s13423-013-0572-3. 120 psychology researchers and 442 students judged six statements about a CI, all of which were false; on average they endorsed more than three, researchers hardly did better than students, and self-rated statistics experience did not help. Replication status: not-tested. Verified: true (abstract read via Europe PMC).

**Morey, Hoekstra, Rouder, Lee and Wagenmakers (2016), "The fallacy of placing confidence in confidence intervals", Psychonomic Bulletin and Review, 23.** DOI 10.3758/s13423-015-0947-8. Argues CIs often get over-interpreted. Crossref lists the first-seen year as 2015. Not applicable. Verified: true.

**Button et al. (2013), "Power failure", Nature Reviews Neuroscience, 14.** DOI 10.1038/nrn3475. Argues average power in neuroscience studies is very low, which inflates effect-size estimates and lowers reproducibility. Using 49 meta-analyses (published in 2011) covering 730 primary studies, the authors estimated each study's power to detect the meta-analytic effect and found a median power of 21% across neuroscience (18% after excluding seven outlying neurological meta-analyses). Because power was estimated against the pooled effect, which may itself be inflated, the figure is an estimate, not a measurement. Verified: true (abstract read via Europe PMC; the 21%, 18%, 49 and 730 figures are from the full-text PDF).

**Gelman and Stern (2006), The American Statistician, 60(4).** DOI 10.1198/000313006X152649. The difference between "significant" and "not significant" is not itself statistically significant. Verified: true (Crossref).

**Nieuwenhuis, Forstmann and Wagenmakers (2011), Nature Neuroscience, 14.** DOI 10.1038/nn.2886. Reviewed 513 behavioural, systems and cognitive neuroscience articles in five top journals; 157 compared two effects, of which 78 used the correct test of the difference and 79 the incorrect "one significant, one not" approach. Verified: true (abstract read via Europe PMC).

**Funder and Ozer (2019)**, DOI 10.1177/2515245919847202, and **Gignac and Szodorai (2016)**, DOI 10.1016/j.paid.2016.06.069: both on interpreting effect sizes in psychology. Funder and Ozer's abstract (read via Semantic Scholar and the author-hosted PDF) gives the benchmarks above. Gignac and Szodorai's abstract could not be retrieved; its figures (708 correlations, .11/.19/.29, .10/.20/.30 guidance) come from Funder and Ozer's text and a search summary, so treat them as secondary. Verified: true for citations (Crossref).

## Common misconceptions
- **"p = .03 means a 3% chance the result is due to chance."** No: it is the probability of data this extreme if the null is true.
- **"p < .05 means the effect is real."** It means the data would be uncommon under the null; false positives happen, especially with flexible analysis (Lesson w2-l3).
- **"Significant means big or important."** With very large samples, tiny effects become significant.
- **"p > .05 means no effect."** Often it means too little data.
- **"A 95% CI contains the true value with 95% probability."** The 95% describes the long-run behaviour of the method.
- **"Cohen's 0.2/0.5/0.8 are laws."** Even Cohen called them rough conventions.

## Disagreements and open questions
- **Retire significance?** Amrhein, Greenland and McShane (Nature, 2019, DOI 10.1038/d41586-019-00857-9) called for dropping the significant/not-significant dichotomy; others argue thresholds protect against fooling ourselves if used properly.
- **Frequentist versus Bayesian** approaches: Bayesian methods report how data shift belief, avoid some p-value pitfalls and bring their own choices (priors). Gigerenzer (2004, "Mindless statistics") criticises a ritual mix of ideas taught as one method.
- **What counts as a meaningful effect size** is context-dependent; small effects can matter at population scale, while tiny lab effects may be too fragile to matter.

## Visual and lab ideas
- **p-value dance:** run 20 simulated replications of the same true effect and watch p jump from .001 to .4. Learner sees why one p tells little.
- **Effect-size explorer:** two overlapping bell curves with a slider for d; show overlap percentage and a "chance a random person from group A beats B" readout. (Rpsychologist's Cohen's d visualisation, https://rpsychologist.com/cohend/, is a good reference model; page checked.)
- **CI coverage:** 100 intervals drawn from the same population; highlight the ~5 that miss. Learner flips between "one study" and "the method" views.
- **Power slider:** change sample size and true effect, watch the share of significant results and the average size of the significant ones (winner's curse).

## Quiz seeds
1. A p-value is best described as: (a) the chance the null is true (wrong) (b) how surprising the data would be if the null were true (correct) (c) the size of the effect (wrong) (d) the chance of replication (wrong).
2. Cohen's d expresses a difference in: (a) standard deviations (correct) (b) percentages (wrong) (c) raw units (wrong) (d) p-values (wrong).
3. A 95% confidence interval means: (a) 95% chance this interval has the truth (wrong) (b) a method that captures the true value in 95% of repetitions (correct) (c) 95% of data lie inside (wrong) (d) p = .95 (wrong).
4. Low statistical power leads to: (a) only fewer false negatives (wrong) (b) missed real effects and exaggerated significant ones (correct) (c) tighter intervals (wrong) (d) no problems for the effect size (wrong).
5. Written: A study of 20,000 people reports p < .001 for d = 0.03. Explain what you would conclude and what else you would want to know.

## Flashcard seeds
- What does a p-value measure? How surprising the data are if the null hypothesis is true.
- What is an effect size? A sample-size-independent measure of how big an effect is.
- What is Cohen's d? A difference between group means in standard deviation units.
- Cohen's rough labels for d? 0.2 small, 0.5 medium, 0.8 large (conventions, not laws).
- What is a confidence interval? A range from a method that captures the true value in a stated share of repetitions.
- What is statistical power? The chance a study detects a real effect of a given size.
- Why do underpowered significant results overestimate effects? Only the lucky large estimates pass the threshold (winner's curse).
- What error do Gelman and Stern warn about? Treating "significant here, not there" as a real difference between the two.

## Go deeper
- Primary paper: Wasserstein and Lazar (2016), https://doi.org/10.1080/00031305.2016.1154108 (open access statement on p-values).
- Book chapter: Lakens, "Improving Your Statistical Inferences", free online, https://lakens.github.io/statistical_inferences/ (chapters on p-values, effect sizes and confidence intervals).
- Free lecture video: no free lecture on p-values and effect sizes was confirmed in the course library. The nearest listed item is MIT OpenCourseWare 9.00SC "Science & Research" (https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/pages/science-research/), a general research-methods lecture whose statistics content was not checked. The Coursera course "Improving Your Statistical Inferences" (https://www.coursera.org/learn/statistical-inferences/) page loads, but its free-audit status is unconfirmed.

## Sources
wasserstein2016, cohen1992, cohen1994, cumming2014, hoekstra2014, morey2016, button2013, gelman2006, nieuwenhuis2011, funder2019, gignac2016, amrhein2019, gigerenzer2004, altman1995, lakens2022
