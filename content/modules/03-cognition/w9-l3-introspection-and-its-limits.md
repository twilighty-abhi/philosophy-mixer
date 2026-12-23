---
title: Introspection and its limits
minutes: 40
summary: You can usually say what you are thinking and seeing. You are much worse at saying why you did something, and at knowing what you failed to notice. This lesson shows where the line falls.
---

Four pairs of tights lie in a row on a shop table. A shopper looks them over, picks one pair and says it has the best texture and seems better made.

Now suppose the four pairs were identical. And suppose you could show that shoppers mostly picked whichever pair sat furthest to the right.

```check
{"id": "hook", "q": "If you then asked the shopper, \"Did the position on the table affect your choice?\", what would they most likely say?", "options": ["Yes, they would recognise it once it was pointed out", "No, and they would mean it", "They would admit they could not tell the pairs apart"], "answer": 1, "explain": "In the classic study, no one mentioned position as a reason, and people denied it when asked directly. They were not lying. They sincerely believed their explanation about quality."}
```

That gap, between what drives what we do and what we say drives it, is the subject of this lesson. So is a second gap: between what is in front of our eyes and what we actually notice.

## Looking inward

**Introspection** means looking inward and reporting on your own mental states: what you are thinking, feeling or perceiving, and why.

Early psychologists such as Wundt relied on trained introspection as a main method. Later the behaviourists rejected it as unscientific, as Module 1 describes. Modern researchers still use self-reports, but cautiously, and they check them against behaviour.

## Telling more than we can know

In 1977 Nisbett and Wilson published a review with a provocative title: "Telling more than we can know". They gathered experiments in which people's explanations of their own behaviour were wrong, or left out the real cause.

The tights study was one of them. People asked to pick the best of four identical items chose the right-most item far more often than the others. Nobody mentioned position.

```viz bars
{"title": "Which of four identical items shoppers chose, by position on the table", "series": ["Share of choices"], "groups": [{"label": "Far left", "values": [12]}, {"label": "Second", "values": [17]}, {"label": "Third", "values": [31]}, {"label": "Far right", "values": [40]}], "max": 50, "caption": "Approximate shares as reported in a later paper describing the follow-up study. They were not checked against the original table, and the number of shoppers is not known. The pattern, not the exact figures, is the point: the right-most item was picked roughly three times as often as the left-most."}
```

Nisbett and Wilson's explanation was that people often have no direct access to the processes that produce their choices. Instead, when asked "why?", they build an answer from general theories about what usually influences behaviour. "People choose things because of quality" is a sensible theory. It just was not what happened here.

Giving a sincere but made-up explanation like this is called **confabulation**.

```myth
Myth: Confabulation is lying.
Fact: People who confabulate believe their explanations. The reason is built after the fact, but it feels like a memory of why they chose.
```

```study
{"who": "Nisbett and Wilson", "year": "1977", "title": "Telling more than we can know: verbal reports on mental processes. Psychological Review", "method": "A review of earlier experiments plus new ones, including the study in which shoppers chose among identical items.", "sample": "Shoppers in a department store; the number is not confirmed.", "result": "People's explanations of their choices often missed the real cause, such as position, and they denied its influence when asked.", "status": "mixed", "statusNote": "A right-side bias has been reported in later field studies, though this course found that only in a secondary mention. Whether people have no access to the causes of their behaviour, or only limited access, is still disputed.", "href": "https://doi.org/10.1037/0033-295X.84.3.231"}
```

Later researchers argued that Nisbett and Wilson overstated their case. People can report quite accurately on some things: what they are thinking about right now, what they see. The broad view today is that introspection is reasonably good for **contents** and poor for **causes and processes**.

## Choice blindness

Johansson and colleagues pushed the idea further. Instead of asking people to explain a choice, they quietly changed the choice.

```study
{"who": "Johansson and colleagues", "year": "2005", "title": "Failure to detect mismatches between intention and outcome in a simple decision task. Science", "method": "People saw pairs of face photographs and picked the one they found more attractive. On some trials the experimenter used sleight of hand to hand over the other photo, and asked them to explain their choice.", "sample": "A secondary description reports 120 participants and 15 face pairs; this was not checked against the paper.", "result": "Most swaps went unnoticed. People gave detailed reasons for preferring a face they had not chosen. The same group later reported that no more than about a third of swaps were detected.", "status": "replicated", "statusNote": "Other labs have reported the effect in related designs: a Dutch study of face-identity judgements found only about 21% of swaps detected (Sauerland and colleagues 2016), and a Chinese study found lower detection for sad faces (Wang and colleagues 2017). These are conceptual replications, not exact ones.", "href": "https://doi.org/10.1126/science.1111709"}
```

This effect is called **choice blindness**: failing to notice that the outcome of your choice has been switched, and then defending the switched outcome. The authors took it as evidence that our stated reasons can be constructed after the event, not read off from the moment of choosing.

Try a version of the procedure. It is much easier to notice when you know what the lesson is about, so do not be surprised if you catch some swaps.

```viz
introspection-choice-blindness
```

Look at what the original result implies. The people in the study were not asked to remember a choice from last week. The swap happened moments after they chose. If a reason can be produced that quickly and confidently for an option they turned down, then the confidence of a reason tells you little about whether it is the real one.

Critics have asked whether choice blindness is really about choices, or about how easily similar faces are confused in memory. The authors disagree with that reading. It remains open.

## Missing what is in front of you

The second gap is about noticing.

```study
{"who": "Simons and Chabris", "year": "1999", "title": "Gorillas in our midst: sustained inattentional blindness for dynamic events. Perception", "method": "People watched a video of two teams passing basketballs and counted the passes made by one team. Partway through, a person in a gorilla suit walked through the scene.", "sample": "192 observers, according to secondary descriptions.", "result": "About half failed to notice the gorilla. Noticing depended on how similar the unexpected object was to what people were attending to, and on how hard the counting task was.", "status": "replicated", "statusNote": "Inattentional blindness is treated as replicated, and the radiologist study below is a related replication with experts. The replication file's entry for it rests on a summary, not a reading of the evidence.", "href": "https://doi.org/10.1068/p281059"}
```

**Inattentional blindness** means failing to see an unexpected object that is in plain view, because your attention is elsewhere. Seeing needs attention, not just open eyes. Mack and Rock had earlier shown a related result with simpler displays.

```myth
Myth: I would definitely have noticed the gorilla.
Fact: About half of first-time viewers in the original study missed it. Knowing about it in advance changes things, which is why you cannot test yourself on that video now.
```

Does expertise protect you? Drew, Võ and Wolfe (2013) asked 24 radiologists to search lung scans for nodules, small lumps doctors look for. In the final case they inserted a picture of a gorilla 48 times the size of an average nodule.

```check
{"id": "radiologists", "q": "What share of the 24 expert radiologists do you think missed the gorilla in the scan?", "options": ["About 10%", "About 40%", "About 83%"], "answer": 2, "explain": "83% missed it. Eye tracking showed that most of those who missed it had looked straight at the place where it was. Expertise tunes attention to what you are looking for, not to everything."}
```

That is a single study of a small expert group, so treat the exact number with care. Its message, that looking is not the same as seeing, fits the wider research.

## Change blindness

A related effect concerns changes. Rensink, O'Regan and Clark (1997) used a **flicker** method: an original picture and a changed version alternate, separated by brief blank screens. People often needed many cycles to spot big changes, especially in things that were not of central interest in the scene. Failing to notice large changes like this is called **change blindness**.

Try it on an invented scene.

```viz
introspection-flicker-change
```

If you needed several cycles, notice how obvious the change looks once you have found it. It was in full view the whole time.

The conclusion researchers draw is that we do not keep a detailed, photograph-like copy of the scene in our heads. We sample what we attend to, and we feel as though we see everything.

```myth
Myth: We hold a rich, detailed picture of everything in front of us.
Fact: We sample the parts we attend to. Our sense that the whole scene is richly present is not borne out by tests of what we can actually detect.
```

## Knowing what you do not notice

Put these findings together and a pattern appears. People are not only bad at noticing some things. They are bad at knowing that they do not notice them. Everyone is surprised to have missed the gorilla.

That is a failure of **metacognition**, the ability to monitor your own mind, and it is the subject of Week 10.

## Where to trust introspection

So when can you believe a self-report, including your own?

**Fairly trustworthy:** what you are thinking about right now, whether you are in pain, what an image looks like to you.

**Much less trustworthy:** why you did something, how a mental process works, and how you will feel in the future (affective forecasting, covered in Module 5).

The difference makes sense once you see what each kind of report needs. To say what you are thinking about, you only have to describe what is in mind right now. To say why you chose something, you would need to observe the process that produced the choice, and the studies in this lesson suggest you usually cannot. So you fill the gap with a theory. Sometimes the theory is right. The problem is that a right theory and a wrong one feel exactly the same from the inside.

A practical rule follows. Treat your own explanations of your behaviour as hypotheses, not facts. If you want to know why you procrastinate or why you chose a job, look at what you actually do across situations, not only at the reasons that come to mind.

```myth
Myth: Introspection is worthless.
Fact: It is useful for current contents, such as what you are thinking or feeling now. It is unreliable for causes.
```

```note What researchers still argue about
**How much access do we have to causes?** Some argue that we use shared causal theories that are often right, so our explanations are frequently accurate. Others say they are mostly confabulation.

**Seeing versus remembering.** In inattentional blindness, do people fail to see the object at all, or see it and immediately forget it? This "blindness versus amnesia" question is not settled.

**What choice blindness shows.** Is it evidence about how we explain choices, or mainly about how easily similar faces are confused? The original authors and their critics disagree.
```
