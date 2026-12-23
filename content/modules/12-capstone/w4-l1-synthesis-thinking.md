---
title: How to synthesise across fields
minutes: 40
summary: Habits, heuristics, attachment, conformity and consciousness all say something about why people do what they do. This lesson gives you a method for combining findings from different modules without flattening them, and for spotting big theories that claim more than the evidence allows.
---

Over this course you have met many answers to one question: why do people do what they do?

Because of habit, says one module. Because of mental shortcuts, says another. Because of early attachment, because of the group, because of brain chemistry, because of the meaning they find in their lives.

Are these pieces of one picture? Rival pictures? Or answers to different questions?

```check
{"id": "hook", "q": "One lesson explains a person's snacking by habit cues in their kitchen. Another explains it by reward signals in the brain. What is the most useful first step in relating them?", "options": ["Decide which one is right and drop the other", "Ask whether they answer the same question or different ones", "Combine them into a single sentence that mentions both"], "answer": 1, "explain": "Before you can say whether two explanations agree or conflict, you need to know whether they are even answering the same question. Habit cues and brain reward signals may be different levels of one story."}
```

That last option is the trap most people fall into. Putting two findings in one sentence is not the same as connecting them.

## Synthesis is not summary

A **summary** lists what each field says. "Module 3 says X. Module 5 says Y."

A **synthesis** builds an argument. It connects findings, explains how they relate, states what follows, and says what is still unresolved. A good synthesis is often less tidy than a summary, because it shows where fields pull against each other.

The course was built with these connections in mind. Explore them before you write anything: pick a module, then a link, and you will see which lessons carry it.

```viz
capstone-module-map
```

```myth
Myth: Synthesis means finding a way for every field to agree.
Fact: Good synthesis often shows where fields conflict, and why. Hiding a real disagreement makes an argument weaker, not stronger.
```

## Claim, evidence, limits

The basic unit of a synthesis is a three-part structure. For every statement you make:

1. **Claim.** The point, in one sentence.
2. **Evidence.** The best support, with its type (experiment, correlation, meta-analysis, theory) and its replication status.
3. **Limits.** What restricts it: the sample, the setting, alternative explanations.

Here is a worked example.

```study
{"who": "Webb and Sheeran", "year": "2006", "title": "Does changing behavioral intentions engender behavior change? A meta-analysis of the experimental evidence. Psychological Bulletin, 132(2)", "method": "A meta-analysis of experiments that changed people's intentions and then measured whether their behaviour changed.", "sample": "47 experimental tests.", "result": "A change in intentions of d = 0.66 produced a change in behaviour of d = 0.36: real, but much smaller.", "status": "replicated", "statusNote": "Rated replicated in this module's evidence list; it is a large meta-analysis of experiments rather than a single study.", "href": "https://doi.org/10.1037/0033-2909.132.2.249"}
```

As a claim-evidence-limits card, that becomes:

- **Claim:** changing what people intend to do changes what they do, but by much less than it changes the intention.
- **Evidence:** a meta-analysis of 47 experimental tests (Webb and Sheeran 2006), badge replicated. You met it in [why change is hard](/modules/12-capstone/w2-l1-why-change-is-hard).
- **Limits:** the effect is an average across many kinds of behaviour, so it may be larger or smaller for any one behaviour, and for you.

The rule of thumb: **if you cannot write the limits, you do not yet understand the claim.**

## Four ways findings relate

When you put two findings side by side, they usually relate in one of four ways.

- They **reinforce** each other. Sleep research and attention research both link poor sleep to lapses. Agreement from different methods is stronger than either alone.
- They **operate at different levels.** A neural mechanism and a social explanation of the same behaviour can both be true.
- They **conflict.** Kahneman and Tversky's heuristics-and-biases view and Gigerenzer's ecological rationality interpret the same judgment errors differently, as you saw in [are the biases real?](/modules/04-judgment-decisions/w1-l3-are-biases-real).
- They **sound alike but are different things.** Two studies both use the word "self-control", but measure it in ways that may not track the same ability.

Try labelling some pairs from across the course.

```viz
capstone-relation-sorter
```

## Keep the levels separate

The "different levels" relation is the one people most often get wrong, because it can look like conflict. The tools from [what is a model of the mind?](/modules/12-capstone/w3-l1-what-is-a-model-of-mind) help here. Tinbergen's four questions separate mechanism, development, function and evolution. The biopsychosocial model separates biological, psychological and social factors.

Sometimes you will want to go further and explain a higher-level pattern in terms of a lower-level one, for example a habit in terms of reward learning in the brain. That move is called **reduction**, and whether it always works is a major question in philosophy of science. You met it in [physicalism and the identity theory](/modules/10-philosophy-of-mind/w1-l2-physicalism-identity-theory). In a synthesis, the rule is simple: say explicitly when you are reducing, and do not assume that the lower level is automatically the deeper truth.

```check
{"id": "levels", "q": "An essay says: \"Attachment research is wrong about relationships, because love is really just brain chemistry.\" What is the main problem?", "options": ["Brain chemistry has nothing to do with love", "It treats two levels of explanation as rivals, and assumes the lower level wins without arguing for it", "Attachment research has no evidence behind it"], "answer": 1, "explain": "A chemical account and an attachment account can both be partly true at different levels. Claiming that one replaces the other is a reduction, and it needs an argument."}
```

## Weigh evidence by strength

Findings are not equal. A replicated meta-analysis counts for more than a single striking study. A finding that failed a large, preregistered replication should be flagged wherever you use it.

```study
{"who": "Hagger and colleagues", "year": "2016", "title": "A multilab preregistered replication of the ego-depletion effect. Perspectives on Psychological Science", "method": "Many laboratories ran the same preregistered protocol to test whether exerting self-control on one task reduces self-control on the next.", "sample": "23 labs, 2,141 participants.", "result": "The effect was close to zero: d = 0.04, with a 95% confidence interval from -0.07 to 0.15.", "status": "failed", "statusNote": "The standard paradigm failed this registered replication, and a later large test (Vohs and colleagues 2021, 3,531 participants) also found a tiny effect, d = 0.06.", "href": "https://doi.org/10.1177/1745691616652873"}
```

Ego depletion is a clear example of evidence changing a field, covered in [ego depletion and the willpower debate](/modules/05-emotion-motivation/w5-l2-ego-depletion-and-willpower). Every lesson in this course carries an evidence badge. Your synthesis should show them.

The type of evidence matters as much as the badge. An experiment that changes one thing and measures the result can support a causal claim. A correlation cannot do that on its own, as [correlation and causation](/modules/00-orientation/w2-l2-correlation-and-causation) showed: two things that rise together may both be driven by a third. A meta-analysis pools many studies, which makes it stronger than any one of them, but only as strong as the studies it pools. A theory or framework, like Tinbergen's questions, is not evidence at all; it is a way of organising evidence. When you write a claim-evidence-limits card, name the type, because it tells the reader what kind of claim the evidence can carry.

```myth
Myth: More citations make a stronger argument.
Fact: Quality, replication status and relevance matter far more than the count. Three replicated findings beat ten studies that were never retested.
```

## Beware grand unifications

Some frameworks claim to explain almost everything. Examples include strong versions of "the brain is a prediction machine", evolutionary stories that can explain any trait after the fact, and the claim that everything is conditioning. Each has real evidence for some things. Each deserves extra scrutiny when it is stretched to cover everything.

Two questions to ask any big theory:

- **What would count against it?** If nothing could, it predicts nothing. This is the falsifiability test from [Popper](/modules/11-philosophy-living-thinking/w3-l2-popper-falsification).
- **Which findings does it struggle with?** Every honest theory has some.

The course practised this on [the Bayesian brain](/modules/04-judgment-decisions/w4-l3-bayesian-brain-critiques) and on [evolutionary psychology](/modules/02-brain-biology/w9-l3-evolutionary-psychology).

```myth
Myth: A theory that explains more is a better theory.
Fact: Breadth is not evidence. A theory that fits every possible result is weaker than a narrower one that makes risky predictions and passes them.
```

## Steelman, and say how sure you are

**Steelmanning** means stating the strongest version of the view you disagree with, then answering it. It is the opposite of attacking a weak version (a straw man). It is the standard good sceptics hold themselves to, and it protects you from motivated reasoning: believing what you would like to be true (Module 4).

Then say how confident you are and why. Use ranges and qualified words ("the evidence suggests", "in laboratory studies") rather than flat assertions. This is the calibration habit from [updating the model](/modules/12-capstone/w3-l3-updating-calibration-forecasting), applied to writing.

## A shape for a 1,500-word essay

- **Question and thesis** (about 150 words): what you are asking and your one-sentence answer.
- **Three or four evidence paragraphs**, each built on a claim-evidence-limits card, drawing on at least three modules.
- **One paragraph on the strongest counter-argument**, stated fairly, and your reply.
- **A conclusion** that says what your thesis does show and what it does not.

The next lesson gives you a bank of questions to write about.

```note What researchers still argue about
**Integration or pluralism?** Some think psychology should aim for integrative theories that tie its areas together. Others think it should accept many local models, each good for its own job.

**Weighing different kinds of evidence.** How should laboratory experiments, large surveys, clinical cases and philosophical arguments be weighed against each other when they point different ways? There is no agreed formula.

**Does reduction add anything?** Some argue that explaining behaviour in neural terms adds real explanatory power. Others say it often only redescribes what was already known at a higher level.
```
