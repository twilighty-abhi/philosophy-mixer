---
module: 2
week: 7
lesson: 3
title: Pain
objectives:
  - Separate nociception (the signal) from pain (the experience).
  - Explain gate control theory and its limits, and what pain-insensitivity genetics shows.
  - Evaluate the pain-signature fMRI work, the social pain claim and placebo effects.
---

## Hook
Soldiers with serious wounds sometimes report little pain, while a paper cut can hurt badly. Pain is a warning system, but it does not simply track damage. Why?

## Core ideas
1. **Nociception versus pain.** **Nociceptors** are nerve endings that respond to potentially damaging heat, pressure or chemicals. Their activity is **nociception**. **Pain** is the unpleasant experience the brain constructs, shaped by context, attention, mood and learning. The two can come apart.
2. **Pathways.** Fast, thin myelinated A-delta fibres signal sharp, first pain; slow, unmyelinated C fibres signal dull, burning, second pain. Signals travel via the spinal cord to the thalamus and onward to many regions (somatosensory cortex for location and intensity; insula and anterior cingulate for unpleasantness).
3. **Gate control theory.** Melzack and Wall (1965) proposed that cells in the spinal cord act like a gate: touch fibres can close it and reduce the pain signal, and signals from the brain can open or close it. This explains why rubbing a bumped elbow helps. The exact circuit proposed has been revised, but the idea that the nervous system modulates pain remains central.
4. **Descending control.** The brain can release natural opioids (endorphins) and other chemicals to dampen pain, which helps explain stress-induced analgesia and placebo effects.
5. **Chronic pain.** Pain lasting beyond healing can involve sensitised nerves and brain changes; it is not "all in the mind" but is influenced by psychological factors, and treatments such as CBT and graded exposure help some people.
6. **Genes and pain.** People with loss-of-function variants in SCN9A (a sodium channel gene) from several families in Pakistan could not feel pain from birth and suffered injuries. This shows a single molecule can be necessary for pain signalling in humans.
7. **A brain signature of pain?** Wager and colleagues trained a pattern-recognition model on fMRI data to predict pain intensity and to tell painful heat from non-painful warmth in new people. In the original four studies (114 participants in total) it discriminated painful heat from warmth with about 93 to 94% sensitivity and specificity, was less able to separate physical from social pain (85% sensitivity and 73% specificity in one test), and its response was substantially reduced by the opioid remifentanil. Placebo was not tested in that paper. A later pooled analysis of 603 people in 20 placebo studies (Zunhammer et al. 2018) found that placebo reduced pain ratings (g about -0.66) but had only a very small effect on the signature, suggesting placebo analgesia works largely through routes other than this nociceptive pattern.
8. **Social pain.** Eisenberger and colleagues found that being excluded in a ball-tossing game activated the dorsal anterior cingulate, a region active in physical pain, leading to "rejection hurts" claims. Woo and colleagues later showed that, using pain-specific patterns, social rejection and physical pain are represented differently even though they share some general brain regions.
9. **Placebo analgesia.** Expecting relief reduces pain through learned expectations and endogenous opioids. A large Cochrane review (234 trials) found small average placebo effects on continuous (mostly subjective) outcomes (standardised mean difference about -0.23, with pain at about -0.28), little effect on binary outcomes, and very variable effects on pain; only 8% of trials had low risk of bias.

## Key studies
- **Melzack and Wall (1965), "Pain mechanisms: a new theory", Science.** DOI 10.1126/science.150.3699.971. A theoretical paper. Status: mixed (the broad idea is accepted; the specific wiring is revised). Source: general review literature. Verified: true.
- **Cox et al. (2006), "An SCN9A channelopathy causes congenital inability to experience pain", Nature.** DOI 10.1038/nature05413. Design (abstract): genetic mapping in three consanguineous families from northern Pakistan. Finding: three distinct homozygous nonsense mutations (S459X, I767X, W897X) in SCN9A, which encodes the Nav1.7 sodium channel, with loss of channel function in cell experiments. Sample: a small number of affected individuals (count not read). Status: replicated (further variants and a clear mechanism confirmed in later work). Verified: true.
- **Wager et al. (2013), "An fMRI-based neurologic signature of physical pain", N Engl J Med.** DOI 10.1056/NEJMoa1204471. Design (abstract): four studies, 114 participants in total; machine learning on fMRI to find a pattern predicting heat-pain intensity, then tests in new samples. Finding: sensitivity and specificity of 94% or more in study 1 and 93% in new participants (study 2) for painful heat versus warmth; 85% sensitivity and 73% specificity separating physical from social pain (study 3); the signature response was substantially reduced by remifentanil (study 4). The authors state that whether it predicts clinical pain still needs testing. Status: mixed (not a clinical test). Placebo follow-up: Zunhammer et al. (2018), JAMA Neurology, DOI 10.1001/jamaneurol.2018.2017: 603 healthy volunteers across 20 studies; placebo effect on pain reports g = -0.66 (95% CI -0.80 to -0.53) but very small effect on the signature (abstract via search summary). Verified: true.
- **Eisenberger, Lieberman and Williams (2003), "Does rejection hurt? An fMRI study of social exclusion", Science.** DOI 10.1126/science.1089134. Design: participants were scanned while playing a virtual ball-tossing game in which they were ultimately excluded; 13 participants per a press release summary (I did not read the paper's methods). Finding (abstract): anterior cingulate cortex was more active during exclusion than inclusion and correlated with self-reported distress; right ventral prefrontal cortex correlated negatively with distress. Status: the behavioural effect (exclusion in Cyberball causes distress) is replicated per replication-status.json ("cyberball-ostracism: replicated"); the neural claim that this activity is specific to pain is disputed (reverse inference; Woo et al. 2014; a 2017 Cyberball meta-analysis cited in a review found the dorsal ACC not reliably engaged, read only in a search summary). Verified: true.
- **Woo et al. (2014), "Separate neural representations for physical pain and social rejection", Nat Commun.** DOI 10.1038/ncomms6380. Design (abstract): 60 participants experienced painful heat and warmth and viewed photos of ex-partners and friends; a second resting-state dataset (N = 91) was used for connectivity. Finding: classifiers separated pain and rejection from their controls in new people with 92% and 80% accuracy; the rejection classifier performed at chance on pain, and vice versa, even in dorsal anterior cingulate. Status: not tested independently at scale (unconfirmed). Verified: true.
- **Hróbjartsson and Gøtzsche (2010), "Placebo interventions for all clinical conditions", Cochrane Database Syst Rev.** DOI 10.1002/14651858.CD003974.pub3. Design (abstract): 234 randomised placebo versus no-treatment trials, 202 with usable data, 60 conditions; only 16 trials (8%) at low risk of bias. Finding: pooled relative risk 0.93 (95% CI 0.88 to 0.99) for binary outcomes (44 trials, 6,041 patients); for continuous outcomes (158 trials, 10,525 patients) SMD -0.23 (-0.28 to -0.17), with pain SMD -0.28 and nausea -0.25, but binary pain outcomes showed no significant effect, effects on pain varied widely (four acupuncture trials by one group gave SMD -0.68, three others -0.13), and the authors call pooling questionable because of funnel-plot asymmetry. Status: this is itself a meta-analysis; the interpretation is debated. Verified: true.
- **Wager et al. (2004), "Placebo-induced changes in FMRI in the anticipation and experience of pain", Science.** DOI 10.1126/science.1093065 (the DOI previously recorded, 10.1126/science.1093577, did not resolve and has been corrected). Design (abstract): two fMRI experiments. Finding: placebo analgesia was related to decreased activity in pain-sensitive regions (thalamus, insula, anterior cingulate) and increased prefrontal activity during anticipation. Status: mixed (see the Zunhammer 2018 pooled analysis above). Verified: true.

## Common misconceptions
- "Pain equals tissue damage." Context and expectation strongly change it.
- "Placebos work miracles." Effects are modest, mostly on subjective outcomes such as pain, and partly reflect natural recovery and reporting.
- "Social pain is the same as physical pain." Overlap exists in general brain regions, but the patterns differ.
- "Chronic pain that has no clear injury is imaginary." It reflects real nervous-system changes.

## Disagreements and open questions
- How far does gate control still hold?
- Can any brain signature work as a clinical pain test?
- Do placebo effects reflect real analgesia or response bias?

## Visual and lab ideas
- **Gate control animation.** Toggle touch fibre and pain fibre inputs and a descending signal; the gate opens or closes and a "pain output" bar changes.
- **Cold-pressor expectation experiment (optional, safe).** The learner puts a hand in cool water for 30 seconds twice, once told it is "very painful" and once "mildly uncomfortable", and rates it. Warning: use cool, not icy, water; stop at any time.
- **Pain-or-not sorting game.** Scenarios in which nociception and pain diverge (phantom limb, adrenaline, congenital insensitivity).

## Quiz seeds
1. Nociception is:
   - A. The unpleasant experience (wrong: that is pain).
   - B. Neural detection of harmful stimuli (correct).
   - C. Placebo analgesia (wrong).
   - D. Endorphin release (wrong).
2. Gate control theory says:
   - A. Pain is simply proportional to injury (wrong).
   - B. Spinal circuits and the brain can modulate pain signals (correct).
   - C. Only C fibres matter (wrong).
   - D. Touch always worsens pain (wrong).
3. SCN9A mutation case shows:
   - A. A gene can be necessary for pain signalling (correct).
   - B. Pain is purely cultural (wrong).
   - C. Endorphins cause pain (wrong).
   - D. All pain is genetic (wrong).
4. The Cochrane review on placebos suggests:
   - A. Large effects everywhere (wrong).
   - B. Small average effects, mainly on subjective outcomes, with very variable effects on pain (correct).
   - C. Placebos cure infection (wrong).
   - D. No one responds (wrong).
5. Written: Explain why the "dorsal anterior cingulate lights up in rejection" finding does not prove that rejection is physically painful.

## Flashcard seeds
- Q: Define nociception. A: Neural processing of potentially harmful stimuli.
- Q: A-delta versus C fibres? A: A-delta is fast, sharp first pain; C is slow, dull second pain.
- Q: Gate control theory in one line? A: Spinal gating, influenced by touch and brain signals, regulates pain transmission.
- Q: What gene lack causes congenital pain insensitivity (in the Cox study)? A: SCN9A (sodium channel Nav1.7).
- Q: What is reverse inference? A: Concluding a mental process from activity in a region that serves many processes.
- Q: How large are placebo effects on average? A: Small overall, clearest on subjective outcomes like pain.
- Q: Which brain areas relate to unpleasantness of pain? A: Insula and anterior cingulate (among others).

## Go deeper
- Primary paper: Melzack and Wall (1965), https://doi.org/10.1126/science.150.3699.971. Why: the origin of modern pain science.
- Book chapter: OpenStax Psychology 2e chapter 5 (pain), https://openstax.org/books/psychology-2e/pages/5-introduction.
- Free lecture: no free lecture specifically on pain was found in the course list at /library/courses/.

## Sources
melzack1965, cox2006, wager2013, zunhammer2018, eisenberger2003, woo2014, hrobjartsson2010, wager2004, openstax-psych2e-ch5
