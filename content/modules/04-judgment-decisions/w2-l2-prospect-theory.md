---
title: Prospect theory
minutes: 45
summary: The most influential description of how people actually choose when outcomes are uncertain. You will learn to read its two famous curves, use them to predict when people take risks and when they avoid them, and see how well the theory has held up.
---

Two choices. Answer each one honestly before you read on.

**Choice 1.** Would you rather have $3,000 for sure, or an 80% chance of $4,000 (and a 20% chance of nothing)?

**Choice 2.** Would you rather lose $3,000 for sure, or take an 80% chance of losing $4,000 (and a 20% chance of losing nothing)?

```check
{"id": "hook", "q": "Most people answer these two choices in a particular pattern. Which?", "options": ["Gamble in both", "Take the sure thing in both", "Take the sure $3,000 in choice 1, but gamble in choice 2"], "answer": 2, "explain": "Most people take the sure gain but gamble to avoid the sure loss. That is odd: the gamble in choice 1 has the higher average ($3,200 against $3,000), and the sure loss in choice 2 is smaller on average than the gamble's. Same numbers, opposite behaviour."}
```

Flip the sign and behaviour flips with it. The standard economic theory of the time could not explain that. Prospect theory was built to.

## The standard model

**Expected utility theory** is the classic economic account of choice under risk. It says a sensible person weighs each possible outcome by its probability and by how much it would add to their total wealth, then picks the option with the highest total.

Because everything is measured against total wealth, the theory predicts a person with a consistent attitude to risk. Someone cautious about gains should be cautious about losses too. The two choices above show that people are not like that.

## Prospect theory's three big ideas

In 1979 Kahneman and Tversky published **prospect theory**. It is a **descriptive** model: it tries to describe what people do, not to say what they should do. It departs from expected utility in three ways.

**1. Reference dependence.** People judge outcomes as **gains or losses** relative to a **reference point**, not as changes in total wealth. The reference point is often the status quo, or what you expected. A $500 bonus feels like a gain if you expected nothing and like a loss if you expected $1,000.

**2. Diminishing sensitivity.** The difference between $0 and $100 feels bigger than the difference between $1,000 and $1,100. This holds for losses as well as gains. So the curve that turns money into felt value bends: it flattens out as gains grow, and flattens out the other way as losses grow. The result is an S shape.

**3. Loss aversion.** The curve is steeper for losses than for gains. Losing $100 hurts more than winning $100 pleases.

Play with the curve. Start with "just counting money", the straight line that a pure money-counter would have, then switch to the 1992 estimates.

```viz
prospect-value-function
```

Look at how the S shape explains the hook. In choice 1 you are on the gain side, where the curve flattens. The extra $1,000 in the gamble adds less felt value than the risk of ending with nothing takes away, so you take the sure thing. In choice 2 you are on the loss side, where the curve also flattens. Losing $4,000 feels not much worse than losing $3,000, so a chance of losing nothing looks attractive, and you gamble.

This mirror image is called the **reflection effect**: people tend to avoid risk for gains and seek risk for losses.

```myth
Myth: Prospect theory says people are risk-averse.
Fact: It says risk attitude depends on whether outcomes are gains or losses, and on how likely they are. People often seek risk, especially to avoid a sure loss.
```

## The second curve: how chances feel

The theory has a second ingredient. People do not use probabilities as given. They turn them into **decision weights**, and the conversion is distorted in a consistent way.

- **Small probabilities are overweighted.** A 1% chance feels like more than 1%. This helps explain why people buy lottery tickets and insurance.
- **Moderate and large probabilities are underweighted.**
- The result is an **inverse-S** weighting curve.

A special case is the **certainty effect**: moving from 99% to 100% matters much more than moving from 50% to 51%, even though both add one percentage point. Certainty gets a bonus.

```viz
prospect-probability-weighting
```

Slide the probability down to 1% and up to 99% and watch which side of the diagonal the point lands. Then compare the two certainty-effect numbers below the chart.

## Putting the curves together: the fourfold pattern

Combine the S-shaped value curve with the inverse-S weighting curve and you get a clear prediction for four kinds of situation. Tversky and Kahneman set this out in 1992 as the **fourfold pattern** of risk attitudes.

```check
{"id": "fourfold", "q": "Before you look at the table: a person faces a small chance of a large loss, such as their house burning down. What does the fourfold pattern predict?", "options": ["They avoid the risk, for example by buying insurance", "They seek the risk and do nothing", "They are indifferent"], "answer": 0, "explain": "Small probabilities are overweighted, so the small chance of a big loss looms large. People pay to get rid of it, which is what insurance is."}
```

| | Gains | Losses |
|---|---|---|
| **High probability** | Avoid risk: take a sure settlement rather than gamble on a bigger one | Seek risk: gamble to avoid a sure loss |
| **Low probability** | Seek risk: buy a lottery ticket | Avoid risk: buy insurance |

The top row comes mostly from the value curve (the reflection effect). The bottom row comes mostly from overweighting small probabilities, which is strong enough to reverse the usual attitude.

## The numbers behind the curves

**Cumulative prospect theory**, the 1992 version, extended the model to choices with many possible outcomes and fitted numbers to the curves.

```study
{"who": "Tversky and Kahneman", "year": "1992", "title": "Advances in prospect theory: cumulative representation of uncertainty. Journal of Risk and Uncertainty", "method": "Presented cumulative prospect theory and fitted its parameters to the choices of a small group of graduate students.", "sample": "A small group of graduate students; the exact number could not be confirmed.", "result": "Typical estimates: curvature about 0.88 for gains and losses, loss aversion about 2.25, and probability weighting parameters near 0.61 for gains and 0.69 for losses. (These widely quoted values were confirmed from a secondary source citing the paper.)", "status": "mixed", "statusNote": "The shapes of the curves replicate. The parameter values differ between samples and tasks, so treat them as one group's estimates, not constants of nature.", "href": "https://doi.org/10.1007/BF00122574"}
```

That 2.25 for loss aversion is the most quoted number in the theory. A 2024 meta-analysis by Brown, Imai, Vieider and Camerer pooled 607 estimates from 150 articles and found a mean of 1.955 (95% interval 1.820 to 2.102). That is lower than 2.25, but still clearly above 1. To see what the difference means, go back to the value-function chart and switch between the two presets. With the 1992 numbers, a 50/50 bet that risks $100 needs a possible win of about $251 before it feels acceptable. With the meta-analysis mean it needs about $214. Either way, in the model a fair coin-flip bet for $100 feels like a bad deal. That is what loss aversion means. Whether loss aversion is as general as this suggests is the subject of the next lesson.

## Has it held up?

The 1979 paper was based on short questionnaires given to small groups. In 2020 a large team reran its problems around the world.

```study
{"who": "Ruggeri and colleagues", "year": "2020", "title": "Replicating patterns of prospect theory for decision under risk. Nature Human Behaviour", "method": "A direct replication of the choice problems in the 1979 paper.", "sample": "4,098 participants in 19 countries, in 13 languages.", "result": "The results replicated for 94% of the items, with some weakening, and for 12 of 13 theoretical contrasts.", "status": "replicated", "statusNote": "Yes. This multinational direct replication supports the core empirical patterns, with some effects a little weaker than in 1979.", "href": "https://doi.org/10.1038/s41562-020-0886-x"}
```

Not every extension did as well. One influential study claimed that probability matters less when the prize is emotional. People chose between a kiss from a film star and $50, at either a 1% chance or for certain.

```viz bars
{"title": "Share choosing the kiss over $50 (Rottenstreich and Hsee 2001, Study 1, and Many Labs 2)", "series": ["1% chance of the prize", "Prize for certain"], "groups": [{"label": "Original (40 people)", "values": [70, 35]}, {"label": "Many Labs 2 (7,218 people)", "values": [47, 51]}], "caption": "In the original, the emotional prize was strongly preferred when it was unlikely. In the large replication, the pattern did not appear, and the small difference ran the other way."}
```

```study
{"who": "Rottenstreich and Hsee; replication in Many Labs 2", "year": "2001; 2018", "title": "Money, kisses, and electric shocks: on the affective psychology of risk. Psychological Science (Study 1)", "method": "People chose between an emotional prize (a kiss from a film star) and an unemotional one ($50), with the prize either a 1% chance or certain.", "sample": "Original: 40 participants. Many Labs 2: 7,218.", "result": "Original: 70% chose the kiss at 1%, 35% when certain (d = 0.74). Replication: 47% and 51%, a small effect in the opposite direction (d about -0.08, 95% confidence interval -0.13 to -0.03).", "status": "failed", "statusNote": "Failed in a large preregistered replication. The basic weighting pattern stands; this emotional extension of it does not.", "href": "https://doi.org/10.1177/2515245918810225"}
```

There is one more twist. In all these studies, people *read* the probabilities. What if they learn them by experience instead?

```study
{"who": "Hertwig, Barron, Weber and Erev", "year": "2004", "title": "Decisions from experience and the effect of rare events in risky choice. Psychological Science", "method": "People chose between gambles either from a written description of the odds or by sampling outcomes themselves to learn them.", "sample": "The brief does not record the sample size.", "result": "After learning by experience, people chose as if they underweighted rare events, the opposite of the description pattern. The authors point to small samples and to overweighting recent outcomes as causes.", "status": "not-tested", "statusNote": "No replication project covering this description-experience gap was found.", "href": "https://doi.org/10.1111/j.0956-7976.2004.00715.x"}
```

This is called the **description-experience gap**. If you have never seen the rare event happen in your own sampling, it may feel less likely than it is, not more.

```myth
Myth: Prospect theory was disproved by the replication crisis.
Fact: The 2020 replication across 19 countries supports its core patterns. The live debates are about some components, such as how big and how general loss aversion is, and about rival theories.
```

## Using it

You can now predict a lot of behaviour from two curves. When an outcome is framed as a loss, expect people (including you) to take risks to avoid it. When there is a small chance of something big, expect it to loom larger than its odds. When something is certain, expect a premium to be paid for that certainty.

The next lesson looks at what happens when the same outcome can be described either as a gain or as a loss.

```note What researchers still argue about
**Where is the reference point?** The status quo, an expectation, an aspiration? The theory says outcomes are judged against one but says little about how it is set.

**How general is loss aversion?** Is it one broad principle or something that depends on context? Lesson w2-l3 covers this.

**Is the weighting curve an artefact?** The description-experience gap suggests overweighting of small chances may depend on reading probabilities rather than living them.

**Rival models.** Competing accounts include the priority heuristic (Brandstätter and colleagues 2006) and "decision by sampling" accounts.
```
