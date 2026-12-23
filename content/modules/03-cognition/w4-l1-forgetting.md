---
title: Why we forget
minutes: 35
summary: Memories fade fast at first and then more slowly. This lesson asks why, comparing decay, interference and retrieval failure, and meets a strange finding: remembering some things can make you forget others.
---

You are telling a friend about a film. The lead actor is someone you know well, you can picture his face, you know two other films he was in. His name will not come. You give up. An hour later, while you are washing up, the name arrives on its own.

Where was the name during that hour?

```check
{"id": "hook", "q": "During the hour when you could not recall the actor's name, what is the most likely state of that memory?", "options": ["It had been erased and then relearned", "It was still stored, but the cues you tried did not reach it", "It had moved from long-term to short-term memory"], "answer": 1, "explain": "The name came back with no new learning, so it must still have been stored. What failed was access. Psychologists call this retrieval failure, and it explains a large share of everyday forgetting."}
```

That small scene holds the main question of this lesson. When you forget something, has the memory gone, or have you lost the way to it?

## What forgetting is

**Forgetting** is the loss of the ability to retrieve something you once learned. Notice the wording. It says you can no longer get the memory out. It does not say the memory has been destroyed. Those two can be very different.

It is also worth saying early that forgetting is normal and mostly useful. A mind that kept every phone number, every parking space and every passing remark equally ready would drown in clutter. Some forgetting is the price of being able to find what matters.

## The first measurements: Ebbinghaus

The scientific study of forgetting began with one man testing himself. Hermann Ebbinghaus, in work published in 1885, memorised lists of **nonsense syllables**: meaningless combinations of letters.

He did not just ask himself what he could remember. He used a cleverer measure called **savings**. He learned a list, waited, then relearned it and measured how much less effort the second learning took. If relearning was quicker, some trace of the first learning must have survived, even if he could not recall a single syllable before starting.

The result was the **forgetting curve**. Forgetting was fastest soon after learning and then levelled off. Most of the loss happened early.

```study
{"who": "Ebbinghaus", "year": "1885", "title": "Über das Gedächtnis (translated in 1913 as Memory: A Contribution to Experimental Psychology). Book", "method": "He memorised lists of nonsense syllables, then measured how much less effort it took to relearn them after different delays (the savings method).", "sample": "One person: Ebbinghaus himself.", "result": "Forgetting was fastest soon after learning, then levelled off.", "status": "replicated", "statusNote": "A modern single-subject replication (Murre and Dros 2015) found a similar curve. Because both the original and the replication used one person, the curve's exact shape should not be over-read."}
```

Did it hold up? More than a century later, Murre and Dros repeated the work with the same savings method.

```study
{"who": "Murre and Dros", "year": "2015", "title": "Replication and analysis of Ebbinghaus' forgetting curve. PLoS ONE, 10(7): e0120644", "method": "A careful repeat of Ebbinghaus's procedure, using the savings method to measure how much was retained after different delays.", "sample": "One participant, over 70 hours of learning.", "result": "The forgetting curve looked similar to Ebbinghaus's original. There was a possible bump at the 24-hour point.", "status": "replicated", "statusNote": "It reproduces the original pattern, but it is still a single subject, so it shows the curve can be found again, not how much it varies between people.", "href": "https://doi.org/10.1371/journal.pone.0120644"}
```

```myth
Myth: The forgetting curve is a fixed law that applies to everything you learn.
Fact: The general shape (fast loss, then slower) is well supported, but the exact curve depends on the material and how it was learned. Nonsense syllables are a special case.
```

## Three explanations

The curve describes forgetting. It does not explain it. There are three main explanations, and they are not mutually exclusive.

### Decay

**Decay theory** says memory traces simply fade with time, like footprints in sand. It is the explanation most people assume.

Decay is surprisingly hard to test. Time never passes empty. While the hours tick by, you are also seeing, hearing and learning other things. If you forget, how do you know the clock did it and not everything that happened during that time?

### Interference

**Interference theory** says forgetting happens because other memories compete with the one you want. It comes in two directions.

**Proactive interference** is when old learning disrupts new learning. You move house, and for weeks your old address is the one that comes out when someone asks.

**Retroactive interference** is when new learning disrupts old memories. Once your new address is firmly learned, you may struggle to recall the old one.

A simple way to keep them apart: *pro* means forward, so old memories reach forward and spoil new ones. *Retro* means backward, so new memories reach back and spoil old ones.

Try the model below. Start with no extra lists and an awake gap, and note both bars. Then add lists before and after list A. Finally, keep the hours the same and switch the gap to sleep.

```viz
forgetting-interference-vs-decay
```

The point of the model is the logic, not the numbers. Decay predicts that only the clock matters. Interference predicts that what fills the time matters. So the most useful experiments hold the time fixed and change what happens in it.

That is where sleep comes in. Sleep protects new memories from interference, a topic you will meet properly in the sleep unit of module 2. If forgetting were pure decay, eight hours asleep and eight hours awake should cost the same. They do not seem to. A review by Wixted (2004) argues that, in both psychology and neuroscience, interference and **consolidation** (the slow stabilising of a new memory) matter more than simple decay.

```check
{"id": "pro-retro", "q": "You learned some French at school. Now you are learning Spanish, and French words keep slipping out when you try to speak Spanish. Which kind of interference is this?", "options": ["Retroactive interference", "Proactive interference", "Decay"], "answer": 1, "explain": "Proactive. The older learning (French) is disrupting the newer learning (Spanish). If learning Spanish made you lose your French, that would be retroactive."}
```

### Retrieval failure

The third explanation says the memory is still stored, but the cue you are using does not reach it. This is **retrieval failure**.

It explains the actor's name. It explains **tip-of-the-tongue states**, where you know you know something and can almost reach it. It explains why a memory comes back with a better cue: a smell, a place, the first letter of a name.

In week 3 you met the **encoding specificity principle**: a cue works best when it matches how the memory was laid down. Retrieval failure is the flip side. When the cues you have today do not match the ones present at learning, the memory can be intact and still unreachable.

```myth
Myth: If you cannot remember something, the memory has been erased.
Fact: Often the memory is inaccessible rather than gone. Ebbinghaus's savings method showed this: material he could not recall was still quicker to relearn, so something had survived.
```

## When remembering causes forgetting

Here is a finding that sounds backwards. Retrieving some memories can make related memories harder to retrieve later. It is called **retrieval-induced forgetting**, or RIF.

The standard experiment has three phases. You study pairs such as fruit-orange, fruit-banana, drink-coffee. Then you practise recalling only some of them, for example the fruit pairs that start with "or". Finally, you are tested on everything. Step through it below.

```viz
forgetting-rif-paradigm
```

The practised items are recalled best, as you would expect. The surprise is the unpractised fruits. They come out worse than the unpractised drinks, even though neither was practised. Practising some members of a category seems to cost the others.

```study
{"who": "Anderson, Bjork and Bjork", "year": "1994", "title": "Remembering can cause forgetting: retrieval dynamics in long-term memory. Journal of Experimental Psychology: Learning, Memory, and Cognition, 20(5)", "method": "People studied category-word pairs, practised retrieving some words from some categories, then took a final test on all of them.", "sample": "Several experiments. The number of participants in each could not be confirmed for this course.", "result": "Unpractised words from practised categories were recalled worse than words from categories that were not practised at all.", "status": "mixed", "statusNote": "The effect itself is reliable. What causes it is disputed: a 2014 meta-analysis (Murayama and colleagues) largely supported an inhibition account but found challenging evidence, and results varied with how the effect was measured.", "href": "https://doi.org/10.1037/0278-7393.20.5.1063"}
```

Why would this happen? One interpretation is **inhibition**: when you reach for "orange", "banana" competes for the same fruit cue, and the mind actively suppresses it to let orange through. That suppression lingers. The alternative view is that the practised items simply become so strong that they block the others at test, with no active suppression needed.

Murayama and colleagues pooled many RIF experiments in a **meta-analysis** (a study that combines the results of many earlier experiments). Their results largely supported inhibition accounts, but some evidence pointed the other way, and the results depended on how RIF was measured. So the effect is solid, and its explanation is still being argued about.

```myth
Myth: Retrieval-induced forgetting proves the mind actively suppresses competing memories.
Fact: Inhibition is one leading explanation and has a lot of support, but alternatives exist, and the evidence varies with how the effect is measured.
```

## Can you forget on purpose?

In laboratory tasks, to a degree, yes. Trying not to think of something, or being told to forget it, does produce some forgetting. This is called **directed** or **motivated forgetting**.

Whether people can block memories of real traumatic events in a similar way is a different and much more contested question. Lesson 3 of this week touches on it, and a later module returns to it. For now, keep the two apart: a laboratory effect does not establish the same thing for real-life trauma.

## Using this

If much forgetting is retrieval failure and interference, a few practical points follow.

- **Practise retrieving.** Each successful recall strengthens the route to the memory. This is the testing effect from week 3.
- **Space it out.** Spreading reviews over time fights the forgetting curve, as you saw in week 3.
- **Expect interference.** If you are learning two related things, such as two languages, expect old and new learning to get in each other's way, in both directions.
- **Sleep after learning.** It reduces the new input that competes with what you just learned.
- **When you are stuck, change the cue.** Picture where you learned it, try a related fact, or come back later.

Seen this way, forgetting is not only loss. It is partly a sign of a memory system choosing what stays easy to reach.

```note What researchers still argue about
**Does pure decay exist?** It is very hard to show forgetting caused by time alone, because time is never empty. Some researchers think almost all forgetting is interference and retrieval failure; others think some decay is real.

**What causes retrieval-induced forgetting?** Active inhibition of competitors, or competition from strengthened items without any inhibition. The 2014 meta-analysis leans towards inhibition but did not settle it.

**Gone, or just hard to reach?** How much everyday forgetting is lost storage and how much is retrieval difficulty is still an open question.
```
