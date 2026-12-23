---
module: 2
week: 4
lesson: 1
title: The brain as a network
objectives:
  - Explain what "functional connectivity" measures and what it does not
  - Describe the default mode, salience and frontoparietal networks
  - Explain why one region rarely does one job
---

## Hook
Lie still in a scanner and do nothing. Surely the brain goes quiet? In fact, a set of regions becomes more active when you stop a task, and researchers argued about whether that was a key discovery or an artefact. What does it mean to say the brain is a network, and what does a "network" label actually claim?

## Core ideas
1. **Graphs.** A *network* (or graph) is a set of *nodes* (brain regions) linked by *edges* (connections). Network science, borrowed from maths and physics, asks which nodes are hubs, how clustered connections are, and how short paths are between regions.
2. **Structural connectivity.** The physical wiring, the white matter tracts. Mapping it all is called mapping the *connectome*, a term used by Sporns, Tononi and Kotter in 2005 (Hagmann is often credited with using it independently in the same year; I could not confirm that). In humans it is estimated indirectly using diffusion MRI, which has known errors, such as mistaking crossing fibres.
3. **Functional connectivity.** Statistical correlation between the activity time courses of two regions. If two regions rise and fall together, they are "functionally connected". Correlation is not causation, nor direct wiring: two regions can correlate because of a shared third input, and head motion in the scanner can create fake correlations.
4. **Resting state.** Many studies scan people at rest, without a task, and compute functional connectivity. This is easy to collect and standardise, which is why large datasets exist, but "rest" is not a neutral state (people mind-wander, fall asleep or fidget).
5. **Default mode network (DMN).** Raichle and colleagues (2001) described a consistent set of regions that decrease their activity during goal-directed tasks relative to rest (medial prefrontal cortex, posterior cingulate and precuneus, parts of lateral parietal and temporal cortex), and proposed that this reflects a baseline "default mode" of brain function. Later work (the Buckner et al. 2008 review, abstract read) links the default network to autobiographical memory retrieval, envisioning the future and conceiving the perspectives of others; mind-wandering is also commonly linked to it. Calling it "the brain's idle mode" is misleading: it is metabolically busy and supports self-generated thought.
6. **Anticorrelated networks.** Fox and colleagues reported that the DMN is negatively correlated with a "task-positive" set of regions. The interpretation is debated, since the negative correlations depend on a preprocessing step (global signal regression) that can create them.
7. **Parcellating the cortex.** Yeo and colleagues clustered the resting-state data of 1,000 people into 7 (and a finer 17) large networks: visual, somatomotor, dorsal attention, ventral attention (often called salience), limbic, frontoparietal control, and default (the first six labels confirmed from papers using the parcellation; the seventh from my knowledge of it). This map is widely used as a convenient shorthand.
8. **The salience and frontoparietal networks.** The *salience network* (anchored in the dorsal anterior cingulate and frontoinsular cortex, per Seeley et al.) is proposed to detect what is behaviourally important and help switch between the DMN and task networks (Seeley, Menon). The *frontoparietal control network* supports goal-directed, flexible tasks. The "triple network model" proposes that disturbances of these interactions contribute to psychiatric conditions; this is a hypothesis, not established fact.
9. **Hubs and rich clubs.** Some regions link many parts of the network (which regions count as hubs differs between studies; I did not check a specific list). Damage to hubs may cause wide effects, but hub claims depend on how the network is defined.
10. **Networks overlap.** A region can belong to more than one network at different times. The same region may appear in attention, memory and language tasks, so asking "what does region X do?" usually gives different answers in different contexts.
11. **Dynamic connectivity.** Connectivity changes second to second; stable maps hide this variability. How much of the variation is meaningful rather than noise is an open question.

## Key studies
- **Raichle et al. (2001), "A default mode of brain function."** PNAS, DOI 10.1073/pnas.98.2.676. Design (abstract read): quantitative PET measures of oxygen extraction in resting adults, which were remarkably uniform across the brain, together with PET and fMRI studies showing consistent decreases during goal-directed behaviour. Status: *replicated* in broad terms (Buckner et al. 2008 review summarises thirty years of imaging and monkey anatomy supporting an interconnected default network; I did not count studies, so "thousands" was removed), though its functional interpretation is *disputed*. Verified: true.
- **Fox et al. (2005), "The human brain is intrinsically organized into dynamic, anticorrelated functional networks."** PNAS, DOI 10.1073/pnas.0504136102. Design: resting fMRI in healthy volunteers. Result: opposing networks. Status: *disputed*; Murphy et al. (2009, NeuroImage, DOI 10.1016/j.neuroimage.2008.09.036, abstract read) showed that global signal regression forces correlations to sum to a negative value and concluded that it is most likely the cause of the anti-correlations. Verified: true.
- **Yeo et al. (2011), "The organization of the human cerebral cortex estimated by intrinsic functional connectivity."** Journal of Neurophysiology, DOI 10.1152/jn.00338.2011. Design: clustering of resting-state fMRI from 1,000 young adults. Result: 7- and 17-network solutions. Abstract read: 1,000 subjects, a clustering approach, networks identified and replicated across the cortex. Status: *not-tested* by a direct replication in this brief; other parcellations exist (for example Glasser et al. 2016 with 180 areas per hemisphere) that use different data and give different detail. Verified: true.
- **Seeley et al. (2007), "Dissociable intrinsic connectivity networks for salience processing and executive control."** Journal of Neuroscience, DOI 10.1523/JNEUROSCI.5587-06.2007. Design: resting fMRI in healthy volunteers, identifying a salience network. Abstract read: resting-state analysis identified a salience network anchored in dorsal anterior cingulate and orbital frontoinsular cortex and a separate executive-control network; anxiety ratings correlated with the first, executive performance with the second. Status: *not-tested* here (I found no replication study to read); the label is widely used and function claims are *mixed*. Verified: true.
- **Menon (2011), "Large-scale brain networks and psychopathology: a unifying triple network model."** Trends in Cognitive Sciences, DOI 10.1016/j.tics.2011.08.003. A theory paper, not an experiment. Status: *not-tested* in the sense of strong causal tests. Verified: true.
- **Sporns, Tononi and Kotter (2005), "The human connectome: a structural description of the human brain."** PLoS Computational Biology, DOI 10.1371/journal.pcbi.0010042. Status: *replicated* as a framework (Human Connectome Project followed). Verified: true.
- **Bassett and Sporns (2017), "Network neuroscience."** Nature Neuroscience, DOI 10.1038/nn.4502. A review of methods and findings. Verified: true.
- **Buckner, Andrews-Hanna and Schacter (2008), "The brain's default network."** Annals of the New York Academy of Sciences, DOI 10.1196/annals.1440.011. A review of DMN function. Verified: true.

## Common misconceptions
- *"The default mode network is where the brain does nothing."* It is metabolically active and supports self-related and social thought.
- *"Functional connectivity shows wires."* It shows statistical dependence.
- *"Each network has one function."* Networks overlap and shift with task.
- *"Connectomes are complete maps."* In humans they are indirect estimates; a full cell-level map exists only for very small nervous systems: the 302-neuron worm C. elegans, a fruit fly larva (about 3,000 neurons) and, since 2024, the adult fruit fly brain (about 139,000 neurons; FlyWire Nature package, from a search summary).

## Disagreements and open questions
- Does negative connectivity reflect real brain opposition or a preprocessing artefact?
- How many networks are there, and are their borders sharp?
- Do network differences in disorders such as depression or schizophrenia show causes or just consequences?
- Individual differences: are the group-average networks useful for a single person?

## Visual and lab ideas
- **Network graph explorer:** a brain-shaped node-link diagram with nodes grouped by colour into the 7 Yeo networks. The learner clicks a node to highlight its strongest connections and toggles between "structural" and "functional" views.
- **Task switch animation:** a timeline showing DMN activity rising during rest and falling during a hard task, with the salience network as the switch. The learner toggles "daydream" and "work".
- **Correlation trap:** two synthetic signals with a hidden common input; the learner sees they correlate and has to decide whether the regions are directly linked.

## Quiz seeds
1. What does functional connectivity measure? (a) physical wires (b) correlated activity between regions [correct] (c) neurotransmitter levels (d) axon thickness. Wrong: structural connectivity maps wires.
2. Which regions are central to the DMN? (a) medial prefrontal and posterior cingulate cortices [correct] (b) occipital pole (c) cerebellum only (d) brainstem. Wrong: others are not core members.
3. What is the salience network thought to do? (a) detect important events and help switch networks [correct] (b) store memories (c) control heartbeat (d) process smell. Wrong: others describe different systems.
4. Why are negative correlations in resting fMRI debated? (a) preprocessing choices can create them [correct] (b) they cannot occur (c) they are always real (d) they come from the heart. Wrong: the debate is about analysis.
5. Written: Why is it misleading to call the DMN "the brain at rest"?

## Flashcard seeds
- Q: What is a connectome? A: A map of the brain's connections.
- Q: What is functional connectivity? A: Statistical correlation between activity in different regions.
- Q: Name core DMN regions. A: Medial prefrontal cortex, posterior cingulate and precuneus, lateral parietal and temporal areas.
- Q: What did Yeo et al. 2011 produce? A: A 7 and 17 network map of the cortex from 1,000 people's resting data.
- Q: What is a hub? A: A node with many or crucial connections.
- Q: What is the salience network? A: Anterior insula and anterior cingulate network linked to detecting what matters.
- Q: Why is "rest" not neutral? A: People mind-wander, fidget or doze during rest scans.
- Q: What does the triple network model propose? A: That DMN, salience and control network interplay underlies some psychiatric problems (a hypothesis).

## Go deeper
- Paper: Raichle et al. (2001), https://doi.org/10.1073/pnas.98.2.676 (open access).
- Book chapter: Bassett and Sporns (2017) review (abstract read; an overview of network neuroscience, not a beginner text), https://doi.org/10.1038/nn.4502. No free beginner textbook section on brain networks was confirmed.
- Lecture: MIT 9.13 The Human Brain (Kanwisher), Lecture 21 "Brain Networks", https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/resources/lecture-21-brain-networks/ (listed as confirmed in the course library; I did not re-open it).

## Sources
raichle2001, fox2005, yeo2011, seeley2007, menon2011, sporns2005, bassett2017, buckner2008, murphy2009, glasser2016, ocw913
