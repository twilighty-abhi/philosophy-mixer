---
title: Why we sleep, and what lack of it does
minutes: 45
summary: Nobody yet knows for certain what sleep is for, but the effects of too little are well measured. This lesson compares the main theories, walks through the key sleep-restriction experiments, and shows how to judge popular claims, using the dispute over a bestselling sleep book as a case study.
---

"Sleep less than six hours a night and you are shortening your life." You have probably seen a headline like that, or heard it on a podcast. Popular books make the same kind of claim, often with striking numbers.

How much of it is solid? This lesson is partly about sleep and partly about a skill you will use for the rest of the course: telling a strong claim from a weak one.

```check
{"id": "hook", "q": "A large study finds that people who report sleeping under six hours die earlier on average. What is the strongest conclusion it supports?", "options": ["Short sleep causes early death", "Short sleep is associated with earlier death, but other factors could explain the link", "Sleeping more will make you live longer"], "answer": 1, "explain": "A study that observes people without assigning them to sleep more or less can show an association, not cause. Illness, stress, work and many other factors could affect both sleep and lifespan. You will see the real numbers later in this lesson."}
```

## What is sleep for?

This is still an open question. Several ideas are taken seriously, and they are not mutually exclusive.

- **Restoration.** Sleep is a time for rest and repair, including clearing away the by-products of the brain's activity.
- **Synaptic homeostasis.** Proposed by Tononi and Cirelli, this says that being awake and learning strengthens synapses across the brain overall. Sleep scales them back down, which saves energy and keeps learning efficient.
- **Memory consolidation.** Sleep, especially slow-wave and REM sleep, helps stabilise and reorganise memories.
- **Adaptive inactivity.** Sleep keeps an animal safe and saves energy at times when being active would not be useful.
- **Waste clearance.** A specific version of restoration, covered below, in which fluid flow through the brain clears waste faster during sleep.

On memory, many studies find better retention after a period of sleep than after the same time spent awake. The research brief describes this as a real but not always large effect, and which sleep stages matter most is still debated. Those review conclusions were not checked for this course.

## Sleep pressure

Whatever sleep is for, the need for it builds up. **Sleep pressure** is the drive to sleep that rises the longer you are awake and falls while you sleep. One chemical signal of it is **adenosine**, which accumulates in the brain during waking. **Caffeine** works by blocking adenosine's receptors, so the pressure signal is muffled, not removed.

Your alertness at any moment depends on sleep pressure combined with your body clock. This is called the **two-process model**, and the next lesson lets you play with it.

## The experiment that measured the cost

The clearest evidence on short sleep comes from experiments that control how much people sleep.

```study
{"who": "Van Dongen and colleagues", "year": "2003", "title": "The cumulative cost of additional wakefulness. Sleep", "method": "Healthy adults lived in a sleep laboratory and were randomly assigned to 4, 6 or 8 hours in bed per night for 14 nights. A separate experiment kept people awake for three nights in a row. Attention and thinking were tested repeatedly.", "sample": "48 healthy adults aged 21 to 38.", "result": "Restriction to 6 hours or less produced deficits on every cognitive task that built up day after day and grew with the size of the restriction. After two weeks, they were as large as after up to 2 nights with no sleep at all. Yet people's ratings of their own sleepiness rose at first and then barely changed, and did not separate the 6-hour and 4-hour groups.", "status": "replicated", "statusNote": "The research brief says similar restriction studies agree, based on general literature that was not checked paper by paper.", "href": "https://doi.org/10.1093/sleep/26.2.117"}
```

The last finding is the important one for daily life. People on 6 hours kept getting worse, but stopped feeling much worse. Your sense of how impaired you are adapts; your actual performance does not.

```myth
Myth: I'm fine on five hours a night.
Fact: In controlled experiments, people restricted to 6 hours or less kept declining over two weeks while their sense of sleepiness levelled off. People are poor judges of their own impairment.
```

## Which abilities suffer most?

Not everything drops by the same amount. Lim and Dinges (2010) pooled the results of 70 articles, covering 147 cognitive tests, on sleep deprivation lasting less than 48 hours.

```study
{"who": "Lim and Dinges", "year": "2010", "title": "A meta-analysis of the impact of short-term sleep deprivation on cognitive variables. Psychological Bulletin", "method": "A meta-analysis combining many experiments that kept people awake for less than 48 hours and tested different mental abilities.", "sample": "70 articles, 147 cognitive tests.", "result": "The biggest effect was on lapses in simple attention: moments when people simply failed to respond (g = -0.776). Accuracy on reasoning tasks was barely affected, a small effect that was not statistically significant (g = -0.125).", "status": "not-tested", "statusNote": "A meta-analysis that pools many studies. Whether it has itself been re-done with newer data was not checked for this course.", "href": "https://doi.org/10.1037/a0018883"}
```

```viz bars
{"title": "How much short-term sleep loss hurts different abilities (Lim and Dinges 2010)", "series": ["Size of the effect (g, shown as a positive number)"], "groups": [{"label": "Lapses in simple attention", "values": [0.78]}, {"label": "Reasoning accuracy", "values": [0.13]}], "unit": "", "max": 1, "caption": "Effect size g measures how far apart two conditions are in standard units. The first effect is large; the second is small and not statistically significant. Both were negative, meaning worse after sleep loss. A tired brain can still reason, but it keeps dropping out of the task for moments at a time."}
```

That pattern, of the tired brain blinking out for a moment, is what a **psychomotor vigilance test** measures: you wait and respond as fast as possible when a counter starts. Try a short version. It is most interesting if you do it once on a good day and once after a short night.

```viz
sleep-vigilance-task
```

## Short sleep and lifespan

Now back to the headline. Cappuccio and colleagues (2010) pooled the large studies that followed people for years.

```study
{"who": "Cappuccio and colleagues", "year": "2010", "title": "Sleep duration and all-cause mortality. Sleep", "method": "A meta-analysis of studies that asked people how long they slept and then followed them for 4 to 25 years.", "sample": "16 studies, 27 cohort samples, 1,382,999 participants and 112,566 deaths.", "result": "Short sleepers had a higher risk of dying during follow-up (relative risk 1.12, 95% CI 1.06 to 1.18), and so did long sleepers (1.30, 1.22 to 1.38).", "status": "mixed", "statusNote": "Large and consistent, but observational: sleep was self-reported, usually once. Illness can cause long sleep, and many other factors could explain the links.", "href": "https://doi.org/10.1093/sleep/33.5.585"}
```

```viz
sleep-mortality-risk
```

Two things stand out. First, long sleep shows a larger association with death than short sleep, which no "sleep more" headline mentions. That is a clue that illness may be causing long sleep, not the other way round. Second, a relative risk of 1.12 means about 12% higher risk than the reference group, not "dying early" in any dramatic sense, and even that may not be caused by sleep.

```check
{"id": "mortality", "q": "Why does the finding that long sleepers also die earlier make a causal story harder to believe?", "options": ["It shows the studies were badly run", "It suggests that poor health may be causing unusual sleep, rather than sleep causing poor health", "It proves that sleep has no effect on health"], "answer": 1, "explain": "If people who are already ill tend to sleep longer, then long sleep would predict death without causing it. The same kind of reverse causation and confounding could affect the short-sleep finding too. It does not prove sleep is harmless; it shows this kind of data cannot settle cause."}
```

## How much is enough?

Two expert panels have given recommendations. A joint panel of the American Academy of Sleep Medicine and the Sleep Research Society (Watson and colleagues 2015) recommends **7 or more hours** a night for adults. The National Sleep Foundation's 18-member panel (Hirshkowitz and colleagues 2015) recommends 7 to 9 hours for young adults and adults, 7 to 8 for older adults and 8 to 10 for teenagers, and says needs vary from person to person.

These are consensus judgements by experts using a structured consensus method, not results of experiments. Evidence for exact thresholds is limited.

```myth
Myth: Eight hours is a magic number.
Fact: Expert panels give ranges, such as 7 to 9 hours for adults, and say needs vary between people. No experiment shows that exactly eight is right for everyone.
```

## Does sleep wash the brain?

In 2013 Xie and colleagues reported that in mice, natural sleep or anaesthesia went with a 60% increase in the space between brain cells, and faster clearance of a protein called beta-amyloid. The idea of a brain-wide fluid system clearing waste during sleep, the **glymphatic** hypothesis, became very popular.

It is now contested. A 2024 mouse study by Miao and colleagues reported the opposite: clearance was reduced by about 30% during sleep and about 50% under anaesthesia, according to summaries of that paper. That study has itself been criticised. Both are mouse studies, and whether either applies to humans is not established.

```myth
Myth: Sleep flushes all the toxins out of your brain.
Fact: This comes mainly from mouse research, and newer mouse studies disagree about whether clearance even speeds up during sleep. It is an interesting hypothesis, not an established fact about humans.
```

## A case study in judging claims: Why We Sleep

Matthew Walker's 2017 book *Why We Sleep* became a bestseller. In 2019 an independent writer, Alexey Guzey, published a long online critique, not peer reviewed, arguing that the book contained many errors. Walker published a reply to readers' questions later that year.

Reading the two side by side is instructive. In his reply, Walker accepted several points, including that:

- a "sleep loss epidemic" quote had been wrongly attributed to the World Health Organization;
- several percentages in the book were impossible as stated, because they exceeded 100% where that cannot happen;
- a graph of sleep and sports injuries had left out one group, the 5-hour sleepers;
- short sleep is not linked to all cancers, as the book had implied;
- a figure for how many depressed patients improve after sleep deprivation needed revising;
- evidence from fatal familial insomnia, a rare disease, was "arguably inconclusive" as proof that sleep loss kills.

He disputed other points, including the critique of his claims about short sleep and mortality and about drowsy driving.

Separately, in 2020 the journal *Neuron* retracted a 2019 essay by Walker because it duplicated paragraphs from an earlier article of his in *The Lancet*. The retraction was about duplication, not about the book's science.

Where does that leave things? The core message that chronic short sleep impairs performance is well supported, by Van Dongen's experiment and Lim and Dinges's meta-analysis. Many of the book's specific figures and strongest health claims were overstated or wrong. A popular book can be right in spirit and unreliable in detail. Treat it as a starting point, and check the claims that matter against primary research.

```note What researchers still argue about
**The glymphatic system.** Do the mouse findings hold up, and do they apply to people? Studies currently point in opposite directions.

**Sleep and memory.** The overall benefit is supported, but which sleep stages do what is still debated.

**Cause or symptom?** Does short sleep cause disease, or does disease, stress and circumstance cause short sleep? Observational data cannot separate these, and long experiments on people are hard to run.

**Catching up.** Whether extra sleep at weekends makes up for short nights is not clear; the research brief describes the evidence as limited and mixed.
```
