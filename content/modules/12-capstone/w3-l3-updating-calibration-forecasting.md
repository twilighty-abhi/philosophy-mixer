---
title: Updating the model, calibration and forecasting
minutes: 40
summary: A personal model is only as good as the predictions it gets right. This lesson shows how to hold beliefs with the right confidence, how to score your own forecasts, and what research on forecasting tournaments found about getting better at it.
---

You say you are "90 percent sure" about something. Suppose you say that about 100 different things over a year. How many of them should turn out true?

```check
{"id": "hook", "q": "Over a year you say \"90 percent sure\" about 100 different things. If your confidence is accurate, how many should turn out true?", "options": ["All 100, because 90 percent means very sure", "About 90", "About 50, because anything can happen"], "answer": 1, "explain": "About 90. Saying 90 percent is a claim that roughly 1 in 10 such statements will be wrong. If only 70 come true, you were overconfident; if all 100 do, you were underconfident."}
```

Now suppose only 70 came true. That gap between 90 and 70 is not bad luck. It is information about your judgment. And if the claims were about yourself ("I will finish this by Friday", "I will not lose my temper at the meeting"), it is information about the model of yourself you built two lessons ago.

## Calibration

**Calibration** means your confidence matches how often you are right. Among all the claims you rate at 80 percent, about 80 percent should turn out true. Among the claims you rate at 60 percent, about 60 percent.

**Overconfidence** is being right less often than you feel. It is a common finding in judgment research, which you met in [the biases catalogue](/modules/04-judgment-decisions/w1-l2-biases-catalogue) and in [calibration, overconfidence and the Dunning-Kruger effect](/modules/03-cognition/w10-l3-calibration-overconfidence-and-dunning-kruger).

Calibration is a kind of **metacognition**: knowing how much you know. That was the subject of [metacognition](/modules/03-cognition/w10-l2-metacognition). Here you test it directly. The statements below come from weeks 1 to 3 of this module. Answer each one, then say how sure you are.

```viz
capstone-calibration-quiz
```

```myth
Myth: Feeling confident is a good sign that you are right.
Fact: Confidence and accuracy are often only loosely linked. The only way to know whether your confidence means anything is to check it against a record of outcomes.
```

## Scoring a forecast

A **probability forecast** states the chance that something will happen: "30 percent that I finish the chapter this week." It is more useful than "I might finish it", because it can be scored.

The standard score is the **Brier score**. For each forecast, take the gap between your probability and what happened (1 if it happened, 0 if it did not), and square it. Average those over all your forecasts. Lower is better: 0 is perfect.

A worked example. You say 80 percent and it happens: the gap is 0.2, and the penalty is 0.04. You say 80 percent and it does not happen: the gap is 0.8, and the penalty is 0.64. Squaring makes confident misses expensive.

The score rewards two things at once: being right, and being honest about uncertainty. If you always say 50 percent you can never be badly wrong, but you score 0.25 every time, which is poor. If you always say 100 percent you score perfectly when right and as badly as possible when wrong. The best score goes to the person whose confidence tracks reality.

You do not need the formula to use the idea. Write the probability down, record what happened, and compare.

## What makes forecasters better

The best evidence on this comes from forecasting tournaments on world events.

```study
{"who": "Mellers and colleagues", "year": "2014", "title": "Psychological strategies for winning a geopolitical forecasting tournament. Psychological Science, 25(5), 1106-1115", "method": "Five university groups competed over two years to forecast geopolitical events. This group tested three interventions: training in probability, working in teams, and tracking, which placed the top 2% of forecasters from Year 1 together in elite teams.", "sample": "Forecasters in a two-year tournament. The number of forecasters and the exact way they were assigned to conditions are not stated in the abstract, so they are not given here.", "result": "Training, teaming and tracking each improved calibration and resolution.", "status": "replicated", "statusNote": "The course's replication library lists a follow-up (Mellers and colleagues 2015) in which the top performers kept their accuracy for two years. That entry rests on abstracts.", "href": "https://doi.org/10.1177/0956797614524255"}
```

**Resolution** is the second skill in that result. Roughly, it means telling events apart: giving clearly higher probabilities to things that happen than to things that do not. A forecaster who says 50 percent about everything can be well calibrated and still have no resolution at all.

The pattern fits a broader conclusion, discussed in [forecasting and expert judgment](/modules/04-judgment-decisions/w6-l3-forecasting-expert-judgment). Forecasting is a learnable skill. It rewards feedback, attention to base rates, breaking a question into smaller parts, and updating in small steps. A popular book by Tetlock and Gardner, *Superforecasting* (2015), is a general-audience account of this field; this lesson does not rely on its specific claims.

```myth
Myth: Good forecasting is a special talent you either have or you do not.
Fact: In the tournament research, training, teamwork and practice with feedback all improved accuracy. It behaves more like a skill than a gift.
```

## Base rates: start with the outside view

Before you adjust for the details of a case, ask how often things like it usually happen. That figure is the **base rate**, and the group of similar cases is the **reference class**.

Applied to yourself, this is humbling. Before predicting "I will keep up my new running habit for two months", ask: how often have I actually kept a new habit for two months? That record is a stronger starting estimate than your hopes. [Plans and habits](/modules/12-capstone/w2-l2-plans-and-habits) showed that habits took weeks to months to form in a real-world study, and varied hugely between people. Your own history is the most relevant reference class you have.

```check
{"id": "baserate", "q": "You are about to start a new study routine and feel 90 percent sure you will stick with it. In the past you have kept two of six similar routines. What is the best starting estimate?", "options": ["90 percent, because you feel more committed this time", "Around a third, then adjust a little for anything genuinely different this time", "Zero, because past failures guarantee future ones"], "answer": 1, "explain": "Start from your base rate, two out of six, and adjust modestly for real differences. The feeling of commitment is present almost every time, so it is weak evidence on its own."}
```

## Updating in proportion

A good forecaster changes their view in proportion to the strength of new evidence: not completely, and not never.

You met the formal version in [Bayes' rule from scratch](/modules/04-judgment-decisions/w4-l1-bayes-from-scratch). The informal version is three questions:

1. What did I believe before (my **prior**)?
2. How much more likely is this new evidence if I am right than if I am wrong?
3. Move my estimate by an amount that matches that answer.

One bad night that makes you irritable is weak evidence for "poor sleep makes me irritable", because you might have been irritable anyway. Ten such nights, with calm days after good nights, is much stronger.

```myth
Myth: Changing your mind is a sign of weakness.
Fact: Updating in proportion to the evidence is what better forecasters do. Refusing to move, or swinging wildly after one event, are both worse.
```

## Testing your personal model

Now connect this to the model you drew. Take its predictions and make them scoreable.

1. **Make each one specific.** "Sleep affects my mood" cannot be scored. "After a night under 6 hours, I will rate my mood below 5 out of 10 by noon" can.
2. **Give each a probability.**
3. **Decide in advance what counts as success.** Writing this down first stops you fitting the story to the result afterwards.
4. **Log outcomes for four weeks**, then look at your hit rate in each confidence band.

```viz
capstone-prediction-ledger
```

You also forecast your own feelings, and the last lesson showed that those forecasts have a known lean.

```study
{"who": "Wilson and Gilbert", "year": "2005", "title": "Affective forecasting. Current Directions in Psychological Science, 14(3), 131-134", "method": "A short review of research on how people predict their future feelings.", "sample": "A review of earlier studies, not a single sample.", "result": "People make systematic errors, often overestimating how intense a future feeling will be and how long it will last (the impact bias).", "status": "mixed", "statusNote": "The impact bias is widely found, but its size depends on how it is measured.", "href": "https://doi.org/10.1111/j.0963-7214.2005.00355.x"}
```

So when your model predicts "I would be devastated if I did not get the job", put a number on how devastated and for how long, and check.

## Guardrails

Two warnings keep this honest.

**Small samples.** Ten predictions say very little. With a handful of outcomes, a run of luck can make you look brilliant or hopeless. Do not over-read noise. Look for a pattern over months.

**This is not science.** Your record is structured self-observation. It is far better than unchecked impressions, but it is one person, with no control group. Treat what it tells you as a reason to adjust your model, not as a finding about people in general.

The habit underneath all this is **intellectual humility**: holding views with calibrated uncertainty, looking for evidence against them, and revising openly. It is the same attitude as the replication-aware stance from [the replication crisis lesson](/modules/00-orientation/w2-l3-replication-crisis-open-science) and the habits taught in [critical thinking](/modules/11-philosophy-living-thinking/w2-l1-critical-thinking).

```note What researchers still argue about
**How far forecasting skill travels.** Whether being a good forecaster of world events makes you good at forecasting in other areas, including your own life, is not settled.

**Scoring tiny samples.** Brier-style scores were built for many forecasts. Whether they are a sensible tool for a person's handful of self-predictions is an open question.

**Does training last?** Debiasing techniques can work in the laboratory, but whether the improvement lasts in everyday life is mixed, as [boosts, debiasing and decision hygiene](/modules/04-judgment-decisions/w6-l2-boosts-debiasing) discusses.
```
