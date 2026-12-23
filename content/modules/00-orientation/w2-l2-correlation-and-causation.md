---
title: Correlation and causation
minutes: 40
summary: Why two things moving together does not mean one causes the other, the four usual explanations for a correlation, and what kind of evidence does show cause. You will use this every time you read "linked to" in a headline.
---

Countries that eat more chocolate win more Nobel prizes per person. The link is strong, and it was published in the New England Journal of Medicine.

So, does chocolate make people brilliant?

```check
{"id": "hook", "q": "Which explanation for the chocolate and Nobel prize link seems most likely to you?", "options": ["Chocolate improves thinking, so chocolate-eating countries produce more prize winners", "Winning Nobel prizes makes a country buy more chocolate", "Something else, such as national wealth, drives both"], "answer": 2, "explain": "Most researchers read it this way. Wealthy countries can afford both more chocolate and strong research systems. A third factor like that, driving both measures, is called a confounder."}
```

You may have guessed right. But "something else drives both" is only one of four possible explanations, and in real research it is often hard to tell which one is at work. This lesson gives you a way to think it through.

## What a correlation is

Two measures are **correlated** when they tend to move together. When one is high, the other tends to be high (a **positive** correlation), or when one is high the other tends to be low (a **negative** correlation).

You met the number that sums this up in the last lesson: **r**, the correlation coefficient. It runs from -1 (a perfect negative link) through 0 (no link) to +1 (a perfect positive link).

Correlations are real and useful. If two things move together, knowing one helps you **predict** the other. What a correlation does not do, on its own, is tell you that one thing **causes** the other.

Drag the slider in the first panel below to see what different values of r look like. Notice how messy a "moderate" correlation of 0.3 is.

```viz
correlation-hidden-variable
```

## Four reasons two things correlate

When A and B move together, there are four families of explanation.

**1. A causes B.** Chocolate improves the brain. This is the reading the headline wants.

**2. B causes A.** This is **reverse causation**: the arrow runs the other way. Perhaps prize-winning countries celebrate with chocolate.

**3. A third thing causes both.** This is **confounding**, and the third thing is a **confounder**. National wealth could drive both chocolate buying and research funding. Neither has to affect the other at all.

**4. Chance or selection.** If you compare enough pairs of measures, some will correlate by luck alone. And the way people got into a sample can create links that do not exist in the wider population. This is called **selection bias**.

Go back to the visual and switch to the second panel. It shows a classic teaching example: on hot days, more ice cream is sold, and more people drown. Ice cream does not cause drowning. Heat drives both: more people buy ice cream and more people go swimming. Reveal the hidden variable, then look at days of similar temperature only. The link almost disappears.

That move, comparing like with like on the third variable, is what researchers mean by **controlling for** or **adjusting for** a variable.

```myth
Myth: A strong correlation must be causal.
Fact: How strong a correlation is tells you nothing about which way the arrow runs, or whether a third factor is behind both. The ice cream and drowning link can be strong, and it is entirely due to heat.
```

## The chocolate paper

```study
{"who": "Messerli", "year": "2012", "title": "Chocolate consumption, cognitive function, and Nobel laureates. New England Journal of Medicine, 367", "method": "Compared countries on chocolate eaten per person and Nobel prize winners per person.", "sample": "23 countries.", "result": "A strong country-level correlation, reported in secondary accounts as r = 0.791. The author said correlation is not causation, floated both a brain effect and reverse causation, and called for a trial.", "status": "not-tested", "statusNote": "Not a finding that anyone has tried to replicate as a cause. It is now used as a teaching example of confounding. The correlation figure comes from secondary reports, not from the paper itself.", "href": "https://doi.org/10.1056/NEJMon1211064"}
```

It is often presented as a joke paper. That is a little unfair: the author was cautious, offered several explanations and asked for a proper test. The standard reading is that a country's wealth, and the strength of its research system, are plausible confounders.

There is also a second lesson here. This is a comparison of **countries**, not people. Even if chocolate-eating countries win more prizes, that says nothing about whether the prize winners ate the chocolate.

## Simpson's paradox: how grouping changes the story

Confounding can do something stranger than create a false link. It can reverse a real one.

**Simpson's paradox** is when a pattern that appears in every subgroup disappears or reverses when the groups are combined.

The famous real case is graduate admissions at the University of California, Berkeley, in 1973. In the combined figures, men were admitted at a higher rate than women, which looked like clear bias against women. But when Bickel and colleagues looked department by department, few departments showed a significant difference, and about as many seemed to favour women as men.

How can both be true? Women had applied more often to the departments that were hardest for *anyone* to get into. Those departments rejected most applicants of both sexes, which pulled down women's overall rate. Analysed properly, department by department, the data showed a small but significant bias in favour of women.

```study
{"who": "Bickel, Hammel and O'Connell", "year": "1975", "title": "Sex bias in graduate admissions: data from Berkeley. Science, 187(4175)", "method": "Analysed admissions to graduate study at UC Berkeley for autumn 1973, first in total and then department by department.", "sample": "Graduate admissions records for UC Berkeley, autumn 1973. The number of applicants is not recorded in the course brief.", "result": "The combined data showed a clear but misleading pattern against women. Within departments, few showed significant differences, and about as many seemed to favour women as men. Pooled properly, there was a small significant bias in favour of women.", "status": "not-tested", "statusNote": "Replication does not apply: this is an analysis of one set of records. The arithmetic of the paradox is well established.", "href": "https://doi.org/10.1126/science.187.4175.398"}
```

The table below uses invented numbers to show how the arithmetic works. Toggle between the views.

```viz
simpson-paradox-toggle
```

The lesson: **how you group the data can change the story**. Always ask whether a combined figure hides groups that differ in some important way.

## Random assignment: the way to show cause

If confounders are the problem, how do you ever show cause?

The strongest answer is an **experiment** with **random assignment**. A coin flip, or a computer, decides who gets the treatment and who does not. Because chance alone decides, the two groups end up alike, on average, in everything else: age, wealth, mood, sleep, and also everything you never thought to measure.

Then, if the groups differ after the treatment, the treatment is the best explanation. This is why randomised experiments sit high on the evidence ladder from the reading-a-paper lesson.

```check
{"id": "random", "q": "Why does random assignment let you credit a difference to the treatment?", "options": ["Because it makes the effect larger", "Because it makes the groups alike on average in everything else, including things nobody measured", "Because it guarantees the result will replicate"], "answer": 1, "explain": "Random assignment balances other factors between the groups on average, measured or not. So a difference after treatment is not easily explained by something else. It does not make effects bigger or guarantee replication."}
```

But an experiment is not automatically right. It still needs enough participants, a sensible comparison group, a fair measure of the outcome, and attention to people who drop out. Here is a cautionary case.

```study
{"who": "Ranehill and colleagues", "year": "2015", "title": "Assessing the robustness of power posing. Psychological Science, 26(5)", "method": "Repeated a 2010 experiment (Carney, Cuddy and Yap) that had reported that holding a 'powerful' body pose for a short time changed hormone levels and willingness to take risks.", "sample": "200 people in the replication (from secondary reports), against 42 in the original.", "result": "No effect of the poses on hormones or on behaviour. Only people's own feelings of power differed.", "status": "failed", "statusNote": "Failed for hormones and behaviour; a further replication of 305 people also failed. The effect on self-reported feelings of power is still contested. Dana Carney, the original first author, later wrote that she does not believe power-pose effects are real.", "href": "https://doi.org/10.1177/0956797614553946"}
```

The original was a randomised experiment, but with only 42 people. As you saw in the last lesson, small studies that find significant effects tend to overestimate them.

```myth
Myth: Experiments always show cause.
Fact: Only when random assignment is done properly, the sample is big enough and the measures really capture what they claim to. A small, noisy experiment can mislead as badly as an observational study.
```

## When you cannot run an experiment

You cannot randomly assign people to smoke, to grow up poor or to experience trauma. For questions like these, researchers rely on **observational studies**, which measure people as they are, plus careful reasoning.

In 1965 the epidemiologist Austin Bradford Hill set out considerations for judging whether a link is causal. Summaries of his essay (the course has relied on these rather than the original text) list nine, including: how **strong** the link is; whether it is **consistent** across studies; **temporality**, meaning the cause comes before the effect; a **dose-response** pattern, where more of the cause brings more of the effect; whether it is **plausible**; and whether **experiments** support it. Hill called these viewpoints, not rules, and said none is required or enough on its own.

Psychologists have also borrowed **causal diagrams**, drawings with arrows from causes to effects. Julia Rohrer (2018) introduced them to psychologists. Their main use is deciding what to adjust for. Adjust for a confounder, and you remove a false link. But adjust for the wrong kind of variable, such as one caused by both A and B (a **collider**), and you can *create* a link that is not there.

```myth
Myth: If researchers controlled for other variables, they have shown cause.
Fact: Adjusting only removes the influence of confounders that were measured, and measured well. Anything unmeasured is still there, and adjusting for the wrong variable can add bias.
```

## A checklist for "linked to" headlines

1. **Who was compared?** People, or countries?
2. **How did they end up in their groups?** Did they choose, or did a coin?
3. **Could a third factor drive both?**
4. **Could the arrow run backwards?**
5. **How big is the effect?**
6. **Has it been repeated?**

```note What researchers still argue about
**How bold to be in observational work.** Miguel Hernán (2018) argues that researchers should state their causal aims openly instead of hiding behind the word "association". Others prefer to keep the more cautious wording.

**Diagrams in psychology.** Causal diagrams work best when you know the mechanisms. In psychology, mechanisms are often vague and measures noisy, so it is debated how much the diagrams can deliver.

**Substitutes for experiments.** Natural experiments and other statistical methods try to get at cause without a trial. How far they can replace randomised experiments is still argued over.

**Weighing Hill's considerations.** When some point towards cause and others away, there is no agreed rule for adding them up.
```
