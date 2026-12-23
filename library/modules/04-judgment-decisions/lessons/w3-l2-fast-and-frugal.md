---
module: 4
week: 3
lesson: 2
title: Fast-and-frugal heuristics - recognition, take-the-best, 1/N
objectives:
  - Explain the recognition heuristic and the less-is-more effect.
  - Describe take-the-best and how it is compared with regression.
  - State what the evidence says about when these heuristics are used and when they win.
---

## Hook
Which city is larger, San Diego or San Antonio? German students, who know little about American cities, did about as well as Americans on this kind of question, and sometimes better. How can knowing less help?

## Core ideas
1. **Fast-and-frugal heuristics** are simple decision rules that use little information and little computation. Gigerenzer and colleagues call the collection the **adaptive toolbox**: a set of rules, each matched to a type of environment.
2. **Recognition heuristic**: if you recognise one of two options and not the other, infer that the recognised one has the higher value on the criterion (city size, tennis ranking). It works when recognition correlates with the criterion, as it often does because big or successful things are talked about more.
3. **Less-is-more effect**: a person who recognises only some options can beat someone who recognises all, because for the second person recognition no longer discriminates. It needs a recognition correlation above chance and a sensible amount of knowledge, so it is a specific condition, not a general rule that ignorance wins.
4. **Take-the-best (TTB)**: to choose between two options, check cues one at a time in order of validity (how well each cue predicted in the past); stop at the first cue that discriminates and choose the option it favours. It ignores all remaining cues, so it is **non-compensatory**: one good cue cannot be outvoted by several weaker ones.
5. **Tallying**: count the number of positive cues with equal weights. **1/N** (equal split) divides money equally across N options, ignoring any estimates of future returns.
6. **Why simple can win**: in a noisy environment with limited data, fitting many weights to the past overfits; a rule with no fitted weights (tallying, 1/N) can predict new cases better (this is the bias-variance idea in w3-l3).
7. **Process models**: unlike "representativeness", these heuristics are written as precise step-by-step rules, so they can be tested against data and against other models.

## Key studies
- **Gigerenzer and Goldstein (1996), "Reasoning the fast and frugal way: models of bounded rationality", Psychological Review.** DOI 10.1037/0033-295X.103.4.650. Simulations on a data set of German cities (cue-based city-size inference): the abstract says the Take The Best algorithm matched or outperformed all the competing "rational" procedures (for example multiple regression) in inferential speed and accuracy (abstract read; exact accuracies not recorded here). Replication status: `mixed`. Source: Czerlinski, Gigerenzer and Goldstein (1999) tested 20 data sets in the same direction (the count of 20 is repeated in later papers, which I saw only as search excerpts; I did not open the chapter); critics (Newell and Shanks, 2003) show people do not always use it. verified: true (citation and abstract claim).
- **Goldstein and Gigerenzer (2002), "Models of ecological rationality: the recognition heuristic", Psychological Review.** DOI 10.1037/0033-295X.109.1.75. Showed the less-is-more effect: two quizzes given to 52 university students (American students), one on German and one on American cities, found them slightly more accurate on the German cities, where they recognised fewer names (the design and direction are from later reviews seen as search excerpts, and the abstract, which I read, describes the less-is-more effect). My earlier recalled percentages of roughly 71% and 73% are still unconfirmed, so no figures are given. Replication status: `mixed`. Source: Pachur et al. (2011) review concludes the recognition heuristic is used often but not always and is more complex than first described. verified: true.
- **Pachur, Todd, Gigerenzer, Schooler and Goldstein (2011), "The recognition heuristic: a review of theory and tests", Frontiers in Psychology.** DOI 10.3389/fpsyg.2011.00147. Review of experiments; people often act in line with the heuristic but also use other cues, and use depends on the environment. Status: `mixed`. verified: true.
- **Pohl (2006), "Empirical tests of the recognition heuristic", Journal of Behavioral Decision Making.** DOI 10.1002/bdm.522. Found people follow recognition most of the time but not strictly, especially when other cues contradict it. Status: `mixed`. verified: true.
- **Newell and Shanks (2003), "Take the best or look at the rest?", Journal of Experimental Psychology: Learning, Memory, and Cognition.** DOI 10.1037/0278-7393.29.1.53. Participants often looked at more information than TTB would need and did not always stop at the first discriminating cue. Status: `mixed`. verified: true.
- **Bergert and Nosofsky (2007), "A response-time approach to comparing generalized rational and take-the-best models of decision making", Journal of Experimental Psychology: Learning, Memory, and Cognition.** DOI 10.1037/0278-7393.33.1.107. Found a mix of strategy users; many participants fit TTB, many did not. Status: `mixed`. verified: true.
- **DeMiguel, Garlappi and Uppal (2009), "Optimal versus naive diversification: how inefficient is the 1/N portfolio strategy?", Review of Financial Studies.** DOI 10.1093/rfs/hhm075. Compared 14 models across seven empirical datasets with the 1/N rule; none was consistently better than 1/N on Sharpe ratio, certainty-equivalent return or turnover, because estimation error swamps the benefits; the authors estimate the sample-based mean-variance strategy needs around 3,000 months of data for a 25-asset portfolio (abstract, read as an excerpt in a search summary; an earlier working-paper version used ten datasets). Status: `not-tested` as a replication (no replication project found). verified: true (citation and abstract figures).
- **Gigerenzer and Gaissmaier (2011), "Heuristic decision making", Annual Review of Psychology.** DOI 10.1146/annurev-psych-120709-145346. Review of the research programme. verified: true.

## Common misconceptions
- "Ignorance is always better." Less-is-more needs a specific structure of recognition and validity.
- "Heuristics always beat complex models." They win when data are scarce and noisy; with plentiful data and stable environments, complex models usually win.
- "People always use the recognition heuristic." Studies find use is partial and depends on knowledge of the options.

## Disagreements and open questions
- How often do people actually use TTB instead of weighing several cues?
- Is the recognition heuristic strictly non-compensatory, or do other cues enter? Critics say yes.
- How to identify in advance the environments where each heuristic wins ("ecological rationality")?

## Visual and lab ideas
- **Heuristic tournament (lab w3).** The learner chooses the larger of 40 pairs of cities. The app records their choices and then runs recognition, TTB, tallying and regression on the same pairs and shows accuracy bars, with cue usage highlighted.
- **Decision tree animation.** A TTB flowchart that lights up the cue where it stops, side by side with a multi-cue weighing scale.
- **Portfolio game.** The learner allocates money across 5 funds using past returns; the app compares with equal split on simulated future data.

## Quiz seeds
1. The recognition heuristic says: (a) **choose the recognised option over an unrecognised one** - correct; (b) choose randomly - wrong; (c) always use all cues - wrong; (d) choose the cheaper option - wrong.
2. Take-the-best stops: (a) after one million cues - wrong; (b) **at the first cue that discriminates** - correct; (c) when all cues agree - wrong; (d) never - wrong.
3. The less-is-more effect needs: (a) any amount of ignorance - wrong; (b) **recognition that correlates with the criterion** - correct; (c) a large sample - wrong; (d) no recognition at all - wrong.
4. 1/N tends to do well because: (a) **it avoids estimation error from noisy data** - correct; (b) it computes the best portfolio - wrong; (c) it uses more information - wrong; (d) it ignores diversification - wrong.
5. Written: give a situation where recognition would mislead you. Model answer: when a famous product is famous for being bad, or when you recognise an option because of a scandal and not quality.

## Flashcard seeds
- Adaptive toolbox? A set of simple rules each suited to certain environments.
- Recognition heuristic? Prefer the option you recognise.
- Less-is-more effect? Knowing less can give better accuracy under specific conditions.
- Take-the-best? Use cues in order of validity and stop at the first that discriminates.
- Non-compensatory? One cue cannot be outweighed by others.
- Tallying? Count positive cues with equal weights.
- 1/N rule? Spread money equally across options.
- Main empirical caution? People use these rules partly, not always.

## Go deeper
- Primary paper: Gigerenzer and Gaissmaier (2011), https://doi.org/10.1146/annurev-psych-120709-145346.
- Book chapter: Gigerenzer, Todd and the ABC Research Group (1999), Simple Heuristics That Make Us Smart (book; free legal copy not known).
- Free lecture: no confirmed free lecture on fast-and-frugal heuristics was found in library/courses/ (syllabus-gaps.md lists ecological rationality as "none found"). The earlier Cambridge "Risk Literacy" recording link could not be opened by my tools (certificate error), so it is not recommended here.

## Sources
gg1996, goldstein2002, pachur2011, pohl2006, newell2003, bergert2007, demiguel2009, gigerenzer2011, czerlinski1999
