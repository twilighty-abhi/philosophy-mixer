---
title: Neuroplasticity
minutes: 40
summary: Your brain changes with experience, from single synapses up to measurable shifts in brain scans. This lesson shows how a synapse gets stronger, what the famous taxi driver and juggling studies did and did not prove, and where the hype starts.
---

To get a licence, London taxi drivers have to learn a test called the Knowledge: about 25,000 streets within six miles of Charing Cross. It takes years.

When researchers scanned the brains of licensed drivers, one part of the hippocampus, a structure deep in the brain that is important for memory, was larger than in men who did not drive taxis.

Before you read on, decide what that result shows.

```check
{"id": "hook", "q": "Licensed taxi drivers have a larger rear part of the hippocampus than non-drivers. What can you safely conclude from that comparison alone?", "options": ["Learning the streets made that part of the brain grow", "People born with a bigger hippocampus are more likely to become drivers", "The two groups differ, but this comparison cannot tell you which came first"], "answer": 2, "explain": "A one-time comparison between two groups shows a difference, not its cause. Learning might have changed the brain, or people with that kind of brain might be drawn to the job. Later in the lesson you will see the study that was designed to tell these apart."}
```

## The brain changes with use

**Neuroplasticity**, or just **plasticity**, means that the brain's structure and function change with experience. It happens at many levels: single synapses, networks of cells, and the organisation of whole regions.

Plasticity is not a hopeful idea. It is a well-established fact. The arguments are about how far it can be pushed, how fast, and what a given brain scan actually shows.

## Hebb's idea

In a 1949 book, Donald Hebb proposed a simple rule. When one cell repeatedly helps to make another cell fire, the connection between them gets stronger.

A popular slogan sums this up as "cells that fire together wire together". It is a simplification. Timing and order matter: what counts is one cell helping to fire the other, not just two cells happening to be active at the same moment.

Hebb's rule was a proposal. Nobody had yet seen a synapse strengthen. That came 24 years later.

## Long-term potentiation

In 1973, Bliss and Lomo stimulated a pathway into the hippocampus of anaesthetised rabbits with short, fast bursts of electrical pulses. Afterwards, the same test pulse produced a bigger response than before. The synapses had become stronger, and they stayed that way.

```study
{"who": "Bliss and Lomo", "year": "1973", "title": "Long-lasting potentiation of synaptic transmission in the dentate area of the anaesthetized rabbit following stimulation of the perforant path. Journal of Physiology", "method": "Electrodes stimulated a pathway into the hippocampus and recorded the response. Brief high-frequency trains of pulses were given, and the response to ordinary test pulses was compared before and after.", "sample": "18 anaesthetised rabbits.", "result": "In 15 of the 18 rabbits, the response stayed potentiated (strengthened) for between 30 minutes and 10 hours after the trains.", "status": "replicated", "statusNote": "Replicated extensively in brain slices and in animals. Whether it is the mechanism of memory in humans has not been tested directly.", "href": "https://doi.org/10.1113/jphysiol.1973.sp010273"}
```

This lasting strengthening is called **long-term potentiation**, or **LTP**. Its opposite also exists: **long-term depression**, or **LTD**, is a lasting weakening of a synapse.

## How a synapse knows when to strengthen

You met glutamate in week 2. On the receiving side of a glutamate synapse there are two kinds of receptor that matter here.

**AMPA receptors** do the everyday work. Glutamate opens them and the receiving cell gets a small push towards firing.

**NMDA receptors** are pickier. They open only when two things happen at once: glutamate is present, *and* the receiving cell is already depolarised (pushed towards firing). Because it needs both, the NMDA receptor works as a **coincidence detector**. It is a molecular version of Hebb's "one cell helps to fire another".

When the NMDA receptor opens, calcium flows in. Calcium sets off lasting changes, such as adding more AMPA receptors to the synapse. More AMPA receptors means the same glutamate release now produces a bigger response. That is LTP.

Try it below. A single weak pulse releases glutamate but does not depolarise the cell much. A fast train does both. Use the test pulse to measure the synapse's strength before and after.

```viz
plasticity-ltp-synapse
```

```check
{"id": "nmda", "q": "Why is the NMDA receptor called a coincidence detector?", "options": ["It opens whenever glutamate is present", "It opens only when glutamate is present and the receiving cell is already depolarised", "It counts how many action potentials arrive in a second"], "answer": 1, "explain": "It needs both signals at once: transmitter from the sending cell and depolarisation in the receiving cell. That makes strengthening depend on the two cells being active together, as Hebb proposed."}
```

Is LTP how memories are stored? It is a leading model, and blocking it in animals impairs some kinds of learning. But the link is partly correlational. Direct proof that LTP is *the* memory mechanism in humans is lacking.

## Two kinds of plasticity

**Structural plasticity** is physical change. The small bumps on dendrites where synapses sit, called **dendritic spines**, grow and shrink. New connections form. In some studies, the volume of grey matter measured by MRI changes.

**Functional plasticity** is a change in what a region does. After injury or sensory loss, regions can take on new roles. For example, the "visual" cortex of people blind from birth responds during touch and language tasks.

There is also a difference in *what* drives the change. Some wiring expects typical experience to arrive at the right time, such as normal vision in infancy. Other changes depend on what you, personally, practise, such as a musician's finger skills. The timing question is the subject of the next lesson.

## The taxi drivers

Back to the hook. Maguire and colleagues scanned 16 licensed London taxi drivers in 2000.

```study
{"who": "Maguire and colleagues", "year": "2000", "title": "Navigation-related structural change in the hippocampi of taxi drivers. PNAS", "method": "Structural MRI scans of taxi drivers and of men who did not drive taxis, compared region by region.", "sample": "16 right-handed male licensed London taxi drivers (mean age 44, mean 14.3 years as drivers) and 50 healthy men who did not drive taxis.", "result": "Drivers had larger posterior (rear) hippocampi. A more anterior (front) region was larger in the non-drivers. Posterior volume correlated with time spent as a taxi driver.", "status": "replicated", "statusNote": "A follow-up by the same research group (Woollett and Maguire 2011) followed trainee taxi drivers for four years and found the posterior hippocampus grew in those who qualified, but not in those who failed or in controls. No independent replication was read.", "href": "https://doi.org/10.1073/pnas.070039597"}
```

The link with years of driving is a hint that the job did something. But a one-time comparison cannot rule out that people with a larger posterior hippocampus are drawn to the job, or are better at passing the test.

So Woollett and Maguire followed trainees from the start. They scanned 79 men beginning to learn the Knowledge, and scanned them again three to four years later. By then, 39 had qualified, 20 had not qualified but came back to be tested, and 20 did not return. A group of 31 men who were not training was scanned over the same period.

```study
{"who": "Woollett and Maguire", "year": "2011", "title": "Acquiring 'the Knowledge' of London's layout drives structural brain changes. Current Biology", "method": "MRI scans at the start of training and three to four years later, comparing those who qualified, those who did not, and non-trainees.", "sample": "79 male trainees (39 qualified, 20 did not qualify but returned, 20 did not return) and 31 male controls.", "result": "The groups did not differ at the start. Posterior hippocampal grey matter increased in the trainees who qualified. There was no structural change in those who did not qualify or in the controls.", "status": "not-tested", "statusNote": "No independent replication was found for this course. The design is much stronger than the 2000 study, but it is one study of men in one city.", "href": "https://doi.org/10.1016/j.cub.2011.11.018"}
```

Because the groups started out the same, the growth points to learning, not to a brain the drivers were born with. Use the explorer below to test each rival explanation against both designs.

```viz
plasticity-taxi-designs
```

## Juggling, and a dose of caution

In 2004, Draganski and colleagues scanned 24 volunteers. Twelve learned to juggle three balls; twelve did not. Each person was scanned before training, after training, and again after a stretch without juggling.

```study
{"who": "Draganski and colleagues", "year": "2004", "title": "Changes in grey matter induced by training. Nature", "method": "Three MRI scans: before learning to juggle, after learning, and after a period without practice. Jugglers were compared with non-jugglers.", "sample": "24 volunteers, 12 of whom learned a three-ball juggling routine.", "result": "According to summaries of the paper, jugglers showed a temporary grey matter increase in a motion-sensitive visual area (hMT/V5) and in the left posterior intraparietal sulcus, in the parietal lobe. It decreased again by the third scan.", "status": "disputed", "statusNote": "A 2013 review by Thomas and Baker questioned how robust training-related grey matter changes in adults really are.", "href": "https://doi.org/10.1038/427311a"}
```

That 2013 review is worth knowing about. Thomas and Baker looked across studies of training and brain structure in adults. They concluded that limits in study design, statistics and artefacts may lie behind many reported effects, seriously undermining the evidence. The most robust finding they identified was a change in the volume of the front part of the hippocampus with exercise in older adults.

There is a second problem. An MRI volume change is a coarse readout. It cannot tell you whether the change comes from more neurons, more glia, more blood vessels or more spines.

```myth
Myth: A bigger brain region means a better ability.
Fact: Size changes do not map neatly onto skill, and an MRI volume change does not reveal what changed inside the tissue. Treat "brain region grew" headlines from single studies with care.
```

## What plasticity does and does not promise

Plasticity continues across life, though it is easier and faster at some ages and for some functions.

```myth
Myth: Plasticity ends in childhood.
Fact: The brain keeps changing with experience throughout life. Some kinds of change are easier at particular ages, as the next lesson shows.
```

It is also not always good. The same capacity for change can entrench chronic pain, addiction, fear and phantom limb sensations. And recovery after a stroke is usually partial.

```myth
Myth: Neuroplasticity means you can rewire your brain with any app.
Fact: Practice improves the task you practise. Whether it spreads to other abilities is a separate and much weaker claim, covered in the next lesson.
```

The fair summary: plasticity as a general principle is established, from single synapses upward. Specific claims that a particular training made a particular region grow, based on one imaging study, are much weaker.

```note What researchers still argue about
**What volume changes mean.** How well MRI measures of grey matter reflect changes in actual cells.

**LTP and memory.** Whether LTP is the real memory mechanism, one of several, or partly a product of the strong stimulation used in the lab.

**Recovery after stroke.** What limits recovery, and whether stimulation or training can widen it.
```
