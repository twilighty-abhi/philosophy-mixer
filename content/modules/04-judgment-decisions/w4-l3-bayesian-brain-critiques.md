---
title: Evidence and critiques of the Bayesian brain
minutes: 40
summary: Bayesian models fit some perception experiments strikingly well. Critics argue that the models are often too flexible to test. This lesson weighs both sides and shows how to tell a real test from a story told after the fact.
---

Imagine a theory that can explain why people behave optimally. It can also explain why they behave badly. It explains illusions, and it explains why some illusions fail to appear.

That sounds like a very powerful theory. It might also be a theory that says nothing at all.

```check
{"id": "hook", "q": "A theory can be made to fit every possible result of an experiment. What does a good fit to the actual result tell you?", "options": ["A lot, because the theory matched the data", "Very little, because it would have matched any result", "That the experiment was badly designed"], "answer": 1, "explain": "If a theory would have fitted any outcome, the outcome you got cannot count as support for it. A good test is one the theory could have failed."}
```

The last two lessons presented the brain as an inference machine. This one asks how strong the evidence for that picture really is, and what its critics say.

## What a Bayesian model of the mind looks like

A **Bayesian model of cognition** describes a task as a problem of inference. It has three ingredients:

1. A **prior**: what the person expects before the data arrive.
2. A **likelihood**: how noisy the data are, which says how likely each observation is under each possible state of the world.
3. A **loss function**: what different errors cost. Mistaking a snake for a stick is worse than the reverse.

Put those together with Bayes' rule and the model says what an **ideal observer** would do: the best possible performance given the information available. Researchers then compare people with that ideal.

Here is how a strong test works in principle, using a task like the vision-and-touch one from the first lesson this week. First, measure how noisy each sense is on its own, by testing vision alone and touch alone. From those two measurements, the ideal-observer model predicts how much weight each sense should get when both are available, and how precise the combined judgement should be. Only then test people with both senses together, and compare.

The key feature is the order. The ingredients are measured first, and the prediction is made before the critical data come in. Keep that order in mind: most of the criticisms below are about studies that skip it.

## The strongest cases

The best evidence comes from perception and movement, where the information can be controlled precisely.

You have already met two examples. In Ernst and Banks's 2002 study, four observers combined vision and touch with weights that matched each sense's reliability. In Körding and Wolpert's 2004 study, people pointing at targets combined a learned prior with blurry feedback in a way that fitted a Bayesian model. The first has not been formally replicated. The second has mixed support: a small pseudo-replication and a reanalysis that questioned the original evidence.

A third example explains illusions as sensible guesses.

```study
{"who": "Weiss, Simoncelli and Adelson", "year": "2002", "title": "Motion illusions as optimal percepts. Nature Neuroscience", "method": "A model of how the visual system estimates speed, built on two assumptions: measurements of motion are noisy, and slow motions are more likely in the world than fast ones (a prior favouring slow speeds).", "sample": "A modelling paper. Its predictions were compared with a wide range of known findings in human motion perception. Sample sizes are not recorded.", "result": "The model accounted for a wide variety of motion illusions in human perception. The illusions came out as the best guesses an ideal observer would make, not as faults.", "status": "not-tested", "statusNote": "No formal replication was found. An earlier claim that follow-up studies had replicated it could not be supported and has been withdrawn.", "href": "https://doi.org/10.1038/nn0602-858"}
```

What makes these cases strong is that the model has few free settings and makes number-by-number predictions. If people had weighted vision and touch differently from the predicted amounts, the model would have failed. It could have been wrong, and it was not.

## Three levels of explanation

To see what these successes do and do not show, it helps to borrow a distinction from Marr, who said you can explain an information-processing system at three levels.

- The **computational level**: what problem is being solved, and what the best solution would be.
- The **algorithmic level**: what step-by-step procedure is used to reach the answer.
- The **implementational level**: what physical hardware, such as neurons, carries out the procedure.

Bayesian models mostly work at the computational level. They describe the ideal solution. If behaviour matches the ideal, you have learned that people solve the problem well. You have not learned that the brain runs Bayes' rule inside. Many different procedures, some of them quite simple, can come close to the Bayesian answer.

```myth
Myth: If behaviour is Bayes-optimal, the brain must be computing Bayes' rule.
Fact: Matching the optimum shows what problem is solved and how well. Many different procedures could produce the same behaviour, so the match says little about the mechanism.
```

```check
{"id": "marr", "q": "A researcher finds that neurons in one brain area fire in a pattern that could represent a probability distribution. At which of Marr's levels is this claim?", "options": ["Computational", "Algorithmic", "Implementational"], "answer": 2, "explain": "It is a claim about the physical hardware: what neurons actually do. Showing that behaviour is near-optimal would be a computational-level claim."}
```

## The just-so story criticism

A **just-so story** is an explanation invented after the fact to fit whatever happened.

Bowers and Davis argued that many Bayesian accounts in psychology work like this.

```study
{"who": "Bowers and Davis", "year": "2012", "title": "Bayesian just-so stories in psychology and neuroscience. Psychological Bulletin", "method": "A critical review of Bayesian theories in psychology and neuroscience.", "sample": "Not an experiment. The paper reviews published work.", "result": "The authors argue that the evidence for Bayesian theories in psychology is weak, because priors, likelihoods and costs can be altered after seeing the data, and that Bayesian theories are rarely better at predicting data than simpler non-Bayesian ones. In neuroscience, they say there is little or no evidence that groups of neurons compute in a Bayesian way.", "status": "disputed", "statusNote": "A position in a live debate, not a finding. Defenders reply that the models can be constrained by independent measurements and by neural data.", "href": "https://doi.org/10.1037/a0026450"}
```

The problem is simple to see once you try it. Below is a set of made-up data: an imaginary observer whose speed judgements come out at 60% of the true speed. Your job is to make a Bayesian model fit it. First, tune both settings freely and count how many combinations fit. Then switch to "Sensory noise measured separately" and try again.

```viz
bayes-just-so-fitter
```

When you can tune everything, dozens of combinations fit equally well, because only the ratio between the prior and the noise matters. The model can be made to fit, but the fit tells you little. Once the noise is fixed by a separate test, only one prior fits, and the model makes a prediction for a noisier display that could turn out wrong. That is what turns a story into a test.

```myth
Myth: Bayesian models are unfalsifiable.
Fact: They can be tested when the priors and costs are fixed in advance, for example by measuring them in a separate task. The criticism is that this is often not done.
```

## Bayesian fundamentalism

Jones and Love made a related point in 2011. They named a style of research **Bayesian fundamentalism**: treating the Bayesian framework as the whole answer, while ignoring mechanisms, the limits of human minds, and rival models. They contrasted it with an "enlightened" use, in which Bayesian models are one tool among others and are linked to how the mind actually works. Their article was published with commentaries from many researchers, and the debate was not resolved.

## Is perception actually optimal?

Optimality claims also face an empirical problem.

```study
{"who": "Rahnev and Denison", "year": "2018", "title": "Suboptimality in perceptual decision making. Behavioral and Brain Sciences", "method": "A review of research on perceptual decisions.", "sample": "Not an experiment. The paper reviews published studies.", "result": "The authors describe eight classes of suboptimal perceptual decisions, including weighting cues in the wrong proportions when combining them. They argue that claims of optimality have conceptual problems, and that researchers should build and test detailed models of how observers actually behave.", "status": "disputed", "statusNote": "A review that argues one side of an ongoing debate. It limits what the word optimal can claim rather than refuting Bayesian modelling.", "href": "https://doi.org/10.1017/S0140525X18000936"}
```

## How defenders reply

Supporters of Bayesian modelling do not deny these problems. They argue for three safeguards: measure priors independently, check that the same prior works across different tasks, and use neural data to constrain the models. They also argue that the Bayesian approach is a research strategy, a way of asking "what would the best solution be here?", not a single theory that stands or falls with one experiment.

One way to read Bayesian models, then, is as useful descriptions of what a task demands and how close people come. Another is as claims about the machinery of the brain. Much of the argument is about which reading a given paper is making.

The two sides are closer than the labels suggest. Critics do not say that Bayes' rule is wrong, or that people never come close to the ideal. Defenders do not say every published fit is convincing. The live question is narrower and more useful: which Bayesian claims have been tested in a way that could have failed, and which have only been fitted.

```myth
Myth: The critics say the brain is not Bayesian.
Fact: Most critics argue about how strong the evidence is and how claims should be tested. Their target is loose, after-the-fact modelling, not the use of Bayesian ideas as such.
```

## Using this

When you read that the brain is "Bayesian", ask three questions. Were the priors and costs fixed before the data were seen? Was a simpler or rival model given an equally fair chance? And is the claim about what is computed, or about how it is computed? Those questions work for many theories, not just this one.

```note What researchers still argue about
**Measuring priors.** How can a prior be measured independently of the very data it is meant to explain? Without that, fits are hard to interpret.

**Which fits survive?** When alternative models are built with equal care, how many of the reported "optimal" results still favour the Bayesian account?

**The neural question.** Whether neurons represent probabilities at all is still open. A 2004 review by Knill and Pouget proposed that they might, and noted that direct neural evidence was then almost non-existent.
```
