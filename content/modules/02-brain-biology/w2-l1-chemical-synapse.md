---
title: The chemical synapse
minutes: 40
summary: How one neuron passes its message to the next, by turning an electrical spike into a puff of chemicals and back again. You will follow the steps across the gap and see how a neuron adds up thousands of small nudges to decide whether to fire.
---

In 1921 the physiologist Otto Loewi reported an experiment with two frog hearts.

He stimulated the nerve that slows the first heart, and it slowed, as expected. Then he took the fluid that had been bathing that first heart and put it on a second heart, one whose nerve he had not touched. The second heart slowed too.

Something had leaked out of the first heart's nerve into the fluid and carried the message. Before reading on, decide what that tells you.

```check
{"id": "hook", "q": "What did Loewi's two-heart experiment show about how the nerve slowed the heart?", "options": ["The nerve sent electricity through the fluid", "The nerve released a chemical, which carried the message", "The second heart was copying the first by rhythm alone"], "answer": 1, "explain": "A chemical. Fluid alone, with no nerve connection and no electrical stimulation of the second heart, was enough to slow it. Later work by Henry Dale identified the substance as acetylcholine."}
```

That raises a puzzle. Inside a neuron, the signal is electrical and fast. Why would the nervous system convert it into chemicals at almost every junction, when that costs time? By the end of this lesson you should be able to answer.

## The junction

A **synapse** is the junction where one neuron passes a signal to another cell. The sending side is **presynaptic**. The receiving side is **postsynaptic**.

At a chemical synapse the two cells do not touch. Between them is the **synaptic cleft**, a gap about 20 to 40 nanometres wide. A nanometre is a millionth of a millimetre. Tiny, but a real gap.

## Six steps across the gap

Here is what happens when a spike arrives at an axon terminal.

1. **The spike arrives** at the terminal.
2. **Calcium enters.** The spike opens voltage-gated calcium channels, and calcium ions flow into the terminal.
3. **Vesicles release their load.** The terminal is full of **vesicles**: small membrane packets, each holding a dose of **neurotransmitter**, the chemical messenger. Calcium triggers some vesicles to fuse with the terminal membrane and spill their transmitter into the cleft.
4. **Transmitter binds receptors.** The molecules drift across the cleft and attach to **receptors**, proteins in the postsynaptic membrane shaped to fit them.
5. **The receiving cell's voltage changes.** Receptors respond by changing the voltage of the postsynaptic cell, either nudging it towards firing or away from it.
6. **The signal is cleaned up.** Transmitter is removed, either taken back up into the terminal or nearby glia (**reuptake**) or broken down by enzymes. This ends the message, ready for the next one.

Step through it in the model below. The drug menu will matter more in two lessons' time; for now, watch the normal sequence.

```viz
synapse-transmission
```

All those steps take time. Katz and Miledi measured a delay of about 0.5 milliseconds between the spike arriving and transmitter being released, at the junction between frog nerve and muscle at 20 degrees Celsius. The delay varies with temperature and the type of synapse. It is short, but chain a few synapses together and the delays add up in reflexes and circuits.

```check
{"id": "calcium", "q": "A drug blocks the calcium channels in an axon terminal. The spike still arrives normally. What happens next?", "options": ["Transmitter is released as usual", "Little or no transmitter is released", "The spike jumps directly to the next neuron"], "answer": 1, "explain": "Calcium entry is the trigger for vesicles to fuse and release transmitter. Without it, the spike arrives but the message is not passed on."}
```

## Packets of chemical

In the early 1950s Bernard Katz and his colleagues recorded from the junction between nerve and muscle. Even with no spike, they saw tiny spontaneous blips in the muscle's voltage. The blips were not random sizes. They came in multiples of a basic unit.

Their interpretation: transmitter is released in packets, called **quanta**, and each packet is the contents of one vesicle. A normal response is many packets released together.

```study
{"who": "Fatt and Katz; del Castillo and Katz", "year": "1952 and 1954", "title": "Spontaneous subthreshold activity at motor nerve endings (Journal of Physiology, 1952); Quantal components of the end-plate potential (Journal of Physiology, 1954)", "method": "Recordings at the junction between nerve and muscle, looking at small spontaneous voltage changes and at the parts that make up a normal response.", "sample": "Nerve-muscle junctions (the papers' exact preparations were not checked for this course).", "result": "Small spontaneous blips come in multiples of a unit size, the content of one vesicle. Normal responses are built from many such packets.", "status": "replicated", "statusNote": "Quantal release is textbook consensus. Katz shared the 1970 Nobel Prize with von Euler and Axelrod. The abstracts were not read for this course.", "href": "https://doi.org/10.1113/jphysiol.1954.sp005129"}
```

## Electrical synapses, and why chemistry wins most of the time

Not every synapse uses chemicals. At an **electrical synapse**, two cells are joined directly by channels called **gap junctions**, with a gap of only about 3.5 nanometres. Current flows straight from one cell to the next. Electrical synapses are faster, and they are good at making groups of neurons fire in step. Both kinds exist in the human brain.

So why use the slower chemical kind at all? Because chemistry buys flexibility:

- **Amplification.** One small terminal can release enough transmitter to drive a large response.
- **Sign switching.** The same incoming spike can excite one cell and inhibit another, depending on the receptors.
- **Integration.** A neuron can weigh many chemical inputs against one another.
- **Adjustability.** The strength of a chemical synapse can change with use. That is the cellular basis of learning, which week 4 covers.

Electrical synapses do less of this. That is the answer to the opening puzzle: the delay buys a junction that can compute and learn.

```myth
Myth: Neurons touch each other where they connect.
Fact: At a chemical synapse they do not. A cleft of about 20 to 40 nanometres separates them, and the signal crosses as molecules drifting across. Only electrical synapses join cells directly.
```

## Pushes and pulls

The voltage changes in step 5 come in two kinds.

An **excitatory postsynaptic potential** (**EPSP**) depolarises the receiving cell, pushing it towards threshold. An **inhibitory postsynaptic potential** (**IPSP**) pushes it away from threshold, often by letting chloride in or potassium out.

Each one is tiny. A single synapse typically changes the voltage of a neuron in the brain by well under a millivolt; measured values run from about 0.1 to a few millivolts, depending on the connection. Remember from the last lessons that the gap from rest (about -70 mV) to threshold (about -55 mV) is around 15 millivolts. A single input is nowhere near enough on its own.

## Adding it all up

So the receiving neuron adds. It sums all its EPSPs and IPSPs, and only if the total at the axon initial segment reaches threshold does it fire.

There are two ways inputs combine.

- **Spatial summation**: inputs arriving at different places on the cell at the same time add together.
- **Temporal summation**: inputs arriving in quick succession, even from one synapse, add together before each has faded.

Inputs far out on the dendrites also fade more before they reach the trigger zone than inputs close to the cell body.

Try to make the neuron below fire. Start with the presets, then build your own pattern by clicking the trace.

```viz
psp-summation-game
```

This adding-up is the basic computation a neuron performs. No single synapse is in charge. The decision to fire emerges from the balance of many pushes and pulls arriving at about the same time.

```myth
Myth: A neuron fires whenever it receives an input.
Fact: It fires only if the sum of all its inputs, excitatory and inhibitory, reaches threshold at the trigger zone. Most single inputs change nothing on their own.
```

```myth
Myth: Each neurotransmitter is either an excitatory or an inhibitory chemical.
Fact: What a transmitter does depends on the receptor it meets. Acetylcholine excites skeletal muscle, yet it slows the heart, as in Loewi's experiment.
```

```study
{"who": "Loewi", "year": "1921", "title": "Über humorale Übertragbarkeit der Herznervenwirkung (On the humoral transmissibility of the action of heart nerves). Pflügers Archiv, 189", "method": "The nerve that slows a frog heart was stimulated electrically, and the fluid bathing that heart was transferred to a second heart.", "sample": "Frog hearts.", "result": "The second heart slowed, so a chemical released by the nerve had carried the signal. Henry Dale later identified it as acetylcholine; Loewi and Dale shared the 1936 Nobel Prize.", "status": "replicated", "statusNote": "Acetylcholine as a neurotransmitter is textbook consensus. The original paper was not read for this course.", "href": "https://doi.org/10.1007/BF01738910"}
```

## Synapses change

Synapses are not fixed wiring. How likely a terminal is to release transmitter, and how many receptors sit on the receiving side, both change with use. A review by Lüscher and Malenka (2012) describes one well-studied way this happens: receptors are added to a synapse to strengthen it, or removed to weaken it. That is the start of the story of learning in the brain, picked up in week 4.

One more old rule needs softening. **Dale's principle** says a neuron releases the same transmitter at all its terminals. Modern work finds **co-transmission**: some neurons release two or more messengers. Treat the rule as an approximation.

## Putting it together

A chemical synapse turns a spike into calcium entry, calcium into vesicle release, transmitter into receptor binding, and receptor binding into a small voltage change in the next cell. Then the transmitter is cleared away. The steps cost about half a millisecond, but they make the junction flexible: it can amplify, excite or inhibit, combine inputs, and change its strength.

The receiving neuron adds up thousands of these tiny pushes and pulls across space and time, and fires only when the total crosses threshold.

```note What researchers still argue about
**Failure as information.** Many synapses fail to release any transmitter on a given spike. How much information the timing and failure rate of release carry is still debated.

**Co-transmission.** How common is it for one neuron to release several messengers, and what does it achieve?

**A third party at the synapse.** How important are astrocytes, which wrap around many synapses? The "tripartite synapse" idea gives them an active role; how large that role is remains open.
```
