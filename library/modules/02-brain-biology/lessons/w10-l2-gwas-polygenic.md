---
module: 2
week: 10
lesson: 2
title: From candidate genes to GWAS and polygenic scores
objectives:
  - Explain why candidate-gene studies mostly failed to replicate.
  - Describe GWAS, polygenic scores and the missing heritability problem.
  - Explain why polygenic scores are weaker within families and across ancestries.
---

## Hook
In 2003 a headline said a gene variant explains who gets depressed after stress. Twenty years later, almost nobody believes it. What went wrong, and what replaced it?

## Core ideas
1. **The candidate-gene era.** Researchers picked a gene with a plausible biological story (for example the serotonin transporter gene, 5-HTTLPR) and tested whether variants related to a trait. Caspi et al. (2003) reported that the variant interacted with stressful life events to predict depression in a Dunedin, New Zealand birth cohort (847 people per a later review; the abstract omits the number).
2. **The collapse.** Larger studies and meta-analyses failed to confirm it (Risch et al. 2009). Duncan and Keller reviewed 103 candidate gene-by-environment studies in psychiatry: 96% of the novel studies reported significant results versus 27% of replication attempts, a pattern consistent with publication bias. Chabris et al. (2012) tried to replicate published associations between intelligence and 12 genetic variants in three samples (5,571, 1,759 and 2,441 people): only 1 of 32 tests was nominally significant when 10 to 15 would be expected if the reports were true. A 2019 analysis (Border et al.) tested 18 historical candidate genes for depression in samples of 62,138 to 443,264 people and found no support.
3. **Why it failed.** Small samples, flexible analysis, publication bias, and a flawed assumption that single genes have large effects (the fourth law, lesson 10.1).
4. **GWAS.** A **genome-wide association study** scans hundreds of thousands to millions of single-letter DNA variants (SNPs) across thousands of people, testing each against a trait with a strict significance threshold. GWAS needs huge samples. Results: educational attainment (over a million people; Lee et al. 2018), depression (Wray et al. 2018, about 135,000 cases and 345,000 controls, 44 loci), schizophrenia, height and many more.
5. **Polygenic scores.** A **polygenic score (PGS)** sums a person's small-effect variants, weighted by GWAS results. For educational attainment, the best scores explain about 11 to 13% of variance (Lee et al. 2018, combined with related cognitive traits) and about 12 to 16% (Okbay et al. 2022) in people of European ancestry; I did not check the claim that height scores explain more. They predict at the group level far better than for any individual.
6. **Missing heritability.** SNP-based estimates of heritability are lower than twin estimates (Manolio et al. 2009). Explanations: rare variants, structural variation, gene-gene interaction (Zuk et al. 2012 argued interactions can create "phantom heritability"), and inflated twin estimates. There is no consensus.
7. **Within-family limits.** GWAS signals include indirect effects: parents' genes shape the environment they create (genetic nurture, Kong et al. 2018), plus population stratification and assortative mating. Within-sibship GWAS, comparing siblings, shrinks the apparent effects for traits like education (Howe et al. 2022: 178,086 siblings from 19 cohorts; Okbay et al. 2022: direct effects explain roughly half the polygenic index's association with educational attainment).
8. **Ancestry bias.** The large majority of GWAS participants have European ancestry (around 78% of GWAS participants as of 2018, with about 10% Asian and 2% African, per a news summary of Sirugo et al. 2019; counted by study, 52% were European and 21% Asian), so polygenic scores predict less well in other groups (Martin et al. 2019: several times less accurate outside European ancestry). This raises fairness issues for clinical use.
9. **Intelligence and "the new genetics".** Plomin and von Stumm (2018) report that GWAS now account for about 20% of the roughly 50% heritability of intelligence and argue PGS will become useful predictors; critics say predictions are modest, confounded and risk misuse. Both camps agree PGS are not deterministic.

## Key studies
- **Caspi et al. (2003), Science.** DOI 10.1126/science.1083968. 5-HTTLPR by life stress on depression in a birth cohort (847 people per a later review). Status: failed (Risch 2009; Border 2019; matches replication-status.json). Verified: true.
- **Risch et al. (2009), JAMA.** DOI 10.1001/jama.2009.878. Meta-analysis of 14 studies, 14,250 participants (1,769 with depression). Finding: stressful events predicted depression (OR 1.41) but there was no association with genotype (OR 1.05) and no interaction (OR 1.01, 95% CI 0.94 to 1.10). Status: failed (original effect). Verified: true.
- **Border et al. (2019), Am J Psychiatry.** DOI 10.1176/appi.ajp.2018.18070881. Abstract: 18 candidate genes studied 10 or more times; preregistered analyses in samples of 62,138 to 443,264 people; no clear evidence for any candidate polymorphism main effect or gene-by-environment interaction, and candidate genes were no more associated with depression than non-candidate genes. Status: failed. Verified: true.
- **Chabris et al. (2012), Psychol Sci.** DOI 10.1177/0956797611435528. 12 variants, three samples (5,571, 1,759, 2,441), 1 of 32 tests nominally significant (abstract). Verified: true.
- **Duncan and Keller (2011), "A critical review of the first 10 years of candidate gene-by-environment interaction research in psychiatry", Am J Psychiatry.** DOI 10.1176/appi.ajp.2011.11020191 (found by title search; confirmed). 103 studies from 2000 to 2009; 96% of novel studies significant versus 27% of replication attempts; positive replications had smaller samples (abstract). Verified: true.
- **Manolio et al. (2009), "Finding the missing heritability of complex diseases", Nature.** DOI 10.1038/nature08494. Verified: true.
- **Lee et al. (2018), Nat Genet.** DOI 10.1038/s41588-018-0147-3. About 1.1 million people; 1,271 independent genome-wide-significant SNPs; polygenic scores from a multi-phenotype analysis explained 11 to 13% of variance in educational attainment and 7 to 10% in cognitive performance (abstract). Status: mixed (real associations that shrink within families, per replication-status.json and Howe/Okbay; the cross-GWAS replication claim was not checked). Verified: true.
- **Okbay et al. (2022), Nat Genet.** DOI 10.1038/s41588-022-01016-z. About 3 million people; 3,952 approximately uncorrelated significant SNPs; polygenic index explains 12 to 16% of educational-attainment variance; direct effects (controlling for parental indices) about half the index's association (abstract). Verified: true.
- **Howe et al. (2022), Nat Genet.** DOI 10.1038/s41588-022-01062-7. Within-sibship GWAS: 178,086 siblings from 19 cohorts, 25 phenotypes; within-sibship estimates were smaller than population estimates for height, educational attainment, cognitive ability and others (abstract). Verified: true.
- **Kong et al. (2018), "The nature of nurture", Science.** DOI 10.1126/science.aan6877. Polygenic score of non-transmitted alleles in 21,637 probands has an effect on educational attainment 29.9% as large as the transmitted score (abstract). Verified: true.
- **Zuk et al. (2012), PNAS.** DOI 10.1073/pnas.1119675109. Verified: true.
- **Wray et al. (2018), Nat Genet.** DOI 10.1038/s41588-018-0090-3. 135,458 cases and 344,901 controls, 44 independent loci (abstract). Verified: true.
- **Plomin and von Stumm (2018), Nat Rev Genet.** DOI 10.1038/nrg.2017.104. Verified: true.
- **Martin et al. (2019), Nat Genet.** DOI 10.1038/s41588-019-0379-x. Verified: true.
- **Sirugo, Williams and Tishkoff (2019), Cell.** DOI 10.1016/j.cell.2019.02.048. Verified: true.

## Common misconceptions
- "There is a gene for intelligence/depression." Thousands of variants each with tiny effects.
- "A polygenic score predicts your future." It shifts probabilities slightly.
- "GWAS results are pure biology." They include environment through correlated parents and ancestry.
- "Missing heritability means genes don't matter." It means we have not found all the variants.

## Disagreements and open questions
- Why do SNP-based and twin heritability estimates differ?
- How much of GWAS signal is indirect or confounded?
- Should polygenic scores be used in embryo selection or schools?

## Visual and lab ideas
- **Manhattan plot explorer.** Click a peak on a synthetic Manhattan plot to see significance threshold; raise sample size to watch peaks emerge.
- **Polygenic score builder.** Learners add many tiny effects and see a bell curve; overlay actual outcomes to see weak individual prediction.
- **Ancestry accuracy chart.** Bars of prediction accuracy by ancestry group.

## Quiz seeds
1. Why do candidate-gene studies fail?
   - A. Small samples and false positives (correct).
   - B. Genes do not exist (wrong).
   - C. DNA cannot be measured (wrong).
   - D. They used twins (wrong).
2. A GWAS tests:
   - A. Many SNPs across the genome against a trait (correct).
   - B. One gene only (wrong).
   - C. Twin correlations (wrong).
   - D. Epigenetic marks only (wrong).
3. A polygenic score is:
   - A. A weighted sum of many small-effect variants (correct).
   - B. One gene (wrong).
   - C. An IQ test (wrong).
   - D. A diagnosis (wrong).
4. Why are polygenic scores less accurate in non-European ancestry groups?
   - A. GWAS samples mostly European (correct).
   - B. Different DNA structure (wrong).
   - C. Lower heritability always (wrong).
   - D. Measurement is illegal (wrong).
5. Written: What is genetic nurture and why does it complicate interpreting GWAS?

## Flashcard seeds
- Q: What is a SNP? A: A single-letter DNA variation among people.
- Q: What is GWAS? A: Testing millions of variants genome-wide for association with a trait.
- Q: What is a polygenic score? A: Summed, weighted effects of many variants.
- Q: What is missing heritability? A: Gap between twin and DNA-based estimates.
- Q: What is genetic nurture? A: Parents' non-transmitted genes affecting a child through environment.
- Q: Candidate-gene status? A: Largely failed to replicate.
- Q: What problem affects PGS across groups? A: Ancestry bias from European-dominated GWAS.

## Go deeper
- Primary paper: Border et al. (2019), https://doi.org/10.1176/appi.ajp.2018.18070881.
- Book chapter: OpenStax Psychology 2e chapter 3, https://openstax.org/books/psychology-2e/pages/3-introduction.
- Free lecture: no free lecture on GWAS or polygenic scores was found in the course list at /library/courses/. Sapolsky's 2010 Stanford genetics lectures predate this literature.

## Sources
caspi2003, risch2009, border2019, chabris2012, duncan2011, manolio2009, lee2018, okbay2022, howe2022, kong2018, zuk2012, wray2018, plomin2018, martin2019, sirugo2019, openstax-psych2e-ch3
