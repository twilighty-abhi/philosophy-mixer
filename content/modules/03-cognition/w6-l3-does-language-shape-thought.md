---
title: Does language shape thought?
minutes: 40
summary: Do speakers of different languages think differently? The strong claim that language fixes what you can think has failed, but small, task-specific effects of words on attention, perception and memory are real. This lesson shows how researchers tell the two apart.
---

Russian has two basic words for blue. **Goluboy** is light blue and **siniy** is dark blue. English has one basic word: blue.

So does a Russian speaker *see* blues differently from you?

And a harder case. Pirahã, a language spoken in the Amazon, has no words for exact numbers. Can its speakers still think about exactly seven of something?

```check
{"id": "hook", "q": "Before reading on, which seems most likely to you?", "options": ["Russian speakers literally see a different set of colours from English speakers", "Russian and English speakers see the same colours, but the Russian words might speed up some colour judgements a little", "Language has no effect at all on colour judgements"], "answer": 1, "explain": "This is roughly where the evidence lands. Perception is broadly shared, but having separate words can give a small speed advantage on certain tasks, and that advantage seems to depend on the words being active at the time."}
```

This question sits where language, perception and culture meet, and it is very easy to overclaim. So the first step is to be precise about what is being claimed.

## Two strengths of the same idea

**Linguistic relativity** is the idea that the language you speak influences how you think. It is often called the **Sapir-Whorf hypothesis**, a shorthand for the combined ideas of Sapir and Whorf.

It comes in two strengths:

- **Linguistic determinism** (the strong version): language limits or fixes what you can think. If you have no word for something, you cannot think it.
- **Linguistic influence** (the weak version): language nudges attention, memory or categorisation, especially when the words are available to help with a task.

The strong version fails. People without a word for a concept can still perceive it and reason about it. Infants, who have no language at all, already distinguish many categories. And speakers of a language that lacks a word can learn the concept.

```myth
Myth: Without a word for something, you cannot think about it.
Fact: People routinely have concepts with no single word for them, and infants form categories before they have any words. This is the strong version of the hypothesis, and it has not held up.
```

So the interesting question is about the weak version. How much do words nudge thinking, when, and how deeply?

## Colour: the classic test case

Colour is a good test because the physics is the same for everyone, but languages carve it up differently.

An early study found that colours with short, agreed names were easier to remember and recognise (Brown and Lenneberg 1954). Then Berlin and Kay (1969) argued that languages add colour words in a roughly fixed order, which suggested a shared biology underneath the variety.

Later work found that language still matters. Roberson and colleagues (2000) studied the Berinmo of Papua New Guinea and the Himba of Namibia, whose colour words divide the spectrum differently from English. They reported that memory and similarity judgements followed each group's own colour words. Others dispute how far this goes. A review by Regier and Kay (2009) summed up the evidence in its title: "Whorf was half right". Colour naming is shaped both by universal forces and by the particular language.

## Russian blues

The most careful colour study used the two Russian blues.

```study
{"who": "Winawer and colleagues", "year": "2007", "title": "Russian blues reveal effects of language on color discrimination. PNAS", "method": "A speeded colour-discrimination task: people chose between two blue squares as fast as they could. Sometimes the two blues fell on opposite sides of the goluboy/siniy boundary, sometimes on the same side. Some trials added a verbal task (rehearsing digits) or a spatial task.", "sample": "26 native Russian speakers and 24 native English speakers.", "result": "Russian speakers were faster when the blues crossed their boundary than when they did not. English speakers showed no such advantage. The effect was stronger for colours that looked very similar, and the verbal task removed it while the spatial task did not.", "status": "mixed", "statusNote": "An independent re-test with Russian and English speakers using the same tasks (Martinovic, Paramei and MacInnes 2020) did not find a speed advantage at the boundary. Related effects have been reported with other methods.", "href": "https://doi.org/10.1073/pnas.0701644104"}
```

The key detail is the interference. Look at what happened to the advantage when people had to rehearse digits, on trials where the two blues looked very close.

```viz bars
{"title": "Drop in the cross-boundary speed advantage under verbal interference, close colours (Winawer and colleagues 2007)", "series": ["Drop in milliseconds"], "groups": [{"label": "Russian speakers", "values": [189]}, {"label": "English speakers", "values": [15]}], "unit": " ms", "max": 200, "caption": "Figures are approximate, as reported (about 189 ms and about 15 ms). Rehearsing digits wiped out most of the Russian speakers' advantage. English speakers had little advantage to lose. A spatial task did not have this effect."}
```

Why does this matter? A verbal task keeps the language system busy. If tying up language removes the effect, the effect probably depends on the colour word being active at that moment. That points to an **online** role for words, meaning they are used live during the task, rather than a permanent change in what Russian speakers see.

```check
{"id": "interference", "q": "In the Russian blues study, the speed advantage vanished when people rehearsed digits, but not when they did a spatial task. What does that suggest?", "options": ["Russian speakers' eyes are built differently", "The advantage depends on colour words being actively used during the task", "Spatial memory is more important than language for colour"], "answer": 1, "explain": "Rehearsing digits occupies the verbal system. If that removes the effect, the colour word was probably doing the work in real time. The spatial task, which does not occupy language, left the advantage in place."}
```

## Fast and automatic effects

Two other studies suggest that some of these effects are very fast.

```study
{"who": "Thierry and colleagues", "year": "2009", "title": "Unconscious effects of language-specific terminology on preattentive color perception. PNAS", "method": "Greek speakers, whose language has separate basic terms for light and dark blue, and English speakers viewed light and dark blues in an oddball task (a repeated stimulus with occasional odd ones out) while their brain activity was recorded with EEG.", "sample": "Greek and English speakers. The sample size was not confirmed.", "result": "An automatic brain signal that detects change was larger for changes in blue than for changes in green in Greek speakers, but similar for the two colours in English speakers.", "status": "not-tested", "statusNote": "No direct replication was found.", "href": "https://doi.org/10.1073/pnas.0811155106"}
```

A second study, by Gilbert and colleagues (2006), found the colour-name effect mainly when targets appeared in the right half of the visual field. That half sends its signals to the left hemisphere, where language is mostly handled. A verbal task disrupted that pattern too. No direct replication was found for that study either.

Together, these suggest that words can have automatic, fast effects. Researchers disagree about whether that means words change perception itself or only how quickly it is used.

## Time: a famous result that did not hold

Mandarin uses vertical metaphors for time: "up" can mean earlier. Boroditsky asked whether that makes Mandarin speakers think about time more vertically than English speakers.

```study
{"who": "Boroditsky", "year": "2001", "title": "Does language shape thought? Mandarin and English speakers' conceptions of time. Cognitive Psychology", "method": "People first read statements about objects arranged horizontally or vertically, then judged true-or-false statements about time.", "sample": "Mandarin and English speakers. The sample size is not given in the research brief.", "result": "Mandarin speakers answered time questions faster after the vertical statements.", "status": "failed", "statusNote": "Chen (2007) reported four unsuccessful attempts to replicate the experiments, and found that Chinese speakers use horizontal time words more often than vertical ones. Whether any reply settles the matter was not checked.", "href": "https://doi.org/10.1006/cogp.2001.0748"}
```

This result became famous. It is a good reminder that a single striking experiment is not enough.

## Number: words as a tool

Pirahã has no words for exact quantities, not even a word for exactly "one". Two studies tested what its speakers can do with numbers.

Gordon (2004) found that Pirahã speakers could not reliably handle exact quantities above about three. Their answers for larger amounts were approximate. Then Frank and colleagues retested with similar tasks.

```study
{"who": "Frank, Everett, Fedorenko and Gibson", "year": "2008", "title": "Number as a cognitive technology: evidence from Pirahã language and cognition. Cognition", "method": "Pirahã speakers did one-to-one matching tasks, setting out objects to match a set they were shown. Some tasks kept the objects in view; others required remembering how many there had been.", "sample": "Pirahã adults. A secondary source gives about 17 participants for the matching data; this was not confirmed in the paper.", "result": "When the objects stayed in view, they matched even large numbers exactly. When they had to remember a quantity, they were inaccurate.", "status": "mixed", "statusNote": "This partly conflicts with Gordon (2004), who found poor performance above three. A later study is reported to have reproduced Gordon's results, but that report was not read directly.", "href": "https://doi.org/10.1016/j.cognition.2008.04.007"}
```

The authors' interpretation is that number words are a **cognitive technology**: a cultural tool that extends what the mind can do. You can perceive and match exact amounts without them. What the words help with is holding an exact amount in memory.

You can try a rough version on yourself. Count dots normally, then try while saying "the, the, the" out loud to keep your inner voice busy.

```viz
language-number-memory
```

## Where the evidence lands

Step back and look at the pattern across the three test cases. Colour gives small effects that often depend on words being active, and the best-known result has a mixed replication record. Time gives a famous effect that did not survive four attempts to repeat it. Number gives the strongest case, but it is about memory for exact amounts, not about perceiving quantity, and the two Pirahã studies do not fully agree with each other.

None of this supports the strong version. Nobody in these studies was unable to see a colour or to tell that two sets matched. What changes is speed, memory and the ease of certain judgements.

The current view is that language gives you labels, and active labels bias attention and memory. Lupyan and colleagues (2020) argue that language can reach even into visual perception, through **top-down feedback**: higher-level knowledge shaping lower-level processing. The effects are usually real but small, and they depend on the task.

```myth
Myth: Eskimos have hundreds of words for snow.
Fact: This claim grew through loose counting. Martin (1986) traced how it spread, and Pullum (1991) argued that the languages have about as many snow roots as English when counted evenly. Estimates range from a couple of words to roughly a dozen.
```

```myth
Myth: The Sapir-Whorf hypothesis has been disproved.
Fact: The strong version, that language fixes thought, has failed. The weak version, that language nudges some kinds of thinking, has some support, with small effects.
```

## How to judge a claim like this

You will meet headlines such as "speakers of language X think differently about Y". Three questions sort the strong claims from the weak ones.

**Which version is being claimed?** "Cannot think" is determinism, and the evidence is against it. "Are a little faster or more likely to notice" is influence, which is plausible.

**Does the effect depend on words being active?** If a verbal task removes it, as in the Russian blues study, the words are probably doing the work in the moment.

**Has someone else repeated it?** The Mandarin time result was famous before it failed to replicate. A single study, however clever, is a starting point.

```note What researchers still argue about
**How deep do the effects go?** Some results suggest words are used live during a task (verbal interference removes the effect). Others, such as the EEG findings, are read as more lasting changes in perception. Different groups interpret the same data differently.

**Which way does causation run?** Colour words and number words develop alongside culture. Does culture shape both the words and the thinking, or do the words shape the thinking? This complicates every comparison between groups.

**Is the Pirahã evidence about language or about culture and schooling?** Everett (2005) argued that cultural constraints shape the Pirahã grammar itself. Other linguists dispute that claim.
```
