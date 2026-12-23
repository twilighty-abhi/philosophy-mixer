---
title: Resting potential and the action potential
minutes: 40
summary: How a membrane full of tiny channels turns salty water into a travelling electrical signal. You will follow a single spike from rest to threshold to recovery, and see why every spike is the same size.
---

A neuron is, roughly, a bag of salty water. It has no wires and no moving parts. Yet it can send a signal down a fibre thinner than a hair, over and over, without the signal fading.

Two physiologists, Hodgkin and Huxley, worked out how in the 1940s and early 1950s. They did it on a squid.

Before you start, commit to a guess about the signal itself.

```check
{"id": "hook", "q": "You press on your skin gently, then hard. In the nerve cells carrying that touch, what changes?", "options": ["Each signal gets bigger", "The signals come more often, but each one is the same size", "The signals travel faster"], "answer": 1, "explain": "Each spike is the same size whenever it happens. A stronger stimulus makes spikes come more often. This is the all-or-none rule, and the rest of the lesson explains why it holds."}
```

## Charged particles and a fussy wall

Salt dissolved in water splits into **ions**: atoms carrying an electric charge. The ones that matter most here are sodium (Na+) and potassium (K+), both positive, and chloride (Cl-), which is negative.

A neuron is wrapped in a fatty **membrane** that ions cannot cross on their own. The fluid on each side is different:

- **Inside** there is more potassium, plus large proteins carrying negative charge.
- **Outside** there is more sodium and more chloride.

Ions can only get through the membrane by way of **channels**: proteins that span the membrane and form a pore. Some channels are always open. These **leak channels** are mostly potassium channels. Others open only when something signals them to.

The most important kind for this lesson are **voltage-gated channels**. They open or close depending on the voltage across the membrane. That single property is the trick behind every nerve signal.

## Why the inside is negative

Picture potassium inside the cell, at high concentration, with leak channels open. Potassium drifts outward, down its **concentration gradient** (from where there is more of it to where there is less).

Each potassium ion that leaves takes a positive charge with it. The big negative proteins cannot follow. So the inside of the cell becomes negative compared with the outside. That growing negative charge starts pulling potassium back in, and the two pulls settle at a balance point.

For a typical neuron that balance point is about **-70 millivolts** (thousandths of a volt), inside compared with outside. This is the **resting potential**.

What keeps the gradients from running down? The **sodium-potassium pump**, a membrane protein that uses energy to push three sodium ions out and bring two potassium ions in on each cycle. The pump maintains the gradients over time. But the resting voltage itself is mostly set by potassium leaking out, not by the pump directly.

```check
{"id": "rest", "q": "What is the main reason a resting neuron is negative inside?", "options": ["The pump pushes out more positive charge than it brings in", "Potassium leaks out through open channels, leaving negative charge behind", "Chloride flows in from outside"], "answer": 1, "explain": "Potassium leaking out is the main cause. The pump keeps the gradients in place over time, but it is not what mostly sets the resting voltage. Chloride plays only a minor part."}
```

## Small nudges

Inputs arriving on the dendrites make small, local changes in voltage, called **graded potentials**. They vary in size with the input, and they fade as they spread away from where they started.

An input that pushes the voltage towards zero (less negative) is **depolarising**. One that pushes it further negative is **hyperpolarising**.

Most of these nudges die out. Something different happens only if the voltage at the axon initial segment, the cell's decision point from the last lesson, climbs high enough.

## The spike, step by step

The line the voltage must cross is the **threshold**, roughly -55 mV. Here is what happens when it gets there.

1. **Sodium rushes in.** Voltage-gated sodium channels open. Sodium, much more plentiful outside and drawn by the negative inside, floods in. The voltage shoots upward, to about +30 to +40 mV.
2. **The rise feeds itself.** The rising voltage opens more sodium channels, which lets in more sodium, which raises the voltage further. This is **positive feedback**, and it is why the rise is so fast and so complete.
3. **The sodium channels shut themselves.** Within about a millisecond they **inactivate**, like a built-in timer, and stay blocked for a moment.
4. **Potassium rushes out.** Voltage-gated potassium channels open. Potassium leaves, carrying positive charge out, and the voltage falls.
5. **Overshoot.** The fall often dips below the resting level for a short time. This dip is the **afterhyperpolarisation**.

The whole event is the **action potential**, or **spike**. Watch it happen in the model below, and try changing the ion levels to see what each one does.

```viz
neuron-action-potential
```

## All or none

Because of the positive feedback, a spike is not a matter of degree. Once threshold is crossed, the sodium channels run through their whole cycle, and the spike reaches the same height and shape every time. A stronger push does not make a taller spike. Below threshold, nothing travels at all.

This is the **all-or-none** rule. A neuron either fires or it does not.

## The refractory period

Straight after a spike, the sodium channels are still inactivated. For about a millisecond (longer in some neurons) the cell cannot fire again however hard it is pushed. This is the **absolute refractory period**. After that comes the **relative refractory period**, when the cell can fire, but only with a stronger push than usual.

Try it below. Find the weakest stimulus that fires. Make it as strong as possible and check the spike height. Then bring the second stimulus closer to the first until it fails.

```viz
spike-refractory-lab
```

The refractory period has two big effects.

It **caps the firing rate**. A neuron cannot fire again until it recovers, which sets a theoretical ceiling near 1,000 spikes per second. Most neurons fire far more slowly, typically up to tens of spikes per second.

It also **makes spikes travel one way**, which the next section explains.

## How a spike travels

A spike at one patch of axon membrane pushes the voltage of the next patch past threshold. That patch fires its own full-sized spike, which triggers the next, and so on. The signal is rebuilt at every step, which is why it does not fade over a long axon.

Think of a row of dominoes that stand themselves back up after falling. The patch just behind the spike is still refractory, so the spike cannot turn round and go backwards. It can only move forward into fresh membrane.

```myth
Myth: A nerve impulse is electricity flowing along the nerve like current in a copper wire.
Fact: A spike is a wave of ions crossing the membrane, rebuilt patch by patch. It travels at roughly 0.5 to 120 metres per second, far slower than a signal in a wire.
```

```myth
Myth: A stronger stimulus produces a bigger spike.
Fact: Spike size is fixed. A stronger stimulus produces spikes more often. Strength is carried mainly by the rate of firing, a code covered in the next lesson.
```

```myth
Myth: The sodium-potassium pump powers each spike.
Fact: The spike itself is driven by ions flowing through channels, down gradients that already exist. The pump works in the background, rebuilding those gradients over time.
```

## How it was worked out

The squid has a **giant axon**, typically about 0.5 mm across and up to about 1.5 mm. That is big enough to insert electrodes into, which human neurons, far smaller, were not. Hodgkin and Huxley chose it because it was convenient to measure, not because squid nerves are typical.

```study
{"who": "Hodgkin and Katz", "year": "1949", "title": "The effect of sodium ions on the electrical activity of the giant axon of the squid. Journal of Physiology, 108", "method": "Recordings from squid giant axons while the amount of sodium in the fluid outside the axon was changed.", "sample": "Squid giant axons.", "result": "The spike depends on sodium in the fluid outside the axon: change the outside sodium and the spike changes.", "status": "replicated", "statusNote": "The sodium basis of the spike is textbook consensus. This course did not trace a specific repeat of the experiment.", "href": "https://doi.org/10.1113/jphysiol.1949.sp004310"}
```

In a series of papers in 1952, Hodgkin and Huxley used a technique called the **voltage clamp**, which holds the membrane at a chosen voltage so the currents through it can be measured. That let them separate the sodium current from the potassium current. In the final paper of the series, they wrote equations for how each current changes with voltage and time. When they ran the equations, out came a spike with the right shape, and it travelled at the right speed.

```study
{"who": "Hodgkin and Huxley", "year": "1952", "title": "A quantitative description of membrane current and its application to conduction and excitation in nerve. Journal of Physiology, 117", "method": "The model paper of a 1952 series. Sodium and potassium currents measured with the voltage clamp in companion papers were described by equations, which were then used to reproduce the spike and its speed.", "sample": "Squid giant axons. The number of axons used across the series was not counted for this course.", "result": "Spikes arise from sodium and potassium conductances that depend on voltage and time. The equations reproduced the spike's shape and conduction.", "status": "replicated", "statusNote": "Textbook consensus: the model's form still underlies neuron simulation, and mammalian channels follow the same sodium and potassium logic. Not traced here to a specific paper.", "href": "https://doi.org/10.1113/jphysiol.1952.sp004764"}
```

Hodgkin and Huxley shared the 1963 Nobel Prize in Physiology or Medicine with Eccles. Human neurons are much smaller and use more kinds of channel than the squid axon, so the details differ. The principle holds.

```check
{"id": "ttx", "q": "Tetrodotoxin, the pufferfish toxin, blocks voltage-gated sodium channels. What would you expect to happen to a neuron exposed to it?", "options": ["It would fire larger spikes", "It could not fire spikes, even with strong input", "It would fire spikes that never stop"], "answer": 1, "explain": "The rising phase of the spike depends on sodium rushing in through voltage-gated channels. Block them and the positive feedback never starts, so no spike can fire."}
```

## Putting it together

At rest, potassium leaking out holds the inside of a neuron at about -70 mV. When inputs push the decision point to about -55 mV, sodium channels open, sodium rushes in, and the voltage spikes. The sodium channels then shut, potassium flows out, and the voltage falls back. For a millisecond or so the cell cannot fire again.

From those few rules come the features that shape all of neural signalling. Spikes are all-or-none. They travel one way. They do not fade. And because each spike is identical, a neuron has to say "more" by firing more often.

```note What researchers still argue about
**Where spikes start.** In some neuron types the spike can begin at sites other than the axon initial segment, and dendrites can produce spikes of their own. How much computing dendrites do by themselves is an active topic.

**All or none is not the only code.** Some neurons in some circuits signal with graded voltages and never spike.

**The model is a simplification.** Real neurons use dozens of channel types. The neat Hodgkin-Huxley picture is a useful model, not the final account.
```
