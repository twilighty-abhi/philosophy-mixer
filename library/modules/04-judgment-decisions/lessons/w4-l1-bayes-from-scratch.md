---
module: 4
week: 4
lesson: 1
title: Bayes' rule from scratch
objectives:
  - Compute a posterior from natural frequencies.
  - Explain why base rates (priors) matter.
  - Describe Bayesian cue combination, where cues are weighted by reliability.
---

## Hook
You hear a rustle in the grass at dusk. Is it the wind or a snake? You do not know for sure, yet you must act. How should evidence (the rustle) combine with what you already believed (snakes are rare here) to decide how worried to be?

## Core ideas
1. **Probability as degree of belief.** In the Bayesian view, a probability is a measure of how strongly you believe something, which can be updated as evidence arrives.
2. **Prior**: how likely a hypothesis was before the new evidence. **Likelihood**: how likely the evidence is if the hypothesis is true. **Posterior**: the updated belief after seeing the evidence. **Bayes' rule** says: posterior is proportional to prior times likelihood.
3. **Counting version.** Imagine 1,000 people. If 10 have a condition and a test catches 9 of those 10, and wrongly flags 90 of the 990 without it, then of 99 positive tests only 9 are real: about 9%. The prior (1% of people have it) matters because false alarms from the large healthy group swamp the true cases (see w5-l1).
4. **Why people misjudge**: the diagnostic evidence ("the test is 90% accurate") is vivid, and the base rate is abstract. Counts bring the base rate back into view (Gigerenzer and Hoffrage, 1995).
5. **Combining cues by reliability.** If two noisy estimates of the same quantity are independent and have Gaussian noise, the best combined estimate is a weighted average where each weight is proportional to the estimate's reliability (one over its variance). The combined estimate is also more reliable than either alone. The same logic combines a **prior belief** with sensory data: when data are poor, rely more on the prior; when data are sharp, rely more on the data.
6. **Reliability** can be called **precision** (inverse variance). This idea returns in w4-l2 as "precision weighting".
7. **Caution**: Bayesian models are tools; saying people behave like an ideal Bayesian observer is a claim to be tested, not an assumption (w4-l3).

## Key studies
- **Gigerenzer and Hoffrage (1995), "How to improve Bayesian reasoning without instruction: frequency formats", Psychological Review.** DOI 10.1037/0033-295X.102.4.684. Compared problems posed in probability versus natural-frequency formats with 60 student participants answering 15 problems in two of four versions each (30 tasks each); using the strict joint criterion of process and outcome, Bayesian algorithms accounted for 46% of answers in the standard frequency format and 50% in the short frequency format, against 16% in the standard probability format and 28% in the short probability format (all read in the paper's PDF). Replication status: `replicated`. Source: McDowell and Jacobs (2017), a meta-analysis of 35 articles (226 performance estimates) that supports a natural frequency facilitation effect, with moderators. verified: true.
- **Ernst and Banks (2002), "Humans integrate visual and haptic information in a statistically optimal fashion", Nature.** DOI 10.1038/415429a. Participants judged the height of a ridge using vision and touch while the visual noise was varied; judgments matched weights set by each cue's reliability and the combined precision matched the optimal prediction (four observers aged 22 to 33, naive to the purpose; the bar was about 55 mm high and visual noise was 0, 67, 133 or 200% of a 3-cm depth step; read in the paper's PDF). Replication status: `not-tested` as a formal replication (I found no replication project), though cue combination of this kind is widely studied and not all of it is optimal (Rahnev and Denison, 2018, not rechecked). verified: true.
- **Körding and Wolpert (2004), "Bayesian integration in sensorimotor learning", Nature.** DOI 10.1038/nature02169. In a finger-pointing task, participants combined a learned prior over a random lateral shift with blurry feedback; their behaviour fit a Bayesian model. The abstract (read) says subjects internally represented both the task's statistical distribution and their sensory uncertainty and combined them in a manner consistent with a performance-optimising Bayesian process. Replication status: `mixed`. Hewitson, Sowman and Kaplan (2018, eNeuro) ran a pseudo-replication with seven subjects in a different set-up and noted that no earlier study had replicated the finding; Duffy and colleagues (2022, Cortex 153, 87-96) argue that the evidence for optimal Bayesian learning in the original dataset may be an artefact of analysing averaged data (both seen as search summaries; neither paper was opened). verified: true.
- **Knill and Pouget (2004), "The Bayesian brain: the role of uncertainty in neural coding and computation", Trends in Neurosciences.** DOI 10.1016/j.tins.2004.10.007. A review proposing that neural populations might represent probability distributions. Status: `not-tested` as a unified claim. verified: true.

## Common misconceptions
- "Bayes' rule is only for statisticians." The same logic describes ordinary updating, from medical tests to rustling grass.
- "A positive result from a 90% accurate test means a 90% chance." It depends on the base rate and the false-positive rate.
- "Bayesians are subjective so anything goes." The prior is subjective, but the updating is mathematically constrained.
- "Humans are bad at Bayes." They are poor with conditional probabilities given as percentages but better with counts, and sometimes near-optimal in perception.

## Disagreements and open questions
- Do brains actually represent probability distributions, or do they only behave as if they do?
- Where do priors come from (innate, learned, culture)?
- How much do ideal-observer fits tell us about mechanism (see w4-l3)?

## Visual and lab ideas
- **Icon array.** 1,000 dots; the learner sets prevalence, sensitivity and false-positive rate and watches dots coloured as true positive, false positive and so on; the posterior shows as a fraction.
- **Prior meets evidence (lab w4).** Two bell curves, prior and likelihood, are drawn; the learner drags the sharpness of each and a third curve (posterior) moves toward the sharper one.
- **Visual-haptic cue game.** A fuzzy dot cloud and a noisy "tap" estimate; the learner estimates the hidden target and the app compares with the optimal weighted average.

## Quiz seeds
1. In Bayes' rule, the prior is: (a) **the belief before the new evidence** - correct; (b) the evidence - wrong; (c) the final belief - wrong; (d) the error rate - wrong.
2. With a 1% base rate, a 90% sensitive test with 9% false positives gives about: (a) 90% - wrong; (b) **9%** - correct; (c) 1% - wrong; (d) 50% - wrong.
3. When combining two independent noisy cues, the optimal weights are proportional to: (a) their average - wrong; (b) **their reliability (inverse variance)** - correct; (c) their order - wrong; (d) their size - wrong.
4. The combined estimate is: (a) **more reliable than either alone** - correct; (b) less reliable - wrong; (c) identical to the better cue - wrong; (d) unrelated - wrong.
5. Written: explain in your own words why the base rate matters when interpreting a positive test. Model answer: when a condition is rare, most positives come from the large group without it, because even a small false-positive rate multiplies by a big number.

## Flashcard seeds
- Prior? Belief before seeing the new evidence.
- Likelihood? Probability of the evidence if a hypothesis is true.
- Posterior? Updated belief after the evidence.
- Bayes' rule in words? Posterior is prior times likelihood, rescaled.
- Natural frequencies? Counts of people with each outcome, such as 9 of 99 positives.
- Precision? Reliability, the inverse of variance.
- Cue combination rule? Weight each cue by its reliability.
- Does combining cues improve reliability? Yes, the combined estimate is more reliable than either cue.

## Go deeper
- Primary paper: Gigerenzer and Hoffrage (1995), https://doi.org/10.1037/0033-295X.102.4.684.
- Book chapter: Stanford Encyclopedia of Philosophy, "Bayes' Theorem", https://plato.stanford.edu/entries/bayes-theorem/.
- Free lecture: 3Blue1Brown, "Bayes theorem, the geometry of changing beliefs", https://www.youtube.com/watch?v=HZGCoVF3YvM (confirmed to exist via YouTube's oEmbed).

## Sources
gh1995, mcdowell2017, ernst2002, kording2004, knill2004, rahnev2018, bayes_sep
