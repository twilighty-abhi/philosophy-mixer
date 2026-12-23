---
title: "Person perception: how accurate are we?"
minutes: 40
summary: Snap judgements of other people carry some real information, mostly about visible traits, and much less about any one person than they feel. This lesson shows what the research on judging personality does and does not support.
---

You meet someone at a party for thirty seconds. You decide they are friendly, a bit anxious and probably a good listener. Months later you get to know them, and you were about half right.

How can a judgement that quick be partly right at all? And how would you ever know which half?

Before you read on, make a guess.

```check
{"id": "hook", "q": "Which of those three snap impressions is a stranger most likely to get right?", "options": ["Friendly and outgoing", "A bit anxious", "A good listener", "All three are about equally easy"], "answer": 0, "explain": "Outgoing, sociable behaviour is loud and visible, so strangers pick it up well. Anxiety mostly happens inside a person's head, and is much harder for an outsider to see. This lesson explains why."}
```

This week is about **reading people**. It is the part of psychology that most often gets sold as a superpower. The honest picture is more modest and more useful: some things about people can be read, a little, under the right conditions, and the research can tell you which.

## Two words to start

**Person perception** is the study of how we form impressions of other people's traits, feelings and intentions from limited information.

A **thin slice** is a very short sample of someone's behaviour, from a few seconds to a few minutes, that a judge uses to form that impression. Watching a lecturer for ten seconds with the sound off is a thin slice. So is the first minute of a job interview.

## Accuracy needs a yardstick

To say a judgement is accurate, you have to compare it with something. Researchers use one of three **criteria** (yardsticks):

- the person's own **self-report** (what they say about themselves on a questionnaire);
- ratings by people who know them well, called **informants**;
- what the person later does.

Every yardstick has flaws. People misreport themselves, and friends are biased. So "accuracy" in this research always means agreement with an imperfect yardstick. This is the same problem of **validity** you met in Module 1, in *Measuring the unmeasurable: scales, reliability and validity*: a measure is only as good as what you check it against.

## What thin slices can predict

In 1992 Ambady and Rosenthal pooled studies in which short observations of people's nonverbal behaviour were used to predict later outcomes: how others rated them, how they did in interactions, how students rated a teacher.

```study
{"who": "Ambady and Rosenthal", "year": "1992", "title": "Thin slices of expressive behavior as predictors of interpersonal consequences: A meta-analysis. Psychological Bulletin, 111(2), 256-274", "method": "A meta-analysis: pooling earlier studies where short observations of nonverbal behaviour, usually under 5 minutes, were used to predict later outcomes.", "sample": "38 studies.", "result": "The average correlation between thin-slice judgements and the outcome was r = .39. Slices under 30 seconds predicted about as well as longer ones; accuracy did not climb steadily with more time.", "status": "replicated", "statusNote": "The research brief rates the general finding as replicated, because many later studies find similar thin-slice validity. The exact figures (38 studies, r = .39) come from a preview of the paper and a later article citing it, because the abstract could not be retrieved.", "href": "https://doi.org/10.1037/0033-2909.111.2.256"}
```

A **correlation** (r) runs from 0, no relationship, to 1, a perfect one. An r of .39 is clearly above zero, and far from perfect. It means the judgements carry real information on average, with a lot of scatter around it.

The most famous single study came a year later.

```study
{"who": "Ambady and Rosenthal", "year": "1993", "title": "Half a minute: Predicting teacher evaluations from thin slices of nonverbal behavior and physical attractiveness. Journal of Personality and Social Psychology, 64(3), 431-441", "method": "Judges watched three 10-second silent video clips of each teacher and rated them. The ratings were compared with end-of-semester student evaluations. Further studies in the same paper repeated this with high school teachers and with even shorter clips (6 and 15 seconds).", "sample": "Study 1: 13 college teachers, rated by 9 judges. Study 2: 13 high school teachers, compared with the principal's ratings.", "result": "Study 1: r = .76 between the clip ratings and student evaluations. Study 2: r of about .68 to .71. Clips of 6 and 15 seconds were still strongly related to the outcome.", "status": "mixed", "statusNote": "Many conceptual replications point the same way, but with only 13 teachers per sample the correlations are imprecise, and no registered replication was found.", "href": "https://doi.org/10.1037/0022-3514.64.3.431"}
```

That r = .76 gets quoted a lot. Notice the sample: 13 teachers. With so few people, a study's correlation can land well above or below the true value just by luck. Try it below. Pick the meta-analysis average, set the study to 13 people, and run it several times.

```viz
person-perception-thin-slice-scatter
```

Two lessons come out of that simulation.

First, a small study's headline number is fragile. In the simulation, with 13 people, a true correlation of .39 can come out anywhere from close to zero to well above .6. This is the replication problem from Module 0, *The replication crisis and open science*, in miniature.

Second, even a real correlation leaves a lot of room for error about individuals. Look at the second figure under the chart: of the people the judge placed in the top quarter, how many really belonged there? Better than guessing, but nowhere near all.

```check
{"id": "average", "q": "Thin-slice judgements correlate about .39 with outcomes on average. What does that tell you about your first impression of one particular stranger?", "options": ["It will be right about 39% of the time", "Nothing at all, because the correlation is too small", "That impressions like it carry some information on average, but this one could easily be wrong"], "answer": 2, "explain": "A correlation describes a pattern across many people. It says the process beats chance on average, not that any given impression is right. And r = .39 does not mean 39% correct; it is a measure of how strongly two things move together."}
```

## Why some traits are easier to read

Funder's **realistic accuracy model** (RAM) explains when a judgement can be accurate. For you to judge a trait correctly, four things have to happen in order:

1. **Relevance.** The person has to do something that actually reflects the trait. An extravert talks a lot at a party.
2. **Availability.** That behaviour has to be where you can see or hear it. You were in the room.
3. **Detection.** You have to notice it.
4. **Utilisation.** You have to read it correctly: you know what talking a lot usually means.

A failure at any step ruins accuracy, and nothing later can repair it. That is why sociable, visible traits like **extraversion** are judged better than hidden ones like **neuroticism** (the tendency to feel anxious and moody). Anxiety often produces no clear outward behaviour at all, so it fails at the first gate.

```viz
person-perception-ram-gates
```

```study
{"who": "Funder", "year": "1995", "title": "On the accuracy of personality judgment: A realistic approach. Psychological Review, 102(4), 652-670", "method": "A theoretical paper setting out the realistic accuracy model: relevance, availability, detection and utilisation of cues.", "sample": "Not applicable: a framework, not an experiment.", "result": "Proposes that accurate judgement requires all four steps, which explains why some traits, judges and situations give better accuracy than others.", "status": "not-tested", "statusNote": "A framework, so it has not been tested as a whole. Funder's 2012 review summarises the evidence for the factors it predicts.", "href": "https://doi.org/10.1037/0033-295X.102.4.652"}
```

In a 2012 review Funder sums up the field as four factors that raise accuracy: **more information**, a more **judgeable target** (some people are easier to read than others), a more **observable trait**, and a **good judge**. The last one is the weakest. A stable skill at reading people, one that some people have and others lack, has been hard to find.

```myth
Myth: Gut instinct about people is either magic or worthless.
Fact: Neither. First impressions carry some real information about visible traits, with modest accuracy, and they are weakest for hidden traits such as anxiety.
```

## Who knows you best?

You might assume you know yourself better than anyone. Vazire tested this directly.

```study
{"who": "Vazire", "year": "2010", "title": "Who knows what about a person? The self-other knowledge asymmetry (SOKA) model. Journal of Personality and Social Psychology, 98(2), 281-300", "method": "Participants rated themselves, and were rated by friends and by strangers. They also did behavioural tests that gave a separate yardstick for each trait.", "sample": "165 participants, each rated by 4 friends and up to 4 strangers.", "result": "The self was the best judge of neuroticism-related traits. Friends were best on intellect-related traits. Self, friends and strangers were about equally good on extraversion-related traits.", "status": "mixed", "statusNote": "The research brief codes it as mixed: the broad pattern is said to recur in later work, but the exact trait splits vary and that later work was not re-checked.", "href": "https://doi.org/10.1037/a0017908"}
```

This is the **self-other knowledge asymmetry**: you have better access to your own inner, private traits, while others see your visible and evaluative ones (how clever or creative you come across) more clearly. Neither view is complete. Combining them gives the best picture. Week 3 comes back to this in *Knowing yourself: introspection and its limits*, where you will use it to gather better evidence about yourself.

## Accurate on average is not accurate about this person

Here is the point most popular books skip. Accuracy studies report agreement across many people. That tells you the process works on average. It does not tell you that your impression of the particular stranger in front of you is right.

**Stereotypes** make this sharper. A belief about a group can sometimes produce above-chance "accuracy" for a group average while still being wrong about most individuals in it. Module 7, *Stereotypes, prejudice and discrimination*, covers how those beliefs form and what they cost.

There is also a trap in how you check yourself.

```myth
Myth: If my impression of someone came true, I must have read them right.
Fact: Impressions can be self-fulfilling. If you treat someone as friendly, they may become friendlier with you. A hunch that comes true can also be luck. Neither proves skill.
```

```myth
Myth: Experienced professionals such as police officers or therapists read people much better than everyone else.
Fact: A stable, general skill at reading people is hard to demonstrate. On the research covered in this course, experience tends to raise confidence more than accuracy, as the lie-detection evidence in lesson 3 of this week shows.
```

## How to use this

Three habits follow from the evidence.

- **Weight visible traits more than hidden ones.** Your sense that someone is outgoing deserves more trust than your sense that they are secretly insecure.
- **Treat a first impression as a hypothesis.** It is one noisy reading. More information, from more situations, is the single most reliable way to get better.
- **Remember your own blind spots, and others'.** Other people may see things about you that you cannot, and the reverse. In Module 7, *Attribution and the fundamental attribution error* showed how readily we explain others' behaviour by their character and underrate the situation they are in. That error sits on top of everything in this lesson.

Notice what this lesson has not given you: a method for working out a specific person. The research does not support one. What it supports is knowing how much weight a judgement can bear.

```note What researchers still argue about
**Is there a "good judge" of people?** Evidence for a stable, general skill is thin and inconsistent. Some studies find small differences between judges; others do not.

**How should accuracy be scored?** Agreement with self-reports, with informants or with behaviour can give different answers. Stereotype accuracy complicates the picture further, because a judge can be right about averages and wrong about individuals.

**How well do the classic findings hold up?** Most thin-slice studies are small. How much survives in larger, pre-registered studies is an open question.
```
