---
title: Reward, prediction error, and wanting versus liking
minutes: 45
summary: Dopamine neurons seem to signal whether things turned out better or worse than expected, and the brain treats wanting something and enjoying it as two separate jobs. Both ideas change how you think about cravings, habits and addiction.
---

You have been thinking about a particular snack all afternoon. Finally you get it, eat it, and feel... a bit flat. It was fine. It was not what the craving promised.

```check
{"id": "hook", "q": "What is the most likely explanation for a strong craving followed by a fairly ordinary pleasure?", "options": ["You were wrong about how much you wanted it", "Wanting something and enjoying it are handled by partly separate brain systems, so they can come apart", "The snack was a different brand from usual"], "answer": 1, "explain": "This lesson's central idea is that the brain treats 'wanting' (the pull towards a reward) and 'liking' (the pleasure when you get it) as different jobs. Usually they move together, but not always."}
```

That gap between craving and enjoying is a clue to how the brain's reward system works. To follow it, you need two discoveries: one about what dopamine neurons signal, and one about what dopamine does not do.

## Rats that pressed for brain stimulation

In 1954 Olds and Milner implanted fine electrodes into rats' brains. The rats could press a lever to deliver a small electrical pulse to their own brain. With electrodes in certain regions, including one called the **septal area**, the rats pressed again and again.

The finding was read as the discovery of a "pleasure centre". It was a natural reading: why else would an animal work so hard for stimulation?

```study
{"who": "Olds and Milner", "year": "1954", "title": "Positive reinforcement produced by electrical stimulation of septal area and other regions of rat brain. Journal of Comparative and Physiological Psychology, 47(6)", "method": "Rats with electrodes implanted in the brain could press a lever to stimulate certain regions themselves.", "sample": "Not confirmed: no abstract was available to check the number of rats.", "result": "Rats pressed the lever repeatedly for stimulation of the septal area and other regions.", "status": "replicated", "statusNote": "Self-stimulation itself is widely reported to have been shown many times, though the course did not read a replication source. The 'pleasure' interpretation is disputed: later reviewers say these electrodes may not have generated pleasure after all.", "href": "https://doi.org/10.1037/h0058775"}
```

Hold that word "may". The rats certainly *wanted* the stimulation. Whether they *enjoyed* it is a different question, and the rest of this lesson explains why.

```myth
Myth: Olds and Milner found the brain's pleasure centre.
Fact: The rats worked hard for stimulation, which shows it was motivating. Whether it felt pleasant is ambiguous, and later work suggests the animals may have been "wanting" more without "liking" more.
```

## The reward pathway

A **neurotransmitter** is a chemical signal passed between nerve cells, as you met in module 2. **Dopamine** is one of them.

Nerve cells in the **midbrain** release dopamine into two main targets: the **nucleus accumbens** and the **prefrontal cortex**. This route is called the **mesolimbic pathway**. It is involved in learning from rewards and in motivation.

## Better or worse than expected

In 1997 Schultz, Dayan and Montague brought together recordings from dopamine neurons in monkeys with a model from computer science. The core claim, in the paper's own summary, is that the output of dopamine neurons signals errors in the prediction of rewarding events.

In the standard account of those recordings:

1. **An unexpected reward** makes the neurons fire a burst.
2. **After learning** that a cue predicts the reward, the burst moves to the cue. The reward itself, now expected, triggers little.
3. **If the expected reward does not come**, firing dips below its usual level at the moment it should have arrived.

The neurons do not seem to signal "reward". They signal "better or worse than predicted". That difference is called a **reward prediction error**, and it matches a learning rule from computer science called **temporal-difference learning**.

The arithmetic is simple. Suppose you expect a coffee to be worth 5 points of pleasure:

- You get 7. Error = 7 − 5 = **+2**. Next time, you expect a bit more.
- You get 5. Error = **0**. Nothing to learn.
- You get 3. Error = **−2**. Next time, you expect a bit less.

Over many coffees, your prediction settles where the errors average out to zero.

```study
{"who": "Schultz, Dayan and Montague", "year": "1997", "title": "A neural substrate of prediction and reward. Science, 275(5306)", "method": "A review and computational model drawing on recordings from dopamine neurons in monkeys.", "sample": "Recordings from monkeys, summarised from earlier experiments.", "result": "The output of dopamine neurons signals errors in the prediction of rewarding events, matching temporal-difference learning.", "status": "replicated", "statusNote": "The broad prediction-error idea has held up across many labs and species. Its interpretation, and the exceptions to it, are still debated.", "href": "https://doi.org/10.1126/science.275.5306.1593"}
```

Now run it yourself. Start with a reward of 5 at 100%, and run trials one at a time. Watch where the error shows up, then withhold a reward.

```viz
reward-prediction-error-learner
```

Three things to notice. At first the whole error sits at the reward. As the prediction grows, the error at the reward shrinks and the error at the cue grows, because the cue now carries the news. And when you withhold an expected reward, the error at the reward time goes negative: the dip. Try lowering the chance of reward to 50% too. The error never fully disappears, because the outcome stays uncertain.

```check
{"id": "rpe", "q": "A monkey has learned that a cue reliably predicts a reward. The cue appears, but no reward follows. What does the standard account say dopamine neurons do at the moment the reward should have come?", "options": ["Fire a large burst", "Stay exactly at their usual level", "Dip below their usual level"], "answer": 2, "explain": "The outcome was worse than predicted, so the prediction error is negative and firing dips. The burst already happened earlier, at the cue."}
```

```myth
Myth: Prediction error means dopamine just codes surprise.
Fact: The signal has a direction (better or worse than expected), and newer work links the same signal to motivation, vigour and effort, not only to learning.
```

## Wanting is not liking

Kent Berridge and Terry Robinson have argued for many years that dopamine is not mainly about pleasure. They split reward into two parts:

- **"Liking"** is the pleasure of a reward when you get it. It depends on a smaller set of **hedonic hotspots**, small patches within the brain's limbic (emotional) circuits, and not mainly on dopamine.
- **"Wanting"**, or **incentive salience**, is the motivational pull that makes a reward and its cues attractive and worth pursuing. It depends on a large, widespread system centred on mesolimbic dopamine.

How do you measure liking in a rat? One way is **taste reactivity**: the rat's facial reactions to a taste, used as a sign of how pleasant it is.

```study
{"who": "Berridge and Robinson", "year": "1998", "title": "What is the role of dopamine in reward: hedonic impact, reward learning, or incentive salience? Brain Research Reviews, 28(3)", "method": "A review of animal evidence, including a new study in which a chemical (6-hydroxydopamine) was used to deplete dopamine in rats' brains. Liking was measured by the rats' taste reactions.", "sample": "Rats. The number was not confirmed for this course.", "result": "With up to 99% of dopamine depleted in the nucleus accumbens and neostriatum, rats' taste reactions, the measure of liking, were intact. But they no longer sought rewards as before.", "status": "mixed", "statusNote": "The authors' 2016 review says evidence for the theory has continued to grow, but how far it carries over to human pleasure, and dopamine's exact role, are debated.", "href": "https://doi.org/10.1016/S0165-0173(98)00019-8"}
```

The opposite experiment points the same way. When Wyvell and Berridge (2000) injected amphetamine, which boosts dopamine, into rats' nucleus accumbens, cue-triggered pursuit of sugar went up. Liking did not.

So lowering dopamine reduced wanting and left liking alone, and raising dopamine increased wanting and left liking alone. Try it in a cartoon version of the two systems.

```viz
reward-wanting-liking
```

## Why this matters for addiction

The **incentive-sensitisation theory** of addiction builds directly on this split. It says repeated drug use can **sensitise** the wanting system, making it overreact. Cues linked to the drug, such as a place, a smell or a ritual, then trigger intense craving, even when the drug itself is no longer much enjoyed.

That helps explain something puzzling about addiction: compulsion without pleasure. People can want a drug desperately while saying they barely enjoy it any more.

```myth
Myth: Addiction is just chasing too much pleasure.
Fact: In the incentive-sensitisation view, craving can persist or grow while liking declines. The problem is runaway wanting, not runaway enjoyment.
```

## One signal for learning and for effort

Newer work has asked whether dopamine is about learning or about motivation. Hamid and colleagues (2016) measured dopamine release in rats' nucleus accumbens at several timescales.

- **Over minutes**, dopamine rose and fell with the rate of reward and with how vigorously the rats worked.
- **Over seconds**, it tracked an estimate of future reward and carried prediction errors of the temporal-difference kind.
- Changing dopamine altered the rats' willingness to work.

The authors' conclusion is that a single, fast-changing signal, the reward available for investing effort, serves both learning and motivation. That study has not been directly replicated, but it fits other findings.

## Back to the snack

Now the afternoon craving makes sense. Cues (the time of day, the packet, the advert) carried a learned prediction, and the wanting system turned that into a strong pull. When you ate it, the pleasure came from a different, smaller system, which had no reason to match the pull.

Knowing that wanting and liking can come apart does not make cravings vanish. But it gives you a useful question to ask: am I going to *enjoy* this, or do I just *want* it?

```note What researchers still argue about
**Learning, motivation, or both?** Is dopamine's core role to teach (prediction errors), to energise (wanting and vigour), or both through one signal, as Hamid and colleagues suggest?

**From rats to people.** How well do rat measures of liking and wanting, such as taste reactions and lever pressing, carry over to human experience?

**Many dopamine cells, many jobs?** Different groups of dopamine neurons may serve different functions, and how they divide the work is unresolved.
```
