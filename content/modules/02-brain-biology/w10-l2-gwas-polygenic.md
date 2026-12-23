---
title: From candidate genes to GWAS and polygenic scores
minutes: 40
summary: Why the hunt for single "genes for" traits mostly collapsed, how genome-wide studies and polygenic scores replaced it, and why those scores predict much less for individuals, within families and outside European ancestry than headlines suggest.
---

In 2003 a study in *Science* reported something that seemed to settle an old argument. People with one version of a serotonin-related gene were more likely to become depressed after stressful life events. Genes and environment, working together, in one clean result.

Today almost no researcher in the field believes it. Before you read why, make a guess.

```check
{"id": "hook", "q": "When the 2003 result was later tested by pooling 14 studies with 14,250 participants, what did that analysis find?", "options": ["The gene-by-stress effect was confirmed and even larger", "Stressful events predicted depression, but the gene variant did not, either alone or combined with stress", "Neither stress nor the gene predicted depression"], "answer": 1, "explain": "Stress itself predicted depression. The gene variant did not, and there was no interaction between them. The headline part of the original finding vanished."}
```

The story of how that happened, and what replaced it, is one of the most important lessons in modern psychology about how science goes wrong and then corrects itself.

## The candidate-gene era

For about a decade, the usual approach was the **candidate-gene study**. You pick a gene with a plausible biological story, measure which version (**variant**) each person carries, and test whether the variant goes with a trait.

The most famous example involved the serotonin transporter gene, and a variant called **5-HTTLPR**.

```study
{"who": "Caspi and colleagues", "year": "2003", "title": "Influence of life stress on depression: moderation by a polymorphism in the 5-HTT gene. Science", "method": "In a birth cohort followed from childhood in Dunedin, New Zealand, researchers tested whether people's 5-HTTLPR variant changed how strongly stressful life events predicted depression.", "sample": "847 people, according to a later review (the abstract does not give the number).", "result": "The paper reported a gene-by-environment interaction: stressful events predicted depression more strongly in carriers of one version of the variant.", "status": "failed", "statusNote": "A 2009 meta-analysis of 14 studies (Risch and colleagues) found no interaction, and a 2019 analysis in samples of up to 443,264 people (Border and colleagues) found no support for this or other historical candidate genes for depression.", "href": "https://doi.org/10.1126/science.1083968"}
```

The 2009 meta-analysis by Risch and colleagues pooled 14 studies with 14,250 participants, 1,769 of them with depression. Results are given as **odds ratios**, where 1 means no association. Stressful events clearly predicted depression (odds ratio 1.41). The gene variant did not (1.05). And the interaction, the headline claim, was 1.01, with a 95% confidence interval of 0.94 to 1.10, squarely around "no effect".

## The collapse was not one study

The 5-HTTLPR story was not an isolated failure.

- **Intelligence.** Chabris and colleagues (2012) tried to replicate published links between intelligence and 12 genetic variants, in three samples of 5,571, 1,759 and 2,441 people. Only 1 of 32 tests was even nominally significant. If the original reports had been true, 10 to 15 would have been expected.
- **Psychiatry.** Duncan and Keller (2011) reviewed 103 candidate gene-by-environment studies in psychiatry from 2000 to 2009. The pattern below is the signature of **publication bias**: positive results get published, negative ones do not.

```viz bars
{"title": "Candidate gene-by-environment studies in psychiatry, 2000 to 2009 (Duncan and Keller 2011)", "series": ["Share reporting a significant result"], "groups": [{"label": "First reports of a new finding", "values": [96]}, {"label": "Attempts to replicate", "values": [27]}], "caption": "From a review of 103 studies. Almost every first report was positive; most replication attempts were not. The positive replications also tended to have smaller samples."}
```

```study
{"who": "Border and colleagues", "year": "2019", "title": "No support for historical candidate gene or candidate gene-by-interaction hypotheses for major depression across multiple large samples. American Journal of Psychiatry", "method": "Preregistered analyses (the plan was published before the data were examined) tested the 18 candidate genes for depression that had each been studied 10 or more times, both alone and in combination with environmental exposures.", "sample": "Samples ranging from 62,138 to 443,264 people.", "result": "No clear evidence for any candidate variant, either on its own or interacting with the environment. The candidate genes were no more associated with depression than genes chosen without any theory.", "status": "failed", "statusNote": "The candidate-gene hypotheses it tested failed. This study is itself the large, preregistered test.", "href": "https://doi.org/10.1176/appi.ajp.2018.18070881"}
```

Why did it all go wrong? **Small samples**, **flexible analysis** (many ways to slice the data until something comes out significant), **publication bias**, and one deep wrong assumption: that single genes have large effects on behaviour. Recall the fourth law from lesson 10.1: a typical trait is associated with very many variants, each with a tiny effect. With tiny effects and small samples, almost every "hit" is a false alarm.

```myth
Myth: There is a gene for intelligence, or a gene for depression.
Fact: Traits like these are associated with thousands of genetic variants, each with a tiny effect. The single-gene findings of the candidate-gene era mostly failed to replicate.
```

## The replacement: genome-wide association studies

A **SNP** (single-nucleotide polymorphism) is a spot in the DNA where people differ by a single letter. A **genome-wide association study (GWAS)** does not pick a candidate. It scans hundreds of thousands to millions of SNPs across the whole genome, tests every one against a trait, and uses a very strict threshold for significance, because with so many tests some would pass by chance.

The price is sample size. Because each effect is tiny, GWAS needs huge numbers of people:

- **Educational attainment** (years of schooling): about 1.1 million people found 1,271 independent SNPs (Lee and colleagues 2018). A later study of about 3 million people found 3,952 (Okbay and colleagues 2022).
- **Depression**: 135,458 cases and 344,901 controls identified 44 independent locations in the genome (Wray and colleagues 2018).

## Polygenic scores

A **polygenic score** adds up a person's small-effect variants, each weighted by how strongly the GWAS linked it to the trait. "Polygenic" just means "many genes". Build one yourself below, then see how much it predicts.

```viz
polygenic-score-simulator
```

How well do real scores do? For educational attainment, scores explained about 11 to 13% of the variation in people of European ancestry in Lee and colleagues (2018), and about 12 to 16% in Okbay and colleagues (2022). For cognitive performance, Lee's scores explained 7 to 10%. Scores predict differences between groups of people much better than they predict any one person.

```study
{"who": "Lee and colleagues", "year": "2018", "title": "Gene discovery and polygenic prediction from a genome-wide association study of educational attainment in 1.1 million individuals. Nature Genetics", "method": "A GWAS of educational attainment, combined with related cognitive traits to build polygenic scores.", "sample": "About 1.1 million people.", "result": "1,271 independent genome-wide-significant SNPs. The polygenic scores explained 11 to 13% of the variance in educational attainment and 7 to 10% in cognitive performance.", "status": "mixed", "statusNote": "The associations are real, but they shrink when siblings are compared within the same family, which shows that part of the signal is not a direct genetic effect.", "href": "https://doi.org/10.1038/s41588-018-0147-3"}
```

```check
{"id": "pgs", "q": "A polygenic score explains about 12% of the variation in educational attainment. Your score is in the top fifth. What can you conclude?", "options": ["You will almost certainly have more education than average", "Your genes fix your educational future", "On average people with scores like yours have somewhat more education, but many people with lower scores will have more than you"], "answer": 2, "explain": "At around 12% of variance explained, the groups differ on average but overlap a great deal. The simulator shows that a large share of the bottom fifth still ends up above average."}
```

```myth
Myth: A polygenic score predicts your future.
Fact: It shifts probabilities slightly. For individuals, most of the variation in outcomes is not captured by the score.
```

## Missing heritability

Twin studies put the heritability of many traits around 50%. Estimates from measured SNPs come out lower. This gap is called **missing heritability** (Manolio and colleagues 2009). Plomin and von Stumm (2018), for example, report that GWAS now account for about 20% of the roughly 50% heritability of intelligence.

Proposed explanations include rare variants that GWAS cannot pick up, larger structural changes in DNA, genes interacting with each other (Zuk and colleagues 2012 argued such interactions can create "phantom heritability" that inflates the twin figures), and twin estimates that are simply too high. There is no consensus.

```myth
Myth: Missing heritability means genes don't really matter.
Fact: It means DNA-based methods have not yet captured everything twin studies estimate. Part of the gap may be variants not yet found, and part may be twin estimates that are too high.
```

## Not all of the signal is direct

A GWAS finds variants *associated* with a trait in a population. Not all of that association is the direct effect of a person's own genes on their own development.

**Genetic nurture.** Parents pass on half their genes, but all of their genes shape the home they create. Kong and colleagues (2018) built a polygenic score from the variants that 21,637 people's parents carried but *did not* pass on to them. That score still predicted the child's educational attainment, with an effect 29.9% as large as the score from the variants the child did inherit. Genes the child never received were acting through the environment.

Other sources of indirect signal are **population stratification** (ancestry groups that differ in both genes and circumstances) and **assortative mating** (partners resembling each other).

The test is to compare siblings. Siblings share parents and family circumstances, and differ genetically only by chance. In a study of 178,086 siblings from 19 cohorts, Howe and colleagues (2022) found that within-sibling estimates were smaller than the usual estimates for height, educational attainment, cognitive ability and other traits. Okbay and colleagues (2022) estimated that direct effects explain roughly half of the educational score's association.

```myth
Myth: GWAS results show pure biology.
Fact: They include environmental effects that travel with genes, through parents and ancestry. Within-family comparisons are needed to separate direct genetic effects from these.
```

## Who gets studied

As of 2018, around 78% of GWAS participants had European ancestry, according to a news summary of Sirugo and colleagues (2019).

```viz bars
{"title": "Ancestry of GWAS participants as of 2018 (Sirugo and colleagues 2019)", "series": ["Share of participants"], "groups": [{"label": "European", "values": [78]}, {"label": "Asian", "values": [10]}, {"label": "African", "values": [2]}], "caption": "Figures as reported in a news summary of the paper, not read in the paper itself. Counted by number of studies rather than people, 52% were European and 21% Asian."}
```

Because the weights in a polygenic score come from these samples, scores predict less well in other groups. Martin and colleagues (2019) found them several times less accurate outside European ancestry, and warned that using them in clinics could widen health disparities.

```check
{"id": "ancestry", "q": "Why do polygenic scores predict less well for people of African ancestry?", "options": ["Because the GWAS that produced the scores mostly studied people of European ancestry", "Because traits are less heritable in African populations", "Because polygenic scores only work for whichever group scores highest on the trait"], "answer": 0, "explain": "The scores are tuned on the samples that were studied, which are mostly European. The main problem is who was included in the studies, not that the traits matter less in other groups."}
```

## What it adds up to

The candidate-gene era failed because its assumptions were wrong: genetic effects on behaviour are spread across thousands of variants, each tiny. GWAS took that seriously and found real associations, but only with enormous samples. The resulting scores are useful for research on groups. For individuals they are weak, part of their signal is environmental, and they work best for the people who were studied.

```note What researchers still argue about
**The heritability gap.** Why do DNA-based and twin estimates differ? Missing variants, interactions, inflated twin estimates, or all three?

**How much is indirect?** What share of GWAS signals reflects genetic nurture, ancestry and assortative mating rather than direct effects?

**Uses of scores.** Plomin and von Stumm argue polygenic scores will become useful predictors. Critics say predictions are modest, confounded and open to misuse. Both sides agree the scores are not deterministic. Whether they should ever be used in embryo selection or schools is an open ethical question.
```
