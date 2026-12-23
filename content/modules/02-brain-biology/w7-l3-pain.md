---
title: Pain
minutes: 45
summary: Pain is not a simple readout of damage. It is an experience the brain builds from danger signals, context and expectation. This lesson covers gate control, a gene without which people feel no pain, the search for a brain signature of pain, the "rejection hurts" claim and how big placebo effects really are.
---

Soldiers with serious wounds sometimes report surprisingly little pain. Meanwhile a paper cut, a tiny injury, can sting for an hour.

If pain were a gauge of how much damage your body had taken, both of those would be impossible.

```check
{"id": "hook", "q": "Which statement best fits those two observations?", "options": ["Pain measures tissue damage, but people under-report it in emergencies", "Pain is an experience the brain builds, shaped by context, attention and expectation as well as by damage signals", "Pain is entirely in the mind and has nothing to do with the body"], "answer": 1, "explain": "Damage signals matter, but they are only one input. The brain combines them with context, attention, mood and learning to produce the experience of pain. That is why pain and damage can come apart in both directions."}
```

## The signal and the experience

Start with two words that are easy to confuse.

**Nociceptors** are nerve endings that respond to heat, pressure or chemicals strong enough to damage tissue. Their activity is called **nociception**: the detection of potential harm.

**Pain** is the unpleasant experience. The brain constructs it, and it is shaped by context, attention, mood and past learning.

Usually the two go together. But they can come apart. You can have nociception with little pain, as in the soldier's case, and pain without much nociception.

```myth
Myth: Pain equals tissue damage.
Fact: Pain is the brain's interpretation of danger signals. Context and expectation can turn it up or down, so the amount of pain does not reliably tell you the amount of damage.
```

## Two speeds of pain

Stub your toe and you may notice two waves. First a sharp, precise jab. Then, a moment later, a dull, spreading ache.

These come from two kinds of fibre. **A-delta fibres** are thin and wrapped in myelin, so they conduct fast; they carry the sharp first pain. **C fibres** have no myelin and conduct slowly; they carry the dull, burning second pain.

The signals travel up the spinal cord to the thalamus, then on to many brain regions. Somatosensory cortex helps work out where the pain is and how intense it is. The **insula** and the **anterior cingulate cortex** are involved in how unpleasant it feels.

## The gate in the spinal cord

In 1965 Melzack and Wall proposed **gate control theory**. Cells in the spinal cord act like a gate on the pain signal. Input from touch fibres can partly close the gate, letting less of the pain signal through. Signals coming down from the brain can also open or close it.

This explains something everyone does without thinking: rubbing a bumped elbow makes it hurt less. Try it in the model below.

```viz
pain-gate-control
```

The exact circuit Melzack and Wall drew has since been revised, and the research brief rates the theory's status as mixed for that reason. But the central idea, that the nervous system adjusts pain signals before and after they reach the brain, remains at the heart of pain science.

One way the brain closes the gate is by releasing its own opioid chemicals, called **endorphins**, which dampen pain. This **descending control** is thought to help explain why pain can vanish under extreme stress, and part of how placebos work.

## A gene that pain depends on

What would it be like to feel no pain at all? A rare group of people know.

```study
{"who": "Cox and colleagues", "year": "2006", "title": "An SCN9A channelopathy causes congenital inability to experience pain. Nature", "method": "Genetic mapping in families where several members had been unable to feel pain since birth.", "sample": "Three consanguineous families (the parents were related) from northern Pakistan; the number of affected people was not read for this course.", "result": "Affected people carried one of three different mutations that each break a gene called SCN9A. The gene builds a sodium channel (Nav1.7) used by pain-signalling nerves, and the mutations stopped the channel working.", "status": "replicated", "statusNote": "Later work has found further variants and confirmed the mechanism, according to the research brief.", "href": "https://doi.org/10.1038/nature05413"}
```

People born unable to feel pain suffer injuries. That shows what pain is for: it is a warning system. It also shows that, in humans, a single molecule can be necessary for pain signalling.

## Can a brain scan measure pain?

Pain is private. Doctors have to rely on what people tell them. So a brain-based pain measure would be a big deal.

```study
{"who": "Wager and colleagues", "year": "2013", "title": "An fMRI-based neurologic signature of physical pain. New England Journal of Medicine", "method": "A machine-learning model was trained on brain scans to find a pattern of activity that predicts how intense heat pain is. It was then tested on new people.", "sample": "Four studies, 114 participants in total.", "result": "The pattern told painful heat from non-painful warmth with 94% or more sensitivity and specificity in the first study, and 93% in new participants. It was weaker at telling physical pain from social pain (85% sensitivity, 73% specificity). An opioid painkiller, remifentanil, substantially reduced its response.", "status": "mixed", "statusNote": "An important step, but not a clinical test. The authors themselves said its ability to predict pain in patients still needed testing.", "href": "https://doi.org/10.1056/NEJMoa1204471"}
```

**Sensitivity** here means the share of truly painful trials the pattern flagged as painful: the hit rate from the first lesson this week. **Specificity** is the share of non-painful trials it correctly said were not painful: the correct-rejection rate.

```viz bars
{"title": "How well the brain pain signature classified new cases (Wager and colleagues 2013)", "series": ["Sensitivity", "Specificity"], "groups": [{"label": "Painful heat vs warmth (new people)", "values": [93, 93]}, {"label": "Physical vs social pain", "values": [85, 73]}], "caption": "Very good at the task it was built for, noticeably weaker at separating physical pain from social pain. Neither number makes it a test for pain in patients."}
```

## Does rejection really hurt?

```study
{"who": "Eisenberger, Lieberman and Williams", "year": "2003", "title": "Does rejection hurt? An fMRI study of social exclusion. Science", "method": "People were scanned while playing a computer ball-tossing game (Cyberball) in which the other players eventually stopped throwing them the ball.", "sample": "13 participants, according to a press summary.", "result": "The anterior cingulate cortex was more active when people were excluded than when included, and its activity tracked how distressed they said they felt. The region is also active in physical pain, which led to the popular claim that rejection hurts in the same way.", "status": "disputed", "statusNote": "That exclusion causes distress is well replicated. The claim that this brain activity means rejection is literally painful is disputed: later work found the patterns differ, and a 2017 meta-analysis reportedly found the dorsal anterior cingulate was not reliably engaged.", "href": "https://doi.org/10.1126/science.1089134"}
```

Here is the logical problem. The anterior cingulate is active in many states, not just pain. Concluding "this region is active, so the person is in pain" is called **reverse inference**, and it is weak when a region does many jobs. Think of a kitchen light being on. It is on when someone is cooking, but also when someone is washing up, looking for a snack or reading at the table. Seeing the light on does not tell you which.

Woo and colleagues (2014) tested it more directly. They scanned 60 people experiencing painful heat and, separately, looking at photos of an ex-partner and of a friend. Pattern classifiers told pain from warmth, and rejection from a friend, with 92% and 80% accuracy. But the rejection pattern performed at chance on pain, and the pain pattern at chance on rejection, even within the dorsal anterior cingulate. The two share regions, but not patterns.

```check
{"id": "reverse", "q": "Why does activity in the anterior cingulate during social exclusion not prove that rejection is physically painful?", "options": ["The scanner cannot detect activity in that region", "The region is active in many mental states, and finer patterns for rejection and pain turn out to differ", "Social exclusion produces no distress"], "answer": 1, "explain": "Inferring a specific mental state from a region that serves many processes is reverse inference. When Woo and colleagues looked at detailed activity patterns, pain and rejection were represented differently, even where they overlapped."}
```

```myth
Myth: Social pain is the same thing as physical pain in the brain.
Fact: They share some general brain regions, but the detailed patterns of activity differ. "Rejection hurts" is a fine metaphor, not a demonstrated identity.
```

## How big are placebo effects?

A **placebo** is a treatment with no active ingredient. **Placebo analgesia** is pain relief that comes from expecting relief.

Brain scans show placebos can change activity in pain-related regions. In 2004, Wager and colleagues found that placebo pain relief went with reduced activity in the thalamus, insula and anterior cingulate, and more activity in prefrontal cortex while people anticipated the pain.

But a later pooled analysis complicates the picture. Zunhammer and colleagues (2018) combined 20 studies with 603 healthy volunteers. Placebos clearly reduced how much pain people reported (an effect size of g = -0.66), but had only a very small effect on the brain pain signature. Placebos seem to work largely through routes other than the core pain-signal pattern.

How large are placebo effects in medicine generally? A Cochrane review by Hróbjartsson and Gøtzsche (2010) compared placebo with no treatment at all across 234 trials. Effects were small on average. For outcomes measured on a scale, mostly things patients report themselves, the pooled effect was a standardised difference of -0.23, and -0.28 for pain. For yes-or-no outcomes, the effect was very small (a relative risk of 0.93), and yes-or-no pain outcomes showed no clear effect. Effects on pain varied a lot between trials, and only 16 trials (8%) were at low risk of bias.

```myth
Myth: Placebos work miracles.
Fact: Average placebo effects are small and show up mostly on things people report themselves, such as pain. Part of what looks like a placebo effect is natural recovery and changes in how people report symptoms.
```

## Putting it together

Pain starts with nociceptors and travels on fast and slow fibres, but what you feel is decided further up. Spinal gates, signals from the brain and the brain's own opioids all turn the signal up or down. A single gene can be necessary for pain, a brain pattern can track it in the lab, and expectations can change how much it hurts.

**Chronic pain**, pain that lasts beyond healing, can involve nerves that have become more sensitive and changes in the brain. It is not "all in the mind", though psychological factors influence it, and psychological treatments help some people.

```note What researchers still argue about
**How much of gate control survives?** The broad idea is accepted; the details of the circuit are still being revised.

**Can a brain signature become a clinical test?** Lab patterns work well for heat pain in healthy volunteers. Whether any pattern can measure pain in patients reliably is an open question.

**Are placebo effects real pain relief, or response bias?** People report less pain, but the core pain signature barely changes. Researchers disagree about what that means.
```
