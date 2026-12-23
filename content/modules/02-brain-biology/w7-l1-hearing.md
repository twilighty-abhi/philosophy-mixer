---
title: Hearing and the auditory scene
minutes: 40
summary: How a pressure wave in the air becomes pitch, loudness and location, how the brain picks one voice out of a noisy room, and why loud noise can harm hearing even when it seems to recover. You will also meet a striking case of your eyes changing what you hear.
---

You are at a loud party. Music, clinking glasses, a dozen conversations. Somehow you follow the one person talking to you and tune the rest out.

Then, from across the room, someone says your name. You hear it at once, even though you were not listening to that conversation at all.

```check
{"id": "hook", "q": "If you were ignoring that conversation, how could you hear your name in it?", "options": ["Your ears only pick up sounds you are attending to", "The unattended sound was still being processed, at least partly, before it reached awareness", "Names are always spoken louder than other words"], "answer": 1, "explain": "Attention filters what reaches awareness, but sounds you are not attending to are still partly processed. A highly meaningful word like your own name can break through. Classic studies found that about a third of people notice it."}
```

## Sound is a pressure wave

When something vibrates, it pushes and pulls the air around it. That creates a wave of tiny changes in air pressure that travels outward. Sound is that wave.

Two properties of the wave matter most. **Frequency** is how many cycles of pressure pass each second, measured in hertz (Hz). You hear frequency as **pitch**: fast waves sound high, slow waves sound low. **Amplitude** is how big the pressure changes are. You hear amplitude as **loudness**.

Textbooks commonly give the range of human hearing as roughly 20 Hz to 20,000 Hz in young people, with the upper limit falling with age. That figure was not checked against a source for this course, so treat it as approximate.

Try changing frequency and loudness below. Watch the wave and, underneath, what happens inside your inner ear.

```viz
hearing-sound-explorer
```

## From eardrum to hair cell

The **outer ear** funnels sound down the ear canal to the **eardrum**, which vibrates. In the **middle ear**, three tiny bones pass that vibration on and amplify it.

The **inner ear** holds the **cochlea**, a fluid-filled tube coiled like a snail shell. Running along it is the **basilar membrane**. When vibration reaches the cochlea, the membrane moves, and the movement bends **hair cells** sitting on it. Bending opens ion channels in the hair cells. That is transduction, the step from physical energy to neural signal that you met at the start of this week.

## How the ear codes pitch

The basilar membrane is stiff at one end and floppy at the other. Because of that, each frequency makes the membrane vibrate most at a different place along its length. Hair cells at that place are bent most, and the brain can read pitch from which ones are active. This is the **place code**, worked out by von Békésy. It is what the explorer above shows.

For lower frequencies there is a second code. Neurons can fire in time with the wave itself, so the rhythm of their firing carries the frequency. This is the **temporal code**. The ear uses both.

```check
{"id": "place", "q": "According to the place code, how does the brain know a sound is high-pitched rather than low-pitched?", "options": ["High sounds make the whole basilar membrane vibrate harder", "Different frequencies make the membrane vibrate most at different places, so different hair cells are active", "High sounds travel down a separate nerve"], "answer": 1, "explain": "Each frequency peaks at its own place along the membrane, because one end is stiff and the other floppy. Which hair cells are bent most tells the brain the pitch. Lower frequencies can also be coded by firing in time with the wave."}
```

## The route to cortex, and where a sound is

Signals from the hair cells travel along the **auditory nerve** to several groups of neurons in the **brainstem**, then to the **thalamus**, and on to **primary auditory cortex** in the temporal lobe. Auditory cortex is laid out by frequency, a bit like a piano keyboard. A map ordered by frequency is called a **tonotopic** map, and the cochlea has one too.

The brainstem stations are also where your brain works out where a sound is coming from. It uses three kinds of cue:

- **Time differences.** A sound from your left reaches your left ear a tiny fraction of a millisecond before your right.
- **Loudness differences.** A sound is slightly louder in the ear nearer to it.
- **Ear shape.** The folds of your outer ear filter sound differently depending on its direction.

You can test the first cue yourself. With headphones on, the two clicks below are identical except for a delay of under a millisecond.

```viz
hearing-ear-delay-lab
```

## Untangling the party

At a party, the sound reaching each ear is a single mixed-up wave made of every voice and instrument at once. Your brain has to split that mixture back into separate sources. This is **auditory scene analysis**. The brain groups parts of the sound that share a pitch, start at the same moment, or come from the same place.

In 1953 Cherry named this the **cocktail party problem**.

```study
{"who": "Cherry", "year": "1953", "title": "Some experiments on the recognition of speech, with one and with two ears. Journal of the Acoustical Society of America", "method": "Listeners heard two messages at once and had to repeat one of them aloud as they heard it, a task called shadowing.", "sample": "Not given in the research brief.", "result": "People could follow the attended message, but noticed little about the other one beyond basic features, such as whether the speaker was a man or a woman.", "status": "not-tested", "statusNote": "There is no registered replication. Later work, such as Moray (1959) and Wood and Cowan (1995), built on the method and extended the findings.", "href": "https://doi.org/10.1121/1.1907229"}
```

So attention filters strongly. But not completely. According to summaries of the later research, about a third of people (33%) noticed their own name in the ignored message in a 1959 study by Moray, and 34.6% did in a 1995 replication by Wood and Cowan. A 2001 study by Conway, Cowan and Bunting linked noticing your name to having a lower working-memory capacity: people who are better at holding information in mind may also be better at keeping distractions out. These details come from secondary summaries, not from the papers themselves.

```myth
Myth: We only hear what we are paying attention to.
Fact: Sounds you are ignoring are still partly processed. Most of it never reaches awareness, but something important, such as your name, can break through.
```

## Why loud noise matters

In mammals, including humans, cochlear hair cells do not grow back. Loud noise can destroy them, and the loss is permanent.

There may also be a subtler kind of damage.

```study
{"who": "Kujawa and Liberman", "year": "2009", "title": "Adding insult to injury: cochlear nerve degeneration after \"temporary\" noise-induced hearing loss. Journal of Neuroscience", "method": "Mice were exposed to loud noise. The researchers then tracked how their hearing thresholds recovered, and counted the connections between hair cells and nerve fibres.", "sample": "Mice. Secondary descriptions say 16-week-old mice exposed for 2 hours at 100 dB; not checked against the full paper.", "result": "The noise raised hearing thresholds only temporarily, and they recovered fully. The hair cells survived. But many nerve terminals connecting to them were lost straight away, and the cochlear nerve degenerated later. Secondary descriptions put the loss at about 50% or more of these synapses in the affected region.", "status": "replicated", "statusNote": "The research brief describes the mouse finding as replicated in animals, though this was not checked. Whether the same thing matters in humans, called hidden hearing loss, is disputed.", "href": "https://doi.org/10.1523/JNEUROSCI.2845-09.2009"}
```

The worry is that this hidden damage would not show up on a standard hearing test, which measures thresholds, but could make it harder to follow speech in noisy places. How common or important that is in people is still unclear.

```myth
Myth: Loud sound only harms your hearing if it hurts.
Fact: Damage can happen before sound becomes painful. In mice, noise that left normal hearing thresholds still permanently removed connections in the cochlea.
```

## Your eyes change what you hear

Hearing is not only in the ear. In 1976 McGurk and MacDonald made videos of a person saying a syllable and dubbed a different syllable over the top.

```study
{"who": "McGurk and MacDonald", "year": "1976", "title": "Hearing lips and seeing voices. Nature", "method": "Adults and children watched videos of a speaker whose lip movements did not match the sound, for example lips saying \"ga\" with the sound \"ba\".", "sample": "Adults and children; the sample size was not confirmed for this course.", "result": "Many people reported hearing a third sound that was in neither track, such as \"da\": a fusion of what they saw and what they heard.", "status": "replicated", "statusNote": "The research brief describes it as robust but highly variable, with large differences between people and languages. No specific replication paper was checked.", "href": "https://doi.org/10.1038/264746a0"}
```

Why would the brain do this? In ordinary life, the lips you see and the sound you hear come from the same mouth at the same time, so combining them gives a better guess about the word, especially in noise. The McGurk video exploits that habit by feeding the two senses evidence that does not fit together, and the brain settles on the syllable that fits both best.

Close your eyes and the sound goes back to "ba". Open them and it changes again. Your brain combines seeing and hearing into a single best guess about what was said, the same kind of inference you met in the last lesson.

```myth
Myth: Hearing happens in the ear.
Fact: The ear transduces sound, but what you hear is decided by the brain, which also uses what you see, such as lip movements.
```

## Putting it together

Hearing turns a pressure wave into pitch, loudness and location. Hair cells on the basilar membrane transduce it, the place along the membrane and the timing of firing code the pitch, and the brainstem compares the two ears to place the sound. Higher up, the brain separates mixtures into sources, filters by attention, and blends in vision. Hair cells do not regrow, which makes protecting them from loud noise worthwhile.

```note What researchers still argue about
**Hidden hearing loss in humans.** The mouse findings are clear. How common this kind of damage is in people, and how much it affects everyday hearing, is debated.

**Place or timing?** How exactly the brain combines the place code and the temporal code for pitch, and how cochlear implants can best use them, are still open questions.

**How early does attention act?** Researchers disagree about how early in the auditory pathway attention starts shaping what gets processed.
```
