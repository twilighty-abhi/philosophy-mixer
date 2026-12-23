---
title: Are the biases real? The critics
minutes: 35
summary: In the 1990s a fierce debate broke out over whether the "biases" of the last two lessons show bad reasoning or badly posed questions. This lesson sets out both sides, and the surprising amount they agree on.
---

Nobody hesitates over "which is bigger, 1 in 20 or 5%?" They are the same number written two ways.

Now take a problem about a medical test, the kind you will see in a moment. Written in percentages, most people get it badly wrong. Written as counts of people ("out of 1,000..."), many more get it right. The maths is identical.

```check
{"id": "hook", "q": "If people fail a probability problem written one way but solve the identical problem written another way, what is the fairest conclusion?", "options": ["People are irrational about probability", "The first wording was a bad question, so there was never any error", "It is not yet clear: it depends on which wording is the fair test of reasoning"], "answer": 2, "explain": "This is the heart of the debate in this lesson. One side says the error is real and the wording only hides or reveals it. The other says the original wording did not fit how minds handle uncertainty. Both agree that the format changes the answers."}
```

## How the programme judges a "bias"

The heuristics-and-biases programme you met in the last two lessons works in a particular way. It takes a **norm**, a standard of correct reasoning, usually probability theory or logic. It sets people a problem that has a correct answer by that standard. Then it counts departures from that answer as **biases**.

Take the cab problem from the last lesson. The norm there is a rule of probability called Bayes' rule, which says how to combine the base rate (15% of cabs are blue) with the witness's accuracy (80%). By that rule the answer is about 41%. An answer of 80% counts as base-rate neglect. In the Linda problem the norm is the conjunction rule: "bank teller and feminist" cannot be more probable than "bank teller".

That method is clean and powerful. It is also open to two obvious challenges. Is the norm the right one for the task? And is the problem a fair test of how people reason in the world?

The most sustained version of those challenges came from the psychologist Gigerenzer and his colleagues.

## Gigerenzer's three objections

Gigerenzer's critique, set out in 1991 and sharpened in 1996, has three parts.

**1. Narrow norms.** A single formal rule is applied to a task without asking whether it fits. In the Linda problem, for example, the "correct" answer assumes "probable" means mathematical probability. As you saw in lesson w1-l2, many people read it in its everyday sense, closer to "plausible".

**2. Vague heuristics.** Labels like "representativeness" and "availability" can be used to explain almost any result after the fact. If people overweight similarity, that is representativeness; if they underweight it, some other heuristic can be named. An idea that can explain anything is hard to test.

**3. Format.** Much of the evidence uses probabilities about single events: "What is the chance that *this* woman has the condition?" Gigerenzer argued that errors shrink when the same information comes as frequencies: "how many out of 100?"

```study
{"who": "Gigerenzer", "year": "1991", "title": "How to make cognitive illusions disappear: beyond heuristics and biases. European Review of Social Psychology", "method": "A review of experiments where the format of a question was changed from single-event probabilities to frequencies.", "sample": "A review of earlier studies, so there is no single sample.", "result": "Frequency formats reduced overconfidence and conjunction errors in the studies reviewed.", "status": "mixed", "statusNote": "Frequency formats consistently help with Bayesian problems (a 2017 meta-analysis of 35 articles agrees), but some conjunction and overconfidence effects persist.", "href": "https://doi.org/10.1080/14792779143000033"}
```

Here is what the format point feels like from the inside. Answer the problem in percentages first, then switch to natural frequencies and answer again.

```viz
probability-format-toggle
```

**Natural frequencies** are counts like "8 out of 1,000", taken from one starting group, instead of conditional percentages like "80% of those who have it". With counts, the people who test positive are all in front of you, and the answer is a matter of counting them. In the example above, 8 people with the condition test positive and 99 without it do too. So of the 107 positives, only 8 have the condition. The percentage version asks you to do the same sum in your head, with three percentages to juggle and no obvious place to start.

## The evolutionary argument

Cosmides and Tooby took the format point further. They gave people a Bayesian problem (one where you must combine a base rate with new evidence) in natural frequencies, and correct answers rose dramatically.

Their explanation was evolutionary. For most of human history, they argued, people met information as counts of events they experienced, not as single-event probabilities, so the mind evolved to handle counts.

```study
{"who": "Cosmides and Tooby", "year": "1996", "title": "Are humans good intuitive statisticians after all? Cognition", "method": "Versions of a Bayesian medical problem were given in single-event probability format or in natural frequency format.", "sample": "Not recorded here: the exact sample sizes and percentages could not be confirmed for this course.", "result": "The frequency versions dramatically raised the share of correct Bayesian answers.", "status": "replicated", "statusNote": "The direction of the effect has replicated. The evolutionary explanation is disputed: a \"nested sets\" account, that counts simply make the groups and subgroups visible, explains the result too.", "href": "https://doi.org/10.1016/0010-0277(95)00664-8"}
```

Notice the two layers here. That frequencies help is well established. *Why* they help is still argued about.

## The reply

Kahneman and Tversky answered in 1996 in a paper titled "On the reality of cognitive illusions". Their main points:

- The critique misrepresented their position.
- The main errors, such as the conjunction fallacy, survive many changes of wording.
- Frequency formats do not make every error vanish. Judgments of frequency are also open to large, systematic biases.
- The heuristics were meant as hypotheses about mental processes, and they were tested, not just used as labels.

Gigerenzer replied in the same issue of the journal, restating the narrow-norms and vague-heuristics charges.

```study
{"who": "Kahneman and Tversky", "year": "1996", "title": "On the reality of cognitive illusions. Psychological Review", "method": "A theoretical reply to Gigerenzer's critique, not a new experiment.", "sample": "None; an argument paper.", "result": "Argues that the critique misrepresents their position, and that judgments of frequency, not only of single-event probabilities, also show large systematic biases.", "status": "not-tested", "statusNote": "An argument paper, so there is nothing to replicate directly. Gigerenzer's reply in the same year is also an argument paper.", "href": "https://doi.org/10.1037/0033-295X.103.3.582"}
```

```myth
Myth: Frequency formats make all the biases disappear.
Fact: They help a lot with Bayesian problems, the kind where you combine a base rate with evidence. They do not remove anchoring or hindsight bias.
```

```check
{"id": "reply", "q": "Which of these did Kahneman and Tversky argue in their 1996 reply?", "options": ["That heuristics are never used in real life", "That judgments of frequency are also open to large systematic biases", "That Gigerenzer was right and the biases vanish with frequencies"], "answer": 1, "explain": "Their reply argued that the errors are real and are not limited to single-event probabilities. They did not concede that frequency formats remove them."}
```

## Lab errors and real decisions

There is a second, quieter question underneath the debate. Suppose a bias is real on a questionnaire. Does it follow that people make bad decisions in their lives?

Not necessarily. Whether a lab finding holds in real conditions is called **ecological validity**. A one-off questionnaire is unusual in several ways. You get no feedback. You cannot repeat the decision and learn. The cues may be unlike those in your daily life, where similarity or ease of recall may track the truth well.

Real settings can differ on all of those points. Where cues are reliable, feedback is quick and decisions repeat, a shortcut that fails on paper may do perfectly well. Where none of that holds, the lab error may be a fair warning. For most biases, the evidence linking lab errors to real-world mistakes is thin. Week 3 takes up the strongest version of this argument.

```myth
Myth: If a bias appears in the lab, it must appear in real life.
Fact: Real settings have feedback, repetition and different cues. Some lab errors carry over and some may not, and for most biases this has not been well tested.
```

## What both sides agree on

The debate is often told as "Kahneman says people are irrational, Gigerenzer says they are rational". That is wrong. Try sorting the positions yourself.

```viz
biases-debate-sorter
```

Strip away the heat and a lot of common ground remains:

- People use heuristics.
- Intuitive judgment is often good but fallible.
- How a problem is presented changes the answers.
- People are sometimes poor with explicit probabilities.

The real disagreements are about how much the errors matter, and which theory explains them. Even the critique itself has critics: the philosopher Vranas (2000) argued that parts of Gigerenzer's normative case are mistaken. This is a live argument, not a story with one hero.

The debate also produced something practical. The frequency effect has become a tool in its own right: in week 5 you will see it used to teach doctors how to read screening tests.

For you as a learner, the practical lesson is double. From the biases side: your intuitions can be systematically wrong, so check them on important probability questions. From the critics' side: when a problem confuses you, rewrite it as counts of people or events before you decide you cannot reason about it.

```note What researchers still argue about
**Which norm for which task?** Bayes' rule, logic, expected value, or a standard based on how well a rule works in its environment? Philosophers of decision still disagree.

**How to judge a heuristic.** Gigerenzer wants precise process models that can be tested. Kahneman's approach judged heuristics by the errors they predict. The two camps value different kinds of evidence.

**Lab to life.** How well lab errors predict real-world mistakes is still poorly known for most biases.
```
