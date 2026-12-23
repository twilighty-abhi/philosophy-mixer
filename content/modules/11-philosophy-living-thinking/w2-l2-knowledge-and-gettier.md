---
title: "What is knowledge? Justified true belief and Gettier"
minutes: 40
summary: The classic definition of knowledge as justified true belief, the three-page paper from 1963 that broke it, the main attempts at repair, and what happened when experimenters asked ordinary people from different cultures.
---

You glance at a clock. It reads 3:00, so you believe it is 3:00. And it is 3:00.

But, unknown to you, the clock stopped exactly twelve hours earlier. You happened to look at the one moment of the day when it was right.

You had a true belief. You had a reason for it: clocks are usually reliable.

```check
{"id": "hook", "q": "Did you know it was 3:00?", "options": ["Yes: the belief was true and you had a good reason", "No: something is missing, even though the belief was true and reasonable", "It depends entirely on whether you were in a hurry"], "answer": 1, "explain": "Most people say you did not know. You were right by luck. Working out what exactly is missing has kept philosophers busy for more than half a century. (This case is Russell's, from 1948.)"}
```

That puzzle sits at the heart of **epistemology**, the branch of philosophy that asks what knowledge is, how we get it and what its limits are.

## Three kinds of knowing

English uses "know" in several ways.

- **Knowing that**: I know that Paris is in France. This is called *propositional* knowledge, because it is knowledge of a statement (a proposition).
- **Knowing how**: I know how to ride a bike. This is a skill.
- **Knowing someone**: I know my sister. This is acquaintance.

This lesson is about knowing that.

## The classic definition

A definition often traced back to Plato's dialogue *Theaetetus* says that knowledge is **justified true belief**, often shortened to JTB. You know that P if, and only if:

1. **P is true.** You cannot know something false. You can only think you know it.
2. **You believe P.** You cannot know something you do not believe.
3. **You are justified in believing P.** You have good reasons or evidence. A lucky guess is not knowledge.

Each condition has an obvious point. Put together, they seem to capture knowledge exactly. Each is **necessary** (you need it), and together they were thought to be **sufficient** (nothing else is needed).

Notice that being justified does not mean being certain. You can have strong evidence and still be wrong. Philosophers call justification of this kind **fallible**.

```myth
Myth: Being justified means being certain.
Fact: Justification can be strong but fallible. Good evidence makes a belief reasonable without guaranteeing it, and that gap is where the trouble starts.
```

## Gettier's three pages

In 1963 Edmund Gettier published a paper just three pages long. It gave two cases where someone has a justified true belief that is plainly not knowledge.

```study
{"who": "Edmund Gettier", "year": "1963", "title": "Is justified true belief knowledge? Analysis, 23(6)", "method": "Two thought experiments. In the first, Smith has strong evidence that Jones will get a job and that Jones has ten coins in his pocket. He concludes that the man who will get the job has ten coins in his pocket. In fact Smith gets the job, and Smith, unknown to himself, also has ten coins.", "sample": "Not an experiment: a philosophical argument.", "result": "Smith's belief is true, believed and justified, but true only by luck, so it is not knowledge. Justified true belief is therefore not sufficient for knowledge.", "status": "not-tested", "statusNote": "Main objection: some philosophers reject the intuition that Smith lacks knowledge. Others accept it and try to repair the definition instead.", "href": "https://doi.org/10.1093/analys/23.6.121"}
```

Gettier's second case has the same shape, with Jones owning a Ford and a friend called Brown being in Barcelona. The stopped clock is older: it comes from Russell in 1948. Cases like these are now all called **Gettier cases**.

The typical recipe is:

1. Someone forms a belief on good but fallible grounds.
2. Something goes wrong: the evidence points to the wrong thing, or the situation is odd in a way they cannot see.
3. Luck makes the belief come out true anyway.

Walk through some cases yourself. Judge each one before you look at the analysis.

```viz
gettier-case-walkthrough
```

```myth
Myth: Gettier showed that knowledge is impossible.
Fact: He showed that one definition of knowledge fails. People still know plenty of things; the question is what exactly knowing involves.
```

## Repairs, and the cases that broke them

The obvious move is to add a fourth condition: knowledge is justified true belief *plus something*. Here are the main candidates, each presented as its supporters would put it, followed by the trouble.

**No false lemmas.** A *lemma* is a step in a piece of reasoning. Smith reasoned through a false belief (that Jones would get the job), so add the rule that your reasoning must not pass through any falsehood. This handles the coins and the clock neatly.

The trouble is **fake barn country**. You drive through a region full of fake barn facades that you cannot tell apart from real barns. By chance you look at one of the few real ones and think "that's a barn". You did not reason through anything false. You just looked. Yet many people say you do not know. (The example is Carl Ginet's, published by Goldman in 1976.)

**The causal theory.** Goldman (1967) proposed that knowledge needs the right kind of causal link between the fact and the belief. The stopped clock fails: the time did not cause the reading. The simple version of this idea, though, is defeated by the fake barn too, since the real barn does cause your belief. Goldman's own theory was more sophisticated than that simple version.

**Reliabilism.** Knowledge is true belief produced by a reliable process, such as normal eyesight or a working clock. This explains why lucky guesses fail and why the stopped clock fails. But barn country troubles this view too: your eyesight is a generally reliable process, it produced a true belief, and yet many people say you do not know. Here, the reliable process got lucky.

**Safety and sensitivity.** A belief is **safe** if you could not easily have been wrong. It is **sensitive** if you would not have believed it had it been false. In barn country you could very easily have been wrong, so your belief is not safe. Sosa (1999) defended safety; Nozick proposed sensitivity.

**Virtue epistemology.** Sosa also proposed that knowledge is *apt* belief: belief that is true because of your competence, not merely alongside it. In the clock case your belief is true because of a coincidence, not because of your skill at reading clocks.

```check
{"id": "barn", "q": "Why is the fake barn case a particular problem for the \"no false lemmas\" repair?", "options": ["Because the person's belief is false", "Because the person does not reason through any false belief, yet seems not to know", "Because barns cannot be known about"], "answer": 1, "explain": "The no-false-lemmas rule blames Gettier cases on a false step in the reasoning. In barn country there is no reasoning to speak of, just looking at a real barn, and the belief still seems lucky."}
```

## Is there any way out?

Two more radical responses give up the search for a fourth condition.

```study
{"who": "Zagzebski", "year": "1994", "title": "The inescapability of Gettier problems. Philosophical Quarterly, 44", "method": "Set out a two-step recipe for building a Gettier case against any analysis of the form \"justified true belief plus X\".", "sample": "Not an experiment: a philosophical argument.", "result": "If the conditions for knowledge can be met without guaranteeing truth, a bit of bad luck followed by a bit of good luck will always produce a Gettier case. So no such analysis can escape them.", "status": "not-tested", "statusNote": "No specific objection is recorded in this course's sources. Its own limit is built in: it applies only to analyses whose conditions can be met without guaranteeing truth.", "href": "https://doi.org/10.2307/2220147"}
```

Williamson (2000) went further with the **knowledge-first** approach. Stop trying to build knowledge out of belief plus extras, he argues. Treat knowledge as basic, and explain belief and justification in terms of it. Fifty years of failed definitions are, on this view, evidence that the project was misconceived.

## What do ordinary people think?

All of this rests on **intuitions**: the immediate judgement that Smith does not know. Philosophers mostly trust these. A movement called **experimental philosophy** asked whether ordinary people share them.

```study
{"who": "Weinberg, Nichols and Stich", "year": "2001", "title": "Normativity and epistemic intuitions. Philosophical Topics, 29", "method": "Gave short stories, including a Gettier-style \"Car Case\", to groups of students from different cultural backgrounds and asked whether the person really knows.", "sample": "Not confirmed: the paper's tables were not checked.", "result": "As reported in later accounts, most Western respondents denied knowledge in the Car Case, while a majority of East Asian respondents said the person really knows.", "status": "failed", "statusNote": "Three later attempts (Nagel, San Juan and Mar 2013; Kim and Yuan 2015; Seyedsayamdost 2015) did not find the difference, and a study across four countries found the Gettier intuition in all of them. One later paper argues a different case, the Zebra case, has not been settled.", "href": "https://doi.org/10.5840/philtopics2001291/217"}
```

That four-country study, by Machery and colleagues, tested 521 participants in Brazil, India, Japan and the USA, according to a secondary summary. The Gettier intuition showed up everywhere.

```study
{"who": "Nagel, San Juan and Mar", "year": "2013", "title": "Lay denial of knowledge for justified true beliefs. Cognition, 129(3)", "method": "Participants read Gettier cases and matched cases with ordinary true beliefs, and rated whether the person was justified and whether they knew.", "sample": "Not confirmed.", "result": "People rated the Gettier beliefs as justified, but were significantly less likely to say the person knew than in the matched cases. This did not vary by ethnicity or gender.", "status": "not-tested", "statusNote": "No strict replication was found. The finding fits the separate four-country study by Machery and colleagues.", "href": "https://doi.org/10.1016/j.cognition.2013.02.008"}
```

So the Gettier intuition looks widely shared. But a further study shows which kind of luck matters. Turri, Buckwalter and Blouw (2015) found, across four studies, that people's judgements about knowledge were very sensitive to luck that *changes the explanation* of why a belief is true, and surprisingly insensitive to luck that *threatens* the belief but in the end does not change that explanation.

```myth
Myth: Experiments show that Gettier intuitions are just a Western quirk.
Fact: That was the original claim, but it did not replicate. Later studies, including one across four countries, found the Gettier intuition widely shared.
```

## Why this matters outside philosophy

The Gettier problem is not only a puzzle about definitions. It names something you meet constantly: being right for the wrong reasons. An investor who picks a stock for a bad reason and makes money, a doctor whose wrong diagnosis leads to a treatment that happens to work. The outcome was good, but the process would fail next time. Asking "would I have been right if things had been slightly different?" is the safety test, and it is a good habit.

```note What researchers still argue about
**Can knowledge be defined at all?** Knowledge-first theorists say no. Others say the point of the concept is practical, such as marking whom to trust, and was never a matter of a neat list of conditions.

**How much should intuitions count?** Experimental philosophers question relying on them. Defenders reply that trained philosophers' judgements are more reliable than quick lay responses.

**What do philosophers believe?** The 2009 PhilPapers survey of 931 philosophers (Bourget and Chalmers) did not ask about Gettier cases at all, so there is no survey evidence on how many accept them. No proposed repair has won general agreement.
```
