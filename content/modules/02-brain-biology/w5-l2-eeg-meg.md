---
title: EEG and MEG
minutes: 35
summary: Electrodes on the scalp can pick up the brain's electrical activity with millisecond timing, but they are poor at saying where it comes from. This lesson explains what the signal is, what brain waves do and do not mean, and the averaging trick behind decades of research.
---

In 1924, a German psychiatrist named Hans Berger attached electrodes to a person's scalp and saw faint, rhythmic waves of voltage. They were the first recordings of the human brain's electrical activity.

Today you can buy a headband that claims to "read your brain" and help you focus.

```check
{"id": "hook", "q": "Electrodes on the scalp pick up voltage from the brain. Which do you think they are best at telling you?", "options": ["Exactly where in the brain the activity comes from", "Exactly when the activity changes, to the millisecond", "What specific thought the person is having"], "answer": 1, "explain": "Timing is the great strength of scalp recordings. Location is their weakness, and reading specific thoughts from the scalp is very limited. The rest of the lesson explains why."}
```

## What the electrodes pick up

**Electroencephalography**, or **EEG**, measures tiny differences in voltage at the scalp: millionths of a volt.

The signal does not come from single spikes. Those are far too small to see from outside the skull. It comes mostly from **synaptic activity**: the currents that flow when many thousands of neurons receive input at the same moment. The neurons that matter most are **pyramidal cells** in the cortex, which sit side by side, all pointing the same way. When thousands of them are active together, their small currents add up. The combined signal then spreads through brain, fluid, skull and skin before it reaches the electrode.

A 2012 review by Buzsáki, Anastassiou and Koch set out where such electrical fields come from. The main contributor is the current flowing across neurons' membranes at synapses, though other sources can shape the signal too.

```study
{"who": "Berger", "year": "1929", "title": "Über das Elektrenkephalogramm des Menschen. Archiv für Psychiatrie und Nervenkrankheiten, 87", "method": "Electrodes on the scalps of human volunteers recorded voltage changes over time. Berger made his first recording in 1924 and published in 1929.", "sample": "Human volunteers. The brief used for this lesson gives no number.", "result": "Rhythmic voltage waves, including the alpha rhythm of roughly 8 to 12 cycles per second.", "status": "replicated", "statusNote": "Replicated many times since; this is textbook consensus. Historical summaries say his findings were met with scepticism at first, and were replicated by British scientists about five years later.", "href": "https://doi.org/10.1007/BF01797193"}
```

## Brilliant at when, weak at where

EEG tracks changes at the scale of **milliseconds**, far faster than brain scans that rely on blood flow. If you want to know how quickly the brain registers a mistake, EEG can tell you.

Where the signal comes from is a different story. The skull smears the electrical field as it passes through. Worse, many different arrangements of sources inside the brain can produce exactly the same pattern on the scalp. Working backwards from the scalp to the source is called the **inverse problem**, and it has no single answer without extra assumptions.

Think of hearing a choir from outside the hall. You can tell precisely when the music swells, but you cannot tell which singers are producing it.

```myth
Myth: EEG shows what you are thinking.
Fact: It shows coarse patterns of synchronised activity across large groups of neurons. Decoding specific thoughts from the scalp is very limited.
```

## Brain waves and their names

EEG activity is often described by how fast it oscillates, measured in **hertz** (Hz), or cycles per second. The named bands are historical conventions, and the exact cut-offs differ between studies.

- **Delta**, about 1 to 4 Hz: prominent in deep sleep.
- **Theta**, about 4 to 8 Hz.
- **Alpha**, about 8 to 12 Hz: prominent when you are relaxed with your eyes closed, over the back of the head.
- **Beta**, about 13 to 30 Hz: linked with movement and active thinking.
- **Gamma**, above about 30 Hz.

The links to mental states are loose. Alpha, for example, does not simply mean "relaxed". It also changes with attention and with whether your eyes are open. Try the simulated recording below.

```viz
eeg-band-explorer
```

```myth
Myth: Brain waves are the brain's language.
Fact: They are a by-product, or possibly a coordination signal, of many neurons working together. Whether oscillations play a causal role in thinking is still debated.
```

EEG has very practical uses. Its patterns define the stages of sleep, which you will meet in unit 2b. And it is used to diagnose **epilepsy**, where seizure activity shows up as characteristic bursts.

## The averaging trick

Here is the problem. Show someone a word, and their brain responds. But that response, on any single trial, is buried in a sea of other activity and noise. Look at one trial and you see mostly noise.

The solution is to repeat the event many times, line the recordings up at the moment of the event, and **average** them. Random noise goes up on some trials and down on others, so it cancels out. The response to the event happens at the same time on every trial, so it survives. How many trials you need depends on the response you are looking for: typically dozens or more.

The stable waveform that emerges is called an **event-related potential**, or **ERP**. Its peaks and troughs have conventional names, given by whether they are positive (P) or negative (N) and roughly when they occur.

Watch it happen below. Start with one trial, then slide up.

```viz
eeg-erp-averaging
```

```check
{"id": "avg", "q": "Why does averaging many trials reveal the ERP?", "options": ["Averaging makes the brain's response stronger on each trial", "Random noise rises and falls differently on each trial and cancels out, while the response, locked to the event, stays", "Averaging removes the skull's smearing of the signal"], "answer": 1, "explain": "The response happens at the same time after every event, so it adds up. Noise is not tied to the event, so it averages towards zero. Averaging does nothing to the skull's smearing, so location stays a problem."}
```

## Two famous components

The **P300** is a positive wave about 300 milliseconds after a rare or surprising target. An early study by Sutton and colleagues in 1965 found that averaged responses differed depending on how uncertain people were about which stimulus would come next.

The **N400** is a negative wave peaking around 400 milliseconds, larger for words that do not fit the sentence.

```study
{"who": "Kutas and Hillyard", "year": "1980", "title": "Reading senseless sentences: brain potentials reflect semantic incongruity. Science, 207", "method": "People read sentences one word at a time while EEG was recorded. Some sentences ended with a word that made no sense, such as the often-quoted example 'He spread the warm bread with socks'.", "sample": "Readers. The brief used for this lesson gives no number.", "result": "Senseless endings produced a larger negative wave peaking about 400 milliseconds after the word: the N400.", "status": "replicated", "statusNote": "A 2016 retrospective describes the N400 as one of the best-replicated findings in the study of the brain's electrical responses.", "href": "https://doi.org/10.1126/science.7350657"}
```

Notice what the N400 does and does not tell you. It shows that the brain registers a word's poor fit with the sentence within about 400 milliseconds, which is a timing claim EEG is built for. It does not, on its own, tell you which brain region did the registering, because of the inverse problem. And it is an average over many trials and people, not a reading of any single moment of thought.

## Strengths and weaknesses

EEG is cheap, silent, safe and portable. It works with children and even while people move. That makes it ideal for questions about timing.

Its weaknesses are poor localisation and noise. Blinks, eye movements and muscle activity all create electrical signals of their own, which get mixed into the recording. And analysis involves many choices, such as which filters to use, which reference point, and which time windows to examine. With so many choices, there is a risk of trying several and reporting the one that worked.

```myth
Myth: EEG is outdated now that we have brain scanners.
Fact: It remains a first-line tool, both for timing questions in research and for clinical diagnosis such as epilepsy.
```

## MEG: the magnetic cousin

The same currents that create EEG signals also create tiny magnetic fields. **Magnetoencephalography**, or **MEG**, measures those fields with superconducting sensors inside a magnetically shielded room.

Magnetic fields pass through the skull with less distortion, so MEG locates some sources better than EEG, with the same millisecond timing. But it is expensive and less widely available. It is also sensitive to sources at different orientations than EEG, so the two methods complement each other.

Here is how the two compare with the other methods from this week.

```viz brain-methods-map
{"highlight": ["eeg", "meg"]}
```

## Headsets, neurofeedback and brain-computer interfaces

Consumer headsets with a few dry electrodes can detect coarse states such as drowsiness. Claims that they read emotions or improve focus through **neurofeedback**, training people to change their own brain signals, are weakly supported.

```study
{"who": "Cortese and colleagues", "year": "2016", "title": "Neurofeedback for attention-deficit/hyperactivity disorder: meta-analysis of clinical and neuropsychological outcomes from randomized controlled trials. Journal of the American Academy of Child and Adolescent Psychiatry", "method": "A meta-analysis pooling randomised controlled trials of neurofeedback for ADHD, comparing ratings by people who knew the treatment with ratings by people who probably did not.", "sample": "13 trials with 520 participants.", "result": "A significant effect on the least blinded ratings (standardised mean difference 0.35 for total ADHD symptoms), but not on probably blinded ratings, or in trials with active or sham controls.", "status": "mixed", "statusNote": "A small effect when raters knew who was treated; none when they probably did not. The authors concluded that well-controlled trials fail to support neurofeedback as an effective ADHD treatment.", "href": "https://doi.org/10.1016/j.jaac.2016.03.007"}
```

EEG can also power simple **brain-computer interfaces**: communication devices for people with paralysis, usually by detecting a few signals the user learns to control. Electrodes implanted in the brain give much finer control.

```note What researchers still argue about
**Do brain waves cause anything?** Whether oscillations, such as gamma, carry out mental operations or merely reflect them.

**Analysis flexibility.** How ERP research should handle the many reasonable analysis choices that can change a result, sometimes called the multiverse problem.

**Consumer EEG.** Whether cheap headsets can ever be validated for the claims made about them.
```
