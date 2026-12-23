---
title: Correlation, causation and experiments
minutes: 40
summary: Why two things moving together does not tell you one causes the other, how random assignment solves that problem, and how researchers reason about cause when an experiment is impossible.
---

Here is a pattern you could probably confirm in real life: people who fall asleep with their shoes on are more likely to wake up with a headache.

So, do shoes cause headaches?

```check
{"id": "hook", "q": "What is the most likely explanation for the link between sleeping in shoes and morning headaches?", "options": ["Tight shoes reduce blood flow and cause headaches", "Something else, such as drinking too much the night before, causes both", "Headaches make people forget to take their shoes off"], "answer": 1, "explain": "A night of heavy drinking makes people more likely to collapse into bed fully dressed and more likely to wake with a headache. The shoes and the headache are linked because they share a cause, not because one causes the other."}
```

You probably got that one. Real research is harder, because the hidden cause is not usually so obvious. This lesson gives you the tools to spot it.

## What a correlation is

Two variables are **correlated** when they vary together. In a **positive correlation**, when one is high the other tends to be high: height and weight, for example. In a **negative correlation**, when one goes up the other tends to go down.

The strength of a straight-line relationship is summed up by the **correlation coefficient**, written *r*. It runs from -1 (a perfect negative relationship) through 0 (no straight-line relationship) to +1 (a perfect positive one).

## Three explanations, at least

If A and B are correlated, there are at least three possibilities:

1. **A causes B.** Sleeping in shoes causes headaches.
2. **B causes A.** This is called **reverse causation**. Perhaps feeling unwell makes people too tired to undress.
3. **A third variable causes both.** This is **confounding**. Drinking causes both the shoes and the headache. The third variable is the **confound**.

There is a fourth, quieter option: **chance**. Two things can line up by accident, especially in small samples or when a researcher checks many pairs of variables and reports the ones that happen to match.

```myth
Myth: Correlation tells you nothing about causation.
Fact: A correlation is evidence. It is just not enough on its own. Combined with good design and other knowledge, correlations can support causal claims, as the section on Hill below shows.
```

## Look at the data, not just the number

A single number like *r* can hide a lot. In 1973 Anscombe made the point with four small datasets, now called **Anscombe's quartet**. Each has 11 points. All four have the same averages, the same spread and the same correlation, about 0.82.

Plotted, they look nothing alike. One is a rough straight line. One is a smooth curve. One is a perfect line spoiled by a single outlier. In the last, almost all the points sit in one vertical column, and a single outlier creates the whole correlation.

The lesson is simple: always look at a picture of the data before trusting a summary of it.

## When grouping flips the story

Sometimes a pattern in the whole dataset reverses inside every subgroup. This is called **Simpson's paradox**.

The famous example comes from graduate admissions at the University of California, Berkeley, in 1973. According to secondary summaries of the data, 8,442 men and 4,321 women applied, and 44% of the men were admitted against 35% of the women. That looks like clear bias against women.

```study
{"who": "Bickel, Hammel and O'Connell", "year": "1975", "title": "Sex bias in graduate admissions: data from Berkeley. Science, 187(4175), 398-404", "method": "A reanalysis of real admissions data, first pooled across the university and then broken down by department.", "sample": "Applications for autumn 1973. Secondary summaries give 8,442 men and 4,321 women.", "result": "Pooled, the data showed a clear but misleading pattern of bias against women (44% of men admitted against 35% of women). Department by department, few showed a significant difference, and about as many favoured women as men. Analysed correctly, there was a small but significant bias in favour of women.", "status": "not-tested", "statusNote": "This is an analysis of one real dataset, not an experiment that could be replicated. The abstract was checked; the applicant numbers come from secondary summaries of the paper.", "href": "https://doi.org/10.1126/science.187.4175.398"}
```

How can every department be fair, or even slightly favour women, while the total favours men? Women applied more often to the departments that were hardest to get into. Those departments rejected most applicants of either sex. So women's overall rate was dragged down by where they applied, not by how they were treated.

The visual below uses invented numbers with the same shape. Switch between the pooled and the by-department views, then change where women apply.

```viz
simpson-admissions-paradox
```

The takeaway is not "always split the data". It is that how you group the data can change the story, so you have to think about what causes what before you decide which grouping answers your question.

## The experiment: taking the choice away

The confound in the shoes example was a problem because people *chose* whether to keep their shoes on, and the same thing that drove that choice (drinking) also drove headaches.

An **experiment** removes the choice. The researcher manipulates the independent variable, measures the dependent variable, and keeps everything else as similar as possible.

Two ideas make this work.

A **control group** is a group that gets no treatment, or a standard comparison, so you have something to measure the treatment group against.

**Random assignment** means deciding by chance, such as a coin flip, who goes into which group. Because chance decides, the groups end up alike *on average* in everything: age, mood, how much they drank last night, and also things nobody thought to measure. That leaves the treatment as the only systematic difference between the groups. If the outcome then differs, the treatment is the best explanation.

Try it. First observe what happens when people choose, and reveal the hidden variable. Then switch to the experiment.

```viz
confound-detective
```

Two things to notice. In the observational version, shoes look harmful even when their true effect is zero, because the drinkers pile into the shoes-on group. In the experiment, the drinkers spread roughly evenly across both groups. Now try a small study of 20 or 40 people and press "Run again" a few times. Sometimes chance puts more drinkers in one group. Random assignment balances groups on average, not every time.

```myth
Myth: Random assignment guarantees that the groups are identical.
Fact: It makes them alike on average. In a small study, chance can still leave the groups unbalanced, which is one reason larger experiments are more trustworthy.
```

## Random assignment is not random sampling

These two sound alike and do different jobs.

- **Random sampling** decides who gets *into* the study. It supports **external validity**: the ability to generalise from your sample to a wider population.
- **Random assignment** decides who gets *which condition* once they are in the study. It supports **internal validity**: the ability to say the treatment caused the difference.

A study of 50 students from one class, randomly assigned to two conditions, can have strong internal validity and weak external validity at the same time.

```check
{"id": "assign", "q": "A researcher recruits volunteers through a newspaper advert and then flips a coin to decide whether each gets the new training programme or not. What does the coin flip mainly protect?", "options": ["The ability to generalise the results to everyone in the country", "The ability to say the programme caused any difference between the groups", "The reliability of the measurement"], "answer": 1, "explain": "The coin flip is random assignment, which supports internal validity: a causal claim. Volunteers from an advert are not a random sample, so generalising to everyone is a separate and weaker claim."}
```

## When you cannot run the experiment

You cannot randomly assign people to smoke for twenty years, or to suffer abuse as children. For many important questions, an experiment is impossible or unethical.

Researchers then use other tools: **natural experiments**, where some outside event happens to split people into groups; **longitudinal studies**, which follow the same people over time; and **statistical control**, which tries to adjust for known confounds.

Statistical control has a trap. Adjusting for more variables is not always better. A 2018 tutorial by Rohrer explains how drawing a simple causal diagram (arrows showing what you think causes what) tells you which variables to adjust for, and why adjusting for the wrong ones can create bias that was not there before.

In 1965, writing for doctors and epidemiologists (who study disease in whole populations), A. B. Hill set out a list of **viewpoints** for judging whether an association is likely to be causal when you cannot experiment.

```study
{"who": "Hill", "year": "1965", "title": "The environment and disease: association or causation? Proceedings of the Royal Society of Medicine, 58(5), 295-300", "method": "A conceptual article from epidemiology, the study of disease in populations, on how to judge whether an observed association reflects cause.", "sample": "None. It is a set of guidelines.", "result": "Nine viewpoints: strength of the association, consistency across studies, specificity, temporality (cause comes before effect), biological gradient (more exposure, more effect), plausibility, coherence with other knowledge, experimental evidence, and analogy.", "status": "not-tested", "statusNote": "These are guidelines for judgement, not a finding to replicate. They remain standard guidance in epidemiology.", "href": "https://doi.org/10.1177/003591576505800503"}
```

Hill's viewpoints are aids to judgement, not a checklist. Passing all nine does not prove cause, and failing one does not disprove it. Temporality at least follows from plain logic: a cause has to come before its effect.

## Putting it together

When you meet a claim that one thing causes another, ask:

1. **Was it an experiment?** Did chance decide who got what? If so, a causal claim is much stronger.
2. **If not, what else could explain it?** Reverse causation, a confound, or chance.
3. **Have you seen the data, or only a number?** Anscombe's quartet is a reminder.
4. **Could grouping change the story?** Simpson's paradox is a reminder of that.

```note What researchers still argue about
**How far can observational data go?** How much causal inference data without an experiment can support, and which methods are best for it, is still debated.

**Ethics versus evidence.** When the experiment that would settle a question is unethical, how confident can anyone be? There is no single agreed answer.

**Careful language.** Researchers debate whether papers draw the line clearly enough between "is associated with" and "causes".
```
