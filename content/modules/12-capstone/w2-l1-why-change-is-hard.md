---
title: "Why change is hard: the intention-action gap"
minutes: 40
summary: Wanting to change moves behaviour less than most people expect. This lesson measures the gap between intending and doing, and gives you a model, COM-B, for working out why a particular behaviour is stuck.
---

Almost everyone who joins a gym in January means it. Many have stopped going by March. They did not stop wanting to be fitter. Something else got in the way.

If wanting were enough, there would be no gap between "I intend to" and "I did". So what fills that space? Commit to a guess first.

```check
{"id": "hook", "q": "Experiments that succeed in strongly raising people's intention to do something (exercise, say) typically change how much they actually do it by:", "options": ["About the same amount as the intention changed", "A clearly smaller amount", "Nothing at all", "More than the intention changed, because motivation snowballs"], "answer": 1, "explain": "A smaller amount. In the meta-analysis below, a medium-to-large change in intention produced only a small-to-medium change in behaviour. Intentions matter, but less than we hope."}
```

Last week was about reading other people, and the honest answer was "less well than you think". This week turns to a more useful target: changing your own behaviour. Here the research is more encouraging, provided you stop relying on wanting alone.

## Intentions predict, but do they cause?

An **intention** is a decision to act: "I will walk every day after lunch."

Surveys find that people with stronger intentions do more of the behaviour. But that is a correlation, and as Module 0's lesson *Correlation and causation* showed, it does not prove that the intention causes the behaviour. People who intend to exercise may also have more time, more energy or fitter friends.

To test cause, you need experiments: randomly give some people an intervention that raises their intention, then see whether their behaviour changes. Webb and Sheeran gathered exactly those experiments.

```study
{"who": "Webb and Sheeran", "year": "2006", "title": "Does changing behavioral intentions engender behavior change? A meta-analysis of the experimental evidence. Psychological Bulletin, 132(2), 249-268", "method": "A meta-analysis of experiments that randomly assigned people to an intervention designed to change their intentions, then measured both intention and later behaviour.", "sample": "47 experimental tests.", "result": "Interventions produced a medium-to-large change in intention (d = 0.66) but only a small-to-medium change in behaviour (d = 0.36).", "status": "replicated", "statusNote": "Consistent with later work on the intention-behaviour gap, according to the research brief; those follow-ups were not checked individually.", "href": "https://doi.org/10.1037/0033-2909.132.2.249"}
```

**Effect size d** is the difference between two groups measured in standard deviations, a unit you met in Module 0, *p-values, effect sizes and confidence intervals*. Numbers like 0.66 and 0.36 are hard to feel, so the chart below turns them into people.

```viz
behaviour-change-intention-gap
```

Switch between the two. On this rough conversion, after an intervention about 75 in 100 people end up with a stronger intention than the average untreated person. Only about 64 in 100 end up doing more of the behaviour. Without any intervention it would be 50. So changing minds does change behaviour, somewhat, but a good share of the extra intention never reaches action.

## Why the gap opens

The gap is not one problem. Common reasons include:

- **forgetting**: the moment came and the plan was not in mind;
- **missing the opportunity**: by the time you remembered, the chance had gone;
- **competing goals**: something else you also care about won;
- **temptation in the moment**: the sofa was more appealing at 6 pm than it was at 9 am;
- **lack of skill or resources**: you did not know how, or did not have what you needed;
- **habits on autopilot**: the old routine ran before you had a chance to choose.

Each of these needs a different fix. That is why one-size motivational tips so often fail. A pep talk does nothing for someone who keeps forgetting, and a reminder does nothing for someone who has no safe place to walk.

```myth
Myth: If I just understand the risks properly, I will change.
Fact: Information mostly works on intentions, and intentions move behaviour less than they move themselves. Understanding is often necessary, but it is rarely enough.
```

## COM-B: a diagnostic model

In 2011 Michie, van Stralen and West reviewed the existing frameworks for designing behaviour change.

```study
{"who": "Michie, van Stralen and West", "year": "2011", "title": "The behaviour change wheel: A new method for characterising and designing behaviour change interventions. Implementation Science, 6, 42", "method": "A systematic review of existing behaviour-change frameworks, followed by the design of a new one, the Behaviour Change Wheel. Its reliability was tested in tobacco control and obesity.", "sample": "19 existing frameworks.", "result": "None of the 19 was comprehensive, coherent and linked to a model of behaviour. The authors proposed the Behaviour Change Wheel, with the COM-B model at its centre.", "status": "not-tested", "statusNote": "A framework, not a prediction, so it has not been tested as a theory. It is widely used.", "href": "https://doi.org/10.1186/1748-5908-6-42"}
```

**COM-B** says a behaviour (B) happens when a person has three things at once:

- **Capability (C)**: the physical capability (strength, stamina, skill) and psychological capability (knowledge, memory, mental skill) to do it.
- **Opportunity (O)**: the physical opportunity (time, place, money, equipment) and social opportunity (what the people around you make easy or hard).
- **Motivation (M)**: reflective motivation (your plans and goals, the thinking-it-through kind) and automatic motivation (wants, habits and emotions in the moment).

If a target behaviour is not happening, the question is not "how do I want it more?" but "which of the three is missing?"

```myth
Myth: Behaviour change is all about motivation.
Fact: Motivation is one of three conditions. Capability and opportunity are just as often what is missing, and no amount of wanting fixes a missing skill or a missing place.
```

Try the diagnosis on something of your own. Pick one concrete behaviour. "Be healthier" is too vague to diagnose; "walk 20 minutes after lunch" is not.

```viz
behaviour-change-com-b-planner
```

```check
{"id": "comb", "q": "Priya wants to cycle to work and is highly motivated, but there is no safe route and nowhere to lock a bike. Which COM-B component is the main gap?", "options": ["Capability", "Opportunity", "Reflective motivation"], "answer": 1, "explain": "Opportunity, specifically physical opportunity. She has the wish and presumably the skill. What is missing is in her environment, so the fix is to change the environment (a different route, secure parking), not to motivate her more."}
```

Go back to the January gym member from the start of the lesson. Three people can stop going for three different reasons. One never learned how to use the machines and feels lost (capability). One changed shifts and the gym is now closed when they are free (opportunity). One still means to go but, at 6 pm, the sofa wins every time (automatic motivation). From the outside all three look identical: they stopped. A motivational speech might help the third person a little. It does nothing for the other two.

## Matching the fix to the cause

The Wheel pairs each missing component with types of intervention. Roughly: **training and education** for capability, **restructuring the environment** for opportunity, and **persuasion or incentives** for motivation, along with several others.

Below that level sit specific techniques. A 2013 project led by Michie catalogued them.

```study
{"who": "Michie and colleagues", "year": "2013", "title": "The behavior change technique taxonomy (v1) of 93 hierarchically clustered techniques. Annals of Behavioral Medicine, 46(1), 81-95", "method": "Expert consensus: 14 experts rated 124 candidate techniques, and 18 experts grouped them.", "sample": "14 rating experts and 18 grouping experts.", "result": "A taxonomy of 93 distinct behaviour change techniques in 16 groups, such as goal setting, self-monitoring, action planning, and prompts and cues.", "status": "not-tested", "statusNote": "A classification system, not a claim about what works, so it has no replication status.", "href": "https://doi.org/10.1007/s12160-013-9486-6"}
```

The point of naming techniques is that you can then test them, one at a time, instead of "trying harder" in some vague way. The next two lessons cover several with good evidence behind them: if-then planning and habits, then goals, monitoring and environment.

## Willpower is not a fuel tank

A popular idea says self-control runs on a limited supply that gets used up, a theory called **ego depletion**. If it were true, failing to change would mostly be a matter of running low. You met the debate in Module 5, *Ego depletion and the willpower debate*. Here is the key test.

```study
{"who": "Hagger and colleagues", "year": "2016", "title": "A multilab preregistered replication of the ego-depletion effect. Perspectives on Psychological Science, 11(4), 546-573", "method": "A registered replication: many labs ran the same pre-agreed version of a standard ego-depletion experiment, with the analysis fixed in advance.", "sample": "23 labs, 2,141 participants in total.", "result": "The pooled effect was d = 0.04, with a 95% confidence interval from -0.07 to 0.15: close to zero.", "status": "failed", "statusNote": "Failed for the standard method. A second multi-lab test (Vohs and colleagues 2021, 36 labs, 3,531 participants) also found a near-zero effect, d = 0.06. Supporters of the theory dispute whether these were fair tests.", "href": "https://doi.org/10.1177/1745691616652873"}
```

Whether depletion exists in some weaker form is still argued. But the practical lesson does not depend on that argument: a plan that needs constant willpower is a fragile plan. Building a life where the behaviour is easy is better supported advice than "try harder".

```myth
Myth: People who fail to change just lack willpower.
Fact: The strongest version of the willpower-as-fuel idea failed in large replications. Situations, skills and planning explain much of the gap.
```

## Starting is not the same as keeping going

Change is really two problems. Kwasnicka and colleagues (2016) identified 117 theories that try to explain how people keep up a new behaviour, included 100 in their review, and found five recurring themes: **motives**, **self-regulation**, **resources**, **habits**, and **environmental and social influences**. What gets you started may not keep you going. The rest of this week deals with each theme.

## Using this

A good first step for any change:

1. Pick **one concrete behaviour**, with a when and a where.
2. Run a **COM-B diagnosis**: which component is weakest?
3. Choose **one or two fixes** aimed at that component.
4. **Measure for several weeks**, and expect the gap: intending more is the start, not the finish.

```note What researchers still argue about
**Is COM-B a theory or a checklist?** Critics say it is more descriptive than predictive: it lists the conditions for behaviour without predicting much that could be tested and found false. It is widely used either way, as a structured checklist.

**Does self-control have any limited-resource component?** The large replications found near-zero effects for the standard method, but whether depletion exists in some other form is still debated. Module 5 covers both sides.

**Do lab techniques scale?** How well techniques tested in studies work in real lives, over years rather than weeks, is an open question.
```
