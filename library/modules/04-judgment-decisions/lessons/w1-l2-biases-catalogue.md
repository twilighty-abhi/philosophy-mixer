---
module: 4
week: 1
lesson: 2
title: Biases catalogue - base rates, conjunction, overconfidence, hindsight
objectives:
  - Explain base-rate neglect and work through a cab-style problem.
  - Explain the conjunction fallacy using the Linda problem and why wording matters.
  - Distinguish overestimation, overplacement and overprecision, and describe hindsight bias.
---

## Hook
Linda is 31, single, outspoken and studied philosophy. Which is more probable: (a) Linda is a bank teller, or (b) Linda is a bank teller and active in the feminist movement? Most people pick (b). Yet (b) can never be more likely than (a), because every feminist bank teller is also a bank teller.

## Core ideas
1. **Base rate** means how common something is in the relevant population before you look at the specific case. **Base-rate neglect** is letting the vivid details of the case override that background frequency.
2. Worked example (the cab problem): 85% of cabs are green, 15% blue. A witness who is right 80% of the time says the cab was blue. The probability it was blue is 0.15 x 0.8 / (0.15 x 0.8 + 0.85 x 0.2) = 0.12 / 0.29, about 41%. Most people are reported to say around 80%, ignoring the base rate (the typical-answer figure is the standard textbook report; I did not open Bar-Hillel's table, so treat it as unconfirmed). Think in counts: out of 100 cabs, 15 are blue and the witness calls 12 of them blue; of the 85 green, the witness wrongly calls 17 blue. So of 29 "blue" calls, only 12 are right.
3. **Conjunction fallacy**: judging that two things together are more probable than one of them alone. The rule it breaks is basic: P(A and B) can never exceed P(A). It is usually explained by representativeness: the description fits the "feminist bank teller" story better.
4. **Overconfidence** is three different things (Moore and Healy, 2008): **overestimation** (thinking you scored higher than you did), **overplacement** (thinking you are better than others) and **overprecision** (too narrow a confidence range). Overprecision is the most persistent; overplacement flips to underplacement on hard tasks.
5. **Hindsight bias**: after learning an outcome, people feel they "knew it all along" and misremember their earlier forecast. It makes the past look more predictable than it was, which weakens learning from mistakes.
6. These are descriptive findings about patterns of judgment; whether they show poor reasoning is the question of lesson w1-l3.

## Key studies
- **Tversky and Kahneman (1983), "Extensional versus intuitive reasoning: the conjunction fallacy in probability judgment", Psychological Review.** DOI 10.1037/0033-295X.90.4.293. Linda-type problems with student and general samples. In the direct test, 142 undergraduates at the University of British Columbia were given Linda's description and asked which of two statements was more probable ("Linda is a bank teller" or "Linda is a bank teller and is active in the feminist movement"); 85% chose the conjunction, and flipping the order of the statements made no difference (figures read in the paper text; a separate group of 88 undergraduates ranked statements by resemblance, and 85% of them gave the order that representativeness predicts). Replication status: `disputed`, following the replication file (a 2021 replication of the Mellers et al. 2001 adversarial collaboration found the effect shrinking or disappearing under some conditions, and Hertwig and Gigerenzer (1999) showed that changing the wording, for example "how many of 100 people", and what "probable" means can cut the error sharply). The error is easy to produce in the classic wording; what it shows about reasoning is what is disputed. Source: replication file, Hertwig and Gigerenzer 1999. verified: true (citation and 85% / 142).
- **Hertwig and Gigerenzer (1999), "The 'conjunction fallacy' revisited: how intelligent inferences look like reasoning errors", Journal of Behavioral Decision Making.** DOI 10.1002/(SICI)1099-0771(199912)12:4<275::AID-BDM323>3.0.CO;2-M. Showed that many participants read "probable" in a conversational sense rather than mathematically. verified: true.
- **Bar-Hillel (1980), "The base-rate fallacy in probability judgments", Acta Psychologica.** DOI 10.1016/0001-6918(80)90046-3. Reviews cab-type problems and shows people use base rates more when they seem causally relevant. Replication status: `disputed`, following the replication file: neglect shows up in classic word problems and shrinks when information is given as natural frequencies (Barbey and Sloman, 2007, a review, abstract read). I did not read this 1980 paper's abstract, so the claim that people use base rates more when they seem causally relevant is the earlier agent's summary and is still unconfirmed here. verified: true (citation).
- **Kahneman and Tversky (1973), "On the psychology of prediction", Psychological Review.** DOI 10.1037/h0034747. Participants predicting profession from personality sketches ignored prior probabilities. Replication status: `disputed` for size, following the replication file's base-rate entry (the direction replicates in word problems; magnitude varies with format). verified: true (citation).
- **Moore and Healy (2008), "The trouble with overconfidence", Psychological Review.** DOI 10.1037/0033-295X.115.2.502. A theory paper unifying overestimation, overplacement and overprecision. Replication status: `not-tested` as a theory; the patterns it explains are widely observed. verified: true.
- **Fischhoff (1975), "Hindsight is not equal to foresight", Journal of Experimental Psychology: Human Perception and Performance.** DOI 10.1037/0096-1523.1.3.288. People told an outcome gave it higher probability than people who were not told. Replication status: `replicated`. Source: Roese and Vohs (2012), a review of the hindsight literature, which describes it as robust but with varied sources. verified: true.

## Common misconceptions
- "Base-rate neglect means people never use base rates." They do when base rates are causal, vivid, or presented in counts.
- "The conjunction fallacy shows people can't reason." It shows a systematic slip under certain wording; the error shrinks with frequency phrasing, so format matters.
- "Overconfident people are just arrogant." Overprecision is shown by people of all kinds, and is partly a feature of how we report uncertainty.
- "Hindsight bias is just a memory error." It also changes how plausible the outcome seems, even if memory is intact.

## Disagreements and open questions
- Is the conjunction fallacy a reasoning failure or a misunderstanding of what the question asks? Both camps agree the error is real in some versions and shrinks in others.
- How much of overconfidence in the lab appears in real forecasts? Lesson w6-l3 returns to this.
- Whether hindsight bias can be debiased: simple warnings do little; considering reasons the outcome might have been different helps somewhat (Roese and Vohs, 2012).

## Visual and lab ideas
- **Cab problem as 100 icons.** The learner drags the witness's accuracy slider and sees 100 cab icons shade in; the "blue calls" group shows how many are actually blue.
- **Linda Venn diagram.** Two nested circles (bank teller, feminist bank teller). The learner clicks the group "feminist bank teller" and sees it sits entirely inside "bank teller".
- **Confidence interval game.** The learner gives 90% ranges for 10 facts; the app shows how many actually contained the truth (should be 9 of 10).

## Quiz seeds
1. In the cab problem, the base rate is: (a) 80% - wrong, that is witness reliability; (b) **15% blue** - correct; (c) 41% - wrong, that is the answer; (d) 85% reliable - wrong.
2. The conjunction fallacy breaks which rule? (a) **P(A and B) cannot exceed P(A)** - correct; (b) Bayes' rule only - wrong; (c) Law of large numbers - wrong; (d) Loss aversion - wrong.
3. Overprecision is: (a) thinking you are better than others - wrong, that is overplacement; (b) **too narrow a confidence range** - correct; (c) overestimating your own score - wrong, that is overestimation; (d) forgetting your forecast - wrong.
4. Hindsight bias is: (a) **feeling an outcome was predictable after learning it** - correct; (b) predicting the future badly - wrong; (c) neglecting base rates - wrong; (d) anchoring - wrong.
5. Written: why does phrasing in frequencies ("out of 100 people") change conjunction errors? Model answer: it makes the set relations visible and removes the ambiguity of "probable".

## Flashcard seeds
- Base rate? How common something is in the relevant population.
- Base-rate neglect? Ignoring the background frequency because the case details feel vivid.
- Cab problem answer? About 41%, not 80%.
- Conjunction fallacy? Thinking "A and B" is more probable than A alone.
- Overestimation versus overplacement versus overprecision? Believing you did better than you did; better than others; and having too narrow a range.
- Hindsight bias? Feeling "I knew it all along" after learning the result.
- How do natural frequencies help? They make counts visible so base rates are easier to combine.

## Go deeper
- Primary paper: Tversky and Kahneman (1983), https://doi.org/10.1037/0033-295X.90.4.293.
- Book chapter: Moore and Schatz (2017), "The three faces of overconfidence", https://doi.org/10.1111/spc3.12331 (a short review article, useful as a chapter-length read).
- Free lecture: Yale PSYC 110 Lecture 10, https://oyc.yale.edu/psychology/psyc-110/lecture-10 (listed in library/courses/yale-psyc-110-bloom.md; opened and confirmed). Chapter 5 covers base-rate neglect (an engineer-or-lawyer example and a medical-test problem), availability bias and confirmation bias; it does not cover the Linda problem. Also Kahneman's Nobel lecture "Maps of bounded rationality", https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/lecture/ (text read; covers Linda, base rates, anchoring, framing and prospect theory).

## Sources
tversky1983, hertwig1999, barhillel1980, kt1973pred, moore2008, fischhoff1975, roese2012, barbey2007, moore2017
