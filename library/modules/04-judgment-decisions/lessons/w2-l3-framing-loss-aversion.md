---
module: 4
week: 2
lesson: 3
title: Framing, loss aversion and the endowment effect
objectives:
  - Explain the Asian disease problem and define a framing effect.
  - Describe loss aversion and summarise the recent debate about its size and generality.
  - Describe the endowment effect and what the replication evidence says about it.
---

## Hook
A treatment "saves 200 of 600 people" or "400 of 600 people die". These are the same outcome. Why do people choose differently depending on which words they read?

## Core ideas
1. A **framing effect** is a change in choice caused by re-describing the same options in logically equivalent terms. It breaks the principle of **invariance** that rational choice should not depend on description.
2. **Asian disease problem** (Tversky and Kahneman, 1981): 600 people are expected to die. In the gain frame, Program A saves 200 for sure; Program B has a 1/3 chance of saving all 600 and 2/3 of saving none. In the loss frame, A means 400 die for sure; B means a 1/3 chance nobody dies and 2/3 chance all 600 die. Most people pick the sure option in the gain frame and the gamble in the loss frame: 72% chose Program A in the gain frame (n = 152) and 78% chose the gamble, Program D, in the loss frame (n = 155) in the original. The 72% and n values come from an excerpt of the paper's text; the 78% is reported by Scientific American (the paper's own scan was not readable to me), so treat these as confirmed from secondary sources.
3. Prospect theory (w2-l2) explains this: the gain frame sets the reference point at "600 dead" so outcomes are gains (risk-averse); the loss frame sets it at "nobody dies" so outcomes are losses (risk-seeking).
4. **Loss aversion** means losses weigh more than equivalent gains, often estimated at roughly 2 to 1. The Brown, Imai, Vieider and Camerer (2024) meta-analysis of 607 estimates from 150 articles (1992 to 2017) found a mean loss-aversion coefficient of 1.955 (95% interval 1.820 to 2.102), close to 2 on average but with few study characteristics strongly linked to differences in the estimates. It is cited as a cause of status quo bias, reluctance to trade and many market patterns.
5. **Endowment effect**: people value something more once they own it. In the classic mug experiments, owners demanded much more to sell than non-owners were willing to pay. In the Cornell mug markets the median owner would not sell for less than $5.25 while the median buyer would not pay more than $2.25 to $2.75; 22 mugs or pens were handed out at random, so economic theory predicted 11 trades, but the four mug markets produced 4, 1, 2 and 2. In a separate Simon Fraser University experiment (77 students) the median reservation prices were $7.12 for sellers, $3.12 for choosers (who were given no mug but chose between a mug and money) and $2.87 for buyers; because choosers behaved like buyers, the authors read the low trading as owners' reluctance to give up what they have. These figures are from the authors' 1991 review (Kahneman, Knetsch and Thaler, Journal of Economic Perspectives, which I read in full); I could not read the 1990 paper itself.
6. **Contested ideas**: Gal and Rucker (2018) argue that evidence does not support a general principle that losses loom larger; effects may reflect inaction, attention, or the specific context. Yechiam (2019) argues loss aversion shows up mostly when losses are large or when stakes are high, and that small losses are often not overweighted. Mrkva et al. (2020) reply that loss aversion has moderators but still occurs widely.
7. **Attribute framing versus risky-choice framing**: describing beef as "75% lean" versus "25% fat" is a different kind of framing from the gamble in the Asian disease problem; effects differ (Levin et al., 1998).

## Key studies
- **Tversky and Kahneman (1981), "The framing of decisions and the psychology of choice", Science.** DOI 10.1126/science.7455683. Problem 1 had n = 152 and Problem 2 n = 155 (secondary excerpt). Strong preference reversal between frames. Replication status: `replicated`, but smaller than the original. Source: Many Labs 1 (Klein et al., 2014, Table 2 read): across 36 samples (the project's 6,344 participants cover all 13 effects) the weighted effect was d = 0.60 (99% CI 0.53 to 0.67) against 1.13 in the original, and 86% of samples showed it significantly. Kühberger (1998) found framing effects of small to moderate size that vary by task. verified: true.
- **Kühberger (1998), "The influence of framing on risky decisions: a meta-analysis", Organizational Behavior and Human Decision Processes.** DOI 10.1006/obhd.1998.2781. Meta-analysis of 136 empirical papers with nearly 30,000 participants (230 effect sizes); the overall framing effect was small to moderate, with large differences between research designs (for example reference-point versus outcome-salience manipulations). Its conclusion: framing is a reliable phenomenon (abstract read). Replication status: `replicated` (it is itself an aggregate). verified: true.
- **Kahneman, Knetsch and Thaler (1990), "Experimental tests of the endowment effect and the Coase theorem", Journal of Political Economy.** DOI 10.1086/261737. In mug experiments, owners' median selling prices were about twice buyers' prices (for example $5.25 versus $2.25 to $2.75 at Cornell, and $7.12 versus $2.87 in the Simon Fraser experiment with $3.12 for choosers); trading volume was less than half of what theory predicts (in the Cornell mug markets 4, 1, 2 and 2 trades against 11 predicted). Figures read in the authors' 1991 review (JEP 5(1), 193-206, DOI 10.1257/jep.5.1.193); the 1990 paper was not readable. Replication status: `mixed`, matching the replication file. Plott and Zeiler (2005) found the gap largely disappears when procedures remove subject misconceptions; others find it persists. Source: Plott and Zeiler (2005), Ericson and Fuster (2014). verified: true.
- **Plott and Zeiler (2005), "The willingness to pay-willingness to accept gap, the 'endowment effect', subject misconceptions, and experimental procedures for eliciting valuations", American Economic Review.** DOI 10.1257/0002828054201387. Experiments with lotteries and mugs using modified procedures (a modified Becker-DeGroot-Marschak mechanism, anonymity and extensive training on the elicitation mechanism): they observed no gap between willingness to accept and willingness to pay, and conclude the gaps may reflect subject misconceptions rather than loss aversion (abstract read). Status: `disputed`. verified: true.
- **Ericson and Fuster (2014), "The endowment effect", Annual Review of Economics.** DOI 10.1146/annurev-economics-080213-041320. Review of theories (loss aversion, expectation-based reference points) and evidence; the abstract says the effect's robustness in the lab and relevance in the field have been questioned (abstract read). Status: `mixed`. verified: true.
- **Gal and Rucker (2018), "The loss of loss aversion: will it loom larger than its gain?", Journal of Consumer Psychology.** DOI 10.1002/jcpy.1047. A critical review, not a new experiment; argues that current evidence does not support losses being generally more impactful than gains and asks why the belief persists (abstract, read via a search summary). Commentaries in the same issue split: Higgins and Liberman largely agreed, Simonson and Kivetz disagreed. Status: `disputed`. verified: true.
- **Mrkva, Johnson, Gächter and Herrmann (2020), "Moderating loss aversion", Journal of Consumer Psychology.** DOI 10.1002/jcpy.1156. A reply arguing that loss aversion has moderators but is real; five samples (total n = 17,720) in which more domain knowledge and experience went with lower loss aversion, though people at all levels were loss averse (abstract, via a search summary). Authors confirmed as Mrkva, Johnson, Gaechter and Herrmann. verified: true. A later reanalysis by Zeif and Yechiam (2022, Judgment and Decision Making) is reported to find no loss aversion for small, symmetric losses (secondary; not read).
- **Brown, Imai, Vieider and Camerer (2024), "Meta-analysis of empirical estimates of loss aversion", Journal of Economic Literature.** DOI 10.1257/jel.20221698. A large meta-analysis of empirical estimates of the loss-aversion coefficient reported from 1992 to 2017: 607 estimates from 150 articles in economics, psychology, neuroscience and other fields. The mean coefficient was 1.955 (95% interval 1.820 to 2.102); few observable study characteristics were substantially correlated with differences in estimates (abstract read on the AEA page). Replication status: `mixed`, matching the replication file (which also cites a smaller 19-study estimate of 1.31). verified: true.
- **Klein et al. (2018), Many Labs 2, Advances in Methods and Practices in Psychological Science.** DOI 10.1177/2515245918810225. Two framing-related items: (a) Tversky and Kahneman (1981) Study 10, the cheap-versus-costly item: original n = 181, 68% willing to travel when the cheap item was on sale versus 29% (odds ratio 4.96); Many Labs 2 aggregate n = 7,228, 49% versus 32% (odds ratio 2.06, 95% CI 1.87 to 2.27), the same direction but under half the size. (b) Shafir (1993), choosing versus rejecting: original n = 170; Many Labs 2 n = 7,901 found a small effect in the opposite direction. Source: Many Labs 2 preprint full text (read). The whole project replicated 15 of 28 findings (54%) at p < .05 in the original direction. verified: true.

## Common misconceptions
- "Losses are always twice as bad as gains." That is a typical estimate from certain tasks, not a law; it varies with stakes, context and measurement.
- "The framing effect shows people are easily tricked." The effect is robust but often moderate, and many people are consistent across frames.
- "The endowment effect is just loss aversion." Alternatives include attachment, expectations and misunderstanding the elicitation procedure.

## Disagreements and open questions
- Does a generic loss-aversion parameter exist, or are there many context-dependent asymmetries?
- Is the endowment effect partly a lab artefact? Plott and Zeiler suggest procedures matter.
- Which frames matter in the real world, where options are rarely stated in neutral logically equivalent forms?

## Visual and lab ideas
- **Frame flipper.** The learner reads the Asian disease problem in the gain frame, then (after a delay and other tasks) in the loss frame; the app shows whether their choice flipped and the rate in a sample.
- **Mug auction simulator.** A simulated market where the learner is randomly given a mug or money, sets a price and sees how many trades occur.
- **Loss aversion estimator.** In lab w2, the app asks "accept a 50-50 gamble to win X or lose Y?" until it finds the learner's ratio, then compares it to published ranges.

## Quiz seeds
1. A framing effect is: (a) different outcomes causing different choices - wrong; (b) **different descriptions of the same outcomes causing different choices** - correct; (c) anchoring - wrong; (d) hindsight - wrong.
2. In the gain frame of the Asian disease problem, most people: (a) gamble - wrong; (b) **choose the sure option** - correct; (c) refuse to choose - wrong; (d) pick randomly - wrong.
3. Gal and Rucker argue: (a) **evidence for general loss aversion is weak** - correct; (b) loss aversion is proven - wrong; (c) framing is false - wrong; (d) gains do not matter - wrong.
4. The endowment effect is best described as: (a) **valuing an item more once you own it** - correct; (b) valuing new items more - wrong; (c) ignoring costs - wrong; (d) sunk cost - wrong.
5. Written: give one reason the endowment effect might appear in a lab but not in a market. Model answer: experienced traders understand the procedure, and trading goods is the intent of the market (see Plott and Zeiler).

## Flashcard seeds
- Framing effect? Different wording of the same options changes choices.
- Invariance? Equivalent descriptions should lead to the same choice.
- Asian disease problem? A 600-person scenario used to show gain/loss framing effects.
- Loss aversion? Losses weigh more than equal gains.
- Endowment effect? Owning something raises its perceived value.
- Gal and Rucker's claim? Evidence for general loss aversion is weaker than thought.
- Replication status of framing? Replicated in Many Labs 1 (d = 0.60 versus 1.13 originally); smaller than the original.
- Plott and Zeiler's finding? The ownership gap shrinks with better procedures.

## Go deeper
- Primary paper: Tversky and Kahneman (1981), https://doi.org/10.1126/science.7455683.
- Book chapter: Kahneman, Knetsch and Thaler (1991), "Anomalies: the endowment effect, loss aversion, and status quo bias", Journal of Economic Perspectives, https://doi.org/10.1257/jep.5.1.193 (open PDF read; a short, readable chapter-length account with the mug numbers). Thaler's Nobel lecture, https://www.nobelprize.org/prizes/economic-sciences/2017/thaler/lecture/, could not be opened by my tools (HTTP 403), so I have not confirmed its content.
- Free lecture: Yale PSYC 110 Lecture 10, https://oyc.yale.edu/psychology/psyc-110/lecture-10 (listed in library/courses/yale-psyc-110-bloom.md; opened and confirmed). Chapter 5 covers framing effects with the disease-outbreak program question and the endowment effect. Kahneman's Nobel lecture (https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/lecture/, PDF text read) discusses framing.

## Sources
tversky1981, klein2014, klein2018, kuhberger1998, kkt1990, kkt1991, plott2005, ef2014, gal2018, yechiam2019, mrkva2020, brown2024, levin1998
