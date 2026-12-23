---
module: 4
week: 5
lesson: 3
title: Randomness - the gambler's fallacy and the hot hand
objectives:
  - Explain the gambler's fallacy and the "law of small numbers".
  - Describe the 1985 hot-hand study and its 2018 reanalysis.
  - State the current best conclusion about streaks in sport.
---

## Hook
A fair coin lands heads five times in a row. Is tails now "due"? Now flip it around: a basketball player has hit five shots in a row. Is she "hot"? Intuition says tails is due in the first case and the player is hot in the second. For forty years researchers said both feelings were illusions. One of them may not be.

## Core ideas
1. **Randomness has streaks.** Real random sequences contain longer runs than people expect. Human-made "random" sequences tend to alternate too often.
2. **Gambler's fallacy**: expecting a reversal after a streak, as if chance balances itself out in the short run. Each fair coin flip is independent of the last, so the chance of tails stays 50%.
3. **Law of small numbers** (Tversky and Kahneman, 1971): the intuitive belief that small samples should look like the population from which they come, just as large samples do. It is an application of representativeness (w1-l1).
4. **Hot hand fallacy**: the belief that a player who has just scored is more likely to score again. The 1985 study (Gilovich, Vallone and Tversky) found no evidence of such streakiness in basketball data and concluded the belief was a cognitive illusion, a mirror image of the gambler's fallacy.
5. **The 2018 reanalysis** (Miller and Sanjurjo) found a subtle statistical bias in the method used. If you look at a finite sequence (for example, four coin flips) and compute the share of heads that follow a head, the expected share is below 50%, even for a fair coin: exactly 5/12, about 41.7%, for sequences of three flips (stated in the paper), and 17/42, about 40.5%, for sequences of four (calculated by enumerating all 16 sequences and confirmed against the paper's formula; an earlier version of this lesson said about 42% for four flips, which was wrong). So a player with no hot hand would be expected to show a below-average rate after a hit, and an observed 50% hit rate after a hit actually indicates a small hot hand. Correcting for this bias reversed the original conclusion.
6. **What remains uncertain**: how big the hot hand is, whether it exists in all sports, and how it should be measured. Some real-world data, like free throws, show weaker evidence.
7. **Other direction**: Chen, Moskowitz and Shue (2016) found that decision makers such as asylum judges, loan officers and baseball umpires were slightly more likely to decide against the pattern of their previous decisions, which looks like a gambler's fallacy in real choices.
8. **Lesson**: even experts can make a statistical error; a "famous finding that people are wrong" can itself need rechecking.

## Key studies
- **Tversky and Kahneman (1971), "Belief in the law of small numbers", Psychological Bulletin.** DOI 10.1037/h0031322. Questionnaires showed that researchers, including statisticians, expected small samples to be too representative. I could not obtain this paper's abstract, so the description rests on the earlier agent's summary and is unconfirmed. Status: `not-tested` by a replication project in my searches (the earlier "replicated in direction" claim is withdrawn). verified: true (citation).
- **Gilovich, Vallone and Tversky (1985), "The hot hand in basketball: on the misperception of random sequences", Cognitive Psychology.** DOI 10.1016/0010-0285(85)90010-6. Analysed field-goal data from a professional team, free-throw data, and a controlled shooting experiment with university players (26 Cornell players, 14 men and 12 women, who hit .49 after three hits and .45 after three misses; read in the Miller and Sanjurjo paper's description of the study), plus a fan survey. Found no evidence of positive dependence. Replication status: `disputed`. Source: Miller and Sanjurjo (2018), who show the analysis was biased against finding a hot hand. verified: true.
- **Miller and Sanjurjo (2018), "Surprised by the hot hand fallacy? A truth in the law of small numbers", Econometrica.** DOI 10.3982/ECTA14943. Proved a streak-selection bias in a common measure; after correcting it, the canonical study's conclusions reverse (abstract). Effect size: for the original controlled shooting data, correcting the bias moved the average difference in hit rate after streaks of hits versus misses from about +3 to +13 percentage points (S.E. 4.7), and 19 of 25 players showed a positive difference; in the authors' own new controlled study (8 shooters, 900+ shots) the bias-adjusted average difference was about +4 points (read in the open arXiv version). So the earlier claim of "around ten points" is corrected to +13 for the Gilovich data and +4 for the new study. Status: `replicated` in the sense that the mathematical bias is accepted; the size of real-world hot hands is `disputed`. verified: true.
- **Chen, Moskowitz and Shue (2016), "Decision making under the gambler's fallacy: evidence from asylum judges, loan officers, and baseball umpires", Quarterly Journal of Economics.** DOI 10.1093/qje/qjw017. Field data from asylum court decisions, loan application reviews and baseball umpire calls showing negative autocorrelation in decisions unrelated to case merits, most consistent with the law of small numbers and the gambler's fallacy; stronger among more moderate and less experienced decision makers (abstract read). Status: `not-tested` independently in my search. verified: true.

## Common misconceptions
- "The gambler's fallacy means randomness evens out over time." Large samples approach the average, but past outcomes do not push future flips the other way.
- "The hot hand has been disproved." The original disproof contained a bias; the current evidence suggests a small real effect in some settings.
- "If you flip a coin four times and look at what follows heads, you should see 50% heads." You will see fewer on average, which is the heart of the 2018 reanalysis.
- "The hot hand and the gambler's fallacy are the same mistake." They are opposite expectations (continuation versus reversal) and can both occur.

## Disagreements and open questions
- How large is the hot hand across sports, and does it come from physiology, confidence or defensive adjustments?
- Can the 1985 conclusion about fans' beliefs be rescued: were fans right for the wrong reasons?
- Do both biases come from one mistaken model of how chance works?

## Visual and lab ideas
- **Draw your own coin flips (lab w5).** The learner types 40 imagined flips; the app compares their run lengths and alternation rate to genuine random sequences.
- **Streak selection bias demo.** The app simulates thousands of 4-flip sequences and shows the share of heads after heads is about 40% (exactly 17/42), not 50%; a toggle for 3-flip sequences shows 5/12, about 42%.
- **Shooting streaks viewer.** A series of shot outcomes for a synthetic player with a small hot-hand parameter; the learner tries to tell it from a random shooter.

## Quiz seeds
1. The gambler's fallacy is the belief that: (a) **after a streak the opposite outcome is due** - correct; (b) streaks continue forever - wrong; (c) probabilities add to 2 - wrong; (d) coins have memory of a bias - wrong.
2. The 2018 reanalysis showed: (a) basketball players never get hot - wrong; (b) **the earlier measure was biased against detecting a hot hand** - correct; (c) coin flips are not random - wrong; (d) fans were always correct - wrong.
3. In four fair flips, the expected share of heads after a head is: (a) 50% - wrong; (b) **about 40% (17/42)** - correct; (c) 75% - wrong; (d) 100% - wrong.
4. The "law of small numbers" is: (a) a mathematical law - wrong; (b) **a mistaken belief that small samples mirror the population** - correct; (c) a rule of 7 items - wrong; (d) a nudge - wrong.
5. Written: why does the 2018 bias arise even though each flip is independent? Model answer: conditioning on streaks inside a finite sequence removes sequences that end on the heads, so what follows a head is tilted toward tails.

## Flashcard seeds
- Gambler's fallacy? Believing a reversal is due after a streak of independent events.
- Law of small numbers? Expecting small samples to resemble the population.
- Hot hand? Belief that success makes the next success more likely.
- What did Gilovich et al. (1985) conclude? That the hot hand was an illusion.
- What did Miller and Sanjurjo (2018) show? The analysis was biased; the correction reverses the conclusion.
- Streak selection bias? Looking at what follows streaks in finite data skews the estimate.
- Real-world gambler's fallacy? Judges and umpires show slight negative dependence.
- Moral of this lesson? Even published "bias" findings can need rechecking.

## Go deeper
- Primary paper: Miller and Sanjurjo (2018), https://doi.org/10.3982/ECTA14943.
- Book chapter: Tversky and Kahneman (1971), https://doi.org/10.1037/h0031322 (article).
- Free lecture: no lecture on the hot hand or randomness intuitions was found in library/courses/ (syllabus-gaps.md: "None found" for risk and probability intuition). The earlier suggestion of the Kahneman Long Now talk is dropped: its page summary covers System 1 and System 2, not small samples or streaks.

## Sources
tk1971, gilovich1985, miller2018, chen2016
