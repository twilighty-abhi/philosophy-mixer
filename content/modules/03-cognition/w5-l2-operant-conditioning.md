---
title: Operant conditioning and reward learning
minutes: 40
summary: Behaviour is shaped by its consequences, and the timing of rewards matters as much as the rewards themselves. This lesson covers reinforcement and punishment, the four schedules of reward, why unpredictable rewards are so sticky, and what dopamine has to do with it.
---

A vending machine that works every time is easy to give up on. The day it takes your coin and gives nothing, you might try once more, then you walk away.

A slot machine almost never pays out. Yet people sit at one for hours, feeding it after loss after loss.

```check
{"id": "hook", "q": "Why might the slot machine be harder to walk away from than the broken vending machine?", "options": ["Slot machines pay out more money on average", "When rewards have always been unpredictable, a run of no reward does not look like a change, so the behaviour keeps going", "People who use slot machines are less intelligent"], "answer": 1, "explain": "With the vending machine, one failure is obviously new. With the slot machine, losing is normal, so a long losing streak does not signal that rewards have stopped. Unpredictable rewards make behaviour persistent."}
```

The answer lies not in how big the rewards are but in how they are scheduled. To see why, start with the basic idea.

## Learning from consequences

In the last lesson, the animal learned that one thing predicts another. The bell rang whatever the dog did. **Operant conditioning** (also called **instrumental conditioning**) is different: it is learning from the consequences of your *own* actions. Behaviour followed by a good outcome becomes more likely. Behaviour followed by a bad outcome becomes less likely.

The idea goes back to Thorndike's experiments with cats in puzzle boxes, boxes a cat could escape from by finding the right action. Over repeated trials, cats gradually repeated the actions that led to escape and dropped the others.

```study
{"who": "Thorndike", "year": "1898", "title": "Animal intelligence: an experimental study of the associative processes in animals. Psychological Review Monograph Supplements, 2(4)", "method": "Cats were placed in puzzle boxes they could escape from by performing a particular action, over repeated trials.", "sample": "Cats; the number was not checked for this course.", "result": "Cats gradually repeated the actions that led to escape and dropped others. Thorndike summarised this as the law of effect.", "status": "not-tested", "statusNote": "The law of effect is a standard part of textbooks and lectures, but the course read no replication of these particular experiments.", "href": "https://doi.org/10.1037/h0092987"}
```

Thorndike called this the **law of effect**: behaviour followed by satisfying outcomes becomes more likely. Skinner built on it in the 1930s, with controlled chambers and automated records of how often an animal responded.

## Four kinds of consequence

There are four basic consequences. The names confuse almost everyone at first, because "positive" and "negative" do not mean good and bad. They mean **adding** and **removing**.

- **Positive reinforcement**: add something wanted. A dog gets a treat for sitting.
- **Negative reinforcement**: remove something unpleasant. The seatbelt alarm stops when you buckle up.
- **Positive punishment**: add something unpleasant. A scolding after interrupting.
- **Negative punishment**: remove something wanted. Losing your phone for coming home late.

**Reinforcement** of either kind makes the behaviour *more* likely. **Punishment** of either kind makes it *less* likely. Sort some cases yourself.

```viz
operant-consequence-sorter
```

```myth
Myth: Negative reinforcement is another name for punishment.
Fact: Negative reinforcement increases behaviour by taking away something unpleasant. Punishment decreases behaviour. They work in opposite directions.
```

Complex behaviour can be built step by step. **Shaping** means rewarding closer and closer approximations to a target behaviour. To teach a rat to press a lever, you might first reward it for facing the lever, then for approaching it, then for touching it, and finally only for pressing.

## Schedules of reinforcement

Rewards rarely come after every single action. In the 1950s, Ferster and Skinner studied what happens when they follow a rule, called a **schedule of reinforcement**. There are four classic schedules, defined by two choices.

- Is the reward tied to the **number of responses** (a **ratio** schedule) or to **time passing** (an **interval** schedule)?
- Is the requirement **fixed** or **variable** (unpredictable)?

That gives:

- **Fixed ratio**: a reward after a set number of responses. Responding comes in fast bursts, with a pause after each reward.
- **Variable ratio**: a reward after an unpredictable number of responses. Responding is high and steady, and very resistant to extinction.
- **Fixed interval**: a reward for the first response after a set time. Responding is slow after a reward and speeds up as the time approaches, giving a curved, "scalloped" pattern.
- **Variable interval**: a reward for the first response after an unpredictable time. Responding is slow and steady.

```study
{"who": "Ferster and Skinner", "year": "1957", "title": "Schedules of reinforcement. Appleton-Century-Crofts (book)", "method": "A book describing the patterns of responding produced by different schedules of reinforcement.", "sample": "Not given here.", "result": "Each schedule produced its own characteristic pattern of responding, including the burst-and-pause of fixed ratio and the scallop of fixed interval.", "status": "replicated", "statusNote": "The schedule patterns are described as widely replicated. The course did not read the original data; the persistence of variable ratio responding is confirmed here through a textbook (OpenStax) and a university lecture."}
```

The best way to see these patterns is in a **cumulative record**: a line that climbs by one step every time the animal responds. A steep line means fast responding. A flat line means none. Pick each schedule below and watch the record, including what happens when the rewards stop.

```viz
operant-reinforcement-schedules
```

Look at the bottom chart. Behaviour learned with a reward for every response stops quickly once rewards stop. Behaviour learned on variable schedules, and above all variable ratio, keeps going much longer. The OpenStax psychology textbook calls variable ratio the most productive schedule and the most resistant to extinction, and uses gambling as its example. The Yale introductory psychology lecture on Skinner uses slot machines to make the same point.

```check
{"id": "schedule", "q": "A fishing trip pays off after an unpredictable number of casts. Which schedule is this, and what would you expect when the fish stop biting?", "options": ["Fixed interval; the angler gives up quickly", "Variable ratio; the angler keeps casting for a long time", "Fixed ratio; the angler pauses after every fish"], "answer": 1, "explain": "Rewards depend on the number of casts, and the number is unpredictable: variable ratio. Behaviour learned this way is the most resistant to extinction, because a long run with no reward looks normal."}
```

This explains the hook. With the vending machine (a reward for every response), one failure is obviously a change, so the behaviour stops. With the slot machine (variable ratio), failure is normal, so it takes a very long run of losses to notice anything has changed.

It is tempting to extend this to phone notifications, social feeds and some app designs, which also deliver unpredictable rewards. That extension is plausible, but it is an inference, not something tested in the studies this lesson relies on.

## The limits of punishment

Punishment can suppress behaviour, but it comes with costs. The OpenStax textbook notes that punishment may teach fear and may make children more aggressive, records Skinner's advice to weigh punishment against its possible negative effects, and says experts favour reinforcement.

The strongest research evidence here is about one specific form. A meta-analysis by Gershoff (2002) found that parental corporal punishment was associated with more immediate compliance, but also with more aggression and with lower moral internalisation and mental health. Note two limits: the evidence is **correlational**, so it cannot by itself prove cause, and it concerns physical punishment of children only.

## Beyond simple habits

Operant learning is not just a chain of rewarded movements. Learning is constrained by **biological preparedness**, as with Garcia's rats in the last lesson, and by expectations. Critics, discussed in the Yale lecture, argue that animals form a map of their situation, not just a list of responses.

```myth
Myth: Skinner thought the mind did not exist.
Fact: He treated mental events as behaviour to be explained rather than as causes of it. That position is widely criticised, but it is not the same as denying the mind exists.
```

## Dopamine and prediction error

The last lesson ended with the **prediction error**: learning is driven by the gap between what happened and what was expected. In 1997 Schultz, Dayan and Montague connected that idea to the brain.

```study
{"who": "Schultz, Dayan and Montague", "year": "1997", "title": "A neural substrate of prediction and reward. Science, 275(5306)", "method": "A theory paper combining recordings from dopamine neurons in monkeys with a computational learning model.", "sample": "Primate recordings; numbers are not given here.", "result": "The output of dopamine neurons appears to signal changes or errors in predictions of future reward.", "status": "replicated", "statusNote": "Supported and extended: a later meta-analysis of human brain imaging found prediction-error signals in the striatum. That is conceptual support; the course did not read a direct replication of the monkey recordings.", "href": "https://doi.org/10.1126/science.275.5306.1593"}
```

The paper's own summary says only that these neurons' output seems to signal errors in reward prediction. The usual textbook description goes further: the cells fire more when a reward is better than expected, stay at their normal rate when it is just as expected, and dip when it is worse than expected. That detailed pattern could not be checked against the paper for this course, so treat it as the standard account rather than a confirmed figure.

Either way, the central point stands. Dopamine is better described as a **learning and prediction signal** than as a simple "pleasure chemical". Module 5 returns to this.

```myth
Myth: Dopamine is the brain's pleasure molecule.
Fact: Dopamine is more closely tied to prediction, motivation and learning: signalling when outcomes differ from what was expected.
```

## Where you meet it

Token economies, behaviour therapy, animal training, habit design and game design all use operant principles. Once you know the four consequences and the four schedules, you can look at any system of rewards, at work, in a game, in an app, and ask: what is being rewarded, how often, and how predictably?

One caution. Rewards do not always increase motivation. External rewards can sometimes reduce the motivation people had of their own accord, a topic for module 5.

```note What researchers still argue about
**How far it reaches.** How much of human behaviour, language and complex habit operant principles can really explain.

**What dopamine encodes.** Prediction error, motivation ("wanting"), or a mixture of signals.

**Awareness.** How much of reward learning in people depends on conscious expectation, and how much is automatic.
```
