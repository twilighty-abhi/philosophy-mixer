---
title: Scientific thinking: hypotheses, falsifiability and operational definitions
minutes: 35
summary: How a vague idea such as "stress makes people ill" becomes a claim that evidence could prove wrong, and why psychology has a special problem with weak theories that never quite fail.
---

"Stress makes people ill." You have probably heard it, and it sounds right. Now try to say exactly what it means. What counts as stress? What counts as ill? Ill within a day, or within ten years? And what result would make you say, "I was wrong"?

Until you can answer those questions, you do not yet have a scientific claim. You have a mood.

```check
{"id": "hook", "q": "Which of these versions of the claim could actually be shown wrong by a study?", "options": ["Stress can sometimes affect some people's health", "Everyone reacts to stress in their own way", "People given 5 minutes of a hard mental task will have a higher heart rate than people who rest"], "answer": 2, "explain": "Only the third names what happens to whom and what you would measure. If the task group's heart rate is not higher, the claim has failed. The first two fit any possible result, so no study could ever count against them."}
```

The first two sound wise. That is the trap. A claim that fits every outcome feels safe, but it tells you nothing, because it rules nothing out.

## Theory, hypothesis, prediction

Three words do most of the work in scientific thinking, and people often blur them.

A **theory** is an organised explanation of many observations. It is not "just a guess". A good theory explains a wide range of facts, and it also forbids some outcomes: it says what should *not* happen.

A **hypothesis** is a specific, testable statement that comes from a theory. If your theory is that the body's stress response wears down its defences, one hypothesis is that people under heavy stress catch more colds.

A **prediction** says what you should see in one particular study if the hypothesis is true. "In this study, the high-stress group will report more days with cold symptoms over eight weeks than the low-stress group."

Notice the narrowing. Theory is broad, hypothesis is narrower, prediction is a concrete result you could check on a spreadsheet.

Two kinds of reasoning move along that line. **Deduction** goes from the general to the specific: from theory to prediction. **Induction** goes from specific observations to a general claim: you notice that stressed friends seem to get ill more, and you wonder whether there is a pattern. Science keeps alternating between the two.

```myth
Myth: Scientists can prove a hypothesis is true.
Fact: Evidence supports a hypothesis or fails to support it. Strict proof belongs to mathematics. A hypothesis that has passed many tests is well supported, and the next test could still go against it.
```

## Falsifiability: what would change your mind?

The philosopher Karl Popper argued that what makes a claim scientific is that it could, in principle, be shown wrong. The word for this is **falsifiability**. Popper used it to separate science from things that only look like science, and psychoanalysis was one of his examples of a theory that could explain any outcome and so could not be tested. (You met that argument in the lesson on Freud.)

Compare two statements:

- "Some people are sometimes stressed." Nothing could ever count against this.
- "People given 5 minutes of a hard mental task will show a higher heart rate than a rest group." This can fail. Run the study; if heart rates are the same, the claim is in trouble.

The second statement is more useful precisely because it takes a risk.

Real science is messier than "one failed test and the theory is dead". When a prediction fails, scientists often question a measurement or a side assumption before they give up the main idea. Philosophers have argued at length about whether that is a weakness or simply how science works. Even so, the question "what result would change my mind?" is one of the healthiest habits you can carry through this course.

```myth
Myth: If nobody can disprove a claim, it is probably true.
Fact: A claim that cannot be disproved has not earned any credit. It survives every test only because it never takes one.
```

## Operational definitions

Words like "stress", "intelligence" and "loneliness" do not come with a measuring tape. To study them, you have to decide how you will measure or produce them in your study. That decision is an **operational definition**.

"Stress" might be operationalised as a score on a perceived stress questionnaire. Or as the amount of the hormone cortisol in a saliva sample after someone gives a speech to strangers. Both are reasonable. They are not the same thing, and they may give different answers.

So a result is never simply about "stress". It is about "stress as measured this way". When you read a headline about stress, the first useful question is: measured how?

```myth
Myth: Turning a concept into a number makes it fake.
Fact: Operationalising a concept makes it testable. The cost is that the measure is a narrower stand-in for the full idea, which is why good research often tries more than one operational definition.
```

## Variables and confounds

Once a claim is operational, you can name its parts.

The **independent variable** is what the researcher manipulates or compares: the hard task versus rest, music versus silence.

The **dependent variable** is the outcome that is measured: heart rate, a test score, days with a cold. It "depends" on the independent variable, if the hypothesis is right.

A **confound** is a third variable that changes along with the independent variable and could explain the result instead. If the stressed group in your study also sleeps less, then lack of sleep, not stress, might be what makes them ill. The next two lessons return to confounds in detail, because they are the main reason so many headlines get causes wrong.

Now practise. Pick a claim below and pin down its parts until all three are testable.

```viz
hypothesis-builder
```

## Strong inference: test rivals, not favourites

In 1964 the scientist J. R. Platt published a short essay called "Strong inference". His argument was that some fields move faster than others because of how they design studies. The fast ones do not just look for support for a favourite idea. They list several competing explanations and design a study whose result will knock some of them out.

```study
{"who": "Platt", "year": "1964", "title": "Strong inference. Science, 146(3642), 347-353", "method": "An essay, not an experiment. Platt argues that science advances faster when each study is designed to decide between several rival explanations, instead of collecting support for one favoured explanation.", "sample": "None. It is an argument about method.", "result": "Its subtitle sums it up: certain systematic methods of scientific thinking may produce much more rapid progress than others.", "status": "not-tested", "statusNote": "An influential argument about method, not a finding that can be replicated. The essay's text was not re-read for this course; its title, journal and subtitle were checked.", "href": "https://doi.org/10.1126/science.146.3642.347"}
```

For you as a reader, the takeaway is a question: when a study "supports" an idea, did it also rule out the obvious alternatives?

## Why weak theories survive in psychology

Psychology has a special difficulty here, and the psychologist P. E. Meehl made it famous in a 1967 paper. A word of caution first: no abstract or text of Meehl's paper could be checked for this course, so the summary below follows standard secondary accounts of it. Treat it as the usual reading of Meehl, not a quotation.

In physics, a theory often predicts a number. The better your measurement, the more precisely you can check whether the number matches. So more precise data make a theory *harder* to pass.

In much of psychology, the prediction is only that two groups will differ, or differ in a certain direction. The usual test asks whether the difference is bigger than zero. But almost any two groups of people differ at least a tiny bit on almost anything. With a big enough sample, that tiny difference shows up as "significant". So more data make a vague theory *easier* to pass, even if the theory's explanation is wrong.

That is the **methodological paradox** in Meehl's title: the same improvement, more data, works in opposite directions. The result is that weak, vague theories can pile up "support" without ever being at real risk.

Try it below. Leave the true difference tiny and slide the sample size up.

```viz
meehl-sample-size-paradox
```

```study
{"who": "Meehl", "year": "1967", "title": "Theory-testing in psychology and physics: a methodological paradox. Philosophy of Science, 34(2), 103-115", "method": "A conceptual argument comparing how theories are tested in physics and in psychology.", "sample": "None. It is an argument, not a study.", "result": "As usually summarised: in physics, more precise data make a theory harder to pass; in psychology, testing for any difference from zero means more data make a weak theory easier to pass.", "status": "not-tested", "statusNote": "There is nothing to replicate. The journal details were checked, but the summary of the argument comes from secondary accounts, not from the paper's text.", "href": "https://doi.org/10.1086/288135"}
```

```check
{"id": "meehl", "q": "A theory only predicts that men and women will differ on some score. A huge study of 100,000 people finds a tiny but significant difference. What does Meehl's argument say about this?", "options": ["The theory is now strongly confirmed", "It is weak support, because with a sample that big almost any tiny difference will be significant", "The result proves the theory is false"], "answer": 1, "explain": "With enough people, a tiny difference that exists for any number of reasons will pass a test against zero. The theory passed, but it was never at real risk. A theory that predicted the size of the difference would have taken a real chance."}
```

The fix Meehl's argument points to is theories that make precise, risky predictions: not just "there will be a difference", but how big, or in what pattern.

## Writing it down first

One modern habit aims at the same honesty from another angle. **Preregistration** means writing down your hypotheses, study design and analysis plan before you collect data, and storing that plan with a timestamp so it cannot be quietly changed.

```study
{"who": "Nosek and colleagues", "year": "2018", "title": "The preregistration revolution. PNAS, 115(11), 2600-2606", "method": "A perspective article, not an experiment. It argues for writing down research questions and the analysis plan before seeing the results.", "sample": "None.", "result": "The authors argue that mistaking postdiction (explaining a result after seeing it) for prediction reduces credibility, that hindsight bias makes the mistake hard to avoid, and that preregistration separates the two.", "status": "not-tested", "statusNote": "The argument is not something to replicate. Whether preregistration actually improves research quality is still being studied, and this course has not checked that evidence here.", "href": "https://doi.org/10.1073/pnas.1708274114"}
```

The key distinction is between **prediction**, said before the data, and **postdiction**, a story told after the data are in. Postdiction can feel just as convincing, because hindsight makes almost any result look obvious. Preregistration is not a complete cure, but it makes it clear which claims took a risk. Module 0's lessons on the replication crisis showed why that matters.

## Using this

When you meet a psychological claim, in this course or in a headline, run four quick questions:

1. **What exactly is being claimed?** Is it a broad theory, a hypothesis or a prediction about one study?
2. **Measured how?** What were the operational definitions of the key words?
3. **What would have counted against it?** If nothing, it is not yet science.
4. **Did it take a risk?** "There is a difference" is a small risk. "The difference will be this big, and not in this other group" is a large one.

```note What researchers still argue about
**Is falsifiability the right test of science?** Popper's criterion is still widely taught, but philosophers of science have argued about it for decades, including over how scientists defend theories when predictions fail. Module 11 returns to this debate.

**How can psychology build stronger theories?** Many researchers agree that theories which predict precise sizes or patterns would help. There is less agreement on how to get there in a field where so much is hard to measure.

**Does preregistration work?** Whether it improves the quality of results, and for which kinds of study, is still an open research question.
```
