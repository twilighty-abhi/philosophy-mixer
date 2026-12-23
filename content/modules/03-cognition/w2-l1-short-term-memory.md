---
title: From short-term memory to the magical number
minutes: 40
summary: How much can you hold in mind at once, and for how long? This lesson covers the classic three-store model, the speed of short-term forgetting, Miller's famous seven, and why the real limit may be closer to four.
---

Someone reads you a phone number and you have no pen. You repeat it under your breath, over and over, and it stays. Then someone asks you a question, you answer, and the number is gone.

Two things seem to be true at once. You can keep a number going for as long as you keep repeating it. And the moment you stop, it vanishes within seconds.

```check
{"id": "hook", "q": "People are shown three letters, such as KBF, then immediately count backwards so they cannot repeat the letters to themselves. Roughly how much do they remember after 18 seconds?", "options": ["Nearly all of it, since three letters is easy", "About half", "Very little, about one time in ten"], "answer": 2, "explain": "Very little. In the classic study, correct recall after 15 to 18 seconds of counting was only about .08 to .15. Without rehearsal, even three letters fade fast."}
```

## A brief holding space

**Short-term memory** is the temporary holding of a small amount of information over a few seconds. When the information is not just held but used and changed, as in mental arithmetic, researchers now usually say **working memory**. That is the topic of the next lesson. Today is about the holding.

```myth
Myth: Short-term memory and working memory are just two names for the same thing.
Fact: They overlap, but working memory puts the emphasis on actively using and changing what is held, not only on storing it.
```

The most famous map of memory came from Atkinson and Shiffrin in 1968. Their **modal model**, also called the multi-store model, has three stores:

1. A **sensory register** that holds a very brief trace of what the senses take in.
2. A **short-term store** with a small capacity.
3. A **long-term store** that keeps information for much longer.

In their model, **rehearsal**, repeating something to keep it active, keeps information alive in the short-term store and helps move it into long-term memory.

Map the phone number onto it. The sound of the voice reading the number lands for a moment in the sensory register. The digits you attend to pass into the short-term store, where repeating them keeps them alive. In the model, the longer you keep rehearsing, the better the chance that the number is copied into the long-term store and is still there tomorrow. Stop rehearsing, and the short-term copy is lost.

The model is a useful first map, and it is still in textbooks for that reason. But later work showed it is too simple. For example, how well something ends up in long-term memory depends a lot on how deeply you think about its meaning, not just how long you rehearse it. You will meet that idea in week 3.

```myth
Myth: Repeating something over and over is a good way to learn it for the long term.
Fact: Rote repetition keeps information active for now, but it is a weak way to build lasting memory compared with thinking about what it means.
```

## How fast it fades

How long does information last in the short-term store if you cannot rehearse it? Peterson and Peterson tested this in 1959 with what is now called the **Brown-Peterson task**.

```study
{"who": "Peterson and Peterson", "year": "1959", "title": "Short-term retention of individual verbal items. Journal of Experimental Psychology, 58(3)", "method": "On each trial, a student was given three consonants, then immediately counted backwards, to block rehearsal. After 3 to 18 seconds they tried to recall the consonants.", "sample": "24 students.", "result": "Correct recall was roughly .6 to .7 after 3 and 6 seconds, but only about .08 to .15 after 15 and 18 seconds.", "status": "replicated", "statusNote": "Later work repeated the rapid forgetting (one 1980 replication reported about 10% at 18 seconds, though that was only seen in a secondary source). Why the forgetting happens is still disputed.", "href": "https://doi.org/10.1037/h0049234"}
```

At first this was read as **decay**: memory traces simply fading with time. Later experiments suggested that **interference** plays a major role. Other, similar items get in the way of the one you are trying to hold. Which of the two matters more is still argued.

```myth
Myth: Short-term forgetting is just memories fading away with time.
Fact: Interference from similar information is a big part of it. Whether decay plays any role at all is still being debated.
```

## Miller's magical number

How *much* can the short-term store hold? In 1956 Miller wrote one of the most famous papers in psychology, "The magical number seven, plus or minus two". It was a review, not an experiment. Looking across many tasks, he noticed that people seem to hold about seven items at once.

The important part of Miller's paper is easy to miss. He stressed that the unit is not a digit or a letter. It is a **chunk**: a meaningful group, such as a familiar word or a date.

## Chunking

**Chunking** is recoding information into larger meaningful units. Try to hold this string in mind:

FBIC IAN BCNN

Hard. Now the same letters, regrouped:

FBI CIA NBC NN

The first three groups are each one familiar thing. Twelve letters became three chunks plus two letters. You did not get a bigger memory. You got bigger units.

You can feel a gentler version of this with digits. The first run below shows digits one at a time. The second shows the same pace per digit, but grouped in threes and fours, the way phone numbers are often written. Run both and compare.

```viz
memory-digit-span-chunking
```

How much grouping alone helps varies from person to person. The chunking idea is really about grouping into units you already know, as with FBI and CIA: the chunk is already stored in long-term memory, so it costs only one place in short-term memory.

The most striking example of chunking comes from chess.

```study
{"who": "Simon and Chase", "year": "1973", "title": "Skill in chess. American Scientist, 61(4)", "method": "A report of de Groot's tests and Chase and Simon's follow-up: players briefly saw a chess position of about 25 pieces and then tried to rebuild it. Some positions came from real games; others had the same pieces placed at random.", "sample": "Players ranging from masters to novices; exact numbers are not given in the sources used for this course.", "result": "With real positions, masters placed about 93% of pieces correctly, experts 72%, Class A players about half and novices about 8 pieces (33%). With random positions, all players, master to novice, recalled only about 3 or 4 pieces.", "status": "not-tested", "statusNote": "No exact repeat of the random-position result was read for this course. Later work by Gobet and Simon (1996) built on the chunking account.", "href": "https://www.gwern.net/doc/psychology/chess/1973-simon.pdf"}
```

```viz bars
{"title": "Pieces recalled correctly from real game positions (de Groot's task, as reported by Simon and Chase 1973)", "series": ["Real positions"], "groups": [{"label": "Masters", "values": [93]}, {"label": "Experts", "values": [72]}, {"label": "Class A (about half)", "values": [50]}, {"label": "Novices", "values": [33]}], "caption": "The Class A figure is reported only as \"about half\". With random positions the advantage vanished: every group recalled only about 3 or 4 of the roughly 25 pieces. Masters do not have bigger memories; they see familiar patterns."}
```

The random positions are the clever part. If masters simply had better memories, they would win with random boards too. They did not. Their advantage lives in a vast store of familiar patterns. Gobet and Simon later estimated that masters hold some 50,000 chunks.

```check
{"id": "chess", "q": "Why did chess masters lose their memory advantage when pieces were placed at random?", "options": ["Random positions are harder to see", "Their advantage comes from recognising familiar patterns as chunks, and random boards contain none", "Masters get bored by random positions"], "answer": 1, "explain": "A real position breaks into a few familiar chunks for a master. A random board has no familiar patterns, so the master is back to holding single pieces, like everyone else."}
```

## Cowan's four

If people can chunk, how do you measure the "real" capacity underneath? In 2001 Cowan reviewed many studies that tried to block chunking and rehearsal. When those strategies are removed, the limit seems to be about three to five chunks, averaging about four.

```study
{"who": "Cowan", "year": "2001", "title": "The magical number 4 in short-term memory: a reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1)", "method": "A review of many studies, focusing on those in which chunking and rehearsal were prevented or controlled.", "sample": "A review, not a single sample.", "result": "Capacity was about three to five chunks, averaging about four. Cowan described Miller's seven as \"a rough estimate and a rhetorical device\".", "status": "mixed", "statusNote": "The smaller limit is broadly supported across many tasks, but the exact number remains debated, and critical commentaries were not read for this course.", "href": "https://doi.org/10.1017/S0140525X01003922"}
```

So who is right? Both, in a sense. Miller's figure comes from ordinary tasks where people use rehearsal and chunking tricks. Cowan tries to measure the raw limit once those tricks are taken away. They are measuring different things.

This gives one way to think about the phone number from the start. If each group of digits can be held as a single unit, a ten-digit number written 3-3-4 becomes three units, inside the limit of about four. Whether a group of unfamiliar digits really works as one chunk is less clear than for a word like FBI, and that uncertainty is exactly why measuring capacity is so hard.

```check
{"id": "numbers", "q": "Why does Cowan's estimate (about four) come out lower than Miller's (about seven)?", "options": ["Cowan studied people with weaker memories", "Cowan looked at tasks where rehearsal and chunking were blocked", "Memory capacity has shrunk since the 1950s"], "answer": 1, "explain": "Miller's figure includes the help that rehearsal and chunking give. Cowan tried to strip those away to find the underlying limit."}
```

```myth
Myth: Short-term memory holds exactly seven things.
Fact: Seven was a rough figure that included the effects of chunking and rehearsal. When those are blocked, the limit is about three to five chunks.
```

## First and last

One more classic pattern is easy to see in yourself. When people learn a list and then recall it freely, they tend to remember the first few items well (**primacy**) and the last few items well (**recency**), and the middle worst.

The usual explanation links primacy to long-term storage. Recency is linked to short-term holding: the last items are still in mind when recall starts. That account has been refined over the years, but the curve itself remains a classic. Draw your own.

```viz
memory-serial-position-curve
```

If you wrote the last few words down first, you may have been emptying your short-term store before it faded.

## What to take from this

Three lessons from this week's first step carry forward. Short-term holding is brief and fragile without rehearsal. Its capacity is small, probably about four chunks when tricks are removed. And the way around the limit is to make each chunk bigger, which depends on what you already know. The chess studies suggest this is one reason experts find new information in their own field easier to hold.

```note What researchers still argue about
**A separate store, or the active part of long-term memory?** Some researchers think short-term memory is not a separate box at all, but whatever part of long-term memory is currently active.

**Slots or a shared resource?** Is capacity a fixed number of slots, or a flexible pool spread across items? The next lesson takes this up.

**Decay or interference?** Why unrehearsed information is lost within seconds is still debated.
```
