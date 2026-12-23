---
title: Libet and the neuroscience of decisions
minutes: 40
summary: Brain activity can be measured before people report deciding to move. This lesson covers what Libet and later researchers actually found, how the readiness potential has been reinterpreted, and whether any of it threatens free will.
---

Imagine a scientist shows you a brain recording. A slow wave of activity starts, and only afterwards do you feel the urge to move your hand. Then you move.

If your brain was already on its way before you felt you had decided, who did the deciding?

```check
{"id": "hook", "q": "Headlines have often claimed that experiments like this prove free will is an illusion. What do you think the scientist who ran the best-known version concluded?", "options": ["That free will is an illusion", "That the conscious urge does not start the process, but we might still be able to veto the act", "That the brain activity was caused by the measuring equipment"], "answer": 1, "explain": "Benjamin Libet himself did not conclude that free will is an illusion. He suggested a conscious veto might still operate in the last moments before the movement. Others went further than he did."}
```

## The readiness potential

When you make a voluntary movement, electrodes on your scalp pick up a slow build-up of electrical activity in the second or so beforehand. Recording brain activity this way is called **EEG** (electroencephalography). The slow build-up is called the **readiness potential**, or **RP**. You will also see its German name, Bereitschaftspotential.

Its discovery is usually credited to Kornhuber and Deecke in 1965, though this course could not check the original paper.

The RP tells you that something in the brain is building before a movement. The question Benjamin Libet asked was: where does the conscious feeling of deciding fall on that timeline?

## Libet's clock

In 1983 Libet and three colleagues ran the experiment that made the question famous.

Participants sat watching a clock face with a dot moving quickly round it. Whenever they felt like it, they flicked their wrist. Nobody told them when. Afterwards, each reported where the dot had been at the moment they first felt the urge to move. That reported moment is called **W** (for "will"). Meanwhile, electrodes recorded the RP, and the moment of each movement was recorded too.

```study
{"who": "Libet, Gleason, Wright and Pearl", "year": "1983", "title": "Time of conscious intention to act in relation to onset of cerebral activity (readiness-potential). Brain, 106(3), 623-642", "method": "Participants made a spontaneous wrist flick whenever they wished while watching a fast-moving clock dot. They reported the dot's position when they first felt the urge (W). EEG recorded the readiness potential.", "sample": "5 participants, at least 6 sessions each.", "result": "The RP began before the reported urge: about 350 ms before W in series with no sense of pre-planning (type II), about 800 ms before W in type I series. The often-quoted figures, RP about 550 ms and W about 200 ms before the movement, are not in the abstract.", "status": "disputed", "statusNote": "The basic RP data replicate, but what they mean is contested. Schurger and colleagues (2012, 2021) offer an alternative reading.", "href": "https://doi.org/10.1093/brain/106.3.623"}
```

Look carefully at those numbers. Many books and articles say the RP started about 550 ms before the movement and the urge about 200 ms before it. Those figures fit the paper's type II case, but they come from secondary accounts. What the abstract itself gives is the gap between RP onset and the reported urge: about 350 ms, or about 800 ms in the type I series.

Switch between the figures below. Then switch the reading and watch how the same timeline gets two very different stories.

```viz
libet-rp-timeline
```

Libet's own conclusion was measured. The conscious urge, he argued, does not start the process. Something in the brain is already under way by the time you feel you have decided. But free will might still act as a **veto**: in the last 100 to 200 ms before the movement, you might stop an act your brain had already set going. On this picture, conscious will does not start actions, but it can still decide which ones go ahead. Others went much further and said free will is an illusion, and that is the version that reached the headlines.

```myth
Myth: Libet proved that free will is an illusion.
Fact: Libet himself did not think so; he proposed the conscious veto. And the design has serious limits, set out below, that make the strong conclusion hard to draw.
```

## Seven seconds ahead?

A quarter of a century later, Soon, Haynes and colleagues used **fMRI**, which tracks changes in blood flow in the brain, to ask a related question. Could patterns of brain activity predict which of two buttons, left or right, a person would choose?

```study
{"who": "Soon, Brass, Heinze and Haynes", "year": "2008", "title": "Unconscious determinants of free decisions in the human brain. Nature Neuroscience, 11(5), 543-545", "method": "Participants freely chose to press a left or a right button. A computer program tried to predict the choice from earlier patterns of fMRI activity, and the timing was compared with when the decision entered awareness.", "sample": "14 participants in the scanner, selected from 36 screened.", "result": "Patterns in frontopolar cortex and in a region towards the back of the brain (precuneus and posterior cingulate) predicted the choice 7 seconds before the decision, up to about 10 seconds once the slow fMRI signal is allowed for. Accuracy was only modestly above the 50% chance level.", "status": "disputed", "statusNote": "The same group re-ran the task in a stronger 7 tesla scanner (Bode and colleagues 2011) with the same kind of result. What the decoding means is contested; later critiques were not checked for this course.", "href": "https://doi.org/10.1038/nn.2112"}
```

Why two lead times, 7 and 10 seconds? fMRI does not measure brain cells firing directly. It measures changes in blood flow that follow the activity, and that signal is slow. Allowing for the delay pushes the estimated lead back from about 7 seconds to about 10.

The headline was "your brain decides seconds before you know it". The accuracy is the key detail. The paper's main text gives no single figure. Read from its figures and from secondary accounts, the best accuracy was roughly 60%. Guessing would give 50%.

```check
{"id": "soon", "q": "Soon and colleagues predicted a left-or-right choice from brain activity up to 7 seconds early. Why does that not show the brain had already made the decision?", "options": ["Because the prediction was only modestly better than the 50% you would get by guessing", "Because fMRI cannot measure the brain", "Because nobody in the study pressed a button"], "answer": 0, "explain": "Being right about 60% of the time, at best, when chance is 50% means the earlier activity nudges the odds. It is far from fixing the choice."}
```

## Four reasons for caution

**1. The clock measure is shaky.** W is a person's own report of where a moving dot was when they felt something. That judgement is subjective, and nobody else can check it.

**2. The RP is an average seen looking backwards.** The RP is measured by lining up many trials on the moment of movement and averaging them. So the RP is only found by looking back from movements that happened. That does not show it predicts any single movement.

**3. Prediction is not determination.** Decoding at around 60% leaves most of the outcome unexplained.

**4. The choices are trivial.** Flicking a wrist, or picking a button, with no reason to prefer one option, is very unlike deciding whether to take a job.

## Schurger's reinterpretation

Point 2 led to the most important rethink. In 2012 Schurger, Sitt and Dehaene proposed a different account of what the RP is.

Imagine brain activity that drifts up and down at random all the time. When the drift happens to push it over a threshold, you move. Now collect many movements, line them up on the moment each crossed the threshold, and average what came before. Because every trial ends at the threshold, the average must rise towards it. You get a smooth ramp, even though no single trial contained a plan that started a second earlier.

Try it. Start with one trial, then raise the number averaged.

```viz
libet-noise-accumulator
```

```study
{"who": "Schurger, Sitt and Dehaene", "year": "2012", "title": "An accumulator model for spontaneous neural activity prior to self-initiated movement. PNAS, 109(42), E2904-E2913", "method": "A model in which random neural fluctuations build up and trigger a movement when they cross a threshold, tested against EEG data.", "sample": "A computational model plus EEG data.", "result": "The RP can arise from noise crossing a threshold, seen by averaging backwards from movements. On this view, the RP is not a prepared decision.", "status": "not-tested", "statusNote": "A modelling reinterpretation, not a direct replication. A 2021 review by Schurger, Hu, Pak and Roskies argues that the RP's relevance to free will needs reassessing in this light.", "href": "https://doi.org/10.1073/pnas.1210467109"}
```

```myth
Myth: The readiness potential is the decision being made.
Fact: It may be. But on Schurger's account it is largely background drift that looks like a ramp only because trials are averaged backwards from the movement. What the RP reflects is still debated.
```

## What about decisions that matter?

If the RP is linked to arbitrary drifting, would it still appear when people choose for reasons? Maoz and colleagues tested this in 2019.

Participants chose which charity should receive a $1000 donation. In some trials the choice mattered and called for deliberation. In others it was arbitrary. EEG showed RP-like activity before the arbitrary choices but not before the deliberate ones.

```study
{"who": "Maoz, Yaffe, Koch and Mudrik", "year": "2019", "title": "Neural precursors of decisions that matter: an ERP study of deliberate and arbitrary choice. eLife, 8, e39787", "method": "EEG while participants made either deliberate or arbitrary choices about which charity received a $1000 donation.", "sample": "20 recruited, 18 analysed (2 excluded).", "result": "RP-like activity appeared before arbitrary choices but not before deliberate ones.", "status": "not-tested", "statusNote": "No replication found in this course's sources. One study with 18 people analysed, so treat it as suggestive.", "href": "https://doi.org/10.7554/eLife.39787"}
```

That supports the view that the RP is not what causes deliberate decisions. It is one study of 18 people, though, so it is a pointer rather than a verdict.

## So, is free will in trouble?

Go back to the positions from the last lesson.

A **compatibilist** is not worried. Free will, on that view, never required that decisions come from a conscious spark with no brain activity before it. Of course the brain prepares what you do. The question is whether you act on your own reasons, and these experiments do not test that.

A **libertarian** who needs choices to start in conscious will has more to worry about, if the RP results are read Libet's way. Schurger's reading takes some of the sting out.

And none of this shows determinism is true. A brain pattern that raises the odds of a choice from 50% to around 60% is the opposite of a fixed outcome.

```myth
Myth: The brain decides seven seconds before you do.
Fact: Brain patterns predicted a trivial left-or-right choice only modestly better than chance. That is a weak tilt, not a decision already taken.
```

```note What researchers still argue about
**What the RP is.** Preparation for a movement, accumulated noise, or something else? The 2021 review by Schurger and colleagues argues the question needs reassessing.

**Whether lab choices generalise.** Results from arbitrary wrist flicks and button presses may say little about choices made for reasons. Maoz and colleagues' result is one step towards testing this.

**Whether free will is being tested at all.** Many philosophers say these experiments test a straw man: a notion of free will as an uncaused conscious spark, which they argue few philosophers hold.
```
