---
title: Integrated information theory and the adversarial collaboration
minutes: 45
summary: Integrated information theory starts from experience itself and ends with some startling claims about which systems are conscious. This lesson explains its central measure, phi, the first head-to-head test against global workspace theory, and the 2023 row over whether it is science at all.
---

Most theories of consciousness start with the brain and ask which part, or which process, might be the conscious one. Last lesson's workspace theory did exactly that.

One theory runs the other way. It begins with experience itself, asks what any physical system would need to be like to have it, and only then looks at the brain. It reaches some strange conclusions. One is that a simple grid of richly connected components could be conscious, while an ordinary computer running a perfect simulation of your brain might be conscious hardly at all.

```check
{"id": "hook", "q": "Guess: why might a theory say that a computer simulating your brain is barely conscious, while a simple, richly wired physical grid has some consciousness?", "options": ["Because the theory ties consciousness to the physical causal structure of a system, not to the program it runs", "Because computers are too slow", "Because grids are bigger than computers"], "answer": 0, "explain": "On integrated information theory, what matters is how the physical parts of a system constrain one another. A standard computer's hardware is not integrated in the right way, whatever software it runs."}
```

## Starting from experience

**Integrated information theory (IIT)** was proposed by Giulio Tononi in 2004 and later developed with Christof Koch and others.

Its starting point is that experience exists, and has certain essential features. The theory sets these out as **axioms**: experience exists for itself (it is intrinsic), it has structure, it is specific (this experience and not another), it is unified (it cannot be split into independent parts), and it is definite. The exact wording of the axioms has varied across versions, and it was not checked against the original texts for this course.

IIT then turns each axiom into a **postulate**: a claim about what a physical system must be like to support that feature. For example, the system must have cause-and-effect power over itself, and it must be **integrated**: a whole whose parts do not simply run side by side.

```study
{"who": "Giulio Tononi", "year": "2004", "title": "An information integration theory of consciousness. BMC Neuroscience, 5, 42", "method": "Proposes that consciousness corresponds to a system's capacity to integrate information, defines a measure of it, and links the idea to sleep and anaesthesia.", "sample": "Not an experiment: a theoretical proposal.", "result": "Consciousness corresponds to a system's capacity to integrate information.", "status": "not-tested", "statusNote": "Main objections: phi is almost impossible to compute for real brains, and the theory predicts consciousness in trivial systems.", "href": "https://doi.org/10.1186/1471-2202-5-42"}
```

## Phi: how much the whole does

IIT's measure of integrated information is written with the Greek letter **phi** (Φ). Roughly, it asks how much a system *as a whole* constrains its own past and future, beyond what its parts do independently.

Higher phi means more consciousness. A system with a phi of zero has none at all.

The key idea is easiest to see in a network that falls apart. If a system splits cleanly into two halves that never affect each other, the whole adds nothing beyond the parts, so on IIT's view there is no single conscious whole there. The toy below lets you try this. It is a much simplified stand-in, not real phi: it only counts how hard the network is to split.

```viz
iit-integration-toy
```

```check
{"id": "split", "q": "A system is made of two groups of parts, and nothing in one group ever affects the other. What would IIT say about the system as a whole?", "options": ["It is twice as conscious as either group", "It is not one conscious whole, because the whole adds nothing beyond the separate groups", "It is conscious only if it is made of neurons"], "answer": 1, "explain": "Integration is about the whole doing more than its parts. If a system splits into independent pieces, its integration as a whole is zero."}
```

## What follows from the theory

Some consequences of IIT are surprising.

Consciousness, on this view, is a matter of a system's *physical* causal structure, not its software. So a standard digital computer running a program has little or no consciousness, because its physical hardware is not integrated enough, whatever the program does. A very simple but richly interconnected physical lattice, on the other hand, might have some.

In the brain, IIT ties consciousness mainly to a **posterior "hot zone"** of the cortex, towards the back of the head, rather than to the frontal lobes.

```myth
Myth: IIT says everything is conscious.
Fact: It says anything with non-zero integrated information has some consciousness. That is a weaker claim than "everything", though still surprising, and the theory is formulated differently from panpsychism.
```

```myth
Myth: Phi can be measured in the brain.
Fact: For a real brain, phi is almost impossible to compute. Only approximations exist.
```

## Two theories, two predictions

Put IIT next to the workspace theory and the contrast is sharp. The workspace theory says consciousness is broadcasting, and gives prefrontal cortex a central role. IIT says consciousness is integration, and points to posterior cortex.

Because they predict different things, they can be tested against each other. That is what made the first head-to-head test possible.

## A new way of testing theories

An **adversarial collaboration** is a study designed jointly by rival theorists. Before any data are collected, both sides agree on the experiments, on what each theory predicts, and on what would count as a failure. The methods are **preregistered**: written down and published in advance, so no one can move the goalposts afterwards.

Why go to such lengths? Because theories of consciousness are flexible. When a result comes in, a theory's supporters can often find a way to read it as support, and its critics a way to read it as failure. Agreeing in advance what each theory predicts closes off that escape route, at least in part. It turns "my theory can explain that" into "my theory said that would happen, in writing, before we looked".

A programme funded by the Templeton foundation paired the workspace theory with IIT. The result was published in *Nature* in 2025 by the Cogitate Consortium.

People viewed clearly visible images of faces, objects, letters and false fonts (letter-like shapes that are not real letters), each shown for half a second, one second or a second and a half. Their brain activity was recorded with three methods. Before you look at the results, predict them.

```viz
cogitate-prediction-duel
```

```study
{"who": "Cogitate Consortium", "year": "2025", "title": "Adversarial testing of global neuronal workspace and integrated information theories of consciousness. Nature, 642, 133-142", "method": "Preregistered adversarial collaboration. Participants viewed suprathreshold faces, objects, letters and false fonts for 0.5, 1.0 or 1.5 seconds while brain activity was recorded with fMRI, MEG or intracranial EEG.", "sample": "256 participants: fMRI 120, MEG 102, intracranial EEG 34.", "result": "Content information in visual, ventrotemporal and inferior frontal cortex; sustained occipital and lateral temporal responses tracking duration; frontal-early visual synchronisation. But no sustained synchronisation within posterior cortex (a problem for IIT), and a lack of ignition at offset plus limited prefrontal coding of some conscious dimensions (problems for the workspace theory).", "status": "disputed", "statusNote": "The experiment has not been independently replicated, and the theories' proponents contest what the results mean. Effect sizes were not recorded in this course's sources.", "href": "https://www.nature.com/articles/s41586-025-08888-1"}
```

Notice the difference between *challenged* and *falsified*. A theory is challenged when a prediction it signed up to does not come out. It is falsified only if there is no reasonable way to keep it. In practice, a challenged theory can be revised, its supporters can question whether the test measured the right thing, or the prediction can turn out to have been stated too strongly. That is why one study, however large and careful, rarely ends a scientific argument.

The headline is that both theories were challenged. In the paper's own summary, the results align with some predictions of each theory while substantially challenging key tenets of both. Neither was falsified, and neither won.

```myth
Myth: The Cogitate test proved one of the theories wrong.
Fact: The results challenged both, and neither was falsified. Each side has disputed the interpretation.
```

## Is IIT science at all?

In September 2023, before the full paper appeared, the debate turned sharp. An open letter was posted on the preprint server PsyArXiv under the group name "IIT-Concerned". Its listed authors were Fleming, Frith, Goodale, Lau, LeDoux, Lee, Michel, Owen, Peters and Slagter, and news coverage reported 124 signatories. The letter called IIT **pseudoscience**, on the grounds that the theory as a whole is not empirically testable.

```study
{"who": "Fleming and colleagues (the IIT-Concerned group)", "year": "2023", "title": "The Integrated Information Theory of Consciousness as Pseudoscience. PsyArXiv preprint", "method": "An open letter arguing about the scientific status of IIT.", "sample": "Not an experiment: an argument. Reported as signed by 124 researchers (the count comes from news coverage).", "result": "IIT as a whole is not empirically testable, so it should be considered pseudoscience.", "status": "not-tested", "statusNote": "Main objection: others replied that the label was unfair and that the theory does generate testable predictions.", "href": "https://doi.org/10.31234/osf.io/zsr78"}
```

Others replied that the label was unfair, and that the theory does generate testable predictions. In 2025 a commentary in *Nature Neuroscience*, first author Klincewicz, writing with the same IIT-Concerned group, developed the critics' argument further under the title "What makes a theory of consciousness unscientific?".

```check
{"id": "pseudo", "q": "What was the central charge of the 2023 open letter about IIT?", "options": ["That IIT had failed the Cogitate test", "That IIT, as a whole theory, is not empirically testable", "That IIT's authors had faked data"], "answer": 1, "explain": "The charge was about testability of the theory as a whole. It was not a claim of fraud, and it came before the full Cogitate paper was published."}
```

## What to take away

IIT makes some of the boldest claims of any theory in this week. Its strength is that it starts where the hard problem starts, with experience itself, and gives a precise answer to which systems are conscious. Its cost is that the answer is hard to compute, hard to test, and sometimes strange.

The Cogitate study did something just as important as any single result. It showed that rival theories of consciousness can agree on a fair test in advance. It did not crown a winner.

```note What researchers still argue about
**Is IIT scientific, philosophical, or a mixture?** The 2023 dispute is still open.

**Back or front?** Is the posterior cortex the main seat of experience, or is prefrontal involvement essential?

**More adversarial tests?** Other pairings of theories could be tested the same way. Whether they will settle more than this one did is not yet known.
```
