---
module: 4
week: 4
lesson: 2
title: The brain as a prediction machine
objectives:
  - Describe predictions, prediction errors and precision in plain words.
  - Explain what the Rao and Ballard model showed and what it does not show.
  - Link prediction ideas to perception, attention and (briefly) clinical accounts such as psychosis.
---

## Hook
Look at the back of a hollow rubber mask and it looks like a normal, protruding face. Your visual system overrules the depth information. Why would a system built to see the world accurately insist on seeing a face the wrong way round?

## Core ideas
1. **Perception as inference**: since the 19th century (Helmholtz) the idea has been that perception is an inference from noisy sensory data to their probable causes, not a passive recording.
2. **Predictive processing** (also **predictive coding**): the brain keeps a model of the world, generates predictions of incoming sensory signals, and compares them with the actual signals. The mismatch is a **prediction error**, which is sent upward to revise the model.
3. **Hierarchy**: higher levels predict slower, more abstract causes ("a face"), lower levels predict fine details (edges). Each level sends predictions down and errors up. In the original model, neurons carrying errors would respond strongly to unexpected input and weakly to expected input.
4. **Precision weighting**: the brain also estimates how reliable each signal is (its **precision**). High-precision errors change beliefs more; low-precision errors are discounted. In this framework **attention** is turning up the precision on selected signals. This links directly to the reliability-weighted averaging in w4-l1.
5. **Active inference**: the same logic applies to action. Instead of changing the model to fit the world, the system can act to make the world fit the prediction (move the eyes, reach for a cup).
6. **Free-energy principle** (Friston, 2010): a broad mathematical proposal that living systems act to keep surprising states to a minimum; prediction error minimisation is the proposed mechanism. It is more a unifying framework than a single testable experiment.
7. **Clinical applications** (tentative): too much weight on prior beliefs or too little on prediction errors has been proposed as a route to hallucinations and delusions in psychosis; this remains a hypothesis under active research.

## Key studies
- **Rao and Ballard (1999), "Predictive coding in the visual cortex: a functional interpretation of some extra-classical receptive-field effects", Nature Neuroscience.** DOI 10.1038/4580. A computational model, no human participants. Showed that a hierarchical predictive scheme trained on natural images could reproduce effects such as end-stopping in visual cortex neurons. Replication status: `mixed`. Source: Walsh et al. (2020) review finds support for some predictions (suppressed responses to expected stimuli) but with alternative explanations. verified: true.
- **Friston (2010), "The free-energy principle: a unified brain theory?", Nature Reviews Neuroscience.** DOI 10.1038/nrn2787. Theoretical review. Status: `not-tested` as a whole; critics say it is hard to falsify. verified: true.
- **Clark (2013), "Whatever next? Predictive brains, situated agents, and the future of cognitive science", Behavioral and Brain Sciences.** DOI 10.1017/S0140525X12000477. A target article with open peer commentary; philosophical synthesis. Status: `not-tested`. verified: true.
- **Hohwy, Roepstorff and Friston (2008), "Predictive coding explains binocular rivalry: an epistemological review", Cognition.** DOI 10.1016/j.cognition.2008.05.010. Argues that when two images are shown to the two eyes, perception flips because the brain cannot find a single stable explanation. Status: `mixed`. verified: true.
- **Powers, Mathys and Corlett (2017), "Pavlovian conditioning-induced hallucinations result from overweighting of perceptual priors", Science.** DOI 10.1126/science.aan3458. In a conditioning task, voice-hearing individuals, both clinical and non-clinical, were more prone to conditioned hallucinations; modelling indicated stronger reliance on priors. Four groups that differed independently in voice-hearing and treatment-seeking; voice-hearers were significantly more susceptible to the conditioned hallucination, and imaging plus modelling identified processes and a brain circuit behind it (abstract read). Group sizes are not in the abstract, so n is still unconfirmed. Status: `not-tested` independently as of my search. verified: true.
- **Sterzer et al. (2018), "The predictive coding account of psychosis", Biological Psychiatry.** DOI 10.1016/j.biopsych.2018.05.015. Review of how predictive coding might explain psychosis and the competing versions; the abstract says some studies implicate weakened prior beliefs and others stronger priors (abstract read). Status: `disputed` as to which direction the abnormality goes. verified: true.
- **Walsh, McGovern, Clark and O'Connell (2020), "Evaluating the neurophysiological evidence for predictive processing as a model of perception", Annals of the New York Academy of Sciences.** DOI 10.1111/nyas.14321. Review that finds evidence for some predictions and gaps for others. verified: true.

## Common misconceptions
- "The brain only predicts and ignores the world." Errors from the world are what keep predictions honest.
- "Predictive coding is proven." It is a large, productive family of models with mixed support; the strongest parts are narrower than the grand claims.
- "Perception is a hallucination." Some authors use "controlled hallucination" as a metaphor; the claim is that perception is constrained by sensory evidence.
- "Free energy is the same as the energy in the brain." It is a mathematical quantity from statistics.

## Disagreements and open questions
- Do neurons really code prediction errors, or is the same data explained by other schemes (Walsh et al., 2020)?
- Is there one principle explaining all of cognition, or a toolbox?
- In psychosis, are priors too strong or too weak (Sterzer et al., 2018; Corlett et al., 2019)?

## Visual and lab ideas
- **Prediction-error flow.** A layered diagram: top-down arrows carry predicted patterns, bottom-up arrows carry error. The learner switches a stimulus from expected to surprising and watches error activity light up.
- **Hollow mask rotation.** A rotating 3D face mask; the learner reports when depth flips and sees how prior expectation resists the flip.
- **Precision knob.** The learner changes the "noise" in a dot-motion display and the "prior strength"; the app shows how perception changes from data-driven to expectation-driven.

## Quiz seeds
1. A prediction error is: (a) **the difference between expected and actual sensory input** - correct; (b) a conscious mistake - wrong; (c) a memory error - wrong; (d) an illusion - wrong.
2. In predictive processing, attention is: (a) a spotlight with no role in inference - wrong; (b) **raising the precision (weight) of selected signals** - correct; (c) switching off predictions - wrong; (d) a type of memory - wrong.
3. Active inference means: (a) **acting to bring the world into line with predictions** - correct; (b) never acting - wrong; (c) ignoring errors - wrong; (d) guessing randomly - wrong.
4. The status of the free-energy principle is: (a) proven - wrong; (b) **a unifying framework that is hard to test directly** - correct; (c) refuted - wrong; (d) irrelevant to neuroscience - wrong.
5. Written: explain how precision weighting could explain why you see a face in the hollow mask. Model answer: the prior that faces bulge outward is so strong that it outweighs the depth cues; a high-precision prior overrides the sensory error.

## Flashcard seeds
- Predictive processing? The idea that the brain predicts sensory input and updates using errors.
- Prediction error? Mismatch between predicted and actual input.
- Precision? The estimated reliability of a signal.
- Role of attention here? Boosting the precision of chosen signals.
- Active inference? Acting to make the world match predictions.
- Free-energy principle? A broad principle that systems minimise surprise; hard to falsify.
- Rao and Ballard 1999? A hierarchical predictive-coding model that reproduced some visual cortex effects.
- Clinical claim? Psychosis might reflect abnormal weighting of priors versus errors; unresolved.

## Go deeper
- Primary paper: Clark (2013), https://doi.org/10.1017/S0140525X12000477.
- Book chapter: Seth, Being You (2021) and Hohwy, The Predictive Mind (2013) (books; no free copies known), as alternatives; free article: Friston (2010), https://doi.org/10.1038/nrn2787.
- Free lecture: no lecture on predictive processing was found in library/courses/ (syllabus-gaps.md: "None found"). Outside that folder, Anil Seth's TED2017 talk "Your brain hallucinates your conscious reality", https://www.ted.com/talks/anil_seth_your_brain_hallucinates_your_conscious_reality (page opened; he argues perception is the brain's controlled hallucination), fits well. The YouTube video "How the brain shapes reality - with Andy Clark", https://www.youtube.com/watch?v=A1Ghrd7NBtk, exists (title confirmed) but I could not confirm the channel or content, so treat it as unverified.

## Sources
rao1999, friston2010, clark2013, hohwy2008, powers2017, sterzer2018, walsh2020, corlett2019
