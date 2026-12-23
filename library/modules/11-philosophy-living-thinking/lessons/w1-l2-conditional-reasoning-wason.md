---
module: 11
week: 1
lesson: 2
title: Conditional reasoning and the Wason task
objectives:
  - Name modus ponens, modus tollens, affirming the consequent and denying the antecedent.
  - Describe Wason's selection task and the usual wrong answers.
  - Explain why the same logic is easier in a social-rule setting.
  - Describe how belief can distort judgments of validity.
---

## Hook
Four cards lie on a table. Each has a letter on one side and a number on the other. You see: **E**, **K**, **4**, **7**. A rule says: "If a card has a vowel on one side, it has an even number on the other." Which cards must you turn over to check the rule? Most intelligent adults get this wrong, and the way they get it wrong tells us something about the mind.

## Core ideas
1. **Conditional.** A sentence of the form "if P then Q". P is the *antecedent*, Q the *consequent*.
2. **Two valid patterns.**
   - *Modus ponens* (affirming the way): If P then Q; P; therefore Q. (If it rains the street is wet; it rains; so it is wet.)
   - *Modus tollens* (denying the way): If P then Q; not Q; therefore not P. (The street is dry, so it did not rain.)
3. **Two invalid patterns that look valid.**
   - *Affirming the consequent*: If P then Q; Q; therefore P. (The street is wet, so it rained. A street cleaner might have been past.)
   - *Denying the antecedent*: If P then Q; not P; therefore not Q. (It did not rain, so the street is dry. Same cleaner.)
4. **What falsifies a conditional.** "If P then Q" is broken only by a case with P true and Q false. So to test the rule you look for cases with P and not-Q.
5. **The selection task answer.** For "vowel implies even", turn the **E** (could have an odd number behind) and the **7** (could have a vowel behind). The **4** cannot break the rule whatever is behind it, and **K** is irrelevant. The correct choice is P and not-Q.
6. **What people actually do.** The typical answer is E alone, or E and 4. Choosing 4 is a sign of seeking confirming cases (affirming the consequent); neglecting 7 is failing modus tollens.
7. **Content matters.** Make the rule a social one ("If someone is drinking beer, they must be over 18") and cards showing *beer*, *cola*, *25 years*, *16 years* produce many more right answers. Explanations include:
   - Evolved cheater-detection (Cosmides): the mind contains a specialised module for spotting people who take a benefit without paying a cost.
   - Pragmatic reasoning schemas (permission and obligation).
   - Relevance theory and plain familiarity.
8. **Belief bias** (also in lesson w1-l1) shows the same fragility with syllogisms: we judge validity by how believable the conclusion feels.

A quick reference:

| Pattern | Form | Valid? |
|---|---|---|
| Modus ponens | P→Q, P ⊢ Q | Yes |
| Modus tollens | P→Q, ¬Q ⊢ ¬P | Yes |
| Affirming the consequent | P→Q, Q ⊢ P | No |
| Denying the antecedent | P→Q, ¬P ⊢ ¬Q | No |

## Key studies
- **Wason, P. C. (1968)**, "Reasoning about a rule", *Quarterly Journal of Experimental Psychology* 20(3):273-281. DOI 10.1080/14640746808400161 (verified by Crossref). Design: people saw four cards (letter/number) and a rule, and chose which to turn. Finding: only a small minority selected the logically correct pair (Wikipedia, "Wason selection task": "not even 10%" of subjects); most chose the confirming card, often together with the consequent card. A later summary (Johnson-Laird and Wason 1970, as quoted in a review found by search) gives the typical spread as about 46 percent choosing the vowel and the even number, 33 percent the vowel alone, 7 percent vowel, even number and odd number, and 4 percent the correct vowel and odd number. A different, secondary source (psychologyinaction.org, citing Wason and Shapiro 1971) also gives about 4 percent correct. Sample size of the 1968 study: not confirmed (the paper could not be opened). Replication status: replicated. Wikipedia reports that the low success rate was replicated (Evans, Newstead and Byrne 1993), and the abstract task has been reproduced repeatedly in later work.
- **Griggs, R. A. and Cox, J. R. (1982)**, "The elusive thematic-materials effect in Wason's selection task", *British Journal of Psychology* 73:407-420. DOI 10.1111/j.2044-8295.1982.tb01823.x (verified). Design: selection-task versions with thematic content; the best-known is the drinking-age rule with cards showing drinks and ages (Experiment 3). Finding: performance rose sharply compared with abstract versions; about 72 percent chose the correct cards in the drinking-age version (figure from a secondary summary at psychologyinaction.org, citing Experiment 3; the paper itself was not read, and sample sizes are not confirmed). Summaries describe the drinking-age problem as the notable exception to the usual poor performance (typically under 10 percent on abstract versions). Replication status: mixed. The drinking-age facilitation is well known, but the paper's title ("elusive") signals that other thematic rules did not help; I confirmed the title and the drinking-age result only through secondary sources.
- **Cosmides, L. (1989)**, "The logic of social exchange: has natural selection shaped how humans reason?", *Cognition* 31:187-276. DOI 10.1016/0010-0277(89)90023-1 (verified). Design: many selection-task variants, social-contract rules versus descriptive rules. Finding: performance was high when the rule was a social contract and a cheater could be detected. Replication status: disputed. Critics argue that permission schemas (Cheng and Holyoak), relevance theory (Sperber, Cara and Girotto 1995) or general pragmatics explain the data without a dedicated cheater-detection module; Davies et al. (1995) called the argument "theoretically incoherent" (Wikipedia, "Wason selection task"), and Cosmides and colleagues have published replies. Sources: Wikipedia and search summaries of the critique literature; Module 2b covers the debate. Performance numbers from the 1989 paper: not confirmed (the PDF is a scan and could not be read). Verified: true for the citation; status confirmed from secondary sources only.
- **Evans, Barston and Pollard (1983)**, DOI 10.3758/BF03196976, belief bias (see w1-l1 for the figures and their caveats).

## Common misconceptions
- "People are simply illogical." Performance is context dependent; the same logical structure is easy in some settings, so a blanket verdict is wrong.
- "Wason's task shows that people cannot test hypotheses." It shows that abstract conditionals are hard; the task also asks for a very particular reading of "if" (material conditional), which ordinary speech does not always use.
- "The task proves evolutionary psychology." Cheater detection is one explanation among several.
- "Affirming the consequent is always silly." In real life it is weak but nonzero evidence: wet street really does raise the probability of rain.

## Disagreements and open questions
- Is the poor abstract performance a sign of how we reason, or a trick of the artificial task? Oaksford and Chater (1994, *Psychological Review*) argue people choose cards to maximise expected information, a Bayesian reading, not to apply logic (still unconfirmed: the paper's text and abstract could not be opened; Wikipedia's selection-task article cites it only for the point that people do not read "if" as the material conditional).
- Is there a cheater-detection module (Cosmides) or domain-general mechanisms? Still open.
- Dual-process accounts (fast intuitive versus slow analytic reasoning) are popular but themselves contested (Module 4 covers these).

## Visual and lab ideas
- **Wason card lab.** Four cards on screen; learner clicks to flip any set. A reveal shows what hides behind each and whether it could have broken the rule. A second round uses the drinking-age version so the learner feels the difference.
- **Pattern sorter.** The learner drags example arguments into four boxes (the four patterns) and receives a counterexample if wrong.
- **Rule-breaker animation.** A grid of all P/Q cases with the single falsifying cell lit in red.

## Quiz seeds
1. "If the alarm sounds, the door is open. The door is closed." What follows? (a) the alarm did not sound; (b) the alarm sounded; (c) nothing; (d) the door is broken. Answer a (modus tollens). B is the invalid reversal; c fails to apply the valid pattern; d is irrelevant.
2. Which pattern is invalid? (a) modus ponens; (b) modus tollens; (c) affirming the consequent; (d) hypothetical syllogism. Answer c.
3. In the E, K, 4, 7 task, which pair is correct for "vowel implies even"? (a) E and 4; (b) E and 7; (c) K and 4; (d) E only. Answer b. A tests a confirmation and cannot falsify; c checks irrelevant cards; d ignores the 7.
4. People do better when the same rule is framed as drinking-age enforcement. A proposed reason is: (a) beer improves logic; (b) social-rule content cues violation detection; (c) people learn modus tollens at bars; (d) the task is shorter. Answer b.
5. Written: Explain in your own words why choosing the card showing 4 cannot falsify "if vowel then even".

## Flashcard seeds
- What is modus ponens? If P then Q; P; so Q.
- What is modus tollens? If P then Q; not Q; so not P.
- What is affirming the consequent? The invalid move from "if P then Q" and Q to P.
- What single case falsifies "if P then Q"? P true and Q false.
- Which cards answer the Wason task? The P card and the not-Q card.
- Why is the drinking-age version easier? Social-rule content seems to cue checking for rule violators.
- What did Cosmides propose? A cheater-detection mechanism shaped by evolution.
- What is belief bias? Judging validity by how believable the conclusion is.

## Go deeper
- Paper: Wason (1968), doi 10.1080/14640746808400161. Short and readable original.
- Book chapter: *forall x*, chapters on conditionals and truth tables, https://forallx.openlogicproject.org/ (free).
- Lecture video: Crash Course Philosophy #2, "How to Argue - Philosophical Reasoning", https://thecrashcourse.com/courses/how-to-argue-philosophical-reasoning-crash-course-philosophy-2/ (free). It introduces valid and invalid arguments in general. No free lecture specifically on the Wason selection task was found in the course library.

## Sources
wason1968, griggs1982, cosmides1989, evans1983, forallx, crashcourse
