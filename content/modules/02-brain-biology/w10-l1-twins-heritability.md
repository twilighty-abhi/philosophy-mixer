---
title: Twins, adoptees and heritability
minutes: 40
summary: How twin and adoption studies separate genetic from environmental influences, what heritability does and does not mean, and the "laws" that summarise fifty years of behaviour genetics.
---

Two identical twins are separated as babies and raised by different families. Decades later they meet and discover they share odd habits, the same favourite things, the same way of laughing. Stories like this make great headlines.

What should you conclude from them?

```check
{"id": "hook", "q": "Identical twins raised apart turn out to be strikingly similar in several ways. What is the most defensible conclusion?", "options": ["Their genes determined their habits", "Nothing: it must be coincidence", "On average, genetic differences contribute to differences between people, but a single pair cannot show how much or how"], "answer": 2, "explain": "One pair proves very little. Some matches will be coincidences, which are expected when you compare many traits. What twins can tell us comes from studying many pairs and comparing identical with fraternal twins, and even then the answer is about differences across a population, not about what controls any one person."}
```

This lesson is about what twin studies can tell us, and about one word that is misunderstood more than almost any other in psychology: heritability.

## The question behind it all

People differ. Some are more anxious, some score higher on intelligence tests, some become depressed. **Behaviour genetics** asks how much of those *differences between people* go along with genetic differences, and how much with differences in their environments.

Notice the framing. The question is never "how much of my anxiety is genetic?" It is "in this group of people, how much of the spread in anxiety goes along with the spread in their genes?" That distinction is the key to everything below.

## How twins help

Nature runs a useful experiment. **Identical twins** (monozygotic, or **MZ**) come from one fertilised egg, so they share about 100% of their **segregating genes**, the genetic variants that differ from person to person. **Fraternal twins** (dizygotic, or **DZ**) come from two eggs, so like any brothers and sisters they share about 50% of them on average.

Both kinds of twin grow up in the same family at the same time. So if identical twins are more alike on a trait than fraternal twins, the most likely reason is their extra genetic similarity.

Similarity is measured with a **correlation**: a number from 0 (twins no more alike than strangers) to 1 (twins identical on the trait). A rough rule called **Falconer's formula** turns the two twin correlations into an estimate:

**heritability ≈ 2 × (MZ correlation − DZ correlation)**

The logic: going from fraternal to identical twins adds about half of the genetic sharing, so doubling the extra similarity estimates the full genetic contribution. Try it.

```viz
twin-heritability-calculator
```

Work through the three presets. In "genes only", identical twins (0.6) are exactly twice as alike as fraternal twins (0.3). That is the pattern you would expect if all the family resemblance came from shared genes, so the shared-environment estimate is zero. In "family only", both kinds of twin are equally alike (0.5 each). The identical twins' extra genetic sharing adds nothing, so the heritability estimate is zero and the resemblance is credited to the home they share. In every case, whatever makes even identical twins differ from each other (1 minus their correlation) is credited to the **non-shared environment**, along with measurement error.

```check
{"id": "falconer", "q": "For a trait, identical twins correlate 0.6 and fraternal twins correlate 0.4. What is Falconer's estimate of heritability?", "options": ["0.2", "0.4", "0.6"], "answer": 1, "explain": "2 × (0.6 − 0.4) = 0.4. The difference between the twin types is 0.2, and doubling it gives the estimate."}
```

**Adoption studies** work from a different angle. Adopted children get their genes from one family and their upbringing from another. If they resemble their biological relatives, that points to genes. If they resemble their adoptive family, that points to the **shared environment**, the parts of the environment that family members have in common.

## The twins raised apart

```study
{"who": "Bouchard and colleagues", "year": "1990", "title": "Sources of human psychological differences: the Minnesota study of twins reared apart. Science", "method": "Twins (and triplets) separated in infancy and raised in different homes were brought together and assessed on many psychological measures, over about a week each.", "sample": "More than 100 sets of twins or triplets reared apart.", "result": "About 70% of the variation in IQ was associated with genetic variation. On personality, interests and attitudes, identical twins raised apart were about as similar as identical twins raised together.", "status": "replicated", "statusNote": "A meta-analysis of fifty years of twin studies (Polderman and colleagues 2015, 14,558,903 twin pairs) found an average heritability of 49% across traits, so genes account for about half of the variation in twin data. This does not mean traits are fixed.", "href": "https://doi.org/10.1126/science.2218526"}
```

Notice what the reared-apart design adds. Identical twins raised in different homes share their genes but not their family environment. If they turn out about as alike as identical twins raised together, then sharing a home added little extra similarity on those traits, at least within the range of homes the twins were placed in.

## What fifty years of twin studies show

```study
{"who": "Polderman and colleagues", "year": "2015", "title": "Meta-analysis of the heritability of human traits based on fifty years of twin studies. Nature Genetics", "method": "A meta-analysis that pooled twin studies published over fifty years, across a very wide range of traits.", "sample": "17,804 traits from 2,748 publications, covering 14,558,903 partly overlapping twin pairs.", "result": "Across all traits, the average reported heritability was 49%: about half the variation went with genetic differences and half with environmental ones. For 69% of traits, the twin correlations fitted a simple model in which genetic effects just add up, and the data did not fit substantial effects of shared environment or of genes interacting.", "status": "replicated", "statusNote": "This is itself a summary of thousands of studies, and the broad pattern of moderate heritability across traits is consistent across them. Its numbers carry all the assumptions of the twin method described below.", "href": "https://doi.org/10.1038/ng.3285"}
```

## What heritability means, exactly

Here is the definition, and it is worth reading slowly.

**Heritability** is the proportion of the variation in a trait, *in a particular population at a particular time*, that is statistically associated with genetic differences.

Three things follow.

1. **It is about groups, not individuals.** A heritability of 50% does not mean that half of your trait is "genetic" and half is "environmental". For one person, genes and environment are not two piles you can weigh separately.
2. **It belongs to a population and a time.** Change the population or its circumstances, and the heritability can change.
3. **It says nothing about whether a trait can be changed.** Height is highly heritable. Yet average height rose sharply over the last century, because of better nutrition. High heritability within a population and a big environmental shift in the whole population's average can both be true at once.

```myth
Myth: A heritability of 50% means half of my trait comes from my genes.
Fact: Heritability describes the spread of a trait across a population, not the make-up of one person. It is the share of the differences between people that is associated with genetic differences.
```

```myth
Myth: If a trait is highly heritable, it cannot be changed.
Fact: Height and eyesight are both heritable, and both are changed by environment. Heritability says nothing about how a trait responds to a new environment or an intervention.
```

```check
{"id": "height", "q": "Height is highly heritable, yet a country's average height rose a lot over a century. Is that a contradiction?", "options": ["Yes: if height were really heritable, it could not change", "No: heritability describes differences between people in one population at one time, and says nothing about what shifts the whole population's average", "Yes, so the heritability estimates must be wrong"], "answer": 1, "explain": "No contradiction. Within any one generation, taller and shorter people differ partly because of genes. Better nutrition raised everyone's height, which heritability was never measuring."}
```

## The assumptions behind the numbers

The classic twin model rests on assumptions:

- **The equal environments assumption.** Identical and fraternal twins share their environments to the same extent, where it matters for the trait.
- **No assortative mating.** Parents do not pair up by resembling each other on the trait.
- **Additive genetic effects.** Genes simply add up, rather than interacting with each other.

When these fail, the estimates are biased. The commonest criticism is that identical twins are treated more alike than fraternal twins. If so, part of their extra similarity is environmental, and Falconer's formula wrongly credits it to genes. Use the second part of the calculator above to see how fast that inflates the estimate. How large this bias is in practice is still argued over.

```myth
Myth: Twin studies prove that genes are destiny.
Fact: Twin studies show that genetic differences matter on average across a population. For any one person the effects are probabilistic, and the estimates rest on assumptions that may not fully hold.
```

## Heritability can change with circumstances

```study
{"who": "Turkheimer and colleagues", "year": "2003", "title": "Socioeconomic status modifies heritability of IQ in young children. Psychological Science", "method": "Intelligence test (WISC) scores of 7-year-old twins from a large research project, many from families near or below the poverty line, were analysed with a model that let the genetic and environmental shares vary with family socioeconomic status.", "sample": "7-year-old twins from the National Collaborative Perinatal Project.", "result": "In poor families, about 60% of the variation in IQ was associated with the shared environment and the genetic contribution was close to zero. In affluent families the result was roughly the reverse.", "status": "mixed", "statusNote": "Whether this pattern holds in other samples and other countries is not settled. Later replication results were not checked for this course.", "href": "https://doi.org/10.1046/j.0956-7976.2003.psci_1475.x"}
```

```viz bars
{"title": "Shares of IQ variation in 7-year-olds, by family circumstances (Turkheimer and colleagues 2003)", "series": ["Genes", "Shared environment"], "groups": [{"label": "Poor families", "values": [0, 60]}, {"label": "Affluent families", "values": [60, 0]}], "caption": "Approximate. The paper reports about 60% shared environment and close to zero genetic contribution in poor families, and describes affluent families as roughly the reverse. This is one study; it shows that heritability is not a fixed property of a trait."}
```

This is the point of the definition made concrete. The same trait, at the same age, in the same country, had a very different heritability depending on the families' circumstances.

## The laws of behaviour genetics

In 2000 Turkheimer summed up the field in three "laws". Paraphrased:

1. All human behavioural traits are heritable.
2. The effect of being raised in the same family is smaller than the effect of genes.
3. A substantial portion of the variation is not accounted for by genes or families.

In 2015 Chabris and colleagues added a **fourth law**: a typical behavioural trait is associated with very many genetic variants, each of which has a tiny effect. You will see why that matters in the next lesson.

The second law surprises people. Environmental influences that make siblings *different* from each other (the **non-shared environment**: different friends, different experiences, chance events) tend to matter more than those that make them alike, once children grow up. This does not mean parenting is irrelevant. These models measure differences between families within the ordinary range of families studied. They do not tell you what would happen to a child raised in extreme neglect, or what a specific change in parenting would do.

```note What researchers still argue about
**The equal environments assumption.** How much are identical twins' environments more alike than fraternal twins', and how much does that inflate twin estimates?

**The gap with DNA studies.** Why are heritability estimates from twins higher than those from methods that measure DNA directly? (This is the subject of lesson 10.2.)

**When families matter more.** Does the shared family environment matter more for some outcomes, or in some circumstances, as the socioeconomic findings suggest?
```
