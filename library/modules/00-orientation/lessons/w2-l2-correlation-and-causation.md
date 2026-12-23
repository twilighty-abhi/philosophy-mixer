---
module: 0
week: 2
lesson: 2
title: Correlation and causation
objectives:
  - Distinguish correlation, confounding, reverse causation and selection effects
  - Explain how random assignment supports causal claims and what to ask of observational studies
  - Read a simple causal diagram and spot Simpson's paradox
---

## Hook
Countries that eat more chocolate win more Nobel prizes. Does chocolate make people brilliant, do brilliant countries buy chocolate, or is something else going on? And how would you find out?

## Core ideas
1. **Correlation** means two measures tend to move together. It is summarised by r (from -1 to +1). Correlation is real and useful: it supports prediction. It is not, by itself, evidence of cause.
2. **Four reasons A and B correlate.** (a) A causes B. (b) B causes A (**reverse causation**). (c) A third thing C causes both (**confounding**), such as wealth driving both chocolate buying and research funding. (d) Coincidence or selection: with many variables, some correlate by chance, and how people got into the sample can create relationships (**selection or collider bias**).
3. **The chocolate example.** Messerli (2012) reported a strong correlation (r = 0.79) between national chocolate consumption and Nobel laureates per capita across 23 countries. It is usually taught as a tongue-in-cheek reminder that country-level correlations can mislead; the author acknowledged that correlation is not causation, floated both a possible cognitive effect and reverse causation, and called for a trial, so treat his own stance as cautious and hypothesis-generating rather than a firm causal claim. The standard reading: wealth and the strength of research systems are plausible confounders.
4. **Simpson's paradox.** A trend seen in every subgroup can reverse when groups are combined. A famous example is the 1973 Berkeley admissions data: overall, men were admitted at a higher rate than women, yet within most departments women were admitted at similar or higher rates, because women applied more to departments that were harder to get into (Bickel, Hammel and O'Connell, 1975). The lesson: **how you group data changes the story**.
5. **The experiment.** **Random assignment** (a coin flip decides who gets the treatment) makes the groups alike on everything else, measured or not, on average. Then a difference after treatment can be credited to the treatment. This is why randomised trials sit high on the evidence ladder (Lesson w1-l3). Requirements still apply: enough participants, a good control condition, measuring the outcome fairly, and noticing drop-out.
6. **When experiments are impossible or unethical** (smoking, poverty, trauma), researchers use observational designs plus reasoning. Bradford Hill (1965) listed considerations for judging cause in epidemiology, including strength, consistency, temporality (cause precedes effect), dose-response, plausibility and experiment. They are guides, not a checklist that proves cause.
7. **Causal diagrams.** Rohrer (2018) introduces directed acyclic graphs (DAGs): arrows from causes to effects. They show which variables to adjust for (a confounder) and which not to adjust for (a collider or a mediator). Adjusting for the wrong variable can create bias instead of removing it.
8. **"Controlling for" is not magic.** Statistical adjustment only removes the influence of confounders that you measured and modelled correctly. Hernán (2018) argues that researchers should state causal aims openly rather than hiding them behind the word "association".
9. **Practical checklist for any headline:** who was compared, how did they end up in groups, could a third factor drive both, could the arrow run backwards, is the effect big, and has it been repeated?

## Key studies
**Hill (1965), "The environment and disease: association or causation?", Proceedings of the Royal Society of Medicine, 58(5).** DOI 10.1177/003591576505800503. Nine considerations (strength, consistency, specificity, temporality, biological gradient, plausibility, coherence, experiment, analogy) for judging whether an association is causal. Hill himself called them viewpoints, said none is necessary or sufficient, and denied there are hard-and-fast rules of evidence; later users often turned them into a checklist. Essay, not a study; replication not applicable. Verified: true (Crossref for the citation; the list of nine and Hill's caveat from several secondary summaries of the paper, including an Aronson BMJ note and review articles; the original text itself was not opened, so this part is secondary).

**Bickel, Hammel and O'Connell (1975), "Sex bias in graduate admissions: data from Berkeley", Science, 187(4175).** DOI 10.1126/science.187.4175.398. Analysis of 1973 UC Berkeley graduate admissions data; the overall gap largely disappeared or reversed within departments. The abstract describes a clear but misleading pattern against women in the aggregate data (fall 1973); within departments few units showed significant departures from expected frequencies, and about as many appeared to favour women as men; properly pooled, there was a small but significant bias in favour of women, because women applied more to departments that were harder for everyone to enter. Replication status: not applicable (descriptive data analysis, the arithmetic of the paradox is well established). Verified: true (abstract read via Europe PMC).

**Messerli (2012), "Chocolate consumption, cognitive function, and Nobel laureates", New England Journal of Medicine, 367.** DOI 10.1056/NEJMon1211064. Country-level correlation between chocolate consumption and Nobel laureates per capita (r = 0.791 across 23 countries, 0.862 without Sweden, per secondary reports of the paper). A teaching example of confounding; the observed correlation is not interpreted by serious researchers as causal. Verified: true (Crossref). The numbers come from secondary reports (the abstract is not open), not from the paper itself.

**Rohrer (2018), "Thinking clearly about correlations and causation: graphical causal models for observational data", Advances in Methods and Practices in Psychological Science, 1(1).** DOI 10.1177/2515245917745629. Accessible introduction to DAGs for psychologists. Methods paper; replication not applicable. Verified: true (Crossref).

**Hernán (2018), "The C-word: scientific euphemisms do not improve causal inference from observational data", American Journal of Public Health, 108(5).** DOI 10.2105/AJPH.2018.304337. Argues for open causal language in observational research, with careful assumptions. Opinion paper. Verified: true (Crossref).

**Ranehill et al. (2015), "Assessing the robustness of power posing", Psychological Science, 26(5).** DOI 10.1177/0956797614553946. A cautionary example: the original power-posing experiment (Carney, Cuddy and Yap, 2010, DOI 10.1177/0956797610383437) reported that brief poses changed hormones and risk-taking; a larger replication found no hormone or behaviour effect, only an effect on self-reported feelings of power. The original had 42 participants (the first author's own later statement gives N = 42); the replication had 200 (98 women and 102 men according to a secondary report), and Carney, the original first author, later wrote that she does not believe power-pose effects are real. Replication status: failed for hormones and behaviour (Ranehill 2015; the replication library also lists Garrison 2016, n = 305, as a failure), with the feelings-of-power effect contested. Verified: true for both citations; Carney's N = 42 read in her own position statement; Ranehill's N = 200 confirmed by the replication library and secondary reports only (the paper PDF could not be opened). Included here because small randomised experiments can still mislead.

## Common misconceptions
- **"Correlation never means anything."** It is real evidence for prediction and a clue for cause.
- **"If I control for variables, I have shown cause."** Only for variables you measured, in the right way.
- **"Experiments always show cause."** Only when random assignment is done well and the measures are valid.
- **"A strong correlation must be causal."** Strength says nothing about direction or confounding.
- **"Observational research is worthless."** It can support causal claims under assumptions, and is sometimes the only ethical route.

## Disagreements and open questions
- How far causal language should go in observational work (Hernán versus those who want to keep "association" wording).
- How to use causal diagrams in psychology where mechanisms are vague and measurement is noisy.
- Whether natural experiments and statistical methods such as instrumental variables are strong enough to substitute for trials.
- How to weigh Hill-style evidence when a few of the considerations conflict.

## Visual and lab ideas
- **Spurious correlation gallery:** plot odd pairs of yearly series (for example from tylervigen.com/spurious-correlations, page checked, to be treated as comedy rather than data); learner picks which explanation (cause, reverse, confounder, coincidence) fits.
- **DAG playground:** drag arrows between nodes (ice cream, heat, drowning) and watch the correlation appear or vanish as the learner "adjusts" for a variable. Rohrer (2018) is the source model; dagitty.net (page checked) is a reference tool.
- **Simpson's paradox slider:** two scatter plots or admission tables; toggle between "combined" and "by department" to see the sign flip.
- **Random assignment demo:** 20 people with hidden traits; assign by choice (groups differ) versus by coin (groups balance).

## Quiz seeds
1. Which is NOT a plausible reason for a correlation between A and B? (a) A causes B (wrong, plausible) (b) B causes A (wrong, plausible) (c) A third factor causes both (wrong, plausible) (d) The correlation proves A causes B (correct).
2. Random assignment helps because it: (a) guarantees large effects (wrong) (b) makes groups alike on average, so differences can be credited to the treatment (correct) (c) removes measurement error (wrong) (d) proves the result will replicate (wrong).
3. Simpson's paradox is when: (a) a trend appears in subgroups and reverses when combined (correct) (b) correlation equals causation (wrong) (c) data are too small (wrong) (d) averages are equal (wrong).
4. In a DAG, adjusting for a collider can: (a) always remove bias (wrong) (b) create bias (correct) (c) do nothing (wrong) (d) prove cause (wrong).
5. Written: A study finds that people who use a meditation app report lower stress. List at least three non-causal explanations and one study design that could test cause.

## Flashcard seeds
- What is reverse causation? When B actually causes A, not A causing B.
- What is a confounder? A third variable that influences both A and B.
- Why does random assignment support causal claims? It balances other factors between groups on average.
- What is Simpson's paradox? A trend in subgroups that disappears or reverses in the combined data.
- What is the Berkeley admissions example? Overall rates favoured men, but within departments women did as well or better, because of which departments people applied to.
- What is a DAG? A diagram with arrows from causes to effects used to decide what to adjust for.
- What did Hill (1965) provide? Considerations for judging whether an association is causal.
- What is a collider? A variable caused by two others; adjusting for it can create a false link.

## Go deeper
- Primary paper: Rohrer (2018), https://doi.org/10.1177/2515245917745629 (readable introduction to causal diagrams for psychologists).
- Book chapter: Hill (1965) classic essay, https://doi.org/10.1177/003591576505800503, and OpenStax Psychology 2e chapter 2, https://openstax.org/books/psychology-2e/pages/2-introduction.
- Free lecture/video: no free lecture on causal inference was confirmed in the course library. For something hands-on, the DAGitty tool at https://www.dagitty.net/ loads (checked). Crash Course Psychology episode 2, "Psychological Research" (https://thecrashcourse.com/courses/psychological-research-crash-course-psychology-2/), is the nearest listed lecture but its URL comes from a site listing and its content was not opened.

## Sources
hill1965, bickel1975, messerli2012, rohrer2018, hernan2018, ranehill2015, carney2010, openstax_psych2e
