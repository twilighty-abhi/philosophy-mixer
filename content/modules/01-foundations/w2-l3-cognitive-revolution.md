---
title: The cognitive revolution
minutes: 40
summary: In the 1950s psychology turned back to the inside of the mind, this time treating it as a system that handles information. This lesson explains that shift, measures your own short-term memory, and asks whether "revolution" is the right word for what happened.
---

Here is a ten-digit phone number: 4 1 5 8 2 7 3 9 0 6. Look away and try to say it back.

Most people cannot do it reliably as a string of ten separate digits. But many people can do it as 415, 827, 3906: three groups instead of ten items. Nothing about the number changed. Only the way you packaged it.

```check
{"id": "hook", "q": "Why does grouping the digits help?", "options": ["Grouping slows the digits down", "Your short-term memory has a limited number of slots, and a group can fill one slot instead of three", "Grouped digits are easier to see"], "answer": 1, "explain": "The limit seems to be on the number of units you hold, not the number of digits. Packaging digits into larger units, called chunking, lets the same capacity carry more."}
```

That small fact is one of the founding observations of a new way of doing psychology. To see why it mattered, you need to remember what came before.

## Why the 1950s?

For decades, the behaviourists you met in the last lesson had kept talk of inner mental states out of scientific psychology. Introspection had failed, so the safe route was to measure behaviour only.

By the 1950s that was changing. Tolman's experiments suggested rats form **cognitive maps**: inner representations of space. Chomsky's 1959 critique of Skinner argued that language involves rules and structures that cannot come from reinforcement alone.

At the same time, whole new fields were appearing. Miller, one of the people at the centre of the change, later described **cognitive science** as a child of the 1950s, a time when psychology, anthropology and linguistics were redefining themselves and computer science and neuroscience were coming into existence. He also wrote that psychology had to free itself from behaviourism before it could take part.

What these developments offered was a way to talk about what goes on inside the mind with precision, without going back to introspection.

## The information-processing metaphor

The new approach treated the mind as a system that **takes in, stores, transforms and puts out information**, a little like a computer. This is the **information-processing metaphor**.

It encouraged a particular style of theory: boxes and arrows. Information comes in through the senses, passes through attention, is held briefly in a short-term store, and some of it reaches a long-term store. Each box is a claim you can test, usually by measuring reaction times and errors. Notice that these are still measures of behaviour. What changed was what the measurements were taken to be *about*.

You have already met the oldest tool for this. Donders's subtraction method, from week 1, treats a task as a chain of stages and times each one. Information-processing models invite the same kind of reasoning: if a model says a task needs an extra step, the task should take longer or produce different errors.

The metaphor is a tool, not a claim that brains are computers.

```myth
Myth: The cognitive revolution showed that the mind is a computer.
Fact: The computer was a metaphor that helped people build testable models. Brains are slow, parallel and noisy, and are shaped by emotion and the body in ways computers are not.
```

## Miller and the magical number seven

The most famous paper of this period was Miller's "The magical number seven, plus or minus two", published in 1956. He had first given it as a talk in Philadelphia on 15 April 1955.

```study
{"who": "Miller", "year": "1956", "title": "The magical number seven, plus or minus two: Some limits on our capacity for processing information", "method": "A review that brought together results from many tasks: judging the pitch, loudness or taste of stimuli, counting briefly shown dots, and repeating back lists of digits, letters and words.", "sample": "A review of many earlier experiments; no single sample.", "result": "Across very different tasks, people seemed to handle about seven items at a time. Grouping items into meaningful units (chunking) lets people handle more.", "status": "mixed", "statusNote": "The principle of limited capacity and chunking holds up. The specific number has been revised downward, toward about four chunks (Cowan 2001).", "href": "https://psychclassics.yorku.ca/Miller/"}
```

What made the paper striking was how different the tasks were. In **absolute judgement** tasks, people identify a single stimulus on its own, such as a tone's pitch, without anything to compare it with. Miller expressed their limits in **bits**, the unit of information theory, and found capacities of only about 1.9 to 2.5 bits for pitch, loudness and taste. Judging how many dots had been briefly shown hit a limit at about seven. Memory span for digits, letters and words showed a similar ceiling. Miller noticed the same small number turning up again and again, in tasks that had nothing obvious in common, and asked whether it pointed to a single underlying limit.

Two ideas came out of the paper and both have lasted. First, short-term memory has a **limited capacity**. Second, **chunking** (grouping items into meaningful units) lets that limited capacity hold more. A chunk can be one digit, or a three-digit area code, or a whole familiar word.

Try it on yourself. First do the run with digits one at a time. Then do the run with digits in groups of three, and compare.

```viz
digit-span-chunking
```

If grouping helped you, you have reproduced the core of Miller's point. If it did not, that is also informative. A chunk is a *meaningful* unit, and three random digits may not feel like one thing to you.

## Seven, or four?

The number seven became famous, but it did not survive unchanged.

```study
{"who": "Cowan", "year": "2001", "title": "The magical number 4 in short-term memory: A reconsideration of mental storage capacity", "method": "A target article reviewing many studies, published with commentary from other researchers.", "sample": "A review; no single sample.", "result": "When chunking and rehearsal are controlled, short-term memory holds about three to five chunks. Cowan described Miller's seven as a rough estimate and partly a rhetorical device.", "status": "mixed", "statusNote": "The classic number is revised downward: Cowan's review puts the limit at about 3 to 5 chunks when rehearsal and chunking are controlled, and Miller himself called seven a rough estimate. The idea of a limited capacity holds.", "href": "https://doi.org/10.1017/S0140525X01003922"}
```

Why would the number drop? Because in a simple digit-span test, like the one above, you can quietly repeat the digits to yourself (**rehearsal**) and group them without meaning to. Both stretch your span. Strip those strategies away and what remains is smaller.

```check
{"id": "cowan", "q": "Your digit span in the exercise was 7. Does that contradict Cowan's estimate of about four chunks?", "options": ["Yes, it shows Cowan was wrong", "Not necessarily: you could rehearse and chunk during the test, which Cowan's estimate controls for", "Yes, it shows Miller was exactly right"], "answer": 1, "explain": "Cowan's figure applies when chunking and rehearsal are controlled. An ordinary span test allows both, so a span of seven digits is compatible with about four chunks."}
```

```myth
Myth: Miller proved that memory holds exactly seven items.
Fact: He reported about seven across very different tasks and used the number partly for effect. Later work puts the core limit nearer four chunks, and what counts as an item depends on chunking.
```

## Other landmarks

Two more works helped define the field.

```study
{"who": "Tolman", "year": "1948", "title": "Cognitive maps in rats and men", "method": "Argued from maze experiments with rats.", "sample": "Laboratory rats; numbers not given in the sources checked for this course.", "result": "Proposed that animals form spatial representations of their surroundings, not only chains of stimulus and response.", "status": "not-tested", "statusNote": "How well the specific maze findings have been replicated was not checked for this course.", "href": "https://doi.org/10.1037/h0061626"}
```

In 1967 Ulric Neisser published *Cognitive Psychology*, which OpenStax describes as the first cognitive psychology textbook. It organised the new field for teaching.

Here is how these pieces sit in time. Switch on the fuller picture to see two dates that are really about how the story is told.

```viz psych-history-timeline
{"title": "The cognitive turn, spread over decades", "tracks": ["cognitive"], "from": 1930, "to": 2005, "start": "miller", "caption": "Click through the events. The hollow dots under the fuller picture mark a remembered birthday (1956) and a historian's challenge to the whole idea of a revolution (1992)."}
```

## Was it really a revolution?

Miller himself later recalled a specific day as the birth of cognitive science: 11 September 1956, the second day of a symposium on information theory at MIT. That is a vivid memory, and also a good example of a retrospective origin date, just like Wundt's 1879.

Leahey (1992) is one critic of the word "revolution". His title calls the revolutions of American psychology "mythical". His argument is usually summarised like this: much of mainstream psychology before the 1950s already used mental concepts, and behaviourism was never as dominant or as uniform as the textbook story says.

Others defend the word, because the vocabulary and methods of the field really did change. A fair summary is that there was a major shift in emphasis and methods, spread over several decades, not a single moment of overthrow. That is the same lesson as Wundt's 1879 and Freud's influence: the tidy story is a useful handle, and the real history is slower and more tangled.

```myth
Myth: Behaviourism was simply thrown out.
Fact: Its methods (careful control and objective measurement) and its learning principles stayed central. Cognitive psychology still measures behaviour; it just interprets the measurements as evidence about inner processes.
```

## What came next

The shift fed into **cognitive science**, which joins psychology with linguistics, computer science, philosophy and neuroscience. Adding brain measures gave **cognitive neuroscience**. Later critics argued the information-processing picture left out the body, emotion and culture, and developed approaches called **embodied** and **situated cognition**. Modules 3 and 4 build on all of these.

```note What researchers still argue about
**What is the best model of thinking?** Symbol processing, neural networks, probabilistic (Bayesian) inference and embodied interaction each have champions. Module 4 compares them.

**Slots or a resource?** Is short-term memory a small number of slots, or a pool of resource that can be spread thinly over more items? Module 3 returns to this.

**Was it a revolution in the strict sense?** Whether the cognitive turn counts as a scientific revolution in the philosopher Kuhn's sense is still argued (module 11 returns to the philosophy of science).
```
