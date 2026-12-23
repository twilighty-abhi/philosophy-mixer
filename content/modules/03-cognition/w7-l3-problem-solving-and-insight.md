---
title: Problem solving and insight
minutes: 40
summary: How do people get unstuck, and is the sudden "aha" moment a special kind of thinking? This lesson covers problem solving as search, the habits that trap us, and what the evidence on insight, including brain recordings, can and cannot show.
---

You are in a room with two strings hanging from the ceiling. They are too far apart for you to hold one and reach the other. On a table there is a pair of pliers. Your job is to tie the two strings together.

Most people take a long time over this. Then, for many, the answer seems to pop into mind all at once.

```check
{"id": "hook", "q": "When a solution \"pops\" into mind after you have been stuck, what do you think is happening?", "options": ["A completely different kind of thinking from step-by-step work", "The same kind of thinking as step-by-step work, which just feels sudden at the end", "Researchers still disagree about which of these is right"], "answer": 2, "explain": "This is a live debate. One camp says insight involves a special restructuring of the problem; the other says it uses ordinary search and memory, and the sudden feeling is a by-product. The evidence does not yet settle it."}
```

Before reading on, try a few problems below and rate how close you feel as you go. Problem 3 is the two-string problem. Keep the answers to yourself until you have tried.

```viz
insight-warmth-ratings
```

## A problem is a space to search

Every problem has a **start**, a **goal**, and **obstacles** between them. Newell and Simon (1972) described problem solving as search through a **problem space**: the set of all the states you can reach from the start by making legal moves.

Most problem spaces are far too big to search blindly. So people use **heuristics**, which are rules of thumb that usually work but are not guaranteed to.

Two common heuristics:

- **Hill climbing**: always make the move that seems to bring you closer to the goal, like walking uphill in fog.
- **Means-ends analysis**: find the biggest difference between where you are and where you want to be, and pick an action that reduces it.

## When the right move looks wrong

Hill climbing fails when you have to go backwards to go forwards. A classic example is the **Tower of Hanoi**. Disks sit on one peg, largest at the bottom. You must move them all to another peg, one disk at a time, never placing a larger disk on a smaller one. Some correct moves seem to take you away from the goal, and people find those moves harder.

You can see this with just three disks. The shortest solution takes seven moves. On the third move, you have to lift the smallest disk *off* the goal peg, where you had just put it. On the fifth, you move it all the way back to the starting peg. Both moves feel like undoing progress, and both are necessary. A pure hill climber would refuse to make them.

```check
{"id": "hill", "q": "Why does hill climbing get people into trouble on some puzzles?", "options": ["Because it always picks a random move", "Because some correct moves temporarily look like moving away from the goal, and hill climbing avoids them", "Because it requires an expert to use"], "answer": 1, "explain": "Hill climbing only takes moves that seem to bring you closer. When the solution requires a step that looks like going backwards, a hill climber stalls."}
```

## Same structure, different difficulty

Here is a surprising finding. Two problems can have exactly the same structure and still differ a lot in difficulty.

Kotovsky, Hayes and Simon (1985) built **isomorphs** of the Tower of Hanoi: puzzles with identical structure but different cover stories. In one, monsters passed globes to each other. In another, objects changed size. The number of states and the shortest solution were the same. Yet the difficulty differed between versions.

The exact size of that difference could not be checked, so no figure is given here. The lesson the authors drew is that difficulty depends partly on the rules a solver must hold in memory, not only on the abstract structure of the problem. You saw the same thing last lesson with the four-card task.

## Stuck in a rut: mental set and functional fixedness

Two habits make people miss solutions.

A **mental set** is a habit of applying a method that worked before, even when a simpler one is available. Having a tried-and-tested approach is usually helpful. It becomes a trap when the problem has changed.

**Functional fixedness** is seeing an object only in its usual role. The pliers in the two-string problem are a tool for gripping. The solution needs you to see them as a weight. (If you gave up on problem 3, that is the clue.) Duncker's candle problem is another classic case.

```study
{"who": "Maier", "year": "1931", "title": "Reasoning in humans. II. The solution of a problem and its appearance in consciousness. Journal of Comparative Psychology", "method": "People worked on the two-string problem. At some point the experimenter brushed against one of the strings as a hint.", "sample": "Not confirmed.", "result": "The hint helped. Many people who benefited did not report noticing it, which was taken as evidence that it influenced them without their awareness.", "status": "not-tested", "statusNote": "No formal replication was found. Treat the claim that the hint worked without people's awareness as uncertain.", "href": "https://doi.org/10.1037/h0071361"}
```

Where does fixedness come from? A study with children suggests it develops with experience.

```study
{"who": "German and Defeyter", "year": "2000", "title": "Immunity to functional fixedness in young children. Psychonomic Bulletin and Review", "method": "Children aged 5, 6 and 7 had to solve a problem by using a box as a support. For some, the box's usual use as a container was shown first.", "sample": "Children aged 5, 6 and 7. The number of children was not confirmed.", "result": "After seeing the container use, 6- and 7-year-olds were slower to use the box as a support. The 5-year-olds were not affected, and did better than both older groups.", "status": "not-tested", "statusNote": "No formal replication was found.", "href": "https://doi.org/10.3758/bf03213010"}
```

So fixedness seems to be a side effect of knowing what things are for. The younger children had not yet built a strong "boxes are for putting things in" idea.

```myth
Myth: Functional fixedness means people are not very bright.
Fact: It is a by-product of having useful knowledge about what objects are for. It fades when an object's function is made noticeable in a new way.
```

## Insight: the sudden "aha"

An **insight problem** is one where the solver gets stuck at an **impasse**, then reaches the solution suddenly, often with an "aha" feeling.

Janet Metcalfe and David Wiebe (1987) asked people to rate how close they felt to the answer, their sense of **warmth**, at regular intervals while working. For insight problems, the reported pattern is that warmth stayed low and then jumped near the end. For routine problems, like algebra, it climbed steadily. This was taken as evidence that insight really is sudden and not gradual. That is what the tool above lets you test on yourself. The original paper could not be checked to confirm the details, and no replication was found, so treat this as a classic but unconfirmed finding.

## Looking for insight in the brain

Mark Jung-Beeman and colleagues used **compound remote associate** problems. You see three words and must find a fourth that goes with each: pine, crab, sauce. (Problem 1 above.) Sometimes people solve these with a feeling of sudden insight, and sometimes step by step, and they can report which.

```study
{"who": "Jung-Beeman and colleagues", "year": "2004", "title": "Neural activity when people solve verbal problems with insight. PLoS Biology", "method": "People solved remote associate problems during brain scanning (fMRI) in one experiment and EEG in another, and reported after each solution whether it came with insight.", "sample": "18 people in the fMRI experiment (data from 5 more were excluded) and 19 new people in the EEG experiment, all aged 18 to 29. They solved 59% of problems and reported insight for 56% of their solutions.", "result": "Insight solutions came with more activity in an area of the right temporal lobe (the right anterior superior temporal gyrus), and a burst of high-frequency (gamma) EEG activity starting about 0.3 seconds before the solution.", "status": "not-tested", "statusNote": "Reviewed alongside related work by Kounios and Beeman (2014), but no independent replication was found. The samples are small, so this is suggestive, not decisive.", "href": "https://doi.org/10.1371/journal.pbio.0020097"}
```

This is an interesting signature. But it does not prove insight is a separate process. A brain signal that differs at the moment of insight could reflect the feeling of sudden confidence rather than a special route to the answer.

```myth
Myth: Creative insight comes from the right side of the brain.
Fact: The right-temporal finding is narrow, from small samples, for one kind of word puzzle. It does not support the idea of "right-brained" thinkers.
```

```myth
Myth: Insight comes from nowhere.
Fact: The solution follows earlier work on the problem, even if the final step feels sudden.
```

## Is insight special?

There are two camps.

The **special-process** view holds that insight involves restructuring how you represent the problem, through processes you are not aware of. The pliers stop being a tool and become a weight.

The **business-as-usual** view holds that insight uses the same search and memory processes as any other problem. The "aha" feeling is a by-product of a sudden fit.

The evidence does not settle it.

## Getting unstuck

Several things can help, though none works every time. Hints that change how you represent the problem help. So can drawing a diagram, solving a similar problem first, or rewording the problem. Taking a break sometimes helps, but the effect depends on the task and the kind of break; week 9 looks at this, called incubation, in detail. And experts often avoid getting stuck by recognising patterns from experience, which is next week's topic.

```note What researchers still argue about
**Special process or business as usual?** The two camps disagree about whether insight needs its own mechanism.

**Is the "aha" feeling reliable?** It may reflect a quick, confident solution, not a special route to it.

**How much happens unconsciously?** Maier's hint result is often cited as evidence, but how unaware people really were is uncertain. The role of unconscious work during breaks is argued over in week 9.
```
