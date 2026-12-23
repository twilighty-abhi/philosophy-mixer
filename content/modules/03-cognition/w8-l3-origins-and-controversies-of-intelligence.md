---
title: Where intelligence differences come from, and what is contested
minutes: 45
summary: What heritability does and does not mean, why IQ scores rose for a century and are now falling in some countries, and how claims about group differences, stereotype threat, multiple intelligences and brain training stand up to the evidence.
---

Two facts, both well established.

First: in many countries, scores on IQ tests rose by roughly three points per decade for much of the twentieth century. Genes in a population cannot change that fast.

Second: twin studies show that differences in intelligence between people are substantially heritable.

```check
{"id": "hook", "q": "If intelligence is substantially heritable, can large rises in average IQ across generations still be caused by the environment?", "options": ["No: if a trait is heritable, the environment cannot change it much", "Yes: heritability describes differences between people within a population, and says nothing about what can change the population's average", "Only if the genes of the population changed"], "answer": 1, "explain": "This is the key idea of the lesson. Heritability is about why people in one population differ from each other at one time. A change that affects everyone, like better nutrition or more schooling, can raise the average without changing heritability at all."}
```

How can both facts be true? The answer shows exactly what heritability means. It is also a good test of whether you can hold two facts in mind at once, which this whole topic requires.

## What heritability means

**Heritability** is the share of the differences between people, in a particular population, in a particular range of environments, that is associated with genetic differences between them.

Three things follow from that definition, and each one is commonly misunderstood:

1. It is about **differences between people**, not about individuals. A heritability of 50% does not mean half of your intelligence comes from your genes. That sentence has no meaning.
2. It is **not fixed**. The same trait can have a different heritability in a different population or environment.
3. It says **nothing about whether a trait can be changed**. A trait can be highly heritable and still respond strongly to the environment.

The twin and adoption methods used to estimate heritability are covered in Module 2.

Try the simulation below. The genes of the simulated people never change. Watch what happens to heritability when you make environments more or less unequal, and then what happens when you improve everyone's environment by the same amount.

```viz
intelligence-heritability-sim
```

```myth
Myth: If intelligence is heritable, it is fixed and nothing can change it.
Fact: Heritability describes differences in one population in one range of environments. It can change when environments change, and it says nothing about whether improvements are possible.
```

## What the genetic studies say

Robert Plomin and Ian Deary (2015) summarised several key findings. One is that the heritability of intelligence rises with age: from about 20% in infancy to perhaps 80% in later adulthood, though estimates vary by study. Another is that much of the environmental influence is not shared by siblings growing up in the same family.

Modern studies also look directly at DNA. A **genome-wide association study** (GWAS) scans the genomes of very many people for small variations linked to a trait.

```study
{"who": "Savage and colleagues", "year": "2018", "title": "Genome-wide association meta-analysis in 269,867 individuals identifies new genetic and functional links to intelligence. Nature Genetics", "method": "A genome-wide association meta-analysis: combining many datasets and scanning the genome for variants linked to intelligence test scores.", "sample": "269,867 people.", "result": "205 regions of the genome and 1,016 genes were associated with intelligence. Each variant has a tiny effect. A combined genetic score explained only a modest share of differences in new samples, up to about 5% (a figure from a secondary description, not the abstract).", "status": "replicated", "statusNote": "The broad picture, that many variants each have a tiny effect, is consistent across large studies. This is a secondary judgement, not a formal replication.", "href": "https://doi.org/10.1038/s41588-018-0152-6"}
```

Notice the gap. Twin studies suggest high heritability, but scores built from measured DNA explain much less. This is called **missing heritability**, and it is only partly understood.

## Environment changes heritability

Eric Turkheimer and colleagues (2003) reported that in a US twin sample, the heritability of IQ was lower in poorer families. A later meta-analysis checked whether this holds elsewhere.

```study
{"who": "Tucker-Drob and Bates", "year": "2016", "title": "Large cross-national differences in gene by socioeconomic status interaction on intelligence. Psychological Science", "method": "A meta-analysis of studies testing whether the heritability of intelligence depends on family socioeconomic status.", "sample": "Studies from the United States, Western Europe and Australia. The total number is not given in the research brief.", "result": "In US studies, heritability was moderately lower in poorer families. In studies from Western Europe and Australia, the effect was zero or reversed.", "status": "mixed", "statusNote": "The original Turkheimer finding replicates in the US but not consistently elsewhere, according to this meta-analysis.", "href": "https://doi.org/10.1177/0956797615612727"}
```

One explanation offered is that in countries where schooling and health care are more evenly available, poorer children are less held back by their environment. Whatever the cause, the lesson is clear: the same trait can show different heritability in different societies.

## The Flynn effect

James Flynn (1987) documented large IQ gains across generations in 14 nations. IQ tests are re-normed to an average of 100 from time to time, so a gain like this shows up when a later generation is scored against an earlier generation's norms.

```study
{"who": "Pietschnig and Voracek", "year": "2015", "title": "One century of global IQ gains: a formal meta-analysis of the Flynn effect (1909-2013). Perspectives on Psychological Science", "method": "A meta-analysis of IQ gains across time.", "sample": "271 samples, almost 4 million people, from 31 countries, tested between 1909 and 2013.", "result": "Average gains of about 0.28 full-scale IQ points per year. Gains were larger for fluid reasoning (0.41) and spatial ability (0.30) than for crystallised knowledge (0.21), larger in adults than children, and smaller in recent decades.", "status": "replicated", "statusNote": "The Flynn effect itself is one of the best-documented findings in the field; this meta-analysis confirms it on a large scale.", "href": "https://doi.org/10.1177/1745691615577701"}
```

If gains ran at a steady 0.28 points a year, a population scored on norms set 30 years earlier would average about 108. See what that does to the curve.

```viz
intelligence-flynn-curve
```

What caused the rise? Proposed causes include better nutrition and health, more schooling, smaller families, and more abstract thinking in daily life. No single cause is established.

## The reversal

In several countries, the gains have slowed or gone into reverse. Was that because of who was having children? Norwegian data allowed a direct test.

```study
{"who": "Bratsberg and Rogeberg", "year": "2018", "title": "Flynn effect and its reversal are both environmentally caused. PNAS", "method": "Norwegian military conscription test scores for people born from 1962 to 1991, with comparisons within the same family.", "sample": "Norwegian conscripts across three decades of birth cohorts.", "result": "Both the rise and the later fall in scores happened within families, between siblings born in different years. So the cause is environmental, not a change in which families were having children.", "status": "not-tested", "statusNote": "A single large register study. No replication was found.", "href": "https://doi.org/10.1073/pnas.1718793115"}
```

That settles the puzzle from the start. High heritability within a generation is fully compatible with large environmental shifts between generations.

```check
{"id": "reversal", "q": "Why does it matter that the Norwegian rise and fall in IQ happened within families?", "options": ["It shows the change was genetic", "It rules out the explanation that the change came from shifts in which families had more children, pointing to environmental causes", "It shows that older siblings are always more intelligent"], "answer": 1, "explain": "Siblings share the same parents. If scores rose and then fell between siblings born in different years, changing family composition cannot explain it. Something in the environment changed."}
```

## Group differences: what the evidence does and does not show

This is the most sensitive topic in intelligence research, so precision matters more here than anywhere.

Average score gaps between groups have been documented. In 1996, a task force of the American Psychological Association (Neisser and colleagues) reviewed the evidence on the gap between Black and White Americans. It put the gap at about one standard deviation. It said the gap does not result from obvious bias in the tests, or simply from differences in socioeconomic status. On the cause, it wrote: "At present, no one knows what causes this differential." And on the genetic explanation, it said there was "certainly no such support for a genetic interpretation."

The report also stressed a point you can now see for yourself from the simulation: heritability describes variation *within* a population in a given range of environments. So it cannot, by itself, explain differences *between* groups. The Flynn effect makes the same point vividly: high heritability within a generation is compatible with large, environmentally caused shifts between generations.

Later, Richard Nisbett and colleagues (2012) reviewed environmental contributors and reported that the gap had narrowed by about 0.33 standard deviations in recent years.

The evidence here is limited and the stakes are high. The safe course is to say exactly what the data show, and no more.

```myth
Myth: If intelligence is highly heritable within groups, genes must explain differences between groups.
Fact: Heritability within a group says nothing about the causes of differences between groups. A difference between groups can be entirely environmental even when heritability within each group is high.
```

## Stereotype threat

Claude Steele and Joshua Aronson (1995) reported that Black students at Stanford scored lower on a verbal test when it was presented as a test of ability, and that the difference shrank when it was not. They called this **stereotype threat**: worse performance linked to the fear of confirming a negative stereotype about your group. The idea spread very widely.

```study
{"who": "Flore and Wicherts", "year": "2015", "title": "Does stereotype threat influence performance of girls in stereotyped domains? A meta-analysis. Journal of School Psychology", "method": "A meta-analysis of studies on stereotype threat and girls' performance on maths, science and spatial tests.", "sample": "47 effect sizes.", "result": "A mean effect of -0.22, a small effect, together with several signs of publication bias (studies with null results going unpublished). The authors called for a large replication. They did not study the Black-White verbal test case.", "status": "mixed", "statusNote": "Stereotype threat is rated mixed overall in the course's replication records. It may exist in some conditions, but it is smaller and less general than popular accounts say.", "href": "https://doi.org/10.1016/j.jsp.2014.10.002"}
```

The sample size of the original Steele and Aronson study could not be confirmed.

## Multiple intelligences

Gardner (1983) proposed several independent intelligences, such as musical, bodily-kinaesthetic and interpersonal intelligence. The idea is very popular in education. But Lynn Waterhouse (2006) argued in a critical review that it lacks empirical support: the proposed intelligences correlate with each other, which points back to g, and there is no good test showing they are independent. They are better thought of as talents. Because this is a critical review rather than a replication, treat the matter as disputed.

```myth
Myth: Multiple intelligences theory, like learning styles, is a proven basis for teaching.
Fact: Neither is well supported. The proposed intelligences correlate with each other and have not been shown to be independent.
```

## Brain training

Commercial programs promise to make you smarter. Daniel Simons and colleagues (2016) reviewed the evidence behind them. People get better at the trained tasks, but there is little convincing evidence that training improves everyday thinking. A meta-analysis of working memory training reached a similar conclusion: no convincing improvement on **far transfer** measures, meaning abilities different from the trained task, such as non-verbal reasoning or reading (Melby-Lervåg, Redick and Hulme 2016).

```myth
Myth: Brain-training games make you smarter.
Fact: You get better at the games. The evidence for improvement in everyday thinking or general ability is weak.
```

## Putting it together

Differences in intelligence between people within a population are substantially heritable, increasingly so with age, and shaped by many genes of tiny effect. Yet environments clearly matter: whole populations rose by many points in a century, and in some places are now falling, for environmental reasons. Heritability within groups cannot explain differences between groups. Popular ideas such as strong stereotype threat effects, multiple intelligences and brain training have fared poorly when tested.

```note What researchers still argue about
**What drove the Flynn effect and its reversal?** Nutrition, schooling, media and measurement quirks have all been proposed. There is no consensus.

**How big is stereotype threat?** Its size, the conditions under which it appears, and how general it is remain debated.

**Missing heritability.** Twin-based estimates are higher than what DNA-based scores explain, and the gap is only partly understood.

**Group differences.** The APA task force said in 1996 that no one knew the cause of the Black-White gap and that there was no support for a genetic interpretation. Later reviews (Nisbett and colleagues 2012) emphasise environmental contributors. Disagreement about causes persists, and the question is very hard to test directly.
```
