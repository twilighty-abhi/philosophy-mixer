---
module: 2
week: 5
lesson: 1
title: Lesions, stimulation and single-cell recording
objectives:
  - Explain why intervention beats correlation for causal claims, and what double dissociation adds
  - Describe TMS, deep brain stimulation and single-neuron recording
  - State the ethical and practical limits of human intervention studies
---

## Hook
A brain scan shows a region lighting up when you feel disgust. Does that region *cause* disgust, merely *accompany* it, or just *report on* it? Only methods that change the brain and see what follows can answer. What tools do we have, and what can each tell us?

## Core ideas
1. **Observe versus intervene.** Imaging and EEG record what happens (correlational). Lesions, stimulation and drugs *change* the brain and check the result, which gives stronger evidence of causal necessity or sufficiency, though with their own caveats.
2. **Necessity and sufficiency.** If removing region X abolishes behaviour Y, X is (probably) *necessary* for Y. If stimulating X produces Y, X can be *sufficient* to trigger Y. Neither shows X is the whole story.
3. **Human lesion studies.** As in lesson w3-l2: patients with strokes, tumours, surgery or trauma. Rorden and Karnath (2004) argued that lesion studies remain essential alongside fMRI because only they test necessity. Problems: lesions are uncontrolled and large; stroke follows blood vessel territories, so damaged areas are not independent; brains reorganise.
4. **Animal lesion and silencing.** In animals researchers can make precise lesions or use *optogenetics* (light-controlled ion channels) and *chemogenetics* to switch specific cell types on or off. These tools give much sharper causal tests than human lesions but require animal models and may not transfer to humans.
5. **Transcranial magnetic stimulation (TMS).** A coil held against the scalp delivers a brief magnetic pulse that induces small electric currents in the cortex beneath. A single pulse over the motor cortex can twitch a hand; over the visual cortex it can produce flashes (phosphenes) or briefly disrupt vision. Repetitive TMS can alter excitability for a period; the US FDA cleared a TMS device in 2008 for adults whose depression had not improved with an antidepressant (news and trade summaries of the clearance; I did not check current labels). TMS gives a temporary, reversible "virtual lesion", but it reaches mostly the cortical surface, is spatially blunt, and produces side effects such as the sound of clicks and scalp sensations that complicate blinding.
6. **Transcranial electrical stimulation (tDCS).** Weak electrical currents applied to the scalp. Popular in consumer products, but results in healthy volunteers are inconsistent: a quantitative review of single-session tDCS (Horvath et al. 2015, abstract read) found no significant cognitive effect in any of 59 analyses. How much current reaches the brain is debated.
7. **Deep brain stimulation (DBS).** Surgeons implant electrodes in deep structures, such as the subthalamic nucleus for Parkinson's disease, delivering continuous pulses that can sharply reduce tremor. It also allows rare direct experiments on human deep structures, with obvious ethical limits.
8. **Direct cortical stimulation.** During awake brain surgery (for epilepsy or tumours) surgeons stimulate the cortex to find language and motor areas to avoid. This extends Penfield's mapping.
9. **Single-neuron recording.** Fine electrodes record spikes from individual neurons in animals, and in a few human patients with implanted electrodes. Hubel and Wiesel found neurons in cat visual cortex tuned to oriented edges. In humans, so-called "concept cells" in the medial temporal lobe respond selectively to specific people, landmarks or objects, even across very different pictures of them (Quiroga et al. 2005, abstract read). Single-cell data have superb resolution but sample a tiny sliver of neurons.
10. **Choosing the tool.** There is a trade-off between spatial resolution, temporal resolution, invasiveness and causal power. No single method does everything, so strong claims use converging evidence from several.
11. **Ethics.** Interventions need informed consent, risk-benefit judgement and oversight. Studies in patients are tied to clinical need, which limits scientific design (small, heterogeneous samples).

## Key studies
- **Rorden and Karnath (2004), "Using human brain lesions to infer function: a relic from a past era in the fMRI age?"** Nature Reviews Neuroscience, DOI 10.1038/nrn1521. Design: review. Argues that lesion studies provide causal evidence that imaging cannot and discusses modern analysis methods. Status: *replicated* in the sense that the logic is widely accepted; the specific recommendations are methodological. Verified: true.
- **Hallett (2007), "Transcranial magnetic stimulation: a primer."** Neuron, DOI 10.1016/j.neuron.2007.06.026. Design: review of how TMS works and what it can and cannot show. Status: *replicated* as a method; effects of repetitive protocols are *mixed* in size and reliability. Verified: true.
- **Hubel and Wiesel (1962), "Receptive fields, binocular interaction and functional architecture in the cat's visual cortex."** Journal of Physiology, DOI 10.1113/jphysiol.1962.sp006837. Design: single-neuron recording in the cat's visual cortex (title confirmed on Crossref; the DOI resolves; no abstract is indexed, and the anaesthetised-cats detail and the finding of orientation-tuned cells and columns are from my knowledge of the paper, not read here). Status: *replicated* (textbook consensus, no replication paper read). Verified: true (citation).
- **Penfield and Boldrey (1937).** For cortical stimulation mapping; DOI 10.1093/brain/60.4.389 (title and authors confirmed on Crossref; see lesson w3-l2 for patient numbers). Verified: true.
- **Boyden, Zhang, Bamberg, Nagel and Deisseroth (2005), "Millisecond-timescale, genetically targeted optical control of neural activity."** Nature Neuroscience, DOI 10.1038/nn1525. Abstract read: the algal channel Channelrhodopsin-2 was delivered to mammalian neurons with a lentivirus and gave millisecond-timescale light control of spiking and synaptic transmission. Status: *replicated* (the method is used in thousands of labs; textbook consensus, no count checked). Verified: true.

## Common misconceptions
- *"TMS reads or controls your thoughts."* It excites or disrupts local neural activity and cannot decode or plant specific thoughts.
- *"A lesion study shows what a region is for."* It shows what the damaged region, and the connections through it, are needed for.
- *"tDCS makes you smarter."* Reviews find small and inconsistent effects in healthy people.
- *"Direct recordings in human brains are common."* They are rare and tied to clinical care.

## Disagreements and open questions
- How big and reliable are the cognitive effects of non-invasive stimulation in healthy people?
- How can researchers blind participants to stimulation (sham control) convincingly?
- How well do animal circuit findings from optogenetics transfer to humans?

## Visual and lab ideas
- **Method chooser:** a chart with spatial resolution on one axis and temporal resolution on the other; the learner drags each method into place and then picks the best tool for a set of research questions.
- **Virtual lesion:** a simplified model where the learner "applies" a TMS pulse to a region and sees predicted effects on tasks, with a double-dissociation panel.
- **Tuning curve:** a simulated V1 neuron responding to bars at different angles; the learner rotates the bar and hears the spike rate.

## Quiz seeds
1. Which type of method gives the strongest evidence of necessity? (a) fMRI (b) lesion or inactivation [correct] (c) EEG (d) questionnaire. Wrong: others are correlational.
2. What does TMS do? (a) induces small currents in cortex via a magnetic pulse [correct] (b) records single neurons (c) injects dye (d) removes tissue. Wrong: others are different methods.
3. What is a double dissociation? (a) two lesions each impairing a different function [correct] (b) one lesion impairing everything (c) two scans agreeing (d) two drugs. Wrong: others do not isolate separable functions.
4. A limit of single-neuron recording? (a) poor time resolution (b) samples very few neurons [correct] (c) cannot detect spikes (d) always harmless. Wrong: resolution is excellent; coverage is tiny.
5. Written: Why would a researcher combine fMRI with TMS in one study?

## Flashcard seeds
- Q: What does a lesion study test? A: Whether a region is necessary for a function.
- Q: What is TMS? A: Brief magnetic pulses that induce currents in cortex through the scalp.
- Q: What is DBS used for? A: Treating conditions such as Parkinson's disease with implanted electrodes.
- Q: What is optogenetics? A: Using light to control specific neurons made light-sensitive.
- Q: What did Hubel and Wiesel record? A: Orientation-tuned neurons in cat visual cortex.
- Q: What is a virtual lesion? A: Temporary disruption of a region, for example by TMS.
- Q: What is a concept cell? A: A human neuron responding selectively to a specific person or idea.
- Q: Why are human recording studies small? A: They depend on rare clinical implants.

## Go deeper
- Paper: Rorden and Karnath (2004), https://doi.org/10.1038/nrn1521.
- Book chapter: OpenStax Psychology 2e, section 3.4 "The Brain and Spinal Cord", https://openstax.org/books/psychology-2e/pages/3-4-the-brain-and-spinal-cord (fetched; it describes EEG and fMRI briefly and the split-brain case, not TMS or DBS).
- Lecture: MIT 9.13 The Human Brain (Kanwisher), Lecture 4 "Cognitive Neuroscience Methods I", https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/resources/lecture-4-cognitive-neuroscience-methods-i/ (listed as confirmed in the course library; I did not re-open it).

## Sources
rorden2004, hallett2007, hubel1962, penfield1937, boyden2005, quiroga2005, horvath2015, openstax3, ocw913
