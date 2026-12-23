---
title: Lesions, stimulation and single-cell recording
minutes: 40
summary: Watching the brain shows what goes along with a thought. Changing the brain and seeing what follows gets closer to what causes it. This lesson covers the tools that change or record the brain directly, what each can prove, and their limits.
---

A brain scan shows a region becoming more active whenever people feel disgust. Headlines call it "the disgust centre".

But there are at least three possibilities. The region might *cause* the feeling. It might simply *accompany* it, switched on by whatever does cause it. Or it might *report on* it, receiving news of disgust from elsewhere.

```check
{"id": "hook", "q": "Which kind of study could best tell whether that region is needed for feeling disgust?", "options": ["A bigger scan with more people watching disgusting pictures", "A study in which the region's activity is temporarily disrupted, to see whether disgust changes", "A questionnaire asking people how disgusted they feel"], "answer": 1, "explain": "A scan, however large, only shows what goes along with disgust. Disrupting the region and seeing whether disgust changes tests whether the region is needed. That is the logic of this whole lesson."}
```

## Observe or intervene

Most brain methods **observe**. Brain scans and EEG record what happens while someone thinks or feels. That evidence is **correlational**: it shows what goes together, not what causes what.

Other methods **intervene**. Damage, stimulation and drugs *change* the brain, and researchers check what happens next. That gives stronger evidence about cause, though each method has its own catches.

Two words help here. If removing region X abolishes behaviour Y, then X is probably **necessary** for Y. If stimulating X produces Y, then X can be **sufficient** to trigger Y. Neither shows that X is the whole story.

You will meet both kinds of test below. A magnetic pulse over the motor cortex that makes a hand twitch is a sufficiency test: stimulating the area produces a movement. A stroke that leaves someone unable to do something they could do before is a necessity test, run by accident rather than by design.

## Learning from damage

You met human lesion cases in week 3: patients with strokes, tumours, surgery or injuries. In a 2004 review, Rorden and Karnath argued that these studies are still essential in the age of brain scans, because only they test whether a region is necessary.

```study
{"who": "Rorden and Karnath", "year": "2004", "title": "Using human brain lesions to infer function: a relic from a past era in the fMRI age? Nature Reviews Neuroscience", "method": "A review of the logic of lesion studies and of modern methods for analysing them.", "sample": "Not applicable: a review of existing research.", "result": "Lesion studies give causal evidence that brain imaging cannot, because they show what a region is needed for.", "status": "replicated", "statusNote": "In the sense that the logic is widely accepted. The paper's specific recommendations are about method rather than a single finding.", "href": "https://doi.org/10.1038/nrn1521"}
```

Human lesions are messy evidence, though. Nobody chooses where a stroke lands. Damage is often large. Strokes follow the territory of a blood vessel, so regions supplied by the same vessel tend to be damaged together. And the brain reorganises afterwards, so what you see months later is not the immediate effect.

```myth
Myth: A lesion study shows what a region is for.
Fact: It shows what the damaged area, and the connections running through it, are needed for. A region can be needed for a task without being where the task "lives".
```

## Double dissociation

Suppose a patient with damage to region X struggles with task A but is fine at task B. That is a **single dissociation**. It is suggestive, but there is a weak spot: maybe task A is simply harder, and any damage anywhere would hurt it first.

Now suppose a second patient, with damage to region Y, shows the opposite: fine at task A, struggling with task B. Together the two patients form a **double dissociation**. The crossing pattern is hard to explain by difficulty alone, and it suggests the two tasks depend on separable systems.

Try both worlds below. With one patient, they look the same. Add the second patient and they come apart.

```viz
lesion-double-dissociation
```

## Precise switches, in animals

In animals, researchers can make precise lesions, or use **optogenetics**: making particular cells sensitive to light, then switching them on or off with flashes of light. A related approach, **chemogenetics**, also switches specific cell types on or off.

```study
{"who": "Boyden, Zhang, Bamberg, Nagel and Deisseroth", "year": "2005", "title": "Millisecond-timescale, genetically targeted optical control of neural activity. Nature Neuroscience", "method": "A light-sensitive channel protein from algae, channelrhodopsin-2, was delivered into mammalian neurons using a virus. Flashes of light were then used to drive the cells.", "sample": "Mammalian neurons in the laboratory.", "result": "Light controlled the neurons' spikes and synaptic transmission with millisecond timing.", "status": "replicated", "statusNote": "The method is now in wide use, which is textbook consensus; no count of labs was checked for this course.", "href": "https://doi.org/10.1038/nn1525"}
```

These tools give much sharper causal tests than human lesions. But they need animal models, and findings may not carry over to humans.

## Stimulating the human brain from outside

**Transcranial magnetic stimulation**, or **TMS**, uses a coil held against the scalp. A brief magnetic pulse induces small electric currents in the cortex underneath. A 2007 primer by Hallett describes how it can excite or inhibit a small area.

Over the motor cortex, a single pulse can make a hand twitch. Over the visual cortex, it can produce flashes of light called **phosphenes**, or briefly disrupt vision. Repeated pulses can change how excitable the area is for a period afterwards.

Because the disruption is temporary and reversible, TMS can create a **virtual lesion** in a healthy volunteer. That lets researchers test necessity in healthy volunteers, not only in patients.

It has real limits. It reaches mostly the surface of the cortex. It is spatially blunt. And it clicks and causes scalp sensations, which makes it hard to give a convincing fake, or **sham**, version, so participants may know which condition they are in.

According to reports of the decision, the US Food and Drug Administration cleared a TMS device in 2008 for adults whose depression had not improved with an antidepressant.

```myth
Myth: TMS can read or control your thoughts.
Fact: It excites or disrupts activity in a patch of cortex. It cannot decode or plant specific thoughts.
```

**Transcranial direct current stimulation**, or **tDCS**, passes a weak electrical current through the scalp. It is popular in consumer devices. The evidence in healthy people is not encouraging.

```study
{"who": "Horvath, Forte and Carter", "year": "2015", "title": "Quantitative review finds no evidence of cognitive effects in healthy populations from single-session transcranial direct current stimulation (tDCS). Brain Stimulation", "method": "A quantitative review pooling results from published studies of a single session of tDCS in healthy people.", "sample": "Published tDCS studies in healthy volunteers, grouped into 59 analyses.", "result": "None of the 59 analyses found a significant effect on thinking.", "status": "not-tested", "statusNote": "No replication status was recorded for this review itself. It fits a wider picture of inconsistent tDCS results in healthy people, and how much current reaches the brain is debated.", "href": "https://doi.org/10.1016/j.brs.2015.01.400"}
```

## Stimulating from inside

**Deep brain stimulation**, or **DBS**, involves surgically implanting electrodes in deep structures and delivering continuous pulses. The textbook example is Parkinson's disease, where electrodes are placed in a structure called the subthalamic nucleus to reduce symptoms such as tremor. DBS also allows rare direct experiments on deep parts of the human brain, within strict ethical limits.

During awake brain surgery for epilepsy or tumours, surgeons also stimulate the cortex directly to find language and movement areas they must avoid. This continues the mapping work of Penfield, which you met in week 3.

## Listening to single neurons

Fine electrodes can record the spikes of individual neurons. This is done in animals. In humans it happens only in a few patients who have electrodes implanted for medical reasons.

The classic animal example is the work of Hubel and Wiesel in the cat's visual cortex. In the standard textbook account, they found neurons that respond best to edges at a particular angle.

In humans, recordings from the medial temporal lobe found something striking.

```study
{"who": "Quiroga, Reddy, Kreiman, Koch and Fried", "year": "2005", "title": "Invariant visual representation by single neurons in the human brain. Nature", "method": "Recordings from single neurons in the medial temporal lobe of patients with implanted electrodes, while they viewed many pictures.", "sample": "A small number of patients with electrodes implanted for clinical reasons. The brief used for this lesson gives no exact number.", "result": "Some neurons, now called 'concept cells', responded selectively to a particular person, landmark or object, even across very different pictures of it.", "status": "not-tested", "statusNote": "No replication status was recorded for this course.", "href": "https://doi.org/10.1038/nature03687"}
```

Single-cell recording has superb detail in space and time. Its weakness is coverage: it samples a tiny sliver of the brain's neurons.

```check
{"id": "single", "q": "What is the main limitation of single-neuron recording?", "options": ["It is too slow to catch individual spikes", "It samples only a tiny number of the brain's neurons", "It cannot be used in animals"], "answer": 1, "explain": "Its resolution in space and time is excellent. The catch is coverage: a handful of cells out of billions, and in humans only in rare patients with clinical implants."}
```

## Choosing the tool

Every method trades off detail in space, detail in time, how invasive it is, and whether it can show cause. No single method does everything. Explore the map below, then try matching tools to questions.

```viz
brain-methods-map
```

That is why strong claims rest on **converging evidence**: several methods, with different weaknesses, pointing the same way. A common pairing is a brain scan to find which region is active during a task, then TMS to check whether disrupting that region actually affects the task.

## The ethical limits

Any intervention in a human brain needs informed consent, a careful weighing of risk against benefit, and oversight. Studies in patients are tied to their medical care. That limits the science: samples are small and varied, and the study has to fit around the treatment.

```myth
Myth: Direct recordings from inside human brains are common.
Fact: They are rare and happen only when patients need electrodes for their own treatment.
```

```note What researchers still argue about
**Non-invasive stimulation in healthy people.** How large and reliable the effects of TMS and tDCS on thinking really are.

**Convincing sham conditions.** How to give a fake stimulation that participants cannot tell apart from the real thing.

**From mouse to human.** How well circuit findings from optogenetics in animals carry over to people.
```
