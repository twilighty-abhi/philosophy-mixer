---
title: The replication crisis and open science
minutes: 45
summary: In the 2010s psychologists repeated many famous studies and found that a large share did not hold up. This lesson explains how that happened, how big the problem is, what is being done about it, and how to read the evidence badges used throughout the course.
---

In 2011 a respected psychology journal published nine experiments, with more than 1,000 participants, claiming that people can sense events before they happen. The experiments used standard methods and standard statistics.

Almost nobody believed people can sense the future. So the uncomfortable question was not about the future at all.

```check
{"id": "hook", "q": "If standard methods can produce strong-looking evidence for something almost certainly false, what is the most worrying implication?", "options": ["That the researcher must have committed fraud", "That the same standard methods may have produced other false findings that nobody doubted, because they sounded plausible", "That precognition might be real after all"], "answer": 1, "explain": "That was the worry. If ordinary practice can 'prove' the impossible, it can also 'prove' plausible things that are not true, and those would never be questioned. Fraud was not the main issue; the methods were."}
```

That question started a decade of soul-searching in psychology, now called the **replication crisis**.

## What replication means

**Replication** means repeating a study to see whether the result holds.

A **direct replication** copies the original methods as closely as possible. A **conceptual replication** tests the same idea with different methods.

Two related words are easy to mix up. **Reproducibility** means re-running the original analysis on the original data and getting the same numbers. **Replicability** means collecting new data and getting the same result. Both matter, but this lesson is mostly about the second.

## The warning shots

The precognition paper was by Daryl Bem.

```study
{"who": "Bem", "year": "2011", "title": "Journal of Personality and Social Psychology, 100(3)", "method": "Nine experiments testing whether people's responses could be influenced by events that had not yet happened.", "sample": "More than 1,000 participants across the nine experiments.", "result": "The paper reported small effects in favour of anticipating the future (an average d of 0.22).", "status": "failed", "statusNote": "Galak and colleagues (2012) ran 7 replications of two of the experiments with 3,289 people and found d = 0.04, no different from zero. A Bayesian reanalysis of Bem's own data (Wagenmakers and colleagues 2011) found weak to no evidence.", "href": "https://doi.org/10.1037/a0021524"}
```

Wagenmakers and colleagues argued that the paper did not show precognition is real. It showed that the way psychologists analysed data was flawed.

The same year, three researchers showed exactly how.

```study
{"who": "Simmons, Nelson and Simonsohn", "year": "2011", "title": "False-positive psychology. Psychological Science, 22(11)", "method": "Computer simulations and two real experiments showing what happens when researchers make ordinary, flexible choices while collecting and analysing data.", "sample": "Simulated studies, plus two experiments with students.", "result": "Flexible analysis greatly raised the rate of false positives. According to summaries of the paper, combining four common kinds of flexibility gave a false-positive rate of about 61%, against the 5% the test is supposed to allow.", "status": "replicated", "statusNote": "Later meta-research (Head and colleagues 2015) found that p-hacking is widespread across science, but its effect looks weak compared with real effect sizes, so overall conclusions are not drastically changed. How much it matters overall is debated.", "href": "https://doi.org/10.1177/0956797611417632"}
```

In one of their experiments they used these flexible choices to "show" something impossible: that listening to the song "When I'm Sixty-Four" made students younger. According to summaries of the paper, the students who heard it were about a year and a half younger by birth date than those who heard a different song ("Kalimba"). The point was that the methods could produce any result.

A year later, Doyen and colleagues (2012) tried to repeat a famous **priming** experiment, which had reported that people walked more slowly after reading words linked to old age. With a larger sample (120 students, against about 30 per study in the original) and automatic timing, they found no effect. In a second experiment, slow walking appeared only when the experimenters had been led to expect it.

## How researchers fool themselves

None of this requires anyone to cheat. It comes from a set of habits called **questionable research practices**.

**p-hacking** means trying many analyses, outcomes, subgroups or stopping points until p falls below .05, then reporting only the one that worked. Remember from the p-values lesson that, when there is no effect, each test has about a 5% chance of a false positive. Try twenty analyses and one of them will probably "work".

**HARKing**, short for hypothesising after the results are known, means presenting a hypothesis you formed after seeing the data as if you had predicted it all along (Kerr 1998).

**Publication bias**, also called the **file-drawer problem**, means studies that find nothing tend to stay unpublished, in a drawer. So the published record looks stronger than the full body of evidence. You saw this in the reading-a-paper lesson: 96% of ordinary papers supported their first hypothesis, against 44% of Registered Reports.

**Low power** makes all of this worse. Small studies are noisy, so they throw up more lucky results to choose from.

Try it yourself. The simulator below runs 1,000 studies in which there is **no real effect at all**, and lets you give the analyst some common freedoms.

```viz
p-hacking-simulator
```

Each choice on its own seems reasonable. Should you exclude extreme scores? Should you look at both outcome measures? The trouble is making the choice after seeing which answer it gives. Statisticians call the many branches of possible choices the **garden of forking paths**.

```myth
Myth: p-hacking needs bad intent.
Fact: Most researchers who do it do not notice. Each choice feels defensible at the time. The problem is that choices made after seeing the data are steered, without anyone meaning it, towards the significant answer.
```

## Why it happened

Careers and journals reward results that are new, tidy and significant. Smaldino and McElreath (2016) built a model showing that when publication is what gets rewarded, poor methods spread through a field, even if nobody intends to cut corners. Their review of 60 years of research found that the statistical power of studies had not improved.

```myth
Myth: The replication crisis is about fraud.
Fact: Fraud happens, but it is rare. The main causes are incentives that reward significant results, flexible analysis and small samples.
```

## How big is the problem?

From 2014 onward, large teams set out to measure it by repeating many studies at once, with bigger samples.

```study
{"who": "Open Science Collaboration", "year": "2015", "title": "Estimating the reproducibility of psychological science. Science, 349(6251)", "method": "Research teams repeated 100 published studies from three psychology journals, using high-powered designs.", "sample": "100 replications.", "result": "97% of the original studies had significant results; 36% of the replications did. Replication effect sizes were about half the originals. By other measures: 47% of original effect sizes fell inside the replication's 95% confidence interval, 39% were judged replicated by the teams, and 68% were significant when original and replication data were combined.", "status": "mixed", "statusNote": "Roughly one-third to two-thirds of the tested findings replicated, depending on how success is measured, and effect sizes shrank by about half. A later project that repeated 21 social-science experiments from Nature and Science (Camerer and colleagues 2018) replicated 13 of them (62%).", "href": "https://doi.org/10.1126/science.aac4716"}
```

```viz bars
{"title": "Significant results before and after replication (Open Science Collaboration 2015)", "series": ["Original studies", "Replications"], "groups": [{"label": "Share with a significant result", "values": [97, 36]}], "caption": "Real data from 100 replications. The combined-data figure of 68% assumes the original studies were unbiased, which is exactly what is in question."}
```

Other projects found similar patterns:

- **Many Labs 1** (2014) tested 13 effects in 36 samples with 6,344 people. 10 replicated, 1 had only weak support and 2 did not.
- **Many Labs 2** (2018) tested 28 findings in 125 samples with 15,305 people from 36 countries. 54% replicated. The typical (median) effect size shrank from d = 0.60 in the originals to 0.15.
- **Camerer and colleagues** (2018) repeated 21 social-science experiments published in *Nature* and *Science*, with samples about five times larger. 13 (62%) replicated, and effects were on average about half the original size.

```viz bars
{"title": "Share of findings that replicated, three large projects", "series": ["Replicated"], "groups": [{"label": "OSC 2015 (100 studies)", "values": [36]}, {"label": "Many Labs 2 (28 findings)", "values": [54]}, {"label": "Camerer 2018 (21 studies)", "values": [62]}], "caption": "Real data. Each project used its own definition of success and its own non-random set of studies, so the bars are not directly comparable. Many Labs 1 replicated 10 of 13 effects."}
```

One famous idea that did not survive was **ego depletion**: the claim that willpower is a limited resource that gets used up.

```study
{"who": "Hagger and colleagues", "year": "2016", "title": "A multilab preregistered replication of the ego-depletion effect. Perspectives on Psychological Science, 11(4)", "method": "23 laboratories ran the same preregistered test of the idea that self-control draws on a limited resource that gets used up.", "sample": "2,141 participants in total.", "result": "The combined effect was d = 0.04, with a 95% confidence interval from -0.07 to 0.15, which includes zero.", "status": "failed", "statusNote": "A later 36-lab test (Vohs and colleagues 2021, 3,531 participants) also found a near-zero effect (d = 0.06). Supporters argue the tasks used were a poor test, so the debate continues (module 5).", "href": "https://doi.org/10.1177/1745691616652873"}
```

How widespread is the worry among scientists? A 2016 survey by the journal *Nature* of 1,576 researchers found that more than 70% had tried and failed to reproduce another scientist's experiment, and more than half had failed to reproduce their own. 52% agreed there was a "significant crisis". Researchers chose to answer, so it is not a random sample.

```check
{"id": "projects", "q": "Many Labs 2 found that the median effect size fell from d = 0.60 in the original studies to 0.15 in the replications. What does that suggest?", "options": ["That the original effects were all fake", "That many original estimates were inflated, and the true effects, where they exist, are much smaller", "That the replications were badly done"], "answer": 1, "explain": "Shrinkage like this is what you expect when small original studies passed a significance filter, the winner's curse from the p-values lesson. Some effects replicated well; the typical one was much smaller than first reported."}
```

## Caveats on the numbers

Do not take away "psychology is all false".

A failed replication lowers confidence in a finding. It does not prove the original was wrong. The effect may be real but smaller, or depend on conditions nobody wrote down, or the replication may simply have been unlucky.

The projects tested a limited, non-random set of studies, and rates vary a great deal by topic. Even the definition of "replicated" changes the answer: for the same 100 studies, different criteria gave anything from 36% to 68%.

```myth
Myth: All of psychology failed to replicate.
Fact: Many effects replicated well, for example 10 of 13 in Many Labs 1. The rate varies by topic and by how success is defined.
```

There is also a warning about the repairs themselves. A 2023 paper by Protzko and colleagues reported that new findings produced with rigorous methods replicated 86% of the time. In September 2024 it was retracted, after concerns about transparency and about the accuracy of its claims on preregistration. Treat that 86% figure as withdrawn.

## The repairs: open science

**Preregistration** means writing down and time-stamping your hypotheses, design and analysis plan before collecting data. Afterwards, anyone can tell planned analyses from exploratory ones (Nosek and colleagues 2018). Exploring is fine; presenting exploration as a prediction is not.

**Registered Reports** go further. The journal reviews the question and the method, and agrees to publish before the results exist. That removes the reward for a significant result.

**Open data, code and materials** let others check the work. In one journal, introducing badges for open practices raised the share of articles with open data from under 3% to 23%, and to 39% in the first half of 2015, while comparison journals did not change (Kidwell and colleagues 2016).

**Larger samples, planned sample sizes and collaboration between many labs** reduce noise. Munafò and colleagues (2017) set out a "manifesto for reproducible science" covering methods, reporting, checking and incentives.

```myth
Myth: A preregistered study is guaranteed to be true.
Fact: Preregistration makes the evidence easier to judge. It does not fix a weak design, a bad measure or a small sample.
```

## The course's evidence badges

Every key study in this course carries a badge:

- **Replicated**: several independent, strong replications or meta-analyses support it.
- **Mixed**: supported in some conditions, or with smaller effects than first claimed.
- **Failed**: high-powered replications found little or nothing.
- **Disputed**: replications conflict, or experts disagree.
- **Not tested**: no good replication data yet.

The healthy attitude is not "psychology is false". It is: **weigh each finding by its design, its sample, whether it was preregistered, and whether it has been replicated.**

```note What researchers still argue about
**Why the OSC rate was low.** How much came from errors in the original studies, and how much from differences in how the replications were run, is still debated between Gilbert and colleagues and the OSC team.

**What counts as success.** Different criteria give very different rates for the same studies.

**Is psychology worse than other fields?** Or has it simply measured its problem more carefully than most?

**Do the repairs work?** How much preregistration and Registered Reports improve findings in practice, and how much extra burden they put on researchers, is still being studied.

**Can vague theories be tested?** When a concept is defined loosely, it is not always clear what result would count against it.
```
