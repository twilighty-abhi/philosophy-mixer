---
title: Do psychotherapies work? CBT, psychodynamic and the "all equal" debate
minutes: 45
summary: How therapy trials are built, how to read an effect size, what the large meta-analyses say about CBT and psychodynamic therapy, and the long argument over whether the technique matters or something all therapies share does the work.
---

Two people have depression with the same symptoms. One has 16 sessions of structured therapy that teaches her to catch and challenge her thoughts. The other spends a year talking through childhood and relationships. Both improve.

Was it the technique? Or something both therapies share, such as a caring relationship and the hope that things can change?

```check
{"id": "hook", "q": "A huge 2023 meta-analysis of depression trials compared CBT head-to-head with other psychotherapies. What did it find?", "options": ["CBT was far better than every other therapy", "CBT was only very slightly better, a difference close to zero", "Other therapies were clearly better than CBT"], "answer": 1, "explain": "The difference was g = 0.06, close to zero and not significant in most of the authors' checks. Against usual care or a waiting list, though, CBT's advantage was large (g = 0.79)."}
```

This lesson describes what research has found about talking therapies on average. It does not recommend any therapy for any person; matching a treatment to someone is a job for a qualified clinician.

## How therapy is tested

The main tool is the **randomised controlled trial** (RCT): people are assigned by chance either to the therapy or to a comparison. Chance assignment means the groups should differ only in the treatment.

The comparison group matters enormously. It might be:

- a **waiting list**, where people get no treatment for now;
- **usual care**, whatever people would normally receive;
- an **active control**, a different therapy;
- a **placebo**, which is rare for talking therapy because people know what they are getting.

Beating a waiting list is a much lower bar than beating another therapy. Keep that in mind for every number below.

## Reading an effect size

Trials report results as an **effect size**. The most common is **Cohen's d**: the difference between the two group averages, divided by how spread out the scores are. **Hedges' g** is the same idea with a small correction for small samples.

Cohen offered rough labels, which he himself called conventions: 0.2 small, 0.5 medium, 0.8 large.

A d of 0.5 means the average treated person ends up half a standard deviation better than the average person in the control group. Converted using the normal curve, the average treated person then does better than about 69 percent of the control group.

Move the slider and watch how much the two groups still overlap, even at "large" effects.

```viz treatment-effect-curves
{"title": "Try it: what does a therapy effect size look like?", "initial": 0.5, "treatedLabel": "Had the therapy", "controlLabel": "Comparison group", "presets": [{"label": "CBT vs other therapies (g 0.06)", "d": 0.06, "note": "Cuijpers and colleagues 2023, depression. The curves almost coincide."}, {"label": "Medium (d 0.5)", "d": 0.5, "note": "Cohen's conventional medium effect: the average treated person beats about 69 percent of the comparison group."}, {"label": "CBT vs usual care or waiting list (g 0.79)", "d": 0.79, "note": "Cuijpers and colleagues 2023, depression. A large average effect, and still a lot of overlap."}]}
```

```myth
Myth: A large effect size means everyone in the treated group improves.
Fact: An effect size describes the difference between group averages. Even with a large effect the two groups overlap a lot: many treated people do no better than many in the comparison group, and a few get worse.
```

## CBT: what it is and the evidence

**Cognitive behavioural therapy** (CBT) grew out of Aaron Beck's cognitive therapy and earlier behaviour therapy. It teaches people to notice the links between situations, thoughts, feelings and actions, to test unhelpful beliefs, and to change habits of avoidance. It is structured, usually short (often 8 to 20 sessions) and involves practice between sessions.

A 2012 review of 106 meta-analyses by Hofmann and colleagues found the strongest support for anxiety disorders, somatoform disorders (physical symptoms without a clear medical cause), bulimia, anger problems and general stress. Evidence elsewhere was weaker or less tested.

```study
{"who": "Cuijpers and colleagues", "year": "2023", "title": "Cognitive behavior therapy vs. control conditions, other psychotherapies, pharmacotherapies and combined treatment for depression. World Psychiatry, 22(1)", "method": "A meta-analysis of randomised trials of CBT for depression, grouped by what CBT was compared with.", "sample": "409 trials with 52,702 patients.", "result": "Against control conditions such as usual care and waiting lists: g = 0.79 (95% interval 0.70 to 0.89). Against other psychotherapies: g = 0.06 (0 to 0.12). Against medication: no difference in the short term, and g = 0.34 in CBT's favour at 6 to 12 months, from few trials. Combined treatment beat medication alone but not CBT alone.", "status": "replicated", "statusNote": "Replicated in direction: earlier meta-analyses agree, though they were not checked individually for this course. The size depends on the control group and on bias.", "href": "https://doi.org/10.1002/wps.21069"}
```

Click through the comparisons. Notice how the same therapy looks impressive or ordinary depending on what it is compared with.

```viz
cbt-medication-combined
```

## Are CBT's effects shrinking?

Effects tend to shrink in better trials, with masked assessors and active controls, and when **publication bias** is corrected. Publication bias is the tendency for positive trials to be published and disappointing ones to stay in a drawer, which inflates the average.

A sharper claim is a **decline effect**: that CBT's effect on depression has fallen over the decades. Johnsen and Friborg made that case in 2015 from 70 studies published between 1977 and 2014.

It is **disputed**. Ljótsson and colleagues reanalysed the same data in 2017 and found the decline only between 1977 and 1995 (22 studies), with none in the 48 studies after 1995. Friborg and Johnsen replied that the pattern held for the 34 studies using the Hamilton rating scale but not for the 67 using the Beck inventory. And the large 2023 meta-analysis found no fall in CBT's effect by year of publication.

If a decline is real, it might reflect inflated early trials, less experienced therapists in later ones, or both.

## Psychodynamic therapy

**Psychodynamic therapy** has its roots in Freud's ideas (module 1). It aims to bring unconscious patterns and past relationships into awareness, and it uses the relationship between therapist and patient as a place to learn. Shorter modern versions exist.

Shedler argued in 2010 that its effect sizes are as large as those of other therapies and may keep growing after therapy ends.

```study
{"who": "Leichsenring and Rabung", "year": "2008", "title": "Effectiveness of long-term psychodynamic psychotherapy: a meta-analysis. JAMA, 300(13)", "method": "A meta-analysis comparing long-term psychodynamic therapy with shorter forms of psychotherapy for complex problems.", "sample": "23 studies with 1,053 patients: 11 randomised trials and 12 observational studies.", "result": "Long-term psychodynamic therapy did better than shorter therapies for complex problems.", "status": "disputed", "statusNote": "A separate 2012 meta-analysis of 11 randomised trials (Smit and colleagues) found equal recovery rates (risk difference 0.00) and called the evidence limited and at best conflicting. The original authors replied that Smit's criteria compared long-term therapy mainly with other long-term therapies.", "href": "https://doi.org/10.1001/jama.300.13.1551"}
```

So psychodynamic therapy has evidence, but fewer and often less rigorous trials, and its strongest claims are a live dispute.

```myth
Myth: Psychodynamic therapy has no evidence behind it.
Fact: It has trial evidence, but fewer and often less rigorous studies than CBT, and the strongest claims for long-term versions are disputed.
```

## The dodo bird verdict

In 1936 Saul Rosenzweig noticed that very different therapies all reported success. He borrowed the dodo's line from *Alice in Wonderland*: "everybody has won and all must have prizes". Rosenzweig's suggestion was that implicit **common factors**, shared by all therapies, explain their similar results. (The quotation and summary of his argument come from secondary descriptions.)

The modern version is associated with Bruce Wampold and colleagues. They argue that when **bona fide** therapies, ones designed to heal and delivered by trained people, are compared head-to-head, the differences are small. A meta-analysis of direct comparisons for post-traumatic stress disorder, for example, found no differences between bona fide therapies (Benish and colleagues 2008). On this view, common factors do most of the work: a warm relationship, a believable explanation of the problem, the expectation of getting better, and the therapist's skill.

Critics reply that specific techniques clearly matter for some problems, such as exposure therapy for phobias and OCD, and that calling all therapies equal ignores differences between conditions.

```check
{"id": "dodo", "q": "Which finding would a critic of the dodo bird verdict point to?", "options": ["The strong link between the therapeutic alliance and outcome", "Exposure-based methods doing especially well for phobias and OCD", "CBT beating a waiting list"], "answer": 1, "explain": "Condition-specific advantages, such as exposure for phobias and OCD, are the critics' main counter-argument. The alliance finding supports the common-factors side instead."}
```

## The alliance

The **therapeutic alliance** is the working partnership between patient and therapist: agreement on goals and tasks, plus a bond.

```study
{"who": "Flückiger, Del Re, Wampold and Horvath", "year": "2018", "title": "The alliance in adult psychotherapy: a meta-analytic synthesis. Psychotherapy, 55(4)", "method": "A meta-analysis of studies relating ratings of the alliance to therapy outcome.", "sample": "295 studies covering more than 30,000 patients.", "result": "The alliance was associated with outcome: r = .278 (95% interval .256 to .299), equivalent to d = .58, for face-to-face therapy, and about the same for internet-based therapy.", "status": "replicated", "statusNote": "The association is well replicated. Whether the alliance causes better outcomes is disputed: people who are improving may simply rate the alliance more highly.", "href": "https://doi.org/10.1037/pst0000172"}
```

To untangle the direction, researchers track the same patients over time and check whether a good alliance comes before improvement. The conclusions so far are mixed.

## Putting it together

The average person who has a bona fide talking therapy does better than one who has little or no treatment, and for depression CBT's advantage over usual care or a waiting list is large. Head-to-head, bona fide therapies differ much less, which is the core of the dodo bird argument. Specific techniques still seem to matter for some conditions.

Behind every average is wide individual variation. Many people recover, some do not respond, and a few get worse. Researchers find that therapist skill, patient preference and fit predict outcome as much as the therapy's name.

```myth
Myth: Therapy is just paid friendship.
Fact: Trials show benefits beyond waiting lists and usual care for many conditions. The relationship is genuinely important, but it is not the whole story.
```

```note What researchers still argue about
**Common factors or specific techniques?** Both camps have data, and the answer may differ by condition.

**How much is bias?** Meta-analyses disagree on how big CBT's effect is once publication bias and weak control groups are accounted for.

**Research allegiance.** Researchers who favour the therapy they are testing tend to find better results for it. How much this distorts the literature is debated.

**Clinics versus trials.** Can ordinary services match the results of carefully run trials?
```
