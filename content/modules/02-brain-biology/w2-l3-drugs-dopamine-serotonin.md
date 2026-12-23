---
title: Drugs at the synapse, and two chemical myths
minutes: 45
summary: How drugs change signalling at the synapse, what dopamine really seems to signal, and where the serotonin theory of depression stands. Educational only, not medical advice.
---

Cocaine, caffeine, Prozac and morphine feel nothing alike. Yet every one of them works by changing chemical signalling at synapses.

In 2022 a review concluding there was no consistent evidence for the serotonin theory of depression made headlines around the world. Many psychiatrists responded, in effect, "we knew that". What is actually known, and what did the headlines leave out?

Start with the four drugs. One of them works by sitting in a receptor and blocking it, without activating it.

```check
{"id": "hook", "q": "Which of these works mainly by blocking a receptor?", "options": ["Cocaine", "Caffeine", "Morphine"], "answer": 1, "explain": "Caffeine is an antagonist: it blocks adenosine receptors. Cocaine blocks the clean-up of dopamine, and morphine activates opioid receptors. You will meet each of these mechanisms below."}
```

This lesson touches on mental health and medicines. It explains the science; it is not advice about any treatment.

## Every step is a target

Recall the steps at a chemical synapse: transmitter is made, stored in vesicles, released, binds receptors, and is cleared away. Almost every drug that affects the mind changes one of those steps.

Four words cover most of what drugs do.

- An **agonist** activates a receptor. Morphine is an agonist at opioid receptors.
- An **antagonist** occupies a receptor and blocks it. Naloxone, which reverses opioid overdose, is an opioid antagonist. Caffeine is an antagonist at adenosine receptors.
- A **reuptake inhibitor** stops transmitter being cleared away, leaving more of it in the cleft. Cocaine does this at dopamine transporters. **SSRIs** (selective serotonin reuptake inhibitors, such as Prozac) do it at serotonin transporters.
- An **enzyme inhibitor** blocks the enzymes that break transmitter down. **MAO inhibitors** are an example.

Try the drug selector below and watch what happens to the transmitter in the cleft and to the receptors.

```viz
synapse-transmission
```

## The main drug families

- **Stimulants** such as cocaine and amphetamine raise dopamine and noradrenaline signalling, either by blocking reuptake or by forcing extra release.
- **Depressants** such as alcohol and benzodiazepines enhance GABA signalling, the brain's main inhibition.
- **Opioids** act on opioid receptors, reducing pain and producing euphoria.
- **Psychedelics** such as LSD and psilocybin are usually described as acting mainly on one type of serotonin receptor. That textbook claim was not individually checked for this course.
- **Nicotine** mimics acetylcholine at the receptors named after it, nicotinic receptors.

```check
{"id": "classify", "q": "A new drug leaves more serotonin in the cleft by stopping transporters from pulling it back into the terminal. How would you classify it?", "options": ["A serotonin agonist", "A serotonin reuptake inhibitor", "An enzyme inhibitor"], "answer": 1, "explain": "Blocking the transporter that clears transmitter is reuptake inhibition, the same mechanism as an SSRI. An agonist would activate the receptor directly; an enzyme inhibitor would block breakdown."}
```

## The brain pushes back

With repeated use, the brain compensates. It may reduce the number of receptors or change how much transmitter it releases. So the same dose does less: this is **tolerance**. Stopping the drug can then produce **withdrawal**, effects roughly opposite to the drug's, because the compensation is still in place.

Adaptation is also why a drug's effects can change over weeks of use. What a drug does on day one is not necessarily what it does on day thirty.

## Myth one: dopamine as the pleasure chemical

Wolfram Schultz recorded from dopamine neurons in monkeys as they learned which signals predicted a reward. The pattern was striking.

- When a reward arrived **unexpectedly**, the neurons fired a burst.
- When a reward arrived that the monkey **fully expected**, the neurons showed **little change**.
- When an expected reward **failed to appear**, firing **dipped** below its normal level.

So these neurons were not reporting reward as such. They were reporting the difference between what happened and what was expected. Computational theories of learning have a name for that quantity: a **reward prediction error**. It is a useful teaching signal, because it tells a learner to update its expectations, and in which direction. On this view, dopamine helps teach the brain what to expect.

Run the model below. Watch the response to the reward shrink as the reward becomes expected, then see what happens when an expected reward is withheld.

```viz
reward-prediction-error
```

```study
{"who": "Schultz, Dayan and Montague", "year": "1997", "title": "A neural substrate of prediction and reward. Science, 275", "method": "A review and computational model built on recordings from dopamine neurons in monkeys learning that cues predict rewards.", "sample": "Monkeys, in the recording studies the paper draws on.", "result": "Dopamine firing tracks reward prediction error: a burst for unexpected reward, little change for expected reward, a dip when expected reward is omitted.", "status": "replicated", "statusNote": "The course's replication file lists it as replicated, citing a meta-analysis of human brain imaging studies (Garrison and colleagues 2013) that finds prediction-error signals in the striatum. The monkey recordings themselves were not independently repeated in the sources read, and the exact computational interpretation is still being refined.", "href": "https://doi.org/10.1126/science.275.5306.1593"}
```

The last lesson added a second piece. In the work reviewed by Berridge and Robinson, rats with almost all their dopamine removed from key areas still showed normal "liking" reactions to sweet tastes, but lost the motivation to seek rewards. Their proposal: dopamine drives **wanting**, the motivational pull towards a reward, more than **liking**, the pleasure of getting it.

That distinction helps explain a sad feature of addiction. Strong wanting can persist, and even grow, after liking has faded. A person can crave something they no longer enjoy.

And dopamine does more still. It supports movement, attention and working memory. No single role captures it.

```myth
Myth: A "dopamine hit" is what makes you happy.
Fact: Dopamine is more closely tied to expectation, wanting and learning than to pleasure itself. Its best-studied signal is surprise about reward, not reward.
```

## Myth two: depression as low serotonin

The **serotonin theory of depression** was a hypothesis from the 1960s: that depression results from reduced serotonin activity. In popular form it became the idea of a "chemical imbalance" that antidepressants correct.

In 2022, Moncrieff and colleagues tested it in the broadest way available.

```study
{"who": "Moncrieff and colleagues", "year": "2022 (print 2023)", "title": "The serotonin theory of depression: a systematic umbrella review of the evidence. Molecular Psychiatry", "method": "An umbrella review, meaning a review of reviews. It gathered 17 studies (systematic reviews, meta-analyses and large datasets) across several lines of research: levels of serotonin and its breakdown products, one serotonin receptor (5-HT1A), serotonin transporter binding, tryptophan depletion experiments, and the serotonin transporter gene.", "sample": "17 studies, including a gene-association study of 115,257 people and a collaborative meta-analysis of 43,165.", "result": "No consistent evidence that depression is associated with lowered serotonin activity. Some evidence that long-term antidepressant use may itself lower serotonin.", "status": "disputed", "statusNote": "The course's replication file lists it as disputed: critics say it does not test modern serotonin accounts. The published replies were not read for this course.", "href": "https://doi.org/10.1038/s41380-022-01661-0"}
```

Why the mixed reactions? Critics replied that the review attacked a straw man, since leading psychiatrists had not claimed a simple serotonin deficit, and that its choice of which studies to include was debatable. This course has those replies only in summary, not first-hand.

Notice what both sides agree on. The simple version, "depression is caused by low serotonin", is not supported. The disagreement is about whether anyone serious still believed it, and about subtler serotonin theories. The gap between the popular slogan and what researchers say is the real story.

```myth
Myth: The chemical imbalance theory of depression was proven.
Fact: It was a hypothesis and was never established as the cause of depression. The best reviews do not support a simple low-serotonin cause.
```

```check
{"id": "serotonin", "q": "Which statement best matches the current evidence on serotonin and depression?", "options": ["Low serotonin has been proven to cause depression", "A simple low-serotonin cause is not supported by the best reviews, though researchers dispute what that means", "One 2022 paper has settled that serotonin plays no role in depression"], "answer": 1, "explain": "The simple deficit story is not supported, but a single umbrella review does not close the question, and critics argue it did not test more modern serotonin accounts."}
```

## So do antidepressants work?

That is a separate question. A drug can help without working the way its original theory said.

```study
{"who": "Cipriani and colleagues", "year": "2018", "title": "Comparative efficacy and acceptability of 21 antidepressant drugs for the acute treatment of adults with major depressive disorder. The Lancet", "method": "A network meta-analysis: a way of pooling trials that lets many drugs be compared with placebo and with each other at once.", "sample": "522 trials with 116,477 participants.", "result": "Every one of the 21 drugs beat placebo for response, with odds ratios from 1.37 (reboxetine) to 2.13 (amitriptyline). Certainty of evidence was rated moderate to very low.", "status": "mixed", "statusNote": "The course's replication file lists antidepressant efficacy as mixed: the drugs beat placebo on average, but the size of the benefit and what it means clinically are debated.", "href": "https://doi.org/10.1016/S0140-6736(17)32802-7"}
```

An **odds ratio** compares the odds of responding on the drug with the odds on placebo. A value of 1 would mean no difference. Values of 1.37 to 2.13 mean a real but modest average advantage.

The trials themselves varied in quality.

```viz bars
{"title": "Risk of bias in the 522 trials (Cipriani and colleagues 2018)", "series": ["Share of trials"], "groups": [{"label": "High risk", "values": [9]}, {"label": "Moderate risk", "values": [73]}, {"label": "Low risk", "values": [18]}], "caption": "46 trials were rated high risk of bias, 380 moderate and 96 low. Most of the evidence comes from trials with some risk of bias."}
```

An earlier analysis asked whether the benefit depends on how severe the depression is.

```study
{"who": "Kirsch and colleagues", "year": "2008", "title": "Initial severity and antidepressant benefits: a meta-analysis of data submitted to the Food and Drug Administration. PLoS Medicine", "method": "A meta-analysis of trial data submitted to the US Food and Drug Administration, comparing drug and placebo by how severe participants' depression was at the start.", "sample": "Trials submitted to the FDA for the drugs studied.", "result": "The drug-placebo difference grew with severity: virtually none at moderate levels, relatively small even in very severe depression, and meeting conventional criteria for clinical significance only at the upper end of the very severe range. The authors attribute this to a weaker placebo response in very severe patients, not a stronger drug response.", "status": "replicated", "statusNote": "A patient-level meta-analysis (Fournier and colleagues 2010) agreed: the drug-placebo difference rises with severity, is minimal or nonexistent on average in mild to moderate depression, and is substantial in very severe depression. How large the benefit is clinically is still debated.", "href": "https://doi.org/10.1371/journal.pmed.0050045"}
```

```myth
Myth: Antidepressants do nothing.
Fact: On average they have a modest advantage over placebo, which varies by drug and by severity. Averages also hide individual differences: some people gain a lot and some little.
```

```myth
Myth: Stopping an antidepressant suddenly is harmless.
Fact: Discontinuation effects do occur. Decisions about stopping belong with the person and their prescriber, not with a course or a self-experiment.
```

One last myth links back to the last lesson. The expert panel led by Nutt in 2010 rated alcohol, a legal drug, as the most harmful overall of the 20 drugs it scored. The method is disputed, but it is a useful reminder that legal does not mean safe.

## Putting it together

Drugs act on the steps of synaptic transmission. Agonists activate receptors, antagonists block them, reuptake and enzyme inhibitors leave more transmitter in the cleft. The brain adapts to repeated use, which gives tolerance and withdrawal and means effects change over weeks.

Both chemical slogans fail in instructive ways. Dopamine is not a pleasure signal but, at least in part, a teaching signal about surprise, and a driver of wanting. Depression is not simply low serotonin, yet antidepressants still beat placebo on average, modestly. The headlines missed that these two facts can both be true.

```note What researchers still argue about
**What dopamine is for.** Prediction error, incentive salience, effort, or something wider? Each account explains some findings well.

**Why SSRIs help some people.** If a serotonin deficit does not explain depression, the candidate explanations include placebo response, changes in how emotional information is processed, and changes in brain plasticity. None is settled.

**Psychedelics.** Do they offer something different from conventional antidepressants? Early trials are small and hard to blind.
```
