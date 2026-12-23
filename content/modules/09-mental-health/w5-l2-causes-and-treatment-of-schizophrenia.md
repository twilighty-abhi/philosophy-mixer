---
title: Causes and treatment of schizophrenia
minutes: 45
summary: Schizophrenia is strongly heritable yet not destiny, and its environmental risk factors are real but hard to pin down as causes. This lesson covers genes, adversity, cannabis and dopamine, then what antipsychotics, therapy and early intervention achieve, and what recovery research shows.
---

Schizophrenia runs in families. Yet when one identical twin has the diagnosis, the other twin, who shares all the same genes, often does not.

How can both of those things be true? Make a guess before you read on.

```check
{"id": "hook", "q": "In pooled samples of identical twins where one twin had schizophrenia and neither parent had a psychotic disorder, how often did the other twin also have it?", "options": ["Almost always, over 95 percent", "About 39 percent", "Under 5 percent"], "answer": 1, "explain": "Concordance was 38.6 percent when neither parent had a psychotic disorder, and 62.5 percent when one did (Pepper and colleagues 2018). Identical genes clearly raise the risk a lot, but they do not settle the outcome."}
```

This lesson is educational material about how researchers study schizophrenia. It is not clinical advice, and nothing in it is a reason to start, stop or change any medication.

## Vulnerability plus stress

Researchers usually describe schizophrenia with a **stress-vulnerability** model. Inherited and early-life factors set a level of vulnerability. Later stresses and exposures then help decide whether illness appears.

No single cause is necessary or sufficient. Keep that in mind through every section below.

## Genes: high heritability, but not destiny

```study
{"who": "Sullivan, Kendler and Neale", "year": "2003", "title": "Schizophrenia as a complex trait: evidence from a meta-analysis of twin studies. Archives of General Psychiatry, 60(12)", "method": "A meta-analysis of twin studies, comparing how often identical and non-identical twins share the diagnosis.", "sample": "12 twin studies, of 14 identified.", "result": "Heritability was estimated at 81 percent (95% interval 73 to 90), with 11 percent for shared environment.", "status": "replicated", "statusNote": "Yes in direction. The 2022 genome-wide paper summarises heritability as 60 to 80 percent.", "href": "https://doi.org/10.1001/archpsyc.60.12.1187"}
```

**Heritability** is easy to misread. It is the share of the *variation between people* in a population that tracks genetic differences. It is not the chance that one person's illness is "genetic", and it applies to a particular population at a particular time.

So a heritability of around 80 percent fits perfectly well with identical twins often disagreeing. The twin figures in the opening question show the genes matter a great deal, and that something besides genes matters too.

```viz bars
{"title": "Identical-twin concordance for schizophrenia (Pepper and colleagues 2018)", "series": ["Co-twin also diagnosed"], "groups": [{"label": "Neither parent had a psychotic disorder", "values": [38.6]}, {"label": "One parent had a psychotic disorder", "values": [62.5]}], "caption": "Pooled from four identical-twin samples. Even with identical genes, and even with an affected parent, the second twin was not always diagnosed."}
```

## Many genes, each with a tiny effect

```study
{"who": "Trubetskoy and colleagues", "year": "2022", "title": "Mapping genomic loci implicates genes and synaptic biology in schizophrenia. Nature, 604", "method": "A genome-wide association study: scanning the whole genome for variants that are more common in people with the diagnosis.", "sample": "Up to 76,755 people with schizophrenia and 243,649 controls.", "result": "287 regions of the genome were associated with schizophrenia. The study prioritised 120 genes (106 protein-coding), many active in neurons and at synapses.", "status": "replicated", "statusNote": "The results replicated across the study's own two stages. Independent replication of each region was not checked for this course.", "href": "https://doi.org/10.1038/s41586-022-04434-5"}
```

Earlier "candidate gene" claims, one gene with a big effect, mostly did not hold up. The picture now is thousands of variants each adding a sliver of risk.

One result caught attention because it links genes to a biological process. Variation in a gene called **C4** (complement component 4) affects how synapses are pruned, or trimmed back, during adolescence (Sekar and colleagues 2016). It explains only a small part of risk, and how big its role is in humans is still being studied.

```myth
Myth: There is a schizophrenia gene.
Fact: Genome-wide studies point to many genetic variants, each with a tiny effect. No single gene causes it.
```

## Environment: real associations, uncertain causes

On average, risk is higher for people raised in cities, immigrants and ethnic minorities facing discrimination, people with birth complications, people who suffered childhood trauma, and heavy cannabis users.

These are **associations**: they travel together with psychosis. Many are probably partly causal, but **confounding**, where a third factor drives both, is hard to rule out. The two with the clearest numbers are childhood adversity and cannabis.

For childhood adversity (abuse, neglect, bullying), a meta-analysis of 36 studies found odds of psychosis raised by an odds ratio of 2.78, roughly a threefold increase.

```study
{"who": "Di Forti and colleagues", "year": "2019", "title": "The contribution of cannabis use to variation in the incidence of psychotic disorder across Europe (EU-GEI). Lancet Psychiatry, 6(5)", "method": "A case-control study at 11 sites in Europe and Brazil, comparing cannabis habits in people with a first psychotic episode against people without.", "sample": "901 patients and 1,237 controls.", "result": "Compared with never users, daily use had an adjusted odds ratio of 3.2 (95% interval 2.2 to 4.1), and daily use of high-potency types 4.8 (2.5 to 6.3). The authors estimated 12.2 percent of cases could be prevented without high-potency cannabis, a figure that assumes the link is causal.", "status": "mixed", "statusNote": "The association has replicated: a 2007 meta-analysis of 35 studies found odds ratios of 1.41 for ever use and 2.09 for the heaviest users. Whether and how far it is causal is debated.", "href": "https://doi.org/10.1016/S2215-0366(19)30048-3"}
```

The figure below puts these numbers side by side. Click a row for details, then use the slider to see what an odds ratio does to a small starting risk.

```viz
psychosis-risk-odds
```

```check
{"id": "cannabis", "q": "Why can't the Di Forti study alone show that cannabis causes psychosis?", "options": ["The sample was too small to find any difference", "People already at risk may use more cannabis, and other factors could drive both", "It only studied people who had never used cannabis"], "answer": 1, "explain": "A case-control study shows an association. Reverse direction (people at risk using more) and confounding are both possible. The dose-response pattern makes a causal role plausible, but the size of it is debated."}
```

## The dopamine hypothesis

The early version of the **dopamine hypothesis** said too much dopamine causes psychosis. The evidence was indirect: drugs that block dopamine D2 receptors reduce positive symptoms, and drugs that release dopamine can produce psychotic symptoms.

Howes and Kapur's 2009 "version III" is more specific. It proposes a final common pathway: over-active production and release of dopamine in the **striatum**, a deep brain region. That makes ordinary events feel unusually significant. Many upstream causes, genes, stress and drugs, could feed into this one pathway.

Its status is **mixed**. Raised dopamine in the striatum has support from brain-imaging studies, but it explains positive symptoms far better than negative and cognitive ones, which probably involve other systems. That is also why dopamine-blocking drugs help those symptoms less. Whether the dopamine change is a cause or a consequence of illness is still open.

## Antipsychotic medication

```study
{"who": "Huhn and colleagues", "year": "2019", "title": "Comparative efficacy and tolerability of 32 oral antipsychotics for the acute treatment of adults with multi-episode schizophrenia. Lancet, 394", "method": "A network meta-analysis, which combines direct and indirect comparisons across many trials to rank treatments against placebo.", "sample": "402 trials with 53,463 participants. Treatment-resistant and first-episode patients were excluded.", "result": "All the drugs reduced overall symptoms more than placebo, though for six the difference was not statistically significant. Standardised effects ranged from 0.89 for clozapine down to 0.03.", "status": "replicated", "statusNote": "Yes in direction. An earlier network meta-analysis of 212 trials and 43,049 participants (Leucht 2013) also found all 15 drugs beat placebo, with clozapine highest at 0.88.", "href": "https://doi.org/10.1016/S0140-6736(19)31135-3"}
```

A **standardised effect** expresses the difference between drug and placebo in units of how much people vary. That makes trials on different rating scales comparable. The range here is wide: some drugs had large effects and some very small ones.

For illness that has not responded to other drugs, **clozapine** has the strongest evidence. In the original 1988 trial, 30 percent of patients on clozapine responded against 4 percent on chlorpromazine. A later meta-analysis of 21 papers gave a **number needed to treat** of 9: on average, nine people would need clozapine instead of another antipsychotic for one extra person to benefit.

Side effects are real and differ between drugs: weight gain and metabolic problems, movement problems, sedation and raised levels of the hormone prolactin. Many people stop because of them. Relapse is more likely after stopping, and researchers still debate the long-term balance of benefit and harm. Those are decisions for a patient and prescriber, never for a course.

```myth
Myth: Antipsychotics only sedate people.
Fact: They reduce positive symptoms more than placebo in hundreds of trials. The effects vary from drug to drug, and the side effects are real.
```

## Talking therapy and early intervention

**Cognitive behavioural therapy for psychosis** (CBTp) helps people examine and cope with voices and unusual beliefs. A 2014 meta-analysis found its average effect on symptoms was small, and smaller still in trials where the people rating symptoms did not know who had received therapy.

```viz bars
{"title": "Size of CBT for psychosis effect on overall symptoms, by whether assessors were masked (Jauhar and colleagues 2014)", "series": ["Effect size (larger means more improvement)"], "groups": [{"label": "Assessors knew the group", "values": [0.62]}, {"label": "Assessors masked", "values": [0.15]}], "unit": "", "max": 1, "caption": "Standardised effect sizes, shown as positive numbers for readability. When raters did not know who had had therapy, the measured benefit shrank to about a quarter. This is a general lesson about trial quality, not only about CBTp."}
```

Family work, supported employment and social skills training are also used to help day-to-day functioning; their evidence was not checked in detail for this course.

**Early intervention** means treating a first episode quickly with a coordinated package. In the US RAISE-ETP trial, 404 people at 34 clinics were assigned either to coordinated specialty care (low-dose medication, therapy, family support and help with work or study) or to usual community care. After two years, the specialty-care group did better on quality of life.

## What recovery looks like

**Recovery** has two meanings. Clinical recovery means fewer symptoms and a return to functioning. Personal recovery means a satisfying life, whatever the symptoms.

A review of 50 studies used strict criteria: clinical and social improvement lasting two years. A median of 13.5 percent met them, about 1 in 7, and the proportion had not risen over recent decades. Recovery rates were higher in studies from poorer countries.

That figure is sobering. It is also a strict bar. Outcomes vary widely, and the story of inevitable decline is wrong.

One Dutch trial (Wunderink and colleagues 2013) raised a hard question. In people recovering from a first episode of psychosis, those whose antipsychotic dose was reduced or stopped had higher recovery at seven years: 40.4 against 17.6 percent. But relapse was more likely in the short term, the trial was open-label and randomised only for 18 months, and later treatment was up to clinicians. It shows the question is unsettled. It is not a recommendation to stop anything.

```check
{"id": "heritability", "q": "Twin studies estimate heritability of schizophrenia at around 80 percent. What does that mean?", "options": ["80 percent of a person's illness is caused by their genes", "About 80 percent of the variation in risk across a population tracks genetic differences", "8 in 10 children of an affected parent will be diagnosed"], "answer": 1, "explain": "Heritability describes variation across a population at a particular time. It says nothing direct about one person, and identical twins often differ."}
```

## Putting it together

Schizophrenia arises from many small genetic influences and several environmental ones, most of which are associations whose causal weight is uncertain. The dopamine story explains the positive symptoms best. Antipsychotics reduce those symptoms more than placebo, with real side effects; clozapine has the best evidence when other drugs have not worked. Psychological therapy helps less than early trials suggested. Coordinated early care improves quality of life.

```myth
Myth: Bad parenting causes schizophrenia.
Fact: The old idea of a "schizophrenogenic mother" has no support. Family environment is one factor among many, and blaming parents is unsupported.
```

```note What researchers still argue about
**How much of the cannabis link is causal?** The association and the dose-response pattern are clear; the causal share is not.

**Long-term medication.** When does relapse prevention outweigh the harms of years of treatment, and for whom? Trials like Wunderink's show this is unsettled.

**Cause or consequence?** Whether raised striatal dopamine drives the illness or follows from it.

**New service models.** Open Dialogue, a Finnish approach built around the person's social network, has encouraging observational reports but no randomised trials.
```
