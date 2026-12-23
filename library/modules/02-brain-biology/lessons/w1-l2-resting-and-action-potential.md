---
module: 2
week: 1
lesson: 2
title: Resting potential and the action potential
objectives:
  - Explain why a resting neuron is negatively charged inside
  - Describe the sequence of sodium and potassium channel events in a spike
  - Explain the all-or-none rule and the refractory period
---

## Hook
A neuron is a bag of salty water that can send a signal down a cable thinner than a hair, with no moving parts and no wire. How can a membrane do that, and how did two scientists in the 1940s and 50s work it out by clamping the voltage of a giant squid axon?

## Core ideas
1. **Ions and the membrane.** Neurons are surrounded by a fatty membrane that charged particles (*ions*) cannot cross without help. Inside the cell there is more potassium (K+) and large negatively charged proteins; outside there is more sodium (Na+) and chloride (Cl-).
2. **Channels.** Proteins that span the membrane form *channels*. Some are always open ("leak" channels, mostly potassium), others open only in response to a signal. *Voltage-gated* channels open or close depending on the membrane voltage, which is the key trick behind spikes.
3. **Resting potential.** Because potassium leaks out down its concentration gradient, positive charge leaves and the inside becomes negative. The balance point for a typical neuron is about -70 millivolts relative to outside. The *sodium-potassium pump* uses energy to push three Na+ out and two K+ in per cycle and maintains the gradients over time; the resting voltage itself is mostly set by the leak.
4. **Graded potentials.** Inputs at dendrites make small local voltage changes that fade with distance. Depolarising inputs push the voltage towards zero (less negative); hyperpolarising ones push it further negative.
5. **Threshold and the spike.** If the voltage at the axon initial segment reaches a threshold of roughly -55 mV, voltage-gated sodium channels open. Na+ rushes in, driving the voltage up (to about +30 to +40 mV), which opens more sodium channels: a positive-feedback burst.
6. **Recovery.** Within about a millisecond the sodium channels inactivate (a built-in timer) and voltage-gated potassium channels open, so K+ flows out and the voltage falls, often overshooting below rest (*afterhyperpolarisation*).
7. **All or none.** A spike has the same size and shape whenever it happens; a bigger stimulus does not make a bigger spike. It either fires or it does not.
8. **Refractory periods.** For about a millisecond after a spike (some neurons longer) the neuron cannot fire at all (*absolute refractory period*) because sodium channels are inactivated, then needs a stronger input (*relative refractory period*). This makes spikes travel one way along the axon. It sets a theoretical ceiling near 1,000 spikes per second; most neurons fire far more slowly, typically up to tens of spikes per second.
9. **Propagation.** A spike at one patch of membrane depolarises the neighbouring patch past threshold, so it regenerates along the axon without fading, like a row of dominoes that reset themselves.

## Key studies
- **Hodgkin and Huxley (1952), "A quantitative description of membrane current and its application to conduction and excitation in nerve."** Journal of Physiology, DOI 10.1113/jphysiol.1952.sp004764. Design: this is the model paper of a series of 1952 papers. The voltage-clamp measurements on squid giant axons, which separated the sodium and potassium currents, are in the companion papers (for example DOI 10.1113/jphysiol.1952.sp004717); here the currents are fitted with equations that reproduce the spike and its speed. Sample: not applicable as a single-sample study; I did not count the axons used across the series. Result: spikes arise from voltage- and time-dependent sodium and potassium conductances. Nobel Prize 1963 (shared with Eccles). Replication status: *replicated* in principle (textbook consensus: the model's form underlies neuron simulation and mammalian channels show the same sodium and potassium logic; I did not trace this to a specific paper). The Nobel Prize in 1963 was shared with Eccles (confirmed via Nobel Prize site listing). Verified: true.
- **Hodgkin and Katz (1949), "The effect of sodium ions on the electrical activity of the giant axon of the squid."** Journal of Physiology, DOI 10.1113/jphysiol.1949.sp004310 (confirmed on Crossref; the DOI previously listed in sources-a.json belonged to a different paper on temperature). Showed that the spike depends on external sodium. Status: *replicated* (textbook consensus). Verified: true.
- **Squid axon choice.** The giant axon is typically about 0.5 mm across and up to about 1.5 mm (Wikipedia, squid giant axon), big enough to insert electrodes. This was a methodological advantage, not a claim that squid neurons are typical. Human neurons are far smaller and have more channel types; the principle holds but details differ.

## Common misconceptions
- *"Nerve impulses are electricity flowing like in a wire."* Spikes are regenerating waves of ion movement across a membrane. They travel at roughly 0.5 to 120 metres per second (nerve conduction velocity tables), millions of times slower than a signal in copper wire.
- *"A stronger stimulus causes a bigger spike."* Spike size is fixed; stronger stimuli cause more frequent spikes.
- *"The pump creates each spike."* The pump rebuilds gradients over time; a single spike moves so few ions that it can fire many times with the pump switched off briefly.
- *"Neurons are either excitatory or inhibitory so signalling is simple."* Each neuron integrates hundreds to thousands of inputs of both kinds.

## Disagreements and open questions
- Where exactly the spike starts in different neuron types (initial segment versus other sites) and how much dendrites compute on their own (active dendritic spikes) are active research topics.
- Subthreshold signalling and non-spiking neurons in some circuits show that "all or none" is not the only code.
- Real neurons use dozens of channel types; the neat four-variable Hodgkin-Huxley picture is a useful simplification, not the final account.

## Visual and lab ideas
- **Interactive voltage trace:** a neuron schematic above a live voltage-versus-time graph. The learner clicks "inject current" with a slider for strength and watches the voltage climb to threshold and spike, or not.
- **Ion lens:** toggle to see sodium and potassium channels opening as coloured gates on a cross-section of axon membrane, synchronised to the graph.
- **What if?** Buttons to block sodium channels (like tetrodotoxin, pufferfish toxin) or potassium channels, or raise outside potassium, and see the resulting trace change. Describe why each result happens.
- **Refractory demonstration:** two quick stimuli with an adjustable gap; the second fails when too close.

## Quiz seeds
1. Why is a resting neuron negative inside? (a) sodium pump alone (b) potassium leaving through leak channels leaves negative charge behind [correct] (c) chloride entering (d) myelin. Wrong: the pump helps but is not the main source; chloride has a minor role; myelin is insulation.
2. What causes the rising phase of the spike? (a) K+ entering (b) Na+ entering through voltage-gated channels [correct] (c) Ca2+ leaving (d) pump reversal. Wrong: K+ leaves in the falling phase; the others do not drive the rise.
3. What does "all or none" mean? (a) all neurons fire together (b) a spike has fixed size, it either occurs or not [correct] (c) bigger stimuli give bigger spikes (d) spikes always travel in both directions. Wrong: each of the others is false.
4. What makes spikes travel one way? (a) a refractory period behind the spike [correct] (b) a one-way pump (c) magnetic fields (d) glia. Wrong: the others do not set direction.
5. Written: Explain in your own words why Hodgkin and Huxley used the squid giant axon, and what their model explained.

## Flashcard seeds
- Q: What is the typical resting potential of a neuron? A: About -70 mV.
- Q: What opens first when threshold is reached? A: Voltage-gated sodium channels.
- Q: What ends the spike? A: Sodium channel inactivation and potassium channels opening.
- Q: What does the sodium-potassium pump move? A: Three Na+ out and two K+ in per cycle, using energy.
- Q: What is the absolute refractory period? A: A short time after a spike when no new spike can fire.
- Q: Why did Hodgkin and Huxley use squid? A: Its giant axon was large enough for electrodes.
- Q: What is hyperpolarisation? A: The voltage becoming more negative than rest.
- Q: How does stimulus strength get coded? A: Mainly by spike rate, not spike size.

## Go deeper
- Paper: Hodgkin and Huxley (1952), https://doi.org/10.1113/jphysiol.1952.sp004764 (open on the Physiological Society site; dense, read the abstract and discussion).
- Book chapter: Noba, "Neurons" module, https://nobaproject.com/modules/neurons (free, short).
- Lecture: Sapolsky, Stanford Human Behavioral Biology, lecture 10, "Introduction to Neuroscience I", https://www.youtube.com/watch?v=5031rWXgdYo (title confirmed via YouTube oEmbed; I did not watch it, so I cannot confirm it covers the action potential in detail). The MIT 9.01 course page lists no confirmed lecture URLs, so no specific MIT lecture is given.

## Sources
hodgkin1952, hodgkin1949, noba_neurons, sapolsky_hbb, kandel2021
