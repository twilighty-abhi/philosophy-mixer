---
title: Measuring intelligence
minutes: 40
summary: What an IQ score is, how it is built, and what it can and cannot predict. You will meet the positive manifold and g, learn what reliability and validity mean, and see why the size of IQ's link to job performance is still argued over.
---

Give one person four tasks: a vocabulary test, a puzzle with shapes, a memory test and a test of how fast they can react.

These look like four different skills. Being good with words seems to have little to do with spotting patterns in shapes, or with quick reactions.

```check
{"id": "hook", "q": "Across thousands of people, how do you think scores on these four tasks relate to each other?", "options": ["They are unrelated: doing well on one says nothing about the others", "People who do well on one tend to do somewhat better on the others too", "People who do well on one tend to do worse on the others, because abilities trade off"], "answer": 1, "explain": "Scores on different mental tests correlate positively. This pattern is called the positive manifold, and it is one of the most replicated findings in psychology. What causes it is the open question."}
```

Why does that happen? And does whatever causes it deserve the name "intelligence"?

## The positive manifold and g

In 1904 Charles Spearman noticed that children's scores on very different school tests went up and down together. Someone good at one tended to be good at the others.

That pattern is called the **positive manifold**: scores on different mental tests all correlate positively. Spearman proposed a single common factor behind it, which he called **g**, for general intelligence, plus skills specific to each test.

```study
{"who": "Spearman", "year": "1904", "title": "\"General intelligence\", objectively determined and measured. American Journal of Psychology", "method": "Spearman looked at the correlations between schoolchildren's scores on a range of tests.", "sample": "Schoolchildren. The sample size is not given in the research brief.", "result": "The scores all correlated positively. Spearman proposed a general factor, g, plus test-specific abilities.", "status": "replicated", "statusNote": "The positive manifold is one of the most replicated results in psychology. What g actually is remains disputed.", "href": "https://doi.org/10.2307/1412107"}
```

A **correlation**, written r, measures how closely two things go up and down together. It runs from 0 (no relationship) to 1 (perfect). Negative values mean one goes up as the other goes down. By common convention, about .1 is small, .3 moderate and .5 large.

```myth
Myth: g is a thing in the brain, like an organ.
Fact: g is a statistical regularity: the shared part of people's scores across many tests. What causes it is unknown.
```

## A hierarchy of abilities

g is not the whole picture. Carroll (1993) reanalysed hundreds of datasets and proposed a **three-stratum model**. At the top sits g. In the middle are about eight broad abilities, such as fluid reasoning, crystallised knowledge, memory and processing speed. At the bottom are many narrow skills.

Two of those broad abilities are worth knowing by name:

- **Fluid intelligence** (Gf) is reasoning with new problems, where knowing facts does not help.
- **Crystallised intelligence** (Gc) is accumulated knowledge and skill, such as vocabulary.

The **Cattell-Horn-Carroll (CHC)** model combines Carroll's hierarchy with the earlier fluid-crystallised distinction from Cattell and Horn. McGrew (2009) describes how it developed and how it is now used to design tests.

## What an IQ score is

An **IQ test** has many subtests, given under standard conditions. Your raw score is then compared with a **norm group**: a large sample of people of similar age who took the same test. Building that comparison is called **norming**. Your position in the norm group is converted to a scale with a mean of 100 and a standard deviation of 15.

The **standard deviation** is a measure of spread. On a normal, bell-shaped distribution, about two-thirds of people fall within one standard deviation of the mean, so between 85 and 115.

So an IQ is a **relative position**, not an amount of brain. An IQ of 130 means roughly the top 2% of the norm group. Move the score slider below to see this.

```viz
intelligence-iq-curve
```

## Reliability: does it give the same answer twice?

A test is **reliable** if it gives consistent results. The same person retested should get a similar score, and the items in the test should hang together. Reliability is usually given as a number between 0 and 1.

Full-scale scores on well-made modern tests are highly reliable. Very short tests, or single puzzles, are not. Now move the reliability slider in the chart above. As reliability drops, the band of plausible scores for the same person widens fast. This is one reason a short online quiz says little about any one person.

```check
{"id": "reliability", "q": "A friend takes a short online puzzle test and gets 128, then retakes a similar one and gets 109. What is the most likely explanation?", "options": ["Their intelligence dropped between the two tests", "Short tests have low reliability, so single scores bounce around a lot", "The second test was rigged"], "answer": 1, "explain": "Low reliability means a wide band of plausible scores for the same person. Full-length, well-normed tests are far more consistent."}
```

## Validity: does it measure what matters?

A test is **valid** if it measures what it claims to and predicts what it should. **Predictive validity** is the correlation between a test score now and an outcome later.

### School

Ian Deary and colleagues (2007) followed more than 70,000 English children.

```study
{"who": "Deary, Strand, Smith and Fernandes", "year": "2007", "title": "Intelligence and educational achievement. Intelligence", "method": "Cognitive test scores at age 11 were linked to national exam results at age 16.", "sample": "More than 70,000 English children.", "result": "A general cognitive factor at 11 correlated about .81 with a general exam-achievement factor at 16. Both factors were statistically corrected for measurement error, which raises the correlation compared with raw scores.", "status": "replicated", "statusNote": "Other studies reach similar conclusions. The .81 figure comes from several secondary descriptions of the paper rather than its abstract. No formal replication project was found.", "href": "https://doi.org/10.1016/j.intell.2006.02.001"}
```

### Life outcomes

Tarmo Strenze (2007) pooled long-term studies that measured intelligence first and success later.

```study
{"who": "Strenze", "year": "2007", "title": "Intelligence and socioeconomic success: a meta-analytic review of longitudinal research. Intelligence", "method": "A meta-analysis of longitudinal studies: intelligence measured first, education, occupation and income measured later.", "sample": "Many longitudinal studies pooled. The number is not given in the research brief.", "result": "Corrected correlations across all studies: .56 with education, .43 with occupation and .20 with income. In the best studies: .56, .45 and .23.", "status": "replicated", "statusNote": "Other meta-analyses reach similar conclusions. The author's own reading is that IQ is a powerful predictor, but not overwhelmingly better than parental socioeconomic status or school grades.", "href": "https://doi.org/10.1016/j.intell.2006.09.004"}
```

These are averages with wide scatter. A correlation of .5 sounds large, and by convention it is. But it still leaves a lot unexplained. Pick a figure below to see what each one looks like as a cloud of people.

```viz intelligence-correlation-scatter
{"title": "What these correlations look like", "xLabel": "IQ-type score", "yLabel": "outcome", "options": [{"label": "School exams at 16: .81", "r": 0.81, "note": "Deary and colleagues 2007, between corrected general factors."}, {"label": "Education: .56", "r": 0.56, "note": "Strenze 2007, all studies, corrected."}, {"label": "Job performance, older estimate: .51", "r": 0.51, "note": "Schmidt and Hunter 1998, corrected."}, {"label": "Occupation: .43", "r": 0.43, "note": "Strenze 2007, all studies, corrected."}, {"label": "Job performance, revised: .31", "r": 0.31, "note": "Sackett and colleagues' revised estimate."}, {"label": "Job performance, 21st-century studies: .22", "r": 0.22, "note": "Sackett and colleagues 2023."}, {"label": "Income: .20", "r": 0.2, "note": "Strenze 2007, all studies, corrected."}], "caption": "The r values are from the studies named. The dots are simulated people, not data, built to have exactly each correlation. Even at r = .56, many people in the top quarter on the test are not in the top quarter on the outcome."}
```

Two things to notice. First, square the correlation to get the share of variation the two measures have in common: .56 squared is about .31, so even the education figure leaves most of the variation to other things. Second, most of these figures are **corrected** correlations. Researchers adjust raw correlations upwards to allow for measurement error and other problems. That is a reasonable step, but it means the raw relationships seen in the data were smaller, and the size of the corrections can itself be argued over, as the next section shows.

### Work, and an argument about numbers

For decades the standard textbook figure for how well general mental ability predicts job performance was about **.51**, from a review by Schmidt and Hunter (1998). That figure includes statistical corrections. One of them is a correction for **range restriction**: in a company, you only see the job performance of people who were hired, which narrows the range of scores and makes correlations look smaller than they would be across everyone. The correction tries to undo that.

```study
{"who": "Sackett and colleagues", "year": "2022", "title": "Revisiting meta-analytic estimates of validity in personnel selection. Journal of Applied Psychology", "method": "A re-examination of the statistical corrections used in older meta-analyses of hiring methods.", "sample": "A re-analysis of earlier meta-analyses, not a new sample.", "result": "The range-restriction corrections used before were too large. Fixing them lowered average validity estimates for many selection methods by .10 to .20. The revised estimate for general cognitive ability was .31, and a later paper by the same group found .22 in studies from this century.", "status": "disputed", "statusNote": "This is the critique, and it is itself debated. The argument is about correction methods, not about whether the link is positive.", "href": "https://doi.org/10.1037/apl0000994"}
```

So the honest summary is that general cognitive ability predicts job performance positively, and the size of that link is disputed: about .51 with the older corrections, .31 with the revised ones, and .22 in studies from this century.

## Can education raise IQ?

IQ is quite stable in rank order across life, but it is not fixed. Stuart Ritchie and Elliot Tucker-Drob (2018) pooled 142 effect sizes from 42 datasets, with more than 600,000 participants, from studies designed to separate the effect of schooling from other factors. They found that each extra year of education raised IQ-type scores by roughly **1 to 5 points**. The designs varied a lot, so the size is uncertain, and whether these gains reach everyday thinking is less clear.

```myth
Myth: IQ is fixed at birth.
Fact: People's rank order is fairly stable across life, but scores can shift with education, health and environment. One meta-analysis found about 1 to 5 points per extra year of schooling.
```

```myth
Myth: IQ measures everything about a mind.
Fact: IQ tests measure a set of cognitive abilities. They do not measure creativity, wisdom, character or emotional skill.
```

## Putting it together

The positive manifold is real and robust. IQ tests built on it are reliable when they are long and well normed, and they predict school results strongly and life and work outcomes moderately. The large reviews by the American Psychological Association's task force (Neisser and colleagues 1996) and later by Nisbett and colleagues (2012) both state that IQ tests predict important outcomes. The arguments are about what g is, what causes differences, and how big the effects really are. The next lesson takes on the causes.

```note What researchers still argue about
**What is g?** A single process such as mental speed, a mixture of many overlapping processes, or something that emerges from how abilities interact as a network?

**How large is predictive validity?** The older .51 for job performance against the revised .31, and .22 from 21st-century data. The dispute is about statistical corrections.

**Are fluid and crystallised intelligence really separate?** Or are they two faces of g?

**Fairness.** Tests are designed to reduce bias, but how to interpret differences in average scores between groups is both a scientific and a political minefield. The next lesson treats it carefully.
```
