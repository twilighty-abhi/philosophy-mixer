---
module: 2
week: 5
lesson: 3
title: fMRI and its limits
objectives:
  - Explain the BOLD signal and its timescale
  - Explain reverse inference, circular analysis, multiple comparisons and low power
  - Evaluate a headline "brain scan shows X" claim with a checklist
---

## Hook
In 2009 researchers put a dead Atlantic salmon in an fMRI scanner, showed it photographs of people in social situations, and, by using an uncorrected statistical analysis, found "brain activity" in the dead fish. It was a joke with a serious point. How reliable are the colourful brain images in news stories?

## Core ideas
1. **What fMRI measures.** *Functional magnetic resonance imaging* uses a strong magnet to detect the *BOLD* (blood-oxygen-level-dependent) signal. Active neurons use oxygen; the body responds by sending more oxygenated blood, which has slightly different magnetic properties from deoxygenated blood. Ogawa and colleagues (1990) showed in rodent brains that the contrast depends on blood oxygenation.
2. **It is indirect.** BOLD is a delayed, blurred reflection of neural activity. Logothetis and colleagues (2001) recorded neural activity and BOLD together in monkeys and found BOLD correlated best with local field potentials (input and local processing) rather than the spiking output of cells.
3. **Resolution.** Spatial: voxels (3D pixels) typically a few millimetres across (Wikipedia gives 4 to 5 mm and notes submillimetre is possible with special methods; modern studies often use 2 to 3 mm, a figure I did not source), each containing very many neurons (a rough estimate of hundreds of thousands to millions, not sourced). Temporal: the blood response peaks about 4 to 6 seconds after a neural event (Wikipedia, fMRI), so fMRI is slow compared with EEG.
4. **Contrast design.** A typical experiment compares conditions (faces versus houses) and maps where the signal is higher. Results are statistical maps with colours that show test statistics, not "activity levels" in a simple sense.
5. **Multiple comparisons.** A scan has tens of thousands of voxels. If each is tested at p less than 0.05, thousands of false alarms are expected. Corrections (family-wise error, false discovery rate, cluster-based thresholds) are essential. The dead salmon study (Bennett and colleagues; poster 2009, paper 2010) made this point: the salmon, bought dead and scanned within an hour, was shown photographs of people in social situations and asked to judge their emotions, and uncorrected statistics found active voxels in its brain while proper correction found none (Scientific American blog summary). The paper is in the Journal of Serendipitous and Unexpected Results; I could not confirm a DOI.
6. **Cluster inference problems.** Eklund, Nichols and Knutsson (2016) used real resting-state data from 499 healthy controls in public datasets, randomly assigned people to fake groups, and ran 3 million group analyses in SPM, FSL and AFNI. For a nominal 5 percent family-wise error rate, the standard parametric cluster-based methods were invalid, with false-positive rates up to about 70 percent. The abstract names as the principal cause spatial autocorrelation that does not follow the assumed Gaussian shape; a permutation test gave nominal results. The paper's claim that some 40,000 studies might be affected was corrected to "a number of fMRI studies", and the authors later estimated that at least 10 percent of studies used the most problematic setting (secondary summaries). I did not verify the separate claim that a software bug in one package contributed.
7. **Circular analysis ("voodoo correlations").** Vul and colleagues (2009) surveyed the authors of 55 articles and found that more than half had picked the voxels that correlated best with a personality score and then reported the correlation in those voxels, which inflates the number. This is selection followed by measurement on the same data, called *non-independence* or *double dipping*. The paper began as a preprint titled "Voodoo Correlations in Social Neuroscience" and was published under the softer title (confirmed by press coverage and the paper's own footnote).
8. **Low power.** Button and colleagues (2013) estimated the median statistical power of neuroscience studies at around 21 percent (from meta-analyses published in 2011; for the brain-imaging subset they reported about 8 percent), so true effects are often missed and significant effects are often overestimated. A 2017 reanalysis (Nord et al.) found that power varies widely, with some studies well powered. Szucs and Ioannidis (2020) found median sample sizes of 12 in highly cited experimental fMRI studies from 1990 to 2012, rising by about 0.74 participants per year to a median of about 23 to 24 in top neuroimaging journals in 2017 and 2018.
9. **Reverse inference.** Reasoning "region X was active, therefore the person felt fear" is risky because X is active in many states. Poldrack (2006) showed that such inferences are only as strong as the selectivity of region X for the process. Amygdala activation by itself does not tell you someone was afraid.
10. **Individual differences need big samples.** Marek and colleagues (2022) analysed about 50,000 participants across three large datasets and found that associations between brain measures and behaviour (brain-wide association studies) were smaller than previously thought and unreliable at typical sample sizes (the abstract gives a median neuroimaging sample of about 25), with replication improving only as samples reached the thousands. A 2023 reply (Spisak and colleagues) argued that multivariate methods can work with moderate samples (secondary summary). Task-based studies with large effects in within-person comparisons are more reliable than studies linking brain maps to traits.
11. **Good news.** Many robust fMRI findings exist: visual areas respond to expected stimuli, motor cortex maps movement, language and memory networks are consistently found. Problems are most severe in small, exploratory, trait-linked studies.
12. **Checklist for headlines.** Ask: how many participants? A comparison group? Was the analysis planned in advance? Were corrections for multiple tests used? Did they overreach with reverse inference? Has it been replicated? Does a causal claim have intervention evidence?

## Key studies
- **Ogawa et al. (1990), "Brain magnetic resonance imaging with contrast dependent on blood oxygenation."** PNAS, DOI 10.1073/pnas.87.24.9868. Design: MRI of anaesthetised rat brains at high field (rat detail from secondary summaries; the abstract says "in vivo images" and does not name the species). Result (abstract read): blood-oxygenation-level-dependent (BOLD) contrast follows blood oxygen changes induced by anaesthetics, insulin hypoglycaemia and inhaled gas mixtures. Status: *replicated* (the BOLD mechanism is the basis of fMRI; textbook consensus). Verified: true.
- **Logothetis et al. (2001), "Neurophysiological investigation of the basis of the fMRI signal."** Nature, DOI 10.1038/35084005. Design: simultaneous fMRI and electrical recording in monkeys. Result: BOLD correlates best with field potentials. Sample: anaesthetised monkeys; I could not confirm the number (a search summary mentions 10 monkeys and 619 experiments for one frequency analysis, but the Methods were not read). Status: *replicated* in the main, with ongoing refinement. Verified: true.
- **Vul et al. (2009), "Puzzlingly high correlations in fMRI studies of emotion, personality, and social cognition."** Perspectives on Psychological Science, DOI 10.1111/j.1745-6924.2009.01125.x. Design: survey of published studies plus analysis. Result: many reported correlations were implausibly high, likely inflated by non-independent analysis. Result (abstract read): reported correlations above 0.8 were higher than the reliability of fMRI and personality measures allows; more than half of 55 surveyed authors used a non-independent analysis. Status: *disputed* in extent (I recall rebuttals arguing the problem was smaller but did not read one), though the methodological point is widely accepted; the replication file lists this class of claim as *failed* (id fmri-correlations-sample-size). Verified: true.
- **Eklund, Nichols and Knutsson (2016), "Cluster failure: why fMRI inferences for spatial extent have inflated false-positive rates."** PNAS, DOI 10.1073/pnas.1602413113. Design (abstract read): resting-state data from 499 healthy controls, 3 million random group analyses. Result: invalid clusterwise inference for the standard parametric methods; voxelwise inference conservative. Status: *replicated* as a methodological finding (a follow-up by the authors and others re-examined first-level design; secondary summary); the practical impact was *disputed* (see text). Verified: true.
- **Button et al. (2013), "Power failure: why small sample size undermines the reliability of neuroscience."** Nature Reviews Neuroscience, DOI 10.1038/nrn3475. Design: analysis of 49 meta-analyses published in 2011 labelled as neuroscience. Result: median power about 21 percent. Status: *mixed*: later reanalysis (Nord et al. 2017, from a search summary) found that power is very uneven across studies, many studies being adequately powered. Verified: true.
- **Szucs and Ioannidis (2020), "Sample size evolution in neuroimaging research."** NeuroImage, DOI 10.1016/j.neuroimage.2020.117164. Verified: true.
- **Poldrack (2006), "Can cognitive processes be inferred from neuroimaging data?"** Trends in Cognitive Sciences, DOI 10.1016/j.tics.2005.12.004. Verified: true.
- **Marek et al. (2022), "Reproducible brain-wide association studies require thousands of individuals."** Nature, DOI 10.1038/s41586-022-04492-9. Design (abstract read): three large datasets with about 50,000 participants combined. Result: in the full ABCD sample (n = 3,928) the median univariate effect size was |r| = 0.01, the top 1 percent exceeded 0.06, and the largest replicable correlation was 0.16 (figures from a search summary of the paper's text). Status: *replicated* within the paper by split-sample comparisons; later commentary argues that multivariate methods or better measurement reduce the sample needed (*disputed* in implications). Verified: true.
- **Bennett, Miller and Wolford, "Neural correlates of interspecies perspective taking in the post-mortem Atlantic salmon: an argument for multiple comparisons correction."** Poster 2009; paper in the Journal of Serendipitous and Unexpected Results, 2010 (per a Scientific American blog; no DOI). Status: not a study of an effect but a demonstration; the point (uncorrected tests give false positives) is *replicated* in the sense that it follows from statistics and is confirmed by Eklund et al. Verified: true (existence and design, from secondary sources).

## Common misconceptions
- *"Bright areas on a scan are where the brain is working hard."* They are statistical contrasts of a slow blood signal.
- *"Region X is the 'love' or 'fear' area."* Regions are involved in many processes.
- *"fMRI is useless."* Properly designed studies with adequate samples give real knowledge.
- *"A scan can detect lies or predict crimes."* Claims of this kind outrun evidence.

## Disagreements and open questions
- How much of the field's literature is reliable, and which subfields are most affected?
- How should researchers measure individual differences reliably (more data per person versus more people)?
- Can fMRI decode content (what you are seeing) in a way that generalises across people and settings?

## Visual and lab ideas
- **Scan simulator and false-positive trap (week 5 lab):** a grid of 40x40 voxels filled with random noise and a hidden small true region. The learner chooses a threshold; with an uncorrected p of 0.05 blobs appear in pure noise. Switching on correction removes false blobs and may remove weak true ones too, showing the trade-off. A salmon sprite sits in the scanner.
- **Hemodynamic delay:** a short neural burst and the slower blood response drawn together, with a slider for event spacing.
- **Power meter:** a slider for sample size and effect size that shows power and how significant results from small samples overestimate the effect.
- **Headline checker:** 5 mock news headlines, each paired with the study details; the learner runs through the checklist.

## Quiz seeds
1. What does BOLD measure? (a) neural spikes directly (b) blood oxygenation changes linked to activity [correct] (c) neurotransmitter levels (d) electrical fields. Wrong: it is indirect and vascular.
2. Why did the dead salmon show "activity"? (a) uncorrected multiple comparisons produce false positives [correct] (b) fish brains are active after death (c) scanner failure (d) a real response. Wrong: it was noise.
3. What is circular analysis? (a) selecting voxels using the data then testing on the same data [correct] (b) scanning twice (c) averaging participants (d) using EEG. Wrong: it inflates results through non-independence.
4. What did Marek et al. (2022) conclude? (a) brain-behaviour associations are large (b) very large samples are needed for reliable brain-wide associations [correct] (c) fMRI is invalid (d) 20 people suffice. Wrong: effects were small.
5. Written: A news story says "amygdala lit up, proving he was afraid." Write two reasons this claim is weak.

## Flashcard seeds
- Q: What is BOLD? A: Blood-oxygen-level-dependent signal, an indirect marker of neural activity.
- Q: How fast is the BOLD response? A: It peaks about 4 to 6 seconds after neural activity.
- Q: What is a voxel? A: A 3D pixel of the scan, typically a few millimetres across.
- Q: What is reverse inference? A: Inferring a mental state from the activation of a region.
- Q: What is double dipping? A: Using the same data to select and to test.
- Q: What is the multiple comparisons problem? A: Many tests produce many false positives unless corrected.
- Q: What did Eklund (2016) show? A: Some cluster inference methods had inflated false-positive rates.
- Q: What did Button (2013) estimate? A: Median power of about 21 percent across neuroscience meta-analyses (about 8 percent for imaging studies).

## Go deeper
- Paper: Eklund et al. (2016), https://doi.org/10.1073/pnas.1602413113 (open access).
- Book chapter: OpenStax Psychology 2e, section 3.4 "The Brain and Spinal Cord", https://openstax.org/books/psychology-2e/pages/3-4-the-brain-and-spinal-cord (fetched; fMRI gets only a short description, nothing on its statistical limits).
- Lecture: MIT 9.13 The Human Brain (Kanwisher), Lecture 6 "Experimental Design", https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/resources/lecture-6-experimental-design/ (listed as confirmed in the course library; not re-opened). Also Lecture 5 "Cognitive Neuroscience Methods II".

## Sources
ogawa1990, logothetis2001, vul2009, eklund2016, button2013, szucs2020, poldrack2006, marek2022, bennett2009, openstax3, ocw913
