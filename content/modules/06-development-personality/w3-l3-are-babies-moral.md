---
title: Are babies moral? Helping, fairness and the evidence
minutes: 45
summary: The famous helper and hinderer studies, what happened when 37 labs tried to repeat them, what toddlers' spontaneous helping shows, and how fairness develops differently across societies.
---

A baby watches a little puppet show. A character is trying to climb a hill. Another character comes along and helps push it up. In a second show, a different character pushes it back down.

Then the baby is offered the two characters, the helper and the hinderer, and reaches for one.

```check
{"id": "hook", "q": "In the original 2007 study, nearly all of a small group of 6-month-olds reached for the helper. In a 2025 study across 37 labs with 567 babies, what share reached for the helper?", "options": ["About 90%, confirming the original", "About two-thirds", "About half, no different from chance"], "answer": 2, "explain": "49.34%, statistically the same as choosing at random. The large preregistered test did not find the preference. This lesson explains how a famous finding and a careful null can both exist."}
```

That gap is the story of this lesson. It is also one of the clearest examples of how the replication movement has changed developmental psychology.

## The claim: an early moral sense

Kiley Hamlin, Karen Wynn and Paul Bloom proposed that babies have an early, perhaps innate, tendency to evaluate others by how they treat third parties. Before they can talk or walk, on this view, babies are already sorting people into good and bad. Bloom later developed the idea in his 2013 book *Just Babies*.

The method is simple. Babies watch a short show in which a character is helped or hindered. Then they choose between the helper and the hinderer, by reaching or by looking. Researchers count how many pick the helper. If babies have no preference, about half should pick each one: **chance** is 50%.

```study
{"who": "Hamlin, Wynn and Bloom", "year": "2007", "title": "Social evaluation by preverbal infants. Nature", "method": "Babies watched a character being helped or hindered as it tried to climb a hill, then chose between the helper and the hinderer.", "sample": "6- and 10-month-olds. In the main choice experiment, according to the later ManyBabies 4 paper, 12 of 12 six-month-olds and 14 of 16 ten-month-olds reached for the helper. Totals across the other experiments were not confirmed.", "result": "Babies preferred helpers to hinderers, helpers to neutral characters, and neutral characters to hinderers.", "status": "failed", "statusNote": "Failed in the largest preregistered test (ManyBabies 4). Smaller attempts are mixed: some labs report a helper preference, others find chance.", "href": "https://doi.org/10.1038/nature06288"}
```

Twelve out of twelve is striking. But twelve is also a very small number of babies.

## What replications found

Other labs tried to repeat this kind of study.

Two replication attempts of a related 2011 version tested 9-month-olds. The original had found 75% choosing the helper. The replications found 62.5% and 50%, neither significantly different from chance. Their authors suggested differences in method, or a smaller true effect.

A replication with 14 to 16-month-olds, run with procedural advice from Hamlin herself, found that 16 of 32 babies reached for the helper: exactly half.

Then came the biggest test.

```study
{"who": "Lucca and colleagues (ManyBabies 4)", "year": "2025", "title": "Infants' social evaluation of helpers and hinderers: a large-scale, multi-lab, coordinated replication study. Developmental Science, 28(1)", "method": "A preregistered replication of the hill task, using a standard video version, a nonsocial control condition and reaching as the measure. In the control, a character pushed an object up or down, with no social meaning.", "sample": "37 labs on five continents. 1,018 babies tested, 567 included, aged 5.5 to 10.5 months.", "result": "49.34% chose the helper in the social condition, and 55.85% chose the up-pushing character in the nonsocial one. Neither differed from chance or from each other. The authors concluded the effect is weaker, absent, or develops later than first estimated in this hill task.", "status": "failed", "statusNote": "This is the replication, and it failed. A correction notice exists that the course's fact-checkers could not read, so these figures come from the original abstract.", "href": "https://doi.org/10.1111/desc.13581"}
```

**Preregistered** means the researchers published their methods and analysis plan before collecting data, so they could not adjust them afterwards to find a result. Combined with 567 babies, that makes this a much stronger test than any earlier study.

The nonsocial control was a clever addition. Suppose babies had chosen the helper, but had also chosen the character that pushed an object uphill just as often. Then the preference might be about upward movement, not about helping. In the event, neither condition differed from chance, so there was no preference left to explain.

Here is the whole record in one view.

```viz
helper-hinderer-record
```

## How could the early studies have found it?

Before ManyBabies 4, a 2018 meta-analysis pooled published and unpublished studies of babies aged 4 to 32 months. About two in three babies chose the prosocial character. But the analysis also found evidence of **publication bias**: studies finding a preference were more likely to be published, so the published picture was inflated. A later summary of that meta-analysis, which the fact-checkers saw only second-hand, reported 0.68 choosing the prosocial agent, falling to 0.64 after adjusting for bias.

You can see how this happens in the simulation below. Set the true preference to 50%, so babies really are choosing at random. Run lots of small studies, then hide the non-significant ones.

```viz
infant-study-file-drawer
```

With 16 babies per study, chance alone sometimes produces a striking result. If only those results get published, the literature shows a preference that is not there. With 567 babies, chance cannot fool you nearly as easily.

```check
{"id": "drawer", "q": "The meta-analysis found about two in three babies chose the prosocial character, plus publication bias. ManyBabies 4 then found 49.34% in the hill task. What is the most reasonable reading?", "options": ["The effect is large and settled", "Published effects were probably inflated, and the helper preference in the hill task may be weak, absent or later-developing", "Babies in ManyBabies 4 could not see the screen"], "answer": 1, "explain": "Publication bias inflates published results, and the largest, preregistered test found chance. That does not prove babies have no social evaluation, but it means this famous task does not reliably show it."}
```

One caution about what is left. The meta-analysis found larger effects for giving versus taking than for helping versus hindering. ManyBabies 4 tested only the hill task. So the null result does not automatically cover every kind of prosocial contrast.

```myth
Myth: Failed replications prove babies have no social understanding.
Fact: They show that a specific task is much less reliable than first reported. Whether babies evaluate others in other ways is a separate, open question.
```

## What would a preference even mean?

Even when babies did reach for helpers, the reason was argued about. Scarf and colleagues argued in 2012 that the results could reflect **simple association**: in the original shows, the climber bounced after being helped but not after being hindered, so babies might have liked the character linked with the bouncing. Hamlin and colleagues disputed this.

Moral evaluation, low-level features of the display such as movement patterns, or simple social preferences could each produce the same reach. This is the rich versus lean argument from week 1, in a new setting. A reach tells you which character the baby wanted, not why she wanted it.

## Toddlers who help

A different line of work asks not what babies prefer, but what toddlers do.

```study
{"who": "Warneken and Tomasello", "year": "2006", "title": "Altruistic helping in human infants and young chimpanzees. Science", "method": "Toddlers watched an adult struggle with simple tasks, such as picking up a dropped item or opening a cabinet, without being asked for help or rewarded.", "sample": "Children as young as 18 months, and three young chimpanzees.", "result": "The toddlers readily helped the adult reach their goals in a variety of situations. The chimpanzees showed similar but less robust helping.", "status": "not-tested", "statusNote": "No source on replications of this study was read for this course, so its status is unconfirmed. Some other studies argue helping depends on context and on the child's own interest.", "href": "https://doi.org/10.1126/science.1121448"}
```

This points to an early motivation to help, without needing to be taught or paid. But it is a claim about helping behaviour, not about moral judgement.

```myth
Myth: Children are selfish until they are taught to share.
Fact: Toddlers help spontaneously in many situations. Helping also depends on context and on parenting.
```

## Fairness across seven societies

Fairness gives a clearer picture of how biology and culture work together.

There are two kinds of dislike of unfairness. **Disadvantageous inequity aversion** is disliking it when someone else gets more than you. **Advantageous inequity aversion** is disliking it when *you* get more than someone else.

```study
{"who": "Blake and colleagues", "year": "2015", "title": "The ontogeny of fairness in seven societies. Nature", "method": "Pairs of children made decisions in a standard task about how resources would be shared between them, including unequal splits.", "sample": "866 pairs of children aged 4 to 15, in seven societies.", "result": "Disadvantageous inequity aversion emerged in all seven populations by middle childhood. Advantageous inequity aversion was more variable: it emerged in only three populations, and later.", "status": "not-tested", "statusNote": "Not directly replicated, and its consistency with other cross-cultural work was not checked for this course.", "href": "https://doi.org/10.1038/nature15703"}
```

So disliking being short-changed looks common to children everywhere studied. Disliking getting more than your fair share depends on where you grow up.

Notice the shape of this result. If fairness were entirely built in, both kinds should look much the same everywhere. If it were entirely taught, neither should be common to all seven societies. What the study found sits in between: one part that shows up widely, and one part that seems to depend on culture.

```myth
Myth: Fairness is a universal human instinct.
Fact: The dislike of getting less than others appeared in all seven societies. The dislike of getting more than others appeared in only three, and later.
```

## The WEIRD problem

Most developmental studies use children from Western, Educated, Industrialised, Rich, Democratic societies. Henrich and colleagues pointed out that these **WEIRD** populations are often outliers. A claim that some moral tendency is "innate", built on WEIRD babies alone, needs testing elsewhere. The fairness study is a model of how to do it.

## What to take away

Are babies moral? The honest answer is that we do not know, and the famous evidence that they are has not held up in the hill task. Toddlers do seem keen to help. Some sense of fairness appears everywhere, while other parts are shaped by culture. And the story of the helper and hinderer studies shows something that matters well beyond babies: a vivid result from a small sample is a reason to look harder, not a conclusion.

```note What researchers still argue about
**Moral evaluation or display features?** Even where babies prefer helpers, do they evaluate morally, or respond to simple features of what they see?

**How big is the true effect?** Once publication bias is accounted for, and given the ManyBabies 4 null, how large is any real helper preference, and does it appear later than first thought?

**What shapes fairness?** Culture, schooling, market exposure and inequality are all candidates for why some fairness norms vary.

**Does early helping last?** Whether early prosocial tendencies predict later behaviour is still open.
```
