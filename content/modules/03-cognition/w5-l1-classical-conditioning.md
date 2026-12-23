---
title: Classical conditioning
minutes: 40
summary: How experience wires in automatic reactions, from Pavlov's dogs to the food you can no longer face. The key modern idea is that this kind of learning is about prediction, not just things happening together.
---

The sound of a dentist's drill reaches you from the next room, and your stomach tightens. Nobody is touching your teeth. Years ago you were ill after eating a particular dish, and now even its smell turns your stomach, although you know perfectly well it was not the cause.

Nobody taught you these reactions in words. Experience wired them in.

```check
{"id": "hook", "q": "In the dentist example, what has your body learned?", "options": ["That the sound of the drill predicts something unpleasant", "That dentists are bad people", "Nothing: the tension is a reflex you were born with"], "answer": 0, "explain": "You were not born tensing at drill sounds. The sound has come before discomfort often enough that it now triggers a reaction on its own. That is classical conditioning: learning that one thing predicts another."}
```

## Pavlov's discovery

Pavlov observed that dogs began to salivate to a neutral signal, such as a bell, that had repeatedly come just before their food. The bell on its own had come to make them salivate.

**Classical conditioning** (also called **Pavlovian conditioning**) is learning that one stimulus predicts another. It needs four terms, and they are worth getting straight now because the rest of the lesson uses them.

- The **unconditioned stimulus (US)** is the thing that triggers a response without any learning: the food.
- The **unconditioned response (UR)** is that unlearned response: salivating to the food.
- The **conditioned stimulus (CS)** is the once-neutral signal that comes to trigger a response: the bell.
- The **conditioned response (CR)** is the learned response to the signal: salivating to the bell.

"Unconditioned" means unlearned. "Conditioned" means learned.

```study
{"who": "Pavlov", "year": "1927", "title": "Conditioned reflexes. Oxford University Press (book)", "method": "Dogs were repeatedly given a neutral signal just before food, and their salivation to the signal was measured.", "sample": "Dogs. Numbers are not given here.", "result": "The signal alone came to produce salivation.", "status": "replicated", "statusNote": "The core phenomena of classical conditioning have been reproduced across many species."}
```

## Learning, unlearning and returning

Three things happen over time, and the simulator below lets you produce each one.

**Acquisition** is the build-up of the conditioned response over repeated pairings of CS and US.

**Extinction** is what happens when the CS keeps appearing without the US. The bell rings, no food comes, and over many trials the salivation fades.

**Spontaneous recovery** is the surprise. After extinction, give the animal a rest, then sound the bell again. The response comes partly back, with no new pairings at all.

Spontaneous recovery is the clue to what extinction really is. If extinction had erased the original learning, there would be nothing to recover. A review of the research on extinction by Bouton (2004) concludes that extinction does not destroy the original learning. It creates *new* learning, "the bell now means nothing", which sits on top of the old and depends heavily on context.

Start with **Acquisition**, then **Then extinction**, then **Then a rest**. Tick the box to see the two memories the model keeps.

```viz
classical-conditioning-simulator
```

Three things to notice. During extinction, the response falls, but the green line (the original learning) does not move at all: the red line rises to cancel it. After the rest, part of the response returns, because the newer extinction learning has weakened while the original has not. Finally, change the learning rate: a higher rate means a bigger step after each surprise, so both acquisition and extinction happen faster.

```myth
Myth: Extinction erases a learned association.
Fact: Extinction appears to add competing new learning on top of the old. The original association survives, which is why a response can return after a rest or in a new setting.
```

Two more terms. **Generalisation** is when the CR also occurs to stimuli similar to the CS, such as a bell of a slightly different pitch. **Discrimination** is learning, with training, to tell them apart: responding to one tone but not the other.

## It is about prediction, not just pairing

For a long time, conditioning was thought of as simple association by repetition: put two things together in time often enough, and they become linked. Rescorla's 1968 experiment with rats is the classic challenge to that view.

```study
{"who": "Rescorla", "year": "1968", "title": "Probability of shock in the presence and absence of CS in fear conditioning. Journal of Comparative and Physiological Psychology, 66(1)", "method": "Rats heard a tone (the CS) and received shocks. The chance of a shock while the tone was on, and while it was off, was varied.", "sample": "Rats; group sizes not confirmed for this course.", "result": "When shock was as likely without the tone as with it, the tone produced no fear, even though tone and shock often occurred together. When shock came only during the tone, there was substantial conditioning.", "status": "not-tested", "statusNote": "The contingency idea underlies later models of learning, but the course found no replication study to read. These details come from secondary summaries; the original paper could not be opened.", "href": "https://doi.org/10.1037/h0025984"}
```

What matters is **contingency**: how well the CS predicts the US, not just how often they meet. If shocks arrive whether or not the tone is on, the tone tells the rat nothing new. Accounts of the paper also report the reverse case: when shock was *less* likely during the tone, the tone came to signal safety. That detail, like the rest of this paper's specifics, is from secondary sources.

Try it. Pay attention to the count of tone-shock pairings in the middle setting.

```viz
conditioning-contingency-explorer
```

```check
{"id": "contingency", "q": "In a Rescorla-style experiment, a tone and a shock occur together 50 times. But shocks are just as frequent when the tone is off. What does the animal learn about the tone?", "options": ["Strong fear, because there were 50 pairings", "Little or nothing, because the tone does not predict the shock", "Fear of the box, but strong fear of the tone as well"], "answer": 1, "explain": "Pairings are not enough. The tone adds no information about when shocks come, so it gains little or no fear. In this situation the background, which is always present, predicts the shocks just as well."}
```

## Surprise drives learning

In 1972 Rescorla and Wagner turned this into a simple rule, now called the **Rescorla-Wagner model**. Learning happens when the outcome is surprising. On each trial, the change in how strongly the CS predicts the US is proportional to the gap between what happened and what was expected.

That gap is called the **prediction error**. Early in training the food is a big surprise, so learning is fast. As the bell comes to predict the food, the surprise shrinks, and so does each step of learning. That is why the acquisition curve in the simulator bends and levels off. In the next lesson you will see that certain brain cells seem to signal something very like this prediction error.

```myth
Myth: Conditioning is just association by repetition.
Fact: Prediction and contingency matter. A signal paired many times with an outcome is learned only if it tells the animal something it did not already expect.
```

## Not every pairing is equal

If conditioning were only about prediction, any signal should be as easy to link to any outcome. Garcia and Koelling showed otherwise.

```study
{"who": "Garcia and Koelling", "year": "1966", "title": "Relation of cue to consequence in avoidance learning. Psychonomic Science, 4", "method": "Rats drank water that came with either a taste cue (sweet) or an audiovisual cue (bright and noisy). Drinking was then followed by either illness or shock.", "sample": "Rats; group sizes not confirmed for this course.", "result": "Illness produced aversion to the sweet water but not to the bright-noisy water. Shock produced avoidance of the bright-noisy water but not of the sweet water.", "status": "not-tested", "statusNote": "The 'Garcia effect' is widely cited, but the course found no exact replication to read, and the details come from secondary summaries.", "href": "https://doi.org/10.3758/BF03342209"}
```

So rats readily linked taste with illness and sights and sounds with pain, but not the other way round. This is called **biological preparedness**: organisms are tuned to learn some associations more easily than others. A plausible reason is that, in nature, what you ate is a better guess at why you feel sick than a noise you heard. The same tuning may be behind the dish you can no longer face.

## Little Albert: a famous but weak study

Almost every textbook tells the story of "Little Albert". In 1920 Watson and Rayner reported that they had conditioned a baby to fear a white rat by pairing it with a loud noise.

```study
{"who": "Watson and Rayner", "year": "1920", "title": "Conditioned emotional reactions. Journal of Experimental Psychology, 3(1)", "method": "A white rat was shown to an infant together with a sudden loud noise, and his reactions were observed.", "sample": "One infant, \"Albert B.\"", "result": "Reported that the infant came to show fear of the rat, which the authors presented as conditioned fear.", "status": "disputed", "statusNote": "A single-case demonstration with loose methods. No replication attempt exists, and even the child's identity is contested.", "href": "https://doi.org/10.1037/h0069608"}
```

It is a poor study. There was one infant. The procedure was informal. The evidence of clear or lasting fear is thin. And it raises serious ethical problems. Even who Albert was is disputed: Beck, Levinson and Irons (2009) proposed a child named Douglas Merritte, and Powell and colleagues (2014) argued for a different child, Albert Barger.

The fair conclusion is that Little Albert *illustrates* the idea that fears can be learned. It is not strong evidence for it.

```myth
Myth: Little Albert proved that phobias are conditioned.
Fact: It was a single, loosely run case. Later research shows fear learning is shaped by preparedness and by thinking, not by simple pairing alone.
```

## Where you meet it

Classical conditioning is not only about dogs. It operates in people, in fear, in taste aversion and in reactions to cues linked with drugs. Some patients develop conditioned nausea to the clinic where they are treated. Advertising often tries to link a product with good feelings, a topic for module 8. And **exposure therapy** for fears is built on extinction: it lets the feared signal occur without the feared outcome, so new learning can form.

Once you know the pattern, you start to see it everywhere: the ringtone that makes your heart jump, the song that brings back a place, the smell of a hospital.

```note What researchers still argue about
**Awareness.** Does conditioning in people work without awareness of what predicts what, or does it need the person to notice the link?

**Association or expectation?** How much of conditioning is explained by simple associations, and how much by cognitive models in which the learner forms expectations?

**Who Little Albert was.** Two candidates have been proposed, and what happened to him is still argued about.
```
