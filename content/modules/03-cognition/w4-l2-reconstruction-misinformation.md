---
title: Reconstructive memory and the misinformation effect
minutes: 40
summary: Remembering is rebuilding, not replaying. This lesson shows how a single word, a misleading detail or a list of related words can put things into memory that were never there, and which of these findings have held up.
---

Two people watch the same short film of a car crash. Afterwards, one is asked: "About how fast were the cars going when they **smashed** into each other?" The other is asked the same question with one word changed: "when they **hit** each other?"

Same film, same crash. Only the question differs.

```check
{"id": "hook", "q": "What do you expect the person asked about cars that \"smashed\" to do, compared with the person asked about cars that \"hit\"?", "options": ["Give roughly the same speed, because they saw the same film", "Give a higher speed", "Give a lower speed, because \"smashed\" sounds exaggerated"], "answer": 1, "explain": "In the original 1974 study, people asked about cars that \"smashed\" gave higher average speeds than people asked about cars that \"hit\". As you will see, the bigger question is whether the word changed only the answer or the memory itself."}
```

## Memory is rebuilt each time

It is natural to think of memory as a recording: the event goes in, and later you play it back. The research in this lesson points to a different picture.

**Reconstructive memory** is the idea that remembering means rebuilding an event from stored fragments, plus your general knowledge and your expectations. Each time you remember, you put it together again. Most of the time the result is close enough. But because the rebuilding uses more than the original fragments, errors can creep in without you noticing.

```myth
Myth: Memory works like a video camera, recording events so they can be played back later.
Fact: Memory stores fragments and gist, and fills in the rest from what you know and expect. That is why it can be confidently wrong.
```

## Bartlett and the War of the Ghosts

The idea goes back to Bartlett's book *Remembering*, published in 1932. Bartlett had British participants read a Native American folk story called "The War of the Ghosts" and then recall it, again and again, over time.

The story changed as it was retold. It got shorter. Unfamiliar details dropped out or turned into more familiar ones. The whole thing became more coherent with the readers' own culture.

Bartlett explained this with **schemas**: organised background knowledge about how things usually go. When a detail did not fit a reader's schema, memory bent it until it did.

```study
{"who": "Bartlett", "year": "1932", "title": "Remembering: a study in experimental and social psychology. Cambridge University Press (book)", "method": "Participants read an unfamiliar folk story and recalled it repeatedly over time.", "sample": "British participants. Numbers are not given here; the procedures were informal.", "result": "Retellings became shorter, more familiar and more consistent with the readers' own culture. Bartlett explained this with schemas.", "status": "not-tested", "statusNote": "The schema idea is widely accepted, but the original quantitative claims rest on informal methods. A 1999 attempt to follow his procedure closely (Bergman and Roediger) reportedly found the same basic pattern; this course could check only a summary of it, so no firm status is given."}
```

Bartlett's methods were loose by modern standards. A later study by Bergman and Roediger (1999) followed his procedure with the same story and, according to a summary of the paper, found the same basic pattern: people forgot over time, added distortions and rationalisations, and the distortions grew with the delay. Treat that as likely but not checked in full.

```myth
Myth: Bartlett showed that memory is always inaccurate.
Fact: A 2002 paper, "Misremembering Bartlett", argues that Bartlett never claimed this. His point was that memory is active and shaped by schemas, not that it is always wrong.
```

## The misinformation effect

Bartlett's participants distorted a story on their own. The next question is whether someone else can distort your memory by what they tell you afterwards.

The **misinformation effect** is the finding that misleading information given after an event can change what people later report about it. The best-known demonstration is the car crash study from the hook.

```study
{"who": "Loftus and Palmer", "year": "1974", "title": "Reconstruction of automobile destruction: an example of the interaction between language and memory. Journal of Verbal Learning and Verbal Behavior, 13(5)", "method": "Experiment 1: people watched film clips of car accidents and estimated speed, with the question using one of five verbs. Experiment 2: a 'smashed' group, a 'hit' group and a group with no speed question returned a week later and were asked whether they had seen broken glass. There was none in the film.", "sample": "Experiment 1: 45 students. Experiment 2: 150 students, 50 per group.", "result": "The verb shifted speed estimates, from 40.8 mph for 'smashed' to 31.8 mph for 'contacted'. A week later, 16 of 50 in the 'smashed' group reported broken glass, against 7 of 50 for 'hit' and 6 of 50 with no speed question.", "status": "mixed", "statusNote": "The general misinformation effect is reliable (Loftus 2005). The specific verb effect did not replicate cleanly: a replication database reports four later attempts with small effects, one reversed. The course did not read those attempts directly.", "href": "https://doi.org/10.1016/S0022-5371(74)80011-3"}
```

Here are the average speed estimates from the first experiment.

```viz bars
{"title": "Average speed estimate by verb (Loftus and Palmer 1974, experiment 1)", "series": ["Mean estimate"], "groups": [{"label": "smashed", "values": [40.8]}, {"label": "collided", "values": [39.3]}, {"label": "bumped", "values": [38.1]}, {"label": "hit", "values": [34.0]}, {"label": "contacted", "values": [31.8]}], "unit": " mph", "max": 60, "caption": "45 students. A stronger verb went with a higher estimate, a spread of 9 mph between the strongest and weakest verb."}
```


A higher speed estimate could just mean people tuned their answer to the wording. The second experiment asked something sharper: a week later, did the word change what people believed they had *seen*?

```viz bars
{"title": "Said yes to seeing broken glass a week later (Loftus and Palmer 1974, experiment 2)", "series": ["Said yes"], "groups": [{"label": "Asked about 'smashed'", "values": [32]}, {"label": "Asked about 'hit'", "values": [14]}, {"label": "No speed question", "values": [12]}], "caption": "16 of 50, 7 of 50 and 6 of 50 people. There was no broken glass in the film. Some people say yes anyway, but the 'smashed' wording more than doubled the rate."}
```

That second result is the more striking one. A single verb, heard a week earlier, went along with people reporting a detail that was never there.

Now the honest part. The *general* misinformation effect, that misleading information after an event can change what people report, is reliable. Elizabeth Loftus reviewed thirty years of it in 2005. The *specific* smashed-versus-hit result is shakier. A replication database used by this course reports that four later attempts found only small effects (measured as d, a standard effect size, between 0.07 and 0.22), and one went the opposite way. So the famous verb demonstration is a weaker example of a stronger idea.

```check
{"id": "misinfo-status", "q": "Which statement best describes what has held up from the car crash research?", "options": ["Both the verb effect and the general misinformation effect are rock solid", "The general misinformation effect is reliable, but the specific verb effect did not replicate cleanly", "Neither has held up; memory is not affected by later information"], "answer": 1, "explain": "The broad finding that misleading post-event information changes reports is reliable. The particular smashed-versus-hit effect produced only small effects in later attempts, one of them reversed."}
```

### Overwritten, or just outcompeted?

When misinformation changes a report, what has happened to the original memory? There are two broad answers.

One is that the misleading detail **overwrites** the original, so it is gone. The other is that the misleading detail is stored **alongside** the original, and at test it wins: it is easier to retrieve, or people accept it as plausible.

The evidence leans towards the second view. Original memories often remain and can sometimes be recovered. But the question is not fully closed. Loftus's review also notes that warning people about misinformation reduces its effect only in limited circumstances.

```myth
Myth: Misinformation always wipes out the original memory and replaces it.
Fact: How misinformation works is still debated. The evidence suggests the original often survives alongside the new detail, which then wins at recall.
```

## False memory with no one misleading you

In the car crash study someone fed people a word. Can memory go wrong with no misleading information at all? Try this before reading on.

```viz
drm-false-memory-lab
```

What you just did is a version of the **DRM procedure**, named after Deese, who first used the method, and Roediger and McDermott, who revived it in 1995. You study lists of words that are all related to one word that never appears. That missing word is the **critical lure**. For example, a list of bed, rest, tired and dream has the lure "sleep".

```study
{"who": "Roediger and McDermott", "year": "1995", "title": "Creating false memories: remembering words not presented in lists. Journal of Experimental Psychology: Learning, Memory, and Cognition, 21(4)", "method": "People studied lists of words, each list made of associates of one word that was never shown (the critical lure). They then took recall and recognition tests.", "sample": "Not confirmed for this course: the 1995 abstract was not available.", "result": "Many people falsely recalled or recognised the critical lures, often with high confidence.", "status": "replicated", "statusNote": "Widely described as replicated in many studies. The course's support for this is secondary: a replication database citing later norms, not a direct multi-lab test.", "href": "https://doi.org/10.1037/0278-7393.21.4.803"}
```

Why might it work? One plausible reading, which fits the idea below, is that the lure is linked to every word on its list, so it is very much on your mind while you study. Later, the hard part is telling whether it was on your mind because you saw it or because you thought of it.

That points to an important idea. **Source monitoring** is the process of judging where a memory came from: did you see it, hear it, read it, imagine it, or see it in a photo? Many memory errors are not inventions from nothing. They are **source errors**: real mental content filed under the wrong origin.

```myth
Myth: Only gullible or suggestible people form false memories.
Fact: DRM false memories occur in almost everyone. They come from the normal workings of memory, not from a personal weakness.
```

## A whole false event

Words are one thing. Can a whole event be planted? Wade and colleagues tried it with a doctored photograph.

```study
{"who": "Wade, Garry, Read and Lindsay", "year": "2002", "title": "A picture is worth a thousand lies. Psychonomic Bulletin and Review, 9", "method": "Adults were shown a faked photograph of themselves as children on a hot-air-balloon ride that never happened, across three interviews, along with guided imagery.", "sample": "20 adults.", "result": "Half (50%) came to report a complete or partial false memory of the balloon ride.", "status": "not-tested", "statusNote": "The course's brief gives no replication status for this study. It is a small sample of 20, so the exact share should be treated as rough.", "href": "https://doi.org/10.3758/BF03196318"}
```

Notice what was combined: a convincing photo, repeated interviews and imagining the event. Each one supplies material that later feels like a memory. Lesson 3 looks at what larger studies found when they tried to plant whole events.

```check
{"id": "source", "q": "Someone vividly 'remembers' the balloon ride after seeing a doctored photo and imagining the scene several times. Which explanation from this lesson fits best?", "options": ["A source monitoring error: imagined and photo-based content is mistaken for a real experience", "Proactive interference from older memories", "Pure decay of the real childhood memory"], "answer": 0, "explain": "The imagery and the photo create real mental content. The error is in judging where that content came from, which is a source monitoring failure."}
```

## Why would memory work like this?

It can seem like a design flaw. But think about the alternative. Storing every detail of every moment would be costly, and most of the time you need the gist: what happened, who was there, what it meant. A system that keeps the gist and fills in details from knowledge is efficient and usually accurate enough. The price is the occasional vivid error.

For you, the practical lessons are simple:

- **A memory's vividness is not proof it is accurate.** Detail can be filled in.
- **What you hear after an event can reshape your report of it.** That includes leading questions, other people's versions and photos.
- **Memory errors are normal.** Finding one in yourself is not a sign that something is wrong with you.

```note What researchers still argue about
**Overwriting or coexistence.** Whether misinformation replaces the original memory, or sits beside it and wins at test, is not settled.

**From the lab to real life.** DRM lists and doctored photos are controlled tasks. How well they reflect false memories about real, important events is debated.

**Who is most affected, and when.** How the misinformation effect changes with age, with delay, and with warnings is still being worked out.
```
