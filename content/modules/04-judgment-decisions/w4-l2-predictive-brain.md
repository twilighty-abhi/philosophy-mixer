---
title: The brain as a prediction machine
minutes: 40
summary: The idea that the brain constantly guesses what its senses are about to report, and learns from the misses. You will meet prediction errors, precision and active inference, and see which parts of the theory have evidence behind them and which are still promises.
---

Take a hollow rubber face mask, the kind sold for parties, and look at it from the back. You are looking into a hollow. The nose points away from you. Yet most people see a normal face with its nose pointing towards them, even when they know perfectly well it is hollow. Turn the mask slowly and the face seems to swivel the wrong way.

Your visual system has the depth information. It overrules it.

```check
{"id": "hook", "q": "Why might a visual system built to see the world accurately insist on seeing the hollow mask as a normal face?", "options": ["Because the eyes cannot detect depth at all", "Because a strong expectation that faces bulge outwards outweighs the depth signals", "Because the mask is a trick of the lighting and looks the same either way"], "answer": 1, "explain": "The depth signals are there, but you have seen thousands of faces and all of them bulged outwards. That expectation is so strong that it wins. This lesson is about a theory that makes that kind of trade-off its central idea."}
```

## Perception as a best guess

Your eyes do not hand your brain a finished picture. They send patterns of light that are noisy, incomplete and ambiguous. The same pattern on the retina could come from many different scenes.

Since the 19th century, when Helmholtz proposed it, one influential idea has been that **perception is inference**: the brain works out the most probable cause of its sensory signals, the way a detective works out the most probable culprit from clues. You saw the maths for this in the last lesson. Perception, on this view, is Bayes' rule running all the time.

## Predict, compare, correct

**Predictive processing** (also called **predictive coding**) turns that old idea into a specific scheme. It has three steps that repeat constantly.

1. The brain keeps a **model** of the world: its current best guess about what is out there.
2. From that model it generates a **prediction** of the signals it should be receiving right now.
3. It compares the prediction with the signals that actually arrive. The mismatch is called a **prediction error**. The error is what gets passed on, and it is used to revise the model.

An everyday example: you reach for a carton of milk you think is full, and it is nearly empty. Your arm jerks upwards. The prediction (heavy) met the signal (light), and the error was large enough for you to notice.

The scheme is arranged in a **hierarchy**. Higher levels predict slow, abstract causes, such as "this is a face". Lower levels predict fine detail, such as edges and patches of light. Each level sends predictions down to the level below and receives errors back up. If a lower level's input is exactly what was predicted, there is little to report. If it is surprising, the error signal is strong.

```myth
Myth: On this theory, the brain only predicts and ignores the world.
Fact: The errors come from the world, and they are what keep the predictions honest. A model that ignored its errors would never learn anything.
```

## The first model

```study
{"who": "Rao and Ballard", "year": "1999", "title": "Predictive coding in the visual cortex: a functional interpretation of some extra-classical receptive-field effects. Nature Neuroscience", "method": "A computer model, not an experiment on people. A layered network in which each level predicted the activity of the level below was trained on natural images.", "sample": "No human participants. The model was trained on images of natural scenes.", "result": "The trained model reproduced some puzzling behaviour of real neurons in visual cortex, such as end-stopping: some cells respond less to a line that runs on past the small patch of the visual field they watch.", "status": "mixed", "statusNote": "A 2020 review of the brain evidence (Walsh and colleagues) found support for some predictions, such as weaker responses to expected stimuli, but those findings also have other possible explanations.", "href": "https://doi.org/10.1038/4580"}
```

Be clear about what this shows. A model that works by prediction can reproduce some features of real neurons. That makes the idea plausible. It does not show that the brain actually works this way, because other models might reproduce the same features.

## Precision: how much to trust an error

Not every error deserves the same response. A surprise in a clear, well-lit view should change your mind more than a surprise in fog. So the brain is thought to estimate the reliability of each signal as well as its content. This reliability is called **precision**, exactly as in the last lesson, where each clue was weighted by its precision.

Errors with high precision move beliefs a lot. Errors with low precision are discounted. This is called **precision weighting**.

The hollow mask now makes sense. The expectation that faces bulge outwards is held with very high precision. The depth signals that say "hollow" are weaker by comparison. The error is discounted, and you see a normal face.

Precision weighting also gives the theory its account of **attention**. Paying attention to something, on this view, means turning up the precision on those signals, so that their errors count for more.

Try the trade-off yourself. The hidden cause below sits still, then jumps. The blue belief learns only from its prediction errors. Change how much weight it gives them.

```viz
predictive-error-updater
```

Three things to notice. With a high weight, the belief catches the jump quickly but wobbles with every noisy signal. With a low weight, it is calm but slow, and it clings to the old value long after the world has changed. And when you turn up the noise, the best weight goes down: noisy signals deserve less trust.

```check
{"id": "precision", "q": "In predictive processing, what is attention?", "options": ["Switching predictions off so you see the raw input", "Raising the precision, and so the weight, of selected signals", "A separate system with no role in inference"], "answer": 1, "explain": "Attention is modelled as turning up the precision on chosen signals, so that their prediction errors have more influence on what you believe."}
```

## Acting on predictions

There are two ways to reduce a prediction error. You can change your model to fit the world. Or you can change the world to fit your model.

The second is called **active inference**. If you predict that you are holding a cup of tea, one way to make that prediction come true is to reach out and pick up the cup. Moving your eyes to where you expect something to be is the same trick. On this view, perception and action are two sides of one process.

## The grand version

Friston has proposed something much broader, the **free-energy principle**. It is a mathematical proposal that living systems act to keep themselves out of surprising states, and that minimising prediction error is how they do it.

```myth
Myth: "Free energy" means the energy the brain uses.
Fact: It is a mathematical quantity from statistics, tied to how surprising the incoming signals are for the model. It has nothing to do with calories or electricity.
```

The free-energy principle is more a unifying framework than a single testable claim. Critics say it is hard to imagine an observation that would show it to be false. The philosopher Andy Clark's 2013 article, published with open peer commentary from many researchers, is the best-known attempt to set out what the whole approach could mean for the study of mind.

The approach has also been applied to puzzles in perception. Hohwy, Roepstorff and Friston argued in 2008 that **binocular rivalry**, where each eye is shown a different image and perception flips back and forth between them, happens because the brain cannot find one stable explanation for both. Like most of these applications, it is a proposal with mixed support, not a settled result.

## A cautious clinical link

The theory suggests a way of thinking about hallucinations and delusions in **psychosis**: perhaps the balance between prior beliefs and prediction errors goes wrong. This is a hypothesis under active research, not an established explanation, and nothing here is clinical advice.

```study
{"who": "Powers, Mathys and Corlett", "year": "2017", "title": "Pavlovian conditioning-induced hallucinations result from overweighting of perceptual priors. Science", "method": "People took part in a conditioning task designed to produce conditioned hallucinations: reporting a perception that was not actually presented. Brain imaging and computer modelling were added.", "sample": "Four groups that differed in whether people heard voices and whether they were seeking treatment. Group sizes are not given in the abstract.", "result": "People who heard voices, both those seeking treatment and those not, were more prone to the conditioned hallucination. The modelling suggested they relied more heavily on their prior expectations.", "status": "not-tested", "statusNote": "No independent replication was found. The study is widely cited, but it is one set of groups.", "href": "https://doi.org/10.1126/science.aan3458"}
```

The picture is not tidy. A 2018 review by Sterzer and colleagues notes that some studies point to weakened prior beliefs in psychosis and others to stronger ones. Which way the imbalance goes is disputed.

```myth
Myth: Perception is just a hallucination.
Fact: Some authors call perception a "controlled hallucination" as a metaphor. The key word is controlled: the brain's guesses are constantly checked and corrected by sensory evidence.
```

## What to take away

Predictive processing gives you a useful way to think about your own mind. What you perceive is partly what you expected to perceive. Strong expectations can override weak evidence, which is efficient most of the time and misleading some of the time. And learning happens at the misses.

Hold the theory loosely, though. It is a large and productive family of models with mixed support. Its narrow claims, such as weaker brain responses to expected stimuli, have some evidence. Its grand claims, that one principle explains all of mind and life, are much harder to test.

```note What researchers still argue about
**Do neurons really code prediction errors?** Some brain data fit the theory, but the same data can often be explained by other schemes (Walsh and colleagues 2020).

**One principle or a toolbox?** Supporters see prediction-error minimisation everywhere. Sceptics think the brain uses many different tricks, and that a theory flexible enough to cover all of them risks explaining nothing.

**Priors in psychosis: too strong or too weak?** Studies point both ways (Sterzer and colleagues 2018; Corlett and colleagues 2019), and the answer may differ between symptoms or stages of illness.
```
