---
title: Framing, loss aversion and the endowment effect
minutes: 45
summary: The same choice described in different words can produce opposite decisions. This lesson covers the classic framing experiment, the idea that losses hurt more than gains help, the famous coffee-mug studies, and a lively recent argument about how general any of it is.
---

A treatment "saves 200 of 600 people". Or a treatment means "400 of 600 people die".

Read those twice. They describe exactly the same outcome. Yet in one of the most famous experiments in psychology, the wording alone reversed what most people chose. Try it on yourself first.

```viz
framing-disease-demo
```

```check
{"id": "hook", "q": "In the original 1981 study, one group saw the \"saved\" wording and another saw the \"die\" wording. What did most people do?", "options": ["Chose the sure programme in both versions", "Chose the sure programme with \"saved\" wording, and the gamble with \"die\" wording", "Chose the gamble in both versions"], "answer": 1, "explain": "72% of 152 people chose the sure programme when it was described as lives saved. 78% of 155 chose the gamble when the outcomes were described as deaths. Same outcomes, opposite majority choice."}
```

## What a framing effect is

A **framing effect** is a change in choice caused by describing the same options in different but logically equivalent words.

It matters because it breaks a principle that almost any theory of rational choice takes for granted. **Invariance** says that if two descriptions mean the same thing, they should lead to the same choice. "200 saved" and "400 die", out of 600, mean the same thing.

The disease problem, known in the literature as the "Asian disease problem", comes from Tversky and Kahneman (1981). In the "saved" version, Programme A saves 200 people for sure, and Programme B has a 1/3 chance of saving all 600 and a 2/3 chance of saving nobody. In the "die" version, Programme C means 400 die for sure, and Programme D has a 1/3 chance that nobody dies and a 2/3 chance that all 600 die. A is the same as C, and B is the same as D.

## Why prospect theory predicts it

You already have the tools to explain this, from the last lesson.

In the "saved" version, the wording puts the reference point at "600 dead". Each life saved is a **gain**. On the gain side of the value curve, people avoid risk, so they take the sure 200.

In the "die" version, the wording puts the reference point at "nobody dies". Each death is a **loss**. On the loss side, people seek risk to avoid a sure loss, so they gamble.

The words do not change the outcomes. They change where the reference point sits, and that changes which half of the S-shaped curve you are on.

```study
{"who": "Tversky and Kahneman; replication in Many Labs 1", "year": "1981; 2014", "title": "The framing of decisions and the psychology of choice. Science", "method": "Different groups were given the disease problem in either the \"saved\" or the \"die\" wording and chose between a sure and a risky programme.", "sample": "Original: 152 people (\"saved\") and 155 (\"die\"). Many Labs 1: 36 samples.", "result": "Original: 72% chose the sure programme in the \"saved\" wording; 78% chose the gamble in the \"die\" wording. Many Labs 1: weighted d = 0.60 (99% confidence interval 0.53 to 0.67), against 1.13 in the original; 86% of samples showed a significant effect.", "status": "replicated", "statusNote": "Yes, but at about half the original size. The original percentages come from secondary sources, because the paper's scan could not be read.", "href": "https://doi.org/10.1126/science.7455683"}
```

A meta-analysis by Kühberger (1998) pooled 230 effect sizes from 136 papers with nearly 30,000 participants. The overall framing effect was small to moderate, varied a lot with the design of the study, and was judged to be a reliable phenomenon.

Framing comes in more than one kind. The disease problem is **risky-choice framing**: a sure option against a gamble. Describing minced beef as "75% lean" or "25% fat" is **attribute framing**: one feature described positively or negatively, with no gamble involved. Levin and colleagues (1998) showed that these different kinds of framing produce different effects, so it is a mistake to treat "framing" as one thing.

```myth
Myth: Framing effects show that people are easily tricked into anything.
Fact: The effect is robust but usually moderate in size, and many individuals choose consistently across frames. It is a reliable tilt, not mind control.
```

## Loss aversion

**Loss aversion** is the idea that losses weigh more than gains of the same size. It is often estimated at roughly two to one.

You met the numbers in the last lesson. The 1992 estimate was about 2.25. A 2024 meta-analysis by Brown, Imai, Vieider and Camerer, pooling 607 estimates from 150 articles published from 1992 to 2017, found a mean of 1.955 (95% interval 1.820 to 2.102). Few features of the studies were strongly linked to whether an estimate came out high or low.

```study
{"who": "Brown, Imai, Vieider and Camerer", "year": "2024", "title": "Meta-analysis of empirical estimates of loss aversion. Journal of Economic Literature", "method": "Collected and pooled published estimates of the loss-aversion coefficient from economics, psychology, neuroscience and other fields.", "sample": "607 estimates from 150 articles, 1992 to 2017.", "result": "Mean loss-aversion coefficient 1.955 (95% interval 1.820 to 2.102). Few observable study characteristics were substantially related to differences between estimates.", "status": "mixed", "statusNote": "Mixed, following the replication file, which also notes a smaller pooled estimate of 1.31 from 19 studies. Loss aversion appears on average, but how large and how general it is remains in dispute.", "href": "https://doi.org/10.1257/jel.20221698"}
```

Loss aversion is used to explain a great deal: **status quo bias** (sticking with what you have), reluctance to trade, and many patterns in markets. Which brings us to the most famous demonstration of all.

## The endowment effect: the mug studies

The **endowment effect** is the finding that people value something more once they own it.

In the classic experiments, by Kahneman, Knetsch and Thaler, coffee mugs were handed out at random. Owners could sell; people without one could buy. If owning a mug does not change how much you value it, the mugs should end up with whoever values them most, and about half of them should change hands.

They did not. In the Cornell mug markets, 22 mugs or pens were handed out at random, so theory predicted about 11 trades. Here is what happened.

```viz bars
{"title": "Trades in the four Cornell mug markets (Kahneman, Knetsch and Thaler)", "series": ["Trades that happened", "Trades predicted"], "groups": [{"label": "Market 1", "values": [4, 11]}, {"label": "Market 2", "values": [1, 11]}, {"label": "Market 3", "values": [2, 11]}, {"label": "Market 4", "values": [2, 11]}], "unit": "", "max": 12, "caption": "Trading was less than half of what theory predicted in every market. Figures from the authors' 1991 review; the 1990 paper itself could not be read."}
```

The prices showed why. At Cornell, the median owner would not sell for less than $5.25, while the median buyer would not pay more than $2.25 to $2.75.

A second experiment at Simon Fraser University, with 77 students, added a clever third group. **Choosers** were given no mug but could choose between a mug and a sum of money. They are in the same position as buyers, except that they do not have to hand over cash.

```viz bars
{"title": "Median price at which people would part with, choose, or buy a mug (Simon Fraser experiment, 77 students)", "series": ["Sellers (own the mug)", "Choosers (mug or money)", "Buyers (pay for the mug)"], "groups": [{"label": "Median price in US dollars", "values": [7.12, 3.12, 2.87]}], "unit": "", "max": 8, "caption": "Choosers valued the mug about as buyers did. Only owners put a much higher price on it, which the authors read as reluctance to give up what you have."}
```

That choosers looked like buyers is the key point. It rules out the idea that buyers were just reluctant to spend cash. The extra value appeared only for people who already owned the mug.

```study
{"who": "Kahneman, Knetsch and Thaler", "year": "1990", "title": "Experimental tests of the endowment effect and the Coase theorem. Journal of Political Economy", "method": "Mugs or pens were handed out at random. Owners stated selling prices, non-owners buying prices, and in one study choosers picked between a mug and money. Some sessions ran small markets.", "sample": "Cornell markets with 22 items handed out; a Simon Fraser experiment with 77 students.", "result": "Cornell: median selling price $5.25 against buying prices of $2.25 to $2.75; 4, 1, 2 and 2 trades against 11 predicted. Simon Fraser: sellers $7.12, choosers $3.12, buyers $2.87.", "status": "mixed", "statusNote": "Mixed. With some procedures the gap disappears (Plott and Zeiler 2005); in others it persists. A review (Ericson and Fuster 2014) notes that both its lab robustness and its field relevance have been questioned.", "href": "https://doi.org/10.1086/261737"}
```

## The challenge from procedures

In 2005, Plott and Zeiler asked whether the gap came from ownership or from confusion about the experiment itself. Stating a price in these studies can be tricky to understand.

They redesigned the procedure: they used an elicitation method with careful, extensive training, kept responses anonymous, and ran experiments with both lotteries and mugs.

```study
{"who": "Plott and Zeiler", "year": "2005", "title": "The willingness to pay-willingness to accept gap, the 'endowment effect', subject misconceptions, and experimental procedures for eliciting valuations. American Economic Review", "method": "Mug and lottery experiments with modified procedures: a modified Becker-DeGroot-Marschak pricing mechanism, anonymity, and extensive training on how the mechanism works.", "sample": "The brief does not record the sample size.", "result": "With these procedures they observed no gap between what owners would accept and what buyers would pay. They concluded that the gaps may reflect participants' misconceptions rather than loss aversion.", "status": "disputed", "statusNote": "Disputed. Other researchers find the gap persists under various procedures, so whether the endowment effect is partly a lab artefact is still argued.", "href": "https://doi.org/10.1257/0002828054201387"}
```

```myth
Myth: The endowment effect is simply loss aversion in action.
Fact: That is one explanation. Others include attachment to the object, expectations about what you will keep, and misunderstanding how the price question works.
```

## How general is loss aversion?

In 2018 Gal and Rucker published a critical review titled "The loss of loss aversion". They argued that the evidence does not support a *general* principle that losses loom larger than gains. Many apparent cases, they suggested, may reflect something else, such as a preference for doing nothing, or where attention is drawn. Commentaries published with the paper were split: some largely agreed, others disagreed.

Yechiam (2019) argued that loss aversion shows up mostly when losses are large or stakes are high, and that small losses are often not overweighted at all.

On the other side, Mrkva, Johnson, Gächter and Herrmann (2020) replied that loss aversion has moderators but is real. Across five samples totalling 17,720 people, those with more knowledge and experience of a domain were less loss averse, but people at all levels still showed it. (The details of both 2018 and 2020 papers were checked only through summaries of their abstracts.)

```check
{"id": "debate", "q": "Which statement best fits the current evidence on loss aversion?", "options": ["Losses are always exactly twice as bad as gains", "Loss aversion has been shown not to exist", "On average losses weigh more than gains, but how much depends on stakes, context and measurement"], "answer": 2, "explain": "The meta-analysis mean is near 2, but critics argue it is not a general law, and even defenders agree it varies, for example with experience and the size of the stakes."}
```

```myth
Myth: Losses are always twice as bad as gains.
Fact: Two to one is a typical estimate from certain tasks, not a law. It varies with the stakes, the context and how it is measured.
```

## What to take away

Framing is real and replicates, though at about half its original size. Ask, whenever you face a choice, whether it would look different described the other way round: "90% survive" against "10% die", "a discount" against "a surcharge".

Loss aversion holds on average, but treat "two to one" as a rough rule of thumb, not a constant. The endowment effect is the most contested of the three: it may be partly about ownership and partly about how the question is asked.

```note What researchers still argue about
**One parameter or many?** Is there a single loss-aversion tendency that shows up everywhere, or many different asymmetries that depend on context?

**Lab artefact?** Plott and Zeiler's results suggest that experimental procedures matter a lot for the endowment effect. Others find it survives.

**Frames in the wild.** In real life, options are rarely presented in neat, logically equivalent pairs. Which frames actually move real decisions is still an open question.
```
