---
title: Measuring the unmeasurable: scales, reliability and validity
minutes: 40
summary: How psychologists put numbers on things nobody can see, such as anxiety or intelligence, and the two questions every measure must answer: is it consistent, and is it measuring the right thing?
---

Imagine a bathroom scale that always shows you 3 kg lighter than you really are. Step on it ten times and you get the same number ten times. It is perfectly consistent, and perfectly wrong.

Now imagine building a scale for anxiety, or curiosity, or intelligence, where you cannot even see the thing you are trying to weigh.

```check
{"id": "hook", "q": "The bathroom scale gives the same reading every time, but it is always 3 kg too low. Which describes it best?", "options": ["Accurate, because it is consistent", "Consistent, but not measuring your true weight", "Useless, because it gives the same number every time"], "answer": 1, "explain": "It is consistent, which psychologists call reliable, but its readings are systematically off, so it is not valid as a measure of your true weight. Consistency and correctness are two different properties."}
```

That distinction, between consistent and correct, is the heart of this lesson.

A note on sources before you start. This lesson leans on classic papers about measurement (Stevens 1946, Cronbach 1951, Cronbach and Meehl 1955, Campbell and Fiske 1959, Messick 1995, Borsboom and colleagues 2004). For this course, their publication details were checked, but the summaries of what they argue follow standard textbook accounts, not a fresh reading of each paper. The ideas are taught everywhere; just know that the descriptions are second-hand.

## Constructs: things you cannot see

Much of psychology studies **constructs**: concepts that cannot be observed directly, such as intelligence, anxiety or self-esteem. Nobody has ever seen a lump of self-esteem. Psychologists infer it from what people do and say, through an operational definition, the idea you met in week 4.

A questionnaire of statements such as "I feel good about who I am", each rated from "strongly disagree" to "strongly agree", is one operational definition of self-esteem. The question for this lesson is: how do you know such a questionnaire is any good?

## Four kinds of number

Not all numbers carry the same information. The usual way to sort them is into four **levels of measurement**, a scheme associated with Stevens (1946):

- **Nominal:** categories with no order. Eye colour, or a diagnosis. Numbering them (1 = blue, 2 = brown) does not make 2 "more" than 1.
- **Ordinal:** ordered categories, but the gaps are not equal. Finishing places in a race: first beat second, but maybe by a second, maybe by a minute.
- **Interval:** equal gaps, but no true zero. Temperature in Celsius: 20 to 30 degrees is the same step as 10 to 20, but 0 degrees does not mean "no temperature", so 20 is not "twice as hot" as 10.
- **Ratio:** equal gaps and a true zero. Reaction time or weight: 400 milliseconds really is twice 200.

The level matters because it limits which calculations make sense. Averaging eye colours is meaningless.

The awkward case is the rating scale, the familiar "1 = strongly disagree to 5 = strongly agree". Is the gap between 1 and 2 the same as between 4 and 5? Researchers usually treat such scales as interval and calculate averages, but equal spacing is an assumption, and people have argued about it for a long time.

```myth
Myth: A five-point agree-disagree scale gives you proper interval numbers.
Fact: It is often treated that way, but the equal gaps between options are an assumption, not a fact. Strictly, it may only be ordinal.
```

## Reliability: is it consistent?

**Reliability** means consistency. A reliable measure gives similar results when nothing real has changed. There are three common kinds:

- **Test-retest reliability:** the same people, measured on two occasions, get similar scores.
- **Internal consistency:** items that are meant to measure the same thing agree with each other. If someone strongly agrees with "I worry a lot", they should tend to agree with "I often feel anxious". The most common statistic for this is **Cronbach's alpha** (1951), which is widely used and has known limits.
- **Inter-rater reliability:** different observers rating the same behaviour give similar ratings.

Try test-retest reliability for yourself. Give a simulated questionnaire twice and see how random error affects the agreement between sittings.

```viz
test-retest-simulator
```

## Validity: is it measuring the right thing?

**Validity** is whether a measure captures what it claims to. It is the harder question, and it comes in several flavours:

- **Face validity:** the measure looks right on the surface. An anxiety questionnaire that asks about worrying has face validity. This is the weakest kind of evidence.
- **Content validity:** the measure covers the whole concept, not just one corner of it. A maths test made only of addition would lack content validity.
- **Criterion validity:** scores predict some outside standard. A driving test should predict who has fewer accidents.
- **Construct validity:** scores behave the way the theory of the construct says they should.

## Why consistent is not enough

Here is the key relationship. A measure that is inconsistent cannot be valid, because if it gives different answers each time, it cannot be reliably tracking anything. But a consistent measure can still be measuring the wrong thing, like the bathroom scale.

So reliability is **necessary but not sufficient** for validity. Explore the four combinations on the target below.

```viz
reliability-validity-target
```

```check
{"id": "target", "q": "A personality questionnaire gives almost identical scores when people take it a month apart, but its scores have nothing to do with how people actually behave. It is:", "options": ["Valid but not reliable", "Reliable but not valid", "Neither reliable nor valid"], "answer": 1, "explain": "Similar scores a month apart is high test-retest reliability. Failing to relate to real behaviour is a validity problem. Like the bathroom scale, it is consistently measuring something, just not what it claims to."}
```

```myth
Myth: A high Cronbach's alpha shows that a test is valid.
Fact: Alpha speaks only to internal consistency: whether the items hang together. A set of items can agree with each other perfectly and still measure the wrong thing.
```

## Building the case for construct validity

For most psychological constructs there is no perfect gold standard to compare against. There is no "true anxiety meter". So how do you show a questionnaire measures anxiety?

```study
{"who": "Cronbach and Meehl", "year": "1955", "title": "Construct validity in psychological tests. Psychological Bulletin, 52(4), 281-302", "method": "A conceptual paper on how to judge whether a test measures a construct when no perfect outside standard exists.", "sample": "None. It is a theoretical argument.", "result": "As usually summarised: validity is built up gradually, by testing whether scores relate to other measures and behaviours in the pattern the theory of the construct predicts.", "status": "not-tested", "statusNote": "A conceptual paper, so there is nothing to replicate. Its publication details were checked; the summary of its argument follows standard accounts.", "href": "https://doi.org/10.1037/h0040957"}
```

In practice, this means making predictions. If the questionnaire really measures anxiety, scores should be higher in people diagnosed with an anxiety disorder, should rise before a stressful exam, and should relate only weakly to unrelated things like height. Each confirmed prediction adds to the case. No single test settles it.

Four years later, Campbell and Fiske suggested a systematic way to check.

```study
{"who": "Campbell and Fiske", "year": "1959", "title": "Convergent and discriminant validation by the multitrait-multimethod matrix. Psychological Bulletin, 56(2), 81-105", "method": "A method paper. Measure several traits, each with several different methods (for example a self-report questionnaire and ratings by friends), and lay out how every measure correlates with every other.", "sample": "None needed to state the method.", "result": "As usually summarised: different methods measuring the same trait should agree (convergent validity), and measures of different traits should not correlate just because they use the same method (discriminant validity).", "status": "not-tested", "statusNote": "A methodological proposal, not a finding. Its publication details were checked; the summary follows standard accounts.", "href": "https://doi.org/10.1037/h0046016"}
```

This **multitrait-multimethod** idea protects against a sneaky mistake. Suppose your self-report anxiety score correlates with your self-report depression score. Is that because the two traits are related, or just because some people tend to tick high numbers on any questionnaire? Measuring each trait by more than one method lets you tell a real trait from a **method effect**.

## Arguments about what validity even is

Researchers still disagree about what validity means at root. As usually summarised, Messick (1995) widened the idea: validity is about the meaning and use of test scores, including the consequences of using them. Borsboom and colleagues (2004) argued for something simpler: a test is valid if the attribute really exists and differences in it cause the differences in scores. These summaries are second-hand, but the disagreement itself is real and ongoing.

## When measurement goes wrong in practice

```study
{"who": "Flake and Fried", "year": "2020", "title": "Measurement schmeasurement: questionable measurement practices and how to avoid them", "method": "A critical review, with a list of questions researchers and readers should ask about any measure.", "sample": "None. It is a review and set of recommendations.", "result": "The authors define questionable measurement practices, argue they are common, say they hide flexible choices by researchers and threaten cumulative science, and note they are largely ignored.", "status": "not-tested", "statusNote": "A review and argument, not an experiment. The abstract was checked; how often these practices occur in published studies was not re-checked for this course.", "href": "https://doi.org/10.1177/2515245920952393"}
```

Their worry is concrete. Researchers sometimes build a quick scale with no evidence behind it, change its items from one study to the next, or fail to report how it was scored. Then two studies that both claim to measure "wellbeing" may not be measuring the same thing at all, and a failed replication might simply be a different measure.

## Questions to ask of any measure

When you read a study, run through these:

1. **What exactly was measured, and how?** What was the operational definition?
2. **Is it consistent?** Is there evidence of reliability?
3. **Does it measure the right thing?** What evidence of validity is there, and was it gathered in people like the ones in this study?
4. **Was the measure changed?** Were items dropped, added or rescored?

```note What researchers still argue about
**Is a construct "real"?** When we measure intelligence or anxiety, are we measuring a thing that exists, or a useful summary of behaviour? This is partly a philosophical question, and module 10 touches on it.

**What validity is.** Is it a matter of degree built from many lines of evidence, an argument about how scores are used, or a causal link between an attribute and test scores? The views associated with Messick and with Borsboom pull in different directions.

**Measures across cultures.** How far should we trust a questionnaire in a group it was never checked in? Week 6 returns to who psychology studies.
```
