---
title: Selective attention and the cocktail party
minutes: 35
summary: How the mind picks one voice out of a noisy room, why your own name can still get through, and how the difficulty of a task changes how much distraction leaks in.
---

You are at a loud party, deep in conversation with one friend. A dozen other voices fill the room and you are not following any of them. Then, somewhere behind you, someone says your name. Your head turns before you have decided anything.

That is strange. If you were ignoring that voice, how did your mind pick out the one word in it that matters to you? And if you were not ignoring it, why can you not say anything else that voice said?

Make a guess before reading on.

```check
{"id": "hook", "q": "In classic lab studies, people repeated a message heard in one ear while their own name was played in the other, ignored ear. Roughly how many of them noticed their name?", "options": ["Nearly everyone", "About one in three", "Nobody, because the ignored ear is shut off"], "answer": 1, "explain": "About a third. Across two studies (Moray 1959 and Wood and Cowan 1995) about 33% of listeners noticed their name. So the ignored message is not shut off completely, but it is far from fully heard either."}
```

## Too much coming in

Your senses take in far more than your mind can use at once. At that party your ears receive every voice, the music and the clinking glasses. Yet you follow one conversation.

**Attention** is the name for the processes that decide which information gets deeper processing and which is mostly left behind. Think of it as a set of choices about where to spend a limited budget, not as a single switch.

The party scene gave its name to a research problem. The **cocktail party problem** is the puzzle of how we follow one voice among many.

## Cherry's headphones

In a 1953 paper, E. C. Cherry described a neat way to study this. He used **dichotic listening**: a different message is played into each ear through headphones.

To make sure people really attended to one ear, he used **shadowing**. The listener repeats one message aloud, word by word, as it plays. Shadowing is hard work, so it keeps attention locked on that ear.

Afterwards, Cherry asked what people knew about the other message. The answer was very little. They could not report its words, and they usually did not even notice when it switched from English to German. But they nearly always noticed when the voice changed from a man's to a woman's, and they always noticed a steady tone. Speech played backwards struck only a few of them as odd.

So the ignored ear was not silent to the mind. Its physical features (pitch, a voice or a tone) got through. Its meaning, mostly, did not.

```study
{"who": "Cherry", "year": "1953", "title": "Some experiments on the recognition of speech, with one and with two ears. Journal of the Acoustical Society of America, 25(5)", "method": "Listeners heard a different message in each ear and repeated one of them aloud (shadowing). Afterwards they were asked about the other message.", "sample": "The paper describes testing \"a number of subjects\" and gives no exact count or statistics.", "result": "No words or language of the ignored message were identified; a switch from English to German went unnoticed. A change from a male to a female voice was nearly always noticed, and a pure tone always was.", "status": "not-tested", "statusNote": "There is no registered replication. Later work, such as Moray (1959) and Wood and Cowan (1995), built on the method and extended the findings.", "href": "https://doi.org/10.1121/1.1907229"}
```

```check
{"id": "cherry", "q": "A listener is shadowing the left ear. Which change in the right, ignored ear is she most likely to notice?", "options": ["The language switches from English to German", "The voice switches from a man's to a woman's", "The speaker starts telling a different story"], "answer": 1, "explain": "A change of voice is a change in physical features, and those got through. A change of language or of story is a change in meaning, and Cherry's listeners mostly missed those."}
```

## Three ideas about where the filter sits

If most of the ignored message is lost, something must be filtering it. For years afterwards the big question was *where* that filter sits.

**Early selection.** Broadbent proposed a filter that blocks the unattended input very early, on the basis of physical features such as which ear it comes from, its pitch or its loudness. Only what passes the filter is analysed for meaning. This fits Cherry's results well: physical features noticed, meaning lost.

Then came a problem. Moray found that people sometimes noticed their own name in the ignored ear. If meaning were fully blocked before analysis, that should never happen. Your name is a meaning, not a pitch.

```study
{"who": "Moray", "year": "1959", "title": "Attention in dichotic listening: affective cues and the influence of instructions. Quarterly Journal of Experimental Psychology, 11", "method": "Dichotic listening with shadowing. The listener's own name was sometimes played in the ignored ear.", "sample": "Not stated in the sources used for this course.", "result": "Some listeners noticed their own name in the ignored ear. Across this study and a later repeat (Wood and Cowan 1995), about 33% of listeners did.", "status": "replicated", "statusNote": "Wood and Cowan (1995) repeated the finding. This rests on a later paper's summary of both studies; Moray's original paper was not read for this course.", "href": "https://doi.org/10.1080/17470215908416289"}
```

**Attenuation.** Treisman suggested a fix. The ignored message is not switched off, only turned down, like a radio at low volume. Some words have a very low threshold for recognition because they are so familiar or important: your name, or "fire". Even turned down, those can break through.

Treisman's own evidence came from switching two stories between the ears partway through. Listeners often ended up shadowing the wrong ear, following the sense of the story. That detail comes from textbook summaries; how long they followed it is not confirmed in the sources for this course.

**Late selection.** Deutsch and Deutsch went further. Perhaps everything is processed for meaning, and selection happens only later, when you decide what to respond to and what to remember.

Try all three in the diagram below. Type your name, choose a theory, and watch which words from the ignored ear reach the meaning stage.

```viz
attention-filter-models
```

```myth
Myth: Attention is a spotlight that completely shuts out everything outside it.
Fact: Unattended input is partly processed. Its physical features usually get through, and important items such as your own name sometimes break through to meaning.
```

```myth
Myth: Everyone hears their name across a crowded room.
Fact: In the classic studies only about one in three listeners noticed their name in the ignored ear. Most did not.
```

## Load theory: it depends on the task

The early-versus-late debate ran for decades without a clear winner. In 1995 Lavie offered a way out: perhaps both camps are right, under different conditions.

Her **load theory** says the deciding factor is **perceptual load**, meaning how much the main task demands of perception. A hard visual search through many similar items is high load. Spotting one letter on a blank screen is low load.

When the main task is high load, it uses up perceptual capacity, and there is nothing left over for distractors. They are hardly processed, which looks like early selection. When the main task is easy, spare capacity "spills over" to whatever else is around, and distractors get processed, which looks like late selection.

There is a twist. A later paper from the same lab (Lavie and colleagues, 2004) reported that loading **working memory**, the system that holds your current goals and information in mind, has the opposite effect. When you are busy holding a list in your head, distractors interfere *more*, because you have less control left to keep them out.

```study
{"who": "Lavie", "year": "1995", "title": "Perceptual load as a necessary condition for selective attention. Journal of Experimental Psychology: Human Perception and Performance, 21(3)", "method": "People responded to target letters while irrelevant distractor letters were shown, and the perceptual load of the main task was varied.", "sample": "Sample sizes are not confirmed in the sources used for this course.", "result": "Distractors interfered less when the main task had high perceptual load. A 2004 follow-up from the same lab found that working memory load had the opposite effect and increased interference.", "status": "not-tested", "statusNote": "No independent replication project was found. The finding is restated and extended by the same lab (Lavie and colleagues 2004); the original design details were not checked.", "href": "https://doi.org/10.1037/0096-1523.21.3.451"}
```

Move the slider below to see the two predictions side by side. Notice that the easy task is the *more* distractible one.

```viz
attention-load-spillover
```

```myth
Myth: The harder the task, the more easily you get distracted.
Fact: Load theory predicts the reverse for perceptual load: a demanding perceptual task leaves no spare capacity, so distractors get less processing. It is load on working memory, holding things in mind, that is predicted to increase distraction.
```

```check
{"id": "load", "q": "According to load theory, when is a flashing advert at the edge of your screen least likely to be processed?", "options": ["When you are doing an easy task that needs little looking", "When you are doing a visually demanding search through a crowded page", "When you are trying to keep a long phone number in your head"], "answer": 1, "explain": "High perceptual load uses up the spare capacity that the advert would otherwise get. An easy task leaves capacity spare, and a working memory load weakens control, so both of those let more distraction in."}
```

## Who catches their name?

If only a third of listeners notice their name, what is different about them? You might guess they have sharper minds. The evidence points the other way.

Conway, Cowan and Bunting measured people's **working memory capacity**, roughly how much they can hold and work with in mind at once, before a dichotic listening test with their name in the ignored ear.

```study
{"who": "Conway, Cowan and Bunting", "year": "2001", "title": "The cocktail party phenomenon revisited: the importance of working memory capacity. Psychonomic Bulletin and Review, 8", "method": "People were tested for working memory capacity, then shadowed one ear while their name was played in the other.", "sample": "Not stated in the sources used for this course.", "result": "People who noticed their name had lower working memory capacity on average than those who did not.", "status": "not-tested", "statusNote": "No replication beyond this series of studies was found for this course.", "href": "https://doi.org/10.3758/BF03196169"}
```

The interpretation offered is that keeping irrelevant input out is not automatic. It takes active control, and people with more working memory capacity are better at it. Hearing your name, on this view, can be a small lapse in focus as much as a sign of an alert mind.

## Putting it together

The picture that has emerged is more flexible than any single filter:

- Unattended information is not simply discarded. Its physical features are usually registered, and a few important words can get through.
- How much gets through depends on the task. A perceptually demanding task leaves little room for distraction. An easy one leaves plenty.
- Keeping distractions out also takes effort and control, which is why holding a lot in mind makes you easier to distract.

One practical reading, offered as a reasonable inference and not a tested study tip: if your mind keeps drifting to the noise around you during a simple, boring task, the task may be leaving too much spare capacity. If you are distracted while juggling several things in your head, writing some of them down may free up the control you need.

```note What researchers still argue about
**Early or late, really?** The debate has never been settled for every case. Load theory is offered as a compromise, and its authors say it resolves the debate. Others have questioned how "load" should be defined and measured; that criticism was not checked in detail for this course.

**What hearing your name means.** One view is that the ignored message was truly processed for meaning without awareness. Another is that the listener briefly switched attention to the ignored ear and then forgot doing so. The two are hard to tell apart and both are still argued.
```
