---
title: Forecasting and expert judgment
minutes: 45
summary: How to score a prediction, what happened when experts' forecasts were finally checked, why some amateurs became "superforecasters", and why simple formulas so often beat expert judgement. Ends with a calibration game you can play on yourself.
---

Every night, somewhere, a pundit makes a confident prediction on television. The economy will slow. The election will be close. The talks will fail. Does anyone ever go back and check?

In the 1980s, the psychologist Philip Tetlock started doing exactly that, and kept score for many years.

```check
{"id": "hook", "q": "Before reading on, guess: when experts' long-range political forecasts were checked against what happened, what did the scoring show?", "options": ["Experts were far more accurate than simple statistical rules", "Experts were often overconfident and struggled to beat even simple statistical models", "Experts were perfectly calibrated but rarely bold"], "answer": 1, "explain": "Overconfidence, and difficulty outperforming simple statistical models, were among the main findings. But as you will see, some kinds of thinkers did better than others, and later work found people who were genuinely good at it."}
```

## How to score a forecast

Before you can say who is good at predicting, you need a way to score probabilities. Saying "70% chance of rain" is not right or wrong on any one day. It can only be judged over many forecasts.

Two ideas matter.

- **Calibration** means your stated probabilities match reality. Of all the events you call 70% likely, about 70% should happen.
- **Resolution** (also called **discrimination**) means you separate the events that happen from those that do not, by giving them different probabilities. A forecaster who says 50% about everything may be calibrated, but has no resolution.

The **Brier score**, introduced by Brier in 1950 in a weather-forecasting journal, combines both. For each forecast, take the gap between the probability you gave and what happened (1 if it happened, 0 if not), and square it. Average over all your forecasts. Lower is better. A perfect forecaster scores 0. Someone who always says 50% scores 0.25.

A small worked example makes this concrete. Over four days it rains, rains, stays dry, stays dry. Three forecasters give their chance of rain each morning.

- **Steady** says 50% every day. Each day scores 0.25, so the average is 0.25.
- **Careful** says 80%, 80%, 20%, 20%. Each day scores 0.04, so the average is 0.04.
- **Bold** says 100%, 100%, 0%, 100%. The first three days score 0, but the last is a confident miss and scores 1. The average is 0.25.

Bold was right on three days out of four and still did no better than Steady, because one confident miss cost as much as everything else gained. Careful, who was never certain but always leaned the right way, did best.

Try the slider below. Notice how fast the penalty grows when you are confident and wrong.

```viz
forecast-brier-explorer
```

```check
{"id": "brier", "q": "You said 90% that an event would happen, and it did not. What is your Brier score for that forecast?", "options": ["0.01", "0.81", "0.10"], "answer": 1, "explain": "The gap is 0.9 - 0 = 0.9, and 0.9 squared is 0.81. Had it happened, the score would have been (0.9 - 1) squared, which is 0.01. Confident misses are expensive."}
```

## Expert political judgement

```study
{"who": "Tetlock", "year": "2005", "title": "Expert Political Judgment: How Good Is It? How Can We Know? Princeton University Press", "method": "A long-running study in which subject-matter experts made probability forecasts about world events, which were later scored against what happened.", "sample": "284 experts making about 29,000 predictions (as given in a 2014 summary by Tetlock and colleagues).", "result": "Experts showed overconfidence and hindsight bias, and found it hard to outperform even simple statistical models. Experts high in need for closure exaggerated how far they beat chance on long-range forecasts. 'Foxes' outperformed 'hedgehogs'.", "status": "mixed", "statusNote": "Modest expert accuracy is supported by the later forecasting tournament, but the fox and hedgehog split comes from this single study."}
```

**Hedgehog-style** thinkers apply one big theory to everything and are reluctant to change their minds. **Fox-style** thinkers draw on many ideas, hedge their bets and update as evidence arrives. In Tetlock's data, the foxes, who scored lower on need for closure, did better.

```myth
Myth: Experts are no better than chance.
Fact: Tetlock's study is often quoted this way, but it was about long-range political and economic forecasts, and, as his 2014 summary notes, it was not designed to reward the best possible performance. In many other domains, experts clearly beat laypeople.
```

## The forecasting tournament

The next step was a contest. A US government research agency sponsored a forecasting tournament in which five university teams competed. One of them was the **Good Judgment Project**, which began in 2011. Sources differ on how long it ran: a 2014 summary says 2011 through 2013, while a 2015 talk by Tetlock describes it as running to 2015. In that talk he describes thousands of amateur forecasters answering about 500 questions, each scored in probabilities. Unlike pundits, the forecasters could not hide behind vague words such as "possibly": every forecast was a number, and every number was checked.

The project tested three levers: **training** (a brief course in probability reasoning), **teaming** (forecasters sharing their reasoning in groups) and **tracking** (putting the best forecasters together in elite teams). All three improved accuracy, in both calibration and resolution. You met this result in the last lesson.

The most striking finding was about the best forecasters.

```study
{"who": "Mellers and colleagues", "year": "2015", "title": "Identifying and cultivating superforecasters as a method of improving probabilistic predictions. Perspectives on Psychological Science", "method": "Each year the top performers in the tournament were identified and placed together in elite teams. The researchers then followed how accurate they stayed.", "sample": "Top forecasters in the Good Judgment Project, about the top 2%, answering hundreds of questions.", "result": "These 'superforecasters' kept high accuracy for two years running instead of falling back towards average, as you would expect if their early success had been luck. The authors gave four mutually reinforcing explanations: cognitive abilities and styles, task-specific skills, motivation and commitment, and enriched environments.", "status": "replicated", "statusNote": "Replicated across years within the tournament. Replication outside this one project is limited.", "href": "https://doi.org/10.1177/1745691615577794"}
```

Why does "not falling back towards average" matter? If the top 2% in one year were just lucky, you would expect them to look much more ordinary the next year. This is called **regression to the mean**. Think of a hundred people each flipping ten coins: whoever gets the most heads this round will almost certainly do worse next round, because there was no skill to keep. That the superforecasters did not regress suggests real skill.

```myth
Myth: Superforecasters have some special genius.
Fact: The explanations point mostly to habits and conditions: ways of thinking, skill at the task, motivation and a good team environment, plus practice and feedback.
```

Averaging also helps. You saw in the last lesson that several independent judgements, combined, are usually less noisy than one. Forecasting teams used this too, combining many forecasts into one.

## Formulas against experts

The forecasting results fit a much older finding. In 1954, Meehl argued that simple statistical formulas can match or beat the judgement of trained experts, such as clinicians predicting how patients will do. The claim has been tested many times since.

```study
{"who": "Grove, Zald, Lebow, Snitz and Nelson", "year": "2000", "title": "Clinical versus mechanical prediction: a meta-analysis. Psychological Assessment, 12(1)", "method": "A meta-analysis of studies that compared predictions made by experts' judgement (clinical) with predictions made by a formula or rule (mechanical), in human health and behaviour.", "sample": "Studies comparing clinical and mechanical prediction in health and behaviour.", "result": "Mechanical prediction was on average about 10% more accurate. It was substantially better in 33% to 47% of studies; clinicians were substantially better in only 6% to 16%.", "status": "replicated", "statusNote": "Consistent with Meehl's 1954 argument and with the review by Dawes, Faust and Meehl (1989), which also found actuarial methods superior.", "href": "https://doi.org/10.1037/1040-3590.12.1.19"}
```

```viz bars
{"title": "Share of studies in which one method was substantially better (Grove and colleagues 2000)", "series": ["Lower estimate", "Upper estimate"], "groups": [{"label": "Formula substantially better", "values": [33, 47]}, {"label": "Clinician substantially better", "values": [6, 16]}], "caption": "The meta-analysis reports ranges, so both ends are shown. In the remaining studies the two methods did about equally well."}
```

Why would a formula beat a trained expert? Part of the answer offered is consistency. A formula combines the same cues in the same way every time. A person uses cues inconsistently from case to case and can be swayed by vivid details of a particular case that do not actually predict anything. That inconsistency is the noise you met in week 3.

```myth
Myth: Formulas replace judgement.
Fact: People are still needed to choose which cues go into the formula and to spot cases it does not cover. The finding is that combining cues by rule beats combining them by feel.
```

## What good forecasters do

Put the findings together and a picture emerges of the habits that seem to matter. Start from a base rate or reference class: how often have things like this happened before? Then adjust in small steps as new evidence comes in, instead of fitting everything to one big theory. Break a hard question into smaller ones that are easier to estimate. Avoid 0% and 100% unless you are truly certain. And keep score, so that your mistakes give you feedback. None of these needs genius. All of them can be practised.

## Test yourself

Now play the calibration game. The statements all come from this module. For each one, give the probability that it is true. Be honest: the point is to see whether your confidence matches your accuracy.

```viz
forecast-calibration-game
```

If your dots sit below the diagonal on the right, you were more confident than you were accurate. That is the most common pattern, and the first thing good forecasters learn to correct.

## Limits

Forecasting skill is specific to its domain. The tournament questions were short-term, up to about a year, and clearly defined so they could be scored. Long-term or vague forecasts, such as "will this technology change society?", are not tested this way, and nobody knows how well superforecasters would do on them. That is not a flaw in the research so much as a limit of what can be scored: a question has to be settled one way or the other before anyone can be marked on it.

```note What researchers still argue about
**Long-term and unprecedented events.** Does skill on one-year questions carry over to forecasts decades ahead, or to events with no precedent?

**When to override the formula.** There may be "broken leg" cases, where an expert knows something decisive about one person that the formula does not. How often experts should override a rule, and how to keep them from overriding it too often, is unresolved.

**What drove the gains?** How much of the Good Judgment Project's success came from training, how much from selecting the best people, and how much from combining their forecasts is hard to separate.
```
