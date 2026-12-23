---
title: Interleaving, desirable difficulties and the learning-styles myth
minutes: 40
summary: Mixing up practice, and making study effortful in the right ways, often beats tidy, comfortable study, even though it feels worse. This lesson also shows why "I am a visual learner" is not a study plan.
---

You are learning to tell apart four kinds of maths problem. You have forty to practise. You could do ten of type A, then ten of type B, then ten of C, then ten of D. Or you could shuffle all forty together, so you never know which type is coming next.

Most people pick the tidy blocks. They say it feels better, and it does: by the fifth problem of type A you are fast and accurate.

```check
{"id": "hook", "q": "A week later, you take a test with all four types mixed together. Which way of practising is likely to give the better score?", "options": ["Ten of each type in tidy blocks", "All forty shuffled together", "No difference: the same problems were practised"], "answer": 1, "explain": "The shuffled version. In a small experiment described below, students who practised mixed problems scored 63% a week later, against 20% for students who practised in blocks. The blocked students felt fluent during practice, but that fluency did not last."}
```

The shuffled version usually wins. The rest of this lesson is about why, when it does not, and why your own sense of what is working is such a poor guide.

## Blocked and interleaved practice

**Blocked practice** means finishing one topic or problem type before moving on: AAAA, BBBB, CCCC.

**Interleaved practice** means mixing the types within one session: A, C, B, A, D, B.

The difference looks small, but it changes what your brain has to do. In a block, you already know which method to use: it is the same one as the last problem. You only practise *running* the method. When problems are shuffled, every problem starts with a question you never had to answer in the block: *which kind of problem is this?* Real tests, and real life, ask that question all the time.

There are two main explanations for why mixing helps.

First, **comparison**. When types sit side by side, you notice how they differ. The features that tell one category from another stand out.

Second, **retrieval**. Each switch forces you to pull the right idea back out of memory, instead of keeping it ready from the problem before. That is a form of the retrieval practice you met in the last lesson.

## The experiment with the paintings

Here is a study that makes the point with art instead of maths.

```study
{"who": "Kornell and Bjork", "year": "2008", "title": "Learning concepts and categories: Is spacing the \"enemy of induction\"? Psychological Science, 19(6)", "method": "People studied six paintings by each of 12 artists. Some artists' paintings were shown grouped together (massed); others were mixed in with other artists (spaced, or interleaved). Then people had to name the artist of new paintings they had never seen.", "sample": "120 undergraduates in experiment 1a (each person had both schedules); 72 in experiment 1b (36 per schedule).", "result": "Experiment 1a: 61% correct for interleaved artists against 35% for massed. Experiment 1b: 59% against 36%. Yet most people said massing worked as well or better.", "status": "replicated", "statusNote": "Replicated in direction. A 2019 meta-analysis (Brunmair and Richter) found paintings gave the largest interleaving effect of any material.", "href": "https://doi.org/10.1111/j.1467-9280.2008.02127.x"}
```

The striking part is not the test score. It is what people believed about it. In experiment 1a, 78% of people did better with the mixed schedule. And 78% said that massing was as good as or better than mixing. Explore both views below.

```viz
interleaving-felt-vs-actual
```

This gap has a name. The **fluency illusion** is the mistake of reading the ease of study as a sign of learning. Blocked study feels smooth because each item looks like the one before. Mixed study feels choppy and confusing. People judge by the feeling, and the feeling is wrong.

The same pattern shows up in maths. In one experiment with 18 undergraduates, students practised working out the volumes of solid shapes. A week later, those who had practised with the problem types mixed scored 63%. Those who practised in blocks scored 20%.

```viz bars
{"title": "Score on a test one week after practice (Rohrer and Taylor 2007, experiment 2)", "series": ["Blocked practice", "Mixed practice"], "groups": [{"label": "Test after 1 week", "values": [20, 63]}], "caption": "Real data from a very small study of 18 students. The size of the gap is probably an overestimate; small studies tend to exaggerate. The direction has since been repeated in a classroom."}
```

That sample is tiny, so treat the size of the gap as an upper estimate. A later classroom study is more convincing. 126 seventh-grade pupils practised the same maths problems over about three months, arranged either mixed or blocked. On a surprise test, the mixed group did better both one day later and 30 days later, and the advantage was larger after 30 days.

## It does not always help

If you stopped reading here, you might decide to shuffle everything. That would be a mistake.

```study
{"who": "Brunmair and Richter", "year": "2019", "title": "Similarity matters: A meta-analysis of interleaved learning. Psychological Bulletin, 145(11)", "method": "A meta-analysis pooling every comparison of interleaved and blocked learning the authors could find.", "sample": "59 studies, 238 effect sizes, 158 samples.", "result": "A moderate average benefit for interleaving (Hedges' g = 0.42). Large for paintings (0.67), smaller for maths (0.34), and reversed for word learning (-0.39, blocking better). The benefit was larger when the categories were more similar to each other.", "status": "mixed", "statusNote": "The average effect has solid support from many studies, but it depends strongly on the material: positive for some kinds, absent or reversed for others.", "href": "https://doi.org/10.1037/bul0000209"}
```

The number g is an **effect size**: a measure of how big a difference is, in a standard unit. You will learn to read these properly in week 2. For now, bigger means a larger advantage for mixing, and a minus sign means blocking won.

```viz
interleaving-by-material
```

The lesson from this chart is that interleaving is a tool for one job: **learning to tell apart categories that look alike**. Paintings by different artists look alike. Maths problems that need different formulas look alike. Lists of words do not need telling apart in that way, and for them the tidy block works better.

```myth
Myth: Interleaving always beats blocking.
Fact: On average it helps, but not for every kind of material. For word-learning tasks blocking did better, and for some texts mixing made little difference. It helps most when you must learn to tell similar things apart.
```

## Desirable difficulties

Psychologists Robert and Elizabeth Bjork gave a name to the family of ideas in this lesson and the last. A **desirable difficulty** is an obstacle during study that makes practice slower or harder, but improves long-term memory and the ability to use what you learned in new situations. Spacing, retrieval, interleaving and varying the conditions of practice are all examples.

The word *desirable* is doing real work. Not every difficulty qualifies. Reading a textbook far above your level, with nobody to help, is hard, but it is not a desirable difficulty. It is just a difficulty. The useful ones are those you can overcome with effort, and that make you retrieve or compare.

```myth
Myth: The harder the study session, the better.
Fact: Only certain difficulties help: ones you are able to overcome, and that make you recall or compare. Struggle with material you lack the background for is simply struggle.
```

```check
{"id": "desirable", "q": "Which of these is the best example of a desirable difficulty?", "options": ["Studying in a noisy café so you have to concentrate harder", "Mixing practice problems from three chapters instead of doing one chapter at a time", "Reading the most advanced paper you can find on a topic you are new to"], "answer": 1, "explain": "Mixing problems forces you to work out which method each problem needs, which is the comparison and retrieval that interleaving relies on. Noise is just a distraction, and a paper far above your level is a difficulty you cannot yet overcome."}
```

## Feeling and fact, again

The gap between feeling and learning is not limited to paintings.

```study
{"who": "Deslauriers and colleagues", "year": "2019", "title": "Measuring actual learning versus feeling of learning in response to being actively engaged in the classroom. PNAS, 116(39)", "method": "A randomised crossover experiment in introductory university physics. Each student had one class meeting taught as a polished lecture and one taught with active, hands-on problem solving, then was tested and asked how much they felt they had learned.", "sample": "149 students in two courses.", "result": "Students learned more from the active classes but felt they had learned less.", "status": "not-tested", "statusNote": "Not directly replicated as far as the research brief records, though it fits earlier work on active learning.", "href": "https://doi.org/10.1073/pnas.1821936116"}
```

Can you talk people out of the illusion? It turns out to be hard. A set of six experiments tried explaining it to learners, and pointing them to their own test results. Each step had only modest effects. Only when the test results for the two schedules were shown separately, and both kinds of correction were combined, did most people come to appreciate mixing.

This is why the course does not rely on your willpower. The review deck is built to mix cards from different lessons and spread them out, so the effective schedule happens by default.

```myth
Myth: If a study method feels bad, it isn't working.
Fact: Feelings during study track how easy it is, not how much you will keep. Choppy, effortful practice often leaves more behind, provided you check your answers.
```

## The learning-styles myth

You have probably heard that some people are visual learners, some auditory, some kinaesthetic (learning by doing). The idea is called **learning styles**, and it is one of the most popular beliefs in education.

Notice that there are two different claims inside it.

The first is that people have *preferences*. That is true. Many people would rather look at a diagram than listen to a talk.

The second, the one that matters, is called the **meshing hypothesis**: that people learn *better* when teaching is matched to their preferred style. That is a testable claim, and it is the one the evidence does not support.

To test it properly, you need a specific design. Sort people by their style, assign them at random to different teaching methods, and then show that the best method differs by style: visual learners do best with pictures, and auditory learners do best with audio.

```study
{"who": "Pashler, McDaniel, Rohrer and Bjork", "year": "2008", "title": "Learning styles: Concepts and evidence. Psychological Science in the Public Interest, 9(3)", "method": "A review of the research. The authors set out the experimental design needed to test the meshing hypothesis, then searched for studies that used it.", "sample": "Not a single study: a review of the literature.", "result": "Almost no studies used the proper design. Of the few that did, some contradicted the meshing hypothesis.", "status": "failed", "statusNote": "This rating is for the meshing hypothesis, not the review. The course's replication library codes learning styles as failed: no adequate evidence that matching teaching to style helps.", "href": "https://doi.org/10.1111/j.1539-6053.2009.01038.x"}
```

A later study did try the proper design. Adults who preferred either listening or reading were given material as audio or as text. Their preference did not predict which format helped them. The randomised part of that study was small, around ten people per group, so on its own it is not decisive. But it points the same way as the review.

```myth
Myth: I am a visual learner, so I should study with pictures.
Fact: Your preference is real, but the evidence does not show that matching study to it helps you learn. What helps is matching the format to the content: a map for geography, a sound for music, and retrieval and spacing for nearly everything.
```

## Putting it to work

Three habits follow from this lesson.

**Mix related material.** Once you have learned two or three similar ideas, practise them together. In this course, that means not doing all of one lesson's flashcards before the next lesson's.

**Expect it to feel worse.** If mixed practice feels slower and more confusing, that is the normal sign of the sorting effort, not a sign of failure. Check your answers so the confusion gets resolved.

**Choose formats for the content, not for yourself.** Use the diagram when the idea is spatial, words when it is an argument.

```note What researchers still argue about
**Comparison or spacing?** Mixing categories also spreads out repeats of each one, so some of the benefit may be spacing in disguise. Researchers are still separating the two.

**Real courses.** Most studies are short. How well the effect carries to large, long courses is less clear.

**Abilities versus styles.** Some argue the verdict on learning styles is too broad, because real differences in ability, such as spatial skill, are not the same thing as a preferred style.

**A label can become hand-waving.** "Desirable difficulty" covers many techniques. Each one needs its own evidence; calling something a desirable difficulty does not prove it works.
```
