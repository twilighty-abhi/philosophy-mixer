---
module: 13
week: 2
lesson: 1
title: Sex and gender differences in psychology
objectives:
  - State the gender similarities hypothesis and one criticism of it.
  - Name areas where average differences are larger and where they are near zero.
  - Distinguish mean differences from variability differences and read a distribution overlap.
  - Explain why biology and socialisation are both studied, with examples of each kind of evidence.
---

Educational note: this lesson summarises group averages. Averages say nothing certain about any individual, and the research here is not a guide for how anyone should live or be treated.

## Hook
Popular books say men and women are from different planets. Meta-analyses say the overlap between the two distributions is usually huge. Which is closer to the truth, and where does each claim break down?

## Core ideas
1. **Effect sizes and overlap.** A standardised difference (Cohen's d) expresses a gap in units of spread. Small d means the two groups' distributions overlap heavily. A 2026 study in the sources describes d of 0.31-0.45 as 82-88% distributional overlap, a handy rule of thumb for the learner.
2. **The gender similarities hypothesis.** Hyde (2005), reviewing 46 meta-analyses, argued males and females are similar on most, but not all, psychological variables, that differences vary with age and context, and that overinflated claims carry costs. Zell, Krizan and Teeter (2015) re-tested this with 106 meta-analyses and 386 effects: the average absolute difference was d = 0.21 (SD 0.14), with 46% of effects small and 39% very small, fluctuating by domain but largely constant across age, culture and generations. So the hypothesis is well supported on average but is not "no differences". Critique: an average over many variables can hide large differences on a few important ones (a criticism read in the replication-status record, not in the abstract).
3. **Where differences are larger.** A 2026 meta-analysis of mental rotation (41 studies, 59 effect sizes) found males ahead with d = 0.60 (95% CI 0.54-0.67), similar to earlier meta-analyses, with high heterogeneity. A meta-analysis of vocational interests (Su and Rounds 2015; 209,810 men and 223,268 women across 52 samples) found d = 0.83-1.21 favouring men in engineering interests and d = -0.33 and -0.40 favouring women in social sciences and medical services. A 1996 meta-analysis found unprovoked men are more aggressive than women but provocation markedly attenuates the difference, supporting a context-and-role account.
4. **Where differences are near zero.** An individual-participant meta-analysis of international student assessments (1994-2023, 112 countries) found average SMDs of 0.01 for science achievement and 0.01 for motivation, a negligible pattern, with a physics advantage for males and biology advantage for females. This is a preprint (not peer reviewed) and treat accordingly. I did not read an abstract for the Hyde 2008 mathematics paper (no abstract available), so I give no numbers for it.
5. **Biology and socialisation.** Prenatal hormones: a meta-analysis of 20 samples of classic congenital adrenal hyperplasia (Kung 2024) found females with CAH differ from control females on sex-typed play (gs = 0.95-1.08) while males with CAH differ little from control males, and control sex differences were large (gs = 0.83-2.78). The authors read this as prenatal androgens masculinising play, while discussing socio-cognitive influences too. Socialisation evidence: the aggression meta-analysis and gender-role views; the cross-cultural personality evidence was not read this session, so I make no claim on it.
6. **Greater male variability (GMV).** Males may be more spread out than females on some traits even when means match. A brain-imaging study of 3,069 people aged 8-95 found greater male variability in cortical surface area and several volumes but similar variance in cortical thickness. Johnson, Carothers and Deary (2008) reported that in Scottish 11-year-olds males showed more variability in general intelligence, including above the mode, but that this did not account for the sex difference in other measures (abstract truncated); an X-chromosome hypothesis was proposed and a commentary (Turkheimer and Halpern 2009) argued X-linked explanation is supported only for the excess of males diagnosed with intellectual disability. A 2022 meta-analysis of over 2,100 effects from 220 animal species found no evidence for greater male variability in animal personality, undermining the "sexual selection makes males more variable" premise. Related: in dyslexia, mean plus variance differences explained male overrepresentation at the low tail (Arnett 2017).

## Key studies
- Hyde 2005, American Psychologist. DOI 10.1037/0003-066X.60.6.581. Status: mixed, per library/replication/replication-status.json entry `hyde-gender-similarities`; I read the Hyde and Zell abstracts. Verified true.
- Zell, Krizan and Teeter 2015, DOI 10.1037/a0038208. Meta-synthesis. Verified true.
- Su and Rounds 2015, Front Psychol, DOI 10.3389/fpsyg.2015.00189. Verified true.
- Hervin and Gibson 2026 mental rotation, DOI 10.1177/17470218261419079. Recent; consistent with earlier work they cite. Verified true.
- Kung et al. 2024, Neurosci Biobehav Rev, DOI 10.1016/j.neubiorev.2024.105616. Natural-experiment meta-analysis; causal interpretation debated. Verified true.
- Brunner et al. 2026 preprint, DOI 10.31234/osf.io/wx5em_v1 (not peer reviewed). Verified true.
- Forde et al. 2020, Cereb Cortex, DOI 10.1093/cercor/bhaa123; Johnson et al. 2008, DOI 10.1111/j.1745-6924.2008.00096.x; Turkheimer and Halpern 2009, DOI 10.1111/j.1745-6924.2009.01169.x; Harrison et al. 2022, DOI 10.1111/brv.12818; Bettencourt and Miller 1996, DOI 10.1037/0033-2909.119.3.422. Verified true.

## Common misconceptions
- "Men and women are basically different species." Average difference across 386 effects was d = 0.21.
- "No differences exist." Mental rotation (d = 0.60) and engineering interests (d about 0.8-1.2) are sizeable.
- "A group difference tells you about an individual." With heavy overlap it does not.
- "Biology versus culture." The evidence read includes both hormonal and contextual effects.

## Disagreements and open questions
- Whether averaging across many variables is a fair test of "similarity".
- How much of a difference like mental rotation is training and culture.
- Whether greater male variability is general, real, or domain-specific, and whether its animal-evolution rationale holds.
- Why interests differ and how fixed they are.

## Visual and lab ideas
- Overlap slider: two bell curves whose d the learner sets; a readout of overlap and "if I pick one person at random from each group, how often does the usual direction hold?" (compute live).
- Mean versus variance toggle: curves with equal means but unequal spread, showing tail ratios.
- Effect-size ladder listing sourced effects (science SMD 0.01, aggression, mental rotation 0.60, engineering interests up to 1.21).

## Quiz seeds
1. Zell 2015 found the average absolute difference to be (a) d = 1.5 (b) d = 0.21 - correct (c) zero (d) d = 0.9. Reported in the abstract.
2. Equal means with unequal variance produces (a) no tail differences (b) more cases at both ends for the more variable group - correct (c) only high-end differences (d) no overlap. A and C are wrong in logic.
3. The CAH meta-analysis suggests (a) social pressure alone explains play (b) prenatal androgens affect play behaviour, alongside other influences - correct (c) no effect (d) males with CAH differ greatly. D is contradicted.
4. The animal personality meta-analysis found (a) males more variable (b) no evidence of greater male variability - correct (c) females more variable (d) a size link. Abstract says no significant differences.
5. Written: explain why a d of 0.6 still leaves most people overlapping.

## Flashcard seeds
- What is the gender similarities hypothesis? Males and females are similar on most, not all, psychological variables.
- Average |d| in Zell 2015? 0.21.
- Mental rotation d in 2026 meta-analysis? 0.60.
- Largest interest gap field? Engineering, d 0.83-1.21.
- What does GMV mean? Greater male variability: males spread more widely, even if means are equal.
- What did Kung 2024 use as a natural experiment? Females with classic CAH, exposed to high prenatal androgens.
- Aggression gap and provocation? Provocation attenuates the gap.
- What does overlap of 82-88% mean? Distributions mostly coincide.

## Go deeper
- Paper: Zell, Krizan and Teeter 2015, DOI 10.1037/a0038208.
- Book chapter: OpenStax Psychology 2e, gender and sexuality section of the lifespan or personality chapters (not fetched).
- Lecture: Sapolsky Stanford lectures 15-17 on sexual behaviour (YouTube links in library/courses/stanford-sapolsky-human-behavioral-biology.md, not opened by me; that course predates many replication findings). No free lecture dedicated to sex differences evidence was found.

## Sources
hyde2005, zell2015, su2015, hervin2026, kung2024, brunner2026, forde2020, johnson2008, turkheimer2009, harrison2022, bettencourt1996, arnett2017, nassim2026
