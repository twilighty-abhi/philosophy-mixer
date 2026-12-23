---
title: How to read a research paper
minutes: 40
summary: A practical method for reading a psychology paper in passes, the questions to ask of every study, and how to tell a single study from a review or a meta-analysis. You will use these skills in every lesson that follows.
---

A headline says "Scientists prove that a short walk boosts memory". You find the paper. It is 14 pages long, with tables of numbers and paragraphs full of words you do not know.

Most people do one of two things. They read the abstract and believe the headline. Or they start at the first word of page one, get lost by page three, and give up.

```check
{"id": "hook", "q": "If you only have ten minutes with the paper, which part tells you most about whether the headline can be trusted?", "options": ["The abstract, because it summarises everything", "The Method section, because it says who took part and what was actually done", "The Discussion, because the authors explain what it means"], "answer": 1, "explain": "The Method. The abstract and the Discussion are the authors' own story about the results. The Method tells you how many people took part, who they were, and what was measured, which is where most weaknesses show."}
```

There is a better way, and it is not reading harder. It is reading in a different order, and in passes.

## Do not read it like a novel

A novel is meant to be read from start to finish. A research paper is not. Experienced researchers skim first, decide whether the paper is worth more time, and only then go deeper.

A well-known version of this is the **three-pass method**, described by the computer scientist Srinivasan Keshav in 2007. He wrote it for his own field, but it works for any.

```study
{"who": "Keshav", "year": "2007", "title": "How to read a paper. ACM SIGCOMM Computer Communication Review, 37(3)", "method": "A short how-to guide, not an experiment. It describes reading a paper in three passes of increasing depth.", "sample": "None: it is expert advice.", "result": "Pass 1 takes about 5 to 10 minutes, Pass 2 up to an hour, and Pass 3 about four to five hours for a beginner or about an hour for an experienced reader.", "status": "not-tested", "statusNote": "Replication does not apply: this is advice, not a finding. Treat it as a useful habit, not as a tested result.", "href": "https://doi.org/10.1145/1273445.1273458"}
```

**Pass 1, about 5 to 10 minutes.** Read the title, the abstract, the last paragraph of the introduction (where the question and the hypotheses usually are), the section headings and the conclusion. Glance at the figures. Scan the references for names you recognise. At the end you should be able to say, in one sentence, what the paper claims, and decide whether it is worth more of your time.

**Pass 2, up to an hour.** Read the text with care, but skip the finest detail. Look hard at the figures and tables: what is on each axis, and how big are the differences? Write down terms you do not know and references you might follow up.

**Pass 3, hours.** Only for papers you really need to master. You try to rebuild the study in your head. What would you have done? Where would your results differ from the authors'? Keshav estimates four to five hours for a beginner.

For this course, Pass 1 will do for most papers, and Pass 2 for the ones a lesson leans on.

## The parts of a paper

Most empirical psychology papers, meaning papers that report new data, follow the same layout. Each part has a job. Click through the parts below, then switch between the three passes to see what each pass reads.

```viz
paper-anatomy-passes
```

The **abstract** is a summary written by the authors. It is not evidence. It is the authors' preferred version of the story, and it can leave out the sample size, the analyses that did not work and the limits of the study.

The **introduction** says what is already known, what gap the study fills, and what the authors expected to find, their **hypotheses**.

The **Method** says who the **participants** were, how many, and how they were recruited; what the **design** was (for example, whether people were assigned to groups at random); and exactly what was measured and how. This is the most important part to read.

The **Results** give the numbers: the statistical tests, the tables and the figures.

The **Discussion** is where the authors interpret the results, admit limitations and suggest future work.

Here is the key habit: **read the Method before the Discussion.** If you read the Discussion first, you take on the authors' interpretation before you have judged how the results were obtained.

```myth
Myth: The abstract tells me what I need to know.
Fact: The abstract is the authors' own summary. It can leave out the sample size, the analyses that failed and the limits of the study. Use it to decide whether to read on, not to decide what is true.
```

## Questions to ask every paper

You do not need statistics training to ask good questions. Keep this list next to you when you read.

1. **What exactly was the question?** Is it the same question the headline answers?
2. **Who took part?** How many people, how were they recruited, and from what population? Twenty students from one university are not "people".
3. **What was measured, and how?** "Memory" might mean recalling a list of words five minutes later.
4. **Was there random assignment,** or did the researchers just observe people who differed already? (Week 2 explains why this matters so much.)
5. **How big was the effect,** and how uncertain is that estimate?
6. **Was the study preregistered?** That is, did the authors publish their plan before collecting data?
7. **Could anything else explain the result?**
8. **Did they test many things and report only some?**
9. **Does the conclusion go further than the data?**

```myth
Myth: A big sample means a good study.
Fact: A large sample reduces random noise, but it cannot fix a weak design or a bad measure. Thousands of people answering a poorly chosen question still give a poor answer.
```

## Why published results deserve care

Two pieces of research explain why you should bring these questions to every paper, not only to suspicious ones.

The first is an argument rather than an experiment.

```study
{"who": "Ioannidis", "year": "2005", "title": "Why most published research findings are false. PLoS Medicine, 2(8)", "method": "A theoretical model, not an experiment. It works out how often a published 'finding' would be true, given how research is done.", "sample": "None: it is a mathematical argument.", "result": "When studies are small, effects are small, many relationships are tested and bias exists, a claimed finding is more likely to be false than true.", "status": "not-tested", "statusNote": "It is a model, so it cannot be replicated as such, and critics argue its assumptions are strong. Later large replication projects (week 2, lesson 3) gave real-world support to the general worry.", "href": "https://doi.org/10.1371/journal.pmed.0020124"}
```

The second is a comparison of two kinds of paper. A **Registered Report** is a paper whose plan is peer-reviewed and accepted before the data come in, so the journal publishes it whatever the result. In an ordinary paper, the journal sees the result first.

```study
{"who": "Scheel, Schijen and Lakens", "year": "2021", "title": "An excess of positive results. Advances in Methods and Practices in Psychological Science, 4(2)", "method": "Compared published Registered Reports with a random sample of ordinary hypothesis-testing papers, counting how often each supported its first hypothesis.", "sample": "71 Registered Reports (as of November 2018) and 152 ordinary papers.", "result": "96% of ordinary papers reported support for their first hypothesis, against 44% of Registered Reports.", "status": "not-tested", "statusNote": "A single comparison, not yet repeated as far as the brief records. Its direction fits what is known about publication bias.", "href": "https://doi.org/10.1177/25152459211007467"}
```

```viz bars
{"title": "How often papers reported support for their first hypothesis (Scheel and colleagues 2021)", "series": ["Ordinary papers", "Registered Reports"], "groups": [{"label": "Supported the first hypothesis", "values": [96, 44]}], "caption": "Real data. If researchers' guesses were nearly always right, both kinds of paper would score high. The gap suggests that ordinary journals mostly publish results that came out positive."}
```

That gap does not prove that any single ordinary paper is wrong. It says that the published record, as a whole, is tilted toward positive results. This tilt is called **publication bias**, and you will meet it again in week 2.

```myth
Myth: Peer-reviewed means true.
Fact: Peer review means a few experts read the paper and found no obvious problems. It does not check that the finding will hold up when someone else repeats the study.
```

## Kinds of evidence

Not every paper reports a new study. Learn four kinds.

A **primary study** reports new data that the authors collected.

A **review** summarises a body of research in words.

A **systematic review** is a review that uses an explicit, repeatable search, so someone else could find the same set of studies.

A **meta-analysis** combines the numbers from many studies to get one pooled estimate of an effect. You met two in the first lessons, on spacing and on interleaving.

For questions about cause, evidence runs roughly from weaker to stronger: an anecdote; a single study that only observes; several studies that agree; preregistered experiments with random assignment; and well-run meta-analyses of those. Large, preregistered replications are a strong check on all of it.

Treat that ladder as a guide, not a law. A meta-analysis is only as good as the studies fed into it. If the published studies are tilted toward positive results, the pooled answer inherits the tilt. A sloppy meta-analysis can be worse than one excellent study.

```check
{"id": "kinds", "q": "A paper pools the results of 40 earlier experiments into one overall estimate of how well a therapy works. What kind of paper is it?", "options": ["A primary study", "A meta-analysis", "A preprint"], "answer": 1, "explain": "A meta-analysis statistically combines results from many studies. It collects no new data of its own, and its answer can only be as good as the studies it pools."}
```

Two more terms. A **preprint** is a paper posted publicly, for example on PsyArXiv, before peer review. **Peer review** is the check by a few experts before a journal publishes. Ask the same questions of both.

## Finding papers for free

Many papers are behind a paywall, but there is often a legal free copy. Try, in this order: the journal itself (many are open access); the authors' own websites; PsyArXiv; Europe PMC; and **Unpaywall**, a browser tool that finds a legal free copy from a paper's DOI. A **DOI** is the permanent identifier printed on every paper, the string that starts with "10.".

When you meet the statistics in the Results, do not panic. Find three things: the main test, the size of the effect, and the range of uncertainty around it. Week 2 explains each one.

```note What researchers still argue about
**How strictly to rank evidence.** Some researchers prefer to judge each study's own design and risk of bias rather than place it on a fixed ladder.

**Whether to teach from preprints.** Common practice is to use them but flag them clearly, as this course does.

**Whether non-experts can judge statistics.** Shared data, code and preregistration help, but using them takes skill.

**Whether citations mean anything about truth.** A highly cited paper is one that got attention. That is not the same as being right.
```
