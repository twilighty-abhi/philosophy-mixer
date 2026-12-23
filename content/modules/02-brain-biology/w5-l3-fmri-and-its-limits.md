---
title: fMRI and its limits
minutes: 45
summary: Brain scans produce striking coloured maps, but those maps are statistics built on a slow, indirect blood signal. This lesson explains what fMRI measures and the five traps behind many shaky brain-scan headlines, and ends with a checklist you can use on any news story.
---

In 2009, a group of researchers put an Atlantic salmon into a brain scanner. They showed it photographs of people in social situations and asked it to judge what the people were feeling.

The salmon was dead. It had been bought dead and was scanned within an hour.

When the team analysed the scan the way many studies did at the time, without a certain correction, they found "brain activity" in the dead fish.

```check
{"id": "hook", "q": "Why did the dead salmon's brain appear to respond to the photographs?", "options": ["Fish brain cells stay active for a while after death", "The scanner malfunctioned", "Testing thousands of points at once without correction guarantees some false alarms"], "answer": 2, "explain": "It was pure noise. A scan contains thousands of tiny measurement points, and if you test each one without correcting for the number of tests, some will pass by chance. With proper correction, the salmon showed nothing. The study was a joke with a serious point."}
```

The salmon study, by Bennett, Miller and Wolford, was presented as a poster in 2009 and published in 2010 in the *Journal of Serendipitous and Unexpected Results*. To see why it mattered, start with what a scanner actually measures.

## What fMRI measures

**Functional magnetic resonance imaging**, or **fMRI**, uses a strong magnet to detect the **BOLD signal**, short for blood-oxygen-level-dependent.

Here is the chain. Active neurons use oxygen. The body responds by sending extra oxygen-rich blood to the area. Blood carrying oxygen has slightly different magnetic properties from blood that has given its oxygen up, and the scanner can detect that difference. In 1990, Ogawa and colleagues showed, in experiments on animal brains, that MRI contrast depends on how oxygenated the blood is. That is the basis of fMRI.

So fMRI does not measure neurons firing. It measures a change in blood that follows neural activity.

## Slow, blurred and indirect

The blood response is slow. It peaks about 4 to 6 seconds after the neural activity that caused it. A thought that took half a second leaves a blood trace lasting many seconds. Compare that with the millisecond timing of EEG from the last lesson.

```viz
fmri-bold-delay
```

What kind of neural activity does BOLD track? In 2001, Logothetis and colleagues recorded neural activity and the BOLD signal at the same time in monkeys. BOLD matched **local field potentials**, which reflect the input arriving at an area and local processing, better than it matched the spikes the area sends out.

The scan divides the brain into **voxels**, three-dimensional pixels, typically a few millimetres across. Each voxel contains a very large number of neurons. So one voxel's signal is a blurred summary of a crowd.

## Coloured maps are statistics

A typical experiment compares two conditions, such as looking at faces versus looking at houses, and asks where the signal is reliably higher in one than the other. The colours on the final map show the result of a statistical test at each voxel.

They are not pictures of "how hard the brain is working". They are pictures of where a difference passed a statistical threshold.

```myth
Myth: Bright areas on a brain scan are where the brain is working hardest.
Fact: The colours show where a statistical test comparing two conditions passed a threshold, using a slow blood signal. A region can be busy in both conditions and show no colour at all.
```

## Trap 1: many tests, many false alarms

A scan has tens of thousands of voxels. Suppose you test each one with the usual threshold, p less than 0.05. That threshold means accepting a 5% chance of a false alarm *per test*. Across tens of thousands of tests, you should expect thousands of false alarms, even in a brain doing nothing.

This is the **multiple comparisons problem**. The fixes are corrections that account for the number of tests. The salmon showed "activity" without correction and none with it.

Try it below. Start with the dead salmon and the uncorrected threshold. Then switch on a correction, and then try a living brain with a real effect hidden in it.

```viz
fmri-false-positive-map
```

Notice the trade-off. Stricter corrections remove false alarms, but they can also remove weak real effects.

## Trap 2: corrections that do not correct

Even corrected methods can fail. In 2016, Eklund, Nichols and Knutsson tested the methods themselves.

```study
{"who": "Eklund, Nichols and Knutsson", "year": "2016", "title": "Cluster failure: why fMRI inferences for spatial extent have inflated false-positive rates. PNAS", "method": "Real resting scans from healthy people were split at random into fake groups, so any group difference had to be a false alarm. The team ran 3 million group analyses using three widely used software packages (SPM, FSL and AFNI).", "sample": "Resting-state scans from 499 healthy people in public datasets.", "result": "Common cluster-based methods, meant to keep false alarms at 5%, gave false-positive rates up to about 70%. The main cause was that the data's spatial patterns did not match the methods' assumptions. A permutation test kept to the intended rate.", "status": "replicated", "statusNote": "Accepted as a methodological finding. Its practical impact was disputed: an early claim that some 40,000 studies might be affected was corrected, and summaries report the authors later estimating that at least 10% of studies used the most problematic setting.", "href": "https://doi.org/10.1073/pnas.1602413113"}
```

## Trap 3: double dipping

Suppose you search the whole brain for the voxels whose activity correlates best with a personality score. Then you report how strongly those voxels correlate with the score. The number will be inflated, because you picked those voxels *for* being high in this very data.

This is **circular analysis**, also called **non-independence** or **double dipping**: selecting and measuring on the same data.

```study
{"who": "Vul and colleagues", "year": "2009", "title": "Puzzlingly high correlations in fMRI studies of emotion, personality, and social cognition. Perspectives on Psychological Science", "method": "A survey of the authors of published studies about how they had analysed their data, plus an analysis of the correlations they reported.", "sample": "Authors of 55 published articles.", "result": "Reported correlations above 0.8 were higher than the reliability of the brain and personality measures allows. More than half of the surveyed authors had used a non-independent analysis. A preprint version was titled 'Voodoo Correlations in Social Neuroscience'.", "status": "replicated", "statusNote": "The criticism has held up. A very large later study (Marek and colleagues 2022, about 50,000 people) found brain-wide links with behaviour far smaller than early small studies reported. What failed is the claim Vul was criticising, not his analysis.", "href": "https://doi.org/10.1111/j.1745-6924.2009.01125.x"}
```

## Trap 4: too few people

**Statistical power** is the chance that a study detects an effect that is really there. Low power causes two problems. True effects are often missed. And when a small study does find something, the effect it reports tends to be an overestimate.

```viz bars
{"title": "Median statistical power, as estimated by Button and colleagues (2013)", "series": ["Median power"], "groups": [{"label": "Neuroscience meta-analyses published in 2011", "values": [21]}, {"label": "Brain-imaging subset (about)", "values": [8]}], "caption": "Power is the chance of detecting an effect that is really there. A later reanalysis (Nord and colleagues 2017) found power varies widely, with some studies well powered."}
```

```study
{"who": "Button and colleagues", "year": "2013", "title": "Power failure: why small sample size undermines the reliability of neuroscience. Nature Reviews Neuroscience", "method": "Estimated statistical power from 49 meta-analyses in neuroscience published in 2011.", "sample": "49 meta-analyses.", "result": "Median power was about 21%; for the brain-imaging subset, about 8%. So true effects are often missed and significant effects are often overestimated.", "status": "mixed", "statusNote": "A 2017 reanalysis by Nord and colleagues found that power is very uneven, with many studies adequately powered, so the single median hides a lot of variation.", "href": "https://doi.org/10.1038/nrn3475"}
```

Samples have grown. Szucs and Ioannidis (2020) found a median of 12 participants in highly cited fMRI experiments from 1990 to 2012. It rose by about 0.74 participants a year, to a median of about 23 to 24 in top neuroimaging journals in 2017 and 2018.

For linking brain measures to traits, though, even that may be far too small. Marek and colleagues (2022) analysed about 50,000 people across three large datasets. Brain-wide associations with behaviour were smaller than previously thought, and unreliable at typical sample sizes (the median imaging study had about 25 people). According to summaries of the paper, in one dataset of 3,928 people the median correlation was 0.01 and the largest replicable one was 0.16. Results only became reliable as samples reached the thousands.

A 2023 reply reportedly argued that other analysis methods could work with moderate samples, so the exact numbers needed are still argued over. Task studies that compare conditions within the same person, with large effects, are more reliable than studies linking brain maps to traits across people.

## Trap 5: reverse inference

"The amygdala lit up, so he was afraid." This is **reverse inference**: reasoning from activity in a region back to a mental state.

The problem is that any region is active in many states. In 2006, Poldrack showed that such an inference is only as strong as the region's **selectivity**: how specifically it responds to that one process and not to others. Amygdala activity on its own does not tell you someone was afraid.

```check
{"id": "reverse", "q": "A study finds that a region often active during fear is also active when people view a new phone. Which conclusion is justified?", "options": ["People feel fear when they see the phone", "The region responds to the phone, but because it is active in many states, this alone does not show fear", "The region is the brain's phone centre"], "answer": 1, "explain": "That is reverse inference. Unless the region responds selectively to fear, its activity cannot tell you the person was afraid."}
```

```myth
Myth: Region X is the brain's "love" or "fear" centre.
Fact: Regions take part in many processes. Labelling one by a single emotion invites faulty reverse inference.
```

## The good news

None of this means fMRI is useless. Many findings are robust: visual areas respond to the expected images, the motor cortex maps movements, and language and memory networks are found again and again. The problems are worst in small, exploratory studies, especially those linking brain maps to personality and other traits.

```myth
Myth: Brain scans are junk science.
Fact: Well-designed studies with enough participants give real knowledge. The trouble is concentrated in small, exploratory studies and in overreaching interpretations.
```

## A checklist for brain-scan headlines

When you next see "brain scan shows X", ask:

1. **How many people?** A dozen is small, and for linking brains to traits, even hundreds may not be enough.
2. **Compared with what?** Was there a control condition or group?
3. **Planned or fished?** Was the analysis decided before the data came in?
4. **Corrected?** Were the statistics corrected for the many tests?
5. **Reverse inference?** Does the claim leap from "region active" to "person felt"?
6. **Replicated?** Has anyone found it again?
7. **Cause?** If the claim is causal, is there evidence from intervention, such as lesions or stimulation, from earlier this week?

```myth
Myth: A brain scan can detect lies or predict crimes.
Fact: Claims like these run well ahead of the evidence.
```

```note What researchers still argue about
**How much of the literature holds up.** And which subfields are most affected.

**Measuring individual differences.** Whether reliability is best improved by scanning more people, or by collecting much more data from each person.

**Decoding content.** Whether fMRI can decode what a person is seeing or thinking in a way that works across different people and settings.
```
