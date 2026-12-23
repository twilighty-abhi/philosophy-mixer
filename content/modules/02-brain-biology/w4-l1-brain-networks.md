---
title: The brain as a network
minutes: 40
summary: Brain regions work in linked teams called networks, and one of the best known teams gets busier when you stop doing a task. This lesson explains what a network claim really says, and where the maps can fool you.
---

Picture yourself lying still inside a brain scanner. The instruction is simple: do nothing. Do not count, do not plan, just rest.

You might expect your brain to quieten down, like a computer going to sleep. Researchers expected something similar. Then they compared rest with hard tasks and found a set of regions doing the opposite of what they had assumed.

Make a guess before you read on.

```check
{"id": "hook", "q": "When people stop a demanding task and simply rest in a scanner, what happens to activity in a particular set of regions in the middle and back of the brain?", "options": ["It drops, because the brain is idling", "It rises, compared with during the task", "Nothing measurable changes anywhere"], "answer": 1, "explain": "It rises relative to the task. Put the other way round, these regions consistently become less active when people start a goal-directed task. That set of regions is now called the default mode network."}
```

That finding launched a whole way of thinking about the brain: not as a list of regions with one job each, but as a set of linked teams. To follow it, you need a few words from maths first.

## Nodes, edges and hubs

A **network**, also called a **graph**, is a set of things joined by links. The things are **nodes**. The links are **edges**. A road map is a network: towns are nodes and roads are edges.

In brain research the nodes are usually regions and the edges are connections between them. **Network science**, borrowed from maths and physics, then asks questions about the shape of the whole map. Which nodes are linked to many others? How tightly clustered are the links? How many steps does it take to get from one region to another?

A node with many links, or links that hold the map together, is called a **hub**. Damage to a hub might be expected to have wide effects, the way closing a major railway junction disrupts trains far away. But which regions count as hubs differs from study to study, because it depends on how the network was defined in the first place.

## Two very different kinds of connection

This is the most important distinction in the lesson. "Connected" can mean two quite different things.

**Structural connectivity** is the physical wiring: the bundles of axons, called white matter tracts, that run between regions. A full map of these connections is called a **connectome**. Sporns, Tononi and Kotter used the term in a 2005 paper that set out the goal of mapping the human connectome, and large projects followed.

In living humans you cannot see each axon. The wiring is estimated indirectly with **diffusion MRI**, a scan that tracks how water moves along fibres. It has known errors. For example, where two bundles cross, the method can mistake the crossing for a turn.

**Functional connectivity** is something else entirely. It is a statistical measure: the correlation between the activity of two regions over time. If two regions tend to rise and fall together, they are called "functionally connected", whether or not any wire runs between them.

That is where the trap lies. Two regions can rise and fall together because both receive the same input from somewhere else. And in a scanner, a small movement of the head can shift the signal in many regions at once and create correlations that have nothing to do with the brain.

Try it below. Each case shows the activity of two regions. Decide whether they are wired directly together, then check.

```viz
brain-networks-correlation-trap
```

```myth
Myth: Functional connectivity maps show the wires between brain regions.
Fact: They show which regions' activity rises and falls together. That can come from a direct wire, from a shared input, or from noise such as head movement. Structural connectivity is the measure that tries to map the wiring.
```

## Rest is not nothing

Much network research scans people at **rest**: no task, just lying still. Researchers then compute functional connectivity between every pair of regions. Rest scans are easy to collect and easy to standardise across labs, which is why very large datasets of them exist.

But "rest" is not a neutral state. People lying in a scanner mind-wander, fidget and sometimes fall asleep. Those differences show up in the data.

```study
{"who": "Raichle and colleagues", "year": "2001", "title": "A default mode of brain function. PNAS", "method": "PET scans measured how much oxygen the brain extracted from the blood in resting adults. The team set this against earlier PET and fMRI studies of people doing goal-directed tasks.", "sample": "Resting adults scanned with PET, plus earlier task studies. The brief used for this lesson gives no total number.", "result": "At rest, oxygen extraction was remarkably even across the brain. During goal-directed tasks, one set of regions consistently decreased its activity. The authors proposed this reflects a baseline 'default mode' of brain function.", "status": "replicated", "statusNote": "In broad terms, yes: a 2008 review by Buckner and colleagues summarises thirty years of imaging and monkey anatomy supporting a linked default network. What the network is for is still argued over.", "href": "https://doi.org/10.1073/pnas.98.2.676"}
```

## The default mode network

The regions Raichle's team described are now called the **default mode network**, or **DMN**. Its core includes the **medial prefrontal cortex** (the front of the brain, along the midline), the **posterior cingulate cortex** and **precuneus** (further back, also along the midline), and parts of the lateral parietal and temporal cortex.

The name makes it sound like an idle setting. It is not. The DMN is metabolically busy. A 2008 review by Buckner, Andrews-Hanna and Schacter linked it to remembering your own past, imagining the future and thinking about other people's perspectives. Mind-wandering is also commonly linked to it. What these share is thought that you generate yourself, rather than thought driven by something in front of you.

```myth
Myth: The default mode network is where the brain does nothing.
Fact: It is active and uses energy. It is linked to self-generated thought: remembering, imagining the future and thinking about other minds. It becomes less active during many outward-focused tasks.
```

## The other big teams

Two more networks come up again and again.

The **salience network** was described by Seeley and colleagues in 2007. It is anchored in the dorsal anterior cingulate cortex and the frontoinsular cortex. The idea is that it detects what matters to you right now, and helps the brain switch between the DMN and the networks that handle outward tasks.

The **frontoparietal control network** links regions in the side of the frontal lobe with regions in the parietal lobe. It supports goal-directed, flexible work: holding a plan in mind, changing strategy when the rules change.

Below is a model of how the three might trade off. Click the blocks to set each 10-second stretch to rest or task, then press play or drag the time slider.

```viz
brain-networks-rest-task
```

If you want to find these areas on a brain, the explorer below lets you click through the regions.

```viz
brain-explorer
```

```study
{"who": "Seeley and colleagues", "year": "2007", "title": "Dissociable intrinsic connectivity networks for salience processing and executive control. Journal of Neuroscience", "method": "Healthy volunteers were scanned at rest. The team looked for sets of regions whose activity moved together.", "sample": "Healthy volunteers. The brief used for this lesson gives no number.", "result": "They found a salience network anchored in dorsal anterior cingulate and orbital frontoinsular cortex, and a separate executive control network. Anxiety ratings were linked to the first; performance on executive tasks was linked to the second.", "status": "not-tested", "statusNote": "No direct replication was found for this course. The label is now widely used, but claims about exactly what the network does are mixed.", "href": "https://doi.org/10.1523/JNEUROSCI.5587-06.2007"}
```

## Opposing teams, or an artefact?

In 2005, Fox and colleagues reported that the DMN and a set of "task-positive" regions were **anticorrelated** at rest: when one went up, the other tended to go down. It was a striking picture of two systems taking turns.

```study
{"who": "Fox and colleagues", "year": "2005", "title": "The human brain is intrinsically organized into dynamic, anticorrelated functional networks. PNAS", "method": "Healthy volunteers were scanned at rest with fMRI. The team correlated the activity of DMN regions with that of task-related regions.", "sample": "Healthy volunteers. The brief used for this lesson gives no number.", "result": "Default network regions and task-positive regions showed opposite, negatively correlated activity.", "status": "disputed", "statusNote": "Murphy and colleagues (2009) showed that a common analysis step, global signal regression, forces correlations to sum to a negative value, and concluded it is most likely the cause of the anticorrelations.", "href": "https://doi.org/10.1073/pnas.0504136102"}
```

The step in question, **global signal regression**, removes the average signal across the whole brain from every region. It is meant to clean out noise that affects the whole brain at once. But removing an average mathematically pushes some correlations below zero. So part of the "opposition" may come from the analysis rather than from the brain.

```check
{"id": "anti", "q": "Why are the negative correlations between the default mode network and task regions debated?", "options": ["Brain regions cannot have opposite activity", "A common clean-up step in the analysis can create negative correlations by itself", "The scanners used in 2005 were too weak to detect them"], "answer": 1, "explain": "Global signal regression removes the brain-wide average, and that forces some correlations to become negative. Murphy and colleagues argued this is the most likely cause, so the debate is about the analysis, not about whether opposition is possible."}
```

## Carving the cortex into networks

If you collect rest scans from enough people, you can group regions whose activity tends to move together. Yeo and colleagues did this with 1,000 people in 2011.

```study
{"who": "Yeo and colleagues", "year": "2011", "title": "The organization of the human cerebral cortex estimated by intrinsic functional connectivity. Journal of Neurophysiology", "method": "A clustering method grouped areas of cortex by how similar their resting activity patterns were.", "sample": "Resting-state fMRI from 1,000 young adults.", "result": "The cortex split into 7 large networks, or a finer 17. The networks were found and replicated across the cortex within the study.", "status": "not-tested", "statusNote": "No separate direct replication was checked for this course. The map is widely used as shorthand, and other maps built from different data give different detail.", "href": "https://doi.org/10.1152/jn.00338.2011"}
```

The labels in the 7-network map include visual, somatomotor, dorsal attention, ventral attention (often called salience), limbic and frontoparietal control. It is a convenient shorthand, not the final word. A different map by Glasser and colleagues in 2016, using other kinds of data, divides each hemisphere into 180 areas.

## Why one region rarely does one job

Networks overlap. The same region can belong to one team during one task and another team during the next. A region that lights up in an attention task may also show up in memory and language tasks. So "what does region X do?" usually gets different answers in different contexts.

Connections also change from second to second. A single map averaged over minutes hides that variation. How much of the change is meaningful and how much is noise is an open question.

And whole connectomes, mapped cell by cell, exist only for very small nervous systems: the 302-neuron worm *C. elegans*, a fruit fly larva with about 3,000 neurons, and since 2024 the adult fruit fly brain, with about 139,000 neurons. For humans, every connectome is an indirect estimate.

```myth
Myth: Each brain network has one function.
Fact: Networks overlap, and regions move between them as the task changes. Labels like "salience" or "default" are useful summaries, not job descriptions.
```

## Reading a network claim

When you meet a claim about brain networks, ask three questions.

1. **Structural or functional?** Is this about wires, or about activity that moves together?
2. **What could produce the correlation besides a direct link?** A shared input, head movement, or an analysis choice.
3. **Is it a map or a mechanism?** A network map describes which regions move together. It does not, on its own, show what causes what.

The same caution applies to the **triple network model** proposed by Menon in 2011. It suggests that disturbances in how the default, salience and control networks interact contribute to psychiatric conditions. It is a useful hypothesis that ties many findings together, but it is a theory paper, not a tested causal account.

```note What researchers still argue about
**Real opposition or artefact?** Whether the default network and task networks truly work against each other, or whether the negative correlations come mostly from global signal regression.

**How many networks?** Seven, seventeen or hundreds of areas, and whether the borders between them are sharp or gradual.

**Cause or consequence?** When network patterns differ in depression or schizophrenia, it is not known whether the differences help cause the condition or result from it.

**Group maps and single people.** Network maps are averages over many brains. How well they describe any one person is still being worked out.
```
