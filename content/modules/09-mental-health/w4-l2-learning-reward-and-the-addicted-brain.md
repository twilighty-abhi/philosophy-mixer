---
title: Learning, reward and the addicted brain
minutes: 40
summary: Dopamine as a teaching signal rather than a pleasure chemical, how wanting can grow while liking does not, why drug cues trigger craving, and what the famous Rat Park studies did and did not show.
---

> Educational material about how researchers model addiction in the brain. It is not clinical advice and cannot diagnose anyone.

You have probably heard dopamine called the "pleasure chemical". Here is a puzzle for that idea.

People with long-standing addiction often say the drug barely feels good any more. Yet the craving for it can be stronger than ever. If dopamine were simply pleasure, the craving should fade with the pleasure. It does not.

```check
{"id": "hook", "q": "If craving can stay strong while the pleasure from a drug fades, what does that suggest?", "options": ["The person is lying about the pleasure", "Wanting something and liking it may be handled by partly separate systems", "Dopamine has nothing to do with addiction"], "answer": 1, "explain": "It suggests that wanting (the pull towards something) and liking (the pleasure of having it) can come apart. That is the core idea of incentive sensitization theory, which you will meet below."}
```

## Dopamine as a teacher

Schultz and colleagues recorded the activity of dopamine-releasing nerve cells in monkeys. Their key conclusion, in the summary of a 1997 paper, was that these neurons signal errors in the prediction of rewarding events.

A **reward prediction error** is the difference between the reward you get and the reward you expected:

**prediction error = actual reward minus expected reward.**

The standard account of these experiments goes like this (the details are widely taught but were not confirmed from the paper's abstract for this course):

- An **unexpected reward** produces a burst of dopamine activity. Better than expected.
- Once a **cue**, such as a light or tone, reliably predicts the reward, the burst moves to the cue. The reward itself, now expected, produces no burst.
- If the expected reward is **omitted**, activity dips below its normal level. Worse than expected.

So dopamine works less like a pleasure signal and more like a teacher. It tells the brain "that was better than you thought, so repeat what led to it", and it gradually attaches importance to whatever predicts the reward.

```study
{"who": "Schultz, Dayan and Montague", "year": "1997", "title": "A neural substrate of prediction and reward. Science, 275(5306)", "method": "Recordings from dopamine neurons in monkeys, combined with a computational model of learning.", "sample": "Monkeys; small numbers, as is typical for this kind of recording.", "result": "Dopamine neurons in the primate signal errors in the prediction of rewarding events, matching a learning model in which predictions are updated by their errors.", "status": "replicated", "statusNote": "A 2013 meta-analysis of human neuroimaging studies (Garrison and colleagues) found that the striatum encodes prediction error in learning, which supports the idea in people. This is conceptual support: a direct replication of the monkey dopamine-neuron recordings was not read.", "href": "https://doi.org/10.1126/science.275.5306.1593"}
```

## How drugs might hijack the teacher

Many addictive drugs raise dopamine in reward circuits, especially a region called the **nucleus accumbens** in the **striatum**, faster and more strongly than natural rewards do.

Here is the model researchers propose. A natural reward stops producing a dopamine burst once it is fully expected: the prediction error shrinks to zero and learning stops. A drug that forces dopamine up chemically cannot be "predicted away" in the same way. So the brain keeps learning, trial after trial, that the drug and everything that predicts it are important.

Try it. Run trials with a natural reward until the learning levels off. Then reset, switch to the drug, and run the same number. Try omitting the reward too.

```viz
addiction-drug-prediction-error
```

This is a model, and a simplified one. It explains why cues linked to drug use can become so powerful. It does not prove that this is what happens in any given person.

## Wanting is not liking

In 1993 Robinson and Berridge proposed **incentive sensitization** theory. It separates two things we usually lump together:

- **Wanting**, or **incentive salience**: the motivational pull towards a reward and the cues that signal it.
- **Liking**: the pleasure of actually consuming the reward.

The theory says repeated drug use can make the brain's wanting system **hypersensitive** (sensitized), so that drug cues grab attention and pull strongly. This can grow even while liking stays the same or falls. That would explain the puzzle in the hook: craving without enjoyment.

```study
{"who": "Robinson and Berridge", "year": "1993", "title": "The neural basis of drug craving: an incentive-sensitization theory of addiction. Brain Research Reviews, 18(3)", "method": "A theory built mainly on animal research.", "sample": "A theoretical review, not a single sample.", "result": "Proposes that wanting is separable from liking, and that repeated drug use can sensitize wanting without changing liking.", "status": "not-tested", "statusNote": "The course's research notes label the theory's status as mixed, but no independent critique or test was read to confirm that. The authors themselves wrote in 2016 that the evidence has continued to grow, which is their own view. It is mainly animal-based and debated in humans.", "href": "https://doi.org/10.1016/0165-0173(93)90013-P"}
```

Where does liking come from, if not dopamine? A 2015 review by Berridge and Kringelbach argued that pleasure is generated by a smaller set of **hedonic hot spots** in the brain, and that the main dopamine reward pathway may not generate pleasure itself.

```myth
Myth: Dopamine is the brain's pleasure molecule.
Fact: Dopamine is better described as signalling prediction and motivation: learning what matters and wanting it. Pleasure itself appears to depend on a smaller set of hedonic hot spots.
```

```myth
Myth: People with addiction cannot enjoy anything.
Fact: Wanting and liking can come apart, but both vary from person to person and over time. Reduced pleasure from a drug does not mean no pleasure from anything.
```

## Cues, stress and control

Over time, places, people, moods and the equipment used to take a drug become **conditioned cues**. This is classical conditioning, the same learning you met in the anxiety lesson. Meeting such a cue can trigger craving, a response called **cue reactivity**. It is one reason relapse risk is described as high in familiar environments.

Two more systems complete the picture:

- **Stress circuits.** In Koob's model, sometimes called the "dark side" of addiction, use is driven partly by the wish to relieve negative states.
- **Executive control.** Prefrontal regions that normally hold back impulses work less well.

So addiction, on these models, combines strengthened habit, heightened craving, negative emotion and weakened control. The weights differ between people and between substances.

```check
{"id": "cues", "q": "Someone who has stopped using a drug walks past a place where they used to use it and feels a sudden strong craving. Which idea best explains this?", "options": ["Cue reactivity: the place has become a conditioned cue", "Tolerance: they need more of the drug", "Liking: they remember the pleasure precisely"], "answer": 0, "explain": "Through classical conditioning, places and other reminders become cues that predict the drug. Encountering them can trigger craving even after use has stopped."}
```

One limit applies to most of this research in people. Most human brain studies are **cross-sectional**: they compare people at one point in time. So a brain difference seen in people with addiction might have come before the drug use, or after it.

## Rat Park: what it did

Rat Park is one of the most retold stories in psychology. Starting in 1978, Bruce Alexander and colleagues at Simon Fraser University compared rats housed alone in standard cages with rats living together in a large, enriched, social "colony". They measured how much morphine solution the rats chose to drink.

There were several papers:

- **1978.** Morphine was offered in plain solution. Isolated rats drank significantly more than rats living in a large open box of 8.8 square metres. Females drank more than males.
- **1979.** With morphine mixed into sugar (sucrose) solutions, isolated females drank five times, and isolated males sixteen times, as much morphine per kilogram of body weight as colony rats of the same sex.
- **1981.** Rats housed in the colony drank less morphine solution (in 10% sucrose) than isolated rats, but no less of the non-drug control solutions.

```viz bars
{"title": "How much more morphine isolated rats drank than colony rats (Hadaway and colleagues 1979)", "series": ["Isolated rats' morphine intake, as a multiple of colony rats' (per kilogram)"], "groups": [{"label": "Females", "values": [5]}, {"label": "Males", "values": [16]}], "unit": "x", "max": 20, "caption": "Real ratios from the 1979 paper's summary. Colony rats still drank some morphine: their intake was lower, not zero. Group sizes were not checked for this course."}
```

The differences reported were large. The popular retelling goes further: "rats in a happy environment don't use drugs", and so human addiction is caused by social disconnection.

## Rat Park: what it did not show

```study
{"who": "Alexander, Beyerstein, Hadaway and Coambs", "year": "1981", "title": "Effect of early and later colony housing on oral ingestion of morphine in rats. Pharmacology Biochemistry and Behavior, 15(4)", "method": "Rats were raised from weaning either in isolation or in a large colony. At 65 days, half in each setting were swapped. From 80 days they were offered water and a sequence of seven solutions: three sweet or bitter-sweet controls and four morphine concentrations in 10% sucrose.", "sample": "Male and female rats; group sizes are not given in the summary.", "result": "Colony rats drank less morphine solution than isolated rats but no less of the control solutions. Colony rats that had earlier been isolated tended to drink more than those housed in the colony from weaning, significant at the lowest concentration only.", "status": "mixed", "statusNote": "Never successfully replicated directly: an attempt by Petrie (1996) failed. A 2020 review (Khoo) finds conceptual support from later rodent research on enriched environments.", "href": "https://doi.org/10.1016/0091-3057(81)90211-2"}
```

In 1996 Petrie ran two studies in a different strain of rat (outbred Wistar rats) and could not reproduce the colony advantage. The isolated rats simply drank less of the sucrose-morphine solution than expected. Petrie suggested that strain differences might explain the result.

A 2020 review by Khoo concluded that the Rat Park studies "have not been successfully replicated directly". It noted several serious methodological criticisms and said the methods were not reliable by current standards. Critics have also questioned the sucrose in the 1979 and 1981 solutions; why it was added was not confirmed for this course.

But the review also found that the idea behind Rat Park has support. In later rodent research, social and environmental enrichment has repeatedly been found to reduce drug intake, though with some null results and caveats about genes, age, sex and the drug involved.

Sort out what the evidence does and does not support:

```viz
rat-park-claim-check
```

```myth
Myth: Rat Park proved that addiction is caused by loneliness.
Fact: The original papers reported large differences in rats' morphine intake. But the studies were never directly replicated, used methods not reliable by current standards, and say nothing direct about people. Environment likely matters; Rat Park alone does not prove it for humans.
```

The next lesson turns to human evidence about environment and recovery, including what happened to soldiers returning from Vietnam.

## Putting it together

These models fit together rather than competing. Dopamine teaches the brain what matters. Drugs may push that teaching signal beyond what natural rewards can. Wanting can become sensitized and detached from liking. Cues trigger craving through conditioning. Stress and weakened control add to the pull. Genes contribute too: the heritability of alcohol use disorder is about 0.49. Environment and social context act through learning and stress.

```note What researchers still argue about
**Animals to humans.** How well does incentive sensitization, built mainly on animal work, describe human addiction?

**What drives relapse.** Are cue-triggered cravings the main driver of relapse, or one factor among several?

**Environment in people.** How much do enrichment and social connection protect humans, as opposed to rats in a colony?

**More than prediction error.** Do dopamine signals encode other things besides prediction errors?
```
