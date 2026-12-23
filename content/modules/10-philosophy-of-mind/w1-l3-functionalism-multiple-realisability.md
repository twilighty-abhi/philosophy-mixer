---
title: Functionalism and multiple realisability
minutes: 40
summary: Functionalism says a mind is defined by what it does, not what it is made of. This lesson explains why that idea replaced the identity theory, why it suits cognitive science and AI, and the thought experiments that suggest it leaves experience out.
---

An octopus, a human and perhaps, one day, a silicon machine might all be in pain.

Their bodies share almost nothing. The octopus's nervous system is built very differently from yours, and the machine has no neurons at all. Yet when each is damaged, each might recoil, try to protect the injury and avoid whatever caused it.

Last lesson's identity theory said pain *is* a particular kind of brain state. Hold that thought and try this.

```check
{"id": "hook", "q": "Suppose pain is identical to one kind of human brain state, and an octopus's brain has nothing of that kind. What follows?", "options": ["The octopus feels pain, just differently", "On that view, the octopus cannot feel pain", "The octopus must have a human brain state hidden somewhere"], "answer": 1, "explain": "If pain just is that one kind of human brain state, anything without that state is not in pain. Many people find that conclusion hard to accept, and that discomfort is the starting point of this lesson."}
```

## Defined by what it does

**Functionalism** says that what makes something a mental state is not what it is made of but what it does: its **causal role**.

On this view, pain is whatever state is typically caused by bodily damage, produces a desire for it to stop, and leads to wincing, avoiding and complaining. Any state that plays that role, in any creature or machine, counts as pain.

A helpful comparison is a mousetrap. A mousetrap is defined by its job. It can be made of wood, metal or plastic, with springs or glue. Ask "what is a mousetrap made of?" and there is no single answer. Ask "what does a mousetrap do?" and there is.

Functionalists think minds are like that. The brain is the hardware; the mind is something like the software, the pattern of what the hardware does.

Notice what this does to the question "what is pain?". The identity theorist answers with a brain state: pain is *this* kind of neural activity. The functionalist answers with a job description: pain is *whatever does this job*. In you, the job is done by your brain. In an octopus, it might be done by something quite different. Both count as pain because both do the job.

The job description has three parts: what typically causes the state (damage), what other mental states it leads to (wanting it to stop), and what behaviour it produces (wincing, avoiding, complaining). Fill in all three and, for the functionalist, you have said everything there is to say about what pain is.

```myth
Myth: Functionalism says the mind is a computer.
Fact: Functionalism says mental states are defined by their causal roles. A computer is one example of how such roles might be realised, but the view does not require that minds are computers.
```

## One role, many realisers

**Multiple realisability** is the idea that the same mental state could be realised (physically carried out) by very different physical systems: a human brain, an octopus's nervous system, perhaps an alien's or a machine's.

Think of a clock. A clock is anything that keeps and shows the time. Gears and springs can do that; so can a vibrating crystal and a screen. "Clock" names the job, and each kind of clock is a different realiser of it.

Hilary Putnam argued, around 1967, that this is likely true of minds, and that it is a problem for strict type identity theory. Here is the argument. Which step would you reject?

```viz phil-argument-map
{"title": "Putnam's multiple-realisability argument: which step would you reject?", "premises": [{"text": "If type identity theory is true, pain is identical to one kind of brain state: the kind found in humans.", "keep": "This step just states what type identity theory says, so a type identity theorist cannot reject it."}, {"text": "A creature with a very different physiology, such as an octopus, could be in pain.", "reject": [{"position": "type identity theory, holding firm", "who": "a reply defenders can make", "view": "The \"same\" state may differ subtly across species. What the octopus has might be a different state, octopus-pain, not human pain.", "reply": "A functionalist answers that octopus-pain and human pain still share something that makes both pain: the same causal role, caused by damage and leading to avoidance."}]}, {"text": "That creature lacks the human kind of brain state.", "reject": [{"position": "the doubt about how often it happens", "who": "Polger and Shapiro, 2012 and 2016", "view": "Actual cases of different brains doing the same job are rarer than philosophers have claimed. Multiple realisability is a hypothesis, not a fact.", "reply": "Putnam's step 2 only needs it to be possible that a very different creature or machine could feel pain. Rarity in the actual world may not be enough to save type identity."}]}], "conclusion": "So pain is not identical to one kind of brain state: type identity theory is false.", "accept": [{"position": "functionalism", "who": "Putnam's own conclusion in 1967", "view": "Mental states are functional states, defined by their causal role. The octopus and the human share pain because they share the role.", "reply": "Putnam himself later doubted machine functionalism. And the China brain and absent-qualia cases below suggest that role alone might leave out experience."}, {"position": "token identity", "who": "a weaker physicalism", "view": "Each particular pain is some physical event, but pains in different creatures can be different kinds of physical event.", "reply": "On its own, token identity does not say what all those different events have in common that makes them pains. Functionalism's answer is their causal role."}], "caption": "No choice here is marked correct. Each is a position philosophers defend."}
```

```study
{"who": "Hilary Putnam", "year": "c. 1967", "title": "The paper introducing the multiple-realisability argument (its exact title and venue were not confirmed for this course)", "method": "Argues that a creature with a very different physiology could be in the same mental state as you, so mental states cannot be identical to particular kinds of brain state.", "sample": "Not an experiment: a philosophical argument.", "result": "Mental states are functional states, not brain-state types.", "status": "not-tested", "statusNote": "Main objection: the \"same\" state may differ subtly across species. Putnam himself later doubted machine functionalism (the SEP entry on functionalism cites his 1988 work).", "href": "https://plato.stanford.edu/entries/multiple-realizability/"}
```

Notice what the argument does *not* show. It does not show that minds are non-physical. A functionalist can say that every actual pain is carried out by some physical system: neurons in you, something else in the octopus. What fails is only the claim that pain is one particular *kind* of physical state. So a functionalist can keep physicalism while dropping type identity.

```myth
Myth: Multiple realisability is an established fact.
Fact: It is a plausible hypothesis that some philosophers dispute. Polger and Shapiro (2012, 2016) argue that actual cases of different brains doing the same job are rarer than claimed.
```

## Kinds of functionalism

Functionalism comes in several versions. Two are worth knowing by name.

**Machine-state functionalism**, Putnam's early version, says mental states are states of an abstract machine's table of instructions, the kind of table that defines a Turing machine.

**Analytic functionalism** (also called causal-role functionalism), associated with Lewis and Armstrong, says the roles that define mental states come from common sense: the everyday knowledge that pain is caused by injury and makes you wince.

## Why it suited cognitive science

Functionalism fits the cognitive revolution in psychology very well. Cognitive psychology describes the mind as information-processing steps: attention, memory stores, decision rules. Those descriptions say nothing about neurons.

Functionalism gave that approach a philosophical home. If mental states are roles, you can study the roles without knowing the hardware. Computer models of memory, attention and decision-making are used as theories of the mind for exactly this reason. That is a working assumption of the field, not a tested theorem.

It also underwrote a striking possibility: if the right roles are what matters, a computer might one day have a mind.

```myth
Myth: If functionalism is true, a smart enough AI is conscious.
Fact: That follows only if consciousness is purely a matter of function. The objections below challenge exactly that.
```

## Objection 1: the China brain

In 1978 Ned Block asked readers to imagine the population of China organised to work like a brain. Each person plays the part of one neuron, linked to others by two-way radios. For an hour, the whole nation carries out the same functional organisation as your brain does. Work through the story below and see where your answers take you.

```viz phil-thought-experiment
{"title": "The China brain: does the nation feel pain?", "start": "s1", "nodes": [{"id": "s1", "text": "Every person in China is given a radio and a set of rules. Each plays the role of one neuron in your brain: when certain signals come in, they send certain signals out.\n\nFor one hour, the nation as a whole goes through exactly the pattern of signals your brain goes through when you stub your toe.", "choices": [{"label": "Continue", "to": "s2"}]}, {"id": "s2", "text": "No single person feels your pain. Each is just listening and pressing buttons. But functionally, the whole system is in the state your brain is in when you are in pain.\n\nDoes the nation, taken as a whole, feel pain?", "choices": [{"label": "Yes, the whole system feels it", "to": "yes"}, {"label": "No, nothing here feels anything", "to": "no"}, {"label": "I am not sure my intuition can be trusted here", "to": "unsure"}]}, {"id": "yes", "text": "You are holding functionalism to its word: same causal role, same mental state, whatever it is made of.", "end": {"position": "functionalism, bullet bitten", "view": "The nation really would feel pain. Our resistance to that idea comes from how strange the case is, not from any principled difference.", "reply": "Most people say the nation feels nothing. A functionalist who says yes must claim that this widely shared intuition is simply wrong."}}, {"id": "no", "text": "If the nation feels nothing even though it has your functional organisation, then functional organisation is not enough for experience. Something else matters. What?", "choices": [{"label": "What it is made of: neurons, not people with radios", "to": "stuff"}, {"label": "Experience is something over and above any physical organisation", "to": "extra"}]}, {"id": "stuff", "text": "You think the physical substrate matters, not just the pattern.", "end": {"position": "a substrate view", "who": "as Searle and some neuroscientists think", "view": "Consciousness depends on the physical stuff doing the work, not only on its functional organisation. People with radios are the wrong stuff.", "reply": "Multiple realisability comes back: if the stuff matters, then an octopus, or an alien with a different biology, might not feel pain either."}}, {"id": "extra", "text": "You think a system could have all the right functions and still have no experience at all.", "end": {"position": "the absent-qualia objection", "who": "raised by Block in 1978", "view": "Function leaves out what experience is like. A system can match you role for role and have no experience at all. This leads straight into the hard problem of week 2.", "reply": "The functionalist reply: our intuitions are unreliable about huge, slow systems."}}, {"id": "unsure", "text": "That is a serious position. The nation is enormous and slow. Perhaps the intuition that it feels nothing comes from its size and speed, not from anything that matters.\n\nIf you had to choose, which way would you lean?", "choices": [{"label": "Lean yes: the intuition is unreliable, so trust the theory", "to": "yes"}, {"label": "Lean no: the intuition is telling me something real", "to": "no"}]}]}
```

Whatever you decided, notice what kind of evidence the story gives. A **thought experiment** is a carefully described imaginary case used to test a theory. It is not data. What it does is make clear what a theory commits you to. Functionalism commits you to saying that the nation is in pain. If you cannot accept that, you need a reason why not, and each reason leads to a different position.

```study
{"who": "Ned Block", "year": "1978", "title": "Troubles with functionalism. Minnesota Studies in the Philosophy of Science, 9", "method": "Imagines the population of China, each person acting as a neuron and linked by two-way radios, realising the functional organisation of a mind for an hour. Also raises cases of absent and inverted qualia.", "sample": "Not an experiment: a philosophical argument.", "result": "Functional organisation may not be sufficient for experience.", "status": "not-tested", "statusNote": "Main objection: our intuitions are unreliable about huge, slow systems, or the nation really would feel pain.", "href": "https://plato.stanford.edu/entries/functionalism/"}
```

## Objection 2: absent and inverted qualia

**Qualia** are the felt qualities of experience, such as the redness of red or the sting of pain. Block's essay pressed a general worry about them.

An **absent qualia** case is a system that is functionally just like you but has no experience at all. An **inverted qualia** case is a person who sees red where you see green, while behaving exactly as you do: stopping at red lights, calling ripe tomatoes "red".

Notice that no test of behaviour could ever tell the two people apart. They give the same answers to every question about colour, because they have learned to use the words in the same way. That is the point. If the inverted case is possible, then two people can share every functional role and still differ in experience.

If either case is possible, function leaves out what experience is like. That worry leads straight into week 2.

```check
{"id": "qualia", "q": "Two people sort coloured objects identically and use every colour word the same way, but one sees green where the other sees red. Which kind of case is this?", "options": ["Absent qualia", "Inverted qualia", "Multiple realisability"], "answer": 1, "explain": "Inverted qualia: same functional role, swapped experience. Absent qualia would be same role with no experience at all."}
```

## Objection 3: the Chinese room

A third objection, John Searle's Chinese room, targets the idea that running the right program is enough for understanding. It gets its own lesson in week 7.

## What to take away

Functionalism is attractive for a clear reason: it explains how creatures built in very different ways could share a mental life, and it lets psychology study the mind without waiting for neuroscience. Much of cognitive science works on that assumption.

Its weak point is experience. The China brain and qualia cases ask whether any description of roles, however complete, captures what it feels like to be in those states. Keep that question in hand. Week 2 makes it the centre of the module.

```note What researchers still argue about
**Is consciousness a matter of function at all?** Or does it depend on the physical substrate, as Searle and some neuroscientists think?

**At what grain do roles matter?** Neurons, circuits or algorithms? Two systems can share a role at one level and differ at another.

**How common is multiple realisation?** Is it widespread in nature, or rare, as Polger and Shapiro argue?
```
