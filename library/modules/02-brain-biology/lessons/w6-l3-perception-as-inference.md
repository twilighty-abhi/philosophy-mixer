---
module: 2
week: 6
lesson: 3
title: Perception as inference (illusions, Gestalt, context)
objectives:
  - Distinguish bottom-up from top-down processing.
  - Explain Gestalt grouping, colour constancy and the Müller-Lyer illusion, including the cross-cultural evidence.
  - Describe optimal cue combination as Bayesian-style inference.
---

## Hook
In 2015 a photo of a dress split the internet: some saw blue and black, others white and gold. Same pixels, different experiences. What does that say about how seeing works?

## Core ideas
1. **The data are ambiguous.** The image on your retina is flat, and many different 3D scenes could produce it. A white shirt in shadow and a grey shirt in sunlight can send the same light. The brain must pick the most likely cause.
2. **Perception as inference.** Helmholtz called this "unconscious inference"; Richard Gregory called perceptions "hypotheses". The brain combines **bottom-up** signals (from the senses) with **top-down** knowledge (expectations, context, experience).
3. **Gestalt principles.** In the early 20th century, Wertheimer, Köhler and Koffka described how we group elements: proximity, similarity, continuity, closure, common fate, and figure versus ground. "The whole is different from the sum of its parts." These are descriptive rules, not explanations, but modern work (see Wagemans and colleagues' 2012 review) links them to how the visual system estimates object structure.
4. **Constancies.** The brain keeps size, shape, brightness and colour roughly stable despite changes in viewing conditions. Land and McCann's work showed that colour judgements depend on comparisons with surroundings. The dress image is thought to differ among people because they assume different lighting (daylight or artificial) when discounting the illuminant.
5. **Illusions as diagnostic tools.** Illusions are not "errors" so much as the system's best guesses applied where they do not fit. In the **Müller-Lyer illusion** two equal lines look unequal depending on arrow-like tips. One explanation, the carpentered-world hypothesis, proposes that people raised among right-angled buildings learn to read those cues as depth.
6. **Cue combination.** When vision and touch both estimate an object's size, humans weigh each cue by its reliability, close to what an ideal statistical observer (Bayesian-style) would do. Blur the visual image and touch gets more weight.
7. **Context shapes perception.** Context (the McGurk effect in lesson 7.1, sentences with noisy words, the same grey patch looking light or dark) shows perception depends on the whole scene.

## Key studies
- **Segall, Campbell and Herskovits (1963), "Cultural differences in the perception of geometric illusions", Science.** DOI 10.1126/science.139.3556.769. Design: illusion tasks given to people in 15 societies (abstract). Finding: the abstract reports substantial differences between societies of two types in susceptibility to geometric illusions, and suggests different habits of perceptual inference related to cultural and ecological factors. The commonly cited detail that Western groups were more susceptible to the Müller-Lyer figure is from the wider literature (including Henrich et al. 2010) and I did not read it in the paper itself. Replication status: mixed. The pattern of cultural differences has been reported repeatedly, but interpretation (carpentered environment, versus age, education, or testing method) remains disputed. Source: Henrich, Heine and Norenzayan 2010 discuss it as a case of WEIRD bias (secondary; not re-read for this check). Verified: true.
- **Henrich, Heine and Norenzayan (2010), "The weirdest people in the world?", Behav Brain Sci.** DOI 10.1017/S0140525X0999152X. A review arguing that psychology's samples (Western, educated, industrialised, rich, democratic) are unusual; uses the Müller-Lyer illusion as an example. Status: not-tested (review; widely cited and its main point is well supported). Verified: true.
- **Ernst and Banks (2002), "Humans integrate visual and haptic information in a statistically optimal fashion", Nature.** DOI 10.1038/415429a. Design: observers judged the height of a ridge using sight, touch or both, with visual noise varied. Sample: small (not stated in the abstract; I did not confirm it). Finding (abstract): a maximum-likelihood integrator built from separately measured visual and haptic variances behaved very similarly to humans; vision dominates when its variance is lower than the haptic variance. Status: replicated in many cue-combination studies (mixed for some cross-sense cases, where people deviate from optimal); this status is from general literature that I did not check. Verified: true for the citation; status source unconfirmed.
- **Lafer-Sousa, Hermann and Conway (2015), "Striking individual differences in color perception uncovered by 'the dress' photograph", Curr Biol.** DOI 10.1016/j.cub.2015.04.053. Design: free-response online survey (N = 1,401) plus a colour-gamut matching task. Finding: most people said white/gold or blue/black, some said blue/brown; white/gold reports were higher in older people and women; some people switched on re-test, so the image is multistable. The authors hypothesise different internal priors about the illuminant (cool daylight versus warm incandescent), and flipped the percept by adding cues to the illumination. Status: the mechanism is a hypothesis from this paper; I did not check follow-up studies, so "replicated" is not confirmed. Verified: true.
- **Wagemans et al. (2012), "A century of Gestalt psychology in visual perception: I", Psychol Bull.** DOI 10.1037/a0029333. Review. Status: not-tested (review). Verified: true.
- **Gregory (1980), "Perceptions as hypotheses", Phil Trans R Soc B.** DOI 10.1098/rstb.1980.0090. Essay arguing that perceptions are predictions. Verified: true.

## Common misconceptions
- "Illusions show the brain is broken." They show the brain's assumptions working in unusual situations.
- "Seeing is believing." What you see is a constructed best guess.
- "Gestalt is about 'holistic thinking' in general." It began as a specific theory of perceptual organisation.
- "The Müller-Lyer illusion is universal and fixed." Strength varies between people and cultures; some small-scale societies show little or none.

## Disagreements and open questions
- Do expectations really alter perception, or only judgement and memory? (The "top-down penetration" debate; see Firestone and Scholl 2016, not cited here.)
- How literally is the brain Bayesian? Predictive processing is covered in module 4; critics say it can explain everything and so risks explaining nothing.
- What explains the dress: lighting assumptions, blue-yellow daylight priors, or both?

## Visual and lab ideas
- **Illusion gallery with measurement.** Müller-Lyer, Ponzo, Ebbinghaus and checker-shadow; the learner adjusts a comparison line until it looks equal, and the app computes the illusion size. Optional "no-fins" control.
- **Cue conflict slider.** A ridge shown by blurred vision and a mouse-drag "force" cue; blur the vision and watch the weighting shift.
- **Gestalt builder.** Drag dots to see proximity, similarity and closure groupings appear.
- **Dress lab.** Show the photo with adjustable "assumed illuminant" overlay (modelled on the cue-to-illumination manipulation in Lafer-Sousa et al.).

## Quiz seeds
1. A top-down influence on perception is:
   - A. Light hitting the retina (wrong: bottom-up).
   - B. Expectations from past experience (correct).
   - C. Photoreceptor adaptation (wrong).
   - D. Eye movements (wrong).
2. Which is NOT a Gestalt grouping principle?
   - A. Proximity (wrong: it is).
   - B. Closure (wrong: it is).
   - C. Spaced repetition (correct).
   - D. Similarity (wrong: it is).
3. Cue combination research shows that people tend to:
   - A. Use only vision (wrong).
   - B. Weight cues by reliability (correct).
   - C. Average cues equally (wrong).
   - D. Ignore touch when sight is available (wrong).
4. A good explanation of the dress disagreement is:
   - A. Different pixels on different screens (wrong: the same image differs across people).
   - B. Different assumed lighting (correct).
   - C. Colour blindness in half the population (wrong).
   - D. Retina damage (wrong).
5. Written: Why does the cross-cultural Müller-Lyer evidence matter for how psychologists choose samples?

## Flashcard seeds
- Q: What is bottom-up processing? A: Perception driven by incoming sensory data.
- Q: What is top-down processing? A: Perception shaped by expectations, knowledge and context.
- Q: Name four Gestalt principles. A: Proximity, similarity, continuity, closure (also common fate, figure-ground).
- Q: What is perceptual constancy? A: Stable perception of size, shape or colour despite changes in viewing conditions.
- Q: What is the carpentered-world hypothesis? A: Experience with right-angled environments makes people more susceptible to the Müller-Lyer illusion.
- Q: How do people combine senses? A: Roughly weighting each by its reliability.
- Q: What does WEIRD stand for? A: Western, educated, industrialised, rich, democratic.

## Go deeper
- Primary paper: Ernst and Banks (2002), https://doi.org/10.1038/415429a. Why: classic demonstration of optimal cue combination.
- Book chapter: OpenStax Psychology 2e, chapter 5 (perception sections), https://openstax.org/books/psychology-2e/pages/5-introduction.
- Free lecture: Open Yale Courses PSYC 110 guest lecture "Brain and Perception" (Marvin Chun), https://oyc.yale.edu/psychology/psyc-110/guest-lecture-1 (page confirmed to load; I did not watch it). Why: introductory lecture on perception and the brain. No free lecture specifically on cue combination or the dress was found in the course list.

## Sources
segall1963, henrich2010, ernst2002, lafersousa2015, wagemans2012, gregory1980, land1971, openstax-psych2e-ch5, yale110-guest-chun
