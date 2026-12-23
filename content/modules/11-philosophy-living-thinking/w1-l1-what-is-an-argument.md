---
title: What an argument is
minutes: 35
summary: The parts list of reasoning. Premises, conclusions, validity, soundness and strength, and why a perfectly valid argument can still land on a false conclusion.
---

"My neighbour's dog barks at night, so dogs are a menace."

"Everyone is entitled to an opinion, so mine is as good as yours."

Both sentences have the shape of reasoning. Each gives a reason and draws a conclusion from it. But something feels off about both, and it is hard to say exactly what. Before you can judge whether reasoning is good, you need to know what a piece of reasoning is made of. This lesson gives you the parts list, and the rest of the module uses it constantly.

Start with a puzzle. Here is a short argument:

*All fish can fly. A salmon is a fish. So a salmon can fly.*

```check
{"id": "hook", "q": "Is the salmon argument a good piece of logic?", "options": ["No, because the conclusion is false", "Yes, in one specific sense: if the premises were true, the conclusion would have to be true", "No, because one premise is false, so the logic is broken"], "answer": 1, "explain": "Logicians call it valid: the conclusion really does follow from the premises. It fails for a different reason, a false premise. Keeping those two kinds of failure apart is the main skill of this lesson."}
```

## What logicians mean by an argument

In everyday speech an argument is a quarrel. In logic it means something calmer. An **argument** is a set of statements in which some, the **premises**, are offered as reasons for another, the **conclusion**.

A single claim with nothing offered in its support is not an argument. It is an **assertion**. "Dogs are a menace" on its own is an assertion. Add "because my neighbour's dog barks at night" and it becomes an argument, a weak one.

Small words often mark the join between reasons and conclusion. "Because", "since" and "given that" usually come before a premise. "So", "therefore" and "which means" usually come before a conclusion.

## Finding the parts

When you meet a piece of reasoning in an article or a conversation, ask two questions in this order.

1. What is the author trying to get me to believe? That is the conclusion.
2. What are they giving me as support? Those are the premises.

Then rewrite each one as a full, plain sentence. You will often find a gap: a premise the author needs but never says. An argument with an unstated premise is called an **enthymeme**. "Everyone is entitled to an opinion, so mine is as good as yours" leans on a hidden premise, something like "if you are entitled to hold an opinion, it is as good as anyone else's." Once it is said out loud, you can see that it is doubtful. Being allowed to hold a view is not the same as the view being well supported.

Before criticising an argument, rebuild it in its strongest form. This is the **principle of charity**. It guards you against attacking a weaker version than the one the person meant (a habit called the straw man, which you meet in lesson 3), and it often teaches you something.

## Valid and sound: two separate tests

Some arguments aim at a guarantee. These are **deductive** arguments, and they are judged by a strict test.

An argument is **valid** if it is impossible for all the premises to be true and the conclusion false. Validity is about the *form* of the link between premises and conclusion. It says nothing about whether the premises are actually true.

That is why the salmon argument is valid. If all fish could fly, and a salmon is a fish, then a salmon could fly. The link is perfect. The trouble is the first premise.

An argument is **sound** if it is valid *and* all its premises are true. Only a sound argument proves its conclusion.

This gives you exactly two ways to attack a deductive argument:

- show that a premise is false, or
- show that the conclusion does not follow from the premises.

"I don't like the conclusion" is not a third way. If you reject the conclusion of a valid argument, you are committed to rejecting at least one premise, and you should be able to say which.

Try it below. Build arguments for each conclusion and test them. Look out for two surprises: an argument whose premises are all true can still be invalid, and adding an irrelevant true premise to a valid argument does not spoil it.

```viz
argument-validity-builder
```

## The counterexample method

How do you show an argument is invalid? The most useful practical tool in this whole module is the **counterexample method**: build another argument with exactly the same form, but with premises that are plainly true and a conclusion that is plainly false.

Take: "Every French city is in Europe. Paris is in Europe. So Paris is in France." Every statement there is true, so the argument looks fine. Now keep the shape and change one word: "Every French city is in Europe. Berlin is in Europe. So Berlin is in France." True premises, false conclusion. The form cannot guarantee anything, so the original argument was invalid too, even though its conclusion happened to be true.

```myth
Myth: A valid argument is one with a true conclusion.
Fact: Validity is about structure only. A valid argument with a false premise can have a false conclusion, and an invalid argument can stumble onto a true one.
```

## Arguments that aim lower: induction and abduction

Most real reasoning does not aim at a guarantee.

An **inductive** argument aims to make its conclusion probable. "The sun has risen every day so far, so it will rise tomorrow." Inductive arguments are not called valid or invalid. They are **strong** or **weak**, and strength comes in degrees. A strong inductive argument with true premises is called **cogent**.

An **abductive** argument, also called **inference to the best explanation**, starts from a surprising observation and infers the hypothesis that would best explain it. Your lights are out but the neighbours' are on, so probably a fuse has blown. Doctors and detectives reason this way all the time. The risk is that the best explanation may be one you never thought of.

| Type | Aims at | Judged as | Example |
|---|---|---|---|
| Deductive | Guarantee | valid or invalid; sound or unsound | All humans are mortal; Ana is human; so Ana is mortal |
| Inductive | Probability | strong or weak | 100 sampled swans were white, so probably the next one is |
| Abductive | Best explanation | better or worse explanation | Wet pavement and no rain, so probably a burst pipe |

Much everyday reasoning is also **defeasible**: new information can overturn a conclusion that was reasonable before. "Birds fly, so this bird flies" is fine until you learn it is a penguin.

```myth
Myth: Inductive arguments are weak by definition, because they never prove anything.
Fact: Strong inductive arguments, such as the evidence from well-run medical trials, are the basis of science. They are judged by a different standard, not a lower one.
```

```check
{"id": "type", "q": "\"Every previous test of this vaccine showed it was safe, so the next test will probably show the same.\" What kind of argument is this?", "options": ["Deductive and valid", "Inductive", "Abductive"], "answer": 1, "explain": "It reasons from past cases to a probable future case, and the word \"probably\" marks it as aiming at likelihood, not a guarantee. It is judged as strong or weak, not valid or invalid."}
```

## Where the ideas came from

```study
{"who": "Aristotle", "year": "4th century BCE", "title": "Prior Analytics", "method": "Studied arrangements of statements using \"all\", \"some\" and \"no\" (syllogisms), and sorted which arrangements guarantee their conclusions.", "sample": "Not an experiment: a philosophical text.", "result": "The earliest formal study of logic we have. It showed that some argument forms are valid whatever the subject matter.", "status": "not-tested", "statusNote": "Main objection: it covers only a narrow class of reasoning. Modern predicate logic, first set out in Frege's Begriffsschrift (1879), is far more general.", "href": "https://plato.stanford.edu/entries/aristotle-logic/"}
```

The second key text pushed in the opposite direction, away from formal templates and towards how people argue in practice.

```study
{"who": "Stephen Toulmin", "year": "1958", "title": "The Uses of Argument. Cambridge University Press", "method": "Argued that real arguments have six parts: a claim, the grounds for it, a warrant linking grounds to claim, backing for the warrant, a qualifier (such as \"probably\") and possible rebuttals.", "sample": "Not an experiment: a philosophical argument.", "result": "Everyday argument does not fit a rigid formal template. The model became influential in rhetoric and in teaching.", "status": "not-tested", "statusNote": "One published criticism: the model says little about the questions that start an argument in the first place.", "href": "https://openlibrary.org/works/OL18421383W"}
```

## Your beliefs get in the way

Logic says the form of an argument and the truth of its conclusion are separate questions. People find that separation very hard to keep.

```study
{"who": "Evans, Barston and Pollard", "year": "1983", "title": "On the conflict between logic and belief in syllogistic reasoning. Memory & Cognition, 11", "method": "People judged whether the conclusions of syllogisms followed necessarily from the premises. Whether the conclusion was believable was varied separately from whether the argument was valid.", "sample": "Not confirmed: the original paper could not be checked.", "result": "Believable conclusions were accepted more often than unbelievable ones, and the effect of belief was larger for invalid arguments than for valid ones.", "status": "replicated", "statusNote": "The paper's own three experiments show the effect, and belief bias has been reproduced in many later studies. This rests on secondary sources, not on one named replication.", "href": "https://doi.org/10.3758/BF03196976"}
```

This is called **belief bias**: judging an argument by whether you like its conclusion, not by its form. Later secondary accounts give these figures for the first experiment. They come from those accounts, not from the original paper, so treat them as approximate.

```viz bars
{"title": "Percentage accepting the conclusion (Evans, Barston and Pollard 1983, experiment 1, as reported in secondary sources)", "series": ["Valid argument", "Invalid argument"], "groups": [{"label": "Believable conclusion", "values": [89, 71]}, {"label": "Unbelievable conclusion", "values": [56, 10]}], "caption": "Logic matters: valid arguments were accepted more. But belief matters too, most of all for invalid arguments: 71% accepted an invalid argument with a believable conclusion, against 10% when the conclusion was unbelievable."}
```

Read the left pair carefully. When the conclusion sounded right, most people accepted it whether or not it followed. That is the trap the salmon puzzle was built to expose, run in reverse.

```myth
Myth: If I disagree with the conclusion, I have refuted the argument.
Fact: Disagreeing tells you only that something must be wrong somewhere. To refute the argument you have to find the false premise or the step that does not follow.
```

## Using the parts list

Next time you read an opinion piece, run the routine:

1. Find the conclusion.
2. List the premises, including any the author left unsaid.
3. Decide whether it is aiming at a guarantee, a probability or an explanation.
4. If deductive, ask two separate questions: does it follow, and are the premises true? If inductive or abductive, ask how strong the support is and what else could explain the facts.

Do this charitably, on the strongest version of the argument, and you will be doing what philosophers do.

```note What researchers still argue about
**Is deduction the gold standard?** Some argue that most human reasoning is probabilistic, so classical logic is the wrong model for everyday thought.

**Is there one correct logic?** Classical logic is the standard, but relevance, intuitionist and paraconsistent logics all have defenders.

**Is abduction its own kind of reasoning?** Philosophers of science disagree about whether inference to the best explanation is a separate type or a form of induction.
```
