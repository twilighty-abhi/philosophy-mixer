---
title: The DSM, its history and its critics
minutes: 40
summary: How the main diagnostic manual is built, the difference between a diagnosis being consistent and being true, and what to make of the most famous attack on psychiatric diagnosis, which is itself now under serious doubt.
---

In 1973 a famous paper in the journal Science claimed that healthy people walked into psychiatric hospitals, mentioned one false symptom, and were admitted. Nobody on the staff noticed they were well. The paper became famous, and is still taught.

Fifty years later, a journalist and a historian argued that the paper itself cannot be trusted.

So how would anyone know whether a diagnosis is right?

```check
{"id": "hook", "q": "Two doctors examine the same patient separately and both give the same diagnosis. What does that agreement prove?", "options": ["That the diagnosis is correct", "That the diagnosis is consistent between them, which is not the same as correct", "Nothing at all"], "answer": 1, "explain": "Agreement shows consistency, which is called reliability. It does not prove the label names something real. Two people can agree and both be wrong. Agreement still matters, because a diagnosis nobody agrees on cannot be correct either."}
```

## What the DSM is

The **DSM** (Diagnostic and Statistical Manual of Mental Disorders) is the American Psychiatric Association's list of mental disorders, each with a set of symptom criteria. The other major system is the World Health Organization's **ICD** (International Classification of Diseases), which most countries use for official health statistics.

The DSM has been rewritten several times:

- DSM-I in 1952 and DSM-II in 1968
- DSM-III in 1980, revised as DSM-III-R in 1987
- DSM-IV in 1994, revised as DSM-IV-TR in 2000
- DSM-5 in 2013, revised as DSM-5-TR in 2022

## Why 1980 was a turning point

Before 1980, two psychiatrists could examine the same patient and name different conditions. That was a serious problem. If doctors cannot agree on what someone has, research and treatment both fall apart.

DSM-III tackled it with explicit checklists. Instead of a loose description, a diagnosis needed a set number of listed symptoms for a set time, for example five of nine symptoms lasting at least two weeks. The idea was that two clinicians using the same checklist would be more likely to agree.

DSM-III also deliberately avoided theories about causes, psychoanalytic or otherwise. It described what a disorder looks like, not why it happens.

## Reliability and validity

These two words are the core of this lesson.

**Reliability** means agreement. Do two clinicians reach the same diagnosis for the same person? Does the same clinician reach the same diagnosis at two different times?

**Validity** means truth. Does the label track something real, something that predicts how the condition will develop, what causes it, or which treatment will help?

You can be reliably wrong. Picture two people who both read the time from the same broken clock. They agree perfectly, every time, and they are both wrong.

DSM-III mainly bought reliability. Whether its categories are valid stayed an open question, and it still is.

```myth
Myth: If clinicians agree on a diagnosis, the diagnosis must be true.
Fact: Agreement is reliability. Truth is validity, and it needs separate evidence, such as whether the label predicts course or treatment response.
```

## How agreement is measured

Imagine two clinicians who both say "no disorder" for almost everyone they see. They will agree most of the time, even if they never agree on who actually has the condition. Raw percentage agreement flatters them.

**Cohen's kappa** fixes this. It measures agreement after removing the agreement you would expect by chance alone. A kappa of 0 means no better than chance. A kappa of 1 means perfect agreement.

The DSM-5 field trials used these bands:

- 0.60 to 0.79: very good
- 0.40 to 0.59: good
- 0.20 to 0.39: questionable
- below 0.20: unacceptable

Textbooks often add that 0.80 and above is "excellent". That top band was not checked in the sources behind this course.

Try the model below. Start with a common diagnosis, then switch to a rare one with weak overlap and compare the raw agreement with kappa.

```viz
diagnosis-kappa-agreement
```

The rare case is the lesson. Two clinicians can agree on more than 90% of people and still have a kappa in the "questionable" band, because most of their agreement is just both saying "no".

```check
{"id": "kappa", "q": "In the DSM-5 field trials' terms, a kappa of 0.25 would be called:", "options": ["Very good", "Good", "Questionable"], "answer": 2, "explain": "Questionable. The bands were 0.60 to 0.79 very good, 0.40 to 0.59 good, 0.20 to 0.39 questionable and below 0.20 unacceptable."}
```

## The DSM-5 field trials

Before DSM-5 came out, its authors tested how well clinicians agreed in real clinics.

```study
{"who": "Regier and colleagues", "year": "2013", "title": "DSM-5 field trials in the United States and Canada, Part II: test-retest reliability of selected categorical diagnoses. American Journal of Psychiatry, 170(1), 59-70", "method": "At 11 academic centres, patients were randomly assigned to two clinicians, who each interviewed them separately. Agreement was measured with kappa.", "sample": "Patients across 11 centres. 15 adult and 8 child or adolescent diagnoses had enough data to analyse; 8 further diagnoses had too little.", "result": "Of the 23 diagnoses with enough data, 5 were in the very good range, 9 good, 6 questionable and 3 unacceptable. The authors concluded that most diagnoses tested had good to very good reliability.", "status": "not-tested", "statusNote": "This was a one-off trial before publication and has not been repeated directly. Later field studies give mixed levels of agreement.", "href": "https://doi.org/10.1176/appi.ajp.2012.12070999"}
```

```viz bars
{"title": "How well clinicians agreed in the DSM-5 field trials (Regier and colleagues 2013)", "series": ["Number of diagnoses"], "groups": [{"label": "Very good", "values": [5]}, {"label": "Good", "values": [9]}, {"label": "Questionable", "values": [6]}, {"label": "Unacceptable", "values": [3]}], "unit": "", "max": 12, "caption": "Real figures from the study abstract, for the 23 diagnoses with enough data. Agreement varied widely from one diagnosis to the next."}
```

So the honest summary is mixed. Most diagnoses tested reached good or very good agreement, but nine of the 23 were questionable or worse.

## Rosenhan: the study everyone has heard of

In the 1973 paper, David Rosenhan reported that eight "pseudopatients" (healthy people pretending) went to twelve hospitals and said they heard voices. All were admitted. Seven were diagnosed with schizophrenia and one with manic-depressive psychosis. Once inside, they behaved normally. They stayed between 7 and 52 days, 19 on average, and nearly all were discharged with schizophrenia "in remission". (These details come from a secondary summary, because the full paper could not be read for this course.)

In a second part, a teaching hospital was told pseudopatients would be sent. None were sent. Even so, 41 of 193 new patients were flagged as likely impostors by at least one staff member (also from a secondary summary).

Rosenhan argued that diagnosis cannot tell the sane from the insane.

In 1975 Robert Spitzer answered. Being discharged "in remission" showed the system did recognise that the person had got better. And a person reporting a classic symptom like hearing voices would reasonably be admitted.

```study
{"who": "Rosenhan", "year": "1973", "title": "On being sane in insane places. Science, 179(4070), 250-258", "method": "Eight people without known mental illness sought admission to 12 hospitals by reporting hearing voices, then behaved normally. A second part asked staff at a teaching hospital to spot pseudopatients who were never sent.", "sample": "8 pseudopatients, 12 hospitals; 193 patients rated in the second part.", "result": "All pseudopatients were admitted and stayed 7 to 52 days. In the second part, 41 of 193 genuine patients were flagged as likely impostors by at least one staff member.", "status": "disputed", "statusNote": "Never replicated. Spitzer (1975) criticised the logic, and Scull (2023), drawing on Cahalan's 2019 investigation, concludes it was fraud. Some of those allegations remain unproven.", "href": "https://doi.org/10.1126/science.179.4070.250"}
```

## Doubts about Rosenhan himself

In her 2019 book *The Great Pretender*, journalist Susannah Cahalan reported, from Rosenhan's papers and her attempts to trace the participants, that parts of the study were embellished or fabricated. The historian Andrew Scull (2023) concludes the paper was "a spectacularly successful case of scientific fraud".

According to Scull's own magazine summary (a secondary source), Cahalan could identify only about two and a half of the eight pseudopatients. Rosenhan's own hospital record also describes more dramatic symptoms, such as radio signals and suicidal thoughts, than the paper reports.

Be precise about what is proven. Scull himself says it is likely, but unprovable, that the other pseudopatients never existed. These are allegations by a journalist and a historian, not a formal finding. The fair verdict: a famous, influential study that cannot be relied on.

One thing does not depend on Rosenhan. Diagnostic reliability really was a problem before 1980. That is why DSM-III was written the way it was.

```myth
Myth: Rosenhan proved that psychiatrists cannot tell sane from insane.
Fact: The design could not show that, because the pseudopatients really did report a symptom. The study has also come under serious doubt, with fraud allegations that are partly unproven.
```

## Four criticisms of the boxes

Even with good reliability, the DSM's categories have critics.

**Comorbidity** means one person meeting criteria for more than one disorder at the same time. It is common, which suggests the boxes overlap.

**Heterogeneity** means two people with the same label can share few symptoms. Week 2's depression lesson shows how extreme this can be.

**Arbitrary thresholds.** Why five symptoms and not four? The line is a committee's choice.

**Diagnostic inflation.** Allen Frances, who chaired the DSM-IV task force, argued that loose criteria can create diagnostic epidemics. In a 2014 interview (reported in a secondary source) he acknowledged that DSM-IV helped create some, citing bipolar II and Asperger's. Critics also point to influence from industry and culture, and a Western bias.

```myth
Myth: The DSM was written to turn everything into a disorder.
Fact: DSM-III was designed to improve agreement between clinicians. Wider boundaries are a debated side effect, not the original aim.
```

## The defence

Defenders reply that a shared language is needed. Treatment, research, insurance and simple communication between professionals all depend on people meaning the same thing by the same word. On this view a diagnosis is a working tool, not a final truth. That links back to the last lesson: a category can have utility even while its validity is in doubt.

Most DSM categories are not discovered the way a new species is. They are agreed by committees reviewing evidence. That makes them revisable, which is a strength as well as a weakness.

```note What researchers still argue about
**Categories or dimensions?** Should disorders be boxes you are in or out of, or positions on scales? The next lesson takes this up.

**Wider or tighter?** Did DSM-5 widen the boundaries of disorder or tighten them? Frances and the DSM-5 task force disagreed publicly.

**Reliability or usefulness?** How much should field-trial agreement count, compared with how useful a diagnosis is in a clinic?

**Teaching Rosenhan.** How should a study this famous, and this doubtful, be taught now?
```
