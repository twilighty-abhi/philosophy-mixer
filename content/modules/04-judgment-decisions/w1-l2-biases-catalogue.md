---
title: "Biases catalogue: base rates, conjunctions, overconfidence, hindsight"
minutes: 40
summary: Four of the best documented errors in human judgment, how each one works, and what the replication record says about them. Along the way you will learn to solve probability puzzles by counting.
---

Linda is 31 years old, single, outspoken, and studied philosophy. Here are two statements about her.

(a) Linda is a bank teller.

(b) Linda is a bank teller and is active in the feminist movement.

Do not overthink it. Which seems more probable?

```check
{"id": "hook", "q": "Which statement is more probable?", "options": ["(a) Linda is a bank teller", "(b) Linda is a bank teller and is active in the feminist movement", "They are equally probable"], "answer": 0, "explain": "(a). Every feminist bank teller is also a bank teller, so (b) can never be more likely than (a). If you picked (b), you are in large company: in the original test, 85% of 142 university students did."}
```

If (b) felt right, that is the point. The description sounds like a feminist and not much like a bank teller, so the longer statement *fits* better. But fitting a story and being probable are different things.

This lesson is a short catalogue of four well studied errors: ignoring base rates, the conjunction fallacy, overconfidence, and hindsight bias. For each one you will see what it is, how strong the evidence is, and how to think more clearly.

## Base rates: how common is it to begin with?

A **base rate** is how common something is in the relevant population before you look at the details of the specific case. **Base-rate neglect** is letting vivid details of the case override that background frequency.

The standard teaching example is the **cab problem**. In a city, 85% of cabs are green and 15% are blue. A witness saw a cab and says it was blue. The witness gets colours right 80% of the time.

What is the chance the cab really was blue?

The tempting answer is 80%, the witness's accuracy. That answer ignores the fact that blue cabs are rare. The trick to getting it right is to stop thinking about one cab and start counting.

Imagine 100 cabs. 15 are blue. The witness correctly calls 80% of those blue: that is 12. The other 85 are green. The witness wrongly calls 20% of those blue: that is 17. So the witness says "blue" 29 times, and is right only 12 of those times.

12 out of 29 is about 41%. The witness is more likely wrong than right.

It helps to see why. There are two ways to end up with a "blue" call. Either the cab really was blue and the witness was right, or the cab was green and the witness was wrong. The witness is wrong only one time in five, but there are so many more green cabs that those rare mistakes add up to more calls than the correct ones. The testimony still counts for something: it lifts the chance of blue from 15% to about 41%. It just does not lift it to 80%.

If you prefer a formula, the same calculation is 0.15 × 0.8 divided by (0.15 × 0.8 + 0.85 × 0.2), which is 0.12 divided by 0.29. Counting gets you there with less effort.

```viz
base-rate-cab-icons
```

Try making blue cabs rarer, or the witness less reliable, and watch how fast the answer falls. The rarer the thing you are looking for, the more of your "positive" calls are false alarms. You will meet exactly this pattern again in week 5, with medical screening tests.

```study
{"who": "Kahneman and Tversky", "year": "1973", "title": "On the psychology of prediction. Psychological Review", "method": "People predicted someone's profession from a short personality sketch, with information about how common each profession was.", "sample": "Groups of students; the brief gives no sample size.", "result": "Predictions followed how well the sketch matched each profession and largely ignored the prior probabilities.", "status": "disputed", "statusNote": "The direction replicates in word problems like this one, but how large the neglect is depends heavily on how the information is presented. It shrinks when numbers are given as counts (Barbey and Sloman 2007, a review).", "href": "https://doi.org/10.1037/h0034747"}
```

```myth
Myth: Base-rate neglect means people never use base rates.
Fact: People do use them in some formats. The neglect is strongest in classic word problems with percentages and shrinks when the same information is given as counts, the way you just worked the cab problem.
```

## The conjunction fallacy

Now back to Linda. Choosing (b) is called the **conjunction fallacy**: judging that two things together are more probable than one of them alone.

The rule it breaks is one of the simplest in probability. The chance of "A and B" can never be bigger than the chance of A on its own, because every case of "A and B" is also a case of A. Feminist bank tellers are a subset of bank tellers.

Tversky and Kahneman's explanation was representativeness, the shortcut from lesson w1-l1. People judge which statement better *resembles* the description, and "feminist bank teller" resembles Linda more than "bank teller" does.

```study
{"who": "Tversky and Kahneman", "year": "1983", "title": "Extensional versus intuitive reasoning: the conjunction fallacy in probability judgment. Psychological Review", "method": "Linda-type problems given to student and general samples. In the direct test, people chose which of two statements about Linda was more probable.", "sample": "142 undergraduates at the University of British Columbia in the direct test. A separate group of 88 undergraduates ranked statements by how much Linda resembled them.", "result": "85% chose the conjunction. Reversing the order of the two statements made no difference. In the resemblance group, 85% gave the order that representativeness predicts.", "status": "disputed", "statusNote": "The error is easy to produce in the classic wording. What it shows about reasoning is disputed: a 2021 replication of a later adversarial collaboration found it shrinking or disappearing under some conditions.", "href": "https://doi.org/10.1037/0033-295X.90.4.293"}
```

Here is the catch. In everyday conversation, "probable" often means something like "plausible" or "fits the facts". Hertwig and Gigerenzer (1999) showed that many people read the question that way, not in the mathematical sense. When the question is asked in counts ("Of 100 people like Linda, how many are...?"), the error drops sharply.

Try both versions here.

```viz
linda-conjunction-demo
```

Counting works because it makes the set relationship visible. You can see one group sitting inside the other.

```myth
Myth: The conjunction fallacy proves that people cannot reason about probability.
Fact: It shows a systematic slip under one kind of wording. With frequency wording the error shrinks a lot, so the format of the question matters as much as the reasoner.
```

```check
{"id": "conjunction", "q": "A forecaster says: \"There is a 20% chance of a recession next year, and a 30% chance of a recession caused by an oil shock.\" What is wrong?", "options": ["Nothing, oil shocks are a common cause of recessions", "A recession caused by an oil shock is a kind of recession, so it cannot be more likely than a recession", "The numbers should add up to 100%"], "answer": 1, "explain": "This is a conjunction fallacy. \"Recession and oil shock\" is a subset of \"recession\", so its probability cannot exceed 20%. Adding a vivid cause makes a story more convincing and less probable."}
```

## Overconfidence is three things

People talk about overconfidence as if it were one trait. Moore and Healy (2008) argued that the word covers three separate things:

- **Overestimation**: thinking you did better than you did. "I'm sure I got 8 out of 10" when you got 5.
- **Overplacement**: thinking you are better than other people. "I'm a better driver than most."
- **Overprecision**: being too sure that you know the truth, which shows up as confidence ranges that are too narrow. "The project will take between 9 and 10 weeks," when it could easily take 6 or 16.

You can test the third one on yourself. Pick ten quantities you do not know exactly, such as the length of a river or the year a building was finished, and for each give a range you are 90% sure contains the true value. If your ranges are well judged, about nine of the ten should catch the truth.

The distinction matters because the three behave differently. Overprecision is the most persistent of the three. Overplacement can even flip: on hard tasks, people tend to overestimate their own score but believe they did *worse* than others.

```study
{"who": "Moore and Healy", "year": "2008", "title": "The trouble with overconfidence. Psychological Review", "method": "A theory paper that separates overestimation, overplacement and overprecision and offers one explanation for when each appears.", "sample": "A theoretical paper; it explains patterns from many earlier studies.", "result": "On hard tasks, people overestimate their own performance but believe they are worse than others. Overplacement is therefore not universal.", "status": "not-tested", "statusNote": "As a theory it has not been tested in a replication project. The patterns it explains are widely observed.", "href": "https://doi.org/10.1037/0033-295X.115.2.502"}
```

```myth
Myth: Overconfident people are just arrogant.
Fact: Overprecision is shown by people of all kinds. It is partly a feature of how we express uncertainty, not a personality flaw of a few.
```

## Hindsight bias: "I knew it all along"

**Hindsight bias** is the feeling, once you know how something turned out, that you could have predicted it. People also misremember what they predicted beforehand, shifting it towards the actual outcome.

```study
{"who": "Fischhoff", "year": "1975", "title": "Hindsight is not equal to foresight. Journal of Experimental Psychology: Human Perception and Performance", "method": "Some people were told which outcome of an event had happened and others were not. Both groups rated how likely the outcomes were.", "sample": "Groups of students; the brief gives no sample size.", "result": "People who were told an outcome gave it a higher probability than people who were not told.", "status": "replicated", "statusNote": "Yes. A review of the hindsight literature (Roese and Vohs 2012) describes it as robust, with several sources. A replication database lists one success and two failures, and a large replication succeeded.", "href": "https://doi.org/10.1037/0096-1523.1.3.288"}
```

Hindsight bias is more than a memory slip. It also changes how plausible the outcome seems, even when your memory of your forecast is intact. The past starts to look as if it could only have gone one way.

That is why it is so damaging to learning. If every outcome looks obvious afterwards, you never notice how uncertain your judgment really was, and you cannot tell a good decision with bad luck from a bad decision.

## Using the catalogue

Each of these errors has a matching habit.

- **Before judging a case, ask for the base rate.** How common is this in general? Then count, as with the 100 cabs.
- **Be suspicious of detail.** Every extra detail in a story makes it more convincing and, logically, less probable.
- **Widen your ranges.** If you give a range you are "90% sure" of, it should contain the truth about 9 times in 10. For most people it does not.
- **Write forecasts down.** It is the only reliable defence against misremembering them. Considering reasons the outcome could have been different also helps somewhat; simple warnings do little.

These are descriptions of how judgment departs from the rules of probability. Whether they show that people reason *badly* is a separate question, and it is the subject of the next lesson.

```note What researchers still argue about
**Error or misunderstanding?** Is the conjunction fallacy a real failure of reasoning, or a sensible reading of an ambiguous question? Both camps agree the error is real in some versions and shrinks in others.

**Lab and life.** How much of the overconfidence seen in laboratory tasks shows up in real forecasts is still open. Lesson w6-l3 returns to this with forecasting tournaments.

**Can hindsight be undone?** Warnings do little. Considering how things might have turned out differently helps somewhat, according to Roese and Vohs (2012), but no method removes the bias.
```
