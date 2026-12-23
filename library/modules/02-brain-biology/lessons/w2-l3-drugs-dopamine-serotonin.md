---
module: 2
week: 2
lesson: 3
title: Drugs at the synapse, and two chemical myths
objectives:
  - Classify a drug by where and how it acts at the synapse
  - Explain the reward prediction error idea and why dopamine is not simply "the pleasure chemical"
  - State the current state of the serotonin theory of depression debate fairly
---

## Hook
Cocaine, caffeine, Prozac and morphine feel nothing alike, yet all work by altering chemical signalling. And a 2022 review claiming "no evidence" for the serotonin theory of depression made headlines worldwide while many psychiatrists said "we knew that". What is actually known, and what do those headlines leave out?

## Core ideas
1. **Where drugs act.** Almost every psychoactive drug alters some step of the synapse: making transmitter, storing it in vesicles, releasing it, binding receptors, or clearing it away.
2. **Vocabulary.** An *agonist* activates a receptor (morphine at opioid receptors). An *antagonist* blocks it (naloxone reverses opioid overdose; caffeine blocks adenosine receptors). A *reuptake inhibitor* stops transmitter being cleared, leaving more in the cleft (cocaine at dopamine transporters; SSRIs at serotonin transporters). An *enzyme inhibitor* blocks breakdown (MAO inhibitors).
3. **Stimulants** (cocaine, amphetamine) raise dopamine and noradrenaline signalling, by blocking reuptake or forcing release. **Depressants** such as alcohol and benzodiazepines enhance GABA signalling. **Opioids** act on opioid receptors, reducing pain and producing euphoria. **Psychedelics** such as LSD and psilocybin act mainly on a serotonin receptor subtype (5-HT2A). **Nicotine** mimics acetylcholine at nicotinic receptors.
4. **Tolerance and adaptation.** With repeated use the brain compensates (fewer receptors, altered release), so the same dose does less. Stopping can produce withdrawal, effects opposite to the drug. Adaptation is why chemical effects change over weeks.
5. **Dopamine and prediction error.** Wolfram Schultz recorded dopamine neurons in monkeys. They fired when an unexpected reward arrived, stopped firing at an expected reward, and dipped when an expected reward failed to appear. This fits a *reward prediction error* signal used in computational learning theory: dopamine helps teach the brain what to expect.
6. **Wanting versus liking.** Berridge and Robinson's work suggests that dopamine drives the motivational pull toward rewards more than the pleasure of receiving them. This helps explain addiction: strong "wanting" can persist even when "liking" fades.
7. **Not one story.** Dopamine also supports movement, attention and working memory; no single role captures it.
8. **The serotonin theory.** A hypothesis from the 1960s proposed that depression results from reduced serotonin activity. SSRIs raise serotonin in the cleft within hours, but mood benefits appear over weeks, which is one reason the theory was always incomplete.
9. **The 2022 umbrella review.** Moncrieff and colleagues reviewed 17 studies (systematic reviews, meta-analyses and large datasets) on serotonin and its metabolite levels, the 5-HT1A receptor, serotonin transporter binding, tryptophan depletion and the transporter gene, and concluded there was no consistent evidence that depression is associated with lowered serotonin activity. Critics responded (as summarised in the replication file; I did not read the published replies) that this is a straw man since leading psychiatrists did not claim a simple deficit, and that the review's inclusion choices were debatable. The disagreement shows how popular summaries ("a chemical imbalance") differ from what researchers say.
10. **Do antidepressants work?** Large meta-analyses find that antidepressants beat placebo on average, with a modest average benefit that varies by drug and severity. Whether the benefit works through serotonin is a separate question.

## Key studies
- **Schultz, Dayan and Montague (1997), "A neural substrate of prediction and reward."** Science, DOI 10.1126/science.275.5306.1593. Review and model built on recordings from monkey dopamine neurons (the authors' title in Crossref lists Schultz first). Result: dopamine firing tracks reward prediction error. Replication status: *replicated* per /library/replication/replication-status.json (id dopamine-reward-prediction-error), which cites a meta-analysis of human neuroimaging studies (Garrison et al. 2013) showing striatal prediction-error signals; the monkey single-neuron result itself was not independently re-recorded in anything I read, and the exact computational interpretation is still refined. Verified: true.
- **Berridge and Robinson (1998).** DOI 10.1016/S0165-0173(98)00019-8. Described in lesson 2. Status: *mixed*. Verified: true.
- **Moncrieff et al. (2023), "The serotonin theory of depression: a systematic umbrella review of the evidence."** Molecular Psychiatry (published online 2022), DOI 10.1038/s41380-022-01661-0. Design: umbrella review (a review of reviews) of 17 studies across several lines of serotonin research, including a gene-association study of 115,257 people and a collaborative meta-analysis of 43,165. Result (abstract read): no consistent evidence of an association between serotonin and depression, and some evidence that long-term antidepressant use may lower serotonin. Status: *disputed* per the replication file (critics say it does not test modern serotonin accounts); I did not read the published replies. Verified: true.
- **Cipriani et al. (2018), "Comparative efficacy and acceptability of 21 antidepressant drugs for the acute treatment of adults with major depressive disorder: a systematic review and network meta-analysis."** The Lancet, DOI 10.1016/S0140-6736(17)32802-7. Design: 522 trials, 116,477 participants (abstract read). Result: every drug beat placebo for response, with odds ratios from 1.37 (reboxetine) to 2.13 (amitriptyline). Of the 522 trials, 46 (9 percent) were high risk of bias, 380 (73 percent) moderate and 96 (18 percent) low, and certainty of evidence was moderate to very low. Status: *mixed* per the replication file (id antidepressant-efficacy): drugs beat placebo on average, but the size of benefit and its clinical meaning are debated. Verified: true.
- **Kirsch et al. (2008), "Initial severity and antidepressant benefits: a meta-analysis of data submitted to the Food and Drug Administration."** PLoS Medicine, DOI 10.1371/journal.pmed.0050045. Result (abstract read): the drug-placebo difference rose with baseline severity, from virtually no difference at moderate levels of depression to a relatively small difference in very severe depression, reaching conventional clinical-significance criteria only at the upper end of the very severe range. The authors attribute this to reduced placebo response in very severe patients, not to a stronger drug response. Status: *disputed* (debate on clinical significance; I did not read the follow-up analyses). Verified: true.

## Common misconceptions
- *"Dopamine hits make you happy."* Dopamine is more about expectation, wanting and learning.
- *"The chemical imbalance theory was proven."* It was a hypothesis and never established as the cause of depression.
- *"Antidepressants do nothing."* On average they have a modest advantage over placebo; some people gain a lot, some little.
- *"Stopping an antidepressant is safe to do abruptly."* Discontinuation effects occur; this is a point to discuss with a clinician, not a self-experiment.
- *"Legal means safe."* Nutt (2010) ranked alcohol among the most harmful drugs, although the method is disputed.

## Disagreements and open questions
- Is dopamine best described as prediction error, incentive salience, effort, or something wider?
- If serotonin deficiency does not explain depression, why do SSRIs work for some people (placebo response, emotional processing changes, neuroplasticity)?
- Do psychedelics offer something different from conventional antidepressants? Early trials are small and hard to blind.

## Visual and lab ideas
- **Drug workbench (week 2 lab):** a synapse diagram with sliders for transmitter release, reuptake and receptor blocking. The learner picks cocaine, an SSRI, caffeine, naloxone, and sees cleft concentration and receptor activation change, with a plain note on tolerance over days.
- **Prediction error toy:** the learner plays a short guessing game where a cue predicts reward with a given probability. A dopamine trace shows a burst for surprising reward, a dip for omission. A button varies the probability.
- **Headline checker:** two real-style headlines about serotonin and dopamine; the learner marks which claims the evidence supports.

## Quiz seeds
1. What does an SSRI do? (a) blocks serotonin reuptake [correct] (b) blocks dopamine release (c) activates opioid receptors (d) destroys serotonin neurons. Wrong: others describe other drug classes.
2. A reward arrives that was fully expected. What do dopamine neurons do? (a) fire a burst (b) show little change [correct] (c) go silent for seconds (d) fire only after. Wrong: the burst appears for unexpected reward.
3. What is the best-supported statement about the serotonin theory? (a) proven (b) a simple low-serotonin cause is not supported by the best reviews [correct] (c) irrelevant to SSRIs (d) refuted by one paper alone. Wrong: it was never proven, and a single review is not final.
4. Naloxone is: (a) opioid agonist (b) opioid antagonist [correct] (c) dopamine agonist (d) reuptake blocker. Wrong: it blocks opioid receptors.
5. Written: Distinguish "wanting" from "liking" and explain why the difference matters for addiction.

## Flashcard seeds
- Q: What is an agonist? A: A drug that activates a receptor.
- Q: What is an antagonist? A: A drug that blocks a receptor.
- Q: How do SSRIs act? A: They block serotonin reuptake, raising serotonin in the cleft.
- Q: What did Schultz's monkeys show? A: Dopamine neurons signal reward prediction error.
- Q: What is incentive salience? A: Wanting; the motivational pull of cues linked with reward.
- Q: Why does tolerance occur? A: The brain adapts, for example by reducing receptors.
- Q: Which receptor do psychedelics mainly act on? A: 5-HT2A.
- Q: What did the 2022 umbrella review conclude? A: No consistent evidence for a simple low-serotonin cause of depression (disputed in interpretation).

## Go deeper
- Paper: Moncrieff et al. (2023), https://doi.org/10.1038/s41380-022-01661-0 (open access) read alongside a published critique.
- Book chapter: OpenStax Psychology 2e, section 4.5 "Substance Use and Abuse", https://openstax.org/books/psychology-2e/pages/4-5-substance-use-and-abuse (section listing confirmed; I did not read it) and section 3.2 for the neurotransmitter table.
- Lecture: no free lecture specifically on drug action or the serotonin debate was found in the course library. Closest: Sapolsky, Stanford Human Behavioral Biology, lecture 13, "Advanced Neurology and Endocrinology", https://www.youtube.com/watch?v=kAfz0yAcOyQ (title confirmed via YouTube oEmbed; not watched).

## Sources
schultz1997, berridge1998, moncrieff2023, cipriani2018, kirsch2008, nutt2010, openstax3, sapolsky_hbb
