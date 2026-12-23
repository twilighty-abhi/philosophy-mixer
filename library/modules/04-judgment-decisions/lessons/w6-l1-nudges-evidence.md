---
module: 4
week: 6
lesson: 1
title: Choice architecture and nudges - what the evidence says
objectives:
  - Describe the organ-donation defaults study and its caveats.
  - Summarise the nudge meta-analysis and the publication-bias critique.
  - Explain the gap between published nudge effects and nudge-unit results at scale.
---

## Hook
In some countries almost everyone is an organ donor; in others, almost nobody is. The difference may come down to a single checkbox: whether you must tick to join or tick to leave. Can something that small really move behaviour, and does it still work when governments try it on millions of people?

## Core ideas
1. **Choice architecture** is the way options are laid out: the order, defaults, wording and effort required. There is no neutral design; someone chooses how options appear.
2. A **nudge** (Thaler and Sunstein, 2008) is a change in choice architecture that predictably alters behaviour without forbidding options or changing incentives much. Examples: **defaults** (automatic enrolment), simplified forms, reminders, social norm messages.
3. **Defaults work** because people tend to stick with the pre-set option (status quo bias, inertia, a sense that the default is a recommendation, and effort).
4. **The lab and early field results were large.** Johnson and Goldstein (2003) compared effective donor-consent rates across European countries with opt-in versus opt-out systems and ran an online experiment. Madrian and Shea (2001) found that automatic enrolment into a retirement plan raised participation strongly.
5. **A large meta-analysis** (Mertens et al., 2022) covering more than 200 studies and over 2 million participants found a pooled effect of d = 0.43 (95% CI 0.38 to 0.48; small to medium) after the authors' published correction (the original paper said d = 0.45; the correction removed four observations from a retracted paper and fixed coding errors, leaving 447 effect sizes and n = 2,148,439). Effects were larger for changes in the structure of the choice (d = 0.54, and d = 0.62 for defaults specifically) than for information (0.34) or assistance such as reminders (0.28), and larger for food choices (0.65). All of these are averages that have not been adjusted for publication bias.
6. **The critique**: studies with significant results are more likely to be published (**publication bias**). Mertens et al. themselves found moderate publication bias (Egger's test b = 2.10) and reported that their estimate would fall to d = 0.31 under moderate bias and d = 0.08 under severe bias. Maier et al. (2022) applied robust Bayesian meta-analysis, which corrects for publication bias, and argued that no evidence remains that nudges work on average: pooled estimate 0.04 (95% CI 0.00 to 0.14) against 0.43 unadjusted, or 0.11 (0.00 to 0.24) using only the most precise estimate per study; the Bayes factors were inconclusive for the combined data, favoured the null for information and assistance interventions, and were undecided for structure interventions (defaults and similar). Others (Szászi et al., 2022) replied that effects are highly variable, so an average is misleading: three other bias-correction methods gave d = -0.01, 0.07 and 0.08, and they saw no reason to expect large and consistent effects, with exceptions such as defaults. Mertens et al. replied that the letters underline publication bias and that their own sensitivity analyses had already shown smaller effects.
7. **Nudge units at scale**: DellaVigna and Linos (2022) compared trials run by two large government nudge units (126 randomised trials, 23 million people) with nudge papers in academic journals. Academic papers averaged an 8.7 percentage-point effect; the nudge units averaged 1.4 points. They estimated that selective publication and low power explain about 70% of the gap.
8. **Takeaway**: nudges can work, particularly defaults, but average effects at scale are smaller than the published literature suggests, and effect sizes should not be taken from single studies.

## Key studies
- **Johnson and Goldstein (2003), "Do defaults save lives?", Science.** DOI 10.1126/science.1091721. Compared effective consent rates in 11 European countries and ran an online experiment. In the paper's figure the four opt-in countries had effective consent between about 4% and 28% (the figure labels read 4.25, 27.5, 17.17 and 12) while the opt-out countries ranged from about 86% to 99.98%; the text says the two distributions do not overlap and nearly 60 percentage points separate the groups. In the online experiment (161 respondents) 42% agreed to be donors under opt-in, 82% under opt-out and 79% with no default (read from the figure labels in a PDF whose text was garbled, so treat as confirmed from the primary source with a small risk of misreading). Replication status: `disputed`, following the replication file: the direction of default effects is supported (in the Mertens meta-analysis defaults had the largest effect, d = 0.62, and Szászi et al. treat defaults as an exception to their scepticism), but headline nudge sizes shrink after bias correction; lives saved is `mixed` (Abadie and Gay, 2006, below). verified: true.
- **Abadie and Gay (2006), "The impact of presumed consent legislation on cadaveric organ donation: a cross-country study", Journal of Health Economics.** DOI 10.1016/j.jhealeco.2006.01.003. A dataset of 22 countries over 10 years: other determinants explain much of the variation in donation rates, but after controlling for them presumed consent legislation has a positive and sizeable effect, and they tested and rejected the idea that unmeasured determinants confound the result (abstract read). Status: `mixed`, because Johnson and Goldstein's raw consent gap is not the same as actual donated organs. verified: true.
- **Madrian and Shea (2001), "The power of suggestion: inertia in 401(k) participation and savings behavior", Quarterly Journal of Economics.** DOI 10.1162/003355301753265543. Automatic enrolment sharply raised participation among new hires at one large US company: the working paper's table of the window cohort on 30 June 1999 shows 37.4% participating before and 85.9% after (seen as a search-result quotation of NBER working paper 7682; the paper itself returned HTTP 403, so this is confirmed from a secondary quotation); the published abstract says a substantial fraction of those hired under automatic enrolment kept both the default contribution rate and fund allocation. Status: `replicated` in later multi-firm work (Choi, Laibson, Madrian and Metrick found participation above 85% under automatic enrolment at three firms, per a Richmond Fed summary; not opened). verified: true.
- **Mertens, Herberz, Hahnel and Brosch (2022), "The effectiveness of nudging: a meta-analysis of choice architecture interventions across behavioral domains", PNAS.** DOI 10.1073/pnas.2107346118. As first published: more than 200 studies, 450+ effect sizes, n = 2,149,683; pooled d = 0.45 (95% CI 0.39 to 0.52); moderate publication bias (abstract read). A published correction (Mertens et al., 2022, PNAS 119(19), e2204059119, DOI 10.1073/pnas.2204059119, read in full text) removed four observations from a retracted paper (Shu et al. 2012), fixed erroneous values and coding errors and gave the corrected overall effect: d = 0.43, 95% CI 0.38 to 0.48, k = 447 effect sizes, n = 2,148,439 (Table 2); by technique, defaults d = 0.62 (0.52 to 0.73); by domain, food d = 0.65 (0.47 to 0.83). Use these corrected values. verified: true.
- **Maier, Bartoš, Stanley, Shanks, Harris and Wagenmakers (2022), "No evidence for nudging after adjusting for publication bias", PNAS.** DOI 10.1073/pnas.2200300119. Re-analysed the Mertens data with robust Bayesian meta-analysis. Pooled estimate 0.04 (95% CI 0.00 to 0.14) versus 0.43 unadjusted; 0.11 (0.00 to 0.24) for the most precise estimate per study; Bayes factor for the null 0.95 (inconclusive) combined, 33.84 and 10.57 for information interventions, 9.05 and 8.00 for assistance, and undecided for structure (1.12 and 0.33). They conclude that no evidence remains that nudges are effective as behaviour-change tools on average, while noting heterogeneity means some nudges might still work (letter full text read via PMC). Mertens et al. replied in PNAS 119(31), e2202928119. Status: `disputed`. verified: true.
- **Szászi et al. (2022), "No reason to expect large and consistent effects of nudge interventions", PNAS.** DOI 10.1073/pnas.2200732119. A letter arguing that the 0.43 average is implausibly large, that other bias-corrections give d = -0.01 (Andrews-Kasy), 0.07 (weighted average of adequately powered studies) and 0.08 (trim and fill), that heterogeneity is large and unexplained, and that with a few exceptions such as defaults there is no reason to expect large and consistent effects (full text read via PMC). verified: true.
- **DellaVigna and Linos (2022), "RCTs to scale: comprehensive evidence from two nudge units", Econometrica.** DOI 10.3982/ECTA18709. 126 RCTs, 23 million people; nudge units 1.4 percentage points (8.0% over control) versus 8.7 points (33.4%) in academic papers; the authors attribute about 70 percent of the gap to selective publication exacerbated by low power, with differences in nudge characteristics explaining most of the rest (abstract read on the Econometric Society page). Status: `mixed`, following the replication file (nudges work but are much smaller than the published literature). verified: true.
- **Benartzi et al. (2017), "Should governments invest more in nudging?", Psychological Science.** DOI 10.1177/0956797617702501. An argument that nudges are cost-effective relative to traditional policy tools: the authors calculated impact-to-cost ratios and found nudges often compare favourably, but say more calculations are needed (abstract read). Status: `disputed` given later evidence. verified: true.

## Common misconceptions
- "Nudges are manipulation by definition." They can be transparent and are designed to preserve choice; whether a given nudge is ethical depends on its goal and transparency.
- "A nudge that worked in one paper will work anywhere." Effects vary by domain, population and implementation.
- "Publication bias proves nudges do not work." It shows the average is overstated, not that all effects are zero.

## Disagreements and open questions
- Is the true average effect small but real or indistinguishable from zero after correction?
- Do defaults deliver the intended outcome (lives saved, retirement wealth), or just the proximal behaviour?
- Do nudges crowd out more effective structural policies?

## Visual and lab ideas
- **Default switcher.** The learner fills in an organ donation form with opt-in or opt-out default and experiences the effort; the app shows consent rates for both across the whole group.
- **Funnel plot explainer.** An interactive plot where small non-significant studies are removed one by one, showing how the average effect inflates.
- **Effect size comparison.** Side-by-side bars of 8.7 versus 1.4 percentage points, with a slider for how much selective publication to add.

## Quiz seeds
1. A nudge is: (a) a ban - wrong; (b) a large financial incentive - wrong; (c) **a change in choice architecture that preserves options** - correct; (d) a penalty - wrong.
2. The corrected Mertens et al. meta-analysis pooled effect was about: (a) d = 0.05 - wrong, that is near the bias-adjusted estimates of Maier et al.; (b) **d = 0.43** - correct (originally reported as 0.45, then corrected); (c) d = 2.0 - wrong; (d) negative - wrong.
3. Nudge units found effects that were: (a) larger than academic papers - wrong; (b) **much smaller** - correct; (c) identical - wrong; (d) reversed - wrong.
4. Publication bias means: (a) **significant results are more likely to be published** - correct; (b) bad journals - wrong; (c) bias against replication - wrong; (d) cheating - wrong.
5. Written: why might defaults work better than information campaigns? Model answer: defaults require no effort or attention, while information requires people to notice, understand and act.

## Flashcard seeds
- Choice architecture? How options are presented.
- Nudge? A design change that steers choices without forbidding options.
- Default effect? Tendency to stay with the pre-set option.
- Johnson and Goldstein finding? Opt-out systems have much higher consent than opt-in.
- Mertens et al. pooled effect? d = 0.43 (corrected from 0.45) across 200+ studies, uncorrected for publication bias; Maier et al. found about 0.04 after bias adjustment.
- DellaVigna and Linos result? Nudge units 1.4 points vs academic 8.7 points.
- Publication bias? Published results overstate effects because null results go unpublished.
- Maier et al. (2022)? Argued no evidence for an average nudge effect after bias adjustment (pooled 0.04, CI 0.00 to 0.14); disputed, since heterogeneity means some nudges may work.

## Go deeper
- Primary paper: DellaVigna and Linos (2022), https://doi.org/10.3982/ECTA18709.
- Book chapter: Thaler and Sunstein, Nudge (2008) (book; free legal copy not known); free alternative: Thaler's Nobel lecture, https://www.nobelprize.org/prizes/economic-sciences/2017/thaler/lecture/.
- Free lecture: no lecture on nudges or choice architecture was found in library/courses/ (syllabus-gaps.md lists nudge evidence as "Noba only"). The Noba module "Judgment and Decision Making" (Bazerman, https://nobaproject.com/modules/judgment-and-decision-making, opened) includes nudges such as default settings for retirement saving and organ donation, but it is a text module, not a lecture. Thaler's Nobel lecture page could not be opened by my tools (HTTP 403).

## Sources
johnson2003, abadie2006, madrian2001, mertens2022, mertens2022corr, mertens2022reply, maier2022, szaszi2022, dellavigna2022, benartzi2017, thaler2008
