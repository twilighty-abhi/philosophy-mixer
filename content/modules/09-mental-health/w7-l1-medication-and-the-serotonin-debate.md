---
title: Medication and the serotonin debate
minutes: 45
summary: How antidepressant trials work, how big the average drug effect is, how selective publication inflated it, what the 2022 serotonin review did and did not show, and what research says about discontinuation effects. Educational only, never a guide to anyone's own medicine.
---

For years, adverts told millions of people that depression was a "chemical imbalance", corrected by a pill that tops up serotonin. Then in 2022 headlines announced that the serotonin theory had been "debunked".

Both the old slogan and the new headline oversimplify. Before reading on, make a guess about what the 2022 review actually studied.

```check
{"id": "hook", "q": "The 2022 umbrella review by Moncrieff and colleagues is often described as showing antidepressants do not work. What did it actually examine?", "options": ["Whether antidepressants beat placebo in trials", "Whether depression is caused by low serotonin", "Whether antidepressants are addictive"], "answer": 1, "explain": "It reviewed research on whether depression is linked to lowered serotonin activity or levels. It did not test whether the drugs work. Those are separate questions."}
```

**An important note before you start.** This lesson explains research on antidepressants. It is not advice about any person's treatment. Nothing in it is a reason to start, stop or change a medicine. Stopping some psychiatric drugs suddenly can cause withdrawal effects or relapse, and any change is a decision to make with the prescriber.

## How a drug trial works

In a **randomised, double-blind, placebo-controlled trial**, people are assigned by chance to the drug or to a **placebo**, an inert pill that looks the same. "Double-blind" means neither the participants nor the people assessing them know who got which.

The key idea: the **drug effect** is the *difference* between the two groups, not how much the drug group improved. Many people improve whatever they take, through natural recovery, regression to the mean (extreme scores drifting back towards average), expectation and the extra care of being in a trial. The next lesson looks at that in detail.

## What antidepressants are

The main classes are **SSRIs** (selective serotonin reuptake inhibitors, such as sertraline and fluoxetine), SNRIs, tricyclics and others.

After a nerve cell releases serotonin, a transporter pulls it back in. SSRIs block that transporter, so serotonin stays in the synapse for longer (module 2 covers synapses). But effects on mood take weeks to appear, which is one reason the simple "tops up serotonin" story was always incomplete.

## How big is the average effect?

```study
{"who": "Cipriani and colleagues", "year": "2018", "title": "Comparative efficacy and acceptability of 21 antidepressant drugs for the acute treatment of adults with major depressive disorder. Lancet, 391(10128)", "method": "A network meta-analysis combining direct and indirect comparisons between 21 drugs and placebo.", "sample": "522 trials with 116,477 participants.", "result": "All 21 drugs were more effective than placebo, with odds ratios from 2.13 (amitriptyline) to 1.37 (reboxetine). The summary standardised effect for all antidepressants was 0.30 (95% credible interval 0.26 to 0.34). The authors rated certainty of evidence as moderate to very low, and 9 percent of trials as at high risk of bias.", "status": "mixed", "statusNote": "That the drugs beat placebo on average is replicated in direction by other meta-analyses. Whether an effect of this size is clinically important is disputed.", "href": "https://doi.org/10.1016/S0140-6736(17)32802-7"}
```

What does an effect of 0.30 look like? Use the presets below.

```viz treatment-effect-curves
{"title": "The average antidepressant effect as two overlapping curves", "initial": 0.3, "treatedLabel": "Drug group", "controlLabel": "Placebo group", "presets": [{"label": "Cohen's small (0.2)", "d": 0.2, "note": "A convention, not a finding."}, {"label": "All antidepressants, Cipriani 2018 (0.30)", "d": 0.3, "note": "The pooled effect from 522 trials. The curves overlap heavily: the average person on a drug scores better than about 62 percent of the placebo group."}, {"label": "Cohen's medium (0.5)", "d": 0.5, "note": "A convention, not a finding."}], "caption": "A model, not data: idealised bell curves for depression improvement, one shifted by the effect size. Higher means more improvement. This shows group averages from trials and says nothing about how any one person would respond."}
```

Is 0.30 big enough to matter? Researchers genuinely disagree.

- Supporters point to a review of 94 meta-analyses (Leucht and colleagues 2012) which found psychiatric drugs are not generally less effective than many drugs used in general medicine.
- Critics, including Kirsch and colleagues, argue that the average benefit falls below suggested thresholds for a clinically meaningful change, and might not be noticeable to many patients.

```myth
Myth: Antidepressants are just placebos.
Fact: On average they beat placebo across hundreds of trials. The average difference is modest, and the improvement in the placebo group is itself large.
```

## Does severity matter?

```study
{"who": "Kirsch and colleagues", "year": "2008", "title": "Initial severity and antidepressant benefits: a meta-analysis of data submitted to the Food and Drug Administration. PLoS Medicine, 5(2)", "method": "A meta-analysis of the trial data drug companies submitted to the US regulator, the FDA, for four then-new antidepressants.", "sample": "35 trials, 5,133 patients.", "result": "Drug-placebo differences rose with how severe depression was at the start: virtually none at moderate levels, and a relatively small difference in very severe depression, reaching conventional clinical-significance criteria only at the extreme upper end. The authors put this down to a lower placebo response in very severe patients, not a bigger drug response.", "status": "replicated", "statusNote": "A patient-level meta-analysis (Fournier and colleagues 2010) found the same pattern: the drug-placebo difference is minimal in mild to moderate depression and larger in very severe depression. Kirsch attributes this to a lower placebo response in severe cases, not a bigger drug response.", "href": "https://doi.org/10.1371/journal.pmed.0050045"}
```

Fournier and colleagues pooled individual records from 6 trials and 718 patients. For people starting with Hamilton depression scores below 23, drug-placebo effect sizes were below 0.20. The effect rose with severity and crossed the NICE threshold for clinical significance at a score of 25. Later analyses debate this pattern, and the people in trials are not the same mix as those seen in clinics.

## The trials you never saw

```study
{"who": "Turner and colleagues", "year": "2008", "title": "Selective publication of antidepressant trials and its influence on apparent efficacy. New England Journal of Medicine, 358(3)", "method": "The authors compared the FDA's records of registered antidepressant trials with what was later published in journals.", "sample": "74 trials of 12 drugs, with 12,564 patients.", "result": "31 percent of trials were never published. 37 of 38 positive trials were published. Negative or questionable trials were mostly unpublished (22) or published in a way that conveyed a positive outcome (11). Effect sizes in journals were inflated by 32 percent overall (11 to 69 percent by drug).", "status": "replicated", "statusNote": "A 2022 update on four newer antidepressants (30 trials, 13,747 patients) found less inflation (0.05 against 0.10 for older drugs) but concluded that reporting bias persists.", "href": "https://doi.org/10.1056/NEJMsa065779"}
```

```viz bars
{"title": "Share of antidepressant trials that looked positive (Turner and colleagues 2008)", "series": ["Looked positive"], "groups": [{"label": "In the FDA's records", "values": [51]}, {"label": "In the published journals", "values": [94]}], "caption": "Same 74 trials. In the regulator's data about half were positive; in the journals almost all appeared to be. This is called selective publication."}
```

```check
{"id": "pub", "q": "What does selective publication do to the average effect a reader sees in the journals?", "options": ["Makes it look larger than it really is", "Makes it look smaller", "Has no effect on the average"], "answer": 0, "explain": "If positive trials are published and negative ones are not, or are written up as positive, the published average is inflated. Turner found an inflation of 32 percent overall."}
```

## Averages hide individuals

A small average can mean that some people respond strongly and many respond little. Researchers cannot yet predict who will respond.

The large STAR*D programme tested several treatment steps in sequence. 36.8 percent of patients remitted with the first drug, citalopram, and the investigators reported a cumulative remission rate of 67 percent over up to four steps. A 2023 reanalysis using the scale and inclusion rules set out in the original protocol found 35 percent, about half. That reanalysis is a critique by authors including Kirsch and is itself debated; no published response was found.

## The serotonin theory

The idea that low serotonin function causes depression arose in the 1960s, from how the drugs act and from small studies. Researchers had long said the "chemical imbalance" slogan was never proven. In 2005 Lacasse and Leo criticised drug advertising for using it.

```study
{"who": "Moncrieff and colleagues", "year": "2022", "title": "The serotonin theory of depression: a systematic umbrella review of the evidence. Molecular Psychiatry", "method": "An umbrella review, a review of existing reviews, across the main lines of research: serotonin and its breakdown product 5-HIAA, receptor and transporter studies, tryptophan depletion, and genetic studies of the serotonin transporter.", "sample": "17 studies included.", "result": "No consistent evidence that depression is caused by lowered serotonin activity or concentrations. For example: no association with 5-HIAA (largest sample 1,002), and no serotonin-transporter gene association in the largest genetic study (115,257 people). Effects of earlier antidepressant use were not reliably ruled out in imaging studies.", "status": "disputed", "statusNote": "The interpretation is disputed. A 2023 response by Jauhar, Cowen and Browning argues serotonin is still relevant to mood, and published letters criticise the review's methods.", "href": "https://doi.org/10.1038/s41380-022-01661-0"}
```

The response by Jauhar, Cowen and Browning points, for example, to **tryptophan depletion** experiments. Tryptophan is the building block the body uses to make serotonin. In people who had recovered from depression, lowering it could produce a clinically significant drop in mood. Even so, those authors concluded that reduced serotonin is neither necessary nor sufficient to cause depression. They also noted that in the Australian survey Moncrieff's team cited, more people blamed life events than a "chemical imbalance".

A fair reading of the whole exchange:

- Depression has no known single chemical cause.
- The drugs may work through mechanisms that are not simply "correcting" serotonin.
- *Why* they work is still an open question.

```myth
Myth: The umbrella review proved that antidepressants do not work.
Fact: It did not test whether the drugs work at all. It reviewed whether depression is linked to low serotonin. A drug can help even if the original theory of why it helps is wrong.
```

## Stopping: what research says about discontinuation

Stopping antidepressants, especially quickly, can cause **discontinuation symptoms**: for example dizziness, anxiety, "electric shock" sensations, insomnia and mood changes. These can be mistaken for the depression coming back.

How common are they? Two reviews give very different answers, so the size is **disputed**.

- Davies and Read (2019) reviewed 24 studies and found incidence from 27 to 86 percent, with a weighted average of 56 percent. In four large studies nearly half of those affected rated the effects at the most severe option, and seven of ten studies of duration reported effects lasting beyond two weeks, sometimes for months. This contradicted UK and US guidelines that had called them self-limiting.
- Henssler and colleagues (2024) pooled 79 studies and 21,002 patients and compared stopping an antidepressant with stopping a placebo. That comparison removes symptoms that appear whenever people expect them.

```viz bars
{"title": "People reporting discontinuation symptoms (Henssler and colleagues 2024)", "series": ["After stopping an antidepressant", "After stopping a placebo"], "groups": [{"label": "At least one symptom", "values": [31, 17]}, {"label": "Severe symptoms", "values": [2.8, 0.6]}], "caption": "From 79 studies with very different results. The net difference for any symptom is about 15 percentage points. A separate review (Davies and Read 2019) found much higher figures, so how common these effects are is disputed."}
```

The standard advice is that any reduction happens gradually under medical supervision. Some researchers, Horowitz and Taylor among them, have argued that commonly used short tapers offer little benefit over stopping abruptly, and have proposed much slower reductions. That is a live debate among prescribers and researchers, and a decision for each patient with their prescriber.

```myth
Myth: Antidepressants are addictive in the same way as drugs of abuse.
Fact: They do not produce craving or escalating use. But stopping them can cause real discontinuation effects, which is why changes are made with a prescriber.
```

## Putting it together

On average, antidepressants beat placebo by a modest amount, and how much that matters is argued over. Selective publication once made them look better than they were. The serotonin "chemical imbalance" was a slogan, not a finding, but rejecting it does not show that the drugs fail. And stopping can bring real effects whose frequency is still disputed.

The general lesson is about evidence. "Does it work?", "How big is the effect?", "Why does it work?" and "Is it safe to stop?" are four different questions. Headlines often blur them.

```check
{"id": "mechanism", "q": "How can a drug help even if the theory about how it works turns out to be wrong?", "options": ["It cannot; a wrong theory means the drug is a placebo", "Whether a drug works is tested by trials against placebo, separately from the theory of its mechanism", "Only if the drug is used for a different illness"], "answer": 1, "explain": "Efficacy is measured by comparing drug and placebo groups. The mechanism is a separate question. Plenty of treatments were known to work before anyone understood why."}
```

```note What researchers still argue about
**Is an effect of about 0.3 meaningful?** And who should decide what counts as clinically important?

**Withdrawal.** How common, how severe and how long-lasting are discontinuation effects? Estimates range widely.

**Subgroups.** Are there groups, such as people with severe or chronic depression, who benefit more?

**Mechanism.** If not by correcting a serotonin shortage, how do antidepressants work?
```
