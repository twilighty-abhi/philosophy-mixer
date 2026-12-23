---
title: "Vision: from eye to cortex"
minutes: 40
summary: How light becomes edges, colour and objects, following the signal from the retina through the thalamus to visual cortex and its two main streams. Along the way you will find a hole in your own vision that you have never noticed.
---

Close your left eye. Hold your right thumb up at arm's length, and stare at something straight ahead. Keep staring, and slowly move your thumb out to the right.

At some point the top of your thumb disappears. Move a little further and it comes back.

You have just found your **blind spot**. Each eye has one. Yet you have gone your whole life without seeing a hole in the world.

```check
{"id": "hook", "q": "Why do you not normally notice the blind spot, even with one eye closed?", "options": ["Rods cover that part of the retina instead of cones", "The brain fills in the gap using what surrounds it", "The blind spot only appears in dim light"], "answer": 1, "explain": "There are no photoreceptors at all in that spot, rods or cones. The brain fills in the missing patch from the surrounding information, so you see a continuous scene. With both eyes open, the other eye also covers the gap, but filling-in works even with one eye."}
```

## The retina is a piece of brain

At the back of each eye is the **retina**, a thin sheet of neurons. It is best thought of as a piece of brain, and it processes the signal before anything leaves the eye. Oddly, light has to pass through several layers of these neurons before it reaches the cells that detect it.

Those detecting cells are the **photoreceptors**, and they come in two kinds.

**Rods** work in dim light. They give no colour. **Cones** work in bright light. They give colour and fine detail.

Rods far outnumber cones. A 1990 study by Curcio and colleagues, which counted cells in eight human retinas, found on average about 92 million rods and about 4.6 million cones per eye, according to summaries of that paper. Many textbooks still quote older, rounder figures of about 120 million rods and 6 million cones. Counts vary between people.

The **fovea** is a small pit near the centre of the retina packed with cones and no rods. It gives you sharp central vision, but only over a few degrees. The rest of what you see is blurry. You rarely notice, because your eyes keep making quick jumps called **saccades**, pointing the fovea at whatever matters.

The blind spot is where the **optic nerve**, the bundle of fibres carrying signals out of the eye, leaves the retina. There is no room for photoreceptors there.

```myth
Myth: We see with our eyes.
Fact: The eye captures light and starts processing it, but seeing happens across many areas of the brain. Filling in the blind spot is one small sign of how much the brain adds.
```

## Colour comes in two stages

For two centuries there were two rival theories of colour vision. Both turned out to be right, at different stages.

**Trichromacy**, from Young and Helmholtz, says colour starts with three types of cone. Roughly, one is most sensitive to short wavelengths of light, one to medium and one to long. Every colour you see comes from the ratio of activity across the three.

**Opponent-process theory**, from Hering, says colour is coded as pairs of opposites: red against green, blue against yellow, and light against dark. Cells later in the visual system compare cone signals in exactly this way. One sign of it is the afterimage. Stare at a red and green pattern for about 30 seconds, then look at something white, and you see the opposite colours: green where the red was, red where the green was.

Colour blindness usually means one cone type is missing or shifted. It is commoner in males because the relevant genes sit on the X chromosome.

Colour also depends on context. In experiments with patchwork displays of coloured paper, Land and McCann (1971) showed that the colour people see depends on comparisons across the whole scene, not just on the wavelength coming from one patch.

```myth
Myth: Colour exists out there in the world.
Fact: Wavelengths of light exist in the world. Colour as you experience it is built by the brain from comparisons between cone signals. Philosophers still argue about what colours really are.
```

## Following the signal

Signals leave each eye through the optic nerve and travel to a relay station in the **thalamus**, deep in the middle of the brain. From there they go to **primary visual cortex**, or **V1**, at the very back of your head.

On the way, some fibres cross to the other side. The result is neat: everything in the left half of what you see goes to the right hemisphere, from both eyes, and everything in the right half goes to the left hemisphere.

Step through the pathway below, and switch between the left and right halves of the scene.

```viz
vision-pathway-explorer
```

```check
{"id": "field", "q": "A friend standing to your left waves at you while you look straight ahead. Which hemisphere's visual cortex first receives the wave?", "options": ["The left hemisphere, from the left eye only", "The right hemisphere, from both eyes", "Both hemispheres equally"], "answer": 1, "explain": "The left half of the visual field goes to the right hemisphere, and it gets there from both eyes, because some fibres from each eye cross over on the way."}
```

## Cells that see edges

In work published in 1962, Hubel and Wiesel recorded the activity of single neurons in the visual cortex of cats while showing them simple patterns of light.

```study
{"who": "Hubel and Wiesel", "year": "1962", "title": "Receptive fields, binocular interaction and functional architecture in the cat's visual cortex. Journal of Physiology", "method": "Electrodes recorded single neurons in the primary visual cortex of anaesthetised cats while bars and edges of light were shown on a screen.", "sample": "Anaesthetised cats. The number of cats and cells recorded was not confirmed for this course.", "result": "Many cells responded best to a bar or edge at one particular orientation. Simple cells needed the bar in a particular place; complex cells responded to the right orientation anywhere in a small region, or to movement. Cells with similar preferred orientations were grouped in columns.", "status": "replicated", "statusNote": "Orientation-tuned cells have been found in many species, including primates, according to the research brief, though this was not checked against a specific later paper. The strict idea that complex cells are wired from simple cells is still debated.", "href": "https://doi.org/10.1113/jphysiol.1962.sp006837"}
```

The **receptive field** of a neuron is the patch of the visual world where a stimulus can change its firing. Try mapping one. The cell below is a model, but it behaves like the cells Hubel and Wiesel described. Turn the bar until the cell fires hard, then move the bar sideways and compare simple and complex cells.

```viz
vision-orientation-cell
```

The big idea behind this work was that vision is built in stages: simple features such as edges are combined into more complex ones, and eventually into objects. Hubel and Wiesel shared the 1981 Nobel Prize for it.

```myth
Myth: Hubel and Wiesel explained how we see.
Fact: They explained how early visual cortex codes simple features. How the brain recognises objects, faces and whole scenes is still being worked out.
```

## Two streams: what, and how

V1 is only the start. The cortex has around 30 or more areas involved in vision. From V1, information flows along two broad routes.

The **ventral stream** runs down into the temporal lobe. It is involved in recognising objects: the "what" of vision. The **dorsal stream** runs up into the parietal lobe. It is often called the "where" or "how" pathway.

Goodale and Milner proposed a different way to describe the split.

```study
{"who": "Goodale and Milner", "year": "1992", "title": "Separate visual pathways for perception and action. Trends in Neurosciences", "method": "A review that drew on studies of patients with brain damage, especially a patient known as DF, and on work with monkeys.", "sample": "A review, not a single experiment. Key evidence came from individual patients.", "result": "They proposed that the ventral stream supports identifying objects (perception) and the dorsal stream supports visually guided action. DF, with damage affecting the ventral stream, could not report the orientation of a slot but could post a card through it correctly.", "status": "mixed", "statusNote": "The broad division is widely accepted, but the streams interact heavily and the original strong separations are contested. This status comes from general review literature that was not checked for this course.", "href": "https://doi.org/10.1016/0166-2236(92)90344-8"}
```

Think about what DF's case means. Her brain could use the slot's orientation to guide her hand, but she could not consciously see it. Seeing something and using it are not the same process.

There is one more twist. Much of the traffic in the visual system runs backwards, from higher areas down to lower ones. Vision is not a camera passing pictures forward. The next lesson looks at what all that feedback is doing.

```myth
Myth: Rods and cones are the whole story of light detection in the eye.
Fact: Some retinal output cells contain a pigment called melanopsin. They report overall brightness to the body clock rather than helping to form images. They return in the lesson on circadian rhythms.
```

## Putting it together

Vision runs in stages. Rods and cones transduce light. The retina processes it and sends it, via the thalamus, to V1, with each half of the scene going to the opposite hemisphere. V1 cells pick out edges at particular orientations. Beyond V1, a ventral stream helps you recognise what things are, and a dorsal stream helps you act on them.

At every step the brain is adding something: filling in the blind spot, comparing cones to make colour, judging colour against the rest of the scene. What you see is a reconstruction, built so fast that it feels like a window.

```note What researchers still argue about
**Feedforward or feedback?** How much of vision is building features up from the retina, and how much is the brain predicting what it expects and checking it against the input? This returns in the module on predictive processing.

**What exactly do the two streams do?** Is the split "what versus where", "perception versus action", or something more blended? The streams clearly talk to each other a great deal.

**What is colour?** Philosophers still argue whether colours are properties of objects, of light, or of minds. The Stanford Encyclopedia of Philosophy entry on colour is a good start.
```
