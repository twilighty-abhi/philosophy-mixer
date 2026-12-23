---
title: p-values, effect sizes and confidence intervals
minutes: 45
summary: What a significance test does and does not tell you, why "how big?" matters more than "is it significant?", and why small studies give noisy, often exaggerated results. These three ideas let you read the Results section of almost any psychology paper.
---

A study reports "p = .03". A news site explains it as "there is only a 3% chance the result is a fluke".

Another study, with 40,000 people, finds a "highly significant" effect of some habit on well-being. When you look closer, the effect is so small that nobody would ever notice it in their own life.

```check
{"id": "hook", "q": "Is the news site's reading of p = .03 correct?", "options": ["Yes: p is the chance the result is a fluke", "No: p is the chance of data at least this extreme if there were really no effect", "Yes, but only if the sample was large"], "answer": 1, "explain": "No. A p-value assumes there is no effect, then asks how surprising the data would be. It is not the probability that the result is a fluke, and it says nothing about how big the effect is."}
```

Both stories show the same problem. A p-value answers a narrow question, and people read it as if it answered a much bigger one. This lesson gives you three tools to fix that.

## Why we need statistics at all

Imagine you test a new study method on two groups of 20 people. One group scores an average of 72, the other 69. Did the method work?

Maybe. But two groups will almost always differ a little, by luck alone, even if nothing is going on. Some people slept badly; some found the questions easier. Every **sample** (the people you actually tested) is a noisy snapshot of the **population** you care about.

Statistics asks one central question: how surprising would these data be if only luck were at work?

## The null hypothesis and the p-value

The **null hypothesis** is the default claim that there is no effect: no difference between the groups, no relationship between the measures.

A **significance test** assumes, for the sake of argument, that the null is true. Then it asks: if it were, how often would we see data at least as extreme as ours?

That probability is the **p-value**. A small p-value, conventionally below .05, means: *these data would be unusual if the null hypothesis, and all the other assumptions of the test, were true.* When p is below that line, researchers call the result **statistically significant**.

Now the part almost everybody gets wrong. A p-value does **not** tell you:

- the probability that the null hypothesis is true;
- the probability that the result is a fluke;
- how big or important the effect is.

In 2016 the American Statistical Association published a statement setting out these limits. Among its points: p-values do not measure the probability that a hypothesis is true, and a p-value below a threshold should not be the only basis for a conclusion.

```myth
Myth: p = .03 means there is a 3% chance the result is due to chance.
Fact: p = .03 means that, if there were no real effect, data this extreme would turn up about 3% of the time. That is a statement about the data assuming no effect, not about the chance that the effect is real.
```

## Effect size: how big is it?

The second tool answers the question the p-value cannot: how big is the difference?

An **effect size** measures the size of a difference or relationship in a unit that does not depend on how many people were tested. Two are used constantly in psychology.

**Cohen's d** is the difference between two group averages, measured in **standard deviations**. A standard deviation is a measure of how spread out the scores are. So d = 0.5 means the two group averages are half a standard deviation apart.

**r**, the **correlation coefficient**, measures how closely two things move together, from -1 (perfectly opposite) through 0 (no relationship) to 1 (perfectly together). You will meet it properly in the next lesson.

What does a d of 0.5 look like in real people? Drag the slider below. Notice how much the two groups still overlap, even for effects that researchers call large.

```viz
effect-size-overlap
```

The read-outs in that visual are calculated from a standard mathematical model, which assumes both groups' scores follow a bell curve with the same spread.

How should you label an effect size? You will often see d = 0.2 called small, 0.5 medium and 0.8 large, labels credited to the statistician Jacob Cohen. This course has not been able to check those labels against his paper directly, so treat them as rough, widely used conventions, not rules.

For correlations, psychologists have tried a more grounded approach: compare against effects actually found. Funder and Ozer (2019) suggest r = .10 is small, .20 medium, .30 large, and .40 or more very large and probably an overestimate. They also argue that an r as small as .05 can matter when its effect adds up over time. They report that an earlier study by Gignac and Szodorai, which collected 708 correlations from meta-analyses, found the typical one was around r = .19. That last figure comes to the course secondhand, so hold it loosely.

```myth
Myth: Significant means big or important.
Fact: "Significant" only means the data would be unusual if there were no effect. With 40,000 people, even a tiny effect will be significant. Always look for the effect size.
```

## Confidence intervals: how sure are we?

The third tool is the **confidence interval**, or CI. It is a range computed from the data, by a method built so that if you repeated the study many times, 95% of the intervals it produced would contain the true value.

In practice, read a 95% CI as a **plausible range for the effect**. It also shows how precise the estimate is. "d = 0.40, 95% CI from 0.35 to 0.45" is a precise estimate. "d = 0.40, 95% CI from -0.10 to 0.90" says the effect could be anywhere from slightly negative to large: you have learned very little.

The psychologist Geoff Cumming argues that research should report effect sizes with confidence intervals, an approach he calls "the new statistics", rather than relying on p-values alone.

Confidence intervals are misread too. The 95% describes the long-run behaviour of the *method*, not one particular interval. And a narrower interval does not always mean the true value is closer.

```study
{"who": "Hoekstra, Morey, Rouder and Wagenmakers", "year": "2014", "title": "Robust misinterpretation of confidence intervals. Psychonomic Bulletin and Review, 21", "method": "People were shown a confidence interval and asked whether each of six statements about it was true. All six statements were false.", "sample": "120 psychology researchers and 442 students.", "result": "On average, people endorsed more than three of the six false statements. Researchers did hardly better than students, and self-rated statistics experience did not help.", "status": "not-tested", "statusNote": "The brief records no replication of this study.", "href": "https://doi.org/10.3758/s13423-013-0572-3"}
```

## Run the experiment many times

The simulator below runs the same experiment again and again. You set the true effect and the number of people per group. Each row is one simulated study: the dot is its estimate of the effect, the line is its 95% confidence interval.

Try this sequence:

1. Set the true effect to 0 and run 100 studies. About 5% still come out "significant". These are **false positives**.
2. Set the true effect to 0.5 and the group size to 20. Watch the p-values jump around from study to study, for the *same* true effect.
3. Look at the average estimate among only the significant studies. Compare it with the true effect.

```viz
p-value-simulator
```

That last comparison shows something important. **Statistical power** is the probability that a study detects a real effect of a given size. With small groups, power is low. A low-powered study often misses a real effect. And when it does reach significance, it is usually because luck pushed the estimate upward. So the significant results from small studies tend to **overestimate** the true effect. This is sometimes called the **winner's curse**.

```study
{"who": "Button and colleagues", "year": "2013", "title": "Power failure. Nature Reviews Neuroscience, 14", "method": "Took 49 meta-analyses and estimated each original study's power to detect the effect size the meta-analysis found.", "sample": "730 primary studies in 49 meta-analyses published in 2011.", "result": "Median power was 21% (18% after leaving out seven outlying neurology meta-analyses). Most studies had a small chance of detecting the effects they were looking for.", "status": "mixed", "statusNote": "An estimate, not a direct measurement: power was judged against pooled effects that may themselves be inflated. A 2017 reanalysis (Nord and colleagues) found that power varies widely, with many studies adequately powered, so the single median hides a lot of variation.", "href": "https://doi.org/10.1038/nrn3475"}
```

A median power of 21% means that, for a typical study in that set, a real effect of the expected size would be detected only about one time in five.

```check
{"id": "power", "q": "A small study (15 people per group) finds a significant effect of d = 0.9. What is the most sensible reading?", "options": ["The true effect is probably about 0.9", "The true effect is probably smaller than 0.9: small studies that reach significance tend to overestimate", "The effect cannot be real, because the study was small"], "answer": 1, "explain": "With small groups, only estimates pushed up by luck clear the significance bar, so significant results overestimate on average. The effect may well be real, but its true size is probably smaller."}
```

## Not significant is not zero

Two more traps.

First, a p-value above .05 does not show that there is no effect. Often it only shows there was too little data. Statisticians put it as: absence of evidence is not evidence of absence.

```myth
Myth: p > .05 means there is no effect.
Fact: It means the study could not rule out "no effect". The true effect could still be meaningful, and a wide confidence interval would show that.
```

Second, "significant in group A, not significant in group B" does not mean A and B differ. Suppose a method gives p = .04 for women and p = .07 for men. It is tempting to say the method works for women but not men. But to claim a difference between the groups, you must test that difference directly, and it may well not be significant. Gelman and Stern (2006) put it memorably: the difference between "significant" and "not significant" is not itself statistically significant.

```study
{"who": "Nieuwenhuis, Forstmann and Wagenmakers", "year": "2011", "title": "Nature Neuroscience, volume 14", "method": "Reviewed published articles in five top journals, looking for papers that compared two effects and checking which test they used.", "sample": "513 articles, of which 157 compared two effects.", "result": "78 used the correct test of the difference; 79 used the incorrect 'one significant, one not' reasoning.", "status": "not-tested", "statusNote": "A single review of the literature; the brief records no repeat of it.", "href": "https://doi.org/10.1038/nn.2886"}
```

About half of the papers that needed the correct test did not use it, in leading journals.

## The habit to take away

For any result you read, in a paper or in the news, ask for four things:

1. **The effect size.** How big is it?
2. **A confidence interval.** How precise is that estimate?
3. **The sample size.** Was the study big enough to be trusted?
4. **Whether the analysis was planned.** The lesson after next shows why this matters so much.

A p-value on its own answers none of these.

```note What researchers still argue about
**Should "significance" be retired?** In 2019, Amrhein, Greenland and McShane called in Nature for dropping the split into significant and not significant. Others argue that thresholds, used properly, protect researchers from fooling themselves.

**Frequentist or Bayesian?** Everything in this lesson belongs to the frequentist approach. Bayesian methods instead report how the data should shift your belief. They avoid some p-value pitfalls but bring choices of their own. Gerd Gigerenzer (2004) criticised the way statistics is often taught as a single ritual that mixes incompatible ideas.

**What counts as a meaningful effect?** It depends on context. A small effect can matter when it applies to millions of people, while a small laboratory effect may be too fragile to matter outside the lab.
```
