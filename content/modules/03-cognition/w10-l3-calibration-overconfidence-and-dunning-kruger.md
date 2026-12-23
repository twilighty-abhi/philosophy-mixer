---
title: Calibration, overconfidence and the Dunning-Kruger effect
minutes: 45
summary: Why people are so often sure and wrong, what the famous Dunning-Kruger graph really shows once you account for statistics, and practical habits that make your confidence more trustworthy.
---

Do you know how a zip works? On a scale from 1 (not at all) to 7 (completely), rate your understanding right now.

Now, in your head or on paper, explain step by step how it works. How do the teeth lock? What does the slider actually do to them? Why does pulling it up close the gap?

Rate yourself again.

```check
{"id": "hook", "q": "When researchers asked people to rate their understanding of everyday devices, write a detailed explanation, then rate again, what happened to the ratings?", "options": ["They went up, because explaining reminded people how much they knew", "They stayed about the same", "They went down"], "answer": 2, "explain": "They went down. Trying to explain exposed gaps that the first rating had glossed over. People had mistaken familiarity with a device for understanding how it works."}
```

That drop is a small, personal version of the subject of this lesson: the gap between how sure we feel and how right we are.

## Being calibrated

You met **calibration** in the last lesson. A well-calibrated person is right about 70% of the time when they say they are 70% sure, and about 90% of the time when they say 90%.

Most people are not like that. In early studies, Fischhoff, Slovic and Lichtenstein (1977) asked people general-knowledge questions and how confident they were in each answer. When people said they were certain, they were still wrong a good deal of the time. At the top of the confidence scale, confidence outran accuracy. Overconfidence on general-knowledge questions is one of the most reliable findings in judgement research.

Test yourself before reading further.

```viz
overconfidence-calibration-game
```

## Three kinds of overconfidence

"Overconfident" can mean three different things. Moore and Healy (2008) separated them:

- **Overestimation**: thinking your own performance is better than it is. "I got 9 out of 10" when you got 6.
- **Overplacement**: thinking you are better than other people. "I did better than most of the class."
- **Overprecision**: being too sure that your estimate is exactly right, for instance giving a range that is too narrow. "The population is between 2 and 2.5 million" when you should have said "between 1 and 5 million".

Their model also explains a puzzle. These forms can point in opposite directions. On hard tasks, people tend to overestimate their own score but **underplace** themselves, believing others did better. On easy tasks, the reverse: they underestimate their score but overplace themselves. The reason, in their model, is that you know your own performance better than you know anyone else's.

```check
{"id": "hard-task", "q": "You take a very hard exam. According to Moore and Healy, what are you most likely to believe?", "options": ["I did better than I really did, but worse than most other people", "I did worse than I really did, and better than most people", "I judged both my score and my rank accurately"], "answer": 0, "explain": "On hard tasks people tend to overestimate their own performance and underplace themselves. On easy tasks the pattern flips."}
```

## The Dunning-Kruger effect

In 1999 Kruger and Dunning published a paper with a memorable title: "Unskilled and unaware of it".

```study
{"who": "Kruger and Dunning", "year": "1999", "title": "Unskilled and unaware of it: how difficulties in recognizing one's own incompetence lead to inflated self-assessments. Journal of Personality and Social Psychology", "method": "Students took tests of humour, logical reasoning and grammar, then estimated their own score and their percentile rank compared with other students.", "sample": "Four studies with Cornell undergraduates: 65 (humour), 45 (logical reasoning), 84 (grammar) and 140 (logical reasoning with training).", "result": "The bottom quarter of scorers greatly overestimated their rank: across the studies they scored around the 12th percentile but estimated the 62nd. The top scorers slightly underestimated theirs.", "status": "disputed", "statusNote": "Statistical critiques argue that noise and regression to the mean produce much of the famous pattern. A large later replication (Jansen and colleagues 2021) still found low performers less able to judge whether their own answers were correct.", "href": "https://doi.org/10.1037/0022-3514.77.6.1121"}
```

```viz bars
{"title": "Actual versus estimated percentile for the bottom quarter of scorers (Kruger and Dunning 1999)", "series": ["Actual percentile", "Estimated percentile"], "groups": [{"label": "Across the studies", "values": [12, 62]}, {"label": "Humour study", "values": [12, 58]}], "unit": "", "caption": "The bottom quarter thought they were above the middle of the group. Note what they did not think: that they were near the top."}
```

The authors' explanation was a **double burden**: the skills you need to do a task well are often the same skills you need to notice your own mistakes. So low performers lack both.

```myth
Myth: The Dunning-Kruger effect means stupid people think they are geniuses.
Fact: Low performers do overestimate, but in the original studies they placed themselves around or a little above average, not at the top.
```

## The statistical critique

There is a problem with how the original graph was made. It has two ingredients.

The first is **regression to the mean**. Suppose skill and self-estimates are only loosely related. Now sort people by their test score. The people at the very bottom got there partly through real low skill and partly through bad luck on the day. Their self-estimates do not share that bad luck, so on average those estimates land closer to the middle, which means above their score. The same logic, reversed, pulls the top group's estimates down.

The second is the **better-than-average effect**: on average, people think they are above average. That lifts every group's estimate.

Put those two together and you get the famous graph, **even if everyone's self-assessment is equally accurate**. Nobody needs a special blind spot. See for yourself.

```viz
overconfidence-dunning-kruger-noise
```

Start with the first preset. Every simulated person reads their own skill with the same, rather poor, accuracy. Nobody in the bottom quarter is any worse at self-judgement than anyone in the top quarter. Yet the bottom group's self-estimates sit far above their actual scores, and the top group's sit below. Now slide the correlation up towards 0.95: the lines close together. Set the shift to zero: the whole self-estimate line drops. The shape of the famous graph comes from those two settings, not from a special flaw in low performers.

That is why researchers needed better tests than the quarter plot.

```study
{"who": "Gignac and Zajenkowski", "year": "2020", "title": "The Dunning-Kruger effect is (mostly) a statistical artefact: valid approaches to testing the hypothesis with individual differences data. Intelligence", "method": "People rated their own intelligence and took a reasoning test (Raven's Advanced Progressive Matrices). The authors used two tests that avoid the regression problem: one asks whether self-estimates are less accurate among low scorers (a Glejser test), the other looks for a curve in the relation (quadratic regression).", "sample": "929 community participants.", "result": "The usual quarter-by-quarter plot looked like the classic pattern. But the Glejser correlation was r = -.05 (95% CI -.11 to .02, p = .132), and the curve term explained no more than 1% of variance (p = .545). The link between self-estimated and measured intelligence was essentially a straight line. The better-than-average effect was large (d = 1.71).", "status": "disputed", "statusNote": "Critics have replied, for example arguing that the result depends on how self-ratings were coded, or that a small effect remains. This course found those replies only through secondary searches and has not read them.", "href": "https://doi.org/10.1016/j.intell.2020.101449"}
```

Their conclusion: in this data, the effect may be much smaller than usually reported.

## What survives

The critique does not wipe the slate clean. The basic observation, that low performers overestimate themselves more than high performers do, is consistent across studies, and it is not a pure artefact in every analysis.

```study
{"who": "Jansen, Rafferty and Griffiths", "year": "2021", "title": "A rational model of the Dunning-Kruger effect supports insensitivity to evidence in low performers. Nature Human Behaviour", "method": "Built a mathematical model in which the pattern can come from prior beliefs about ability, from low performers being worse at judging whether each answer is correct, or both. Then ran a large replication of the original paper and compared versions of the model.", "sample": "About 4,000 participants in each of two studies.", "result": "The best-fitting version included low performers being less able to judge whether their own answers were correct, in grammar and logical reasoning.", "status": "not-tested", "statusNote": "New results that have not themselves been replicated. They support a narrower version of the original claim.", "href": "https://doi.org/10.1038/s41562-021-01057-0"}
```

So the honest summary is: part of the famous graph is statistics, part may be a real but more modest difference in how well people judge their own answers. Researchers still argue about the size of each part. Try the last preset in the model above to see how a real difference adds to the noise.

```myth
Myth: The "Mount Stupid" graph comes from the Dunning-Kruger paper.
Fact: The popular curve where confidence peaks on "Mount Stupid", crashes into a "valley of despair" and slowly recovers is not a result from Kruger and Dunning's paper. It is an internet creation and is not evidence of anything.
```

## The illusion of explanatory depth

Back to the zip. Rozenblit and Keil (2002) ran that exact procedure.

```study
{"who": "Rozenblit and Keil", "year": "2002", "title": "The misunderstood limits of folk science: an illusion of explanatory depth. Cognitive Science", "method": "People rated how well they understood everyday devices such as zips, toilets and locks, wrote detailed explanations of how they work, then rated their understanding again.", "sample": "Not given in this course's sources.", "result": "Ratings fell after explaining. People had overestimated their grasp of how things work, mistaking a sense of familiarity for understanding.", "status": "replicated", "statusNote": "The drop in self-rated understanding was found again in Crawford and Ruscio's 2021 replications. A formal replication project for the original studies was not checked.", "href": "https://doi.org/10.1207/s15516709cog2605_1"}
```

This is the **illusion of explanatory depth**: believing you understand something in detail until you try to explain it.

Fernbach and colleagues (2013) extended it to politics. They reported that asking people to explain how a policy would work, instead of giving reasons for their view, lowered their sense of understanding and made their political positions less extreme. The first part held up. The second did not: Crawford and Ruscio (2021) ran three preregistered close replications, with 306, 405 and 343 people. Participants again reported understanding less after explaining, but how extreme their policy views were did not change.

## Habits for better calibration

Overconfidence matters for learning. A review of study techniques (Dunlosky and colleagues 2013) rated practice testing and spaced practice as high-utility, and highlighting and rereading as low-utility. Those low-utility methods are exactly the ones that make students feel they know more than they do.

Confidence is not a fixed trait. It varies by task and can become better calibrated with practice. Five habits help:

1. **Write down your confidence, then score it.** The game above is one way. Keep doing it with your quiz answers in this course.
2. **Explain it step by step in your own words.** The gaps you find are the illusion of explanatory depth, caught early.
3. **Take practice tests under exam-like conditions.** They give your meta level honest data.
4. **Ask "what would change my mind?"** If nothing would, your confidence is not tracking evidence.
5. **Use ranges.** Give an interval you are 90% sure contains the answer, then check how often it really does. If it is much less than 9 times in 10, widen your ranges.

```myth
Myth: Experts are never overconfident.
Fact: Experts are overconfident too, particularly in uncertain fields. Week 8's lesson on when to trust expert intuition covers this.
```

```note What researchers still argue about
**Artefact or real?** Some argue the Dunning-Kruger pattern mostly reflects statistics plus the better-than-average belief. Others argue that a real metacognitive difference remains once those are accounted for.

**A general trait?** Is overconfidence a stable part of someone's personality, or specific to each task?

**How to correct it.** Feedback helps, but only if people pay attention to it.
```
