---
title: "Fast-and-frugal heuristics: recognition, take-the-best, 1/N"
minutes: 40
summary: Simple rules that use very little information, and the surprising evidence that they can match or beat complex statistics. You will see exactly how three of them work, test one against a weighted sum, and learn what the evidence says about when people really use them.
---

A group of American university students took two quizzes. In each, they saw pairs of cities and had to pick the larger one. One quiz used American cities. The other used German cities, most of which they had barely heard of.

```check
{"id": "hook", "q": "On which quiz did the American students do better?", "options": ["The American cities, which they knew far more about", "The German cities, where they recognised fewer names", "About the same on both"], "answer": 1, "explain": "They were slightly more accurate on the German cities. Knowing less helped. (This direction is reported in later reviews of the 2002 study; the exact percentages could not be confirmed for this course.)"}
```

How can knowing less make you more accurate? The answer is a heuristic so simple it sounds like a joke, and it leads into one of the most interesting ideas in the study of judgment.

## The adaptive toolbox

**Fast-and-frugal heuristics** are decision rules that use little information and little computation. Gigerenzer and colleagues call the collection the **adaptive toolbox**: a set of simple rules, each suited to a particular kind of environment. This is Simon's scissors from the last lesson, turned into a research programme.

One feature sets these heuristics apart from "representativeness" and "availability". They are written as **process models**: precise, step-by-step rules. That makes them testable. You can run them on data, compare them with other models, and check whether people actually follow the steps.

## The recognition heuristic

**The recognition heuristic** says: if you recognise one of two options and not the other, infer that the one you recognise has the higher value on whatever you are judging.

Which city is larger? Which tennis player is ranked higher? If you have heard of one and not the other, pick the one you have heard of.

It works when recognition **correlates** with the thing being judged. That is often true, because big or successful things get talked about more. Large cities appear in the news; small towns rarely do.

## Less is more

Now the puzzle from the hook makes sense. When the American students judged American cities, they recognised almost all of them. Recognition could not tell the cities apart, so they had to rely on other, patchier knowledge. On the German cities, they recognised only some names, and recognition did much of the work for them.

This is the **less-is-more effect**: someone who recognises only some of the options can beat someone who recognises them all, because for the second person recognition no longer discriminates.

It is a specific condition, not a general rule that ignorance wins. It needs recognition to be correlated with the answer better than chance, and it needs a sensible amount of partial knowledge.

```study
{"who": "Goldstein and Gigerenzer", "year": "2002", "title": "Models of ecological rationality: the recognition heuristic. Psychological Review", "method": "American students took two quizzes asking which of two cities is larger, one with German cities and one with American cities. The paper also models when recognition should help.", "sample": "52 university students.", "result": "The students were slightly more accurate on the German cities, where they recognised fewer names: a less-is-more effect. Exact percentages could not be confirmed.", "status": "mixed", "statusNote": "A later review (Pachur and colleagues 2011) concludes that people use the recognition heuristic often but not always, and that it is more complex than first described.", "href": "https://doi.org/10.1037/0033-295X.109.1.75"}
```

```myth
Myth: Ignorance is better than knowledge.
Fact: Less-is-more only appears under particular conditions: recognition has to track the answer, and you need partial, not zero, knowledge. Knowing nothing does not help.
```

## Take-the-best

What if you recognise both options? Gigerenzer and Goldstein proposed **take-the-best** for that case.

1. Order the **cues** (pieces of information) by **validity**: how often each one picked the right answer in the past.
2. Look at the most valid cue first. If it tells the two options apart, stop and choose the option it favours.
3. If not, move to the next cue. Repeat.

Take-the-best ignores every cue after the one that decides. That makes it **non-compensatory**: one good cue cannot be outvoted by several weaker ones. A **weighted sum**, which adds up every cue multiplied by its importance, is **compensatory**: lots of small advantages can make up for one big one.

See the difference for yourself.

```viz
take-the-best-vs-weighted-sum
```

Walk through the "They disagree" example. City A is a capital and has nothing else on the list. City B has a top football team, an international airport and a large university, but is not a capital. Take-the-best looks at the first cue, sees that only A is a capital, and stops: A is larger. The weighted sum keeps going and finds that B's three smaller advantages (worth 6 points) beat A's one big one (worth 3). Neither answer is guaranteed to be right. They are different bets about how the world is built: does one strong cue usually settle things, or do many weak cues add up?

Take-the-best is also frugal in a literal sense. In that example it needed one cue; the weighted sum needed all five, for both cities.

Two other simple rules are worth knowing. **Tallying** counts how many cues favour each option, giving every cue the same weight. And for spreading money across investments, **1/N** simply divides it equally across the N options, ignoring every forecast of future returns.

## Does simple really win?

The startling claim is that rules like these can predict as well as, or better than, sophisticated statistics such as **multiple regression**, a method that fits the best weight for each cue to past data.

```study
{"who": "Gigerenzer and Goldstein", "year": "1996", "title": "Reasoning the fast and frugal way: models of bounded rationality. Psychological Review", "method": "Computer simulations comparing take-the-best with competing \"rational\" procedures, such as multiple regression, on inferring which of two German cities is larger from cues.", "sample": "Simulations on a data set of German cities; no human participants.", "result": "Take-the-best matched or outperformed all competing procedures in both speed and accuracy. The exact accuracies are not recorded here.", "status": "mixed", "statusNote": "Later work reportedly found the same direction across 20 data sets (Czerlinski and colleagues 1999; not checked at first hand). But people do not always use the rule (Newell and Shanks 2003).", "href": "https://doi.org/10.1037/0033-295X.103.4.650"}
```

The key to understanding this is the difference between **fitting** and **predicting**. Regression finds the weights that fit past cases best. But if there are few past cases and they are noisy, many of those weights are partly fitted to chance. A rule that does not fit any weights cannot make that mistake. Lesson w3-l3 explains this in detail as the bias-variance trade-off.

The simulation below lets you watch it happen. Three models learn from a handful of cases and are then tested on cases they have not seen.

```viz
heuristic-small-sample-tournament
```

Look at two things. With very few cases to learn from, the simple rules hold their own or win. As cases pile up, regression catches up and overtakes. And which simple rule does best depends on the world: take-the-best shines when one cue dominates, tallying when cues matter equally. That is ecological rationality in miniature: no rule is best everywhere.

```check
{"id": "ttb", "q": "Take-the-best is described as non-compensatory. What does that mean?", "options": ["It always looks at every cue before deciding", "Once one cue decides, no combination of weaker cues can change the choice", "It gives every cue the same weight"], "answer": 1, "explain": "Take-the-best stops at the first cue that discriminates and never looks further, so later cues cannot make up for it. Giving every cue the same weight is tallying."}
```

The money version of the same point comes from finance.

```study
{"who": "DeMiguel, Garlappi and Uppal", "year": "2009", "title": "Optimal versus naive diversification: how inefficient is the 1/N portfolio strategy? Review of Financial Studies", "method": "Compared 14 portfolio models with the simple 1/N rule (equal split) across seven sets of real market data.", "sample": "Seven empirical data sets (ten in an earlier working-paper version).", "result": "None of the 14 models was consistently better than 1/N. Errors in estimating the models' inputs swamped their benefits. The authors estimate a standard optimising strategy would need around 3,000 months of data for a 25-asset portfolio.", "status": "not-tested", "statusNote": "No replication project was found. The figures come from the paper's abstract, seen as an excerpt.", "href": "https://doi.org/10.1093/rfs/hhm075"}
```

Three thousand months is 250 years. The "optimal" method is only optimal if you know the inputs, and in practice you never have enough data to know them.

```myth
Myth: Simple heuristics always beat complex models.
Fact: They tend to win when data are scarce and noisy. With plenty of data and a stable environment, complex models usually win.
```

## Do people actually use them?

That a rule works well on data does not mean people use it. Here the evidence is more mixed.

```study
{"who": "Newell and Shanks", "year": "2003", "title": "Take the best or look at the rest? Factors influencing \"one-reason\" decision making. Journal of Experimental Psychology: Learning, Memory, and Cognition", "method": "Experiments that recorded how much information people looked at before making cue-based choices, and whether they stopped at the first cue that discriminated.", "sample": "The brief does not record the sample size.", "result": "Participants often looked at more information than take-the-best would need, and did not always stop at the first cue that discriminated.", "status": "mixed", "statusNote": "Some people behave like take-the-best and many do not. A response-time study (Bergert and Nosofsky 2007) also found a mix of strategy users.", "href": "https://doi.org/10.1037/0278-7393.29.1.53"}
```

The recognition heuristic shows a similar picture. Pohl (2006) found that people follow recognition most of the time but not strictly, especially when other cues contradict it. The 2011 review by Pachur and colleagues concluded that use is frequent but partial and depends on the environment.

```myth
Myth: People always use the recognition heuristic.
Fact: Use is partial. It depends on what else people know about the options, and it drops when other cues point the other way.
```

## Using it

The practical lessons pull in two directions. First, more information and more elaborate weighing are not automatically better, especially when you have little past experience to learn from. A simple rule, applied consistently, can be the wiser choice.

Second, simple rules fail when their environment changes. Recognition misleads you when something is famous for the wrong reasons, such as a product known for a scandal. Before trusting a shortcut, ask what has to be true about the world for it to work.

```note What researchers still argue about
**How often do people really use take-the-best?** Experiments find a mix: some people follow it closely and many weigh several cues.

**Is recognition really used alone?** Critics argue that other cues routinely enter, so the recognition heuristic is not strictly non-compensatory.

**Predicting where each rule wins.** The programme's big goal, "ecological rationality", is to say in advance which environments favour which heuristic. That remains a work in progress.
```
