---
module: 2
week: 5
lesson: 2
title: EEG and MEG
objectives:
  - Explain what the scalp EEG signal is and is not
  - Name the main frequency bands with cautious associations
  - Explain event-related potentials and the averaging trick
---

## Hook
In the 1920s a German psychiatrist, Hans Berger, taped electrodes to a person's scalp and saw faint rhythmic voltage waves. Today anyone can buy a headband that claims to "read your brain". How much can the electrical signal outside the skull really tell us?

## Core ideas
1. **What EEG records.** *Electroencephalography* measures tiny voltage differences (millionths of a volt) at the scalp. The signal comes from synchronised synaptic activity in many thousands of neurons, mostly pyramidal cells in cortex aligned side by side, summed and conducted through brain, fluid, skull and skin. Individual spikes are far too small to see; EEG captures slower fields (Buzsaki and colleagues review how extracellular fields arise).
2. **Berger.** Hans Berger recorded the first human EEG in 1924 and published in 1929, describing the alpha rhythm (oscillations of roughly 8 to 12 per second). Early on, his findings met scepticism; British scientists Adrian and Matthews replicated them about five years later (from search summaries).
3. **Temporal and spatial resolution.** EEG tracks changes at the millisecond scale, far faster than fMRI. But locating the source is hard: many different arrangements of sources inside the brain can produce the same scalp pattern (the *inverse problem*), and the skull smears the signal. EEG is best at *when*, weak at *where*.
4. **Frequency bands.** Brain activity is described by oscillation speed: delta (about 1 to 4 Hz, deep sleep), theta (about 4 to 8 Hz), alpha (about 8 to 12 Hz, prominent with relaxed, closed eyes, over occipital areas), beta (about 13 to 30 Hz, linked with motor and active thinking), gamma (above about 30 Hz). Association with mental states is loose; band names are historical conventions, and cut-offs differ across studies.
5. **Sleep stages.** EEG patterns define sleep stages (covered in unit 2b) and diagnose epilepsy, where seizure activity shows up as characteristic bursts.
6. **Event-related potentials (ERPs).** A single trial's response to a stimulus is buried in noise. Averaging EEG time-locked to many repeats of an event (typically dozens of trials or more, depending on the component) cancels random noise and reveals a stable waveform, the *ERP*. Components have conventional names: the P300, a positive wave about 300 ms after a rare or surprising target; the N400, a negative wave peaking around 400 ms, larger for words that do not fit the sentence; in Kutas and Hillyard's 1980 study the classic anomalous ending was "He spread the warm bread with socks" (as quoted by secondary sources; I did not open the paper).
7. **Strengths.** Cheap, silent, safe, portable, usable with children and in movement, ideal for timing questions, such as how fast the brain registers an error.
8. **Weaknesses.** Poor localisation, sensitivity to muscle and eye movement artefacts, and noise. Analyses involve many choices (filters, referencing, which time windows), which makes flexible analysis a risk.
9. **MEG.** *Magnetoencephalography* measures the tiny magnetic fields that the same currents generate, using superconducting sensors in a shielded room. Magnetic fields pass through the skull with less distortion, giving better localisation than EEG for some sources, with similar millisecond timing. It is expensive and less widely available, and it is sensitive to different source orientations than EEG.
10. **Consumer EEG.** Headsets with a few dry electrodes can detect coarse states such as drowsiness, but claims of reading emotions or improving focus through "neurofeedback" are weakly supported. Evidence for clinical benefits of neurofeedback in conditions such as ADHD is mixed.
11. **Brain-computer interfaces.** EEG can power simple communication devices for people with paralysis, usually by detecting a few controllable signals after training. Implanted electrodes give much finer control.

## Key studies
- **Berger (1929), "Uber das Elektrenkephalogramm des Menschen."** Archiv fur Psychiatrie und Nervenkrankheiten, DOI 10.1007/BF01797193. Design: scalp recordings from human subjects (the 1929 paper is in Archiv fur Psychiatrie und Nervenkrankheiten 87, pp. 527-570; the DOI resolves to Springer and a history article gives the same citation; I did not read the paper, and the detail that some recordings were of his son was not confirmed). Result: rhythmic waves (alpha). Status: *replicated* many times since (textbook consensus); whether his claims about mental effects were exaggerated is my judgement and unchecked. Verified: true (citation).
- **Buzsaki, Anastassiou and Koch (2012), "The origin of extracellular fields and currents - EEG, ECoG, LFP and spikes."** Nature Reviews Neuroscience, DOI 10.1038/nrn3241. Design: review of biophysics. Result (abstract read): the major contributor to the extracellular signal is the synaptic transmembrane current, but other sources, including Na+ and Ca2+ spikes and intrinsic membrane oscillations, can shape the field. Verified: true.
- **ERP components.** Sutton, Braren, Zubin and John (1965), "Evoked-potential correlates of stimulus uncertainty," Science, DOI 10.1126/science.150.3700.1187 (abstract read: averaged scalp evoked potentials differ with the subject's uncertainty about the stimulus), and Kutas and Hillyard (1980), "Reading senseless sentences: brain potentials reflect semantic incongruity," Science, DOI 10.1126/science.7350657 (title confirmed on Crossref). Status: *replicated*: a 2016 retrospective describes the N400 as one of the best-replicated findings in cognitive electrophysiology (from a search summary; "thousands of studies" was removed as unconfirmed). Verified: true.
- **Cortese et al. (2016), "Neurofeedback for ADHD: meta-analysis of clinical and neuropsychological outcomes from randomized controlled trials."** Journal of the American Academy of Child and Adolescent Psychiatry, DOI 10.1016/j.jaac.2016.03.007. Abstract read: 13 trials, 520 participants; significant effects on the least-blinded ratings (standardised mean difference 0.35 for total ADHD symptoms) but not on probably-blinded ratings or in trials with active or sham controls; the authors conclude that well-controlled trials with probably blinded outcomes fail to support neurofeedback as an effective treatment. Status: *mixed* (small effect on unblinded ratings, none on blinded ones). Verified: true.

## Common misconceptions
- *"EEG shows what you are thinking."* It shows coarse patterns of synchronous activity; decoding specific thoughts from scalp EEG is very limited.
- *"Alpha waves mean relaxation"* only roughly; alpha also changes with attention and eye closure.
- *"Brain waves are the brain's language."* They are a by-product or coordination signal of neurons, and their causal role is debated.
- *"EEG is outdated."* It remains a first-line tool for timing and for clinical diagnosis.

## Disagreements and open questions
- Do oscillations *cause* cognitive operations (for example gamma "binding") or merely reflect them?
- How can ERP research cope with analysis flexibility (the multiverse problem)?
- Can consumer EEG ever be validated for the claims it makes?

## Visual and lab ideas
- **Waveform lab:** a synthetic EEG trace the learner can filter into bands. A slider changes eye closure and the alpha component grows.
- **Averaging trick:** 100 noisy single-trial traces from a hidden signal. Press a button to average more and more trials and watch the ERP emerge from the noise.
- **Inverse problem puzzle:** two different source layouts inside a head producing the same scalp map; the learner tries to tell them apart.
- **Try it:** a simple oddball task (press a key for rare targets) in which the learner imagines how the P300 would appear, paired with their own reaction times.

## Quiz seeds
1. What does EEG mainly measure? (a) blood flow (b) summed synaptic electrical activity at the scalp [correct] (c) single spikes (d) glucose use. Wrong: fMRI uses blood flow; spikes are too small.
2. EEG is best at: (a) pinpointing location (b) timing in milliseconds [correct] (c) imaging deep structures (d) measuring chemicals. Wrong: location is its weakness.
3. Why do we average ERP trials? (a) to cancel random noise and reveal the stable response [correct] (b) to amplify the skull (c) to hide artefacts (d) to measure alpha. Wrong: averaging is for noise.
4. The N400 is larger for: (a) familiar words (b) unexpected words in context [correct] (c) loud sounds (d) faces. Wrong: it reflects semantic expectation.
5. Written: Explain the inverse problem and why it limits EEG source localisation.

## Flashcard seeds
- Q: What is EEG? A: Recording of voltage fluctuations at the scalp from summed neural activity.
- Q: What is an ERP? A: An averaged brain response time-locked to an event.
- Q: What is the P300? A: A positive wave about 300 ms after a rare or surprising target.
- Q: What is the N400? A: A negative wave tied to meaning expectation, bigger for unexpected words.
- Q: What frequency is alpha? A: About 8 to 12 Hz.
- Q: What is MEG? A: Recording the magnetic fields produced by neural currents.
- Q: What is the inverse problem? A: Many source arrangements can produce the same scalp pattern.
- Q: Who recorded the first human EEG? A: Hans Berger.

## Go deeper
- Paper: Buzsaki et al. (2012), https://doi.org/10.1038/nrn3241 (a clear account of where signals come from).
- Book chapter: OpenStax Psychology 2e, section 3.4 "The Brain and Spinal Cord", https://openstax.org/books/psychology-2e/pages/3-4-the-brain-and-spinal-cord (fetched; EEG is described in a sentence or two).
- Lecture: MIT 9.13 The Human Brain (Kanwisher), Lecture 5 "Cognitive Neuroscience Methods II", https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/resources/lecture-5-cognitive-neuroscience-methods-ii/ (listed as confirmed in the course library; I did not re-open it, so I cannot confirm it covers EEG or MEG).

## Sources
berger1929, buzsaki2012, sutton1965, kutas1980, cortese2016, openstax3, ocw913
