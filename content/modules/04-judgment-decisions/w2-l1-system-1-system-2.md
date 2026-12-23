---
title: System 1 and System 2, and why the labels are contested
minutes: 40
summary: The popular idea that you have a fast, intuitive mind and a slow, careful one, where it came from, what the evidence supports, and why many researchers now think "two systems" is the wrong picture.
---

A bat and a ball cost $1.10 together. The bat costs $1 more than the ball. How much is the ball?

Answer before you read on. Notice what happens in your head as you do.

```check
{"id": "hook", "q": "How much is the ball?", "options": ["10 cents", "5 cents", "It cannot be worked out"], "answer": 1, "explain": "5 cents. If the ball were 10 cents, the bat would cost $1.10 and the total would be $1.20. With a 5-cent ball, the bat is $1.05 and the total is $1.10. If 10 cents came to mind first, you have just met the subject of this lesson."}
```

For most people, "10 cents" arrives instantly. It feels right. It even feels obvious. And it is wrong. Where did that confident answer come from, and why did you have to work to get past it, if you did?

## Two kinds of thinking

**Dual-process theories** say that thinking involves two kinds of operation. Some are fast, automatic and take little effort. Others are slow, deliberate and effortful.

The popular names for them are **System 1** (fast) and **System 2** (slow). The labels come from Stanovich and West (2000), and Kahneman's 2011 book *Thinking, Fast and Slow* made them famous.

On this picture, "10 cents" is System 1 at work. You see $1.10 and $1, and the difference jumps out. Getting to 5 cents needs System 2: you hold the relationship "the bat costs $1 *more than* the ball" in mind and check the answer against it.

## The default-interventionist model

The most influential version of the idea is called **default-interventionist**. The name describes the order of events:

1. System 1 supplies a **default** answer, fast.
2. System 2 may check it and **intervene** to override it.
3. But System 2 is lazy. Checking takes effort, so often it does not happen, and the default goes out unchanged.

This neatly explains why so many of the biases in week 1 are easy to fall into and hard to see. The quick answer comes first and feels like the truth.

## Measuring the urge to check

In 2005, Frederick turned the bat-and-ball puzzle into a short test. The **Cognitive Reflection Test (CRT)** is three puzzles, each with an intuitive answer that is wrong. Your score is a measure of how often you stop and check an answer that pops into your head.

```study
{"who": "Frederick", "year": "2005", "title": "Cognitive reflection and decision making. Journal of Economic Perspectives", "method": "Introduced a three-item test, the Cognitive Reflection Test, in which each item has a tempting wrong answer.", "sample": "The sample sizes could not be confirmed for this course.", "result": "Introduced the test and related scores to other decisions. Secondary summaries report that low scorers were more impatient and more risk averse; this was not checked against the paper.", "status": "replicated", "statusNote": "The test is widely used and behaves consistently. One caution: so many people have now seen the items that familiarity inflates scores in online samples.", "href": "https://doi.org/10.1257/089533005775196732"}
```

The CRT turned out to matter. Toplak, West and Stanovich (2011) found that CRT scores predicted performance on many heuristics-and-biases tasks, over and above measures of intelligence. Earlier, Stanovich and West (2000) had found that people who give the correct answers on these tasks tend to score higher on cognitive ability and on measures of thinking style. That suggests the errors are not just random noise: some people systematically check more than others.

## Try the two-response method

Researchers have found a clever way to look inside the process. You answer each puzzle twice: first under time pressure, then with all the time you want. Comparing the two shows whether a correct final answer came from overriding a wrong first guess.

```viz
dual-process-two-response
```

Look at the pattern in your own results. If the default-interventionist model is right, most of your correct final answers should be "wrong then corrected": a tempting answer first, then a slow override. If instead you were often right on the quick answer too, then something fast was already doing the reasoning. Four puzzles answered by one person prove nothing, of course. But keep your own pattern in mind as you read the next section, because researchers who ran this method on many people found something surprising.

## Why the labels are contested

So far the story is tidy. Here is where it gets complicated. Many researchers now think the "two systems" picture is misleading, for at least four reasons.

**1. There are not two systems, only two types of process.** Evans and Stanovich (2013), two of the theory's main architects, argued that the "systems" language suggests two separate machines in the head. They prefer **Type 1 and Type 2 processes**. Type 1 processes are **autonomous**: they run without needing **working memory**, the small mental workspace where you hold and manipulate things. Type 2 processes need working memory and let you think about hypothetical situations. Features like "fast", "unconscious" and "error-prone" are *typical* of Type 1, but they are not what defines it.

```myth
Myth: System 1 and System 2 are two parts of the brain.
Fact: They are descriptions of styles of processing, not two anatomical systems. Even the theory's own architects now prefer to speak of two types of process.
```

**2. The features do not go together.** If Type 1 is a bundle of features (fast, unintentional, uncontrollable, unconscious), the features should travel together. Melnikoff and Bargh (2018) argued that they do not. A process can be fast but intentional, for example. Their paper calls the dual-process typology "a convenient and seductive myth". A group of dual-process researchers (Pennycook, De Neys, Evans, Stanovich and Thompson) replied in defence of a revised version, so this is an open dispute.

**3. Intuition can be logical.** De Neys (2012) found that even when people give the wrong intuitive answer, they often show signs of having noticed the conflict: they are less confident, and they take longer. Something fast seems to be sensitive to the logic, not just to the lure.

**4. Correct answers often come first.** Using the two-response method you just tried, Bago and De Neys (2017) found that many people who ended up correct had already given the correct answer as their quick first response. That does not fit the idea that a correct answer always needs slow System 2 to override a wrong default.

```study
{"who": "Bago and De Neys", "year": "2017", "title": "Fast logic? Examining the time course assumption of dual process theory. Cognition", "method": "Four experiments using the two-response method: a quick answer under time pressure, then a considered answer.", "sample": "The brief does not record the sample sizes.", "result": "Correct logical responses were frequently given as the first, immediate response, not only after deliberation.", "status": "not-tested", "statusNote": "No independent replication project was found. The finding challenges the default-interventionist order of events.", "href": "https://doi.org/10.1016/j.cognition.2016.10.014"}
```

```check
{"id": "critique", "q": "Which finding is hardest to fit with the strict default-interventionist model?", "options": ["Many people give the wrong answer to the bat-and-ball puzzle", "Many people who end up correct were already correct on their quick first answer", "CRT scores predict performance on other bias tasks"], "answer": 1, "explain": "The model says correct answers mostly come from slow deliberation overriding a fast wrong default. If the correct answer often arrives first, fast processing must sometimes be doing the logic itself."}
```

## Popular claims that did not replicate

The two-systems picture inspired many striking experiments. Two well-known ones failed when tested at scale.

The first claimed that a hard-to-read font makes people think harder, because difficulty switches on analytic thinking.

```study
{"who": "Alter and colleagues; replication in Many Labs 2", "year": "2007; 2018", "title": "Overcoming intuition: metacognitive difficulty activates analytic reasoning. Journal of Experimental Psychology: General (Study 4)", "method": "People solved syllogisms (short logic problems with two premises and a conclusion) printed in either a hard-to-read or an easy-to-read font.", "sample": "Original: 41 participants. Many Labs 2: 6,935 participants.", "result": "Original: 64% correct in the hard font against 42% in the easy font (d = 0.64, 95% confidence interval 0.004 to 1.27, p = .051). Replication: no difference; the effect was about 0.03 of a standard deviation, slightly in the wrong direction.", "status": "failed", "statusNote": "Failed in a large preregistered replication. Note that even the original result sat right at the edge of statistical significance.", "href": "https://doi.org/10.1177/2515245918810225"}
```

The second claimed that people who decide fast and intuitively are more cooperative.

```study
{"who": "Bouwmeester and colleagues", "year": "2017", "title": "Registered Replication Report: Rand, Greene and Nowak (2012). Perspectives on Psychological Science", "method": "Tested the claim that deciding fast and intuitively makes people contribute more in a cooperation task.", "sample": "21 preregistered replications in different labs.", "result": "The difference in contributions was -0.37 percentage points, against 8.6 percentage points in the original study.", "status": "failed", "statusNote": "Failed. The original effect was not found across 21 labs.", "href": "https://doi.org/10.1177/1745691617693624"}
```

Neither failure disproves dual-process theory as a whole. They do show how easily a vivid framework can generate findings that look more solid than they are.

## What survives

After all this, what is left?

- There is a real difference between thinking that needs working memory and thinking that does not. This is the core that Evans and Stanovich defend.
- Quick answers can be confidently wrong, and people differ in how often they check them. The CRT captures something real.
- But the neat bundle of "fast, unconscious, automatic, error-prone" against "slow, conscious, controlled, correct" does not hold together well.

```myth
Myth: System 1 is bad and System 2 is good.
Fact: Intuition is often right, and deliberate analysis can go wrong. Week 3 looks at when intuition can be trusted.
```

Used carefully, "System 1" and "System 2" are handy shorthand for a quick answer and a checked one. The practical habit is simple: when an answer arrives instantly on a question that matters, ask what it would take to check it. Just do not mistake the shorthand for a map of the brain.

```note What researchers still argue about
**Two types, a continuum, or many?** Some researchers defend two types of process, others see a smooth continuum, and others think there are many kinds of process that do not sort into two.

**Is intuition ever logical?** The conflict-detection and two-response findings suggest it can be, but what that fast "logic" consists of is unclear.

**What the CRT measures.** Reflection, numeracy, or simply having seen the puzzles before?

**Can the theory be tested?** Because dual-process accounts are flexible, critics ask what result could ever count against them.
```
