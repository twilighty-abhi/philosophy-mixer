---
module: 11
week: 1
lesson: 1
title: What an argument is
objectives:
  - Separate premises from conclusions in everyday text.
  - Define validity, soundness, deductive and inductive strength.
  - Tell deduction, induction and inference to the best explanation apart.
  - Explain why a valid argument can still have a false conclusion.
---

## Hook
"My neighbour's dog barks at night, so dogs are a menace." "Everyone is entitled to an opinion, so mine is as good as yours." Both sound like reasoning. Are they? Before you can judge whether reasoning is good, you need to know what a piece of reasoning is made of. This lesson gives you the parts list.

## Core ideas
1. **Argument (in the logician's sense).** A set of statements in which some, the *premises*, are offered as reasons for another, the *conclusion*. An argument is not a quarrel. A single claim with no reason given is an assertion, not an argument. Words like "because", "so", "therefore" and "since" often mark the join.
2. **Finding the parts.** Ask: what is the author trying to get me to believe (conclusion)? What are they giving as support (premises)? Rewrite both as full sentences, and add any unstated premise ("enthymeme" is the formal name for a premise left unspoken).
3. **Deductive arguments** aim at guarantee. An argument is **valid** if it is impossible for all premises to be true and the conclusion false. Validity concerns the *form* of the link, not whether the premises are actually true. "All fish can fly; a salmon is a fish; so a salmon can fly" is valid and silly.
4. **Sound** means valid *and* all premises true. Only a sound argument proves its conclusion. This is why you attack an argument in one of two ways: show a premise is false, or show the reasoning does not follow.
5. **Inductive arguments** aim at support, not guarantee. The premises make the conclusion probable ("the sun has risen every day so far, so it will rise tomorrow"). These are judged *strong* or *weak* (and *cogent* if strong with true premises), not valid or invalid. Strength comes in degrees.
6. **Abduction, or inference to the best explanation.** From a surprising observation, you infer the hypothesis that would best explain it (the lights are out, the neighbours' lights are on, so probably a blown fuse). Doctors and detectives reason this way. It is risky because a better explanation may be missing from your list.
7. **Defeasible reasoning.** Most everyday reasoning is open to revision: new information can overturn a conclusion that was reasonable before ("birds fly... except penguins"). Logicians call such arguments defeasible.
8. **Counterexample method.** To show a form is invalid, find another argument with the same form, true premises and a false conclusion. This is the most useful practical test in the whole unit.
9. **Principle of charity.** Reconstruct the strongest version of an argument before criticising it. Doing so protects you from the straw man habit (lesson w1-l3) and often teaches you something.

A common map of the terrain:

| Type | Goal | Judged as | Example |
|---|---|---|---|
| Deductive | Guarantee | valid / invalid, sound / unsound | All humans are mortal; Ana is human; so Ana is mortal |
| Inductive | Make probable | strong / weak | 100 sampled swans were white, so probably the next is |
| Abductive | Best explanation | better / worse explanation | Wet pavement and no rain, so probably a burst pipe |

## Key studies
Philosophy lessons lean on texts and arguments. Key items here:

- **Aristotle's syllogism (Prior Analytics, 4th century BCE).** The first systematic study of valid forms. Argument: certain arrangements of "all", "some" and "no" statements guarantee conclusions. Objection: covers only a narrow class of reasoning; modern predicate logic, first outlined in Frege's *Begriffsschrift* (1879), is far more general. Replication: not applicable. Verified: true for the attribution (SEP "Aristotle's logic" calls it the earliest formal study of logic we have, and SEP "Frege" dates the first predicate calculus to 1879); the primary text itself was not read.
- **Toulmin, S. (1958), *The Uses of Argument*, Cambridge University Press.** Argues that real arguments have claim, grounds, warrant, backing, qualifier and rebuttal, and that everyday argument does not fit a rigid formal template. Influential in rhetoric and education; one published criticism is that the model says little about the questions that start an argument. Verified: true for the book (Open Library lists the 1958 Cambridge University Press edition) and for the six parts (Wikipedia's article on the Toulmin model; SEP "Informal logic" names the book as a touchstone of the field); the book itself was not read.
- **Evans, Barston and Pollard (1983)**, "On the conflict between logic and belief in syllogistic reasoning", *Memory & Cognition* 11:295-306. DOI 10.3758/BF03196976 (verified by Crossref). Design: people judged whether conclusions of syllogisms follow necessarily; believability of the conclusion was varied independently of validity. Finding: believable conclusions were accepted more often than unbelievable ones, and the belief effect was larger for invalid than for valid arguments (the "belief by logic interaction"). Figures reported in later secondary sources for the first experiment: acceptance of about 80 percent for believable versus 33 percent for unbelievable conclusions, and about 73 percent for valid versus 41 percent for invalid ones, with the cell values 89 percent (valid, believable), 56 percent (valid, unbelievable), 71 percent (invalid, believable) and 10 percent (invalid, unbelievable). These cell values are consistent with the marginal figures, but they were read from secondary sources (Wikipedia "Belief bias" and a table in a later Cognitive Science paper surfaced by search), not from the 1983 paper, whose text could not be opened here. Sample size: not confirmed. Replication status: replicated. The belief bias effect has been reproduced in many studies since (secondary source only, not a single named replication; the 1983 paper's own three experiments also report it).

## Common misconceptions
- "Valid means true." No: validity is about structure. A valid argument with a false premise can have a false conclusion.
- "An argument is only worth considering if the conclusion seems right." Belief bias (above) shows we judge form by whether we like the conclusion.
- "Inductive arguments are weak by definition." No: strong inductive arguments, such as medical trial evidence, are the basis of science.
- "Disagreeing with the conclusion refutes the argument." You must locate the faulty premise or step.

## Disagreements and open questions
- Is deduction the "gold standard" or one tool among many? Some argue that most human reasoning is probabilistic, so classical logic is the wrong model for everyday thought.
- Is there one correct logic? Classical logic is standard, but relevance, intuitionist and paraconsistent logics have defenders (SEP: logic-classical and related entries).
- Is abduction a separate type of reasoning or a kind of induction? Philosophers of science disagree (SEP: abduction).
- How much should we trust the validity of reasoning we cannot check formally? This returns in the epistemology weeks.

## Visual and lab ideas
- **Argument highlighter.** The learner sees a short paragraph; clicking words colours them as premise, conclusion or noise. Instant feedback compares with a model answer.
- **Validity truth-table explorer.** A tiny diagram of an argument form; the learner toggles true/false for each statement and watches whether any row makes the premises true and the conclusion false (that row is a counterexample).
- **Venn diagram syllogism builder.** Drag circles for "fish", "fly", "salmon", and see why the conclusion must follow or not.
- **Sort the arguments.** Cards with short arguments to be dropped into deductive, inductive or abductive bins.

## Quiz seeds
1. Which is true of a valid argument? (a) its conclusion is true; (b) it has true premises; (c) it cannot have all true premises and a false conclusion; (d) it is persuasive. Answer c. A is wrong because valid arguments can have false premises. B is wrong because validity does not need true premises. D confuses logic with rhetoric.
2. "Every previous test of this vaccine showed it was safe, so the next test will probably show the same." This is: (a) deductive; (b) inductive; (c) invalid; (d) circular. Answer b. It aims at probability, so a and c misapply deductive categories; nothing is assumed in its own conclusion.
3. A sound argument is one that: (a) has a surprising conclusion; (b) is valid with all true premises; (c) is strong with a likely conclusion; (d) has been believed by experts. Answer b. C describes cogency for induction; a and d are irrelevant.
4. Evans et al. found that people judging syllogisms tended to: (a) ignore the conclusion; (b) accept believable but invalid conclusions too often; (c) always judge by logic; (d) reject all conclusions. Answer b (belief bias; Evans et al. found believable conclusions accepted more often, even when invalid).
5. Written: Take any op-ed paragraph. Identify the conclusion, state the premises including one unstated, and say whether the argument is better judged as deductive or inductive.

## Flashcard seeds
- What is a premise? A statement offered as a reason for a conclusion.
- Define a valid argument. One where it is impossible for all premises to be true and the conclusion false.
- What makes an argument sound? It is valid and all premises are true.
- Inductive strength versus deductive validity? Strength is a matter of degree; validity is all or nothing.
- What is abduction? Inferring the hypothesis that best explains an observation.
- What is the counterexample method? Show an invalid form by building a same-form argument with true premises and a false conclusion.
- What is an enthymeme? An argument with an unstated premise.
- What is belief bias? Judging an argument by whether you like the conclusion, not by its form.

## Go deeper
- Paper: Evans, Barston and Pollard (1983), doi 10.3758/BF03196976. Shows the psychology of how people fail to separate logic from belief.
- Book chapter: *forall x* (open textbook), chapters on arguments and validity, https://forallx.openlogicproject.org/ (free). A clear introduction to validity.
- Lecture video: Crash Course Philosophy #2, "How to Argue - Philosophical Reasoning" (about ten minutes), https://thecrashcourse.com/courses/how-to-argue-philosophical-reasoning-crash-course-philosophy-2/ (free; page confirmed to load with an embedded video), followed by #3, "How to Argue - Induction & Abduction", https://thecrashcourse.com/courses/how-to-argue-induction-abduction-crash-course-philosophy-3/. Both are short introductions to deduction versus induction and abduction. The video contents were not watched here, only the titles and page loads were confirmed.

## Sources
toulmin1958, evans1983, sep-logic-classical, sep-aristotle-logic, sep-frege, sep-abduction, sep-defeasible, forallx, crashcourse
