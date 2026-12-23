---
module: 0
week: 2
lesson: 3
title: The replication crisis and open science
objectives:
  - Describe questionable research practices (p-hacking, HARKing, publication bias) and how they inflate false positives
  - Summarise what the big replication projects found, with caveats
  - Explain preregistration, Registered Reports and open data, and use the course's evidence badges
---

## Hook
In 2011 a respected journal published nine experiments claiming that people can sense the future. The experiments used standard methods and standard statistics. If standard methods can "prove" precognition, what does that say about everything else the same methods have proved?

## Core ideas
1. **Replication** means repeating a study to see whether the result holds. A **direct replication** copies the original methods closely; a **conceptual replication** tests the same idea with different methods. **Reproducibility** (re-running the original analysis on the original data) and **replicability** (new data, same result) are different checks; see Nosek and colleagues (2022) for a review of terms.
2. **Warning shots (2011-2012).** Bem (2011) published experiments claiming evidence for precognition. Wagenmakers and colleagues (2011) argued that this exposed flaws in how psychologists analyse data, not that precognition is real. Simmons, Nelson and Simonsohn (2011) showed that ordinary flexibility in analysis could produce false positives at alarming rates (about 61% when four common flexibilities were combined, against the nominal 5%), even producing the claim that listening to a particular song made people younger. Doyen and colleagues (2012) failed to replicate a famous priming effect (slower walking after exposure to old-age words) with a larger sample and automatic timing, and found the effect appeared only when experimenters expected it.
3. **Questionable research practices (QRPs):**
   - **p-hacking**: trying many analyses, outcomes, subgroups or stopping rules until p drops below .05, and reporting only the winner.
   - **HARKing** (hypothesising after results are known): presenting a hypothesis formed after seeing the data as if it was planned (Kerr, 1998).
   - **Publication bias / the file-drawer problem**: studies with null results go unpublished (Rosenthal, 1979), so the visible literature looks stronger than the full evidence.
   - **Low power** (Lesson w2-l1) makes everything worse.
   Ioannidis (2005) showed in a model how these push the share of false findings up.
4. **Why it happened.** Careers and journals reward novel, tidy, significant results. Smaldino and McElreath (2016) modelled how this can lead to a steady decline in methodological quality, even with no one intending to cheat. Honest researchers use many small, defensible choices (the "forking paths").
5. **How bad was it? The big projects.**
   - **Open Science Collaboration (2015):** 100 replications of studies from three journals. Ninety-seven percent of originals were significant; 36% of replications were. Replication effect sizes were about half the originals. Judged by other criteria, 47% of original effect sizes fell inside the replication's 95% interval, 39% were subjectively rated replicated, and 68% were significant when original and replication data were combined (assuming no bias in the originals).
   - **Many Labs 1 (Klein et al., 2014):** 13 effects, 36 samples, 6,344 participants: 10 replicated, 1 weak, 2 did not (flag priming and currency priming).
   - **Many Labs 2 (Klein et al., 2018):** 28 findings, 125 samples, 15,305 participants from 36 countries: 54% replicated; median d fell from 0.60 to 0.15.
   - **Camerer et al. (2018):** 21 social-science experiments from Nature and Science: 13 (62%) replicated; effect sizes about half the originals on average.
   - **Ego depletion (Hagger et al., 2016):** 23 labs (2,141 participants) tested the idea that willpower is a limited resource; the combined effect was d = 0.04, with an interval that included zero. A later 36-lab test (Vohs et al., 2021; about 3,500 participants) also found a near-zero confirmatory effect. Authors and critics still disagree about what this shows (Module 5).
   - **A cautionary tale about the repairs:** Protzko et al. (2023) reported that 16 new findings produced with rigour-enhancing practices replicated 86% of the time. The paper was retracted in September 2024 (Nature Human Behaviour retraction note), after concerns about transparency and the accuracy of its preregistration claims. Treat the 86% figure as withdrawn.
6. **Caveats.** Gilbert and colleagues (2016) argued the OSC estimate was too pessimistic because of statistical error and differences in how some replications were run; the OSC authors disputed this. Failure to replicate does not prove an original was wrong; it may reflect hidden conditions, noise or a real but smaller effect. Replication rates vary by field and topic; the projects tested a limited, non-random set of studies.
7. **Repairs: open science.**
   - **Preregistration:** writing and time-stamping hypotheses, design and analysis plan before collecting data, so planned and exploratory analyses can be told apart (Nosek et al., 2018).
   - **Registered Reports:** journals accept a paper on the strength of its question and method before results exist. Scheel et al. (2021) found 44% positive results in Registered Reports versus 96% in standard papers.
   - **Open data, code and materials**, with badges encouraging them (Kidwell et al., 2016).
   - **Larger samples, power analysis, multi-lab collaboration**, and the "manifesto for reproducible science" (Munafo et al., 2017).
8. **The course's evidence badges** (from the PLAN): **replicated** (several independent, strong replications or meta-analyses support it), **mixed** (supported in some conditions or with smaller effects), **failed** (high-powered replications found little or nothing), **disputed** (replications conflict or experts disagree), **not-tested** (no good replication data yet). Each key study in this course carries one, with the source.
9. **Healthy attitude:** not "psychology is all false", but "weigh evidence by design, sample, preregistration and replication".

## Key studies
**Open Science Collaboration (2015), "Estimating the reproducibility of psychological science", Science, 349(6251).** DOI 10.1126/science.aac4716. 100 replications, high-powered designs. 97% of originals significant versus 36% of replications; effect sizes about half. Replication status: it is itself the replication evidence. The abstract also reports 47% of original effect sizes inside the replication 95% interval, 39% subjectively replicated and 68% significant when pooled. Gilbert et al. (2016, DOI 10.1126/science.aad7243) comment argues the paper contains three statistical errors and that the data are consistent with high reproducibility, which the OSC authors disputed. Verified: true (abstract read via Europe PMC; numbers match library/replication/sources/open-science-collaboration-2015.md).

**Klein et al. (2014), "Investigating variation in replicability: Many Labs", Social Psychology, 45(3).** DOI 10.1027/1864-9335/a000178. 13 effects, 36 samples, 6,344 participants; 10 replicated. Verified: true.

**Klein et al. (2018), Many Labs 2, Advances in Methods and Practices in Psychological Science, 1(4).** DOI 10.1177/2515245918810225. 28 effects; 54% replicated at p < .05; median d 0.60 to 0.15. Verified: true.

**Camerer et al. (2018), Nature Human Behaviour, 2.** DOI 10.1038/s41562-018-0399-z. 21 studies, 62% replicated, effect size about 50%. Replications used samples about five times larger on average. Verified: true.

**Simmons, Nelson and Simonsohn (2011), "False-positive psychology", Psychological Science, 22(11).** DOI 10.1177/0956797611417632. Simulations and two experiments showing that flexible data collection and analysis greatly increase false positives; proposes six requirements for authors and four guidelines for reviewers. The headline figure is a 61% false-positive rate when all four tested flexibilities are combined; in the song experiment, students who heard "When I'm Sixty-Four" were about 1.5 years younger by birth date than those who heard "Kalimba" (adjusted means 20.1 versus 21.5 years), deliberately an impossible result. Verified: true (abstract read via Europe PMC). The 61% and the song figures come from an APS summary and search summaries, not the paper text, so they are secondary.

**Bem (2011), Journal of Personality and Social Psychology, 100(3).** DOI 10.1037/a0021524. Nine experiments, more than 1,000 participants, claiming evidence for anticipation of future events (mean d = 0.22 in the paper's abstract). Replication status: failed. Galak et al. (2012, DOI 10.1037/a0029709) ran 7 replications of Bem's experiments 8 and 9 (N = 3,289) and found a pooled d = 0.04, no different from zero; Wagenmakers et al. (2011, DOI 10.1037/a0022790) reanalysed Bem's data with a Bayesian test and found weak to non-existent evidence. Verified: true (abstracts read via Europe PMC).

**Doyen et al. (2012), "Behavioral priming: it's all in the mind, but whose mind?", PLoS ONE, 7(1).** DOI 10.1371/journal.pone.0029081. Failed to replicate Bargh, Chen and Burrows (1996, DOI 10.1037/0022-3514.71.2.230) with automated timing and a larger sample (Experiment 1: 120 Belgian undergraduates, against about 30 per study in the original per the replication library); in Experiment 2 a walking-speed effect appeared only when experimenters were led to expect it. Replication status: failed for the original effect (replication library: failed), disputed by original authors. Verified: true (abstract and PMC full text read).

**Hagger et al. (2016), "A multilab preregistered replication of the ego-depletion effect", Perspectives on Psychological Science, 11(4).** DOI 10.1177/1745691616652873. 23 labs, total N = 2,141; pooled d = 0.04, 95% CI [-0.07, 0.15]. Replication status: failed in this replication (the replication library also lists Vohs et al. 2021, 36 labs, N = 3,531, d = 0.06, also failed); disputed (proponents argue the paradigms used were a poor test). Verified: true (abstract read via Europe PMC).

**Scheel, Schijen and Lakens (2021)**, DOI 10.1177/25152459211007467: 96% versus 44% positive results. Verified: true.

**Nosek et al. (2018), "The preregistration revolution", PNAS, 115(11).** DOI 10.1073/pnas.1708274114. Makes the case that preregistration separates prediction from postdiction. Not applicable. Verified: true.

**Kidwell et al. (2016), PLOS Biology, 14(5).** DOI 10.1371/journal.pbio.1002456. Badges for open practices increased data sharing in one journal: under 3% of Psychological Science articles reported open data before badges, 23% after, and 39% in the first half of 2015; comparison journals showed no change. Verified: true (abstract read via Europe PMC).

**Baker (2016), "1,500 scientists lift the lid on reproducibility", Nature, 533.** DOI 10.1038/533452a. Survey of 1,576 researchers: more than 70% had tried and failed to reproduce another scientist's experiments, and more than half had failed to reproduce their own; 52% agreed there is a significant reproducibility crisis. A self-selected online questionnaire, not a random sample. Verified: true (full text read).

**Kerr (1998)** DOI 10.1207/s15327957pspr0203_4 (HARKing); **Rosenthal (1979)** DOI 10.1037/0033-2909.86.3.638 (file drawer); **Smaldino and McElreath (2016)** DOI 10.1098/rsos.160384; **Munafo et al. (2017)** DOI 10.1038/s41562-016-0021; **Nosek et al. (2022)** DOI 10.1146/annurev-psych-020821-114157. Abstracts read via Europe PMC for Kerr (HARKing defined, survey suggests some forms widely practised and widely seen as inappropriate), Smaldino and McElreath (incentives favouring publication select for bad methods; a 60-year meta-analysis shows power has not improved), Munafo et al. (a manifesto of measures across methods, reporting, reproducibility, evaluation and incentives) and Nosek et al. 2022. Rosenthal (1979): the title was confirmed via Semantic Scholar but no abstract was available, so the description of the file-drawer problem rests on general knowledge. Citations verified via Crossref.

## Common misconceptions
- **"All psychology failed to replicate."** Many effects did replicate (for example, 10 of 13 in Many Labs 1); rates vary by topic.
- **"A failed replication kills an effect."** It lowers confidence; sometimes the effect is smaller or condition-dependent.
- **"The crisis is about fraud."** Mostly it is about incentives, flexibility and low power; fraud exists but is rare.
- **"Preregistration guarantees a true result."** It makes the evidence easier to judge; it does not fix a weak design.
- **"p-hacking needs bad intent."** Many people do it without noticing, hence the "garden of forking paths".

## Disagreements and open questions
- How much of the OSC low rate comes from original errors versus differences in replications (Gilbert et al. versus the OSC team).
- What counts as a "successful" replication; different criteria give 36% to 68% for OSC data.
- Whether psychology's problem is worse than other fields or just better measured.
- How much preregistration and Registered Reports improve findings in practice, and the burden they put on researchers.
- Whether findings in theories with loosely defined concepts can be tested at all.

## Visual and lab ideas
- **Garden of forking paths lab:** a random dataset with 20 variables; learner tries to find a significant result (almost always possible), then a counter shows how many false positives a flexible analyst produces across 1000 simulated null studies.
- **Funnel plot game:** hide the null results and watch the average effect grow; reveal them to see the real mean.
- **Replication scoreboard:** bar chart of OSC, Many Labs 1, 2, and Camerer results, with effect-size shrinkage shown as an animation of two bars.
- **Preregistration drill:** learner writes a three-sentence preregistration for a question of their own (hypothesis, sample size reason, main analysis) and compares to an example.

## Quiz seeds
1. HARKing is: (a) hypothesising after results are known (correct) (b) harvesting data (wrong) (c) pre-planning analyses (wrong) (d) replicating studies (wrong).
2. The OSC (2015) found that of 100 replications: (a) 97% were significant (wrong, that was the originals) (b) 36% were significant (correct) (c) 100% replicated (wrong) (d) none were significant (wrong).
3. Many Labs 2 found median effect size fell from: (a) 0.60 to 0.15 (correct) (b) 0.15 to 0.60 (wrong) (c) 0.8 to 0.7 (wrong) (d) no change (wrong).
4. A Registered Report is: (a) a report after data are collected (wrong) (b) a paper accepted in principle before results are known (correct) (c) a retraction (wrong) (d) a news summary (wrong).
5. Written: Explain why flexible analysis inflates false positives, and give two practices that reduce the problem.

## Flashcard seeds
- What is p-hacking? Trying many analyses until a significant result appears and reporting only that.
- What is HARKing? Presenting a post-hoc hypothesis as if planned.
- What is the file-drawer problem? Null results stay unpublished, so the published record looks stronger.
- What did the OSC (2015) find? 97% of original studies significant versus 36% of replications, with effect sizes about half.
- How many Many Labs 1 effects replicated? 10 of 13.
- What is preregistration? Time-stamping hypotheses and analysis plans before collecting data.
- What is a Registered Report? A paper accepted based on question and method before results.
- Name the five course evidence badges. Replicated, mixed, failed, disputed, not-tested.

## Go deeper
- Primary paper: Open Science Collaboration (2015), https://doi.org/10.1126/science.aac4716 (open copy via https://discovery.dundee.ac.uk/ws/files/7385883/RPP_SCIENCE_2015.pdf per OpenAlex).
- Book chapter: Nosek et al. (2022), https://doi.org/10.1146/annurev-psych-020821-114157 (review of replicability, robustness, reproducibility).
- Free lecture video: no replication-crisis lecture was found among the confirmed lectures in library/courses. Two videos whose pages respond: Center for Open Science, "Preregistration: Improve Research Rigor, Reduce Bias", https://www.youtube.com/watch?v=PboPpcg6ik4 (title confirmed by YouTube's oEmbed service; content not watched), and Veritasium, "Is Most Published Research Wrong?", https://www.youtube.com/watch?v=42QuXLucH3Q (title confirmed by oEmbed; content not watched).

## Sources
openscience2015, gilbert2016, klein2014, klein2018, camerer2018, simmons2011, bem2011, wagenmakers2011, doyen2012, bargh1996, hagger2016, scheel2021, nosek2018, kidwell2016, baker2016, kerr1998, rosenthal1979, smaldino2016, munafo2017, nosek2022, ioannidis2005
