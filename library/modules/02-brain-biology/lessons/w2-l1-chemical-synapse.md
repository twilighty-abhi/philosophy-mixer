---
module: 2
week: 2
lesson: 1
title: The chemical synapse
objectives:
  - Trace the steps from spike arrival to postsynaptic response
  - Contrast chemical and electrical synapses
  - Distinguish excitatory from inhibitory postsynaptic potentials and explain summation
---

## Hook
In 1921 the physiologist Otto Loewi reported a famous experiment: stimulate the nerve to one frog heart, bathe a second heart in the fluid, and the second heart slows too. A chemical, not electricity, had carried the message. Why would the nervous system convert electrical spikes into chemicals at every junction, when that costs time?

## Core ideas
1. **The synapse.** A synapse is the junction where one neuron passes a signal to another cell. The sending side is *presynaptic*, the receiving side *postsynaptic*, and between them lies the *synaptic cleft*, a gap about 20 to 40 nanometres wide in chemical synapses (gap junctions in electrical synapses are only about 3.5 nm).
2. **Sequence of events.** (a) A spike reaches the axon terminal. (b) Voltage-gated calcium channels open, and calcium enters. (c) Calcium triggers *vesicles* (small membrane packets of transmitter) to fuse with the membrane and release *neurotransmitter* into the cleft. (d) Transmitter binds *receptors* on the postsynaptic membrane. (e) Receptors change the postsynaptic voltage. (f) Transmitter is removed by *reuptake* into the terminal or nearby glia, or broken down by enzymes, ending the signal.
3. **Delay.** Katz and Miledi measured a delay of about 0.5 milliseconds between the spike arriving and transmitter release at the frog neuromuscular junction at 20 degrees C (from a search summary of their 1965 Nature letter; I could not open the paper). The delay depends on temperature and synapse type, which is why synapses add measurable delay to reflexes and circuits.
4. **Quantal release.** Bernard Katz and colleagues showed that transmitter is released in packets (*quanta*), each packet being the content of one vesicle. This idea earned Katz a share of the 1970 Nobel Prize.
5. **Why chemicals?** Chemical synapses can amplify (one terminal can drive a big response), integrate many inputs, invert the sign (excite or inhibit), and change strength with experience. *Electrical synapses* (gap junctions) connect cells directly and are faster and synchronise groups of neurons, but they are less flexible. Both exist in the human brain.
6. **EPSPs and IPSPs.** An *excitatory postsynaptic potential* (EPSP) depolarises the receiving cell toward threshold; an *inhibitory postsynaptic potential* (IPSP) pushes it away from threshold (often by letting in chloride or letting out potassium). A single-synapse potential is tiny: typically well under a millivolt in central neurons, with measured values from about 0.1 to a few millivolts depending on the connection (textbook generalisation; ranges seen in individual studies).
7. **Summation.** The receiving neuron adds up all its inputs. *Spatial summation* adds inputs at different places at the same time; *temporal summation* adds inputs that arrive in quick succession. If the total at the axon initial segment reaches threshold, the neuron fires. This is the basic computation neurons perform.
8. **Synaptic strength is adjustable.** Release probability and receptor number change with use. This is the cellular basis of learning (week 4).
9. **Dale's principle, loosely.** A classic rule says a neuron releases the same transmitter at all its terminals. Modern work finds *co-transmission* (a neuron releasing two or more messengers), so the rule is best treated as an approximation.

## Key studies
- **Loewi (1921), "Uber humorale Uebertragbarkeit der Herznervenwirkung."** Pflugers Archiv 189, DOI 10.1007/BF01738910 (confirmed on Crossref). Design: electrically stimulated the vagus nerve of a frog heart in a perfusion chamber and transferred the fluid to a second heart. Result: the second heart slowed. Later work by Henry Dale identified the substance as acetylcholine; Loewi and Dale shared the 1936 Nobel Prize (confirmed on the Nobel Prize site listing). Status: *replicated* many times over (acetylcholine as a neurotransmitter is textbook consensus). The popular "idea came in a dream" story rests on Loewi's own later retelling (not checked here). Verified: true (citation); the paper's content was not read.
- **Fatt and Katz (1952), "Spontaneous subthreshold activity at motor nerve endings,"** Journal of Physiology, DOI 10.1113/jphysiol.1952.sp004735, and **del Castillo and Katz (1954), "Quantal components of the end-plate potential,"** Journal of Physiology, DOI 10.1113/jphysiol.1954.sp005129. Titles and DOIs confirmed on Europe PMC and doi.org; I did not read the abstracts (none is indexed). Idea: tiny spontaneous voltage blips at the muscle junction are multiples of a unit size, the content of one vesicle; the dependence of release on calcium comes from later Katz and Miledi work not cited here. Katz shared the 1970 Nobel Prize with von Euler and Axelrod (Nobel Prize site listing). Status: *replicated* (textbook consensus). Verified: true (titles and DOIs).
- **Luscher and Malenka (2012), "NMDA receptor-dependent long-term potentiation and long-term depression (LTP/LTD)."** Cold Spring Harbor Perspectives in Biology, DOI 10.1101/cshperspect.a005710. A review of how synaptic strength changes; used again in week 4. Status: *replicated* (review; summarises established findings). Verified: true (DOI resolves; abstract read: NMDA-dependent LTP and LTD, AMPA receptors added or removed).

## Common misconceptions
- *"Neurons touch each other."* In chemical synapses they do not; a cleft separates them and the signal crosses by diffusion of molecules.
- *"A neurotransmitter is an excitatory or inhibitory chemical."* What a transmitter does depends on the receptor it meets. Acetylcholine excites skeletal muscle and slows the heart.
- *"A neuron fires whenever it receives input."* It fires only if summed inputs reach threshold.
- *"Synapses are fixed wiring."* Their strengths change constantly.

## Disagreements and open questions
- How much information is carried by the exact timing and failure rate of synaptic release (many synapses fail to release on any given spike)?
- How common is co-transmission, and what is its function?
- How important are astrocytes as a third party at the synapse (the "tripartite synapse" idea)?

## Visual and lab ideas
- **Synapse zoom:** a step-through animation. Tap "spike arrives" and watch calcium entry, vesicle fusion, transmitter crossing the cleft and receptors opening, with a timer showing about 0.5 ms.
- **Summation game:** the learner clicks to deliver excitatory and inhibitory inputs at different positions on a dendrite and times, aiming to make the neuron fire or stay silent. A live voltage trace shows spatial and temporal summation.
- **Loewi in a box:** a stylised replay of the frog heart experiment with the learner choosing what to transfer.

## Quiz seeds
1. What triggers vesicle release? (a) sodium entry (b) calcium entry [correct] (c) potassium exit (d) glucose. Wrong: sodium drives the spike; calcium triggers release.
2. How does transmitter signalling end? (a) diffusion alone (b) reuptake or enzyme breakdown [correct] (c) automatic receptor death (d) myelin. Wrong: diffusion contributes but active removal is key; the others are not mechanisms.
3. What is an IPSP? (a) a signal making firing less likely [correct] (b) a signal making firing certain (c) a spike (d) a vesicle. Wrong: others misdescribe it.
4. Why do chemical synapses add delay? (a) the cleft is long (b) several chemical steps are needed [correct] (c) myelin is absent (d) ions are slow. Wrong: the cleft is tiny; the steps take time.
5. Written: Explain how a neuron can "decide" to fire using summation, without any single synapse being in charge.

## Flashcard seeds
- Q: What is the synaptic cleft? A: The tiny gap between presynaptic and postsynaptic cells.
- Q: What does calcium do at the terminal? A: Triggers vesicle fusion and transmitter release.
- Q: What are quanta? A: Packets of transmitter, each from one vesicle.
- Q: What is reuptake? A: Removal of transmitter back into the terminal or nearby cells.
- Q: What are EPSPs and IPSPs? A: Small voltage changes that push a neuron toward or away from firing.
- Q: What is temporal summation? A: Adding inputs that arrive in quick succession.
- Q: What is an electrical synapse? A: A gap junction linking cells directly.
- Q: Who found chemical transmission in frog hearts? A: Otto Loewi (1921).

## Go deeper
- Paper: Luscher and Malenka (2012), https://doi.org/10.1101/cshperspect.a005710 (open review of synaptic strength change; abstract read and DOI confirmed).
- Book chapter: OpenStax Psychology 2e, section 3.2 "Cells of the Nervous System" (synapse, neurotransmitters table), https://openstax.org/books/psychology-2e/pages/3-2-cells-of-the-nervous-system (fetched).
- Lecture: Sapolsky, Stanford Human Behavioral Biology, lecture 11, "Introduction to Neuroscience II", https://www.youtube.com/watch?v=uqU9lmFztOU (title confirmed via YouTube oEmbed; not watched, so synapse coverage is unchecked).

## Sources
loewi1921, fatt1952, delcastillo1954, katz_nobel, luscher2012, openstax3, sapolsky_hbb, kandel2021
