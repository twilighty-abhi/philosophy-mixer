---
title: How stable is personality?
minutes: 40
summary: Is the 70-year-old the same person as the 17-year-old? The answer depends on which kind of stability you mean. This lesson separates keeping your rank from changing on average, and shows how both happen across life.
---

Imagine ranking everyone in a school year by how organised and reliable they are. Fifty years later, you rank the same people again.

Two things turn out to be true at once. The second ranking is only loosely related to the first: plenty of the tidiest teenagers are no longer near the top. Yet the group as a whole has become, on average, more organised and calmer than it was at school.

```check
{"id": "hook", "q": "Can a group of people become more conscientious on average while their ranking relative to each other changes a lot?", "options": ["No: if the average rises, everyone must keep their place", "Yes: the average and the ranking are measured separately and can change independently", "Only if the test was changed"], "answer": 1, "explain": "Yes. Whether people keep their rank and whether the group average moves are two different questions, answered with two different statistics."}
```

## Two kinds of stability

**Rank-order stability** asks whether people keep their position relative to each other. Is the most extraverted 17-year-old still among the most extraverted at 67? It is measured with a correlation between scores at two times. A correlation of 1 would mean nobody changed places.

**Mean-level change** asks whether the group average moves. Do people, on average, become more agreeable as they get older?

A third question, **individual-level change**, asks how much a particular person changes, whatever the group does.

These can come apart. A group can keep almost the same ranking while everyone moves up together. Or the ranking can be shuffled while the average stays still. Try it.

```viz
personality-rank-vs-mean-change
```

The first preset uses real figures from a 50-year study, described below. Notice how much shuffling a correlation of .31 allows, even while the whole group drifts upwards.

```myth
Myth: If people keep their rank, their personality has not changed.
Fact: Mean levels can shift while ranks stay similar. Everyone can become calmer with age and still be in roughly the same order as before.
```

## Stability rises with age

```study
{"who": "Roberts and DelVecchio", "year": "2000", "title": "The rank-order consistency of personality traits from childhood to old age. Psychological Bulletin", "method": "A meta-analysis of longitudinal studies, comparing rank-order correlations at different ages while holding the gap between tests constant at about 6.7 years.", "sample": "152 longitudinal studies, giving 3,217 test-retest correlations.", "result": "Consistency rose from .31 in childhood to .54 in the college years, .64 at age 30, and a plateau of about .74 between ages 50 and 70. Longer gaps between tests gave lower consistency. Temperament measures in childhood were less consistent than adult traits.", "status": "replicated", "statusNote": "Rated replicated in the course's replication notes, though the evidence there is this meta-analysis itself. Later large studies (Specht and colleagues 2011; Damian and colleagues 2019) are consistent in broad terms.", "href": "https://doi.org/10.1037/0033-2909.126.1.3"}
```

```viz
personality-stability-by-age
```

So personality settles as you age, but it never sets completely. Even the plateau of about .74 leaves room for people to change places.

The meta-analysis also found that **temperament** measures in childhood were less consistent than adult traits. That fits week 4: early style carries forward, but loosely. And remember that these figures hold the gap between tests at about 6.7 years. The meta-analysis also found that longer gaps go with lower consistency, so a correlation always needs its time interval beside it.

Later work refined this. In a large German sample of 14,718 adults, Specht and colleagues (2011) found that rank-order stability for four of the Big Five (emotional stability, extraversion, openness and agreeableness) followed an **inverted U**: rising to a peak between about 40 and 60, then falling again. Conscientiousness was the exception, with stability that kept rising.

```check
{"id": "stability", "q": "In Roberts and DelVecchio's meta-analysis, at what age was rank-order consistency highest?", "options": ["In childhood", "In the college years", "Between 50 and 70"], "answer": 2, "explain": "Consistency rose from .31 in childhood to a plateau of about .74 between 50 and 70."}
```

## Fifty years on

Correlations shrink as the gap between measurements grows, so the hardest test is a very long gap.

```study
{"who": "Damian, Spengler, Sutu and Roberts", "year": "2019", "title": "Sixteen going on sixty-six: a longitudinal study of personality stability and change across 50 years. Journal of Personality and Social Psychology", "method": "People were assessed in adolescence and again 50 years later, with extra samples used to check the results.", "sample": "1,795 people in the United States.", "result": "Average rank-order stability over 50 years was .31 after correcting for measurement error (.23 uncorrected). Average mean-level change was about half a standard deviation, in the direction of maturity. Between 20% and 60% of people showed reliable individual change on each trait. Gender played little role.", "status": "not-tested", "statusNote": "Not replicated: 50-year studies of this kind are very rare.", "href": "https://doi.org/10.1037/pspp0000210"}
```

That one study shows both halves of the answer. Over half a century, people's ranking is only loosely preserved, many individuals change reliably, and the group as a whole has matured.

Two more figures from the same study are worth knowing. The share of people showing **reliable individual change**, a change bigger than measurement error alone would produce, ranged from 20% to 60% depending on the trait. And **profile stability**, how similar the overall shape of a person's five scores stayed, was .37. Your pattern of relative highs and lows is somewhat recognisable after 50 years, but far from preserved.

A correlation of .31 over half a century is not nothing. It means a teenager's score still tells you something about the 66-year-old. But it is far from a fixed self.

## Which way do people change?

```study
{"who": "Roberts, Walton and Viechtbauer", "year": "2006", "title": "Patterns of mean-level change in personality traits across the life course. Psychological Bulletin", "method": "A meta-analysis of mean-level change in longitudinal studies.", "sample": "92 samples.", "result": "On average people increased in social dominance (a part of extraversion), conscientiousness and emotional stability, especially between 20 and 40. Social vitality and openness rose in adolescence and fell in old age. Agreeableness changed only in old age. Four of six trait categories changed in middle and old age.", "status": "replicated", "statusNote": "Replicated in broad direction: Bleidorn and colleagues (2013) found maturation in early adulthood across 62 nations.", "href": "https://doi.org/10.1037/0033-2909.132.1.1"}
```

The broad pattern has a name: the **maturity principle**. In adulthood, people tend to become more emotionally stable, more conscientious and more agreeable. A review by Roberts and Mroczek (2008) adds that most of this happens between 20 and 40, but change continues in middle and old age, and how much each person changes is tied to their life experiences.

```myth
Myth: Older people are grumpy.
Fact: On average, agreeableness and emotional stability are higher in older adults than in younger ones. Grumpy older people exist, but they go against the average trend.
```

## Why do people mature?

There are two main explanations.

**Social-investment theory** says people mature because they take on adult roles: a job, a partner, children. These roles reward reliability and calm, and people grow into them.

**Five-factor theory** says maturation is mainly intrinsic, a biological process that unfolds regardless of circumstances.

Bleidorn and colleagues (2013) tested this across cultures, with an internet sample of 884,328 young adults from 62 nations. They found strong evidence that maturation is universal: from early to middle adulthood, people became more agreeable, more conscientious and less neurotic. But the timing differed: in cultures where adult responsibilities start earlier, maturation started earlier too. That pattern fits social-investment theory.

Life events point the same way. In the German sample, Specht and colleagues found two things at once. Personality predicted which major life events people went on to experience, a **selection effect**. And personality changed in response to those events, a **socialisation effect**. Change is not just a clock ticking.

The two effects can form a loop. Your traits make some life events more likely; those events then nudge your traits; the nudged traits shape what happens next. This is one reason why separating "who you are" from "what happened to you" is so hard over a lifetime.

Genes are part of the story, but perhaps a smaller part of the *rise* in stability than you might expect. A meta-analysis of 24 behaviour-genetic studies with 21,057 sibling pairs (Briley and Tucker-Drob 2014) found that the genetic contribution to stability was moderate and roughly constant across ages. What grew was the environmental contribution, from near zero in early childhood to moderate in adulthood. So the rise in stability with age is mainly environmental.

Put together, these findings give a picture of two sources of stability. Genes make a moderate contribution that stays roughly constant across ages. Environments account for the rise in stability, and the roles and events people move through are linked to change. One hopeful reading is that if environments help hold personality in place, changed environments may help move it. That is the subject of the next lesson.

## Cautions

Three things to keep in mind when reading these findings.

- **Self-reports** can change partly because people reinterpret the questions as they age, not only because they change.
- **Cohort effects** can look like age effects in studies that compare different generations at one time, as you saw in week 4.
- **Samples** are mostly Western, educated and well-off.

## A balanced answer

Personality is moderately stable, increasingly so with age, with a persistent drift towards maturity. The claim that personality is "set like plaster" by 30 is too strong; it is often attributed to the position of Costa and McCrae, though the course did not check that attribution. The opposite claim, that personality changes freely, is also too strong.

```myth
Myth: Personality is fixed by the age of 30.
Fact: Stability rises with age but never reaches 1, and mean-level change continues through middle and old age. Over 50 years, rank-order stability was only about .31 after correction.
```

```note What researchers still argue about
**Biology or roles?** How much of maturation is intrinsic and how much is driven by adult roles is still debated.

**Can self-reports track change?** People may reinterpret the questions as they age.

**Why do some people change more?** Individual differences in change are large and not well explained.

**Culture.** Whether cultural differences in the timing of maturation are caused by social roles, or by something that goes along with them, is unclear.
```
