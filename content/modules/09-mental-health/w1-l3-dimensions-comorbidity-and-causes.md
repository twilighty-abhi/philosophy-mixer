---
title: Beyond boxes, dimensions, comorbidity and causes
minutes: 40
summary: Diagnoses overlap so often that many researchers now think in scales rather than boxes. This lesson covers comorbidity, the dimensional models built to handle it, and why mental health problems almost never have a single cause.
---

A person diagnosed with depression has a good chance of also meeting criteria for an anxiety disorder. Many people with one diagnosis collect a second, and sometimes a third.

If the diagnostic boxes described real, separate illnesses, you would expect them to stay mostly separate. So why do they keep overlapping?

```check
{"id": "hook", "q": "Which explanation for frequent overlap between diagnoses do you find more likely before reading on?", "options": ["Several separate illnesses happen to strike the same unlucky people", "The boxes are slices of a smaller number of underlying problems", "Both are possible, and the data are needed to decide"], "answer": 2, "explain": "Both readings are possible, and researchers argue about them. This lesson shows why a growing group leans towards the second, while the question is still open."}
```

## Comorbidity is the norm

**Comorbidity** means meeting criteria for more than one diagnosis, either at the same time or over a lifetime. It is not rare. It is the usual pattern.

The US National Comorbidity Survey Replication, which interviewed 9,282 adults, gives a clear way to see it. Look at the lifetime figures for four broad groups of disorder below.

```viz bars
{"title": "Lifetime prevalence by group of disorder, US adults (Kessler and colleagues 2005)", "series": ["Share who met criteria at some point in life"], "groups": [{"label": "Anxiety", "values": [28.8]}, {"label": "Impulse-control", "values": [24.8]}, {"label": "Mood", "values": [20.8]}, {"label": "Substance use", "values": [14.6]}, {"label": "Any disorder", "values": [46.4]}], "max": 60, "caption": "Real figures from the survey abstract. The four groups add up to 89%, but only 46.4% of people had any disorder. The gap exists because many people fall into more than one group."}
```

Add the first four bars together and you get 89%. Yet only 46.4% of people had any disorder at all. The only way both numbers can be true is if many of the same people appear in several bars.

The survey points the same way in another detail. Conditions that started later in life were mostly in people who already had an earlier condition. The projected lifetime risk of any disorder by age 75 was 50.8%, only a little above the 46.4% observed. One reading is that the same people collect more diagnoses over time, rather than many new people becoming unwell.

```check
{"id": "overlap", "q": "Lifetime anxiety (28.8%), impulse-control (24.8%), mood (20.8%) and substance use (14.6%) disorders add up to 89%, but 'any disorder' is 46.4%. What does that tell you?", "options": ["The survey made an arithmetic mistake", "Many people met criteria in more than one group", "Most people have no disorder at all, so the groups must be wrong"], "answer": 1, "explain": "The difference is overlap. If nobody had more than one, the groups would add up to the 'any disorder' figure. They add up to nearly twice that."}
```

## Two ways to read the overlap

There are two readings.

The first is that several real, separate illnesses tend to strike the same people. On this view, a person with both depression and an anxiety disorder simply has two conditions, the way someone can have both asthma and a broken wrist.

The second is that the categories are artificial slices of a smaller number of deeper problems. On this view, "depression" and "anxiety disorder" may be two names for different faces of one underlying difficulty. Diagnosing both would then be a bit like recording a fever and a headache as two separate illnesses when both come from the same flu.

The two readings make different predictions. If the boxes were fully independent, overlap would be close to what chance alone produces. If they are slices of something deeper, overlap should be common and follow a pattern: some kinds of problem should cluster together far more than others. The second reading leads to a different way of describing mental health.

## Categories and dimensions

A **category** is an either-or label: you are in the box or you are not. A **dimension** is a continuum, like height or blood pressure, where everyone has some amount.

Many symptoms, including worry, low mood and impulsivity, are spread smoothly across the population. There is no sharp natural gap between "case" and "non-case". Switch between the two views below and move the cut-off.

```viz
psychopathology-categories-dimensions
```

A category view forces two strange results. People A and B are almost identical but get different labels. People B and C are very different but get the same label.

```myth
Myth: Thinking in dimensions means there is no such thing as a disorder.
Fact: People still need cut-offs to decide who gets help, just as medicine uses cut-offs on blood pressure, which is also a continuum. The difference is that the cut-off is seen as a practical choice, not a line found in nature.
```

## HiTOP: a map built from the data

The **Hierarchical Taxonomy of Psychopathology (HiTOP)** is a model from a research consortium. Instead of starting from committee-agreed boxes, it groups symptoms by how they actually go together in data.

Specific syndromes, such as panic or depression, sit beneath broader **spectra**. Examples include:

- **Internalizing**: problems turned inwards, including distress and fear
- **Externalizing**: problems acted outwards, including rule-breaking and substance use
- **Thought disorder**

The aims are to reduce the variety within each label, to make comorbidity expected rather than puzzling, and to avoid arbitrary cut-offs.

```study
{"who": "Kotov and colleagues", "year": "2017", "title": "The Hierarchical Taxonomy of Psychopathology (HiTOP): a dimensional alternative to traditional nosologies. Journal of Abnormal Psychology, 126(4), 454-477", "method": "A review of studies that looked at how symptoms cluster together across many samples.", "sample": "Many existing datasets, pooled in a review.", "result": "Symptoms cluster into broad spectra, and categories blur into continua.", "status": "not-tested", "statusNote": "The structure has been found across many datasets, but this rests on the consortium's own review, so the support so far comes from the original group and not from an independent replication. The authors call it a work in progress, and it has not been tested as a replacement for clinical diagnosis.", "href": "https://doi.org/10.1037/abn0000258"}
```

```myth
Myth: HiTOP has replaced the DSM.
Fact: HiTOP is a research proposal. Clinics still use the DSM and the ICD.
```

## The p factor: one general tendency?

Caspi and colleagues looked at the Dunedin birth cohort, a group of people followed from birth. The cohort had 1,037 births, and about 1,000 people were in the analyses (that sample size comes from a secondary source), followed to age 38.

They found that one general factor, which they called **p**, could summarise a person's overall tendency to have many kinds of mental health problems. It is a bit like "g" in intelligence research, the general factor behind performance on many different tests.

```study
{"who": "Caspi and colleagues", "year": "2014", "title": "The p factor: one general psychopathology factor in the structure of psychiatric disorders? Clinical Psychological Science, 2(2), 119-137", "method": "A long-term cohort study, following people over 20 years from adolescence to midlife and modelling how their problems clustered.", "sample": "The Dunedin cohort, about 1,000 people followed to age 38.", "result": "A single general factor summarised liability to many kinds of problem, alongside three broader factors. Higher p predicted worse life outcomes.", "status": "mixed", "statusNote": "A general factor also appeared in a separate US national sample of adults (Lahey and colleagues 2012), though there the model fitted only modestly better than one without it. Whether p is real or an artefact of the statistical method is debated.", "href": "https://doi.org/10.1177/2167702613497473"}
```

## RDoC: start from the brain and behaviour

In 2010 the US National Institute of Mental Health proposed the **Research Domain Criteria (RDoC)** (Insel and colleagues). Instead of starting from DSM labels, researchers would study basic dimensions, such as response to threat, reward and cognitive control, at every level from genes to behaviour.

The idea is that a problem like excessive fear might be better understood by studying how threat responses work in general, in people with and without a diagnosis, than by comparing people who happen to share a DSM label.

It is a framework for research, not a tested theory. Critics note that it has so far produced few tools that clinicians can use.

## Causes are many and small

Kendler described the causes of psychiatric conditions as **dappled**: many factors, at many levels (genes, brain, learning, relationships, culture), with no single level that holds the real explanation.

That is why "a gene for depression" is misleading. No single gene is "for" a psychiatric condition. Thousands of genetic variants each add a sliver of risk. Week 2's depression lesson shows the numbers.

```myth
Myth: If a condition is partly genetic, it cannot change.
Fact: Genes shift probabilities. They interact with environment and learning, and a raised risk is not a fixed outcome.
```

## Diathesis and stress

The **diathesis-stress model** puts this into a simple form. A **diathesis** is a vulnerability: genetic, temperamental or from early experience. A **stress** is a trigger. A disorder becomes more likely when the two combine.

An example: someone who tends to **ruminate**, going over problems again and again, loses their job. The job loss is the stress, the habit of rumination is the diathesis, and together they may tip the person into depression. Someone else, without that tendency, might go through the same loss and not become depressed.

```viz
diathesis-stress-zone
```

The **biopsychosocial model** is a broader reminder to consider biology, psychology and social context together. It works more as a checklist than as a theory you could test.

## These are mostly conditions of youth

One more number from the same US survey changes how you see all of this. Half of all lifetime cases had started by age 14, and three quarters by age 24. The median age of onset was 11 for anxiety and impulse-control disorders, 20 for substance use disorders and 30 for mood disorders.

So when risk factors add up, they mostly add up early.

```myth
Myth: Having several diagnoses means a person is just very unlucky.
Fact: Comorbidity often reflects shared underlying risk, which is exactly what dimensional models try to capture.
```

```note What researchers still argue about
**Is p real?** It might be a genuine general vulnerability, or a by-product of the statistical method used to find it. This course's sources did not include a critique of the method, so the strength of the "artefact" argument is uncertain here.

**Research or clinic?** Dimensional systems are good for research. Whether they will improve treatment decisions is not yet known.

**Does RDoC leave out context?** Critics worry that starting from brain circuits under-weights life experience and social setting.

**Where should the line sit?** If problems lie on a continuum, someone still has to choose the clinical threshold, and that choice brings back the questions from lesson 1.
```
