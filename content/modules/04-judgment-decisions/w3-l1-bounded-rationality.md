---
title: Bounded rationality and satisficing
minutes: 35
summary: Herbert Simon's idea that real minds work with limited time, information and brainpower, and that "good enough" is often the smart choice. It is the starting point for a very different view of heuristics from the one in weeks 1 and 2.
---

You need to rent a flat in a new city. There are hundreds of listings.

One way to choose is to view every flat, score each one on everything that matters, and pick the best. Almost nobody does that. Most people look until they find somewhere good enough, and take it.

```check
{"id": "hook", "q": "Is stopping at the first good-enough flat a mistake?", "options": ["Yes: you will almost certainly miss a better flat", "Not necessarily: searching costs time and effort, and good flats get taken while you keep looking", "Yes, unless you are in a hurry"], "answer": 1, "explain": "Not necessarily. Once you count the costs of searching, stopping at a good-enough option can leave you better off than an exhaustive search. That is the core of this lesson."}
```

The previous two weeks treated departures from the ideal as biases. This week looks at the strongest rival view: that much of what looks like a shortcut is a sensible response to a world too big to search fully.

## The ideal decision maker

**Classical rationality**, the picture in economics textbooks, imagines a decision maker with full information, unlimited time, and the ability to work out the best option. Given all the flats and all their features, such a person would compute the best one and choose it. Choosing the best possible option is called **maximising** or **optimising**.

Nobody actually has those powers. You do not know every flat. You cannot view them all. You cannot hold dozens of features of dozens of flats in mind at once.

## Bounded rationality

In the 1950s Herbert Simon proposed **bounded rationality**. Real decision makers have limited information, limited time and limited computing power: limited memory and attention. Rational behaviour, he argued, has to be judged *given those limits*, not against an ideal no one could meet.

```study
{"who": "Simon", "year": "1956", "title": "Rational choice and the structure of the environment. Psychological Review", "method": "A theoretical paper on how an organism with limited abilities can choose well, given the structure of the environment it lives in.", "sample": "None; a theoretical paper.", "result": "Argues that organisms with limited abilities can succeed by matching simple choice rules to the structure of their environment, and introduces satisficing.", "status": "not-tested", "statusNote": "A theory paper, so there is nothing to replicate directly. Its influence is conceptual. An earlier paper (Simon 1955) set out the case for replacing global maximisation with simpler procedures.", "href": "https://doi.org/10.1037/h0042769"}
```

## Satisficing

Simon's best-known proposal for how bounded minds choose is **satisficing**, a blend of "satisfy" and "suffice". It works like this:

1. Set an **aspiration level**: the standard an option must meet to count as good enough. "Two bedrooms, under a certain rent, within half an hour of work."
2. Look at options one at a time.
3. Stop at the first one that meets the aspiration level.
4. If nothing meets it after a while, lower the aspiration level.

This needs far less information than maximising. You never have to compare everything with everything else. You only have to compare each option with one standard.

Step 4 matters more than it looks. Your aspiration level is not fixed in advance forever. If you have seen fifteen flats and none comes close, the market is telling you something about what is available, and a sensible searcher adjusts. In the other direction, if the first two flats you see easily clear the bar, you may have set it too low. Satisficing learns from the search itself.

```myth
Myth: Satisficing is just being lazy.
Fact: When the world is large or uncertain and searching has costs, satisficing can produce better results than an exhaustive search. It is a strategy, not a lack of one.
```

Try it. In the simulation below, every viewing costs you points. You set the aspiration level. Compare your score with someone who views all 30 flats and takes the best.

```viz
satisficing-flat-hunt
```

Some things to try. Set the cost of viewing to zero: now checking everything wins, as classical rationality says it should. Raise the cost a little and the maximiser falls far behind. Then change how varied the flats are, and notice that the best aspiration level moves. No single aspiration level is right everywhere.

```check
{"id": "cost", "q": "In the simulation, when does viewing all 30 flats beat a sensible satisficing rule?", "options": ["Always, because it finds the best flat", "When viewing is free or nearly free", "When the flats are all much the same"], "answer": 1, "explain": "The maximiser always finds the best flat, but pays for every viewing. Only when viewings cost (almost) nothing does that thoroughness pay off. This is a toy model, but it shows why the costs of search matter."}
```

## The scissors

Simon's most quoted image comes from a 1990 review. Rational behaviour, he wrote, is shaped by a pair of scissors. One blade is the **structure of the environment**. The other is the **cognitive capacities** of the person. You cannot understand how scissors cut by looking at only one blade.

This is why the same shortcut can be good in one place and poor in another. A rule that works well when options are similar may fail when they vary wildly, and the other way round. You just saw this in the simulation: changing the environment moved the best aspiration level.

The scissors also explain a difference in method. The biases research of weeks 1 and 2 mostly studied the mind's blade, using questionnaires with a fixed correct answer. Simon's view says you must study both blades together: which rule, in which kind of environment.

## Two ways to read the bounds

People who accept bounded rationality still disagree about what it means.

**Optimisation under constraints.** On this reading, limits are just costs. Searching takes time, and time is valuable, so the best strategy takes those costs into account. Behaviour is still optimal, once the costs are included. A flat hunter on this view works out how much each extra viewing is worth and stops at exactly the right moment.

**Heuristics as adaptive tools.** On this reading, associated with Gigerenzer and colleagues, minds do not optimise even with costs included. Instead they use a set of simple rules, each of which fits particular environments. The goal is not to find the optimum but a good-enough, **robust** choice: one that works reasonably well across many situations. A flat hunter on this view uses a simple stopping rule, such as an aspiration level, without calculating anything about the value of further search.

The difference matters because the first reading still needs a lot of computation: working out the value of further search is itself a hard problem. The second reading says real minds skip that step.

```study
{"who": "Gigerenzer and Brighton", "year": "2009", "title": "Homo heuristicus: why biased minds make better inferences. Topics in Cognitive Science", "method": "A theoretical review supported by computer simulations comparing simple heuristics with more complex statistical models.", "sample": "Simulations on data sets; no human participants.", "result": "Argues that in uncertain environments with small samples, heuristics that ignore information can predict better than complex models, and that less information can improve accuracy.", "status": "mixed", "statusNote": "The simulation results hold, but critics say the conditions under which simple rules win are narrower than claimed. Lesson w3-l3 explains why simple can win.", "href": "https://doi.org/10.1111/j.1756-8765.2008.01006.x"}
```

## Two views of the same shortcut

It is worth being precise about how this differs from the heuristics-and-biases programme.

Both agree that people do not optimise. Where they part company is what they conclude from that. The biases view treats shortcuts as departures from a norm, and catalogues the errors. Simon's view treats them as sensible adaptations to limits, and asks which environments they fit.

```myth
Myth: Bounded rationality means people are irrational.
Fact: It means rationality relative to limits. A choice can be the sensible one for a person with limited time and information, even if a being with unlimited powers would choose differently.
```

## A test case: too much choice

If minds are bounded, can too many options overwhelm them? A famous study said yes.

```study
{"who": "Iyengar and Lepper", "year": "2000", "title": "When choice is demotivating: can one desire too much of a good thing? Journal of Personality and Social Psychology (Study 1)", "method": "A field experiment at an upscale grocery store. A tasting booth displayed either 6 or 24 flavours of jam.", "sample": "249 shoppers analysed.", "result": "The larger display attracted more people to stop, but fewer bought. Nearly 30% (31 people) of those who saw 6 flavours later bought a jar, against 3% (4 people) of those who saw 24.", "status": "mixed", "statusNote": "Mixed. A meta-analysis (Scheibehenne, Greifeneder and Todd 2010) of 63 conditions from 50 experiments, with 5,036 people, found an average effect of virtually zero, with large differences between studies. A direct replication with 850 people also failed.", "href": "https://doi.org/10.1037/0022-3514.79.6.995"}
```

The "jam study" was widely repeated. But across many experiments the average effect of more choice is close to zero. Some studies find it, others do not, and the meta-analysis identified some conditions that seem necessary for it but none that guarantee it.

```myth
Myth: More choice always demotivates people.
Fact: On average across 50 experiments, the effect is virtually zero. It appears in some situations and not others, and researchers have not pinned down when.
```

The case is a useful lesson in itself: a vivid single study, endlessly retold, said more than the wider evidence supports.

## Using it

Bounded rationality gives you a different question to ask about your own decisions. Not "did I find the best?" but "did my search fit the situation?"

When options are many and searching is costly, set an aspiration level in advance and stop when you meet it. When the stakes are high and options are few, searching longer may pay. And when a shortcut lets you down, ask about both blades: was it the rule, or was it the wrong rule for this environment?

```note What researchers still argue about
**When does good enough leave value on the table?** Satisficing can win, but there are situations where it misses much better options. Exactly where the line falls is unclear.

**Costs or tools?** Is bounded rationality best modelled as optimising with search costs included, or as a toolbox of non-optimising rules?

**Maximisers and satisficers.** Some research sorts people into those who habitually maximise and those who satisfice, and links this to wellbeing. The evidence is mixed, so treat popular claims about it cautiously.
```
