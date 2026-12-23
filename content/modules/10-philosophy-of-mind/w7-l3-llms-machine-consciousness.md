---
title: Could a language model be conscious?
minutes: 45
summary: Chatbots can talk fluently about feelings, but is there anything it is like to be one? This lesson separates intelligence, understanding and consciousness, explains the "stochastic parrots" critique and the indicator-properties approach, and reports what leading researchers conclude and how uncertain they are.
---

A chatbot types: "I feel sad when you leave."

Should that sentence count as evidence of anything? Before you answer, ask yourself a sharper question: what would a system trained on human writing say *whether or not* it felt anything?

```check
{"id": "hook", "q": "A language model trained on vast amounts of human text says \"I feel sad.\" Why is that weak evidence that it feels sad?", "options": ["Because language models never produce sentences about feelings", "Because human text is full of talk about feelings, so the system would be expected to produce such talk fluently whether or not it feels anything", "Because sadness cannot be put into words"], "answer": 1, "explain": "The sentence is exactly what its training would predict either way. Evidence that is expected whatever the truth cannot tell the two possibilities apart."}
```

## Three questions, not one

People often ask "is AI conscious?" as if it were the same as "is AI smart?" It is not. Keep three questions apart:

- **Intelligence**: can the system solve problems?
- **Understanding**: do its states mean something *to it*, or only to us? This is the Chinese room's question from the last lesson.
- **Consciousness**: is there something it is like to be the system? This is Nagel's phrase from week 2, and it is the question of this lesson.

A system could have the first without the second or third. A calculator solves problems. Nobody thinks it understands numbers or feels anything while adding them.

```myth
Myth: If a system is intelligent enough, it must be conscious.
Fact: Intelligence, understanding and consciousness are different questions. A system could show problem-solving ability with no understanding or experience, so evidence for one is not evidence for the others.
```

## Two ways to be wrong

There are two errors to guard against, and they pull in opposite directions.

The first is being fooled. **Language models**, the systems behind modern chatbots, are trained on enormous amounts of human text, which is full of talk about feelings. So they can produce such talk fluently. That makes their **self-reports**, statements about their own inner states, weak evidence. This is the ELIZA effect from lesson 1 on a much larger scale.

The second error is the opposite: dismissing a system that does have some form of experience. You met this pair of errors with animals in week 6, as over-attribution and under-attribution. It returns here.

```myth
Myth: If it says it is conscious, it is.
Fact: Fluent talk about feelings is what training on human text predicts, whether or not anything is felt. A self-report alone cannot settle the question.
```

## The "stochastic parrots" critique

In 2021, the researchers Bender, Gebru, McMillan-Major and Shmitchell published a position paper on large language models. They likened a language model to a system that stitches together sequences of linguistic forms based on probabilities, without reference to meaning. Their phrase for this was a **stochastic parrot**. "Stochastic" means governed by probability.

```study
{"who": "Bender, Gebru, McMillan-Major and Shmitchell", "year": "2021", "title": "On the dangers of stochastic parrots: can language models be too big? Proceedings of FAccT 2021", "method": "A position paper on the risks of ever-larger language models.", "sample": "Not an experiment: a position paper.", "result": "A language model stitches together linguistic forms by probability, without reference to meaning. The authors emphasise social and environmental risks and warn against reading minds into text generators.", "status": "not-tested", "statusNote": "Critics reply that larger models display capabilities that \"parroting\" does not capture. How best to describe what goes on inside these systems is still open.", "href": "https://doi.org/10.1145/3442188.3445922"}
```

Notice that this is an argument about *understanding* as much as consciousness, and it echoes Searle: forms without meaning, syntax without semantics.

```myth
Myth: If it is only statistics, it cannot possibly understand.
Fact: Human brains also compute. Whether statistical processing can amount to understanding is argued, not obvious, and the parrot description itself is disputed.
```

## Why not use the Turing test?

You might think the Turing test already answers this. In lesson 1 you saw that one system, prompted to play a humanlike persona, was judged to be the human 73% of the time in five-minute chats (Jones and Bergen 2025). Does that count?

Not for consciousness. The Turing test measures conversational behaviour, and the whole problem here is that the behaviour is what training on human text would produce either way. A system that has learned how people talk about feelings will talk about feelings convincingly. That makes a pass impressive as imitation and nearly silent about experience. Blockhead made the same point: identical behaviour can come from very different insides. So the researchers below look inside instead.

## The indicator-properties approach

If you cannot trust what a system says about itself, what else can you do? In 2023 a group of 19 researchers, with Butlin as first author, proposed an answer. The authors include Butlin, Long, Bengio, Birch, Fleming, Frith, Mudrik and Schwitzgebel.

Their idea: do not ask the system. Instead:

1. Take the leading scientific theories of consciousness, the ones from week 3.
2. From each theory, work out a list of **indicator properties**: architectural or functional features that, according to that theory, go with consciousness.
3. Check whether a given system has them.

Here are examples of indicators the brief describes, by theory:

- **Global workspace theory**: a limited-capacity workspace, with its contents broadcast to many modules.
- **Higher-order theories**: metacognitive monitoring that tells reliable perception apart from noise.
- **Predictive processing**: a model that predicts its own sensory input.
- **Attention schema theory**: a model of its own attention.
- **Recurrent processing** appears on the list too, and **embodiment and agency** are also considered.

The approach rests on an assumption the authors state openly: **computational functionalism**, the view that consciousness depends on the right kind of computation, not on what the system is made of. That is functionalism from week 1, applied to machines. It is a contested assumption, and if it is false the whole checklist loses its force.

Try it on three imaginary systems.

```viz
machine-consciousness-indicator-checklist
```

```study
{"who": "Butlin and colleagues (19 authors)", "year": "2023", "title": "Consciousness in artificial intelligence: insights from the science of consciousness. arXiv:2308.08708 (preprint)", "method": "Derive indicator properties from scientific theories of consciousness (recurrent processing, global workspace, higher-order, predictive processing, attention schema), then assess existing AI systems against them.", "sample": "Not an experiment: a theory-based assessment of AI systems, assuming computational functionalism.", "result": "Their abstract concludes that no current AI systems are conscious, but that there are no obvious technical barriers to building AI systems that satisfy these indicators.", "status": "not-tested", "statusNote": "A conceptual framework, widely discussed but not tested empirically. The main objection is its starting assumption: if computational functionalism is false, as some theories hold, the indicators may not track consciousness at all.", "href": "https://arxiv.org/abs/2308.08708"}
```

Read that conclusion carefully, in their terms. It is a judgement about the systems that existed when they wrote, made through one set of theories and one assumption. And its second half points forward: on their analysis, nothing obvious stands in the way of building systems that tick many of the boxes.

```check
{"id": "indicators", "q": "Butlin and colleagues judge AI systems mainly by:", "options": ["Asking the systems whether they are conscious", "Checking for architectural and functional features derived from scientific theories of consciousness", "Running Turing tests with expert judges"], "answer": 1, "explain": "They set aside self-reports and behaviour tests, and instead derive indicator properties from theories such as global workspace and higher-order theories, then check whether a system has them."}
```

## One philosopher's estimate

David Chalmers, whose "hard problem" you met in week 2, asked the question directly in 2023, in a paper titled "Could a large language model be conscious?" He weighed reasons for and against.

```study
{"who": "David Chalmers", "year": "2023", "title": "Could a large language model be conscious? arXiv:2303.07103 (also in Boston Review, 9 August 2023)", "method": "Lists and weighs reasons for and against consciousness in large language models, arguing for an evidence-based assessment.", "sample": "Not an experiment: a philosophical argument.", "result": "It is \"somewhat unlikely\" that current large language models are conscious, because they lack features such as recurrent processing, a global workspace and unified agency. But we should take seriously the possibility that successors may be conscious in the not-too-distant future.", "status": "not-tested", "statusNote": "One expert's estimate, not a finding. It depends on which theories of consciousness are right, and a theory such as IIT, which implies that conventional digital computers have little consciousness, would read the future differently.", "href": "https://arxiv.org/abs/2303.07103"}
```

Notice the shape of this answer. It is a probability, not a verdict. "Somewhat unlikely" leaves real room, and the second half is a warning about the near future, not a reassurance.

## Why the theories disagree

The answer you get depends heavily on which theory you start from. **Integrated information theory** (IIT), from week 3, implies that conventional digital computers have little consciousness whatever software they run. On that view no program, however clever, makes an ordinary computer conscious. Functionalist theories, by contrast, could allow it.

So the question "could a language model be conscious?" is downstream of questions you have been working on all module: whether functionalism is true (week 1), and which scientific theory is right (week 3). Those are not settled, which is why this one is not settled either.

```myth
Myth: Experts agree that language models are not conscious.
Fact: Most are sceptical about current models, but there is no consensus. Opinion about future systems, and about which theory of consciousness is right, is divided.
```

## Why it matters

If AI systems could suffer, creating and deleting them would carry moral weight. Birch's precautionary framework from week 6 extends to this case: a realistic possibility of sentience should not be ignored just because it is uncertain. Policy discussions are under way, but there is no consensus on what to do.

The careful position, then, is not "yes" or "no". It is to keep the three questions apart, to distrust self-reports, to look at how a system is built, and to say clearly how uncertain the answer is.

```note What researchers still argue about
**Is computational functionalism true?** If consciousness depends only on the right computation, machines could have it. If not, the indicator approach may be measuring the wrong thing.

**Does the substrate matter?** Is there something about biology, or about the causal structure of hardware, that computation alone cannot supply?

**Acting under uncertainty.** How should people and governments act when they cannot know whether an AI system can feel?
```
