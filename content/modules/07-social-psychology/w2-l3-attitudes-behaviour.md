---
title: Attitudes and behaviour
minutes: 35
summary: Why what people say they think often predicts what they do only loosely, why the most famous demonstration of the gap is weaker than it looks, and the conditions under which attitudes do predict behaviour well.
---

Your friend tells you, with real feeling, that she cares deeply about the environment. The same month, she takes three flights for short holidays.

Is she a hypocrite? Or is something more general going on: do the attitudes people state really drive what they do?

```check
{"id": "hook", "q": "Across many studies, how closely do people's measured attitudes track their behaviour?", "options": ["Hardly at all", "Moderately, and much better under some conditions", "Almost perfectly"], "answer": 1, "explain": "A meta-analysis of 88 studies found an average correlation of .38: a real but moderate link. The link is stronger for some kinds of attitudes, as this lesson explains."}
```

## What an attitude is

An **attitude** is a fairly stable evaluation of something as good or bad. The something can be a person, a group, an idea, a product or a habit. Attitudes usually have three parts: how you feel about the thing, what you believe about it, and how you tend to act towards it.

That third part is the puzzle. If attitudes include a tendency to act, they should predict behaviour. Often they seem not to.

## The famous gap: LaPiere's travels

The classic story comes from Richard LaPiere. In a paper published in 1934, he reported travelling around the United States with a Chinese couple.

According to secondary accounts of his 1934 paper, they visited 251 hotels, restaurants and cafes. They were refused service only once.

About six months later, LaPiere mailed a questionnaire to the same places, asking whether they would accept members of the Chinese race as guests. Of the 128 that replied, about 92% said no.

```viz bars
{"title": "LaPiere (1934): what establishments did versus what they said", "series": ["Share of establishments"], "groups": [{"label": "Refused the couple in person (1 of 251)", "values": [0.4]}, {"label": "Said 'no' in the later questionnaire (of 128 replies)", "values": [92]}], "caption": "A dramatic gap. These figures come from secondary summaries of the 1934 paper, which was not read for this course, and the design has serious problems described below."}
```

LaPiere concluded that what people say and what they do can come apart completely, and the study is still widely told as proof of it.

```study
{"who": "LaPiere", "year": "1934", "title": "Attitudes vs. actions. Social Forces, 13(2), 230-237", "method": "Travel with a Chinese couple, noting whether they were served, followed about six months later by a mailed questionnaire to the same establishments.", "sample": "251 establishments visited (66 or 67 hotels and 184 restaurants and cafes; sources differ by one); 128 replied to the questionnaire.", "result": "Service was refused once. About 92% of those replying said they would not accept Chinese guests.", "status": "not-tested", "statusNote": "A one-off field observation that cannot be cleanly repeated. The numbers here come from secondary sources.", "href": "https://doi.org/10.2307/2570339"}
```

## Why LaPiere is weaker than it sounds

Look closely and the gap starts to look less like a gap between one person's attitude and their behaviour.

**Different people.** The person who answered the letter was not the same person who served the couple. You are comparing one person's action with another person's words.

**Different targets.** The questionnaire asked about "members of the Chinese race" in the abstract. The real situation was a well-dressed couple arriving with a white companion. Those are not the same thing to have an attitude about.

**Missing replies.** Only about half of the 251 places replied (128). The ones that did may not represent the rest.

**No design.** There was no systematic design and no independent check of the observations. It is closer to a vivid anecdote with a moral than to an experiment.

```myth
Myth: LaPiere proved that attitudes have nothing to do with behaviour.
Fact: The study compared different people's words and actions, about different targets, with many places not replying. It is a memorable story, not strong evidence.
```

## What the big studies say

To get a fair answer you need many studies, pooled. That is what a **meta-analysis** does.

```study
{"who": "Kraus", "year": "1995", "title": "Attitudes and the prediction of behavior: A meta-analysis of the empirical literature. Personality and Social Psychology Bulletin, 21(1), 58-75", "method": "A meta-analysis of studies that measured attitudes and later behaviour.", "sample": "88 studies.", "result": "Mean correlation r = .38. Larger when attitudes were certain, stable, easy to bring to mind, based on direct experience and consistent between feelings and beliefs, and when attitude and behaviour were measured at the same level of specificity.", "status": "replicated", "statusNote": "A meta-analytic summary of an association rather than a formal replication project. Its picture fits the later meta-analysis below.", "href": "https://doi.org/10.1177/0146167295211007"}
```

A **correlation** (written r) measures how closely two things go together, from 0 for no link to 1 for a perfect one. What does .38 look like? Move the slider and see.

```viz attitude-behaviour-scatter
{"title": "What a correlation of .38 looks like", "marks": [{"r": 0.38, "label": "Kraus 1995 average"}], "initial": 0.38, "xLabel": "Attitude score", "yLabel": "Behaviour score", "caption": "A model, not data: 200 simulated people whose attitude and behaviour scores correlate at the value you set. Kraus's average across 88 studies was r = .38: a clear trend, with many individuals far from the line."}
```

At .38 the trend is clear, but plenty of people with strong attitudes do not act on them, and the reverse. That is exactly the pattern of your flying friend: real but loose.

## When attitudes do predict behaviour

The more useful question is not "do attitudes predict behaviour?" but "which ones, and when?"

```study
{"who": "Glasman and Albarracin", "year": "2006", "title": "Forming attitudes that predict future behavior: A meta-analysis of the attitude-behavior relation. Psychological Bulletin, 132(5), 778-822", "method": "A meta-analysis of studies in which attitudes were formed or measured and later behaviour recorded.", "sample": "128 conditions with 4,598 participants.", "result": "Attitudes predicted later behaviour better when they were easy to bring to mind, stable over time, based on direct experience, and held with confidence.", "status": "replicated", "statusNote": "A meta-analysis whose moderators largely agree with Kraus (1995).", "href": "https://doi.org/10.1037/0033-2909.132.5.778"}
```

Put the two meta-analyses together and you get a short list. Attitudes predict behaviour better when they are:

- **Accessible**: they come to mind quickly and easily.
- **Stable**: they do not shift from week to week.
- **Based on direct experience**: you formed the view by doing or meeting the thing, not by hearsay.
- **Held with confidence**: you are sure of them.

For example, your view of a restaurant you have eaten at several times is more likely to guide where you book than a view you picked up from one review. The first is based on direct experience, comes to mind easily and is held with confidence. The second is none of those.

There is one more condition, and it explains a great deal. It is sometimes called the **matching principle**: an attitude predicts behaviour best when both are measured at the same level of specificity. A general attitude ("I care about the environment") predicts a general pattern of behaviour across many situations. A single specific act ("Will I take this flight in May?") is predicted by a specific attitude about that act.

```check
{"id": "match", "q": "You want to predict whether someone will cycle to work next week. Which measure is likely to predict best?", "options": ["Their attitude towards the environment", "Their attitude towards cycling to work next week", "Their general attitude towards exercise"], "answer": 1, "explain": "The matching principle: a specific behaviour is best predicted by an attitude about that same specific behaviour. General attitudes predict general patterns, not single acts."}
```

LaPiere's study fails this test too. A general question about a whole race was being compared with one specific decision about one particular couple.

## From attitudes to intentions

One influential model, the **theory of planned behaviour** associated with Ajzen, says what you *intend* to do depends on three things: your attitude to the act, what you think people who matter to you expect (**subjective norms**), and how much control you believe you have. The model is widely used, but intentions and actual behaviour often come apart, which brings back the same gap one step later. The evidence on how well the model works was not reviewed for this course.

```myth
Myth: If you change someone's attitude, their behaviour will follow.
Fact: Often it does not, especially when habits, cost or circumstances push the other way. Attitude change is only one input to behaviour, and the link is moderate at best.
```

## Attitudes you may not report

So far, every attitude in this lesson was measured by asking people. But you may hold evaluations you would not state, or are not fully aware of. **Implicit attitudes** are attitudes measured indirectly, from how people perform on a task, instead of by asking them.

It is tempting to think these hidden attitudes are the "real" ones that drive behaviour. The evidence says their ability to predict behaviour is modest. Week 4 has a full lesson on the best-known implicit measure and the arguments about it.

```myth
Myth: Attitudes are always conscious, so asking people is enough.
Fact: Some attitudes are measured only indirectly. But indirect measures predict behaviour only modestly too, so neither kind of measure gives a complete picture.
```

## The arrow runs both ways

So far the question has been whether attitudes cause behaviour. The last lesson showed the reverse. In the $1 and $20 study, telling someone a dull task was fun shifted people's attitude towards the task. Bem's self-perception theory says something similar: you sometimes learn what you think by watching what you do.

A third example, the **foot-in-the-door** effect, where agreeing to a small request makes you more likely to agree to a bigger one, is covered in a later module on persuasion.

This matters for how you read correlations like Kraus's .38. A link between attitudes and behaviour does not show which causes which. Some of that .38 may be attitudes shaping behaviour, and some may be behaviour shaping attitudes.

The practical upshot cuts both ways. If you want to change what you do, waiting to feel differently first may not work. Acting first, in a small way, can sometimes shift the attitude after, though the last lesson showed the evidence for exactly how is mixed.

```note What researchers still argue about
**Measurement or real inconsistency?** How much of the gap between attitudes and behaviour comes from measuring attitudes badly, and how much from people genuinely acting against their views?

**Does attitude change last?** Do interventions that change attitudes produce lasting changes in behaviour? The implicit bias lessons in week 4 look at one big test of this.

**Intentions as a stand-in.** Many studies measure what people intend instead of what they do. Given how often intentions are not carried out, how much can those studies tell us?
```
