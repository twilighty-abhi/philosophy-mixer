---
title: Reasoning and rationality
minutes: 40
summary: Why do clever people fail a simple logic puzzle, and then solve the same puzzle easily when it is about drinking in a bar? This lesson uses the four-card task and belief bias to compare the main theories of how humans reason, and asks what reasoning is actually for.
---

Four cards lie on a table. Each has a letter on one side and a number on the other. You can see **E**, **K**, **4** and **7**.

Here is a rule: "If a card has a vowel on one side, it has an even number on the other."

Which cards must you turn over to find out whether the rule is being broken? Decide before you scroll. Commit to an answer.

```viz
reasoning-wason-selection
```

If you chose E and 4, you are in very good company. That is the most common wrong answer. This puzzle, the **Wason selection task**, has fuelled more than fifty years of research, and the pattern of people's errors says a lot about how reasoning works.

## Two kinds of reasoning

**Deductive reasoning** draws conclusions that must be true if the starting statements are true. The starting statements are called **premises**. "All dogs are mammals. Rex is a dog. So Rex is a mammal." If the premises are true, the conclusion cannot be false.

**Inductive reasoning** draws conclusions that are probably true. "Every swan I have seen is white, so the next swan will probably be white." Useful, but it can fail.

Everyday thinking mixes both. The four-card task is a deduction problem.

## The four-card task, solved

The right answer is **E and 7**.

E must be turned because it is a vowel. If there is an odd number on the back, the rule is broken.

7 must be turned because it is odd. If there is a vowel on the back, the rule is broken.

K does not matter. The rule says nothing about consonants.

4 is the trap. The rule says vowels must have even numbers. It does not say even numbers must have vowels. A consonant behind the 4 breaks nothing.

In the classic abstract version, reviews report that fewer than one in ten people choose correctly (Wason 1968). Many choose E and 4. They look for cards that could *confirm* the rule, rather than cards that could *break* it.

```study
{"who": "Wason", "year": "1968", "title": "Reasoning about a rule. Quarterly Journal of Experimental Psychology", "method": "People were shown four cards and an abstract rule of the form \"if P then Q\" and asked which cards they needed to turn to test it.", "sample": "Not confirmed. The original paper could not be opened.", "result": "Most people failed to pick the card that could falsify the rule. Later reviews put the correct rate under 10%.", "status": "replicated", "statusNote": "Failure on the abstract version recurs throughout the later literature. No formal replication project was found, so this is a judgement from reviews.", "href": "https://doi.org/10.1080/14640746808400161"}
```

## Change the content, change the result

Now look at the everyday version in the tool above. The rule is about drinking: if someone is drinking beer, they must be over the legal age. The cards show "beer", "cola", an older person and a younger person.

Most people find this one easy. You check the beer drinker's age and the young person's drink. That is exactly the same logical pattern as E and 7.

Griggs and Cox (1982) used a drinking-age rule like this and found performance improved greatly. A figure of about three-quarters correct is often quoted, but it could not be confirmed against the paper, so treat it as approximate. The improvement seems to need a familiar rule about **permission or obligation**. Simply making the content realistic does not reliably help.

```check
{"id": "content", "q": "The abstract and drinking-age versions of the four-card task have the same logical structure. What best explains why the drinking-age version is so much easier?", "options": ["The drinking-age version has fewer cards", "People reason well about familiar rules of permission and obligation, even when they struggle with the same logic in the abstract", "People are more motivated by alcohol"], "answer": 1, "explain": "Both versions have four cards and the same structure. The difference is content: a familiar permission rule makes it obvious that you are looking for violators. Why that works is debated, as the next section shows."}
```

```myth
Myth: The four-card task shows that people cannot reason about rules.
Fact: People do poorly on the abstract version but well on familiar permission rules with the same logic. Reasoning depends heavily on content and on what the task seems to ask.
```

## Why does content help? Three answers

**Cheater detection.** Leda Cosmides (1989) argued that humans evolved a specialised mechanism for detecting cheaters in social exchange. Social exchange rules have the form "if you take the benefit, you must pay the cost". On this view, we do well when a rule has that form because a dedicated mental tool kicks in.

**Permission rules in general.** Rivals argue that we do not need a special cheater detector. We simply reason well about permissions and obligations, or about familiar, high-stakes situations. The data fit more than one account.

```study
{"who": "Cosmides", "year": "1989", "title": "The logic of social exchange: has natural selection shaped how humans reason? Cognition", "method": "Selection tasks with rules framed as social exchanges (benefits and costs), compared with other rules.", "sample": "The sample size is not given in the research brief.", "result": "Performance was much better on cost-benefit rules, which Cosmides interpreted as evidence for an evolved cheater-detection mechanism.", "status": "mixed", "statusNote": "The effect of rule content recurs. The evolutionary interpretation is contested by accounts based on permission schemas and relevance. This status is a judgement about the debate, not the result of a replication project.", "href": "https://doi.org/10.1016/0010-0277(89)90023-1"}
```

**Reasoning as probability.** Mike Oaksford and Nick Chater (1994) turned the question round. Maybe people are not bad logicians but good information-seekers. In real life, the things a rule mentions, like vowels or even numbers, tend to be rare. If they are rare, checking the cards that could confirm the rule can be the most informative thing to do. On this view, the "error" is a sensible strategy for a slightly different problem from the one the experimenter set.

```myth
Myth: Confirmation bias is just stupidity.
Fact: When the cases a rule mentions are rare, checking confirming cases can be an efficient strategy. And people are much better at spotting flaws in other people's arguments than in their own.
```

## Mental models

A fourth account focuses on how people represent a problem. Philip Johnson-Laird (2010) proposed that people reason by building small **mental models**: simple internal pictures of the situations that could be true. They then check whether a conclusion holds in all of them.

Errors happen because **working memory**, the small mental workspace you met in week 2, limits how many possibilities you can hold at once. So people consider only the most obvious ones. For "if vowel then even", the obvious case is a vowel with an even number. The case that breaks the rule, an odd number with a vowel behind it, is easy to leave out.

## Belief bias: when your opinions grade the logic

A **syllogism** is a short argument with two premises and a conclusion. An argument is **valid** if the conclusion must follow from the premises, whether or not the premises are true.

Evans, Barston and Pollard (1983) gave people syllogisms that varied in two ways. The conclusion was either valid or invalid, and either believable or unbelievable. People were asked to judge only whether the conclusion followed logically.

```viz bars
{"title": "How often conclusions were accepted (Evans, Barston and Pollard 1983)", "series": ["Believable conclusion", "Unbelievable conclusion"], "groups": [{"label": "Logically valid", "values": [89, 56]}, {"label": "Logically invalid", "values": [71, 10]}], "caption": "Percentages from a table in a later paper that cites the 1983 study; the original paper and its sample size were not checked. If people judged only the logic, the two bars in each pair would be the same height."}
```

Believable conclusions were accepted 71% of the time even when they did not follow. Unbelievable conclusions were accepted only 56% of the time even when they did. This is **belief bias**: judging whether an argument is valid by how believable its conclusion is.

```study
{"who": "Evans, Barston and Pollard", "year": "1983", "title": "On the conflict between logic and belief in syllogistic reasoning. Memory and Cognition", "method": "People judged whether the conclusions of syllogisms followed logically. Conclusions varied in validity and in believability.", "sample": "Not confirmed.", "result": "Believability strongly affected acceptance: 89% for valid-believable, 71% for invalid-believable, 56% for valid-unbelievable and 10% for invalid-unbelievable (figures from a later paper's table).", "status": "replicated", "statusNote": "Belief bias has been found in many later studies. What it means is disputed: Dube, Rotello and Heit (2010) argued it is mainly a shift in willingness to say \"valid\", not a change in reasoning accuracy, and Klauer and Kellen (2011) replied disputing that analysis.", "href": "https://doi.org/10.3758/BF03196976"}
```

```check
{"id": "belief", "q": "Someone accepts \"All cigarettes are inexpensive\" as following from premises that do not actually support it, because they already think cigarettes are cheap. What is this?", "options": ["Belief bias: the believability of the conclusion is driving the judgement of logic", "Confirmation bias in the four-card task", "Inductive reasoning"], "answer": 0, "explain": "The person is judging the argument by whether they like the conclusion, not by whether it follows. That is belief bias."}
```

Many researchers explain results like these with two kinds of thinking: fast, intuitive processes and slower, effortful reasoning (Evans 2008). Module 4 covers this **dual-process** framework and its critics in detail.

## What is reasoning for?

If reasoning is this biased, why do we have it? Hugo Mercier and Dan Sperber (2011) proposed the **argumentative theory**. Reasoning evolved mainly to produce arguments that persuade others and to evaluate other people's arguments, not to find the truth on your own.

That would explain a lot. We are biased when defending our own view, because a lawyer does not search for the other side's best case. We are sharper when judging a stranger's argument. And groups that argue with each other can reason better than individuals alone. The theory is influential, but the original article drew many critical replies, so it is **disputed**.

## Putting it together

People are not simply illogical. Performance swings with content, with what the task seems to ask, and with what we already believe. The open question is which standard to judge reasoning by: classical logic, probability, or success at persuading and evaluating others.

```note What researchers still argue about
**Which standard?** Should human reasoning be judged against classical logic, against probability, or against something else? Oaksford and Chater argue for probability. Others defend logic with extra assumptions.

**Innate cheater detectors?** Evolutionary psychologists and theorists who stress learned permission schemas disagree about why social-contract rules are easy.

**Is belief bias about reasoning or about responding?** The signal-detection critique says people mostly shift their willingness to say "valid". Its critics say the analysis is flawed. The question is open.

**Is reasoning for argument?** The argumentative theory is influential but not settled.
```
