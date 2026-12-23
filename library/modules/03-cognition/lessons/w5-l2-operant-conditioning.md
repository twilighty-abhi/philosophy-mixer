---
module: 3
week: 5
lesson: 2
title: Operant conditioning and reward learning
objectives:
  - Define reinforcement, punishment and the four schedules of reinforcement.
  - Explain why variable schedules produce persistent responding.
  - Connect operant learning to dopamine prediction-error signals.
---

## Hook
Why is a slot machine so hard to walk away from, while a vending machine that works every time is easy to ignore the moment it breaks? The answer lies in how rewards are scheduled.

## Core ideas
1. **Operant (instrumental) conditioning** is learning from the consequences of your own actions. Behaviour followed by a good outcome becomes more likely; behaviour followed by a bad outcome becomes less likely.
2. **Thorndike's law of effect (1898):** cats escaping puzzle boxes gradually repeated actions that led to escape and dropped others. Skinner (1938) built on this with controlled chambers and automated records of responding.
3. **Four consequences:** **positive reinforcement** adds something wanted; **negative reinforcement** removes something unpleasant (both raise behaviour); **positive punishment** adds something unpleasant; **negative punishment** removes something wanted (both lower behaviour). Negative reinforcement is not punishment: it increases behaviour.
4. **Shaping and chaining:** building complex behaviour by rewarding successive approximations to the target.
5. **Schedules of reinforcement (Ferster and Skinner, 1957):** *fixed ratio* (reward after a set number of responses, giving fast bursts and a pause after reward); *variable ratio* (reward after an unpredictable number, giving high steady responding and strong resistance to extinction); *fixed interval* (first response after a set time, giving scalloped speed-up near the time); *variable interval* (first response after unpredictable time, giving a slow steady rate).
6. **Persistence:** behaviour learned under variable schedules is slow to extinguish, which is why unpredictable rewards (slots, notifications, some app designs) can be so sticky. OpenStax Psychology 2e (section 6.3, page read) calls variable ratio the most productive and most resistant to extinction and uses gambling as its example, and the Yale PSYC 110 lecture on Skinner uses slot machines for the partial reinforcement effect. I did not read Ferster and Skinner's original data, and the extension to notifications and app design is an inference, not something tested in a study I read.
7. **Punishment limits:** punishment can suppress behaviour but may produce fear, avoidance and aggression and does not teach what to do instead. OpenStax Psychology 2e (page read) says punishment may teach fear and may make children more aggressive, notes Skinner's advice to weigh punishment against its possible negative effects, and says experts favour reinforcement. A meta-analysis of parental corporal punishment (Gershoff, 2002, abstract read) found it associated with more immediate compliance but also more aggression and lower moral internalisation and mental health; that evidence is correlational and about physical punishment of children only. The clause "does not teach what to do instead" was not confirmed in either source.
8. **Cognitive and biological limits:** learning is constrained by preparedness (week 5 lesson 1) and by expectations. Animals form a map of the situation rather than just chains of responses. 
9. **Brain basis: reward prediction error.** Schultz, Dayan and Montague (1997) summarised recordings from dopamine neurons in monkeys: these cells fire when a reward is better than expected, stay at baseline when it is as expected, and dip when it is worse than expected. This matches the prediction error term in the Rescorla-Wagner model, and links learning theory to the brain. Dopamine is therefore better described as a learning and prediction signal, not simply a "pleasure chemical" (module 5 returns to this).
10. **Applications:** token economies, behaviour therapy, training, habit design and game design all use operant principles.

## Key studies
- **Thorndike (1898).** Animal intelligence: an experimental study of the associative processes in animals. Psychological Review Monograph Supplements. DOI 10.1037/h0092987 (confirmed through doi.org: Psychological Review Monograph Supplements 2(4), 1898, pages i-109). Design: cats in puzzle boxes; the sample size was not checked. Status: the law of effect is stated in OpenStax Psychology 2e and the Yale and MIT lecture pages mention Thorndike's cats, but I read no replication; not-tested. Verified: true for the bibliographic details (metadata confirmed).
- **Skinner (1938).** The behavior of organisms. Appleton-Century. Book. Verified: true (existence only).
- **Ferster and Skinner (1957).** Schedules of reinforcement. Appleton-Century-Crofts. Book. Status: schedule patterns replicated widely. Verified: true (existence only).
- **Schultz, Dayan and Montague (1997).** A neural substrate of prediction and reward. Science 275(5306). DOI 10.1126/science.275.5306.1593. Design: a theory paper combining dopamine neuron recordings in primates with temporal difference learning. The abstract (read) says dopaminergic neurons in the primate have fluctuating output that apparently signals changes or errors in predictions of future rewarding events; the specific pattern of firing above expectation, baseline when expected and dips when worse is from my background knowledge and was not in the abstract. Status: replicated and extended (replication-status.json cites a neuroimaging meta-analysis, Garrison et al. 2013, showing striatal prediction-error coding in humans, which is conceptual support; direct replication of the monkey recordings was not read). Verified: true (abstract read).
- **Garcia and Koelling (1966).** DOI 10.3758/BF03342209, as above, for biological constraints. Verified: true.

## Common misconceptions
- *"Negative reinforcement means punishment."* It increases behaviour by removing something aversive.
- *"Dopamine is the pleasure molecule."* It is more closely tied to prediction, motivation and learning.
- *"Rewards always increase motivation."* External rewards can sometimes reduce intrinsic motivation (module 5).
- *"Skinner thought the mind did not exist."* He treated mental events as behaviour to be explained, a position that is widely criticised.

## Disagreements and open questions
- How far operant principles explain human behaviour, language and complex habits.
- What exactly dopamine encodes: prediction error, motivation (wanting), or other signals.
- Role of conscious expectation versus automatic learning.

## Visual and lab ideas
- **Conditioning simulator (lab):** a virtual pigeon or rat presses a lever. The learner chooses fixed ratio, variable ratio, fixed interval or variable interval, then sees a cumulative record (steady lines, steps and scallops) and the response during extinction.
- **Prediction error animation:** a neuron trace shows firing for unexpected reward, shifting to the cue after learning, then dipping when a predicted reward is omitted.
- **Consequence matrix:** a 2x2 chart (add or remove, pleasant or unpleasant) where the learner sorts example scenarios.

## Quiz seeds
1. Taking away a loud alarm when you buckle your seatbelt is (a) negative reinforcement [correct]; (b) positive punishment, no; (c) negative punishment, no; (d) extinction, no.
2. Which schedule gives the highest persistence after rewards stop? (a) Variable ratio [correct]; (b) fixed interval, lower; (c) continuous reinforcement, lower; (d) none, no.
3. Dopamine neurons fire strongly when (a) a reward is better than expected [correct]; (b) a reward is exactly as expected, no; (c) nothing happens, no; (d) a reward is worse than expected, they dip.
4. Shaping is (a) rewarding successive approximations [correct]; (b) punishing errors, no; (c) extinction, no; (d) classical conditioning, no.
5. Written: Explain how a notification system could use a variable schedule and why that matters.

## Flashcard seeds
- Q: What is the law of effect? A: Behaviour followed by satisfying outcomes becomes more likely.
- Q: What is positive reinforcement? A: Adding something wanted after a behaviour, increasing it.
- Q: What is negative reinforcement? A: Removing something aversive after a behaviour, increasing it.
- Q: What is a variable ratio schedule? A: Reward after an unpredictable number of responses.
- Q: Which schedule resists extinction most? A: Variable ratio.
- Q: What is shaping? A: Rewarding closer and closer approximations to a target behaviour.
- Q: What does dopamine prediction error signal? A: Whether an outcome was better or worse than expected.

## Go deeper
- Primary paper: Schultz, Dayan and Montague (1997), https://doi.org/10.1126/science.275.5306.1593
- Book chapter: OpenStax Psychology 2e, chapter 6 "Learning", https://openstax.org/books/psychology-2e/pages/6-introduction
- Free lecture: Open Yale PSYC 110, Lecture 4, "Foundations: Skinner", https://oyc.yale.edu/psychology/psyc-110/lecture-4 . I read the page: it covers Thorndike's law of effect, shaping, positive and negative reinforcement, punishment, fixed and variable schedules and the slot-machine example, and criticisms (Tolman's maps, the Garcia effect). Strong fit.

## Sources
thorndike1898, skinner1938, ferster1957, schultz1997, garcia1966, gershoff2002, openstax-psych-ch6, oyc-psyc110-l4, mitocw-learning
