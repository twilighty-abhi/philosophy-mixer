---
title: The implicit bias debate
minutes: 40
summary: A quick sorting test promised to reveal biases people do not know they have. This lesson shows how the Implicit Association Test works, what two decades of evidence say about its reliability and its link to behaviour, and which claims about it still stand.
---

Imagine a test that takes ten minutes. You press one key or another as words and pictures flash up, as fast as you can. At the end, a screen tells you that you have a "moderate automatic preference" for one group over another.

Millions of people have taken a test like this. Does the result say anything about you, and about how you will behave?

Before reading on, make a guess.

```check
{"id": "hook", "q": "You take this test twice, a few weeks apart. How similar are your two scores likely to be, compared with two answers to a questionnaire about the same attitude?", "options": ["About as similar: both measure a stable attitude", "Less similar: implicit measures are noticeably less stable over time than questionnaires", "More similar: reaction times cannot be faked, so they are more consistent"], "answer": 1, "explain": "In two longitudinal studies, implicit measures including the IAT were clearly less stable over time (average r = .54) than matching questionnaires (r = .75). A single score carries a lot of noise."}
```

## How the test works

Most attitude research asks people what they think. An **implicit measure** tries something different: it infers an attitude from how someone performs on a task, not from what they report. The best-known is the **Implicit Association Test (IAT)**, introduced by Greenwald, McGhee and Schwartz in 1998.

The IAT is a sorting task. Words or pictures appear one at a time, and you sort each into a category with a left or right key. The trick is that two categories share each key.

Take the classic version. In one round, *flowers* and *pleasant words* share the left key, while *insects* and *unpleasant words* share the right. In another round, the pairings are swapped: flowers go with unpleasant, insects with pleasant.

The logic is simple. If two ideas are strongly linked in your memory, sorting them with the same key should be easy and fast. If they are weakly linked, sharing a key should slow you down. Most people sort faster when flowers share a key with pleasant words. That is not surprising, and it was the point: the method detects associations nearly everyone has.

The difference in speed between the two pairings is the **IAT effect**. In 2003, Greenwald, Nosek and Banaji introduced an improved way of scoring it, the **D-score**, a standardised difference score. The same design can pair other categories, such as Black and White with good and bad.

```study
{"who": "Greenwald, McGhee and Schwartz", "year": "1998", "title": "Measuring individual differences in implicit cognition: the Implicit Association Test. Journal of Personality and Social Psychology, 74(6)", "method": "Three experiments using the sorting task, with near-universal contrasts such as flowers against insects, and contrasts expected to differ between people.", "sample": "Laboratory participants. Sample sizes were not checked for this lesson.", "result": "Reliable response-time differences for the near-universal contrasts, and the expected individual differences.", "status": "replicated", "statusNote": "The sorting-speed effect itself holds up: a comparison of seven indirect measures (Bar-Anan and Nosek 2014, N = 23,413) found the IAT had the best overall measurement quality. What the effect means is disputed, as the rest of this lesson shows.", "href": "https://doi.org/10.1037/0022-3514.74.6.1464"}
```

So far, nothing is controversial. The argument is about two further questions. Does a person's score stay put? And does it predict what they do?

## Question one: does the score stay put?

A test is **reliable** if it gives similar scores when the same person takes it again. Reliability over time is called **test-retest reliability**, and it is usually reported as a correlation between the two sittings.

Gawronski and colleagues (2017) followed people over time in two longitudinal studies. Implicit measures, including the IAT, were significantly less stable (weighted average r = .54) than matching explicit questionnaires (r = .75). This was not because the implicit measures were sloppy within a single sitting: their internal consistency was comparable. The scores simply moved more from one occasion to the next. A replication database lists a test-retest value of .44 for the IAT, though that figure comes from a secondary summary.

What does r = .54 mean for one person? Run it and see.

```viz
iat-retest-noise
```

At these values, many people who score in the top quarter one week are not in the top quarter the next time. That is fine for studying averages across hundreds of people, where the noise largely cancels. It is a problem for telling one person what their score "is".

```myth
Myth: An IAT score is a stable fact about you, like your height.
Fact: Implicit measures are clearly less stable over time than questionnaires about the same topics. Your score on one occasion is a noisy reading, and the next one may differ quite a lot.
```

## Question two: does it predict behaviour?

This is where the real fight is. The evidence comes as **correlations**, written r. A correlation of 0 means two measures have no linear relationship; 1 means they line up perfectly; values in between mean a tendency, with plenty of exceptions.

Two teams pooled the studies that measured both an IAT score and some behaviour or judgement. They reached different conclusions.

```study
{"who": "Greenwald, Poehlman, Uhlmann and Banaji", "year": "2009", "title": "Understanding and using the Implicit Association Test: III. Meta-analysis of predictive validity. Journal of Personality and Social Psychology, 97(1)", "method": "A meta-analysis of studies that measured both IAT scores and a behaviour or judgement.", "sample": "122 research reports, 184 samples, 14,900 participants.", "result": "Average IAT-behaviour correlation r = .274; for Black-White IATs, r = .236. Self-report measures averaged r = .361 overall but were weaker on socially sensitive topics, and for Black-White behaviour the IAT outperformed self-report.", "status": "disputed", "statusNote": "A second meta-analysis (Oswald and colleagues 2013) reached a much less favourable conclusion. The two teams disagree about which studies should count.", "href": "https://doi.org/10.1037/a0015575"}
```

```study
{"who": "Oswald, Mitchell, Blanton, Jaccard and Tetlock", "year": "2013", "title": "Predicting ethnic and racial discrimination: a meta-analysis of IAT criterion studies. Journal of Personality and Social Psychology, 105(2)", "method": "A meta-analysis of studies linking ethnic and racial IATs to measures of discrimination, using a broader set of correlations.", "sample": "Not stated in the research brief for this lesson.", "result": "IAT scores were poor predictors of every kind of criterion except brain activity, and did no better than simple explicit measures. The aggregate for Black-White IATs was r = .148 (as reported by Greenwald, Banaji and Nosek 2015).", "status": "disputed", "statusNote": "Greenwald, Banaji and Nosek (2015) replied that the lower figure comes mainly from including correlations where no prediction was expected. Critics do not accept that reply.", "href": "https://doi.org/10.1037/a0032734"}
```

Here are the two averages side by side, drawn as clouds of invented people with exactly those correlations.

```viz
iat-validity-compare
```

Look at the clouds before the numbers. Even the more favourable figure is a loose spread with a slight tilt. Squaring the correlation gives the share of differences in behaviour that line up with differences in the score: about 5.6% at r = .236 and about 2.2% at r = .148. Either way, knowing someone's score tells you very little about what that particular person will do.

Why do two careful teams disagree? Greenwald, Banaji and Nosek (2015) argued that the gap is mostly about **inclusion rules**: the second analysis included a substantial minority of correlations where there was no theoretical reason to expect the IAT to predict anything. They also argued that even a small correlation could matter for society, because it applies across many people and many decisions. Critics disagree on both points.

```check
{"id": "validity", "q": "Across all topics, Greenwald and colleagues (2009) found IAT-behaviour r = .274 and self-report-behaviour r = .361. What does this show?", "options": ["Self-report questionnaires predicted behaviour better than the IAT on average", "The IAT predicted behaviour better than self-report on every topic", "Neither measure predicted behaviour at all"], "answer": 0, "explain": "On average across topics, plain self-report did better. The exception they reported was Black-White behaviour, where self-report was weaker and the IAT came out ahead."}
```

## Does it measure something separate?

A deeper critique asks what the IAT measures at all. Schimmack (2021) reviewed the evidence and argued that there is little evidence of **discriminant validity**: evidence that the IAT captures an implicit attitude that is distinct from the attitudes people report. He estimated that about 20% of the variation in race IAT scores reflects racial preferences, and that explicit measures were more valid in every domain he examined. That is one researcher's review, and its conclusions are disputed, but it sharpens the question.

```myth
Myth: "Implicit" means the test has proven the bias is unconscious.
Fact: "Implicit" describes how the attitude is measured, through performance rather than self-report. Whether people are unaware of what it picks up is a separate question that the test does not settle.
```

## Can training change it?

If implicit bias drives unfair behaviour, reducing it should help. Forscher and colleagues tested this by pooling the research on procedures that try to change implicit measures.

```study
{"who": "Forscher and colleagues", "year": "2019", "title": "A meta-analysis of procedures to change implicit measures. Journal of Personality and Social Psychology, 117(3)", "method": "A meta-analysis of experiments that tried to shift scores on implicit measures, and in some cases also measured behaviour.", "sample": "492 studies, 87,418 participants.", "result": "Implicit measures could be changed, but the effects were weak (|d| below .30), mostly short-term, and possibly inflated by bias. Effects on behaviour were weaker still, and there was no clear evidence that behaviour changed.", "status": "not-tested", "statusNote": "This is a large synthesis, not a replication, and no independent check of its conclusion was read for this lesson.", "href": "https://doi.org/10.1037/pspa0000160"}
```

So a workshop can nudge a score for a while. Whether that nudge leads to fairer decisions has not been shown.

## What still stands

Here is a fair summary, sorted by how well each claim is supported.

**Defensible.** The sorting-speed effect is real and repeatable. Group-level patterns across many people may be informative. And, separately from the IAT, field studies show that discrimination exists (the previous lesson).

**Not well supported.** Using one person's IAT score to diagnose them, or to predict how they will behave. And the claim that training reliably removes bias.

If you take an IAT yourself, the honest reading is modest. Your result says something about how quickly you sorted those particular pairings on that particular day. It is not a verdict on your character, and it is not a forecast of your behaviour.

Many researchers now prefer the terms "implicit measures" or "automatic associations" to "unconscious bias".

```check
{"id": "use", "q": "A company wants to screen job applicants with the IAT and reject those with high bias scores. Based on this lesson, what is the main problem?", "options": ["The IAT is illegal to use", "Individual scores are noisy from one occasion to the next and only weakly predict behaviour", "The IAT only works on flowers and insects"], "answer": 1, "explain": "The main problems are low test-retest stability and weak links to individual behaviour. Neither makes the score fit for judging one person."}
```

```note What researchers still argue about
**Are small correlations meaningful?** Greenwald and colleagues argue correlations of .1 to .2 can add up to real effects across many people and decisions. Critics say they are too weak to guide interventions.

**One system or two?** Do implicit and explicit attitudes reflect separate mental systems, or two ways of measuring the same attitude?

**What changes behaviour?** If shifting implicit scores does not reliably change what people do, what does? Changing how decisions are made, such as blind review and standard criteria, is often proposed as more promising, but this lesson's sources do not test it directly.
```
