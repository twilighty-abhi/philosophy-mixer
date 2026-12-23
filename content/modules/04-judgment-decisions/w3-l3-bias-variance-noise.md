---
title: Bias, variance, noise, and when to trust intuition
minutes: 40
summary: Why a "biased" rule can predict better than a flexible one, why scatter in judgment can matter as much as bias, and the conditions under which an expert's gut feeling deserves trust. This is where the two camps of the last three weeks find surprising common ground.
---

Four archers shoot at a target.

- Archer A's arrows land in a tight cluster, but off to one side.
- Archer B's arrows scatter widely, but around the centre.
- Archer C's arrows are off to one side *and* scattered.
- Archer D's arrows cluster on the bullseye.

Most of the talk about "biases" in weeks 1 and 2 was about archer A: errors that push consistently in one direction. But many real errors in judgment look like archer B.

```check
{"id": "hook", "q": "Archer B's arrows scatter widely but are centred on the bullseye. On average, is B's shooting accurate?", "options": ["Yes: the errors cancel out, so there is nothing to worry about", "B's average is on target, but each individual arrow can still miss badly", "No: B is biased"], "answer": 1, "explain": "B has no bias: the average position is the bullseye. But each arrow is still a miss, and in real decisions you usually get one arrow per case. One patient, one sentence, one insurance quote. Scatter is a kind of error in its own right."}
```

This lesson gives you the vocabulary to separate those kinds of error, and shows why it changes how you think about simple rules and about expert intuition.

## Two kinds of error

Start with the archery picture, because it maps exactly onto judgment.

**Bias** is the average miss: how far, and in which direction, judgments are off when you average many of them. Archer A is biased.

**Noise** is scatter: unwanted variability in judgments that ought to be identical. Archer B is noisy.

A bathroom scale makes the difference concrete. A scale that always reads two kilos heavy is biased: annoying, but you can correct for it once you know. A scale that reads a different number every time you step on it, centred on your true weight, is noisy. Neither is a good scale, and the fixes are different. You recalibrate the first. For the second, you weigh yourself several times and take the average.

Here is the most useful fact about the two. If you average several **independent** judgments, their random scatter partly cancels out. Their shared bias does not. Try it.

```viz
bias-noise-target
```

Start with preset B and raise the number of judges averaged per case: the cloud tightens around the centre. Now try preset A: the cloud is already tight, and averaging does nothing, because every judge misses the same way. Overall error is bias squared plus noise squared, so both matter, and each needs a different fix.

```myth
Myth: Bias is always the bigger problem; noise is just harmless randomness.
Fact: In many organisations noise is as costly as bias, and it is easier to measure, because you only need to compare judgments of the same case, without knowing the right answer.
```

## Noise in real organisations

In their 2021 book *Noise*, Kahneman, Sibony and Sunstein define noise as unwanted variability in judgments that should be identical: two doctors diagnosing the same patient differently, or the same judge sentencing differently on different days.

The way to measure it is a **noise audit**: give several professionals the same cases and see how far apart their judgments are. The authors describe one in an insurance company.

```study
{"who": "Kahneman, Sibony and Sunstein", "year": "2021", "title": "Noise: A Flaw in Human Judgment (book); figures from the authors' article \"How noisy is your company?\", strategy+business", "method": "A noise audit: underwriters in an insurance company each priced the same policies. Separately, senior executives were asked how much variation they would expect.", "sample": "828 senior executives answered the question about expected variation. The number of underwriters is not given in the source checked.", "result": "The median difference between two underwriters' prices for identical policies was 55%. The executives' median expectation was 10%.", "status": "not-tested", "statusNote": "Not a peer-reviewed study, and not replicated. The figures come from an article by the book's authors.", "href": "https://www.strategy-business.com/article/How-noisy-is-your-company"}
```

```viz bars
{"title": "Insurance noise audit: difference between two underwriters' prices for the same policy", "series": ["Actual median difference", "What executives expected (median)"], "groups": [{"label": "Same policy, two underwriters", "values": [55, 10]}], "caption": "Figures reported by Kahneman, Sibony and Sunstein. The executives expected about a fifth of the variation that was actually there."}
```

The striking part is not only the size of the noise but how badly the people in charge underestimated it. Noise tends to stay invisible until someone deliberately compares judgments of the same case.

## Why a biased rule can predict better

Now the same two ideas, applied to prediction. This is the formal answer to the puzzle of the last lesson, where simple rules beat regression.

When a model learns from past data, its error on new cases can be split into parts: **bias**, **variance** and unavoidable randomness. Here **variance** means how much the model's predictions would change if it had been trained on a different sample of data. Geman, Bienenstock and Doursat set this out in 1992 as the **bias-variance trade-off**.

```study
{"who": "Geman, Bienenstock and Doursat", "year": "1992", "title": "Neural networks and the bias/variance dilemma. Neural Computation", "method": "A statistics and machine-learning paper that formalises how prediction error splits into bias and variance.", "sample": "None; a mathematical paper with no human participants.", "result": "Flexible models have low bias but high variance; rigid models the reverse. The best predictions come from balancing the two, and the balance depends on how much data there is.", "status": "not-tested", "statusNote": "A mathematical result, so replication does not apply in the usual sense.", "href": "https://doi.org/10.1162/neco.1992.4.1.1"}
```

- A **flexible** model fits past data closely, so its bias is low. But it also chases accidental quirks of that particular sample, so its variance is high. This is called **overfitting**.
- A **simple** model fits less closely, so it has more bias. But it barely changes from one sample to the next, so its variance is low.

With little data and a noisy world, the stable, biased model often predicts new cases better. Watch it happen.

```viz
bias-variance-overfitting
```

Drag the flexibility up from 0. Error on the ten training points (green) falls every time. Error on new points (red) falls at first, then shoots up. The very flexible curve is threading through every noisy point, including the noise. Click "Draw ten new points" at a high degree and see how wildly it changes: that is variance.

```check
{"id": "overfit", "q": "A model fits past data almost perfectly but predicts new cases badly. What is the most likely problem?", "options": ["Too much bias", "Too much variance: it has fitted the noise in the past data", "Too little data in the new cases"], "answer": 1, "explain": "Fitting the past perfectly is a warning sign when data are few and noisy. The model has learned quirks of that particular sample, which will not recur."}
```

This gives a precise sense in which a "biased" mind can make better inferences, as Gigerenzer and Brighton (2009) argued. Take-the-best and tallying ignore information and fit few or no weights. That is bias. But it buys stability, and when data are scarce, stability can be worth more.

Note what this does *not* say. It does not say all biases are good. It says bias is the price of stability, and in some environments the price is worth paying.

```myth
Myth: Simple rules beat complex ones everywhere.
Fact: They win when data are limited and the world is uncertain. With plenty of data from a stable environment, the flexible model's lower bias wins.
```

## When can you trust intuition?

All of this raises an obvious question. Expert intuition is a kind of fast, learned prediction. When should you trust it?

In 2009, Kahneman, from the heuristics-and-biases side, and Klein, a researcher who studies experts making decisions in real settings, wrote a joint paper. Its subtitle was "a failure to disagree".

```study
{"who": "Kahneman and Klein", "year": "2009", "title": "Conditions for intuitive expertise: a failure to disagree. American Psychologist", "method": "A joint conceptual paper by a heuristics-and-biases researcher and a researcher who studies naturalistic decision making. No new data.", "sample": "None; a conceptual paper.", "result": "Intuitive judgment is reliable only when the environment is predictable enough and the person has had the opportunity to learn its regularities. Subjective confidence is not a reliable indicator of accuracy.", "status": "not-tested", "statusNote": "A conceptual framework. The replication file lists the conditions themselves as mixed, with few direct tests.", "href": "https://doi.org/10.1037/a0016755"}
```

Their two conditions are worth memorising.

1. **A regular environment.** The world has to be predictable enough that there are patterns to learn.
2. **Practice with quick, clear feedback.** The person has to have had lots of chances to learn those patterns.

Chess, firefighting and nursing can meet both. Stock picking and long-range political forecasting generally do not: the environment is too irregular, and feedback is slow or murky.

And note the warning in the result. The feeling of certainty is not evidence. An expert in an irregular environment can feel just as sure as one in a regular environment.

```myth
Myth: When an experienced expert feels certain, they are probably right.
Fact: Confidence is trustworthy only in regular environments where the expert has had feedback-rich practice. Elsewhere, feeling sure and being right come apart.
```

## Where the two camps meet

This week began with a rival to the biases view. It ends with a fair amount of agreement.

Both camps accept that minds use simple rules and that those rules can err. The bias-variance view explains why simple rules can still be the better bet, and when. Kahneman and Klein agree on when intuition earns trust. What remains is a difference of emphasis: one side looks first for the errors, the other for the environments where the rules work.

The practical upshot is a short list of **decision hygiene** habits, which week 6 returns to:

- **Average independent judgments.** Get several people to judge separately before they talk, so their noise can cancel.
- **Use structure.** Checklists and scoring each factor separately before forming an overall impression cut down noise.
- **Check the environment before trusting a gut feeling.** Is it regular? Has the person had real feedback?

```note What researchers still argue about
**Spotting a regular environment.** Kahneman and Klein's conditions are clear in principle, but there is no agreed test for how regular an environment has to be.

**Human data or simulations?** Much of the bias-variance argument for human heuristics comes from computer simulations. How far it holds for real people's judgments is less well tested.

**How much noise can be removed?** Some variability between professionals may reflect useful differences in judgment. How much can be cut without losing that is an open question.
```
