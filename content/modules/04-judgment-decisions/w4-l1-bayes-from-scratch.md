---
title: Bayes' rule from scratch
minutes: 40
summary: How to combine what you already believed with new evidence, built from simple counts of people. The same rule explains why a positive test can mean less than it seems, and how your senses combine noisy signals.
---

You are walking home at dusk and hear a rustle in the long grass. Wind, or a snake? You cannot know for sure, but you have to decide how worried to be. Two things pull on you at once: the rustle itself, and what you already believed before you heard it, which is that snakes are rare round here.

A doctor faces the same problem with a medical test. Try this one before reading on.

```check
{"id": "hook", "q": "A condition affects 1 in 100 people. A test catches 9 out of 10 people who have it, and wrongly flags about 9% of people who do not. You test positive. Roughly how likely is it that you have the condition?", "options": ["About 90%", "About 50%", "About 9%"], "answer": 2, "explain": "About 9%. The test is good, but the condition is rare, so false alarms from the large healthy group outnumber the real cases. The rest of this lesson shows how to see this with simple counts."}
```

If you said 90%, you are in good company. Most people do, including many doctors (you will meet them in week 5). The answer comes from one rule, and you can work it out with nothing more than counting.

## Probability as a degree of belief

In everyday maths, a probability describes how often something happens: a fair coin lands heads half the time. There is a second way to read it. In the **Bayesian view**, a probability measures how strongly you believe something. That belief can, and should, change as evidence arrives.

The rule for changing it is called Bayes' rule. Three words do all the work.

- The **prior** is how likely a hypothesis was before the new evidence. Before the rustle, how likely was a snake?
- The **likelihood** is how likely the evidence is if the hypothesis is true. If there were a snake, how likely is a rustle?
- The **posterior** is your updated belief after seeing the evidence.

**Bayes' rule** says the posterior is proportional to the prior times the likelihood. In words: start from what you believed, then shift it by how well each possibility explains what you just saw. Then rescale so the possibilities add up to 100%.

That sentence is abstract. The counting version is not.

## The counting version

Imagine 1,000 people. Here is the test from the quick check, written as counts of people instead of percentages.

- 10 of the 1,000 have the condition. That is the prior: 1%.
- The test catches 9 of those 10.
- Of the 990 people without the condition, the test wrongly flags 90.

Now count the positive tests. There are 9 real cases plus 90 false alarms, which makes 99 positives. Only 9 of the 99 are real. That is about 9%.

The test did not fail. It caught almost everyone who had the condition. The problem is the size of the two groups. A small false-alarm rate applied to a big healthy group produces more positives than a high catch rate applied to a small sick group. This is why the prior, often called the **base rate**, matters so much.

## The same sum in Bayes' words

Now map the counts back onto the three words, so you can see that you have just used Bayes' rule.

1. **Prior.** Before the test, 10 in 1,000 people have the condition: 1%.
2. **Likelihood.** A positive result is very likely if you have the condition (9 of 10) and much less likely if you do not (90 of 990, about 9%). The ratio between those two is what makes a positive result evidence at all.
3. **Posterior.** After a positive result, you are in the group of 99. Of those, 9 have the condition, so your belief should move from 1% to about 9%.

Notice what happened. The evidence moved the belief a long way, from 1% to about 9%, roughly nine times higher. But it did not move it anywhere near 90%, because it started so low. A strong piece of evidence applied to a small prior still gives a modest posterior.

The rustle in the grass works the same way. A rustle is more likely if there is a snake than if there is not, so it should raise your worry. But if snakes are rare, most rustles are still the wind. A second clue, such as a hiss, would multiply the evidence again.

Play with the numbers below. Start with "Rare: 1 in 100", then press "Show only positive tests" to see who is left. Then make the condition common and watch the answer change, with the test itself untouched.

```viz bayes-icon-array
{"title": "Try it: 1,000 people take a test", "prevalence": 0.01, "sensitivity": 0.9, "falsePositive": 0.091}
```

```check
{"id": "rarer", "q": "Keep the test exactly the same, but make the condition ten times rarer. What happens to the chance that a positive result is real?", "options": ["It stays the same, because the test has not changed", "It goes down a lot", "It goes up"], "answer": 1, "explain": "It goes down a lot. The number of real cases shrinks, but the healthy group, and so the number of false alarms, barely changes. Try 1 in 1,000 in the icon array: real cases become a tiny share of the positives."}
```

```myth
Myth: A positive result from a test that is 90% accurate means a 90% chance you have the condition.
Fact: It depends on how common the condition is and how often the test gives false alarms. For a rare condition, even a good test can produce more false positives than true ones.
```

## Why people get it wrong, and what helps

When you hear "the test catches 90% of cases", that number is vivid and feels like the answer. The base rate is abstract and easy to ignore. Counting people brings it back into view, because you have to say out loud how big each group is.

Gigerenzer and Hoffrage tested this idea directly.

```study
{"who": "Gigerenzer and Hoffrage", "year": "1995", "title": "How to improve Bayesian reasoning without instruction: frequency formats. Psychological Review, 102(4)", "method": "Students solved Bayesian problems like the test example. The same problems were written either as probabilities (percentages and conditional probabilities) or as natural frequencies (counts such as 9 out of 10). Answers counted as Bayesian only if both the reasoning and the result were right.", "sample": "60 students, each answering 15 problems.", "result": "Bayesian reasoning appeared in 46% of answers in the standard frequency format and 50% in the short frequency format, against 16% in the standard probability format and 28% in the short probability format.", "status": "replicated", "statusNote": "Yes, with conditions. A meta-analysis of 35 articles and 226 performance estimates (McDowell and Jacobs 2017) supports a natural-frequency advantage, though its size depends on other features of the task.", "href": "https://doi.org/10.1037/0033-295X.102.4.684"}
```

```viz bars
{"title": "Share of answers that used correct Bayesian reasoning (Gigerenzer and Hoffrage 1995)", "series": ["Probability format", "Natural frequency format"], "groups": [{"label": "Standard wording", "values": [16, 46]}, {"label": "Short wording", "values": [28, 50]}], "caption": "Same problems, same people. Only the way the numbers were written changed. Counts nearly tripled the share of correct answers with standard wording and nearly doubled it with short wording, though even in the best format about half were still wrong."}
```

Two things are worth noticing. The improvement is large, and nobody was taught anything. Only the format changed. But counts are not magic: even with natural frequencies, about half the answers were still wrong.

```myth
Myth: Humans are simply bad at Bayesian reasoning.
Fact: People struggle when the information comes as conditional percentages, and do much better with counts. As you will see next, in some kinds of perception people come close to the ideal answer.
```

## Combining two noisy clues

Bayes' rule is not only about medical tests. It also describes how to combine two imperfect pieces of information about the same thing.

Suppose you estimate the height of a small step by looking at it and by touching it. Each sense gives you an answer with some noise in it. How should you combine them?

If the two estimates are independent and their errors follow a bell curve, the best combined estimate is a weighted average. Each estimate gets a weight in proportion to its **reliability**, which is one over its **variance** (variance measures how spread out the errors are). Reliability is also called **precision**. Keep that word: it returns in the next lesson.

Two results follow:

1. The combined estimate sits closer to whichever clue is more reliable.
2. The combined estimate is more reliable than either clue on its own.

The same logic combines a prior belief with new data. When the data are poor, lean on the prior. When the data are sharp, lean on the data. Try it below. Make the evidence very blurry, then very sharp, and watch where the green curve goes.

```viz bayes-cue-combination
{"title": "Try it: prior meets evidence", "labelA": "Prior (what you expected)", "labelB": "Evidence (what you sensed)"}
```

Do real people do this? In some tasks they come remarkably close.

```study
{"who": "Ernst and Banks", "year": "2002", "title": "Humans integrate visual and haptic information in a statistically optimal fashion. Nature, 415", "method": "People judged the height of a raised ridge, about 55 mm high, by looking and by touching. The researchers added different amounts of noise to the visual display (0, 67, 133 or 200%) to make vision more or less reliable.", "sample": "Four observers aged 22 to 33, who did not know the purpose of the study.", "result": "People weighted vision and touch according to how reliable each was, and the precision of the combined judgement matched what the optimal rule predicts.", "status": "not-tested", "statusNote": "No formal replication project was found for this exact study. Cue combination of this kind is widely studied, and not all of it turns out to be optimal.", "href": "https://doi.org/10.1038/415429a"}
```

Notice the sample: four people. The result is elegant and influential, but it is a careful measurement of a few observers, not a survey of humanity.

```study
{"who": "Körding and Wolpert", "year": "2004", "title": "Bayesian integration in sensorimotor learning. Nature", "method": "In a pointing task, a hidden random sideways shift was added to where people saw their finger. People learned the typical pattern of shifts (a prior) and also got blurred feedback on each trial.", "sample": "A small laboratory sample.", "result": "Behaviour fitted a Bayesian model: people seemed to represent both the pattern of shifts and the blur in their own feedback, and combined the two in the way that gives the best performance.", "status": "mixed", "statusNote": "A 2018 pseudo-replication with seven people used a different set-up, and a 2022 reanalysis argued the original evidence for optimal learning may be an artefact of averaging data across people.", "href": "https://doi.org/10.1038/nature02169"}
```

## Putting it together

The whole lesson fits in one habit. When new evidence arrives, ask two questions: how likely was this before, and how well does each possibility explain what I just saw? Then picture actual people, or actual cases, instead of percentages.

```myth
Myth: Bayesian reasoning is subjective, so anything goes.
Fact: The prior can be a personal judgement, but once you have it, the updating follows fixed mathematical rules. Two people with the same prior and the same evidence should reach the same posterior.
```

Keep one caution in mind. A Bayesian model is a tool for describing what an ideal reasoner would do. Saying that people, or brains, actually behave like that is a claim to be tested, not an assumption. Week 4's third lesson looks at how well that claim holds up.

```note What researchers still argue about
**Do brains really compute probabilities?** One review (Knill and Pouget 2004) proposed that groups of neurons might represent whole probability distributions. Whether brains do this, or only behave as if they do, is not settled.

**Where do priors come from?** They could be inborn, learned from experience, or passed on by culture. Different tasks probably draw on different sources.

**What does a good fit show?** When behaviour matches an ideal Bayesian model, that tells you what the person achieved. It does not by itself tell you how the brain did it.
```
