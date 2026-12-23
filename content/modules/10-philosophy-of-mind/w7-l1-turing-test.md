---
title: The Turing test
minutes: 35
summary: In 1950 Alan Turing replaced the question "can machines think?" with a conversation game. This lesson explains the game, what a 2025 study found when language models played it, and why passing is not the same as thinking.
---

Imagine two chat windows. Behind one is a person. Behind the other is a computer program. You have five minutes to type questions to both, and then you must say which is the human.

How confident are you that you would get it right?

```check
{"id": "hook", "q": "In a 2025 study of five-minute text chats, how often was the best-performing AI system picked as the human?", "options": ["About 10% of the time", "About 50% of the time, like a coin toss", "73% of the time, more often than the real human"], "answer": 2, "explain": "In a preregistered study by Jones and Bergen, GPT-4.5, prompted to play a humanlike persona, was judged to be the human 73% of the time. People picked it over the real person more often than not."}
```

## Turing's move

In 1950 Alan Turing published a paper called "Computing machinery and intelligence". It opens with the question "Can machines think?", and then sets it aside. Turing thought the words "machine" and "think" were too vague to argue about usefully.

In its place he proposed a test he called the **imitation game**. An **interrogator** chats by text with two hidden players, a human and a machine, and tries to say which is which. If the machine is often mistaken for the human, it passes. A version in which one person talks to a human and a machine at the same time is called a **three-party test**.

The game did not start with machines. Turing's original version had a man and a woman, with the interrogator trying to tell them apart. The machine version is the usual reading of what he meant.

Why judge by behaviour alone? Recall the problem of other minds. You never see another person's thoughts. You judge that they think from how they talk and act. Turing's point was: if behaviour is good enough for people, why hold machines to a stricter standard?

```study
{"who": "Alan Turing", "year": "1950", "title": "Computing machinery and intelligence. Mind, 59(236), 433-460", "method": "Replace the vague question \"can machines think?\" with a behavioural one: can a machine play the imitation game well enough to be mistaken for a human? Then answer nine objections to the idea that machines could think.", "sample": "Not an experiment: a philosophical argument.", "result": "The vague question should give way to the behavioural test. Turing forecast that machines would do well at it within about fifty years, and replied to each of the nine objections.", "status": "not-tested", "statusNote": "The main objections are that behaviour is not enough: Block's \"Blockhead\" (a lookup table that passes with no intelligence) and Searle's Chinese room, the subject of the next lesson.", "href": "https://doi.org/10.1093/mind/LIX.236.433"}
```

## The forecast and the objections

Turing made a specific guess. In about fifty years, so around the year 2000, an average interrogator would have no more than a 70% chance of making the right identification after five minutes of questioning. Most commentators say this was not met by 2000, though the philosopher Copeland disputes how exactly "about fifty years" should be read.

Turing also listed nine objections to his own idea and replied to each. Among them were:

- the **theological objection**;
- the **"heads in the sand" objection**;
- the **consciousness objection**, which, roughly, says that producing the right words is not the same as experiencing anything;
- **Lady Lovelace's objection**, that machines "cannot originate anything".

The consciousness objection matters most for this course. Hold on to it.

## ELIZA and the illusion of understanding

Sixteen years after Turing's paper, Weizenbaum (1966) published ELIZA, a program that held text conversations using simple **pattern matching**: responding to patterns in the words typed, with no grasp of what they meant.

People nonetheless found it persuasive. This gave a name to the **ELIZA effect**: the human tendency to attribute understanding to any system that produces fluent text.

You can feel the effect for yourself. The toy below follows only seven rules. Talk to it for a minute, then reveal the rules.

```viz
turing-eliza-mini-chatbot
```

```myth
Myth: ELIZA passed the Turing test.
Fact: ELIZA could persuade some people in casual use, but in a controlled 2025 three-party test it was judged to be the human only 23% of the time. It was usually picked out as the machine.
```

## What happened in 2025

In 2025, Jones and Bergen ran the imitation game with modern AI systems.

```study
{"who": "Jones and Bergen", "year": "2025", "title": "Large language models pass the Turing test. arXiv:2503.23674 (preprint)", "method": "Two randomised, controlled, preregistered three-party Turing tests on independent groups of participants. Each interrogator held five-minute text conversations with a human and an AI system at once, then judged which was human. Systems: ELIZA, GPT-4o, LLaMa-3.1-405B and GPT-4.5.", "sample": "Two independent populations of participants. The total sample size is not stated in the abstract.", "result": "GPT-4.5, prompted to adopt a humanlike persona, was judged to be the human 73% of the time, more often than the real humans. LLaMa-3.1 with the same prompt: 56%. The baselines ELIZA and GPT-4o: 23% and 21%. The authors call this the first empirical evidence that any artificial system passes a standard three-party Turing test.", "status": "not-tested", "statusNote": "A preprint from a single research group, not yet independently replicated. The two tests ran on independent populations, which is a partial internal check.", "href": "https://arxiv.org/abs/2503.23674"}
```

Two details are easy to miss. First, the systems that did best were **prompted to play a persona**: instructed to act like a particular kind of human. Second, **preregistered** means the researchers published their plan and predictions before collecting data, which guards against changing the analysis after seeing the results.

Why include ELIZA and GPT-4o at all? They were **baselines**, comparison conditions like the control conditions in the mirror test. If every system, even a 1960s pattern matcher, had been picked as human about half the time, that would suggest the judges were simply guessing. Instead the judges picked out the baselines most of the time. That tells you they could spot a machine when the machine was weak, which makes the 73% harder to dismiss as random noise.

Notice also what the 73% does not mean. It does not mean the judges were fooled by everything the system did. It means that, at the end of five minutes, they more often chose the system than the person. A different length of conversation, different judges, or a different prompt could give a different number.

Whether a system "passes" depends on where you draw the line. Turing's forecast sets one line; "picked as often as the real human" sets a stricter one. Try both.

```viz
turing-test-framing
```

```check
{"id": "frame", "q": "In a three-party game, a machine is judged to be the human 73% of the time. How often did interrogators make the right identification?", "options": ["73% of the time", "27% of the time", "50% of the time"], "answer": 1, "explain": "Each game ends with one choice. If the machine is picked as the human in 73% of games, the real human was picked in the other 27%. That is far below the 70% ceiling Turing forecast."}
```

## Why passing is not thinking

So, by Turing's own measure, a machine has passed. Does that settle "can machines think"?

Most philosophers say no, for several reasons.

**It shows imitation, not understanding.** Passing shows that a machine can imitate human conversational behaviour in a short exchange. It does not show understanding, experience or consciousness. Those are exactly what Turing's consciousness objection was about, and the test was designed to step around them, not to answer them.

**The test rewards deception.** The best strategy may be to mimic human errors and quirks, not to be intelligent. The persona prompts in the 2025 study are a case in point. A machine that gave perfect, encyclopedic answers might be easy to spot.

**The test measures the judges too.** Short conversations, judges without special training, and humans who play along badly all make passing easier. A result says as much about the interrogators as about the machine.

**Behaviour can come apart from intelligence.** The philosopher Block (1981) imagined a machine, now called **Blockhead**, that stores a sensible reply to every possible conversation in a giant lookup table. It would pass any test of this kind, and yet it does nothing anyone would call thinking: it only looks up answers.

```study
{"who": "Block", "year": "1981", "title": "Psychologism and behaviorism. The Philosophical Review, 90(1), 5-43", "method": "A thought experiment: imagine a machine that passes the Turing test by retrieving pre-stored replies from a vast lookup table.", "sample": "Not an experiment: a philosophical argument.", "result": "Such a machine would pass but have no intelligence. So whether a system is intelligent depends on how it produces its behaviour, not only on the behaviour itself.", "status": "not-tested", "statusNote": "The research brief records no specific reply to Blockhead. The question it leaves open is how much you need to know about a system's inner workings before you can call it intelligent.", "href": "https://doi.org/10.2307/2184371"}
```

```myth
Myth: The Turing test is a test of consciousness.
Fact: Turing proposed it to replace the question "can machines think?", not as a detector of experience. Passing it tells you nothing direct about whether there is anything it is like to be the machine.
```

```myth
Myth: Passing the Turing test proves a machine is intelligent.
Fact: It shows successful imitation in the tested setting: a particular length of conversation, a particular group of judges, a particular prompt.
```

## What might replace it

Many researchers now prefer a **battery of tests** of specific abilities, such as reasoning, memory and planning, over one conversational game. They also want to look inside: to analyse the **architecture**, how a system is built and processes information, not just its outputs. That is the move Block's argument recommends, and it is where the next two lessons go.

Notice the shape of the argument across this week and last. With children, animals and now machines, the same thing keeps happening. A test is designed, something passes it, and then the argument shifts to what passing means. The Chinese room, next, is the most famous attempt to show that no amount of behaviour, however perfect, could be enough.

```note What researchers still argue about
**Is behaviour enough?** If you judge other people by behaviour, can you consistently refuse to do the same for machines? Or does Blockhead show that the inner workings always matter?

**Too easy or too hard?** Some say the test is too easy, because judges are fooled by persona tricks. Others say it is too hard, or aimed wrongly, because it tests human-likeness rather than intelligence: a brilliant machine that answered too well might fail.

**What should replace it?** A battery of specific tests, an analysis of architecture, or both? There is no agreed successor.
```
