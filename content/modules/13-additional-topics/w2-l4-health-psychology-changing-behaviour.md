---
title: "Health psychology II: changing health behaviour"
minutes: 40
summary: Almost everyone knows they should move more, eat better and not smoke, yet knowing rarely becomes doing. This lesson covers why people struggle to follow health advice, how well the best-known model of health behaviour predicts what people do, the gap between intending and acting, and what large reviews find for smoking, exercise and diet.
---

Ask a room of people whether exercise is good for them, and every hand goes up. Ask how many exercised as much as they meant to last week, and most hands come down. Knowing what to do is rarely the problem. Doing it is.

Psychologists have spent decades trying to close that gap. Before you see what they found, make a guess.

```check
{"id": "hook", "q": "Experiments that strongly increase people's intention to do something healthy, such as exercise, then measure what they actually do. How much does the behaviour change?", "options": ["About as much as the intention did", "Noticeably less: roughly half as much as the intention", "Not at all: intentions have no effect on behaviour"], "answer": 1, "explain": "Across 47 experiments, a medium-to-large change in intention (d = 0.66) produced a small-to-medium change in behaviour (d = 0.36). Intentions matter, but a lot of the change leaks away between deciding and doing."}
```

This lesson describes what studies found. It is educational, not medical advice, and decisions about any treatment belong with a clinician.

## Knowing is not doing: the adherence problem

**Adherence** means following a treatment as prescribed: taking the tablets, at the right dose, at the right times. It sounds like the easiest part of medicine. It is not.

```study
{"who": "Nieuwlaat and colleagues", "year": "2014", "title": "Interventions for enhancing medication adherence. Cochrane Database of Systematic Reviews", "method": "A Cochrane systematic review of randomised trials testing ways to help people take their medicines as prescribed.", "sample": "182 randomised controlled trials.", "result": "The trials were so varied that no meta-analysis was possible, and most were at high risk of bias. Of the 17 at lowest risk of bias, which tended to test complex programmes with tailored, ongoing support, only 5 improved both adherence and clinical outcomes. Even the most effective did not lead to large improvements.", "status": "not-tested", "statusNote": "No replication status is recorded. As a systematic review it already summarises many trials; its main message is that the evidence for improving adherence is weak.", "href": "https://doi.org/10.1002/14651858.CD000011.pub4"}
```

The review opens by noting that people prescribed medicines to take themselves typically take only about half their prescribed doses. The plain reading is that adherence is hard to improve, and simple fixes rarely work.

```myth
Myth: When people do not follow health advice, it is a personal failing of willpower.
Fact: Adherence trials show that even intensive, tailored support produces only small gains. The difficulty is common and stubborn, not a sign that a few people are weak.
```

## A popular model: the theory of planned behaviour

If you want to change behaviour, it helps to have a theory of what drives it. The best known in health psychology is the **theory of planned behaviour (TPB)**.

It says behaviour follows **intention**, your plan to act. Intention, in turn, is shaped by three things:

- **Attitude**: whether you think the behaviour is good or bad.
- **Subjective norm**: whether you think people who matter to you want you to do it.
- **Perceived behavioural control**: how able you feel to do it.

How well does it work? Researchers measure this as **variance explained**: the share of the differences between people's behaviour that the model accounts for. 100% would be perfect prediction.

```study
{"who": "Armitage and Conner", "year": "2001", "title": "Efficacy of the theory of planned behaviour: a meta-analytic review. British Journal of Social Psychology, 40", "method": "A meta-analysis of studies that measured the theory's parts and then people's intentions and behaviour.", "sample": "185 independent studies.", "result": "The theory accounted for 27% of the variance in behaviour and 39% in intention. It did better when behaviour was self-reported (R squared .31) than when it was objectively observed (.21). Subjective norm was a weak predictor.", "status": "not-tested", "statusNote": "No replication status is recorded. The finding is itself pooled from 185 studies; the gap between self-reported and observed behaviour suggests that how behaviour is measured inflates the model's apparent success.", "href": "https://doi.org/10.1348/014466601164939"}
```

So the theory explains a modest share of behaviour, and less when behaviour is measured directly instead of by asking people. Most of what people do is left unexplained. A commentary in a health psychology journal even asked in its title whether it is time to retire the theory.

## The intention-behaviour gap

Even a perfect model of intention would not be enough, because intentions do not fully turn into action. This is called the **intention-behaviour gap**.

The strongest evidence comes from experiments. If you only survey people, intention and behaviour might go together because of some third factor. In an experiment, researchers change intentions on purpose and watch what happens to behaviour.

```study
{"who": "Webb and Sheeran", "year": "2006", "title": "Does changing behavioral intentions engender behavior change? A meta-analysis of the experimental evidence. Psychological Bulletin, 132(2)", "method": "A meta-analysis of experiments that changed people's intentions and then measured their behaviour.", "sample": "47 experimental tests.", "result": "A medium-to-large change in intention (d = 0.66) led to a small-to-medium change in behaviour (d = 0.36).", "status": "not-tested", "statusNote": "No replication status is recorded. Because the studies are experiments, the result is causal evidence that intentions matter, and that much of a change in intention does not reach behaviour.", "href": "https://doi.org/10.1037/0033-2909.132.2.249"}
```

See the leak for yourself.

```viz
intention-behaviour-gap
```

A 2026 study zoomed in on daily life. It followed 228 young adults through 20,491 hourly check-ins and found that, within the same person, stronger intention predicted more physical activity afterwards, measured by a movement sensor. People's self-regulation, their skill at steering their own behaviour, affected how strongly intention carried through. Only part of the study's summary could be read, so the details are uncertain.

```myth
Myth: If you are motivated enough, the behaviour will follow.
Fact: Intentions do change behaviour, but only partly. In 47 experiments, a change in intention of d = 0.66 produced a change in behaviour of only d = 0.36.
```

## If-then plans

One technique aims squarely at the gap. An **implementation intention** is an if-then plan that links a specific situation to a specific action: "If it is 7 a.m. on a weekday, then I put on my running shoes." The plan hands the decision to the situation, so you do not have to decide again each time.

```study
{"who": "Gollwitzer and Sheeran", "year": "2006", "title": "Implementation intentions and goal achievement: a meta-analysis of effects and processes. Advances in Experimental Social Psychology, 38", "method": "A meta-analysis of studies comparing people who formed if-then plans with people who only set a goal.", "sample": "94 independent tests.", "result": "If-then plans had a medium-to-large positive effect on reaching goals, d = .65.", "status": "replicated", "statusNote": "Recorded as replicated: if-then plans help across many studies. Effects are smaller in real-world health settings.", "href": "https://doi.org/10.1016/S0065-2601(06)38002-1"}
```

A 2026 meta-analysis in children (42 studies, 12,957 children) found a smaller, small-to-medium effect (Hedges' g = 0.31, 95% CI 0.21 to 0.41). Results varied a lot between studies, and the effect was stronger in younger children. Module 5 covers if-then plans and habits in more depth.

```check
{"id": "ifthen", "q": "Which of these is an implementation intention?", "options": ["\"I really want to drink more water this year.\"", "\"When I sit down at my desk in the morning, I will fill my water bottle.\"", "\"Drinking water is good for my health.\""], "answer": 1, "explain": "An implementation intention names a specific situation (sitting down at the desk) and a specific action (filling the bottle). The first option is a goal and the third is an attitude."}
```

## What the big reviews find for smoking, exercise and diet

**Smoking.** The strongest results here are for medicines. A Cochrane review of nicotine replacement therapy (patches, gum and similar), covering 133 studies and 64,640 people, found a **risk ratio** for staying off cigarettes of 1.55 (95% CI 1.49 to 1.61) against control. That means people using it were about 55% more likely to quit. The evidence was rated high quality.

A Cochrane network meta-analysis, which compares several treatments at once, covered 267 studies and 101,804 people. Against placebo, the odds ratios for quitting were 1.84 for nicotine replacement, 1.82 for bupropion and 2.88 for varenicline. Varenicline beat single forms of nicotine replacement (OR 1.57) and bupropion (OR 1.59), but was not better than combining two forms of nicotine replacement (OR 1.06). The authors concluded these drugs improve the chances of quitting and that none has adverse events that would argue against its use. These are results for medicines only: no review of behavioural support or of stage-of-change programmes was read for this lesson, so it makes no claim about them.

**Exercise.** A 2026 meta-analysis of 17 trials of community group walking found higher overall physical activity (g = 0.39, 95% CI 0.16 to 0.61, from 7 studies), but an uncertain effect on depressive symptoms (g = 0.18, 95% CI -0.11 to 0.47). In people with knee or hip osteoarthritis, a 2026 meta-analysis of 12 studies with 1,162 people found little to no difference in device-measured activity from programmes combining behaviour change with exercise, with low to very low certainty.

**Diet and weight.** A 2026 meta-analysis of 65 trials, with about 10,000 adults with overweight followed for at least six months, found behavioural programmes produced a small weight loss (g = -0.19, about 3.25 kg more than controls). But they had no significant effect on keeping weight off after the initial loss, and neither the number of behaviour-change techniques nor the type of programme made a difference. Keeping weight off is the unsolved part.

The exercise and diet reviews are very recent and have not had long scrutiny. Now compare all of these side by side.

```viz
behaviour-change-evidence
```

```myth
Myth: Scaring people about health risks is a reliable way to change what they do.
Fact: One 2021 online experiment on fear appeals found no significant differences in people's intentions between the message versions it compared. That is a single study, not a verdict, but it gives no support to scare tactics as a sure route.
```

```myth
Myth: Once you lose the weight, the diet has worked.
Fact: In a 2026 meta-analysis of 65 trials, behavioural programmes produced a small initial loss but no significant effect on keeping weight off afterwards.
```

## Reading the pattern

Lay the findings side by side and a pattern appears. The largest, best-supported effects come from medicines for smoking. If-then plans give moderate, replicated effects. Exercise and diet programmes give small effects that depend on the setting and fade. Help with adherence shows weak effects. Across the sources, the best-supported results come from medicines or tightly structured techniques, and education based on theory alone does little.

The common thread is the gap between knowing and doing. Information changes what people intend. Getting from intention to action, and keeping it going, is where most programmes struggle.

```note What researchers still argue about
**Retire or refine the theory?** Whether the theory of planned behaviour should be dropped or improved, given how little behaviour it explains when behaviour is measured directly.

**From intentions to habits.** How to turn a one-off intention into a lasting habit that runs without effort. Module 5 picks this up.

**Keeping changes going.** How to make weight loss and activity changes last beyond the end of a trial.

**Behavioural support for smoking.** How much counselling and other behavioural help adds to medicines. This lesson's sources do not cover it.
```
