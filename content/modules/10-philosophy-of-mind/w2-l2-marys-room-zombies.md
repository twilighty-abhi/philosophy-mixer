---
title: Mary's room and philosophical zombies
minutes: 45
summary: Two famous thought experiments that try to show physical facts leave something out: a scientist who has never seen colour, and a perfect physical copy of you with no inner life. You will rebuild each argument step by step and test the main replies.
---

Mary has lived her whole life in a black-and-white room. Everything she has ever seen is black, white or grey. But she is a brilliant scientist, and from black-and-white books and screens she has learned every physical fact there is about colour vision: the physics of light, the chemistry of the retina, every neural pathway involved.

One day the door opens. She walks out and sees a ripe red tomato.

Does she learn anything?

```check
{"id": "hook", "q": "If Mary does learn something new when she sees the tomato, what would that seem to show?", "options": ["That the physical facts were not all the facts", "That her books were badly written", "That colour does not really exist"], "answer": 0, "explain": "That is the point of the story. She already had every physical fact. If she learns something anyway, there seem to be facts that are not physical facts. Whether she really learns a fact is what the replies dispute."}
```

## What a thought experiment is for

A **thought experiment** is a carefully described imaginary case used to test a theory. It is not data. Nobody has ever been raised in a black-and-white room to learn all of colour science.

What a thought experiment does is clarify what a theory commits you to. If physicalism is true, then knowing all the physical facts means knowing all the facts. Mary's room asks whether you can really accept that.

## The knowledge argument

Frank Jackson set out Mary's story in 1982, with a follow-up in 1986. It is called the **knowledge argument**, and it has four steps.

First, before her release, Mary knows all the physical facts about colour perception. Second, on seeing red, she learns something new: what it is like to see red. Third, so there are facts that are not physical facts. Fourth, so physicalism is false.

The argument is valid in form, so a physicalist must reject one of the first two steps, or say that what Mary learns is not a *fact* in the sense the argument needs. Walk through the story and see which reply you find yourself giving.

```viz phil-thought-experiment
{"title": "Mary's room: what does she learn?", "start": "room", "replyLabel": "The question this reply faces", "nodes": [{"id": "room", "swatch": "#8a8a8a", "text": "Mary's world is black, white and grey. She has read every physical fact about colour vision: wavelengths, cones in the retina, every neural pathway from eye to speech.\n\nShe can tell you exactly what happens in a brain that sees a tomato. She has never seen colour herself.", "choices": [{"label": "Open the door", "to": "door"}]}, {"id": "door", "swatch": "#c0392b", "text": "Mary steps out and sees a ripe red tomato for the first time.\n\nDoes she learn anything new?", "choices": [{"label": "Yes: she learns what it is like to see red", "to": "yes"}, {"label": "No: she already knew everything there was to know", "to": "no"}]}, {"id": "yes", "swatch": "#c0392b", "text": "Then the knowledge argument is in play. She knew all the physical facts and still learned something.\n\nSo what kind of thing did she learn?", "choices": [{"label": "A new fact that no physical science could have given her", "to": "fact"}, {"label": "Not a fact at all, but a skill: how to imagine and recognise red", "to": "ability"}, {"label": "A fact she already knew, grasped in a new way", "to": "acquaint"}, {"label": "A new concept for a physical property she already knew about", "to": "concept"}]}, {"id": "fact", "text": "You accept the argument as Jackson gave it.", "end": {"position": "the knowledge argument, accepted", "who": "Jackson, 1982", "view": "There are facts about experience that are not physical facts, so physicalism is false. Jackson himself drew an epiphenomenalist conclusion: these qualities of experience exist but cause nothing.", "reply": "If qualities of experience cause nothing, they cannot be what makes you talk about them. And Jackson himself later rejected the argument."}}, {"id": "ability", "text": "You think Mary gains know-how, not knowledge of a fact.", "end": {"position": "the ability hypothesis", "who": "Lewis; Nemirow", "view": "Mary gains new abilities: to imagine red, to recognise it, to remember it. Physicalism is safe, because no new fact was learned.", "reply": "Is knowing what red looks like really nothing more than a set of skills, or does Mary also come to know that something is the case?"}}, {"id": "acquaint", "text": "You think Mary meets an old fact in a new way.", "end": {"position": "the acquaintance reply", "view": "She now knows, by direct acquaintance, a fact she already knew from books. Compare learning that the evening star is Venus, and later learning that the morning star is too: one planet, two ways of knowing it.", "reply": "What exactly is this new way of knowing, and why could no physical description provide it in advance?"}}, {"id": "concept", "text": "You think Mary gains a new way of thinking about something physical.", "end": {"position": "the phenomenal-concepts reply", "view": "Mary acquires a new concept, a way of thinking of a physical property from the inside. The property is the same one she studied; only the concept is new.", "reply": "Why are these concepts so unlike every other concept of a physical property, and can that difference itself be explained physically?"}}, {"id": "no", "text": "You doubt she would be surprised at all.", "end": {"position": "doubting the setup", "who": "Dennett, 1991 and 2007", "view": "We cannot really imagine knowing all the physical facts. Someone who truly knew them could work out what colours look like, and would not be surprised. Dennett tells a version of the story with a blue banana to make the point.", "reply": "Most people do not share this intuition. One survey found that about 82% of a general US sample said Mary does not know what it is like to see red before her release."}}]}
```

```study
{"who": "Frank Jackson", "year": "1982", "title": "Epiphenomenal qualia. The Philosophical Quarterly, 32(127), 127-136", "method": "The Mary's room thought experiment: a scientist who knows every physical fact about colour vision, but has never seen colour, sees red for the first time.", "sample": "Not an experiment: a philosophical argument.", "result": "Mary learns something new, so there are non-physical facts and physicalism is false. Jackson concluded that qualities of experience exist but cause nothing (epiphenomenalism).", "status": "not-tested", "statusNote": "Main objection: what Mary gains may be an ability, a new way of knowing an old fact, or a new concept, not a new fact. Jackson himself later rejected the argument.", "href": "https://doi.org/10.2307/2960077"}
```

If you went through the story more than once, you met the four main physicalist replies. Here they are side by side.

The **ability hypothesis** (Lewis and Nemirow) says Mary gains no new fact at all. She gains a skill: she can now imagine red, recognise it and remember it. Knowing how is not knowing that.

The **acquaintance reply** says she gains a new way of knowing a fact she already had. You can know that Venus is the evening star and later learn that it is also the morning star. Nothing new exists; you have met the same thing by a different route.

The **phenomenal-concepts reply** says she gains a new concept: a way of thinking about a physical property from the inside, as opposed to the outside view her books gave her.

The fourth reply, from Daniel Dennett (1991, 2007), doubts the setup. We cannot truly imagine knowing *all* the physical facts. Someone who really did might be able to work out what red looks like, and so would not be surprised.

Notice that the first three replies all grant the intuition that Mary gains something. They dispute only what it is. Only the fourth denies the intuition itself.

One twist deserves its own paragraph. Jackson himself later rejected his argument. The Stanford Encyclopedia of Philosophy cites his writing from 1995, 2003 and 2007; in the later work he holds that the argument can be answered by **strong representationalism**, a physicalist position. An author changing his mind does not settle an argument, since the argument stands or falls on its own steps. But it shows how open the question is.

```myth
Myth: Mary's room proves physicalism is false.
Fact: It is a contested argument. Many philosophers accept that Mary gains something, but deny it is a non-physical fact. Even its author later rejected it.
```

## Philosophical zombies

The second argument uses an even stranger character.

A **philosophical zombie** is a being physically identical to you, atom for atom. It behaves exactly as you do. It laughs at jokes, flinches at pain and says "I am conscious, and I am having experiences right now". But there is nothing it is like to be it. Inside, it is dark.

```myth
Myth: A philosophical zombie is like a movie zombie, slow and mindless.
Fact: A philosophical zombie behaves exactly like a normal person. The only difference is that it has no inner experience at all, which is why no test could ever tell it apart from you.
```

The zombie argument was developed at length by David Chalmers in *The Conscious Mind* (1996). Robert Kirk devised arguments of this kind earlier, in 1974, and there are even earlier discussions, back to Stout in 1931. Here are its steps.

```viz phil-argument-map
{"title": "The zombie argument: which step would you reject?", "replyLabel": "What this move must still answer", "premises": [{"text": "Zombies are conceivable: you can coherently imagine a being physically identical to you with no conscious experience.", "reject": [{"position": "denying conceivability", "who": "one physicalist reply", "view": "When you imagine a zombie, you are not really imagining all the physical detail. You imagine a dim or partial copy. If you could hold the full physical description in mind, you would see that it includes experience.", "reply": "It must say what, in a complete physical description, would make experience follow from it. That is the hard problem of the last lesson again."}]}, {"text": "Whatever is conceivable is metaphysically possible: it could really have been the case.", "reject": [{"position": "a posteriori (Type-B) physicalism", "who": "the a posteriori physicalist reply", "view": "Conceivability does not guarantee possibility. \"Water is not H2O\" is conceivable, yet water could not have been anything but H2O. Consciousness may be necessarily physical, however it seems to us.", "reply": "In the water case we can explain why the false possibility seemed open: we did not know water's structure, and its properties follow from that structure. Nothing similar seems to explain why zombies seem possible."}]}, {"text": "If zombies are possible, consciousness is something over and above the physical.", "keep": "This step follows from what physicalism claims. If the physical facts fix every fact, a physical duplicate without experience should be impossible."}], "conclusion": "So physicalism is false.", "accept": [{"position": "property dualism", "who": "Chalmers, 1996", "view": "Consciousness is a non-physical property, though not a separate substance. Physical duplicates without it are possible, so it is something extra.", "reply": "Like epiphenomenalism, it must explain how a non-physical property could make any difference to what we say and do."}], "caption": "Steps follow the three-step argument as presented in the Stanford Encyclopedia of Philosophy, with the conclusion stated separately. No choice here is marked correct."}
```

```study
{"who": "David Chalmers", "year": "1996", "title": "The Conscious Mind. Oxford University Press", "method": "Argues that zombies are conceivable, that what is conceivable is possible, and so that consciousness is something over and above the physical.", "sample": "Not an experiment: a philosophical argument.", "result": "Physicalism is false; Chalmers defends a form of property dualism.", "status": "not-tested", "statusNote": "Main objection: conceivability does not guarantee possibility, as \"water is not H2O\" shows. Type-B physicalists accept the gap but say the identity of experience with physical states is necessary."}
```

```check
{"id": "zombie", "q": "A physicalist says: \"I can imagine a zombie, but that does not mean one could exist.\" Which step of the zombie argument is she rejecting?", "options": ["That zombies are conceivable", "That what is conceivable is possible", "That a possible zombie would show consciousness is something extra"], "answer": 1, "explain": "She grants conceivability and denies that it guarantees possibility. That is the move Type-B (a posteriori) physicalists make, often with the water and H2O example."}
```

The three ways of responding map onto three attitudes to the gap. Denying step 1 says the gap is an illusion of incomplete imagining. Denying step 2 says the gap is real in our concepts but not in the world, which is the Type-B view from last lesson. Accepting the conclusion says the gap is real in the world.

## The same move, twice

Put the two arguments side by side and a pattern appears. Both move from "we can think this" to "so reality is like this".

Mary's room moves from "we can think that Mary learns something" to "so there are non-physical facts". The zombie argument moves from "we can think of a zombie" to "so consciousness is not physical".

Whether that step is trustworthy is the real battleground. The replies are not mainly about colour science or zombies. They are about how much our imagination can tell us about what is possible.

There are good reasons to be careful here. Intuitions in thought experiments can mislead in at least three ways. The case may be described in a way that hides a crucial detail: "all the physical facts" is easy to say and impossible to picture. Our imagination may simply fail at the scale involved, as the China brain showed in week 1. And the wording may push people one way, so that a slightly different description of the same case would draw a different answer. None of this shows the intuitions are wrong. It shows they need support from somewhere other than how strongly we feel them.

## Testing the intuitions

Both arguments rely on intuitions: the sense that Mary learns something, or that a zombie is coherent. **Experimental philosophy** tests whether ordinary people share such intuitions.

```study
{"who": "Gregory, Hendrickx and Turner", "year": "2022", "title": "Who knows what Mary knew? An experimental study. Philosophical Psychology, 35(4), 522-545", "method": "Gave a version of Mary's room to members of the general US population and asked whether Mary knows what it is like to see red before her release.", "sample": "A general US sample. The sample size was not confirmed for this course.", "result": "82.1% had the intuition that Mary does not know what it is like to see red before release, across demographic groups.", "status": "not-tested", "statusNote": "One study, not replicated. The figure comes from a library catalogue record and the SEP entry; the full paper was not read for this course.", "href": "https://doi.org/10.1080/09515089.2021.2001448"}
```

So the Mary intuition seems widely shared, at least in that one sample. No comparable survey of zombie intuitions was found, so treat any claim about how widely those are shared with caution. And neither kind of study was included in the large X-Phi Replicability Project (Cova and colleagues, 2021), which re-ran 40 experimental philosophy studies and replicated about 70%.

Notice too what a survey can and cannot show. That most people have an intuition tells you the argument starts from common ground. It does not tell you the intuition is correct.

```check
{"id": "survey", "q": "Why does the finding that most people share the Mary intuition not settle the knowledge argument?", "options": ["Because the sample was too small", "Because a widely shared intuition can still be mistaken, and the replies grant the intuition but reinterpret it", "Because experimental philosophy is not real research"], "answer": 1, "explain": "Many physicalist replies accept that Mary gains something. They dispute what it is: a fact, an ability, or a new way of knowing an old fact. A survey of intuitions cannot decide that."}
```

## Where this leaves you

Both arguments are at their strongest when you feel the pull of the intuition: Mary surely learns *something*; a zombie surely is coherent. Both are at their weakest at the step from imagination to reality.

You do not need to decide now. Next lesson adds a third thought experiment, about a bat, and asks whether the gap these stories reveal is in the world or only in our understanding.

```note What researchers still argue about
**What does Mary gain?** A fact, an ability, or a new way of thinking about an old fact?

**Is conceivability a good guide to possibility?** In particular, is it a good guide in the case of the mind, where we may understand our own concepts poorly?

**How universal are the intuitions?** They may depend on culture, training or how the case is worded. The evidence so far is thin.
```
