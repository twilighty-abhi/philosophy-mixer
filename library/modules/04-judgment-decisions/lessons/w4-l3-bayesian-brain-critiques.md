---
module: 4
week: 4
lesson: 3
title: Evidence and critiques of the Bayesian brain
objectives:
  - Cite experiments where behaviour looks near-optimal and explain what they show.
  - Explain the "just-so story" and "Bayesian fundamentalism" criticisms.
  - Distinguish "behaves as if Bayesian" from "implements Bayes".
---

## Hook
A theory that can explain optimal behaviour, suboptimal behaviour, illusions, and the absence of illusions sounds powerful. It might instead be saying nothing. How would you know whether the Bayesian brain is a real discovery or a flexible story?

## Core ideas
1. **Bayesian models of cognition** describe a task as inference: the person starts from a prior, receives noisy data, and picks a response using Bayes' rule and a loss function (what errors cost). Such models fit many results in perception, movement and learning.
2. **Strong evidence cases**: multisensory cue combination (Ernst and Banks, 2002), sensorimotor learning (Körding and Wolpert, 2004) and speed illusions explained by a prior favouring slow speeds (Weiss, Simoncelli and Adelson, 2002). In these tasks the model has few free parameters and makes quantitative predictions.
3. **Three levels** (Marr): computational (what problem is solved), algorithmic (what steps), and implementational (neural hardware). Bayesian models mostly operate at the first level. Showing behaviour matches an ideal observer does not prove the brain runs Bayes' rule inside; many algorithms can approximate it.
4. **The just-so story critique** (Bowers and Davis, 2012): because a researcher can choose the prior, the likelihood and the loss function after seeing the data, almost any result can be "explained". They argue that many Bayesian accounts are fitted after the fact and are not independently tested.
5. **Bayesian fundamentalism** (Jones and Love, 2011): treating the Bayesian framework as the answer, while ignoring mechanisms, psychological constraints and alternative models, instead of using it as one tool among others.
6. **Suboptimality** (Rahnev and Denison, 2018): a review argues that perceptual decisions are often suboptimal, and that many apparent demonstrations of optimality are hard to distinguish from alternative accounts. This does not refute Bayesian modelling but limits what "optimal" can claim.
7. **Responses**: defenders (see Colombo and Seriès, 2012 for a philosophical analysis) say that Bayesian models can be constrained by independently measured priors, by cross-task consistency, and by neural data; and that the framework is a research strategy, not a single theory.

## Key studies
- **Ernst and Banks (2002)** and **Körding and Wolpert (2004)**, see w4-l1. Both fit a Bayesian model with few parameters. Status: Ernst and Banks `not-tested` as a formal replication (four observers in the original; see w4-l1); Körding and Wolpert `mixed`, with a pseudo-replication and a reanalysis noted in w4-l1. verified: true.
- **Weiss, Simoncelli and Adelson (2002), "Motion illusions as optimal percepts", Nature Neuroscience.** DOI 10.1038/nn0602-858. A model with a prior favouring slow motion accounted for several motion illusions in human perception (for example lower-contrast stimuli looking slower). The abstract (read) confirms a velocity-estimation model built on two assumptions, noisy measurements and a prior that slower motions are more likely than faster ones, accounting for a wide variety of psychophysical phenomena; the lower-contrast-looks-slower example is the earlier agent's summary and was not in the abstract. Sample sizes are not recorded. Status: `not-tested` as a replication (the claim that follow-ups replicated it is withdrawn). verified: true.
- **Bowers and Davis (2012), "Bayesian just-so stories in psychology and neuroscience", Psychological Bulletin.** DOI 10.1037/a0026450. A critique arguing that the empirical evidence for Bayesian theories in psychology is weak because priors, likelihoods and utility functions can be altered after the fact, and that Bayesian theories are rarely better at predicting data than simpler non-Bayesian ones; in neuroscience there is "little or no evidence" that populations of neurons compute in a Bayesian manner (abstract read). Status: `disputed`. verified: true.
- **Jones and Love (2011), "Bayesian fundamentalism or enlightenment?", Behavioral and Brain Sciences.** DOI 10.1017/S0140525X10003134. A target article with commentaries. Status: `disputed`. verified: true.
- **Colombo and Seriès (2012), "Bayes in the brain: on Bayesian modelling in neuroscience", British Journal for the Philosophy of Science.** DOI 10.1093/bjps/axr043. Argues that Bayesian models in neuroscience are best read as instrumentalist, not as claims about mechanism. verified: true.
- **Rahnev and Denison (2018), "Suboptimality in perceptual decision making", Behavioral and Brain Sciences.** DOI 10.1017/S0140525X18000936. Review of eight classes of suboptimal perceptual decisions (including misweightings in cue combination) and conceptual problems with optimality claims; the authors advocate building and testing detailed observer models instead (abstract read). Status: `disputed`. verified: true.

## Common misconceptions
- "If behaviour is Bayes-optimal, the brain computes Bayes' rule." Many procedures can approximate it.
- "Bayesian models are unfalsifiable." They are falsifiable when priors and costs are independently fixed; the criticism is that this is often not done.
- "Critics say the brain is not Bayesian." Critics mostly argue about how strong the evidence is and how to test the claim.

## Disagreements and open questions
- How can priors be measured independently of the data they are asked to explain?
- Which of the many "optimal" fits survive when alternative models are given equal effort?
- What is the neural implementation, if any (Knill and Pouget, 2004)?

## Visual and lab ideas
- **Ideal observer comparison.** In a simple cue-combination game, the learner's estimates are plotted against the ideal observer; a "model fit" bar shows how close they are, and a second model (always trust vision) is plotted too, so the learner can see whether the data distinguish them.
- **Prior sensitivity.** The learner changes the prior and the model's "explanation" of the same data changes; the app shows how many different priors fit equally well, illustrating the just-so concern.
- **Marr levels sorter.** The learner places statements (computational, algorithmic, implementational) into the right box.

## Quiz seeds
1. A "just-so story" critique says: (a) **models can be tuned after the fact to fit any result** - correct; (b) Bayes' rule is false - wrong; (c) the brain is random - wrong; (d) experiments are unethical - wrong.
2. Behaving like an ideal Bayesian observer shows: (a) the brain implements Bayes' rule - wrong; (b) **the computational-level problem is solved well, not necessarily how** - correct; (c) people are always rational - wrong; (d) priors are innate - wrong.
3. Bayesian fundamentalism refers to: (a) **treating the Bayesian framework as the answer while neglecting mechanisms and alternatives** - correct; (b) a religious group - wrong; (c) rejecting statistics - wrong; (d) a type of prior - wrong.
4. Weiss et al. (2002) explained motion illusions with: (a) a prior for fast motion - wrong; (b) **a prior for slow motion** - correct; (c) no prior - wrong; (d) a memory model - wrong.
5. Written: why does independent measurement of priors strengthen a Bayesian account? Model answer: if the prior is fixed by separate data, the model can no longer be tuned to the target result, so a good fit is real evidence.

## Flashcard seeds
- Ideal observer? A model of the best possible performance given the information.
- Marr's three levels? Computational, algorithmic, implementational.
- Just-so story criticism? Flexible priors and costs let models explain anything afterward.
- Bayesian fundamentalism? Using Bayes as the whole explanation, ignoring mechanism.
- Optimal behaviour versus implementing Bayes? Matching an optimum does not show the brain uses that calculation.
- What did Weiss et al. propose? A slow-speed prior explains certain motion illusions.
- Rahnev and Denison's point? Perceptual decisions are often suboptimal and optimality is hard to prove.
- How to strengthen Bayesian claims? Measure priors and costs independently.

## Go deeper
- Primary paper: Jones and Love (2011), https://doi.org/10.1017/S0140525X10003134.
- Book chapter: Knill and Pouget (2004), https://doi.org/10.1016/j.tins.2004.10.007 (review article); MIT OCW 9.66J Computational Cognitive Science, https://ocw.mit.edu/courses/9-66j-computational-cognitive-science-fall-2004/ (page opened: Josh Tenenbaum, Fall 2004, lecture notes and readings using Bayesian methods to explain learning and reasoning).
- Free lecture: no lecture on critiques of the Bayesian brain was found in library/courses/ (syllabus-gaps.md: "None found"). For the maths foundation only, 3Blue1Brown, "Bayes theorem, the geometry of changing beliefs", https://www.youtube.com/watch?v=HZGCoVF3YvM (title confirmed). The MIT OCW 9.66J page (Tenenbaum, lecture notes only, no video) was opened and is a notes-based option, not a lecture.

## Sources
ernst2002, kording2004, weiss2002, bowers2012, jones2011, colombo2012, rahnev2018, knill2004
