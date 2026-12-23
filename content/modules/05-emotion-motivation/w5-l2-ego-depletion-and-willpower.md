---
title: Ego depletion and the willpower debate
minutes: 40
summary: For years, psychology taught that willpower is a limited fuel that runs down with use. This lesson follows that idea from its famous radish experiment through hundreds of follow-ups to the large replications that found little or no effect, and asks what is left.
---

It has been a long day. You skipped the cake at the office, bit your tongue in a tense meeting, and made yourself go to the gym. At ten at night you open the biscuit tin and eat half of it.

It feels obvious what happened. You used up your willpower, and there was none left.

```check
{"id": "hook", "q": "A famous theory says self-control runs on a limited fuel that gets used up, so resisting one temptation makes you worse at resisting the next. How well has this held up in large, carefully run replications?", "options": ["Very well: it is one of psychology's most solid findings", "Moderately: the effect is smaller than first thought but clearly real", "Poorly: the largest preregistered replications found an effect close to zero"], "answer": 2, "explain": "The largest tests, run across 23 and then 36 laboratories with thousands of people, found effects close to zero. It is one of the best-known cases of a famous finding that did not survive replication, as this lesson explains."}
```

## The strength model

In 1998, Baumeister and colleagues proposed what became known as the **strength model** of self-control. The idea: every act of self-control, whether resisting a snack, holding back an emotion or forcing yourself to concentrate, draws on one shared, limited resource. Use some of it, and there is less left for whatever comes next, a bit like a muscle that tires.

The temporary state of reduced self-control after using it was called **ego depletion**.

The most famous experiment was vivid.

```study
{"who": "Baumeister, Bratslavsky, Muraven and Tice", "year": "1998", "title": "Ego depletion: is the active self a limited resource? Journal of Personality and Social Psychology, 74(5), 1252-1265", "method": "In experiment 1, some participants had to eat radishes while chocolates sat in front of them, resisting the chocolate. A comparison group did not have to exert self-control over eating. Everyone then worked on a puzzle that could not be solved. The measure was how long they kept trying.", "sample": "67 introductory psychology students in experiment 1 (31 men, 36 women). The paper's other three experiments used 84, 39 and 30 students.", "result": "The people who had resisted the chocolate gave up on the puzzle sooner than those who had not had to exercise self-control over eating.", "status": "failed", "statusNote": "Large preregistered replications (2016 and 2021) found little or no depletion effect, though they used different tasks from the radish study. The course's replication file rates ego depletion as failed.", "href": "https://doi.org/10.1037/0022-3514.74.5.1252"}
```

Look at the sample sizes. Sixty-seven people split across conditions, and as few as 30 in another experiment. That was normal at the time. It is small by modern standards, and small studies can produce striking results by chance.

Other experiments in the paper used different tasks, involving choice, emotion suppression and passivity. Hundreds of follow-up studies then used many different tasks: naming the ink colour of colour words, crossing out letters by rule, trying not to think of something. The idea spread into popular books, including *Willpower* by Baumeister and Tierney in 2011, written before the large replications.

## Hundreds of studies, then doubt

By 2010 there were enough studies to pool. Hagger and colleagues combined 83 of them.

```study
{"who": "Hagger, Wood, Stiff and Chatzisarantis", "year": "2010", "title": "Ego depletion and the strength model of self-control: a meta-analysis. Psychological Bulletin, 136(4), 495-525", "method": "A meta-analysis pooling published experiments that used one self-control task followed by another.", "sample": "83 studies.", "result": "A significant effect of depletion on later self-control performance, later described as medium-sized. The size depended on things like how long the first task lasted and how complex the second was. Incentives and glucose were reported to improve self-control in depleted people.", "status": "disputed", "statusNote": "Later analyses raised concerns that published studies over-represented positive results (publication bias), which can inflate a pooled effect.", "href": "https://doi.org/10.1037/a0019486"}
```

That looked like strong support. But a meta-analysis can only pool what gets published, and studies that find nothing are less likely to be published. This is called **publication bias**. If the file drawers are full of null results, a pooled average of the published ones will be too big.

In 2015, Carter, Kofler, Forster and McCullough ran a series of focused meta-analytic tests designed to deal with the limits of earlier reviews. They concluded there was very little evidence for a real depletion effect with the typical laboratory methods. How best to correct for bias in meta-analyses is itself debated, so this did not settle the matter on its own.

## The big tests

The way to cut through an argument about published studies is to run a new study that cannot be selectively published. That is what a **preregistered** study does: the researchers publicly commit to their method and analysis before collecting any data, so the result counts whatever it turns out to be. A **multi-lab** study runs the same protocol in many laboratories at once, which gives a large sample and shows whether the effect survives in different hands.

In 2016, Hagger and colleagues ran a preregistered replication of one depletion protocol across 23 laboratories, with 2,141 participants. The effect size was *d* = 0.04, with a 95% interval from -0.07 to 0.15. (*d* is a standard measure of how big a difference is; 0 means no difference. The interval is the range of values the data are compatible with.) That interval includes zero, so the result is consistent with no effect at all.

Defenders of the theory, including its original authors, argued that the replication task did not capture the real phenomenon. In 2021, Vohs and colleagues ran an even larger project with two different procedures.

```study
{"who": "Vohs and colleagues", "year": "2021", "title": "A multisite preregistered paradigmatic test of the ego-depletion effect. Psychological Science, 32(10), 1566-1581", "method": "A preregistered test in 36 laboratories using two different depletion procedures, with analysis plans fixed in advance.", "sample": "3,531 participants.", "result": "No significant effect in the preregistered analyses (d = 0.06). A Bayesian analysis found the data about four times more likely if there were no effect than if there were one. An exploratory analysis of everyone, ignoring the exclusion rules, found a small significant effect (d = 0.08), but there the Bayesian evidence was about even.", "status": "failed", "statusNote": "This status describes the ego depletion effect. This study, like Hagger and colleagues in 2016, failed to find it in its planned analyses.", "href": "https://doi.org/10.1177/0956797621989733"}
```

Step through the evidence in order below. Watch the sample sizes grow and the effect shrink towards zero.

```viz
ego-depletion-evidence-timeline
```

```myth
Myth: Ego depletion is proven science.
Fact: It was widely taught as fact, but two large preregistered replications, with 2,141 and 3,531 participants, found effects close to zero.
```

```check
{"id": "prereg", "q": "Why is a preregistered multi-lab replication more convincing than the 1998 radish experiment?", "options": ["Because newer studies are always right", "Because it uses a much larger sample and fixes its method and analysis in advance, so the result counts whatever it shows", "Because it used the exact same radishes"], "answer": 1, "explain": "A large sample reduces the role of chance, and preregistration removes the freedom to choose analyses or skip publishing after seeing the data. Newer is not automatically better; the design is what matters."}
```

## What this story teaches about science

It is worth pausing on how this happened, because it will not be the last time you meet a famous finding that shrinks.

No one needs to have cheated for a field to end up believing in an effect that is not there. Small studies produce noisy results. The striking ones get published, the flat ones stay in drawers, and a meta-analysis of what got published then looks convincing. Each step is ordinary. Together they can build a large body of literature on very little.

The fix is also ordinary: fix the plan in advance, use many people, and publish whatever comes out. When that was done for ego depletion, the effect all but disappeared.

## What about sugar?

The strength model picked up a fuel story. Gailliot and colleagues (2007) reported that self-control tasks lowered blood glucose and that a sugary drink removed the impairment. "Willpower runs on sugar" became popular advice.

It has not held up. Vadillo, Gold and Osman (2016) analysed the experiments testing the glucose idea with a method called p-curve, which checks whether a set of published results looks like a real effect or like selective reporting. They found signs of possible publication or reporting bias and weak evidence, and advised researchers and policymakers not to draw conclusions about glucose and self-control. A 2018 reanalysis of a separate large dataset (Many Labs 3, more than 2,000 participants) found no evidence that a colour-word depleting task reduced later persistence on anagrams.

```myth
Myth: A sugary drink restores your willpower.
Fact: The glucose account lost support once bias in the published studies was examined. There is no good evidence that sugar tops up self-control.
```

## What survives

If willpower is not a fuel tank, why does that evening biscuit feel so familiar?

One alternative is a **process model** from Inzlicht and Schmeichel (2012). It suggests that after effort, nothing runs out. Instead, your motivation and attention shift: away from effortful goals and towards rewards and things you want to do. You *can* keep going, but you care less about doing so. This reframing has been influential, but direct evidence for it is limited.

It is also clear that people feel mentally tired, and that motivation goes up and down. In the 2021 study, exploratory tests hinted that any effect might be larger in people who reported feeling more fatigued. Exploratory hints like this need their own preregistered test before anyone relies on them.

What is not supported is a single, general-purpose resource that drains with every small act of self-control and explains performance drops afterwards.

```myth
Myth: If ego depletion is false, self-control does not matter.
Fact: Self-control still matters for many outcomes. What is in doubt is one explanation of why it sometimes fails, not the importance of self-control itself.
```

The practical lesson ties back to habits. If willpower is not a reliable tank you can top up, it makes even more sense to rely on it less: set up your surroundings and plans so that fewer battles need fighting. That is the subject of the next lesson.

```note What researchers still argue about
**Were the replications testing the right thing?** Some original researchers argue that the effect depends on the specific tasks, and that the replication protocols did not deplete people enough. The 2021 study used two different procedures and still found little.

**Is there a small real effect?** It is possible that a small effect tied to fatigue or motivation exists, below what these studies could reliably detect.

**Do beliefs about willpower matter?** Some work says people's beliefs about willpower change the effect; other work does not. In the 2021 study's exploratory tests, willpower beliefs did not change the result. The question is not settled.
```
