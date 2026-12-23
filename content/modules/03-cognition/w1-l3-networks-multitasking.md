---
title: Attention networks, multitasking and distraction
minutes: 40
summary: Attention is not one thing but several linked systems. This lesson looks at how they are measured, what happens when two tasks compete for them, and how weak the evidence really is that heavy media multitasking harms attention.
---

Plenty of people describe themselves as good multitaskers. They answer messages during meetings, take calls while driving, and keep a video running while they study. Maybe some people really can do two demanding things at once without paying for it.

Here is a real test of that idea. Researchers put 200 people in a driving simulator and, at the same time, gave them a demanding listening and memory task. Make a guess.

```check
{"id": "hook", "q": "Out of 200 people doing a driving simulation and a demanding listening task at the same time, how many showed no drop in performance on either task?", "options": ["About half", "About one in five", "About 1 in 40"], "answer": 2, "explain": "About 2.5%, or 1 in 40. The researchers called them supertaskers. Almost everyone else got worse at one or both tasks when doing them together."}
```

## Attention has parts

In the last two lessons, attention looked like one filter or one spotlight. A more modern view breaks it into parts.

The idea began with work by Posner on cueing. Attention can be pointed at a location before a target appears there. A cue that correctly predicts where the target will be speeds up responses, and a misleading cue slows them down. Turning attention towards a location like this is called **orienting**. (The original 1980 paper was not checked in detail for this course, and no replication of it was read, so treat the specifics with some caution.)

Posner and Petersen later proposed that attention is made of three partly separate systems, or **networks**:

- **Alerting**: getting ready and staying ready. A warning that something is about to happen.
- **Orienting**: selecting where to look or listen.
- **Executive control**: sorting out conflict when two responses compete, such as when part of what you see says "left" and part says "right".

The framework has been updated since its first version, most recently in a 2012 review by Petersen and Posner.

## Measuring the three networks

To measure each network, Fan and colleagues built the **Attention Network Test** (ANT), a task of about 30 minutes. You see a row of arrows and judge which way the middle one points. The arrows on either side, called **flankers**, either agree with it or disagree. Cues before the arrows vary what you know in advance: sometimes nothing, sometimes a general warning, sometimes a hint about where the arrows will appear.

Each network gets a score from the difference between two average reaction times. In the short version below, a star is the cue, and the scores work like this:

- **Alerting** = time with no warning minus time with a central warning.
- **Orienting** = time with a central warning minus time with a warning at the right place.
- **Executive control** = time when flankers disagree minus time when they agree.

Try a short version. It takes about two minutes.

```viz
attention-network-mini-ant
```

```study
{"who": "Fan, McCandliss, Sommer, Raz and Posner", "year": "2002", "title": "Testing the efficiency and independence of attentional networks. Journal of Cognitive Neuroscience, 14", "method": "The Attention Network Test: people judged the direction of a central arrow among flanking arrows, after different kinds of warning cue. Reaction time differences gave a score for each network.", "sample": "40 adults.", "result": "The three scores were reported as reliable and not correlated with each other, as the three-network view predicts, though the networks interact.", "status": "mixed", "statusNote": "The test is widely used. But a pooled analysis of 15 studies (N = 1,129) found low reliability for the alerting (r = .20) and orienting (r = .32) scores and moderate to high reliability only for executive control (r = .65).", "href": "https://doi.org/10.1162/089892902317361886"}
```

That reliability result matters if you got odd scores above. **Reliability** here means how well the test agrees with itself: if you split someone's trials in half, do the two halves give the same score? A value near 1 means very consistent; near 0 means mostly noise. With r = .20, an individual's alerting score says very little about them. The executive control score is much more trustworthy. So the test is useful for comparing groups, and much weaker for judging one person.

```myth
Myth: Attention is one single ability that you either have a lot of or a little of.
Fact: It is better thought of as several linked functions, such as staying alert, choosing where to focus and resolving conflict, which can be measured separately, though not all equally well.
```

## The cost of doing two things at once

When two tasks need the same limited resources, performance on one or both drops. This is the **dual-task cost**. Even when you feel you are doing both at once, you are often switching rapidly between them, and each switch costs time and errors, even when it feels instant.

Try it. Run block 1 first, then block 2, and compare.

```viz
attention-dual-task-cost
```

If block 2 went worse, notice what kind of worse. Perhaps you missed a red light while you were working out a sum, or you braked late because you had to finish a thought first. That is the switching cost in action: the sums and the light both needed your attention, which had to be shared or switched between them. It probably did not feel like a gap while it was happening, which is exactly why people overrate their multitasking.

The most important real-world test of this idea is driving.

```study
{"who": "Strayer and Johnston", "year": "2001", "title": "Driven to distraction: dual-task studies of simulated driving and conversing on a cellular telephone. Psychological Science, 12(6)", "method": "People did a simulated driving task that included responding to traffic signals, either alone or while talking on a phone (handheld or hands-free), listening to the radio, or listening to a book on tape.", "sample": "Not stated in the sources used for this course.", "result": "Phone conversation doubled the rate of missed signals and slowed reactions. Handheld and hands-free phones did about equally badly. Listening to the radio or a book on tape did not cause this.", "status": "replicated", "statusNote": "The pattern is consistent with a large later research literature, though no single named replication was checked for this course.", "href": "https://doi.org/10.1111/1467-9280.00386"}
```

Look at the two comparisons in that study. Hands-free was no better than handheld, so the problem is not your hand. And listening to the radio did no harm, so the problem is not sound in your ears. Strayer and Johnston argued that the cost comes from the conversation itself: an engaging exchange with someone pulls attention away from the road.

```check
{"id": "handsfree", "q": "Why did Strayer and Johnston conclude that the danger of phoning while driving is mainly about attention, not about holding the phone?", "options": ["Hands-free phones impaired driving about as much as handheld ones, while listening to the radio did not", "Drivers who held their phones crashed more often", "Hands-free phones were found to be completely safe"], "answer": 0, "explain": "If holding the phone were the problem, hands-free should have helped. It did not. And passive listening was harmless, which points to the demands of taking part in a conversation."}
```

```myth
Myth: Hands-free calling while driving is safe.
Fact: In the 2001 simulator study, hands-free conversation impaired responses to traffic signals about as much as handheld conversation did.
```

## Supertaskers

Back to the question at the start.

```study
{"who": "Watson and Strayer", "year": "2010", "title": "Supertaskers: profiles in extraordinary multitasking ability. Psychonomic Bulletin and Review, 17", "method": "People did a driving simulation and a demanding auditory task, alone and together.", "sample": "200 people.", "result": "About 2.5% showed no drop in performance when doing both at once.", "status": "not-tested", "statusNote": "No exact repeat of this study was found for this course, so how general the result is remains an open question.", "href": "https://doi.org/10.3758/PBR.17.4.479"}
```

So genuine multitaskers may exist, but they are rare. With odds of about 1 in 40, assuming you are one of them is a poor bet, and most people who believe they multitask well are likely switching quickly between tasks.

## Does heavy media multitasking damage attention?

A separate question is whether people who habitually juggle several media streams (messages, video, music, browsing) end up with weaker attention.

```study
{"who": "Ophir, Nass and Wagner", "year": "2009", "title": "Cognitive control in media multitaskers. Proceedings of the National Academy of Sciences, 106(37)", "method": "People who reported heavy or light media multitasking were compared on laboratory tasks of filtering distraction and switching tasks.", "sample": "Not stated in the sources used for this course.", "result": "Heavy media multitaskers did worse at filtering out distraction and at switching between tasks.", "status": "mixed", "statusNote": "Later replications were weak: in two replication studies, only 5 of 14 tests reached significance in the original direction (Wiradhany and Nieuwenstein 2017).", "href": "https://doi.org/10.1073/pnas.0903620106"}
```

This finding got a lot of attention. The follow-up work is less exciting. Wiradhany and Nieuwenstein ran two replication studies, with 14 tests in total and reasonable power to detect the effect (average power 0.81). Only 5 of the 14 tests came out significant in the original direction, and just 2 survived a stricter Bayesian test. They also pooled 39 effect sizes: the overall link was weak, and it stopped being significant once they corrected for the tendency of small studies to report bigger effects.

A wider review by Uncapher and Wagner in 2018 concluded that, on balance, heavier media multitaskers seem to do somewhat worse on sustained attention. But they also noted that many studies find no difference, and that no one knows which way the cause runs.

That last point is the key one. All of this work is **correlational**: it compares people who already multitask a lot with people who do not. Maybe multitasking weakens attention. Or maybe people who are easily distracted are drawn to multitasking in the first place. A correlation cannot tell those apart.

```myth
Myth: Media multitasking has been shown to damage your brain.
Fact: The evidence is correlational and the link is weak, and it may run the other way: distractible people may simply multitask more.
```

## What to take from this

Three points stand on firm ground. Attention has separable parts, and the one for resolving conflict is the easiest to measure reliably. Doing two demanding things at once has a cost for nearly everyone. And conversation while driving is risky whether or not your hands are free.

One point does not. The idea that habitual multitasking permanently damages attention is not well supported yet. The fair summary is "possibly a small link, cause unknown".

```note What researchers still argue about
**Are the networks really separate?** And are ANT difference scores reliable enough to measure individuals, given the low reliability of the alerting and orienting scores?

**Does habitual multitasking cause poorer attention?** Longitudinal and experimental studies, which could answer the question of cause, are limited.

**How general is the supertasker finding?** It comes from one study of 200 people.
```
