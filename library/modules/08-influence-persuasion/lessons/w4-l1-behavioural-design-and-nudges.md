---
module: 8
week: 4
lesson: 1
title: Behavioural design and nudges
objectives:
  - Define choice architecture, nudges and defaults
  - Summarise what meta-analyses and large field trials say about nudge effect sizes
  - Explain the publication-bias debate
  - Judge whether a nudge helps the person or the designer
---

## Hook
In some countries almost everyone is an organ donor; in others few are. The difference looks like a matter of national character, yet it tracks a single tick box. Can the layout of a choice shape behaviour that much, and does it still hold when governments test it at scale?

## Core ideas
1. **Choice architecture.** The way choices are presented: order, defaults, wording, effort. A **nudge** (Thaler and Sunstein, 2008) is a feature of choice architecture that predictably alters behaviour without forbidding options or changing incentives much. Nudges are meant to be easy and cheap to avoid.
2. **Defaults.** The pre-selected option. Johnson and Goldstein (2003) compared countries where organ donation is opt-in with those where it is opt-out and found far higher effective consent in opt-out countries (country figures such as 99% versus well under 30% are recalled, not confirmed). Their related online experiment (Transplantation, 2004) is reported to have found consent of 42% under an opt-in default versus 82% and 79% under opt-out defaults (secondary report). Defaults work through inertia, perceived endorsement and effort.
3. **Automatic enrolment.** Madrian and Shea (2001) found that when a large US company moved to automatic enrolment in its 401(k) plan, participation among employees in tenure months 3 to 15 rose from 37% to 86% (figure from an NBER summary of the study). Thaler and Benartzi (2004) designed "Save More Tomorrow", where employees commit to raising their saving rate with future pay rises; in the first implementation 78% of those offered the plan joined, 80% of joiners stayed through the fourth pay raise, and average saving rates rose from 3.5% to 13.6% over 40 months (listing of the paper's abstract).
4. **Social norms and simplification.** Telling people what most others do, or reducing steps to act, are common nudges (see week 1).
5. **Meta-analytic summary.** Mertens et al. (2022) analysed more than 200 studies (447 effect sizes, about 2.15 million participants after a May 2022 correction) and found an average effect of d = 0.43 (95% CI 0.38 to 0.48). The originally published figure was d = 0.45 [0.39, 0.52]; the correction removed observations from a retracted paper and fixed coding errors. Decision-structure nudges such as defaults (d = 0.62) outperformed decision-information (0.34) and decision-assistance (0.28) nudges, and food choices responded most.
6. **Scale check.** DellaVigna and Linos (2022) compared 126 randomised trials run by two US nudge units (23 million people) with published academic trials. The academic average was about 8.7 percentage points; the nudge-unit trials averaged about 1.4 points. They estimated that selective publication together with low statistical power explained about 70% of the gap.
7. **Publication bias debate.** Maier et al. (2022; a short PNAS letter using robust Bayesian meta-analysis) argued that after correcting the Mertens meta-analysis for publication bias there is "no evidence for nudging", while noting that heterogeneity means some nudges may still work. Szaszi et al. (2022), in the same journal, reported bias-adjusted average effects between d = 0.08 (severe bias assumed) and d = 0.31 (moderate), and argued against expecting large, consistent nudge effects. Defenders reply that the correction methods are strong assumptions and that some nudge types, such as defaults, remain well supported. The honest reading is that average effects are smaller than headlines suggest but not zero for all nudges.
8. **Related ideas.** *Boosts* aim to build skills instead of steering. *Sludge* means friction that makes good actions harder (cancellation hurdles). A *dark pattern* (next lesson) is a nudge that serves the designer against the user.
9. **Ethics test.** Ask whether the nudge is transparent, whether the person would endorse it on reflection, and whether the nudger gains at the person's expense.

## Key studies
- **Johnson and Goldstein (2003), "Do defaults save lives?", Science.** DOI 10.1126/science.1091721. Country-level comparison of organ-donation consent rates under opt-in versus opt-out; also a lab study of default choices online. Effect: very large in the original. Replication status: mixed (confounded by other national factors such as infrastructure; later work shows opt-out consent alone does not guarantee more transplants). Source: broader organ donation research, not extracted here. Verified: true for citation; numbers verified: false.
- **Madrian and Shea (2001), "The power of suggestion", Quarterly Journal of Economics.** DOI 10.1162/003355301753265543. A company changed its 401(k) default. Participation among new hires rose from 37% to 86% in tenure months 3 to 15 at the studied company (NBER Reporter summary; later NBER work reports boosts of 50 to 67 percentage points at other large employers in tenure month 6). The abstract also reports that many auto-enrolled employees kept the default contribution rate and fund. Replication status: replicated (similar effects at other firms per the NBER summary; I did not open those papers). Verified: true.
- **Thaler and Benartzi (2004), "Save More Tomorrow", Journal of Political Economy.** DOI 10.1086/380085. First implementation: 78% of those offered joined, 80% stayed through the fourth raise, average saving rates 3.5% to 13.6% over 40 months (abstract listing, Chicago Booth); a Department of Labor review notes the participant versus non-participant comparison did not control for pre-existing differences. Replication status: replicated in other firms is unconfirmed (not opened). Verified: true.
- **Mertens et al. (2022), "The effectiveness of nudging", PNAS.** DOI 10.1073/pnas.2107346118. Corrected result (PNAS correction, doi 10.1073/pnas.2204059119): 447 effect sizes, n = 2,148,439, d = 0.43, 95% CI [0.38, 0.48]; by category decision structure d = 0.54, information 0.34, assistance 0.28; defaults 0.62; social reference 0.36; commitment 0.23. The abstract and text in the earlier version gave d = 0.45 [0.39, 0.52]. The paper reports moderate publication bias. Replication status: meta-analysis, disputed after bias correction. Verified: true (PMC full text and correction notice read).
- **Maier et al. (2022), "No evidence for nudging after adjusting for publication bias", PNAS.** DOI 10.1073/pnas.2200300119. A letter without an abstract: robust Bayesian meta-analysis of the Mertens data finds strong evidence of publication bias across subdomains except food and, after adjustment, no evidence for an average nudge effect, though heterogeneity implies some nudges may work. Replication status: disputed. Verified: true (PubMed record and a news summary read).
- **DellaVigna and Linos (2022), "RCTs to scale", Econometrica.** DOI 10.3982/ECTA18709. 126 RCTs covering 23 million people from two US nudge units. Published abstract: academic papers averaged a 8.7 percentage point take-up effect (33.4% increase over control) against 1.4 points (8.0%) for nudge-unit trials; selective publication, exacerbated by low power, accounts for about 70% of the gap (an earlier working paper said it could account for all of it). Replication status: replicated direction, smaller effect. Verified: true.
- **Hummel and Maedche (2019), "How effective is nudging?", Journal of Behavioral and Experimental Economics.** DOI 10.1016/j.socec.2019.03.005. A quantitative review of 100 publications with 317 effect sizes; defaults appear most effective and pre-commitment least, and only 62% of treatments were significant, per an interview with the authors (not the abstract). Effect sizes not extracted. Verified: true for the citation; the 62% figure and nudge-type ranking are secondary.
- **Szaszi et al. (2018), "A systematic scoping review of the choice architecture movement", Journal of Behavioral Decision Making.** DOI 10.1002/bdm.2035. Replication status: a review. Verified: true.

## Common misconceptions
- *"Nudges are tiny harmless tweaks."* Some are powerful defaults; others do nothing.
- *"Nudging is mind control."* Most nudges are visible and easy to avoid; critics worry about covert ones.
- *"Nudges replace laws."* Evidence suggests that price, tax and regulation often have larger effects.
- *"If a nudge works in a paper it will work at scale."* The scale trials show smaller effects.

## Disagreements and open questions
- How large nudge effects truly are after bias correction.
- Whether nudges persist over time or fade.
- Whether nudging respects autonomy or exploits bias.
- How to compare nudges, boosts and structural policies.

## Visual and lab ideas
- **Default tick box.** A mock form where the learner toggles the default and sees the shift in simulated sign-ups.
- **Effect-size funnel.** A funnel plot animation that shows small studies with large effects clustering when publication bias is present.
- **Nudge or shove?** Sort 12 interventions into nudge, boost, sludge or regulation.

## Quiz seeds
1. A default is: (a) a ban (b) the pre-selected option (c) a fine (d) a reward. Answer: b.
2. Mertens et al. found an average effect (after their 2022 correction) of about: (a) d = 0.43 (b) d = 4.3 (c) zero (d) negative. Answer: a; (b) is ten times too large and (c) and (d) contradict the meta-analysis, although Maier et al. argued the effect disappears after publication-bias adjustment.
3. DellaVigna and Linos found nudge-unit trials averaged: (a) larger effects than academic ones (b) smaller effects than academic ones (c) identical (d) none. Answer: b.
4. Why did Maier et al. dispute the effect? (a) fraud (b) correction for publication bias (c) lack of data (d) ethics. Answer: b.
5. Written: Name a nudge you encountered recently and decide whether it served you.

## Flashcard seeds
- Q: Nudge? A: A choice-design change that shifts behaviour without banning options.
- Q: Choice architecture? A: How options are presented.
- Q: Sludge? A: Friction making desirable actions harder.
- Q: Mertens 2022 average? A: d = 0.43 (95% CI 0.38 to 0.48) after correction; originally published as 0.45.
- Q: Nudge units average? A: About 1.4 points (versus 8.7 in academic papers).
- Q: Maier 2022 claim? A: No evidence for nudging after bias correction.
- Q: Boost? A: An intervention that builds decision-making skills.

## Go deeper
- Paper: DellaVigna and Linos (2022), https://doi.org/10.3982/ECTA18709. Why: the key real-world test.
- Book chapter: Thaler and Sunstein, *Nudge* (2008), first chapters (no free legal copy confirmed). Why: the source of the concept.
- Free lecture: no free lecture on nudges was found in the library's course list (Yale PSYC 123 Lecture 18, "Who Controls the Frame", is listed but its content on nudging was not confirmed). None is given rather than a placeholder.

## Sources
johnson2003, madrian2001, thaler2004, mertens2022, maier2022, dellavigna2022, hummel2019, szaszi2018, thalersunstein2008, szaszi2022
