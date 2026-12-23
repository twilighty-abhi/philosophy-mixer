---
title: Popper, falsification and the line between science and non-science
minutes: 40
summary: Why no amount of evidence can prove a general claim, how Karl Popper turned that problem into a test for what counts as science, where his test breaks down, and why people so often test their ideas in the wrong way.
---

Here are two claims.

The first says: "This medicine will lower blood pressure by at least ten points in most patients."

The second says: "Your life will go well if you stay open to the energies around you."

```check
{"id": "hook", "q": "Which of these two claims could the world, in principle, show to be wrong?", "options": ["Only the medicine claim", "Only the energies claim", "Both equally", "Neither"], "answer": 0, "explain": "Only the medicine claim. Run a fair trial: if most patients' blood pressure falls by less than ten points, the claim is wrong. The energies claim has no such test. If your life goes badly, you can always be told you were not open enough."}
```

The philosopher Karl Popper thought that this difference, between a claim that sticks its neck out and one that cannot lose, is what separates science from everything else. To see why he thought so, start with an older problem.

## Hume's problem of induction

Science generalises. It moves from cases it has observed to cases it has not. The sun has risen every day in recorded history, so it will rise tomorrow. Every sample of copper tested so far conducts electricity, so all copper does.

This move from observed to unobserved is called **induction**. Hume pointed out a problem with it. No number of past observations *logically guarantees* the next one. You might reply that nature has always been uniform so far. But that reply is itself an inductive argument: it uses the past to predict the future. So induction cannot be justified without going round in a circle. This is **the problem of induction**.

```myth
Myth: If enough experiments agree with a theory, that proves it true.
Fact: No number of agreeing cases logically proves a general claim. The next case could always be the exception. Popper's word for a theory that has survived tests is "corroborated", never "proven".
```

## Popper's way out

Popper's book *Logik der Forschung* was published in German in 1935 (some accounts say it was first printed late in 1934), and in English, as *The Logic of Scientific Discovery*, in 1959. He accepted Hume's criticism of induction, and held that science does not actually use induction anyway.

Instead, he said, scientists propose bold guesses, which he called **conjectures**, and then try as hard as they can to refute them. A theory is scientific if it **forbids** some possible observations: if there is something that, were it seen, would show the theory wrong. Such a theory is **falsifiable**.

The logic behind this is an **asymmetry**. No number of white swans proves "all swans are white". But one black swan refutes it. Proving a general claim true is impossible; proving it false takes only one good counterexample. If you studied conditional reasoning earlier in this module, this is modus tollens: if the theory is true, we will see X; we do not see X; so the theory is false.

```study
{"who": "Karl Popper", "year": "1935 (English 1959)", "title": "Logik der Forschung, translated as The Logic of Scientific Discovery", "method": "Popper accepts Hume's case against induction and replaces it. Science, he argues, works by conjecture and refutation. What marks a theory as scientific is that it forbids some possible observations, so it could be refuted.", "sample": "Not an experiment: a philosophical argument.", "result": "Falsifiability is the line between science and non-science. Theories that survive severe tests are corroborated, tentatively preferred, but never proven.", "status": "not-tested", "statusNote": "Main objection: theories are never tested alone but together with auxiliary assumptions, so a failed prediction does not tell you which part to give up (Quine, and Lakatos's \"protective belt\").", "href": "https://plato.stanford.edu/entries/popper/"}
```

## Einstein against Freud

Popper's interest came from a contrast he noticed. Einstein's theory made a risky prediction about the bending of light, which could be checked during the solar eclipse of 1919. If the observations had come out differently, the theory would have been in trouble.

The theories of Freud, Adler and Marx seemed to Popper quite different. Whatever happened, their followers could explain it. To Popper, a theory that explains every possible outcome is not strong. It is telling you nothing about which outcome to expect.

The task of drawing this line is called the **demarcation problem**. A theory that survives a severe test, as Einstein's did, is **corroborated**: you have good reason to prefer it, for now. It is never proven.

Notice what this means for a good theory. Popper did not just want theories that could be refuted. He wanted bold, informative ones that forbid a lot, put to severe tests that they might well fail. A theory that risks a great deal and survives has earned more of your trust than one that risked nothing.

Try Popper's question on some claims written for this course.

```viz
popper-falsifiability-sorter
```

```myth
Myth: A claim that cannot be falsified must be false.
Fact: Unfalsifiable does not mean false. It means the claim is not scientific in Popper's sense. It may be a different kind of claim altogether, such as a mathematical, philosophical or religious one.
```

## Where falsification runs into trouble

Popper's idea is powerful, but taken in its simplest form it has four problems.

**Theories are tested in bundles.** When you test a theory, you also rely on many **auxiliary assumptions**: that your instruments work, that the conditions were what you thought, that nothing else interfered. If the prediction fails, logic tells you something in the bundle is wrong, but not which part. This is the **Duhem-Quine thesis**.

```study
{"who": "W. V. O. Quine", "year": "1951", "title": "Two dogmas of empiricism. Philosophical Review, 60(1)", "method": "Quine argues that our statements about the world do not face experience one at a time. They face it together, as a connected web.", "sample": "Not an experiment: a philosophical argument.", "result": "No single experiment forces you to give up any one particular claim. A failed prediction shows only that something in the web must change.", "status": "not-tested", "statusNote": "Main objection: it threatens the idea that experiments can ever be decisive, and the thesis itself remains debated.", "href": "https://doi.org/10.2307/2181906"}
```

**Many theories are probabilistic.** Much of psychology and medicine says that something makes an outcome more or less likely, not that it always or never happens. Such a theory forbids nothing absolutely. One patient who does not improve refutes nothing.

**Scientists keep theories despite anomalies.** In practice, researchers often hold on to a theory that has failed a test, and sometimes they are right to. The next lesson, on Kuhn and Lakatos, is about exactly this.

**The line is fuzzy.** Some well-regarded claims, in parts of evolutionary biology or string theory for example, are hard to falsify directly. Yet few people want to call them pseudoscience.

```check
{"id": "duhem", "q": "A lab predicts that a drug will improve memory scores. The scores do not improve. According to the Duhem-Quine thesis, what does this show?", "options": ["The theory behind the drug is definitely false", "Something in the bundle of theory plus assumptions is wrong, such as the dose, the memory test or the theory itself", "Nothing at all, because no result can ever count against a theory", "The theory is now proven by elimination"], "answer": 1, "explain": "The failed prediction tells you that something in the bundle is wrong, but not which part. The dose might have been too low, the test might not measure memory well, or the theory might be false."}
```

## How people actually test their ideas

Popper described how science should test ideas. In 1960 the psychologist P. C. Wason looked at how people do it.

```study
{"who": "Wason", "year": "1960", "title": "On the failure to eliminate hypotheses in a conceptual task. Quarterly Journal of Experimental Psychology, 12(3)", "method": "Participants were told that the numbers 2, 4, 6 fit a simple rule. They proposed their own sets of three numbers, were told whether each fitted, and announced the rule when they felt sure. The real rule was any three numbers in increasing order.", "sample": "29 psychology undergraduates (17 men, 12 women).", "result": "Only 6 of 29 gave the correct rule at their first announcement. The others usually announced a narrower rule, such as \"increasing intervals of two\", and had tested fewer sets that broke their own guess.", "status": "not-tested", "statusNote": "The task is widely described as reproduced in many forms, but the course's fact-check did not confirm a specific replication, and its interpretation is disputed (see Klayman and Ha below).", "href": "https://doi.org/10.1080/17470216008416717"}
```

```viz bars
{"title": "Who found the rule at their first announcement (Wason 1960)", "series": ["Correct rule", "Wrong rule"], "groups": [{"label": "29 participants", "values": [6, 23]}], "unit": "", "max": 30, "caption": "Numbers of people, not percentages. Many people tried only sets that fitted their own guess, kept hearing \"yes\", and announced a rule that was too narrow."}
```

Picture a participant who guesses "goes up by two" and then tries 8, 10, 12, then 20, 22, 24. Every answer is "yes", which feels like strong support. But those tests could never show the guess was wrong, because the real rule allows them too. A single try such as 1, 2, 3 would have revealed it at once.

Seeking or favouring evidence that fits what you already think is called **confirmation bias**. In a later study, Mynatt, Doherty and Tweney (1977) put people in a simulated research setting on a computer and also found strong evidence of it: people rarely chose tests that could tell their idea apart from the alternatives.

## Is testing for "yes" always a mistake?

Klayman and Ha argued that the picture is more subtle.

```study
{"who": "Klayman and Ha", "year": "1987", "title": "Confirmation, disconfirmation, and information in hypothesis testing. Psychological Review, 94(2)", "method": "A theoretical analysis of hypothesis testing. Klayman and Ha re-examine findings labelled confirmation bias and work out when different testing strategies give useful information.", "sample": "Not an experiment: a theoretical paper.", "result": "Much of what looks like confirmation bias is a general positive test strategy: testing cases you expect to fit your idea. Under realistic conditions it is often a very good heuristic, but it leads to systematic errors in some situations, and people fall back on it when information is lacking or the task is demanding.", "status": "not-tested", "statusNote": "A theoretical argument, widely cited, not a single result that could be replicated.", "href": "https://doi.org/10.1037/0033-295X.94.2.211"}
```

A **positive test strategy** means testing cases you expect to fit your hypothesis. It only fails badly in a situation like Wason's, where your guess is narrower than the truth, so every "yes" you collect is also a "yes" under the real rule.

```myth
Myth: Confirmation bias means people never look for evidence against their ideas.
Fact: People do seek disconfirming evidence, depending on the task and their training. And testing cases you expect to fit is often a sensible strategy. It goes wrong in particular situations, such as when your guess is narrower than the truth.
```

```myth
Myth: Popper refuted Freud.
Fact: Popper argued that Freud's theories, as their followers used them, were not testable. That is a different claim from showing them false, and many later analysts reply that some parts of the theory can be tested.
```

## Using Popper's question

Two questions will carry you a long way with any claim you meet.

First: **what observation would count against this?** If the honest answer is "none", the claim may be unfalsifiable, and its apparent power to explain everything is a warning sign, not a strength.

Second, when a prediction fails: **does the failure point at the theory itself, or at one of the assumptions it was tested with?** A failed test is information, but you still have to work out what it is information about.

And when you test your own ideas, try the case that would prove you wrong. It is the one most people forget to try.

```note What researchers still argue about
**Is there a clean line between science and pseudoscience?** Most philosophers today doubt that any single criterion, falsifiability included, does the job on its own.

**Can induction be justified after all?** Bayesian, reliabilist and pragmatic answers exist. None is universally accepted.

**Should scientists try to confirm or to refute?** Bayesian philosophers of science say both matter, in proportion to how surprising a result would be.
```
