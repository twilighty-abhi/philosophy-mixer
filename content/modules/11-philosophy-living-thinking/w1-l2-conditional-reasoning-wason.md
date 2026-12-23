---
title: Conditional reasoning and the Wason task
minutes: 40
summary: The logic of "if... then", the two valid patterns and the two tempting invalid ones, and a famous card puzzle that most clever adults get wrong until the same logic is dressed as a rule about drinking.
---

Four cards lie on a table. Each has a letter on one side and a number on the other. You can see:

**E**, **K**, **4**, **7**

Someone tells you a rule: "If a card has a vowel on one side, it has an even number on the other."

Which cards must you turn over to find out whether the rule is true? Turn over only the ones you need. Decide now, before you read on, and write your answer down.

```check
{"id": "hook", "q": "Which cards must you turn over to test the rule \"if vowel, then even number\"?", "options": ["E only", "E and 4", "E and 7", "All four"], "answer": 2, "explain": "E and 7. The E could have an odd number behind it, and the 7 could have a vowel behind it: either would break the rule. The 4 cannot break the rule whatever is on its back. If you chose E and 4, you gave the most common answer in the early studies."}
```

If you got it wrong, you are in very large company. This lesson explains the logic behind the right answer, and then what psychologists have learned from the fact that so many people miss it.

## The parts of a conditional

A **conditional** is a sentence of the form "if P, then Q". The part after "if" (P) is the **antecedent**. The part after "then" (Q) is the **consequent**.

"If it rained, the street is wet." The antecedent is "it rained". The consequent is "the street is wet".

A conditional makes a limited promise. It says that whenever P happens, Q happens too. It says nothing about what happens when P does not.

## Two valid patterns

Combine a conditional with one more premise and you get four classic argument patterns. Two are valid.

**Modus ponens** (Latin for roughly "the way of affirming"): If P then Q. P. So Q.
*If it rained, the street is wet. It rained. So the street is wet.*

**Modus tollens** ("the way of denying"): If P then Q. Not Q. So not P.
*If it rained, the street is wet. The street is dry. So it did not rain.*

Modus ponens feels obvious to nearly everyone. Modus tollens is just as valid, but people find it noticeably harder, and that difficulty is the key to the card puzzle.

## Two invalid patterns that look valid

The other two patterns look like their valid cousins, but they fail.

**Affirming the consequent**: If P then Q. Q. So P.
*If it rained, the street is wet. The street is wet. So it rained.* But a street cleaner might have gone past.

**Denying the antecedent**: If P then Q. Not P. So not Q.
*If it rained, the street is wet. It did not rain. So the street is dry.* Same street cleaner.

| Pattern | Form | Valid? |
|---|---|---|
| Modus ponens | If P then Q; P; so Q | Yes |
| Modus tollens | If P then Q; not Q; so not P | Yes |
| Affirming the consequent | If P then Q; Q; so P | No |
| Denying the antecedent | If P then Q; not P; so not Q | No |

The tool below shows why. Each box is one possible way the world could be. The conditional rules out only one box: the one where P is true and Q is false. Then the second premise rules out more. A pattern is valid when every box left standing makes the conclusion true. Pick a pattern, guess, then look.

```viz
conditional-pattern-grid
```

The grid shows the single most useful fact about conditionals: **"if P then Q" is broken only by a case where P is true and Q is false.** Nothing else can falsify it. So to test a conditional, you go looking for P-and-not-Q cases.

```myth
Myth: Affirming the consequent is always a silly mistake.
Fact: It is not valid, so it cannot guarantee anything. But in real life it can be weak evidence: a wet street really does make rain more likely. The error is treating that hint as proof.
```

## Back to the cards

Now apply that fact to the cards. The rule is "if vowel (P), then even number (Q)". The only thing that breaks it is a card with a vowel and an odd number.

- **E** is a vowel. If its back is odd, the rule is broken. Turn it.
- **K** is not a vowel. The rule says nothing about consonants. Leave it.
- **4** is even. A consonant on its back breaks nothing, because the rule never said only vowels get even numbers. Leave it.
- **7** is odd. If its back is a vowel, the rule is broken. Turn it. This is modus tollens in action: if the rule holds and this card is not even, it must not be a vowel.

The correct choice is always the P card and the not-Q card.

```study
{"who": "Wason", "year": "1968", "title": "Reasoning about a rule. Quarterly Journal of Experimental Psychology, 20(3)", "method": "People saw four cards, each with a letter on one side and a number on the other, plus a conditional rule, and chose which cards to turn over to test it.", "sample": "Not confirmed: the original paper could not be checked.", "result": "Only a small minority chose the logically correct pair. Most chose the card matching P, often together with the card matching Q. A secondary summary puts correct answers at under 10%.", "status": "replicated", "statusNote": "The low success rate on the abstract task has been replicated (for example in a 1993 review by Evans, Newstead and Byrne) and reproduced repeatedly since.", "href": "https://doi.org/10.1080/14640746808400161"}
```

A later summary of early studies, quoted in a review, gives a typical spread of answers. These figures come from secondary sources, not from the original papers, so read them as a rough picture.

```viz bars
{"title": "Typical answers to the letters-and-numbers task (Johnson-Laird and Wason 1970, as quoted in a review)", "series": ["Share of people"], "groups": [{"label": "E and 4", "values": [46]}, {"label": "E only", "values": [33]}, {"label": "E, 4 and 7", "values": [7]}, {"label": "E and 7 (correct)", "values": [4]}], "caption": "The two most common answers both include E, which is right, and both leave out 7, which is wrong. Choosing 4 is looking for a case that fits the rule rather than one that could break it."}
```

Two mistakes stand out. Picking the 4 is a search for confirmation: it is the card-turning version of affirming the consequent. Leaving out the 7 is a failure to use modus tollens.

## The same logic, made easy

Now try a version with exactly the same form. You are checking a bar. The rule is: "If a person is drinking beer, they must be over 18." The cards show *Beer*, *Cola*, *25 years* and *16 years*. Which do you check?

Far more people get this one right: the beer drinker (check their age) and the 16-year-old (check their drink). That is the P card and the not-Q card, the very answer that was so hard a minute ago.

```viz
wason-selection-lab
```

```study
{"who": "Griggs and Cox", "year": "1982", "title": "The elusive thematic-materials effect in Wason's selection task. British Journal of Psychology, 73", "method": "Selection tasks with familiar, real-world content. The best-known version used a drinking-age rule, with cards showing drinks and ages (experiment 3).", "sample": "Not confirmed: the original paper was not read.", "result": "In the drinking-age version, about 72% chose the correct cards, according to a secondary summary, compared with typically under 10% on abstract versions.", "status": "mixed", "statusNote": "The drinking-age effect is well known, but the word \"elusive\" in the title signals that other everyday rules did not help. Both points rest on secondary sources.", "href": "https://doi.org/10.1111/j.2044-8295.1982.tb01823.x"}
```

```check
{"id": "drink", "q": "In the drinking-age version, why do you not need to check the person drinking cola?", "options": ["Because cola drinkers are usually over 18", "Because the rule says nothing about people who are not drinking beer", "Because the cola card is the not-Q card"], "answer": 1, "explain": "The cola drinker is the not-P card. The rule only makes a demand of beer drinkers, so whatever this person's age, they cannot break it. That is the same reason you leave the K alone."}
```

## Why does content matter?

If the logic is identical, why is one version so much easier? There are several competing explanations.

The boldest is from Cosmides (1989), who proposed that the human mind contains a specialised mechanism, shaped by evolution, for **cheater detection**: spotting people who take a benefit without paying its cost. On this view, the drinking-age rule is easy because it is a social contract, and the 16-year-old is a possible cheater.

```study
{"who": "Cosmides", "year": "1989", "title": "The logic of social exchange: has natural selection shaped how humans reason? Cognition, 31", "method": "Many versions of the selection task, comparing social-contract rules (where someone could cheat) with plain descriptive rules.", "sample": "Not confirmed: the paper's numbers could not be read.", "result": "Performance was high when the rule was a social contract and a cheater could be detected.", "status": "disputed", "statusNote": "Critics argue that permission schemas (Cheng and Holyoak), relevance theory (Sperber, Cara and Girotto 1995) or general pragmatics explain the results without a special module. Cosmides and colleagues have replied.", "href": "https://doi.org/10.1016/0010-0277(89)90023-1"}
```

The rivals are worth knowing:

- **Pragmatic reasoning schemas.** People have learned general rules of thumb for permissions and obligations ("if you do this, you must have that"), and the drinking rule switches them on.
- **Relevance and familiarity.** Real-world content makes it clearer which cases matter.

Module 2 returns to the cheater-detection debate.

```myth
Myth: The Wason task shows that people are simply illogical.
Fact: The same logical structure is hard in one setting and easy in another. That makes a blanket verdict wrong. What the task shows is that abstract conditionals are hard, and that content changes how we reason.
```

```myth
Myth: The drinking-age result proves evolutionary psychology is right.
Fact: Cheater detection is one explanation among several, and the debate is still open.
```

## How to use this

Two habits come out of this lesson.

First, when someone states a rule ("if you work hard, you will succeed"), the only real test is a case where the condition holds and the result does not. Supporting examples, however many, cannot prove it.

Second, notice when you are reasoning from the consequent. "Successful people get up early, and I know an early riser who is rich" has the shape of affirming the consequent. It might be a hint. It is never a proof.

Lesson 1 showed belief bias: people judge syllogisms by how believable the conclusion feels. The Wason task shows the same fragility from another side. Human reasoning is strongly shaped by what the problem is *about*, not just by its form.

```note What researchers still argue about
**Is the poor abstract performance a fact about reasoning, or about the task?** The task assumes a very particular, strict reading of "if". Ordinary speech does not always use "if" that way, so some of the "errors" may reflect a different but sensible reading.

**One special mechanism or general ones?** Whether there is a dedicated cheater-detection mechanism, or general reasoning tools that social content happens to switch on, is still unsettled.

**Fast and slow thinking.** Accounts that split reasoning into a fast intuitive system and a slow analytic one are popular, but they are contested too. Module 4 covers them.
```
