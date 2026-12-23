---
title: The placebo effect
minutes: 40
summary: Most of the improvement in a placebo group is not caused by the placebo. This lesson separates the real placebo effect from natural recovery, regression to the mean and bias, then looks at what the best evidence, open-label placebos and nocebo research show.
---

You have a headache. You take a pill. Half an hour later the headache eases.

Was it the pill? Your belief in the pill? The simple passage of time? All three? Medicine had to invent controlled trials to answer questions like this.

Make a guess before reading on.

```check
{"id": "hook", "q": "A famous 1955 paper claimed that about 35 percent of patients respond to placebos. When researchers later reanalysed the studies it cited, what did they find?", "options": ["The true figure was closer to 70 percent", "No evidence of any placebo effect in those studies; other things explained the improvement", "The figure was exactly right"], "answer": 1, "explain": "Kienle and Kiene (1997) found that spontaneous improvement, fluctuating symptoms, regression to the mean, extra treatments and polite answers could account for the improvement. The 35 percent was not a measure of the placebo effect."}
```

This lesson is educational. Placebo findings do not mean that serious illness can be treated with sugar pills.

## Three words that are easy to mix up

A **placebo** is an inert treatment: a pill or procedure with no active ingredient for the condition.

The **placebo response** is all the improvement seen in the placebo group of a trial.

The **placebo effect**, strictly, is only the part of that improvement *caused by receiving the placebo*: through expectation, conditioning, ritual or attention.

The surprise is that most of the placebo response is *not* a placebo effect. It also includes:

- **natural recovery:** many conditions get better on their own;
- **regression to the mean:** extreme scores tend to drift back towards average when measured again;
- **measurement noise;**
- **bias in reporting:** participants saying they feel better, for example to please the researcher.

## Regression to the mean, seen directly

Regression to the mean is the least intuitive of these, so try it. People usually join a trial when their symptoms are at their worst. Part of a bad score is a bad day. Measure them again later and many will look better, even if nothing was done.

```viz
placebo-regression-to-mean
```

Set the variation to zero and the effect vanishes. Turn it up and the "improvement" grows. None of it is caused by any treatment.

## Beecher's powerful placebo

```study
{"who": "Beecher", "year": "1955", "title": "The powerful placebo. JAMA, 159(17)", "method": "An analysis of earlier trials, counting how many patients improved on placebo.", "sample": "15 trials with 1,082 patients (counts as reported by Kienle and Kiene 1997).", "result": "About 35 percent of patients were said to respond to placebo, across many conditions.", "status": "mixed", "statusNote": "The claim of a powerful placebo was overstated: a large Cochrane review found no clinically important placebo effect overall, though placebos may ease patient-reported pain and nausea, and that is hard to separate from reporting bias. Kienle and Kiene (1997) reanalysed Beecher's trials and found no evidence of any placebo effect in them.", "href": "https://doi.org/10.1001/jama.1955.02960340022006"}
```

The lesson from Beecher is a lesson about comparisons. A placebo group alone cannot tell you what a placebo does.

## The best test: placebo versus nothing

To isolate the placebo effect you need a third group who receive *no treatment at all*. Then placebo minus no treatment is the placebo effect, plus whatever bias remains.

Explore what each arm of a trial contains. Switch between a hidden, double-blind design and an open-label design.

```viz
placebo-trial-designs
```

Notice that comparing drug with placebo cancels recovery, bias and the placebo effect, which is why drug trials use a placebo arm. Comparing placebo with no treatment does not cancel bias, because people know whether they got something.

```study
{"who": "Hróbjartsson and Gøtzsche", "year": "2010", "title": "Placebo interventions for all clinical conditions. Cochrane Database of Systematic Reviews", "method": "A systematic review of randomised trials that included both a placebo group and a no-treatment group.", "sample": "234 trials (outcome data from 202, covering 60 conditions). Only 8 percent had a low risk of bias.", "result": "Placebo interventions had no important clinical effects in general. In some settings they can influence patient-reported outcomes, especially pain and nausea, though it is hard to tell a real effect from biased reporting. Effects on pain ranged from negligible to clinically important, even in the better trials.", "status": "mixed", "statusNote": "The 2004 version reached the same general conclusion (standardised effect -0.24 overall, -0.30 for patient-reported and -0.10 for observer-reported outcomes). The pain effect varies a lot and may be partly reporting bias.", "href": "https://doi.org/10.1002/14651858.CD003974.pub3"}
```

Look at those 2004 numbers. The effect was larger for outcomes patients report themselves (-0.30) than for outcomes an observer measures (-0.10). That pattern runs through the whole field: placebo responses are largest for **subjective** outcomes such as pain, and weak for things not shaped by perception and belief, such as tumour size or infection.

```myth
Myth: About a third of people respond to placebos.
Fact: That figure, from Beecher's 1955 paper, mixed up natural recovery, regression to the mean and bias with the placebo effect. Trials with a no-treatment group find much smaller effects, mainly on self-reported symptoms.
```

## Real effects in the brain and body

Placebo **analgesia**, pain relief, is the best-studied case, and it involves real biology.

In a randomised double-blind study after dental surgery, the drug **naloxone**, which blocks opioid receptors, increased reported pain in people who had responded to a placebo (Levine and colleagues 1978). That fits the idea that the body's own opioids, endorphins, carried the placebo pain relief in that setting.

Brain imaging points the same way. In two fMRI experiments, Wager and colleagues (2004) found that placebo pain relief went with reduced activity in pain-sensitive regions (the thalamus, insula and anterior cingulate) and increased activity in the prefrontal cortex while people anticipated pain. That study's status is listed as not tested here, because the later imaging research was not checked.

Placebo responses are strengthened by past experience (a drug that worked before), by the setting and form of treatment, and by verbal suggestion.

```myth
Myth: If a placebo works, it was all in your head, so it was not real.
Fact: Pain relief from expectation involves real brain and body processes, including the body's own opioids. But feeling better is not the same as curing the cause.
```

## Honest placebos

Here is a stranger finding. What happens if you tell people the pill is a placebo?

```study
{"who": "Kaptchuk and colleagues", "year": "2010", "title": "Placebos without deception: a randomized controlled trial in irritable bowel syndrome. PLoS ONE, 5(12)", "method": "Patients received either pills honestly described as inert placebo pills that had been shown to help IBS symptoms through mind-body processes, or no treatment with the same quality of interaction with providers.", "sample": "80 patients with irritable bowel syndrome, 70 percent female, over three weeks.", "result": "The open-label placebo group had higher global-improvement scores at the 11-day midpoint: 5.2 against 4.0.", "status": "mixed", "statusNote": "Later trials in other conditions also report benefits, but the study was small and unblinded with self-reported outcomes, and the pills came with a positive description. Provider attention was matched.", "href": "https://doi.org/10.1371/journal.pone.0015591"}
```

An **open-label placebo** is a placebo given with the patient knowing it is a placebo.

A later trial in 97 adults with chronic low back pain (83 completed) found that open-label placebo added to usual care cut pain more than usual care alone.

```viz bars
{"title": "Reduction in pain on a 0 to 10 scale, chronic low back pain (Carvalho and colleagues 2016)", "series": ["Points of pain reduction"], "groups": [{"label": "Usual care alone", "values": [0.2]}, {"label": "Usual care plus open-label placebo", "values": [1.5]}], "unit": "", "max": 2, "caption": "One trial of 97 people. Participants knew they were taking a placebo, and they rated their own pain, so expectation and reporting bias cannot be ruled out."}
```

A 2021 meta-analysis of 11 open-label placebo trials found a pooled standardised effect of 0.72 (95% interval 0.39 to 1.05) against no treatment. But risk of bias was moderate, the results varied a lot between trials (I-squared 76 percent, a measure of how much trials disagree), and outcomes were mostly self-reported. In the authors' words, the field is in its infancy.

```check
{"id": "olp", "q": "Why should open-label placebo results be read with caution, even though they look positive?", "options": ["The trials were all double-blind", "The trials are few, unblinded and rely mainly on self-reported outcomes", "Open-label placebos contain active drugs"], "answer": 1, "explain": "Participants know which group they are in and rate their own symptoms, so expectation and reporting bias could explain part of the benefit. The meta-analysis also found moderate risk of bias and large differences between trials."}
```

## Labels change real drugs too

In a migraine study, 66 people treated 459 documented attacks. Each attack was treated with either a placebo or the migraine drug Maxalt (rizatriptan), under labels ranging from negative to positive.

The drug beat placebo. But as the label became more positive, the effects of *both* the placebo and the real drug grew. Maxalt labelled "placebo" and placebo labelled "Maxalt" worked about equally well. Open-label placebo also beat no treatment. This is a single study, and replications were not searched for.

## Nocebo

The **nocebo effect** is the reverse of the placebo effect: negative expectations producing negative symptoms. A 2020 review by Colloca and Barsky covers both placebo and nocebo effects. How much nocebo contributes to side effects in trials, or to people stopping treatment, could not be checked against that review for this course, so treat any precise claim about it with caution.

```myth
Myth: Placebos only work if you are deceived.
Fact: Open-label trials suggest benefits on self-reported outcomes even when people know. The trials are few, unblinded and varied, so this is promising but preliminary.
```

## Why this matters for every drug trial

Placebo responses are large in depression and pain trials. That has a direct consequence for how drug results look.

Imagine a drug trial where both groups improve a lot. Most of that shared improvement is natural recovery, regression to the mean and expectation, and it shows up in both arms. The drug's own effect is only the gap between them. So a drug can be genuinely useful and still have a modest effect size, because the placebo group is doing so well. When you read that a treatment "only" beat placebo by a small margin, remember what the placebo group already contains.

## Putting it together

The improvement you see in a placebo group is mostly not caused by the placebo. Once natural recovery, regression to the mean and bias are stripped away, the placebo effect itself is small in general, real for some subjective outcomes such as pain, and backed by genuine brain and body mechanisms. That is also why antidepressant effects (previous lesson) look small next to the total improvement in trials.

Deceptive placebo prescribing is ethically fraught. Open-label placebos are being explored as an honest way to use expectation, but the evidence is still early.

```note What researchers still argue about
**How big is the true placebo effect on pain?** And how much of it is reporting bias?

**Depression.** Can placebo effects in depression be separated from natural recovery?

**How open-label placebos work.** Expectation, ritual, or participants responding to what they think researchers want?

**Use in practice.** Should clinicians deliberately harness placebo effects, and if so, how?
```
