---
module: 4
week: 2
lesson: 2
title: Prospect theory
objectives:
  - Explain why outcomes are coded as gains and losses relative to a reference point.
  - Read the S-shaped value function and the inverse-S probability weighting function.
  - Predict the fourfold pattern of risk attitudes.
---

## Hook
Would you rather get $3,000 for sure, or an 80% chance of $4,000 (and 20% of nothing)? Most people take the sure thing, though the gamble has the higher average ($3,200). Now flip it: lose $3,000 for sure, or an 80% chance of losing $4,000? Most people gamble. Same numbers, mirror-image behaviour.

## Core ideas
1. **Expected utility theory** (the standard economic model) says people weigh each outcome by its probability and by how much it adds to their total wealth. It predicts consistent risk attitudes.
2. **Prospect theory** (Kahneman and Tversky, 1979) is a descriptive model with three differences:
   - **Reference dependence**: outcomes are judged as gains or losses relative to a reference point (often the status quo or an expectation), not as final wealth.
   - **Diminishing sensitivity**: the difference between $0 and $100 feels bigger than the difference between $1,000 and $1,100, for gains and for losses. The value function is therefore concave for gains and convex for losses (an S shape), and steeper for losses than for gains (**loss aversion**).
   - **Probability weighting**: people do not use probabilities as given. Small probabilities are overweighted (lottery tickets, insurance) and moderate-to-large ones are underweighted. The result is an inverse-S weighting curve, with a **certainty effect**: going from 99% to 100% matters more than going from 50% to 51%.
3. **Reflection effect**: preferences for risk reverse between gains (risk-averse) and losses (risk-seeking), as in the hook.
4. **Fourfold pattern** (Tversky and Kahneman, 1992): for high-probability gains people avoid risk, for low-probability gains they seek it (lottery), for high-probability losses they seek risk (gamble to avoid a sure loss), for low-probability losses they avoid risk (insurance).
5. **Cumulative prospect theory** (1992) extended the model to many outcomes. Typical parameter estimates from that paper were a curvature of about 0.88 for both gains and losses, a loss-aversion coefficient of about 2.25 and weighting parameters near 0.61 (gains) and 0.69 (losses). These values are the widely quoted ones from that paper (I confirmed them from a secondary parameter-calculator page that cites the paper; the paper's own text was not readable to me). Treat them as one sample's estimates, not constants of nature. For comparison, the Brown, Imai, Vieider and Camerer (2024) meta-analysis of 607 loss-aversion estimates from 150 articles found a mean coefficient of 1.955 (95% interval 1.820 to 2.102), lower than 2.25 (see w2-l3).
6. **Decisions from description vs experience**: when people learn probabilities by sampling instead of reading them, rare events tend to be underweighted (Hertwig et al., 2004), the opposite of the description pattern.

## Key studies
- **Kahneman and Tversky (1979), "Prospect theory: an analysis of decision under risk", Econometrica.** DOI 10.2307/1914185. Questionnaire studies with small groups showing certainty effect, reflection effect and isolation effects. The replication file lists n between 66 and 95 per problem (a secondary summary from the FORRT database); I could not open the paper's text, so the per-problem sample sizes are still unconfirmed at the primary level. Effect sizes: not reported in modern form. Replication status: `replicated`, see next entry. verified: true.
- **Ruggeri et al. (2020), "Replicating patterns of prospect theory for decision under risk", Nature Human Behaviour.** DOI 10.1038/s41562-020-0886-x. Direct replication of the 1979 items with 4,098 participants in 19 countries and 13 languages. The paper reports that the results replicated for 94% of items (with some attenuation) and 12 of 13 theoretical contrasts. Status: `replicated` (source: this multinational study). verified: true (from abstract via Europe PMC).
- **Tversky and Kahneman (1992), "Advances in prospect theory: cumulative representation of uncertainty", Journal of Risk and Uncertainty.** DOI 10.1007/BF00122574. Presented cumulative prospect theory and fitted parameters to choices by a small group of graduate students (the sample size of around 25 is recalled and still unconfirmed; I could not read the methods section). Replication status: `mixed`. The qualitative shapes replicate, but parameter values differ between samples and tasks. verified: true.
- **Hertwig, Barron, Weber and Erev (2004), "Decisions from experience and the effect of rare events in risky choice", Psychological Science.** DOI 10.1111/j.0956-7976.2004.00715.x. Compared choices from described versus experienced gambles; rare events were underweighted after experience. The abstract (read) confirms the finding: after experience, people choose as if they underweight rare events, and the authors point to small samples and overweighting of recent samples as causes. Replication status: `not-tested` (I found no replication project covering the description-experience gap; the earlier "replicated in later work" claim is withdrawn). verified: true.
- **Rottenstreich and Hsee (2001), "Money, kisses, and electric shocks: on the affective psychology of risk", Psychological Science, Study 1, replicated in Many Labs 2 (Klein et al., 2018).** Claim: affect-rich outcomes (a kiss from a movie star) are weighted more in probability judgments than affect-poor ones ($50), so probability matters less for emotional prizes. Original: 40 participants, 70% preferred the kiss when the chance was 1% but 35% when it was certain (d = 0.74). Many Labs 2: n = 7,218; 47% preferred the kiss at 1% and 51% when certain, a small effect in the opposite direction (d about -0.08, 95% CI -0.13 to -0.03). Replication status: `failed`. Source: Many Labs 2 preprint full text (read). This study is relevant because it was an influential extension of the probability-weighting idea. verified: true.
- **Mrkva et al. (2020)** and **Gal and Rucker (2018)** on loss aversion are covered in w2-l3.

## Common misconceptions
- "Prospect theory says people are risk-averse." It says risk attitudes depend on gains versus losses and probability level.
- "The value function is a fixed curve." Reference points shift, and the curve is an average of individual patterns.
- "Prospect theory was disproved by replication failures." The 2020 multinational replication supports its core empirical patterns; the live debates concern some components (like loss aversion size) and alternative theories.

## Disagreements and open questions
- How is the reference point set (status quo, expectation, aspiration)? Theory is thin.
- Is loss aversion one general principle or context-dependent (lesson w2-l3)?
- Are the probability weighting curves an artefact of description formats (the experience gap)?
- Competing models: priority heuristic (Brandstätter et al., 2006, DOI 10.1037/0033-295X.113.2.409) and "decision by sampling" accounts.

## Visual and lab ideas
- **Value function drawer (lab w2).** The learner makes 20 choices between sure amounts and gambles; the app fits an S-shaped curve to their indifference points and plots it next to the textbook curve.
- **Weighting curve slider.** The learner moves a probability slider and sees how decision weight differs from stated probability (inverse-S).
- **Fourfold grid.** A 2x2 grid (gain/loss by low/high probability) where the learner predicts risk attitude before the app reveals the typical pattern.

## Quiz seeds
1. In prospect theory outcomes are coded as: (a) final wealth - wrong, that is expected utility; (b) **gains and losses from a reference point** - correct; (c) percentages - wrong; (d) ranks only - wrong.
2. The reflection effect is: (a) **risk-averse for gains, risk-seeking for losses** - correct; (b) always risk-seeking - wrong; (c) ignoring probabilities - wrong; (d) anchoring - wrong.
3. Why do people buy lottery tickets and insurance? (a) They compute expected value - wrong; (b) **Small probabilities are overweighted** - correct; (c) They are always irrational - wrong; (d) Losses do not matter - wrong.
4. The 2020 multinational replication of prospect theory found: (a) nothing replicated - wrong; (b) **most items and 12 of 13 contrasts replicated** - correct; (c) only in the US - wrong; (d) the opposite pattern - wrong.
5. Written: describe the fourfold pattern with one example for each cell. Model answer: high-probability gain, take a sure settlement; low-probability gain, buy a lottery ticket; high-probability loss, reject a bad settlement and go to trial; low-probability loss, buy insurance.

## Flashcard seeds
- Reference point? The baseline (often the status quo) from which gains and losses are judged.
- Diminishing sensitivity? Each extra unit matters less as you move away from the reference point.
- Loss aversion? Losses feel bigger than equal gains.
- Probability weighting? Decision weights differ from true probabilities: small ones inflated, large ones deflated.
- Certainty effect? Moving to a sure thing is valued extra.
- Reflection effect? Risk attitudes reverse between gains and losses.
- Fourfold pattern? Risk-averse for likely gains and unlikely losses, risk-seeking for unlikely gains and likely losses.
- Description-experience gap? Rare events are overweighted when described and underweighted when experienced.

## Go deeper
- Primary paper: Kahneman and Tversky (1979), https://doi.org/10.2307/1914185.
- Book chapter: Kahneman, Thinking, Fast and Slow (2011), Part IV on choices (book; free legal copy not known).
- Free lecture: Kahneman's Nobel prize lecture "Maps of bounded rationality", https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/lecture/ (page and PDF text opened and confirmed; the text discusses choice, framing and prospect theory as one of the two parts of the work, and a video of the lecture is offered on the Nobel site). No lecture in library/courses/ covers prospect theory (syllabus-gaps.md lists it as "Noba only"); Yale PSYC 110 Lecture 10 (https://oyc.yale.edu/psychology/psyc-110/lecture-10) touches framing and the endowment effect only.

## Sources
kt1979, kt1992, ruggeri2020, hertwig2004, brandstatter2006, kahneman2011, gal2018, mrkva2020, brown2024, klein2018, rottenstreich2001
