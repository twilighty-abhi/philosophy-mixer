---
title: "Nature and nurture: genes, shared and non-shared environments"
minutes: 45
summary: Twin and adoption studies suggest that genes account for a large share of personality differences, and that growing up in the same family makes siblings surprisingly little alike. This lesson explains what those findings mean, and the many ways they are misread.
---

Identical twins separated as babies and raised in different homes sometimes turn out strikingly alike as adults. Meanwhile, two ordinary siblings raised in the same house, by the same parents, can be as different as strangers.

Put those two observations together and a puzzling question appears. If the family home does not make children alike, what does?

```check
{"id": "hook", "q": "In typical homes, how much does growing up in the same family make siblings' personalities alike?", "options": ["A lot: it is the biggest single influence", "Surprisingly little: shared family environment explains little of the differences in personality", "Exactly as much as genes do"], "answer": 1, "explain": "Surprisingly little. Across many studies, the shared family environment accounts for little of the variation in personality. That does not mean families do not matter, as you will see."}
```

## What heritability means

**Heritability** is the proportion of the *differences between people*, in a particular population at a particular time, that is statistically associated with genetic differences between them.

Read that definition slowly, because almost everyone gets it wrong. Heritability is not about how much of *you* comes from genes. A heritability of 40% for extraversion does not mean 40% of your extraversion is genetic. It means that, in the group studied, 40% of the *variation* between people goes along with genetic variation.

Two consequences follow. First, heritability can change with the population, its environments or even age. A review of robustly replicated findings reports that the heritability of intelligence rises from about 20% in infancy to about 60% in adulthood (Plomin and colleagues 2016). Second, heritability says nothing about why two different groups differ on average.

```myth
Myth: If a trait is 40% heritable, 40% of my personality comes from my genes.
Fact: Heritability describes the variation across a population, not the make-up of one person. It has no meaning for a single individual.
```

## How twins reveal genes

**Identical (monozygotic) twins** share nearly all their DNA. **Fraternal (dizygotic) twins** share about half of the DNA that varies between people, just like ordinary siblings.

Both kinds of twins usually grow up in the same home at the same time. So if identical twins resemble each other more than fraternal twins do, the extra similarity points to genes.

Researchers split the variation in a trait into three parts:

- **Additive genetic effects (A):** the part that goes with genetic differences.
- **Shared environment (C):** whatever siblings have in common that makes them alike, such as household income, neighbourhood and general parenting style.
- **Non-shared environment (E):** everything that makes siblings *differ*: different friends, different experiences, illness, chance events, and also measurement error.

**Adoption studies** use a second route: they compare adopted children with their biological relatives, with whom they share genes, and their adoptive relatives, with whom they share a home.

Try the twin model below. Start with the personality preset, then try the one where families matter a lot.

```viz
personality-twin-model-simulator
```

When heritability is high and shared environment is low, the identical-twin cloud is much tighter than the fraternal one. When shared environment rises, *both* clouds tighten, and the gap between them, which is what reveals genes, stays the same.

The rough rule of thumb in the simulation is called **Falconer's formula**: heritability is about twice the difference between the identical-twin and fraternal-twin correlations. It is only a shortcut, and real studies fit more careful models, but it captures the logic: genes show up in the *gap* between the two kinds of twins, while shared environment shows up in how similar *both* kinds are.

Both twin and adoption designs rely on assumptions. The main one for twins is the **equal environments assumption**: that identical twins are not treated more alike than fraternal twins in ways that matter. Critics challenge it.

## What the big studies found

```study
{"who": "Polderman and colleagues", "year": "2015", "title": "Meta-analysis of the heritability of human traits based on fifty years of twin studies. Nature Genetics", "method": "A meta-analysis of virtually all published twin studies, across every kind of trait.", "sample": "17,804 traits from 2,748 publications, covering 14,558,903 partly overlapping twin pairs.", "result": "The average heritability across all traits was 49%. For 69% of traits, twin correlations fitted a simple additive genetic model, with no substantial role for shared environment.", "status": "replicated", "statusNote": "Rated replicated in the course's replication notes. It is itself a summary of fifty years of studies.", "href": "https://doi.org/10.1038/ng.3285"}
```

```study
{"who": "Vukasović and Bratko", "year": "2015", "title": "Heritability of personality: a meta-analysis of behavior genetic studies. Psychological Bulletin", "method": "A meta-analysis of behaviour-genetic studies of personality. Of 134 primary studies screened, 62 independent effect sizes were kept.", "sample": "More than 100,000 participants.", "result": "Average heritability of personality was about .40, leaving about 60% environmental. Twin studies gave higher estimates (.47) than family and adoption studies (.22). The result held after correcting for publication bias.", "status": "replicated", "statusNote": "A meta-analysis; the general picture of moderate heritability is rated replicated in the course's replication notes. The gap between twin and adoption estimates is itself an open question.", "href": "https://doi.org/10.1037/bul0000017"}
```

The most famous single study followed twins raised apart.

```study
{"who": "Bouchard, Lykken, McGue, Segal and Tellegen", "year": "1990", "title": "Sources of human psychological differences: the Minnesota Study of Twins Reared Apart. Science", "method": "Twins and triplets separated early and raised in different homes were brought together for about a week of assessment.", "sample": "More than 100 sets of twins or triplets reared apart.", "result": "Identical twins raised apart were about as similar in personality and temperament as identical twins raised together. About 70% of IQ variation was associated with genetic variation. The authors suggested genes act largely indirectly, by shaping the environments people experience.", "status": "replicated", "statusNote": "A meta-analysis of fifty years of twin studies (Polderman and colleagues 2015) found average heritability of about 49% across traits. Genes account for about half of the variation, which does not mean traits are fixed.", "href": "https://doi.org/10.1126/science.2218526"}
```

Turkheimer (2000) summed up the field in three "laws of behaviour genetics". The first is that all human behavioural traits are heritable. The third is that a substantial portion of the variation in complex traits is not accounted for by genes or families. The second law is usually stated as: the effect of being raised in the same family is smaller than the effect of genes. The course confirmed the first and third through quotations; the exact wording of the second could not be checked.

## The non-shared environment puzzle

If shared environment explains so little, then most of the environmental part of personality is **non-shared**: whatever makes siblings in the same family different. Plomin and Daniels (1987) asked exactly this question: why are children in the same family so different from one another?

The puzzle is that studies have struggled to identify *which* non-shared experiences matter. Much of what lands in that category may be chance events, measurement error, or the interplay of genes and environment described below.

Birth order was the classic candidate: the idea that being first-born or later-born shapes your personality. It has largely failed.

```study
{"who": "Rohrer, Egloff and Schmukle", "year": "2015", "title": "Examining the effects of birth order on personality. PNAS", "method": "Compared first-borns and later-borns, both within the same families and between families, in three large national panels.", "sample": "United States 5,240; Great Britain 4,489; Germany 10,457.", "result": "There was the expected slight decline in intelligence from first-born to later-born, and about a tenth of a standard deviation decline in self-reported intellect. But there were consistently no birth-order effects on extraversion, emotional stability, agreeableness, conscientiousness or imagination.", "status": "failed", "statusNote": "The claim that birth order shapes personality is rated failed in the course's replication notes, which cite this study.", "href": "https://doi.org/10.1073/pnas.1506451112"}
```

```myth
Myth: Twin studies prove that parenting does not matter.
Fact: They show that the shared family environment explains little of the differences in personality among people raised in typical homes. They do not show that abuse or neglect have no effect, and parenting may matter more for other outcomes.
```

## Genes and environments are tangled

Splitting variation into "genes" and "environment" is a useful first step, but the two are not separate ingredients.

**Gene-environment correlation** means genes influence which environments people end up in. A curious child seeks out books; a sociable one draws people towards her. Some of what looks like environment is partly genetic.

**Gene-environment interaction** means the effect of a gene depends on the environment, and the reverse.

```myth
Myth: Genes and environment simply add up.
Fact: They correlate (genes shape the environments people choose and evoke) and they interact (the effect of each depends on the other). A clean split is a simplification.
```

## Looking for the genes themselves

Twin studies estimate how much genes matter without identifying any gene. **Genome-wide association studies (GWAS)** scan the whole genome for variants that go with a trait.

A GWAS by Lo and colleagues (2017), with between 123,132 and 260,861 participants depending on the trait, found **six** genetic locations reaching genome-wide significance for personality traits. It also found genetic links with psychiatric conditions, for example between extraversion and ADHD. Six locations explain only a small amount compared with twin-based heritability.

That gap between what twin studies estimate and what identified variants explain is often called **missing heritability**. One common explanation is that personality depends on very many variants, each with a tiny effect, which need enormous samples to detect.

```check
{"id": "gwas", "q": "Why is 'a gene for extraversion' a misleading idea?", "options": ["Extraversion is not heritable", "Personality appears to depend on many genetic variants, each with a tiny effect", "Only one gene has ever been studied"], "answer": 1, "explain": "The largest searches found only a handful of locations, explaining far less than twin heritability, which fits a picture of many variants of tiny effect."}
```

## What heritability does not mean

Heritable does not mean unchangeable. Poor eyesight is heritable, and glasses correct it. And a heritability figure within a population says nothing about the causes of average differences between groups.

Nor does a low shared-environment figure mean parents are powerless. It means that, across ordinary families in the populations studied, the differences between homes do not line up with differences in adult personality as much as folklore suggests. Extreme environments, and outcomes other than personality, are a separate question.

What the evidence does say is this: in the populations studied, genes account for a substantial share of personality differences, the shared family home accounts for little, and much of the rest comes from experiences that are unique to each person and still hard to pin down.

```note What researchers still argue about
**Are the twin assumptions justified?** Critics question equal environments and the simple additive model.

**Missing heritability.** Why do identified genetic variants explain so much less than twin studies suggest?

**Which non-shared experiences matter?** Decades of searching have found few specific answers.

**Talking about it responsibly.** How to discuss heritability without sliding into determinism is an ethical as well as a scientific question.
```
