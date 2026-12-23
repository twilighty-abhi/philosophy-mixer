---
module: 2
week: 6
lesson: 1
title: From energy to signal (transduction and psychophysics)
objectives:
  - Define transduction and name the receptor type for each sense.
  - Explain thresholds and why signal detection theory replaced the idea of a fixed threshold.
  - Interpret sensitivity (d-prime) versus response bias in a simple detection task.
---

## Hook
In a dim room you see a faint flicker at the edge of your vision. Was it real, or did you want it to be? Two people can look at the same screen and one says "yes, I saw it" while the other says "no", and both can be equally good observers. How can that be?

## Core ideas
1. **The brain never touches the world directly.** Light, air pressure, chemicals and heat are physical energy. Each sense has specialised cells (receptors) that convert that energy into electrical signals neurons can carry. This conversion is called **transduction**. Photoreceptors do it for light, hair cells for sound, mechanoreceptors for touch, nociceptors for damaging stimuli, and chemoreceptors for taste and smell.
2. **Different senses use the same currency.** Every sense ends up as action potentials (see unit 2a). What makes a signal "visual" rather than "auditory" is which pathway and cortex area it reaches, not a special kind of spike.
3. **Psychophysics** is the study of how physical stimulus strength relates to what people report. Gustav Fechner started it in the 19th century. Classic ideas: the **absolute threshold** (the weakest stimulus you can detect) and the **just-noticeable difference** (the smallest change you can notice). Weber's law says the size of that change grows in proportion to the starting intensity: you notice adding 1 candle to 10, but not 1 candle to 1,000.
4. **Sensitivity is remarkable.** In 1942 Hecht, Shlaer and Pirenne calculated that a faint flash seen at threshold delivers about 54 to 148 quanta of blue-green light to the cornea, which after losses in the eye means only about 5 to 14 quanta are absorbed by rods. Because those quanta are spread over roughly 500 rods, each rod involved absorbs a single quantum. A direct test came in 2016: Tinsley and colleagues used a single-photon source and found that people detected one photon at the cornea at a rate significantly above chance (the effect is small, and the rate was only modestly above guessing).
5. **There is no fixed threshold.** Detection depends on both the stimulus and the observer's decision rule. **Signal detection theory** (SDT) models this: on each trial there is internal "noise" (random neural activity) and, on signal trials, noise plus signal. The observer sets a **criterion**: say "yes" if internal activity exceeds it. This gives four outcomes: hit, miss, false alarm, correct rejection.
6. **Two numbers, not one.** SDT separates **sensitivity** (d-prime, how far apart the noise and signal distributions are) from **bias** (where the criterion sits). A cautious observer and a liberal observer can have the same d-prime but very different hit and false-alarm rates. Payoffs shift the criterion: if missing a tumour is costly, a radiologist should say "yes" more often.
7. **Adaptation.** Receptors respond most to change. Stare at a constant stimulus (a smell, a steady touch) and the response fades. This saves energy and makes novelty stand out.

## Key studies
- **Hecht, Shlaer and Pirenne (1942), "Energy, quanta, and vision", J Gen Physiol.** DOI 10.1085/jgp.25.6.819. Design: human observers in the dark judged faint flashes; the team compared frequency-of-seeing curves with the statistics of photon arrival. Finding (from the abstract): threshold vision needs 54 to 148 quanta at the cornea, which is 5 to 14 absorbed by rods; a separate statistical analysis of how often flashes were seen gave 5 to 8 critical events. The number of observers is not given in the abstract and I did not confirm it. Replication status: replicated. Tinsley et al. (2016), Nat Commun, DOI 10.1038/ncomms12172, used a quantum light source and reported that humans detect a single photon at the cornea with a probability significantly above chance (abstract read via Europe PMC). Source for status: the Tinsley abstract. Verified: true.
- **Tinsley et al. (2016), "Direct detection of a single photon by humans", Nat Commun.** DOI 10.1038/ncomms12172. Design: psychophysics with a single-photon light source. Finding: single photons at the cornea were detected above chance, and reporting a photon was modulated by the presence of an earlier photon (the authors suggest a priming effect on timescales of seconds). Sample size not read. Status: not-tested independently (one study). Verified: true.
- **Stanislaw and Todorov (1999), "Calculation of signal detection theory measures", Behav Res Methods.** DOI 10.3758/BF03207704. A practical guide that gives the formulas for d-prime and criterion from hit and false-alarm rates. Not an experiment. Status: not-tested (methods paper; the maths is standard). Verified: true.
- **Green and Swets (1966), Signal Detection Theory and Psychophysics (book).** The foundational text applying SDT to psychology. Verified: true (the book record exists at Open Library, first published 1966 by Wiley; the contents were not read).

## Common misconceptions
- "Your senses give you a copy of reality." They give a limited, filtered signal (only some wavelengths, frequencies and chemicals), which the brain then interprets.
- "A threshold is a fixed number." It moves with attention, motivation and expectations; SDT shows an observer's "yes" depends on criterion too.
- "Subliminal means the stimulus is too weak to affect you at all." Stimuli below the conscious detection criterion can still influence the brain, but the strong claims about subliminal advertising are mostly unsupported (see modules 3 and 8).

## Disagreements and open questions
- Do thresholds exist at all? Most researchers favour SDT-style continuous models, but "high-threshold" models are still used in some memory research.
- How much do top-down expectations change what is sensed (as opposed to what is reported)? This is argued in the perception literature and returns in lesson 6.3.

## Visual and lab ideas
- **Signal detection lab.** The learner sees a screen of visual noise (static) with a faint patch appearing on half of trials. They click "yes" or "no". The app plots their hit and false-alarm rates on an ROC curve and draws two overlapping bell curves with a movable criterion line. Then a payoff slider ("a miss costs 10 points, a false alarm costs 1") shows how rational criterion shifts.
- **Transduction map.** An interactive body diagram: click each sense, see the stimulus energy, the receptor, and the cortical destination.
- **Adaptation demo.** A steady patch fades, then a flicker restores it (Troxler fading).

## Quiz seeds
1. What does transduction mean?
   - A. Choosing which stimulus to attend to (wrong: that is attention).
   - B. Converting physical energy into neural signals (correct).
   - C. Storing sensory information for a few seconds (wrong: that is sensory memory).
   - D. Combining senses into one percept (wrong: that is multisensory integration).
2. A guard says "intruder!" on 90% of real intrusions and also on 40% of quiet nights. Compared with a guard who says it on 70% and 10%, the first guard is mainly:
   - A. More sensitive (wrong: hit rate rises but false alarms rise more; computing d-prime from the z-scores gives about 1.5 for the first guard versus about 1.8 for the second, so sensitivity is slightly lower).
   - B. More liberal in criterion (correct).
   - C. Hearing less (wrong: no basis for that).
   - D. Showing adaptation (wrong: adaptation is receptor fading).
3. Weber's law says the just-noticeable difference:
   - A. Is constant for all intensities (wrong).
   - B. Grows in proportion to the baseline intensity (correct).
   - C. Shrinks at high intensity (wrong).
   - D. Is zero when attention is high (wrong).
4. In SDT, changing the payoffs mainly changes:
   - A. d-prime (wrong: the signal itself did not change).
   - B. Criterion (correct).
   - C. Receptor type (wrong).
   - D. Noise level in the world (wrong).
5. Written: Explain, in your own words, why two observers with the same d-prime can have different hit rates.

## Flashcard seeds
- Q: What is transduction? A: Conversion of physical energy (light, pressure, chemicals) into electrical signals by receptor cells.
- Q: What is the absolute threshold? A: The weakest stimulus an observer detects some set proportion of the time (often 50%).
- Q: What does Weber's law state? A: The just-noticeable difference is a roughly constant fraction of the baseline intensity.
- Q: What are the four outcomes of a yes/no detection trial? A: Hit, miss, false alarm, correct rejection.
- Q: What does d-prime measure? A: How well the observer separates signal from noise, independent of criterion.
- Q: What is response bias (criterion)? A: The observer's internal cut-off for saying "yes".
- Q: Why do sensory responses fade under constant stimulation? A: Sensory adaptation: receptors favour change over constancy.

## Go deeper
- Primary paper: Hecht, Shlaer and Pirenne (1942), https://doi.org/10.1085/jgp.25.6.819 (classic, readable). Why: shows how quantitative thinking reveals sensory limits.
- Book chapter: OpenStax Psychology 2e, chapter 5 "Sensation and Perception", https://openstax.org/books/psychology-2e/pages/5-introduction. Why: free, covers thresholds and SDT at beginner level.
- Free lecture: MIT OpenCourseWare 9.00SC Introduction to Psychology, "Vision I", https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/pages/vision-i/ (page confirmed to load; I did not watch it). Why: covers how the eye converts light to signals. No free lecture on signal detection theory itself was found in the course list.

## Sources
hecht1942, tinsley2016, stanislaw1999, green1966, openstax-psych2e-ch5, mit9-00sc-vision1
