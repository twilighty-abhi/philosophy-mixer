---
module: 2
week: 1
lesson: 3
title: Speed, myelin and neural coding
objectives:
  - Compare conduction speed in myelinated and unmyelinated axons
  - Explain saltatory conduction and what happens in demyelinating disease
  - Explain rate coding and how all-or-none spikes still carry graded information
---

## Hook
If you stub your toe, the message to your brain must travel over a metre. Touch a hot pan and your hand withdraws before you feel the pain. Why are some nerves fast and some slow, and what goes wrong when the speed-up machinery is damaged?

## Core ideas
1. **Speed depends on width and insulation.** A wider axon has less internal resistance, so signals pass along it faster. Evolution pushed this to the extreme in squid giant axons (hence the experiments in lesson 2), but a fat axon takes space and energy.
2. **Myelin.** Vertebrates found a cheaper trick: wrap the axon in layers of fatty insulation called *myelin*. In the brain and spinal cord it is made by oligodendrocytes; in the rest of the body by Schwann cells.
3. **Nodes of Ranvier and saltatory conduction.** Myelin is laid down in segments, with tiny bare gaps (*nodes of Ranvier*) packed with sodium channels. The spike effectively jumps from node to node (*saltatory* conduction, from the Latin for leap), regenerating at each gap. This raises speed and cuts the energy needed to restore ion gradients.
4. **Typical speeds.** Thin unmyelinated fibres (C fibres, many pain and temperature fibres) conduct at about 0.5 to 2 metres per second; thinly myelinated A-delta fibres at about 3 to 30; large myelinated fibres (those carrying muscle-spindle and tendon position information, and motor fibres) reach roughly 50 to 120 metres per second (nerve conduction velocity table, Wikipedia). Different fibre types in the same nerve carry different kinds of information at different speeds. This helps explain why a sharp "first pain" is followed by a dull "second pain".
5. **When insulation fails.** In *multiple sclerosis* (MS) the immune system attacks myelin in the central nervous system, causing slowed or blocked conduction and symptoms that vary with where lesions fall (vision problems, weakness, numbness). Peripheral demyelinating diseases such as Guillain-Barre syndrome work on the nerves outside the brain and spinal cord.
6. **Myelination over a lifetime.** Myelination continues through childhood and adolescence and into the third decade of life, proceeding roughly from back to front, so frontal regions are among the last to mature (reviews describe this gradient; I found no source naming the frontal lobe as strictly the last). This is often linked to the maturing of planning and control, though the causal story is far from simple.
7. **Myelin is not fixed.** Evidence from animals suggests activity and learning can change myelin, adding a form of plasticity beyond synapses (week 4).
8. **Rate coding.** Because spikes are all-or-none, a neuron cannot signal "a little" with a small spike. Instead, stimulus intensity is often reflected in the *firing rate*: more spikes per second for a stronger stimulus. This is *rate coding*.
9. **Other codes.** Timing matters too. *Temporal coding* uses precise spike times (for example, in the auditory system where timing differences of microseconds help locate sounds). *Population coding* means that meaning comes from patterns across many neurons, not from single cells. How much each code is used in different brain areas is debated.
10. **Neural noise.** Real neurons fire with variability. The same stimulus does not produce identical spike trains, which is why researchers average over repeated trials (preview of week 5).

## Key studies
- **Hodgkin and Huxley (1952).** Described in lesson 2; provides the cable and channel framework used to compute speed. DOI 10.1113/jphysiol.1952.sp004764. Status: *replicated*. Verified: true.
- **Myelin and plasticity.** Animal studies suggest learning can alter myelination, but this brief does not cite a specific paper and I did not find or read one, so the claim stays unconfirmed. Status: *not-tested* in humans at the level of causal evidence. Verified: false (no paper cited).
- **Caution about speed figures.** Textbook speeds (like 120 m/s) are upper bounds for the fastest fibres. Quote them as ranges: overall about 0.5 to over 120 m/s.

## Common misconceptions
- *"Myelin is what makes neurons electrical."* Neurons are electrically excitable without myelin; myelin makes the signalling faster and cheaper.
- *"Thoughts travel at the speed of light."* Neural signals move at tens of metres per second at best.
- *"Grey matter versus white matter is just colour."* White matter is white because of myelin around the long-range axons; grey matter holds cell bodies and local connections.
- *"MS is a disease of the muscles."* It is an autoimmune disease of the central nervous system's myelin.

## Disagreements and open questions
- How much information is in spike rate versus precise timing varies by system and is still contested.
- Is myelin plasticity a major route of learning or a minor adjustment in humans?
- What triggers the autoimmune attack in MS (risk factors include genes, vitamin D status and viral exposure, but the cause is not settled)?

## Visual and lab ideas
- **Race animation:** three axons (thin unmyelinated, thick unmyelinated, myelinated) as tracks. Press go and the spike travels along each; the myelinated spike visibly leaps between nodes. A readout shows travel times for a one-metre path.
- **Break the myelin:** a slider for percent myelin loss, with the spike slowing and then failing, linked to a plain description of MS symptoms.
- **Rate code listener:** a stimulus slider (light intensity) drives a raster of spikes and an audio click train. The learner finds that the clicks speed up with intensity but each click sounds the same.
- **Try it:** a simple reaction-time test, with the point that a good part of the delay is conduction plus processing time.

## Quiz seeds
1. What is saltatory conduction? (a) spikes jumping node to node in myelinated axons [correct] (b) spikes moving backwards (c) chemical release (d) glial signalling. Wrong: the others describe different processes.
2. Which cells make myelin in the brain? (a) astrocytes (b) microglia (c) oligodendrocytes [correct] (d) Schwann cells. Wrong: Schwann cells do this in peripheral nerves.
3. How does a neuron signal a stronger stimulus? (a) bigger spikes (b) more spikes per second [correct] (c) a slower spike (d) a longer axon. Wrong: spike size is fixed.
4. What happens to conduction in demyelinated axons? (a) faster (b) unchanged (c) slowed or blocked [correct] (d) reversed. Wrong: insulation loss slows or stops spikes.
5. Written: Explain why myelin saves energy as well as time.

## Flashcard seeds
- Q: What is myelin? A: Fatty insulation wrapped around axons that speeds conduction.
- Q: What are nodes of Ranvier? A: Gaps between myelin segments where spikes are regenerated.
- Q: How fast are the fastest nerve fibres? A: Roughly 100 m/s or a bit more (up to about 120 m/s).
- Q: What disease attacks central myelin? A: Multiple sclerosis.
- Q: What is rate coding? A: Representing intensity by the firing rate of spikes.
- Q: What is population coding? A: Representing information by the pattern across many neurons.
- Q: What cells myelinate peripheral nerves? A: Schwann cells.

## Go deeper
- Paper: Hodgkin and Huxley (1952), https://doi.org/10.1113/jphysiol.1952.sp004764 for the cable and channel basics.
- Book chapter: OpenStax Psychology 2e, section 3.2 "Cells of the Nervous System" (covers myelin and nodes of Ranvier), https://openstax.org/books/psychology-2e/pages/3-2-cells-of-the-nervous-system.
- Lecture: Sapolsky, Stanford Human Behavioral Biology, lecture 10, "Introduction to Neuroscience I", https://www.youtube.com/watch?v=5031rWXgdYo (title confirmed via YouTube oEmbed; I did not watch it, so I cannot say whether it covers myelin or coding). No free lecture specific to myelin or neural coding was found in the course library.

## Sources
hodgkin1952, openstax3, sapolsky_hbb, kandel2021
