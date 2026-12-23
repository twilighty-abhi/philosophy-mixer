---
title: How language is understood
minutes: 40
summary: How a stream of sound or ink becomes meaning in a fraction of a second. You will see that understanding is built word by word, uses every clue available, and runs on networks in the brain rather than two tidy "centres".
---

Read this sentence once, at your normal speed: "The old man the boats."

Most people stall at "the boats", go back, and read it again. Nothing is misspelled and the grammar is correct. Something in the way you build a sentence in your head went wrong, and you had to repair it.

Now a second puzzle. When someone talks, the sound reaching your ear is one continuous wave. There are almost no silences between the words. Yet you hear separate words, and you can usually tell "I scream" from "ice cream".

```check
{"id": "hook", "q": "If you recorded someone speaking and looked at the sound wave, where would you mostly find the silent gaps?", "options": ["Between every pair of words", "Not reliably between words: the word boundaries are largely supplied by the listener", "Only at the ends of sentences, never inside them"], "answer": 1, "explain": "Spoken words run into each other. The gaps you seem to hear are mostly built by your brain from what you know about the language. That is one reason a foreign language sounds like a fast, unbroken stream."}
```

Understanding language feels effortless, so its difficulty is invisible until it fails. This lesson looks at the moments when it fails, because they show how it works.

## Five layers at once

Linguists split language into layers. **Phonology** is the sound pattern of a language: which sounds it uses and how they combine. **Morphology** is how words are built from parts, such as "un-help-ful". **Semantics** is meaning. **Syntax** is sentence structure: who did what to whom. **Pragmatics** is use in context, such as knowing that "Can you pass the salt?" is a request, not a question about your arm.

A listener has to work through all five, often across several at once, within a few hundred milliseconds of each word arriving.

## From sound to sound categories

The sound of "ba" varies a great deal. A child, a man with a cold and a woman speaking quickly all produce different sound waves. Your brain does not treat each one as new. It maps the varied input onto a small set of stable categories called **phonemes**: the smallest sound units that change one word into another, like the difference between "bat" and "pat".

The brain also uses more than the ears. In a famous demonstration, people watched a video of a face saying one syllable while the soundtrack played another.

```study
{"who": "McGurk and MacDonald", "year": "1976", "title": "Hearing lips and seeing voices. Nature", "method": "Adults and children watched a video of a person saying one syllable while the audio played a different one, for example the sound \"ba\" dubbed over lips saying \"ga\".", "sample": "Adults and children. The exact sample size and response rates could not be confirmed, so they are not given here.", "result": "Many people reported hearing a third sound, such as \"da\", which was neither what the lips showed nor what the audio played. Vision and hearing had been fused into one percept.", "status": "replicated", "statusNote": "The illusion has been reproduced in many labs. But how strongly people experience it varies a lot between individuals and between stimuli, and the original video no longer exists, so later studies used different materials.", "href": "https://doi.org/10.1038/264746a0"}
```

This is the **McGurk effect**. It does not show that lips beat ears. It shows that the brain combines the two into a single best guess.

```myth
Myth: The McGurk effect shows that lip-reading is more reliable than hearing.
Fact: People often hear a sound that matches neither the lips nor the audio. The point is that the two senses are merged, not that one of them wins.
```

## Words arrive in pieces, and you guess early

You do not wait for a word to finish before recognising it. According to **cohort models** of word recognition, as soon as the first sounds arrive, every word that begins with those sounds becomes briefly active in your mind. As more sound arrives, candidates that no longer fit drop out. When only one is left, you have recognised the word, often before the speaker has finished saying it.

William Marslen-Wilson timed how fast people recognised spoken words and compared it with each word's **uniqueness point**: the moment in the word where it stops matching any other word. Recognition came close to that point, which is what you would expect if many candidates are tested in parallel and pruned (Marslen-Wilson 1987). Later models kept this basic idea, although no single replication report was found for that paper.

Try a toy version. Letters stand in for sounds.

```viz
language-cohort-recognition
```

## Sentences are built as you go

Recognising words is not enough. You also need structure. **Parsing** means assigning a grammatical structure to the words, which is how you work out who did what to whom. You do it on the fly, word by word, not after the sentence ends.

That creates a risk. Many sentences are temporarily ambiguous. Your parser makes a choice, and if the choice was wrong, you have to back up. A **garden-path sentence** is one that leads you up the garden path: it tempts you into a structure that later turns out to be wrong. "The horse raced past the barn fell" is the classic example. It means "the horse that was raced past the barn fell", but most readers take "raced" as the main verb and are stuck when "fell" arrives.

```study
{"who": "Frazier and Rayner", "year": "1982", "title": "Making and correcting errors during sentence comprehension. Cognitive Psychology", "method": "People read temporarily ambiguous sentences while an eye tracker recorded where and how long their eyes rested on each word.", "sample": "Adult readers. The sample size is not given in the research brief.", "result": "Readers first chose the structurally simplest analysis. When that turned out to be wrong, they showed longer fixations and looked back to earlier words: the eye movements of a reader repairing a sentence.", "status": "replicated", "statusNote": "The slowdown-and-repair pattern has been found again and again. The explanation, that readers always pick the simplest structure first, is still argued over.", "href": "https://doi.org/10.1016/0010-0285(82)90008-1"}
```

You can feel this for yourself. The tool below shows a sentence one word at a time and times how long you spend on each word. This is a simple version of **self-paced reading**, a method researchers use alongside eye tracking.

```viz
language-garden-path-reader
```

```check
{"id": "garden", "q": "Why do readers slow down at \"fell\" in \"The horse raced past the barn fell\"?", "options": ["\"Fell\" is a rare word", "The sentence is ungrammatical", "The structure they built for the first words turns out to be wrong and has to be rebuilt"], "answer": 2, "explain": "The sentence is grammatical and the words are common. The slowdown comes from repair: \"raced\" was taken as the main verb, and \"fell\" only fits if that choice is undone."}
```

## Context acts immediately

For a long time, one influential idea was that the brain handles grammar first and meaning later, in separate stages. A clever method challenged that.

In the **visual-world method**, people wear an eye tracker while they look at real objects on a table and follow spoken instructions about them. Because the eyes go to whatever you are thinking about, researchers can see understanding unfold moment by moment.

```study
{"who": "Tanenhaus and colleagues", "year": "1995", "title": "Integration of visual and linguistic information in spoken language comprehension. Science", "method": "Listeners followed spoken instructions about real objects while their eye movements were recorded. Some instructions were temporarily ambiguous, and the scene was varied.", "sample": "The sample size could not be confirmed.", "result": "Listeners' eyes moved to the likely object before the sentence had finished. What was on the table changed how an ambiguous phrase was understood, very early in the sentence.", "status": "replicated", "statusNote": "The finding has been built on by a large body of visual-world studies, though there has been no formal replication project of this exact experiment.", "href": "https://doi.org/10.1126/science.7777863"}
```

If the scene can change how you parse grammar almost instantly, then grammar and meaning are not handled in a strict "syntax first, meaning later" order. The evidence points to **interactive processing**: every useful source of information, including sound, grammar, meaning and what you can see, gets used as soon as it is available.

```myth
Myth: Reading means decoding each word, then combining the words at the end.
Fact: Readers and listeners build structure and meaning as each word arrives, use context straight away, and revise when they guess wrong.
```

## How much do we predict?

If comprehension uses context so fast, perhaps it goes further and predicts what comes next. Many researchers think it does. The strongest version of the claim says the brain pre-activates the exact upcoming word, including its sound.

That strong version was put to a large test. A 2005 EEG study (DeLong, Urbach and Kutas) had reported that brain responses to "a" versus "an" changed depending on whether the noun that would follow was expected, as if people had predicted the noun's first sound.

```study
{"who": "Nieuwland and colleagues", "year": "2018", "title": "Large-scale replication study reveals a limit on probabilistic prediction in language comprehension. eLife", "method": "A pre-registered, direct replication of DeLong, Urbach and Kutas (2005), run in nine laboratories, recording brain activity (EEG) while people read sentences.", "sample": "334 participants across 9 labs.", "result": "The brain response to the noun scaled with how predictable the noun was: that part replicated. The effect on \"a\" versus \"an\", which would show prediction of the specific word, did not. Any such effect appears far smaller than first reported.", "status": "mixed", "statusNote": "This study is itself the replication. One half of the original finding held up, and the half that supported strong word-form prediction did not.", "href": "https://doi.org/10.7554/eLife.33468"}
```

So the safest conclusion is that context makes expected words easier to process, and the claim that the brain routinely predicts specific word forms is weaker than it once seemed.

## Where language lives in the brain

The textbook picture has two regions in the left hemisphere. **Broca's area**, in the frontal lobe, handles producing speech. **Wernicke's area**, in the temporal lobe, handles understanding it.

That sketch gets something right: for most people language depends heavily on the left hemisphere. But current models describe networks, not centres. **Dual-stream models** (Hickok and Poeppel 2007) propose a **ventral stream** that maps sound to meaning and a **dorsal stream** that maps sound to the movements needed to say it. Bundles of white-matter fibres link frontal and temporal regions (Friederici 2011). Damage to these networks produces patterns of difficulty, not a clean loss of a "speech centre".

```myth
Myth: Broca's area is the speech-production centre and Wernicke's area is the comprehension centre.
Fact: That is a useful first sketch but too simple. Language relies on distributed, mostly left-sided networks, and Broca's area also contributes to other functions.
```

## Putting it together

Understanding a sentence is a fast, layered guessing game. Sounds are sorted into categories with help from your eyes. Words are recognised from their first few sounds. Structure is built word by word, and sometimes rebuilt. Context is used the moment it arrives. Garden-path sentences and the McGurk effect are not curiosities. They are the seams where you can see the process working.

```note What researchers still argue about
**Modular or interactive?** One camp holds that syntax is handled in a separate first stage. The other holds that all sources of information interact at once. Visual-world data favour interaction, but defenders of two-stage models offer other readings of those results.

**How strong is prediction?** Some theorists treat prediction as the core of comprehension. The nine-lab replication found that the noun-level effect held but the article-level evidence for predicting specific word forms did not.

**Where is syntax in the brain?** Whether some regions are dedicated to grammar, or whether grammar emerges from general-purpose networks, is unresolved.
```
