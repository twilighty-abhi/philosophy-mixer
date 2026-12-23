---
module: 10
week: 4
lesson: 2
title: Libet and the neuroscience of decisions
objectives:
  - Describe Libet's 1983 design and result.
  - Describe Soon et al. 2008 and the Schurger accumulator reinterpretation.
  - Judge whether any of this threatens free will.
---

## Hook
Imagine a brain scan that shows your decision to move your hand before you feel you have decided. If your brain "knows" first, who is deciding?

## Core ideas
1. **The readiness potential (RP).** In 1965 Kornhuber and Deecke found a slow build-up of electrical activity in the brain (recorded on the scalp with EEG) in the second or so before a voluntary movement. It is often called the Bereitschaftspotential.
2. **Libet's design** (1983). Participants made a spontaneous flick of the wrist whenever they felt like it, while watching a fast-moving clock dot. They reported where the dot was when they first felt the urge (W). Electrodes recorded the RP.
3. **Result.** The RP began several hundred milliseconds before the reported urge (W). The paper's abstract gives the lead of RP onset over W as about 350 ms in series with "type II" potentials (no sense of pre-planning) and about 800 ms in "type I" series. The headline figures often quoted, RP about 550 ms and W about 200 ms before movement, fit the type II case but are not stated in the abstract (secondary accounts).
4. **Libet's conclusion.** Free will does not start the process, but we might still have a "veto" in the last 100-200 ms. Others went further: free will is an illusion.
5. **Soon et al. (2008).** Using fMRI, researchers decoded from brain activity in prefrontal and parietal regions which button (left or right) a person would press up to 7 seconds before the decision in frontopolar cortex, which the paper says is up to about 10 seconds before it entered awareness once the slow fMRI signal is allowed for, with accuracy only modestly above the 50% chance level (about 60% at the best points, read from the paper's figures and secondary accounts; the main text gives no single figure).
6. **Problems with the interpretation.** (a) The clock-reading measure is subjective and shaky. (b) The RP is averaged over many trials aligned to the movement, so you cannot say it predicts a single movement; it is only seen by looking back. (c) Decoding at 60% is far from determining a choice. (d) The task is a trivial, arbitrary choice with no reasons, unlike real decisions.
7. **Schurger's reinterpretation (2012).** The RP may reflect the average of random neural fluctuations that sometimes cross a threshold. On this view the brain drifts, and when noise pushes activity over the line you move. The RP appears because you look back from threshold-crossings. It is not a prepared decision.
8. **Deliberate decisions.** Maoz et al. (2019; 18 participants analysed) found RP-like signals for arbitrary choices but not for choices that mattered (which charity gets a $1000 donation), supporting the view that the RP is not the cause of deliberate decisions.
9. **What follows?** Even if unconscious processes prepare actions, compatibilists say free will never required that decisions come from a conscious spark with no prior brain activity. Libertarians who need conscious origination have more to worry about. The data do not establish determinism.

## Key studies
- **Libet, B., Gleason, C. A., Wright, E. W., & Pearl, D. K. (1983). Time of conscious intention to act in relation to onset of cerebral activity (readiness-potential). *Brain*, 106(3), 623-642.** DOI 10.1093/brain/106.3.623. Design: clock task, EEG, subjective timing. Sample size: 5 subjects, at least 6 sessions each (abstract). Finding: RP onset preceded W by about 350 ms (type II) or about 800 ms (type I); the commonly quoted RP about -550 ms and W about -200 ms are not in the abstract. Replication status: disputed (follows the replication-status file: the basic RP data replicate but the interpretation is contested; Schurger et al. 2012 and the 2021 review by Schurger, Hu, Pak and Roskies offer an alternative). Verified: true (Europe PMC abstract read; the -550/-200 figures are secondary).
- **Soon, C. S., Brass, M., Heinze, H.-J., & Haynes, J.-D. (2008). Unconscious determinants of free decisions in the human brain. *Nature Neuroscience*, 11(5), 543-545.** DOI 10.1038/nn.2112. 14 fMRI participants (selected from 36 screened); decoding of left versus right button from frontopolar and precuneus/posterior cingulate patterns 7 s before the decision, up to ~10 s allowing for BOLD lag; accuracy about 60% at best (figure, secondary). Replication status: disputed (the same group re-ran the paradigm at 7 tesla, Bode et al. 2011, with the same kind of result; later critiques of how to read the decoding were not checked). Verified: true (full text and supplementary methods read).
- **Schurger, A., Sitt, J. D., & Dehaene, S. (2012). An accumulator model for spontaneous neural activity prior to self-initiated movement. *PNAS*, 109(42), E2904-E2913.** DOI 10.1073/pnas.1210467109. Model and EEG data. Shows the RP can arise from noise crossing a threshold. A 2021 review (Schurger, Hu, Pak and Roskies, *Trends in Cognitive Sciences*, 25, 558-570) argues that the RP's relevance to free will needs reassessment in the light of such modelling. Replication status: not-tested (a modelling reinterpretation, not a direct replication). Verified: true (replication-status file entry, which read the abstract; Europe PMC for the 2021 review).
- **Maoz, U., Yaffe, G., Koch, C., & Mudrik, L. (2019). Neural precursors of decisions that matter. *eLife*, 8, e39787.** DOI 10.7554/eLife.39787. EEG; RP-like activity present for arbitrary but not for deliberate decisions in a $1000 donation task; 18 participants analysed (20 recruited, 2 excluded). Replication status: not-tested. Verified: true (Europe PMC abstract and open full text read).

## Common misconceptions
- "Libet proved that free will is an illusion." Libet himself did not think so, and the design has serious limits.
- "The brain decides 7 seconds early." Prediction was only modestly above chance and for trivial choices.
- "The RP is the decision." Possibly it is background noise.

## Disagreements and open questions
- What does the RP actually reflect: preparation, noise, or something else?
- Do arbitrary-choice results generalise to important decisions?
- Is the concept of free will being tested at all by these experiments? Many philosophers say the scientists test a straw man.

## Visual and lab ideas
- **Libet clock (Lab 4).** A clock dot rotating every ~2.5 seconds. The learner flicks a key whenever they like and marks where the dot was at the moment of urge. The app plots their reported time against the keypress, then shows how much their judgement varies from trial to trial, and what happens when they are told to attend to the clock differently. A note says a web page cannot give real EEG.
- **Noise-threshold animation.** A wandering line that sometimes crosses a boundary; an averaged copy of all pre-crossing segments produces a smooth ramp, replicating Schurger's insight.
- **Time-line explainer.** Bars for RP onset, urge, movement.

## Quiz seeds
1. The readiness potential is (a) a slow build-up of brain activity before voluntary movement; (b) a muscle twitch; (c) a drug; (d) a memory. Answer: a.
2. In Libet's experiment the reported urge came (a) before the RP; (b) after RP onset but before movement; (c) after the movement; (d) never. Answer: b.
3. Soon et al. (2008) predicted choice with (a) perfect accuracy; (b) modest, above-chance accuracy (about 60%); (c) 10% accuracy; (d) no data. Answer: b.
4. Schurger's account says the RP (a) reflects random fluctuations crossing a threshold; (b) is the soul; (c) is fake; (d) is caused by the clock. Answer: a.
5. Written: Give two reasons Libet-style results may not threaten free will.

## Flashcard seeds
- Q: What is the RP? A: A slow EEG build-up before voluntary movements.
- Q: Who did the 1983 study? A: Benjamin Libet and colleagues.
- Q: Timing in Libet's result? A: The RP began several hundred milliseconds before the reported urge (about 350 ms earlier in the paper's type II series; commonly quoted as RP about 550 ms and urge about 200 ms before movement).
- Q: Soon et al. 2008 method? A: fMRI decoding of choice seconds before the report.
- Q: Schurger 2012 idea? A: RP = averaged noise crossing a threshold.
- Q: Maoz 2019 finding? A: RP appeared for arbitrary, not deliberate, choices.
- Q: Libet's "veto"? A: The brief window to stop an action already prepared.

## Go deeper
- Paper: Schurger et al. (2012), https://doi.org/10.1073/pnas.1210467109, the key reinterpretation.
- Book chapter: SEP "Free Will" (https://plato.stanford.edu/entries/freewill/), neuroscience section; Sapolsky's *Determined* (2023, Open Library confirms the book) for the sceptic's case.
- Lecture: Maoz et al. (2019) open-access at https://elifesciences.org/articles/39787 for the follow-up; video: no free lecture on the Libet debate was found in the course library.

## Sources
libet1983, soon2008, schurger2012, maoz2019, sep_freewill, oyc_gendler
