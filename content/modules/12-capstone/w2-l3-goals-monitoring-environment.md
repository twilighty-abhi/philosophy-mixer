---
title: Goals, monitoring, environment and keeping it up
minutes: 45
summary: Specific goals, written-down tracking and a well-arranged environment all have good evidence behind them; the much-hyped "nudge" has a real but disputed effect size. This lesson weighs that evidence and ends with a one-page change plan of your own.
---

A friend buys a smartwatch that counts steps, and for a month she walks noticeably more. Then the numbers stop being interesting, and she drifts back to where she was.

What did the work in that first month? The watch itself, the number on it, the goal she set, or just the novelty?

```check
{"id": "hook", "q": "Which part of the smartwatch is the research in this lesson most confident helps people reach a goal?", "options": ["The novelty of a new gadget", "The act of recording and seeing progress", "The brand of the device"], "answer": 1, "explain": "Recording progress. A meta-analysis of 138 studies found that interventions which raised progress monitoring improved goal attainment, especially when the record was physical or shared. Novelty is real too, but it fades, which is why keeping it up is its own problem."}
```

This is the last lesson on behaviour change. It covers four supports, goals, monitoring, environment and nudges, then the separate problem of keeping change going. It ends with you building a plan.

## Goals that work

**Goal-setting theory** grew out of decades of research, mostly on work tasks. Locke and Latham summarised it in 2002, after 35 years of studies.

```study
{"who": "Locke and Latham", "year": "2002", "title": "Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. American Psychologist, 57(9), 705-717", "method": "A review of decades of goal-setting research, mostly on work and task performance.", "sample": "Not applicable: a review of many studies.", "result": "Specific, difficult but achievable goals lead to better performance than vague \"do your best\" goals, provided people are committed to the goal, get feedback, and have the ability to do the task.", "status": "replicated", "statusNote": "Replicated for task performance across many studies, according to the review itself. It was not independently re-checked for this course, and only the citation could be confirmed.", "href": "https://doi.org/10.1037/0003-066X.57.9.705"}
```

Notice the conditions: **commitment**, **feedback** and **ability**. A hard goal you do not care about, or cannot do, or never get feedback on, does not help. And the theory is strongest for work and task performance. How well it fits lifelong health habits is less clear.

So "get fitter" becomes "walk 8,000 steps on at least five days a week", which is specific, a stretch, and checkable.

## Watching your progress

Feedback needs a record. Harkin and colleagues pooled the experiments that tested this.

```study
{"who": "Harkin and colleagues", "year": "2016", "title": "Does monitoring goal progress promote goal attainment? A meta-analysis of the experimental evidence. Psychological Bulletin, 142(2), 198-229", "method": "A meta-analysis of experiments that tried to increase how often people monitored their progress towards a goal.", "sample": "138 studies, 19,951 participants.", "result": "The interventions raised monitoring a lot (d = 1.98) and improved goal attainment by a small-to-medium amount (d = 0.40, 95% confidence interval 0.32 to 0.48). Effects were larger when progress was physically recorded and when it was reported to other people.", "status": "replicated", "statusNote": "A large meta-analysis of experiments. Its checks for publication bias were not re-examined for this course.", "href": "https://doi.org/10.1037/bul0000025"}
```

You have seen this shape before. Last lesson's intention gap went from d = 0.66 to d = 0.36. Here monitoring jumped by d = 1.98, but goal attainment rose by only d = 0.40. Tracking is not magic. It still helps, and two details make it help more:

- **Write it down.** A tick on a paper calendar, a note in a diary or an app log beats keeping count in your head.
- **Share it.** Reporting your progress to someone else made monitoring more effective.

```myth
Myth: Telling people about your goals always backfires.
Fact: In the monitoring meta-analysis, reporting progress to others made monitoring more effective. Whether announcing a vague intention before you start has the opposite effect is a separate, contested question that this course could not verify.
```

One caution. For most people monitoring helps. For some people, such as those with eating disorders or compulsive tendencies, close tracking can do harm.

## Designing your surroundings

The COM-B model from lesson 1 of this week said behaviour needs **opportunity**, and lesson 2 showed that habits are triggered by **cues**. Put those together and you get **environment design**: change the cues, the effort and the defaults around you, so the behaviour needs less motivation.

- Put the fruit in sight and the biscuits in a high cupboard.
- Delete the app you lose evenings to, or move it off your home screen.
- Lay out your running shoes the night before.

Each one makes the wanted behaviour a little easier, or the unwanted one a little harder, without asking you to try harder.

This is also the lever the habit research points to for bad habits. Last lesson showed that a habit fires in its usual context whether or not you still want the outcome. You cannot argue a habit out of firing, but you can remove its cue. If the phone is charging in another room, the first-thing-in-the-morning check has nothing to start it.

## Nudges, and the fight over their size

Governments and companies use the same idea on a large scale. A **nudge** is a change to how choices are presented that steers people without banning options or heavily changing incentives: a healthier default, a reminder, the order of items on a menu. Module 4's *Choice architecture and nudges: what the evidence says* and Module 8's *Behavioural design and nudges* covered how they work. Here is the argument about how big their effects really are.

```study
{"who": "Mertens, Herberz, Hahnel and Brosch", "year": "2022", "title": "The effectiveness of nudging: A meta-analysis of choice architecture interventions across behavioral domains. PNAS, 119(1), e2107346118", "method": "A meta-analysis of choice-architecture (nudge) studies across many areas of behaviour.", "sample": "More than 200 studies reporting over 450 effect sizes, with 2,149,683 participants in total.", "result": "An overall effect of d = 0.45 (95% interval 0.39 to 0.52), with effects up to 2.5 times larger for food choices. The authors themselves reported a moderate publication bias towards positive results.", "status": "disputed", "statusNote": "Disputed: a reanalysis (below) argues the average effect disappears after correcting for publication bias.", "href": "https://doi.org/10.1073/pnas.2107346118"}
```

**Publication bias** is the tendency for studies with significant, positive results to be published more often than studies that found nothing. You met it in Module 0, *The replication crisis and open science*. If the null results stay in the file drawer, an average of the published studies is pushed upwards.

```study
{"who": "Maier and colleagues", "year": "2022", "title": "No evidence for nudging after adjusting for publication bias. PNAS, 119(31), e2200300119", "method": "A reanalysis of the Mertens and colleagues data, using statistical methods that correct for publication bias.", "sample": "The same studies as the Mertens meta-analysis.", "result": "The authors argue that the bias statistic Mertens and colleagues reported indicates severe publication bias, and that after a robust Bayesian correction there is no clear evidence for an average nudge effect. Effects may be small or zero.", "status": "disputed", "statusNote": "Disputed. The two papers disagree about how much correction the data need. This is an active argument, not a settled result.", "href": "https://doi.org/10.1073/pnas.2200300119"}
```

The simulation below shows how this can happen. Set the true effect small, let few non-significant studies get published, and watch where the published average lands. Then show the hidden studies.

```viz
behaviour-change-publication-bias-funnel
```

```check
{"id": "nudge", "q": "What is the fairest summary of the nudge evidence?", "options": ["Nudges reliably produce medium-sized effects, d = 0.45", "Nudges have been proven not to work", "Some well-designed nudges can matter, but the average effect is disputed and probably smaller than the headline figure"], "answer": 2, "explain": "The headline d = 0.45 comes from published studies that the authors themselves say show bias. A reanalysis finds no clear average effect after correction. Neither \"proven to work\" nor \"proven useless\" matches the evidence."}
```

For your own life, the practical reading is modest. Well-chosen defaults and cues can help. Expect smaller effects than headlines suggest, and test them on yourself.

## Keeping it up

Starting and maintaining are different problems. In lesson 1 you met Kwasnicka and colleagues' 2016 review of 100 theories, which found five themes in how people keep change going:

- **motives** that are your own, not someone else's;
- **self-regulation** skills, such as monitoring and planning;
- **resources**, physical and mental;
- **habits**, so the behaviour stops needing effort;
- **environmental and social** support.

Lapses are normal. The question is what happens next. A **lapse plan** is an if-then plan for exactly that moment: "If I miss two days, then I restart with a five-minute version." It turns a slip into a step in the plan rather than proof of failure.

## Your plan

Here is a template that pulls the whole week together. Each step names the technique it uses, so you can look up the evidence for it, starting from the 93-item taxonomy in lesson 1.

1. The behaviour, in one sentence (**goal setting**).
2. A **COM-B diagnosis**.
3. One change to your surroundings (**restructuring the environment**, **prompts and cues**).
4. One if-then plan (**action planning**).
5. A way of recording progress (**self-monitoring**).
6. Someone to report progress to (**social support**).
7. A lapse plan.
8. Review dates at four and twelve weeks.

```viz
behaviour-change-personal-plan
```

Here is what a filled-in plan might look like. Behaviour: walk for 20 minutes after lunch on weekdays. Diagnosis: opportunity, because meetings run into lunch. Environment: walking shoes under the desk, and a 20-minute block in the calendar. If-then: "When I close my lunch box, I will put on my shoes and go out." Monitoring: a tick on a paper calendar. Social: a photo of the week's ticks to a friend every Sunday. Lapse plan: "If I miss two days, then I walk for five minutes on the third." Reviews: at four weeks and at twelve.

Then treat it as an experiment. Change one thing at a time, compare with a normal baseline week, measure, and drop what does not work. That is the scientific habit from Module 0 turned on your own life.

```note What researchers still argue about
**How large are nudge effects really?** Mertens and colleagues and Maier and colleagues disagree about how much the published nudge studies overstate the effect once publication bias is handled.

**Why does tracking help?** It might be the feedback, the accountability of being watched, or simply paying more attention to the behaviour. The evidence does not yet separate these.

**Why do changes fade?** Many interventions work for weeks and have faded by a year. Why that happens, and how to prevent it, is an open question.
```
