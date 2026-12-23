---
title: Speed, myelin and neural coding
minutes: 35
summary: Why some nerve fibres are a hundred times faster than others, what goes wrong when their insulation is damaged, and how a neuron whose spikes are all the same size can still say "a little" or "a lot".
---

Stub your toe and the message has to travel more than a metre to reach your brain. Often you notice two pains: a sharp one straight away, and then, a moment later, a dull ache that builds.

Why two? Before you read on, make a guess.

```check
{"id": "hook", "q": "Why might a stubbed toe give a sharp 'first pain' followed by a dull 'second pain'?", "options": ["The brain takes a second look and decides it hurts more", "Different nerve fibres carry the message at different speeds", "The toe sends a second, separate message once it swells"], "answer": 1, "explain": "The same nerve contains fibre types that conduct at very different speeds. Fast fibres deliver the first, sharp signal; much slower ones arrive later. This lesson explains what makes a fibre fast."}
```

## Two ways to go faster

The last lesson showed that a spike travels by regenerating itself, patch by patch, along the axon. How fast it moves depends mainly on two things.

The first is **width**. A wider axon has less internal resistance, so signals pass along it faster. Evolution pushed this to an extreme in the squid's giant axon, which is why Hodgkin and Huxley could work on it. But a fat axon costs a lot of space and energy.

The second is **insulation**, and it is the trick vertebrates rely on.

## Myelin and the leaping spike

**Myelin** is a wrapping of fatty layers around an axon. Inside the brain and spinal cord it is made by **oligodendrocytes**. In the rest of the body it is made by **Schwann cells**. (Both were introduced in the first lesson as kinds of glia.)

Myelin is not one continuous sleeve. It is laid down in segments, with tiny bare gaps between them called **nodes of Ranvier**. The nodes are packed with sodium channels.

So the spike does not regenerate everywhere. It is rebuilt at each node in turn and, in effect, jumps from one node to the next. This is called **saltatory conduction**, from the Latin word for leap.

Leaping does two useful things. It makes the signal much faster. And because the spike happens only at the nodes, less energy is needed afterwards to restore the ion gradients. Myelin saves energy as well as time.

Watch the spike leap in the model below. Then drag the damage slider up and see what happens.

```viz
myelin-speed-lab
```

```check
{"id": "nodes", "q": "In a myelinated axon, where is the full spike regenerated?", "options": ["Everywhere along the axon, just faster", "Only at the nodes of Ranvier, the bare gaps between segments", "Only at the cell body"], "answer": 1, "explain": "Sodium channels are packed into the nodes, and the spike is rebuilt at each one in turn, so it appears to leap from gap to gap."}
```

## How fast is fast?

Speeds vary enormously between fibre types. Here are three, from nerve conduction tables.

- **C fibres**: thin and unmyelinated. Many carry pain and temperature. About **0.5 to 2 metres per second**.
- **A-delta fibres**: thinly myelinated. About **3 to 30 metres per second**.
- **Large myelinated fibres**: those carrying information about muscle stretch and limb position, and the motor fibres that command muscles. Roughly **50 to 120 metres per second**.

Switch the visual above to "Race over a metre" and play it. By the time the fastest fibres have delivered their message, the C fibres have barely started.

Two cautions about those figures. They are ranges, not fixed values. And the top figure of 120 metres per second is an upper bound for the very fastest fibres, not a typical speed. Across all fibre types, nerve conduction runs from about 0.5 to a little over 120 metres per second.

This is the answer to the hook. A single nerve bundles together fibres of different types, each carrying different kinds of information at different speeds. That helps explain the quick, sharp "first pain" followed by a slower, dull "second pain".

```myth
Myth: Thoughts and nerve signals travel at the speed of light.
Fact: Even the fastest nerve fibres conduct at only tens of metres per second, up to roughly 120. That is fast for a body and extremely slow next to light.
```

```myth
Myth: Myelin is what makes neurons electrical.
Fact: Neurons are electrically excitable without myelin, and many axons have none. Myelin makes signalling faster and cheaper.
```

## When the insulation fails

In **multiple sclerosis** (MS), the body's immune system attacks myelin in the brain and spinal cord. Where myelin is lost, conduction slows or is blocked altogether. Symptoms depend on where the damage falls. Problems with vision, weakness and numbness are common examples.

Other diseases damage myelin outside the brain and spinal cord. **Guillain-Barré syndrome** is one: it affects the peripheral nerves.

```myth
Myth: Multiple sclerosis is a disease of the muscles.
Fact: It is an autoimmune disease that damages myelin in the central nervous system. Weakness happens because the signals to the muscles are slowed or blocked, not because the muscles are diseased.
```

## Grey and white

Slice a brain and you see two colours. **White matter** is white because of the myelin wrapped around its long-distance axons. **Grey matter** holds the cell bodies and local connections.

Myelination is not finished at birth. It continues through childhood and adolescence and into the third decade of life, moving roughly from the back of the brain to the front. So frontal regions are among the later ones to mature. People often link this to the slow maturing of planning and self-control in teenagers. That link is plausible, but the causal story is far from simple.

Is myelin fixed once it is laid down? There are suggestions from animal research that activity and learning can change it, which would make myelin a form of learning alongside changes at synapses. The sources checked for this course did not include a specific study, so treat that idea as unconfirmed for now.

## Saying "how much" with identical spikes

Every spike is the same size. So how does a neuron tell your brain that a light is dim or bright, or that a touch is gentle or firm?

Mostly by **how often** it fires. A stronger stimulus produces more spikes per second. Representing intensity by firing rate is called **rate coding**. Try it below, and listen to a single trial.

```viz
rate-coding-raster
```

Notice two things. Each tick is identical; only the spacing changes. And repeating the same stimulus never gives exactly the same spike train. Real neurons are noisy in this way, which is why researchers who record from them **average over many repeated trials**. You will meet that averaging trick again in week 5.

Rate is not the only code.

- **Temporal coding** uses the precise timing of spikes, not just how many there are.
- **Population coding** means the information lies in the pattern of activity across many neurons, not in any single cell.

How much each code is used, and where in the brain, is still debated.

```study
{"who": "Hodgkin and Huxley", "year": "1952", "title": "A quantitative description of membrane current and its application to conduction and excitation in nerve. Journal of Physiology, 117", "method": "Equations describing the sodium and potassium currents of the squid giant axon, built from voltage-clamp measurements.", "sample": "Squid giant axons.", "result": "The model reproduced both the shape of the spike and its speed along the axon, providing the framework still used to calculate how axon properties set conduction speed.", "status": "replicated", "statusNote": "Textbook consensus: its form underlies modern neuron simulation. Not traced here to a specific later paper.", "href": "https://doi.org/10.1113/jphysiol.1952.sp004764"}
```

## Putting it together

A spike's speed depends on the axon's width and, above all, on myelin. Myelin forces the spike to regenerate only at the nodes, so it leaps, saving both time and energy. Fibre types range from about half a metre per second to over a hundred, and a single nerve mixes them. When myelin is damaged, as in MS, signals slow or fail.

Because spikes are all-or-none, a neuron mostly signals "how much" by how often it fires. The brain also uses timing and patterns across many cells, and because single neurons are noisy, it pays to look at many trials or many cells at once.

```note What researchers still argue about
**Rate or timing?** How much information is carried by firing rate and how much by precise spike timing varies from one system to another, and it is still contested.

**Myelin and learning.** If myelin does change with experience, is that a major route of learning in humans, or a minor adjustment? The evidence is not yet in.

**What triggers MS?** Risk factors include genes, vitamin D status and viral exposure, but the cause is not settled.
```
