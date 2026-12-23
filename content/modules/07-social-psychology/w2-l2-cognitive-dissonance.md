---
title: Cognitive dissonance
minutes: 40
summary: Why doing something that clashes with what you believe can change the belief, what the famous $1 and $20 experiment found, and how a 39-lab test and a statistical critique have changed what we can claim.
---

You signed up for an expensive gym. The equipment is tired, the changing rooms are cold, and it is a twenty-minute drive away. A friend asks how it is going.

You hear yourself say: "Honestly, it's great. The drive gives me time to think."

Did the gym get better, or did your opinion of it shift to match what you had already spent?

```check
{"id": "hook", "q": "People were paid either $1 or $20 to tell someone a boring task was fun. Afterwards, which group rated the task as more enjoyable?", "options": ["The $20 group, because they were happier with the payment", "The $1 group", "Both the same, because the task was identical"], "answer": 1, "explain": "The $1 group. On dissonance theory, $20 was a good enough reason to tell a small lie, so there was nothing to explain away. $1 was not, so people eased the clash by deciding the task was not so bad."}
```

## The idea

In 1957 the psychologist Leon Festinger proposed a theory that is still one of the best known in social psychology.

A **cognition** here means any piece of knowledge you hold: a belief, an attitude, or simply awareness of something you did. **Cognitive dissonance** is the uncomfortable tension you feel when two of these clash. "I am a sensible person with money" clashes with "I just paid a lot for a bad gym."

Festinger's key claim was that this tension is motivating. People want to reduce it.

There are several ways to do that:

- **Change the behaviour.** Cancel the membership.
- **Change the belief.** Decide the gym is actually good.
- **Add a justifying thought.** "The drive gives me time to think."
- **Make the issue seem unimportant.** "It's only money."

The surprising prediction is about the second one. When the behaviour is already done and cannot be undone, people often change the belief to fit.

## The $1 and $20 experiment

In 1959 Festinger and his colleague Carlsmith turned this into an experiment. Male Stanford students did a deliberately dull task. Then each was asked to tell the next participant that the task had been fun. Some were paid $1 for this. Others were paid $20. A control group told no lie.

Later, all of them rated how enjoyable the task had really been.

Make a prediction, then see what happened.

```viz
dissonance-dollar-ratings
```

The $1 group rated the task at +1.35, the $20 group at -0.05, and the control group at -0.45, on a scale where 0 was neutral. The $1 group differed significantly from both other groups. The $20 group did not differ significantly from control.

This is the idea of **insufficient justification**. Twenty dollars was plenty of reason to tell a small lie, so the $20 group felt no need to explain it away. One dollar was not enough. To ease the clash between "I said it was fun" and "it was dull", the $1 group shifted their view of the task.

```study
{"who": "Festinger and Carlsmith", "year": "1959", "title": "Cognitive consequences of forced compliance. Journal of Abnormal and Social Psychology, 58(2), 203-210", "method": "After a dull task, participants were paid $1 or $20 to tell the next person it was enjoyable; a control group told no lie. All then rated the task.", "sample": "71 male Stanford introductory psychology students; 11 were discarded (for example for suspicion or for telling the next person the truth), leaving 60.", "result": "Enjoyment ratings: $1 group +1.35, $20 group -0.05, control -0.45. The $1 group differed significantly from control and from the $20 group.", "status": "mixed", "statusNote": "The exact $1 and $20 design has not been retested at scale. A 39-lab test of a related design found part of the effect but not the key choice effect (see below).", "href": "https://doi.org/10.1037/h0041593"}
```

Notice the size of the study. Sixty people, split three ways. If the groups were equal, that is about twenty per group, which is a small base for one of psychology's most famous findings.

## The big modern test

In 2024 a team led by Vaidis published a **Registered Replication Report**: a large repeat of a study, with the method and analysis fixed and published before any data were collected, run across many labs at once.

They did not repeat the $1 and $20 study. They repeated a related, later design in which people write an essay arguing against their own view. The key manipulation was **perceived choice**: some people were made to feel they had freely chosen to write it (high choice), others that they had been told to (low choice). Dissonance theory predicts more attitude change with high choice, because then you cannot blame anyone else.

```study
{"who": "Vaidis and colleagues", "year": "2024", "title": "A multilab replication of the induced-compliance paradigm of cognitive dissonance. Advances in Methods and Practices in Psychological Science, 7(1)", "method": "A pre-registered replication of a later induced-compliance design (Croyle and Cooper, experiment 1), not the $1 and $20 design. People wrote an essay against their own view under high or low perceived choice, or wrote a neutral essay.", "sample": "4,898 participants in 39 labs across 19 countries.", "result": "High versus low choice made no significant difference to attitudes. Writing a counter-attitudinal essay did shift attitudes compared with writing a neutral essay.", "status": "mixed", "statusNote": "Part of the classic picture held (writing against your view shifts attitudes) and part did not (the choice effect that the theory specifically predicts).", "href": "https://doi.org/10.1177/25152459231213375"}
```

That result is awkward for the theory. Writing against your own view did move people's attitudes. But the extra push that dissonance theory says should come from free choice did not appear.

```myth
Myth: The $1 and $20 experiment is one of the most solid results in psychology.
Fact: It had 60 analysed participants. The largest modern test, of a related design with 4,898 people, found attitude change from writing a counter-attitudinal essay but no effect of perceived choice, the ingredient the theory says matters.
```

## Suffering to belong

Dissonance theory also predicts **effort justification**: valuing something more because you suffered to get it. If you went through a lot, believing it was worthless would clash with that.

In 1959 Aronson and Mills tested this with women who wanted to join a discussion group. Some went through an embarrassing initiation first; others a mild one. The group itself was dull. Those with the severe initiation liked it more.

```study
{"who": "Aronson and Mills", "year": "1959", "title": "The effect of severity of initiation on liking for a group. Journal of Abnormal and Social Psychology, 59(2), 177-181", "method": "Women underwent a severe (embarrassing) or mild initiation before joining a deliberately dull discussion group, then rated the group.", "sample": "63 women, according to a British Psychological Society article. Numbers per condition were not confirmed.", "result": "Those with the severe initiation liked the group more.", "status": "mixed", "statusNote": "According to the same secondary article, a 1966 study using electric shocks found the same direction, but a later attempt using subtraction tasks reportedly failed.", "href": "https://doi.org/10.1037/h0047195"}
```

```check
{"id": "effort", "q": "Which everyday pattern is closest to effort justification?", "options": ["Liking a club more after a gruelling selection process", "Choosing a cheaper brand because it is on offer", "Believing a friend because they seem honest"], "answer": 0, "explain": "Effort justification is valuing something more because of what it cost you to get it. A gruelling selection process is the club equivalent of Aronson and Mills's severe initiation."}
```

## Choosing, and a statistical trap

A third prediction concerns choices. After you choose between two things you liked about equally, dissonance theory says you will come to like the chosen one more and the rejected one less. This is called **spreading of alternatives**, and the standard way to test it is the **free-choice paradigm**: rate items, choose between two that were rated about the same, then rate again.

In 2010 the researchers Chen and Risen pointed out a flaw in the design itself.

The problem is that the choice is not random. It *reveals* which item the person really preferred, even if the first ratings looked equal. First ratings are partly noise, so two items can look tied when one is truly liked more. When the person rates again, the new ratings drift towards their true preferences. The chosen item seems to go up and the rejected one down, with no change of mind at all.

See it happen in the model below. Leave "real attitude change" at zero and raise the noise.

```viz
dissonance-free-choice-artifact
```

```study
{"who": "Chen and Risen", "year": "2010", "title": "How choice affects and reflects preferences: Revisiting the free-choice paradigm. Journal of Personality and Social Psychology, 99(4), 573-594", "method": "A methodological critique of the free-choice paradigm, showing how its standard design can produce results without any attitude change.", "sample": "Not applicable for the critique itself.", "result": "Spreading of alternatives can appear even if attitudes do not change, because choices reflect pre-existing preferences that the first ratings measured imperfectly.", "status": "disputed", "statusNote": "The critique puts the classic free-choice effect in doubt. Studies using the standard design cannot, on their own, show that choosing changed preferences.", "href": "https://doi.org/10.1037/a0020217"}
```

## A rival explanation: watching yourself

In 1967 Daryl Bem offered a different account, **self-perception theory**. On this view there is no uncomfortable tension at all. People simply infer their own attitudes by watching what they do, the way an outside observer would.

Run the $1 study through Bem's eyes. "I said the task was fun, and I only got a dollar for it, so I must have thought it was fairly fun." No discomfort needed.

A common view is that both processes happen: self-perception when attitudes are weak or unclear, dissonance when behaviour clashes with a strong attitude. That resolution was not checked against the primary studies for this course, so hold it loosely.

```myth
Myth: The debate between dissonance and self-perception was settled in Festinger's favour.
Fact: It was never cleanly settled. Both accounts can explain many of the classic results, and both probably operate in different situations.
```

## Using it

Dissonance is often used to explain why people double down after a mistake, defend sunk costs, or keep a belief after events disprove it. A classic 1956 book, *When Prophecy Fails*, is often cited for that last one. These are plausible applications, but they are interpretations, not direct tests.

The useful habit is noticing the move. When you catch yourself defending a past choice with unusual energy, ask: am I describing the thing, or protecting the decision?

```note What researchers still argue about
**What causes dissonance?** Is plain inconsistency enough, or does it need a threat to your self-image, or a sense of responsibility for a bad outcome? Several revised versions of the theory exist; they were not checked for this course.

**Where did the choice effect go?** Why did the 39-lab test find no effect of perceived choice? A registered report using part of the same data (18 countries, 3,822 people) looks at whether culture and how people see themselves matter.

**How to study choices.** After Chen and Risen, researchers need designs in which the choice cannot simply reveal preferences the person already had.
```
