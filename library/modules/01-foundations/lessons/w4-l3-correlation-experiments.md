---
module: 1
week: 4
lesson: 3
title: Correlation, causation and experiments
objectives:
  - Explain why correlation does not establish causation and name three alternative explanations
  - Describe the logic of random assignment and control groups
  - Apply Hill's viewpoints for causal reasoning when experiments are impossible
---

## Hook
People who sleep with their shoes on often wake up with a headache. Do shoes cause headaches? (Probably alcohol caused both.) How do we ever tell the difference in real data?

## Core ideas
1. **Correlation** means two variables vary together. A *positive* correlation: when one is high the other tends to be high. A *negative* one: when one rises the other falls. The correlation coefficient *r* runs from -1 to +1; 0 means no linear relation.
2. **Why correlation is not causation.** If A and B are correlated, there are at least three explanations: A causes B, B causes A (reverse causation), or a third variable causes both (confounding). Also, chance can produce a correlation, especially in small samples or when many comparisons are made.
3. **Look at the data, not just r.** Anscombe's quartet (1973) is four datasets with the same means, variances and correlation (about 0.82) but very different shapes: a line, a curve, a line with one outlier, and a vertical cluster with one outlier. A plot reveals what a number hides.
4. **Simpson's paradox.** A trend in the whole data can reverse within subgroups. Bickel et al. (1975) examined 1973 graduate admissions at Berkeley: overall, men were admitted at a higher rate (44 per cent versus 35 per cent) than women, but when the data were broken down by department few departments showed a significant departure from expected admission of women and about as many favoured women as men; pooled properly, there was a small but significant bias in favour of women. Women applied more to the harder-to-enter departments. The lesson: how you group the data can change the story, so think about the causal structure.
5. **The experiment.** The researcher manipulates the independent variable and measures the dependent variable, controlling other things. Key ideas: a *control group* gets no treatment or a comparison; *random assignment* places participants in groups by chance, so on average the groups are alike on everything (including things you did not measure), meaning that the only systematic difference is the treatment. This is why experiments can support causal claims.
6. **Random assignment versus random sampling.** Random assignment (who gets which condition) supports internal validity, the ability to claim cause. Random sampling (who gets into the study) supports external validity, the ability to generalise. Students often confuse them.
7. **When experiments are impossible or unethical.** You cannot randomly assign people to smoke or to suffer abuse. Researchers use natural experiments, longitudinal studies, statistical control and causal diagrams (Rohrer 2018 shows how to reason about causal structure and when adjusting for a variable helps or hurts).
8. **Hill's viewpoints (1965).** For deciding whether an association is likely causal when you cannot experiment: strength, consistency across studies, specificity, temporality (cause before effect), dose-response gradient, plausibility, coherence with other knowledge, experimental evidence, and analogy. They are guides for judgment, not a checklist that proves causation. Temporality is the only one most agree is necessary.
9. **Blinding and placebo** are covered in lesson 5.2; here note that a good experiment manipulates one thing at a time and measures reliably.

## Key studies
- **Anscombe (1973), "Graphs in statistical analysis."** *The American Statistician* 27(1), 17-21, doi:10.1080/00031305.1973.10478966 (confirmed through Crossref; the JSTOR-style doi:10.2307/2682899 used earlier did not resolve in Crossref). Four constructed datasets of 11 points each (a search summary confirms four datasets of 11 cases with identical summary statistics). I also recomputed the quartet from the commonly published values: each set has mean x = 9, mean y about 7.5 and correlation 0.816 (0.817 for the fourth), which matches the "about 0.82" in this lesson; those data values are from my memory of the standard table, so they check consistency rather than the paper's text. Demonstrates why graphing matters. Replication: not applicable (a mathematical demonstration). Verified: true (existence and venue).
- **Bickel, Hammel and O'Connell (1975), "Sex bias in graduate admissions: data from Berkeley."** doi:10.1126/science.187.4175.398, *Science*. *Science* 187(4175), 398-404 (7 February 1975). Data from fall 1973 applications: 8,442 men and 4,321 women, with 44 per cent of men and 35 per cent of women admitted, per several secondary summaries of the paper's data [S] (the open PDF I tried returned 404, so the numbers are not from the paper's own table in my reading). Finding (abstract read): a clear but misleading pooled pattern of bias against women; in the disaggregated data few units departed significantly from expected and about as many favoured women as men; correctly pooled, a small but significant bias favouring women. Status: a reanalysis of actual data, not a sample to replicate; widely taught. Verified: true (abstract read); applicant counts [S].
- **Hill (1965), "The environment and disease: association or causation?"** doi:10.1177/003591576505800503, *Proceedings of the Royal Society of Medicine*. *Proceedings of the Royal Society of Medicine* 58(5), 295-300 (Crossref). Conceptual article from epidemiology. A 2010s commentary abstract (read) confirms the nine viewpoints named here: strength, consistency, specificity, temporality, biological gradient, plausibility, coherence, experiment, analogy. The statement that temporality is the only viewpoint most agree is necessary is general knowledge, not checked. Status: remains standard guidance. Verified: true.
- **Rohrer (2018), "Thinking clearly about correlations and causation: graphical causal models for observational data."** doi:10.1177/2515245917745629. *Advances in Methods and Practices in Psychological Science* 1(1), 27-42 (2018; Crossref). A tutorial on causal diagrams. Verified: true (existence and venue; the claim that it is free is unchecked).

## Common misconceptions
- "Correlation never tells you anything about causation." It is evidence, and with design and knowledge it can support causal claims; it is just not enough alone.
- "Controlling for more variables is always better." Adjusting for the wrong variable (a collider or a mediator) can create bias (Rohrer 2018).
- "Experiments always prove cause." They support it, within the limits of their validity.
- "Random assignment guarantees equal groups." It makes them equal on average; small studies can still be unbalanced.

## Disagreements and open questions
- How much causal inference can observational data support, and what are the best methods?
- How should researchers handle ethical constraints that rule out experiments?
- Is the line between "association" and "causal" language in papers well drawn?

## Visual and lab ideas
- **Confound detective lab:** a simulated dataset ("ice cream sales and drownings"). The learner adds hidden variables (temperature), checks the correlation, then randomly assigns people to see the correlation vanish. Sliders let the learner vary sample size and confound strength.
- **Anscombe explorer:** four scatterplots with the same summary statistics; the learner guesses the correlation before seeing the plot.
- **Berkeley paradox animation:** bars change as the learner switches between pooled and by-department views.

## Quiz seeds
1. A third variable that causes both A and B is called (a) a confound (correct) (b) a mediator only (wrong) (c) a placebo (wrong) (d) a control (wrong).
2. Random assignment mainly supports (a) internal validity (correct) (b) a large sample (wrong) (c) generalisation to all people (wrong) (d) reliability (wrong).
3. Simpson's paradox is when (a) a pooled trend reverses within subgroups (correct) (b) two groups are identical (wrong) (c) correlation equals causation (wrong) (d) samples are random (wrong).
4. Anscombe's quartet shows that (a) summary statistics can hide very different data (correct) (b) r is always zero (wrong) (c) experiments are unnecessary (wrong) (d) graphs mislead (wrong).
5. Written: A study finds that people who exercise more report higher happiness. Give three possible explanations other than "exercise causes happiness".

## Flashcard seeds
- Q: What is correlation? A: Two variables varying together (r from -1 to +1).
- Q: Three explanations for a correlation? A: A causes B, B causes A, or a third variable causes both (or chance).
- Q: What does random assignment do? A: Makes groups alike on average, so only treatment differs.
- Q: Random assignment versus random sampling? A: Supports causal claims versus supports generalisation.
- Q: What is Simpson's paradox? A: A trend reverses when data are split into subgroups.
- Q: What is Anscombe's quartet? A: Four datasets with the same summary statistics but different patterns.
- Q: Name two of Hill's viewpoints. A: Temporality and dose-response (also strength, consistency, plausibility).
- Q: Why can adjusting for variables hurt? A: Adjusting for colliders or mediators can introduce bias.

## Go deeper
- Primary paper: Rohrer (2018), doi:10.1177/2515245917745629, a free, clear tutorial.
- Book chapter: OpenStax Psychology 2e, section 2.3 "Analyzing findings": https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings
- Lecture video: MIT OpenCourseWare 9.00SC lecture 2 "Science & Research": https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/pages/science-research/ (page read: chapter "What Makes Something an Experiment?" and a "Check Yourself" on descriptive, correlational and experimental research; its further-study links include a Khan Academy video on correlation and causation). Reading alternative: Noba "Research designs" (https://nobaproject.com/modules/research-designs).

## Sources
anscombe1973, bickel1975, hill1965, rohrer2018, openstax2e, nobaresearch
