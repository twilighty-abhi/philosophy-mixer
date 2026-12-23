---
title: From energy to signal
minutes: 40
summary: How your senses turn light, sound and pressure into the electrical language of neurons, and how psychologists measure what you can detect. The key idea is signal detection theory, which separates how well you can tell a signal from noise from how willing you are to say "yes".
---

You are sitting in a dim room. Something flickers at the edge of your vision. Was it real, or did you want it to be?

Now imagine two people watching the same dark screen for faint flashes. One says "yes, I saw it" far more often than the other. It is tempting to say the first person has better eyes. But they might be exactly as good at seeing. They might just be more willing to say yes.

```check
{"id": "hook", "q": "Person A reports seeing a faint flash far more often than person B, on the same screen. What can you conclude?", "options": ["A has more sensitive vision", "Nothing yet: A might see better, or might just say yes more readily", "B is not paying attention"], "answer": 1, "explain": "Saying yes more often can come from better sensitivity or from a looser rule for saying yes. To tell them apart you also need to know how often each person says yes when there was no flash at all. That is the core idea of this lesson."}
```

## The brain never touches the world

Your brain sits in a dark, silent skull. It never meets light, sound or heat directly. What reaches it are electrical signals from specialised cells called **receptors**.

The conversion of physical energy into a neural signal is called **transduction**. Each sense has its own receptor that does it:

- **Photoreceptors** in the eye transduce light.
- **Hair cells** in the inner ear transduce sound (tiny changes in air pressure).
- **Mechanoreceptors** in the skin transduce pressure, stretch and vibration.
- **Nociceptors** respond to stimuli that are damaging or about to be.
- **Chemoreceptors** in the tongue and nose transduce chemicals, for taste and smell.

After transduction, every sense speaks the same language: action potentials, the spikes you met in the first weeks of this module. A spike from the eye looks just like a spike from the ear. What makes a signal "visual" is where it goes: which pathway it travels and which area of cortex it reaches.

That has a strange consequence. Your senses do not hand your brain a copy of reality. They hand it a narrow, filtered sample (only some wavelengths of light, some frequencies of sound, some chemicals), already turned into code. Everything you experience is built from that code.

```myth
Myth: The senses give you a faithful copy of the world.
Fact: Each sense picks up only a slice of the physical energy around you and converts it into spikes. The brain then interprets those spikes. What you experience is a construction from a limited signal.
```

## Measuring the edge of perception

**Psychophysics** is the study of how the physical strength of a stimulus relates to what people report. Gustav Fechner started the field in the 19th century.

Two classic ideas came out of it. The **absolute threshold** is the weakest stimulus you can detect, usually defined as the strength you detect on some set share of trials, often half. The **just-noticeable difference** is the smallest change in a stimulus that you can notice.

**Weber's law** says that the just-noticeable difference grows in proportion to the starting intensity. Add one candle to a room lit by ten and you notice. Add one candle to a room lit by a thousand and you do not. What matters is the change as a fraction of what was already there.

```check
{"id": "weber", "q": "You can just tell the difference between a 100 g and a 102 g weight. According to Weber's law, which pair should be about as hard to tell apart?", "options": ["1,000 g and 1,002 g", "1,000 g and 1,020 g", "10 g and 12 g"], "answer": 1, "explain": "Weber's law is about proportions. A 2 g change on 100 g is 2%. On 1,000 g, the same 2% is 20 g. A 2 g change on 1,000 g would be far too small to notice, and 2 g on 10 g would be easy."}
```

## How few photons can you see?

Your senses can be astonishingly sensitive. In 1942 Hecht, Shlaer and Pirenne asked how little light a person in total darkness can detect.

```study
{"who": "Hecht, Shlaer and Pirenne", "year": "1942", "title": "Energy, quanta, and vision. Journal of General Physiology, 25(6)", "method": "Observers sat in the dark and judged very faint flashes of blue-green light. The team compared how often flashes were seen with the statistics of how light particles (quanta, or photons) arrive.", "sample": "Human observers; the number is not given in the abstract and was not confirmed.", "result": "A flash seen at threshold delivered about 54 to 148 quanta to the front of the eye. After losses inside the eye, only about 5 to 14 were absorbed by rods, spread over roughly 500 rods, so each rod involved absorbed a single quantum. A separate statistical analysis of how often flashes were seen gave 5 to 8 critical events.", "status": "replicated", "statusNote": "The research brief rates this as replicated, citing a 2016 single-photon study (next card) that pushed the finding further.", "href": "https://doi.org/10.1085/jgp.25.6.819"}
```

Think about what that means. A single rod cell can respond to a single particle of light. Seeing a flash needs only a handful of those events happening together.

A direct test came much later, once physicists could build a light source that releases exactly one photon at a time.

```study
{"who": "Tinsley and colleagues", "year": "2016", "title": "Direct detection of a single photon by humans. Nature Communications", "method": "A psychophysics experiment using a quantum light source that emits single photons. People reported whether a photon had been delivered.", "sample": "Human volunteers; the sample size was not read for this course.", "result": "People detected a single photon at the front of the eye at a rate significantly above chance, though only modestly above guessing. Reports were also more likely if another photon had arrived a few seconds earlier, which the authors suggest is a priming effect.", "status": "not-tested", "statusNote": "One study. No independent replication was checked for this course.", "href": "https://doi.org/10.1038/ncomms12172"}
```

## Why a fixed threshold does not work

Early psychophysics pictured the threshold as a fixed line. Below it you see nothing, above it you see the stimulus.

The trouble is that the same person, with the same stimulus, gives different answers on different days. They give different answers when you reward them for catching every flash, or punish them for false reports. A fixed line cannot explain that. **Signal detection theory**, set out in Green and Swets's 1966 book, replaced it.

Here is the idea in steps.

1. Your nervous system is never perfectly quiet. Even when nothing is there, neurons fire at random. Call this background activity **noise**.
2. On each trial, your brain receives one value of internal activity. On a trial with no flash, that value comes from noise alone. On a trial with a flash, it comes from noise plus signal, so it tends to be higher.
3. Because noise varies, the two kinds of trial overlap. Some noise-only trials produce more activity than some signal trials.
4. You cannot tell for certain which kind of trial you are on. So you set a **criterion**: a cut-off. If activity is above it, you say yes. If below, you say no.

That gives four possible outcomes. A **hit** is saying yes when the signal was there. A **miss** is saying no when it was there. A **false alarm** is saying yes when it was not. A **correct rejection** is saying no when it was not.

## Two numbers, not one

Signal detection theory separates two things that a single "threshold" mixes together.

**Sensitivity**, written **d-prime** (d′), is how far apart the noise and signal distributions are. Wide apart means the signal is easy to tell from noise. Overlapping means it is hard. Sensitivity depends on the stimulus and on your sensory system.

**Response bias**, or **criterion**, is where you put the cut-off. A **liberal** observer sets it low and says yes readily: many hits, many false alarms. A **conservative** or cautious observer sets it high: fewer false alarms, more misses.

Move the sliders below. Notice that sliding the criterion changes hits and false alarms together, but only changing d-prime makes the observer genuinely better.

```viz
sensation-sdt-criterion
```

The small square on the right is a **ROC curve** (receiver operating characteristic). It plots hit rate against false-alarm rate for every possible criterion at one level of sensitivity. Changing your criterion moves your point along the curve. Better sensitivity bows the whole curve towards the top-left corner.

The payoff buttons show why criterion matters in real life. If a miss is very costly, as when a radiologist is looking for a tumour, the best strategy is to say yes more often and accept more false alarms. If false alarms are costly, you should be more cautious. Payoffs move the criterion. They do not change the signal.

## Working out who is better

Back to the hook. Here are two security guards.

- Guard A shouts "intruder!" on 90% of real intrusions, and also on 40% of quiet nights.
- Guard B shouts on 70% of real intrusions, and on 10% of quiet nights.

Guard A catches more intruders. Is Guard A the better observer? Try both in the calculator.

```viz
sensation-dprime-calculator
```

Guard A's d-prime comes out at about 1.5, and Guard B's at about 1.8. Guard A is not more sensitive at all. Guard A is mainly more liberal, and is slightly worse at telling intruders from wind. The formulas used here are standard ones, set out in a widely used methods guide by Stanislaw and Todorov (1999).

```myth
Myth: A threshold is a fixed number for each person.
Fact: Whether you report a weak stimulus depends on attention, motivation, expectations and the cost of each kind of error. Signal detection theory shows that a "yes" reflects your criterion as well as your sensitivity.
```

## Receptors love change

One more property of the senses explains a lot of everyday experience. Receptors respond most strongly when something changes. Under constant stimulation, the response fades. This is **sensory adaptation**.

It is why you stop noticing the smell of your own home, or the feel of your clothes, a few minutes after you put them on. Adaptation saves energy and makes anything new stand out against the background.

```myth
Myth: "Subliminal" means a stimulus is too weak to affect you at all.
Fact: Stimuli below the level you consciously report can still influence the brain. But the strong claims made for subliminal advertising are mostly unsupported, as later modules show.
```

## Putting it together

Every sense starts with transduction: a specialised receptor turns one kind of energy into spikes. From there, perception is partly a decision. Your brain has to judge whether a noisy signal means something is there.

That is why two numbers are always better than one. Whenever you hear that a test, a detector or a person "catches 90% of cases", ask the second question: how often does it raise the alarm when nothing is there? Without that, you cannot tell good detection from trigger-happiness.

```note What researchers still argue about
**Do thresholds exist at all?** Most researchers favour signal detection theory and other continuous models, in which there is no hard line. But "high-threshold" models, which assume a true cut-off below which nothing gets through, are still used in some areas of memory research.

**Sensing or reporting?** How much do expectations change what you actually sense, as opposed to what you decide to report? This is argued in the perception literature, and it comes back in the lesson on perception as inference.
```
