---
title: The person-situation debate
minutes: 40
summary: In 1968 Walter Mischel argued that traits predict what people do in any one situation surprisingly poorly. The argument that followed reshaped personality psychology, and its resolution explains when you can and cannot predict someone's behaviour.
---

Think of a colleague you would describe as honest. Now imagine her in three situations: finding a wallet on the street, filling in an expense claim, and being asked by a friend whether she likes his new haircut.

Would she behave equally honestly in all three? Would knowing her honesty in one tell you much about the others?

```check
{"id": "hook", "q": "If you know how a person scored on a trait questionnaire, how well does that usually predict what they do in one particular situation?", "options": ["Very well: the correlation is usually above .70", "Modestly: correlations are often around .30 or lower", "Not at all: the correlation is zero"], "answer": 1, "explain": "Modestly. That observation, made forcefully by Walter Mischel in 1968, started one of the longest arguments in psychology."}
```

## Mischel's challenge

In his 1968 book *Personality and Assessment*, Walter Mischel reviewed the research on traits and behaviour. His conclusion was blunt. Correlations between a trait measure and what a person actually did in a particular situation rarely rose above about **.30**. He called this ceiling the **personality coefficient**.

Mischel argued that situations predict behaviour better than traits, and that people see more consistency in each other than is really there. (The book is confirmed to exist, but the course did not check the .30 figure in it directly; it is the figure the book is known for.)

This mattered well beyond the university. If traits explain so little, what is personality psychology for? And why should employers use personality tests to choose staff? The long argument that followed is called the **person-situation debate**.

## Is .30 small?

A correlation runs from 0 (no relationship) to 1 (a perfect one). Squaring it gives the share of the differences between people that it accounts for. Squared, .30 is .09: just **9%**. That sounds feeble.

But small compared with what? Two comparisons changed the debate.

First, the yardstick from the last lesson. Across a century of social psychology, the typical effect was about **r = .21**, according to a summary of Richard and colleagues (2003). By that standard, .30 is above average.

Second, situations themselves. Funder and Ozer (1983) took famous experiments showing the power of the situation and re-expressed their results as correlations. According to secondary summaries of the paper, these came out at roughly **.36 to .42**, and the experiments included Milgram's obedience studies. The course could not read the paper's own summary, so treat the exact range as uncertain. The point does not depend on it: the famous power of situations turned out to be about the same size as the power of traits.

Neither is tiny. Neither explains most of what people do on its own.

That is the key reframing. The debate began as "traits or situations: which matters?" and became "both matter, by similar amounts, and each explains only part of behaviour". Once both sides used the same yardstick, the contest looked less like a knockout and more like a draw.

Try the simulation below. Start at .30 with one day, then use the buttons and the sliders.

```viz
person-situation-correlation-aggregation
```

At .30, the cloud of dots barely tilts. You could not predict any one person's behaviour on one day from their trait score. Now move the days slider.

## Aggregation

One behaviour on one occasion is a noisy measure. Your friend might be quiet on Tuesday because she slept badly, or because the people around her were strangers.

**Aggregation** means averaging behaviour across many occasions. The day-to-day noise tends to cancel out, and the stable difference between people shows through. Someone who is more talkative *on average over a month* is quite predictable, even if on any given day she might be quiet.

So Mischel was right about single situations, and trait researchers were right about averages. They were answering different questions.

An everyday comparison helps. Whether it rains on any particular day in your city is hard to predict a week ahead. But which of two cities gets more rain over a year is easy to say. Behaviour is similar: any single act is shaped by a crowd of momentary influences, while the long-run average reveals the stable difference between people. In the simulation, moving from one day to thirty raises the correlation a great deal. Real gains are smaller, because situations are not pure noise, but the direction is the same.

```myth
Myth: A correlation of .30 means the trait is useless.
Fact: It is above the typical effect in psychology, and about the size of famous situational effects. Across many occasions, averaged behaviour can be predicted much better than a single act.
```

## Traits as distributions

William Fleeson found a way to look directly at how much people vary.

```study
{"who": "Fleeson", "year": "2001", "title": "Toward a structure- and process-integrated view of personality: traits as density distributions of states. Journal of Personality and Social Psychology", "method": "Experience sampling: people reported how they were behaving several times a day in daily life, for two to three weeks, on Big Five-related behaviours. Three studies.", "sample": "Three experience-sampling studies; sample sizes are not given in the paper's summary.", "result": "Variation within each person was high: the typical person showed nearly all levels of every trait in daily life. Yet each person's average level was almost perfectly stable. How much a person varied was itself a stable difference, and variation in extraversion tracked situations that called for it.", "status": "not-tested", "statusNote": "The course did not read a later replication, so the status is unconfirmed, though experience sampling has since become a common method.", "href": "https://doi.org/10.1037/0022-3514.80.6.1011"}
```

**Experience sampling** means asking people to report what they are doing or feeling at many moments in their everyday lives, instead of asking them once to sum themselves up.

Fleeson's proposal is that a trait is best seen as a **density distribution of states**: a picture of how often you are at each level. An extravert is not someone who is always outgoing. She is someone whose distribution of moments sits further towards the outgoing end, while still including quiet ones.

```check
{"id": "density", "q": "Fleeson found that people show nearly every level of a trait in daily life, yet their averages are very stable. What does this suggest a trait is?", "options": ["A fixed level of behaviour you show all the time", "The distribution of how often you are at each level", "An illusion created by questionnaires"], "answer": 1, "explain": "A density distribution of states. People vary a lot from moment to moment, but where their distribution is centred is a stable difference between them."}
```

## If-then signatures

Mischel himself did not conclude that personality was an illusion. With Shoda he proposed a different kind of consistency.

```study
{"who": "Mischel and Shoda", "year": "1995", "title": "A cognitive-affective system theory of personality. Psychological Review", "method": "A theory paper. It proposes that people differ in which thoughts and feelings particular situations call up, and in how these connect.", "sample": "Not applicable: a theory paper, supported mainly by the summer-camp study below.", "result": "Stable personality shows up as patterns of the form 'if situation A, then she does X; if situation B, then she does Y', alongside stable average levels.", "status": "not-tested", "statusNote": "The course found no independent test of the theory. Its main evidence comes from one observational dataset.", "href": "https://doi.org/10.1037/0033-295x.102.2.246"}
```

These patterns are called **if-then signatures**. Two people can have the same average aggression and still differ completely in *when* they are aggressive.

```viz
person-situation-if-then-signatures
```

The evidence came from a summer camp.

```study
{"who": "Shoda, Mischel and Wright", "year": "1994", "title": "Intraindividual stability in the organization and patterning of behavior. Journal of Personality and Social Psychology, 67(4)", "method": "Children at a residential summer camp were observed over six weeks, averaging 167 hours of observation per child. Their behaviour was coded by the type of situation, such as being teased by a peer or warned by an adult.", "sample": "Children at one summer camp. The number of children is not confirmed.", "result": "Each child's situation-behaviour profile was fairly stable across the summer. Average stability was .47 for verbal aggression, .41 for compliance, .28 for whining and .19 for prosocial talk.", "status": "not-tested", "statusNote": "A single observational dataset with no independent replication found. The findings are reported here as described in Mischel and Shoda (1995).", "href": "https://doi.org/10.1037/0022-3514.67.4.674"}
```

So consistency can live in the *pattern* of variation, not only in the average.

```myth
Myth: Mischel proved that traits do not exist.
Fact: He showed that predicting a single act in a single situation from a trait is limited. His later work looked for stable personality in if-then patterns across situations.
```

```myth
Myth: Being consistent means behaving the same way everywhere.
Fact: A person can be highly consistent in how they vary: reliably aggressive when teased, reliably calm when warned. That stable pattern is part of their personality.
```

## Persons, situations and behaviours

David Funder (2006) suggested ending the contest. He described a **personality triad**: behaviour depends on the person, the situation and the behaviour itself, and researchers should study all three together rather than set them against each other.

The practical upshot is a division of labour:

- To predict how someone behaves **on average, over time and across settings**, traits work well.
- To understand **a specific moment**, look hard at the situation.
- In both cases, expect a lot of variation, within people as well as between them.

None of this makes prediction easy. Even with traits and situations combined, a lot of what any one person does at any one moment stays hard to forecast. What the debate achieved was a clearer sense of which questions personality can answer well, such as who will tend to be more sociable over the coming year, and which it answers poorly, such as what one person will do in one meeting tomorrow.

Back to your honest colleague. Her average honesty probably does predict how she behaves across many situations. But whether she praises the haircut may depend on the situation and her if-then signature far more than on her trait score.

```note What researchers still argue about
**How to describe situations.** There is still no agreed way to classify situations, which makes them hard to compare across studies.

**Signal or noise?** How much of people's moment-to-moment variation is meaningful, and how much is measurement error?

**Do signatures add anything?** Whether if-then profiles predict behaviour better than simple averages is still debated.

**Lab and life.** How well behaviour in experiments matches behaviour in daily life is unresolved.
```
