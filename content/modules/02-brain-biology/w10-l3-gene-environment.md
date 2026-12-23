---
title: Genes, environment and what genetics does not say
minutes: 35
summary: How genes and environments intertwine through correlation, interaction and genetic nurture, why the epigenetics hype outruns the human evidence, and what behavioural genetics does and does not imply about groups, change and fairness.
---

"It's not nature versus nurture. It's both." You will hear this said as if it settled the matter. It is true, but it is vague. Both how? In what proportions? And what follows for how we treat people?

Start with a concrete case.

```check
{"id": "hook", "q": "A girl loves reading. Her parents are keen readers too, and the house is full of books. Is her love of reading caused by her genes or by her environment?", "options": ["Her environment: she grew up surrounded by books", "Her genes: she inherited it from her parents", "The two cannot be cleanly separated here, because the same parents gave her both her genes and her bookish home"], "answer": 2, "explain": "Her parents' own tendencies shaped both the genes they passed on and the home they built. Genes and environment arrive together, correlated. This is called passive gene-environment correlation."}
```

This lesson is about the ways genes and environments get tangled, and about the conclusions behavioural genetics does not license, however often people draw them.

## Genes shape the environments you meet

**Gene-environment correlation** (often written **rGE**) means that people's genes influence which environments they end up in. It comes in three kinds.

- **Passive.** Parents provide both genes and an environment, and both are shaped by the parents' own genes. The reading family above is the example. The child does nothing to create the correlation.
- **Evocative.** A child's traits draw particular responses from other people. A cheerful, sociable toddler may get more smiles and conversation than a withdrawn one, and those responses become part of their environment.
- **Active.** People pick environments that fit their tendencies. A teenager who enjoys music seeks out a band, a choir, friends who play.

All three mean that "the environment" is partly a product of genes. That is why splitting a trait neatly into a genetic part and an environmental part is so hard.

```check
{"id": "rge", "q": "An adult who finds crowds draining chooses a quiet job working alone. Which kind of gene-environment correlation is this?", "options": ["Active: the person selects an environment that suits their tendencies", "Passive: the parents provided the environment", "Evocative: other people react to the person's traits"], "answer": 0, "explain": "Active. The person is choosing the environment. Passive correlation comes from parents providing both genes and surroundings; evocative from other people's reactions."}
```

## Genes can change how much an environment matters

**Gene-environment interaction** (**GxE**) is a different idea. It means that the effect of an environment depends on genotype, or equivalently that the effect of genes depends on the environment. People may differ in how sensitive they are to the same circumstances.

The model below shows what an interaction would look like. With no interaction, a better environment lifts everyone by the same amount, and the lines stay parallel. With an interaction, the lines fan out, and genetic differences matter more in some environments than in others.

```viz
genetics-gxe-interaction
```

Be careful with real claims of GxE. You saw in lesson 10.2 that the candidate-gene interaction studies, including the famous 5-HTTLPR and stress result, were largely unreliable. The current approach uses polygenic scores instead of single genes, and its results so far are mixed. You also met a related idea in lesson 10.1: in one study, the heritability of children's IQ was much lower in poor families than in affluent ones.

## Parents' genes, child's environment

**Genetic nurture** is a kind of passive correlation that can be measured directly.

```study
{"who": "Kong and colleagues", "year": "2018", "title": "The nature of nurture: effects of parental genotypes. Science", "method": "Parents and their children were genotyped. Researchers built a polygenic score for educational attainment from the gene variants the parents carried but did not pass on to the child, and tested whether it still predicted the child's education.", "sample": "21,637 people (the children, called probands) with genotyped parents.", "result": "The score from non-transmitted variants had an effect on educational attainment 29.9% as large as the score from the transmitted variants. Genes the child never inherited mattered, presumably through the environment the parents created.", "status": "not-tested", "statusNote": "Reported to have been repeated in other cohorts, but this was not checked for this course. Within-sibling studies (Howe and colleagues 2022) fit the same picture: part of the population link between genes and education is indirect.", "href": "https://doi.org/10.1126/science.aan6877"}
```

The likely route is education-related parenting. Parents' genes influence their own education and interests, and those shape the home they provide.

## Heritability depends on the setting

Lesson 10.1 stressed that heritability belongs to a population at a time. Here is a striking consequence. **When environments become more equal, heritability goes up.** Heritability is the genetic share of all the variation. If environmental differences shrink, the genetic differences make up a larger share of what is left, even though the genes themselves have not changed at all.

The classic way to see this, and the most important limit on what heritability can tell you, is a thought experiment about seeds and soil.

```viz
genetics-seeds-and-soil
```

Take a bag of genetically varied seeds. Sow half in a field of poor soil and half in a field of rich soil. Within each field, the plants differ in height mainly because of their genes, so heritability within each field is high. But the difference *between* the two fields is caused entirely by the soil.

So a trait can be highly heritable within each of two groups, while the difference between the groups is wholly environmental. Heritability within a group says nothing about the causes of differences between groups.

```myth
Myth: If a trait is heritable within groups, differences between groups must be genetic too.
Fact: Within-group heritability says nothing about why groups differ. In the seeds-and-soil example, heritability is high in both fields and the gap between them is caused entirely by the soil.
```

```check
{"id": "equal", "q": "Suppose a country made schooling much more equal, so children's educational environments differed far less. What would you expect to happen to the heritability of educational attainment there?", "options": ["It would fall to zero, because schools would be the same", "It would rise, because environmental differences make up a smaller share of the remaining variation", "It could not change, because heritability is fixed by genes"], "answer": 1, "explain": "Heritability is a share. Shrinking the environmental differences makes the genetic differences a bigger share of what remains. A rise in heritability can be a sign of fairer environments, not of genes becoming more powerful."}
```

## Epigenetics: the hype and the evidence

**Epigenetics** refers to chemical marks on DNA that change how active a gene is without changing the DNA sequence itself. It is a real and important part of biology.

It has also become a popular story: that trauma can be passed down through generations by epigenetic marks. Here the evidence is much weaker than the story.

Work in rats is reported to show that the care a mother gives can change how stress-related genes are regulated in her offspring. The specific studies were not checked for this course. In humans, the claims, especially about inheritance across generations, rest on shakier ground. Samples are small. Epigenetic marks differ between tissues and cell types, so where the sample was taken can drive the results. And genetic differences can masquerade as epigenetic ones. Treat the popular narratives with caution.

```myth
Myth: Epigenetics proves that trauma is inherited.
Fact: The human evidence is limited, with small samples and several confounders. The animal findings do not transfer automatically to people.
```

## What genetics does not show

Behavioural genetics finds that genetic differences matter for almost every trait (the first law from lesson 10.1). It does **not** show:

- that differences *between groups* are genetic (see the seeds and soil);
- that traits are fixed (recall height rising with nutrition);
- that interventions are futile. Heritability says nothing about what a new environment or a new treatment could do.

```myth
Myth: Genes are destiny.
Fact: Genetic differences shift probabilities. They do not fix outcomes, and they always act through environments.
```

```myth
Myth: If a trait is heritable, the environment has no effect on it.
Fact: Genes and environments interact and correlate constantly. A heritable trait can still respond strongly to its environment.
```

## Policy and fairness

Polygenic scores might one day help target support to people who need it. The risks are just as real: stigma, misuse in choosing embryos, and mistaking a correlation for a cause.

```study
{"who": "Martin and colleagues", "year": "2019", "title": "Clinical use of current polygenic risk scores may exacerbate health disparities. Nature Genetics", "method": "An analysis of how well polygenic scores predict in people of different ancestries.", "sample": "Not given here.", "result": "Polygenic scores were several times less accurate outside European ancestry, because the studies that produced them were mostly of European-ancestry people.", "status": "not-tested", "statusNote": "No replication status is recorded here. The warning follows from who has been included in genetic studies so far.", "href": "https://doi.org/10.1038/s41588-019-0379-x"}
```

Harden (2021) argues that genetics can be used to *promote* equality, for example by taking genetic differences into account when evaluating whether a policy works. Critics worry that any focus on genetic differences slides towards determinism.

## Three questions to keep apart

When genetics enters an argument about people, separate three questions:

1. **Variance.** How much do people differ, and what goes along with those differences? Behavioural genetics speaks to this.
2. **Malleability.** How much could an intervention change the trait? That needs evidence from interventions, not heritability.
3. **Values.** What is fair? That is a question about values, which no data set can answer alone.

Most bad arguments about genes jump from the first question to the second or third without noticing.

Try it on a claim you might hear: "Educational attainment is heritable, so spending more on schools is wasted." The first question gets a fair answer: genetic differences do go along with differences in education. But the conclusion is about the second and third questions. Heritability cannot tell you whether better schools would help (remember the rich soil, and height rising with nutrition). And whether to spend the money is partly a question of what a society owes its children. The argument fails at the jump, not at the data.

```note What researchers still argue about
**How big is genetic nurture?** How large are these indirect effects for different outcomes, beyond education?

**Responsible use.** Can polygenic scores be used responsibly in education or medicine, given their weak individual prediction and ancestry bias?

**Unequal societies.** How can genetic and environmental effects be told apart when environments themselves are so unequal, and partly sorted by genes?
```
