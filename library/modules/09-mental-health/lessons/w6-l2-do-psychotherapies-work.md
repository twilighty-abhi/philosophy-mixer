---
module: 9
week: 6
lesson: 2
title: Do psychotherapies work? CBT, psychodynamic and the "all equal" debate
objectives:
  - Explain Cohen's d and Hedges' g as used in therapy trials, and what a typical effect means in practice.
  - Summarise the evidence for CBT and for psychodynamic therapy, including publication bias and falling effect sizes.
  - State the common-factors argument and the dodo bird verdict, and where it is contested.
  - Identify what predicts therapy outcome across approaches, such as the therapeutic alliance.
---

> Educational material, not clinical advice. This lesson does not recommend any therapy for any individual; a qualified clinician can match a treatment to a person.

## Hook
Two people with depression, same symptoms. One does 16 sessions of structured "catch and challenge your thoughts" therapy. The other talks through childhood and relationships for a year. Both improve. Is it the technique, or something both therapies share?

## Core ideas
1. **What therapy research asks.** A *randomised controlled trial* (RCT) assigns people by chance to therapy or to a comparison. The comparison matters: a *waiting list* (no treatment for now), *usual care*, an *active control* (an alternative therapy) or a *placebo* (rare for talk therapy, because patients know what they receive).
2. **Effect size.** *Cohen's d* is the difference between group averages divided by their spread. Rough labels: 0.2 small, 0.5 medium, 0.8 large (Cohen's own caution: these are conventions). *Hedges' g* is d with a small-sample correction. A d of 0.5 means the average treated person ends up about half a standard deviation better than the average control; the average treated person then does better than about 69 percent of the control group (a standard conversion from the normal curve).
3. **CBT.** Cognitive behavioural therapy, from Aaron Beck's cognitive therapy and earlier behaviour therapy, teaches people to notice links between situations, thoughts, feelings and actions, to test unhelpful beliefs, and to change avoidance habits. It is structured, short (often 8-20 sessions) and uses homework.
4. **Evidence for CBT.** Hofmann and colleagues (2012) reviewed 106 meta-analyses (chosen from 269) and found the strongest support for anxiety disorders, somatoform disorders, bulimia, anger control problems and general stress, with weaker or less tested evidence elsewhere. A 2023 meta-analysis of 409 trials with 52,702 patients in depression (Cuijpers et al.) found CBT clearly better than control conditions such as usual care and waiting list (g = 0.79, 95% CI 0.70-0.89), only slightly better than other psychotherapies (g = 0.06, CI 0-0.12, non-significant in most sensitivity analyses), not different from medication in the short term (and better at 6-12 months, g = 0.34, but with few trials), and combined treatment better than medication alone but not better than CBT alone.
5. **Caveats about CBT.** Effects shrink with better trial quality (blinded assessors, active controls) and when publication bias is corrected. One analysis (Johnsen & Friborg 2015; 70 studies from 1977 to 2014; Psychological Bulletin, DOI 10.1037/bul0000015) found that CBT's effect on depression declined steadily over the decades since the early trials. The finding is **disputed**: Ljótsson et al. (2017, DOI 10.1037/bul0000055) reanalysed the same data and found the decline only between 1977 and 1995 (22 studies), none among the 48 studies after 1995. Friborg & Johnsen (2017, DOI 10.1037/bul0000090) replied that Ljótsson's pattern held for the 34 studies using the Hamilton scale but not for the 67 using the Beck inventory. The large 2023 meta-analysis (Cuijpers) reported no reduction in CBT's effect by publication year. (All abstracts read.) This "decline effect" is common in science and may reflect inflated early trials, less skilled therapists in later ones, or both.
6. **Psychodynamic therapy.** Rooted in Freud's ideas (module 1), it aims to bring unconscious patterns and past relationships into awareness and use the therapist-patient relationship as a learning space. Shorter modern versions exist. Shedler (2010) argued that its effect sizes match those of other therapies and may keep growing after therapy ends. Leichsenring and Rabung (2008) pooled 23 studies of 1,053 patients (11 randomised trials and 12 observational studies) and reported that long-term psychodynamic therapy did better than shorter forms of psychotherapy for complex problems. A later meta-analysis of 11 randomised trials (Smit 2012) found equal recovery rates with long-term psychoanalytic therapy and control treatments (risk difference 0.00) and called the evidence limited and at best conflicting; the original authors replied that Smit's inclusion criteria meant it compared long-term therapy mainly with other long-term therapies (Leichsenring 2013). So this is a live dispute, and the large 2008 numbers should be treated with caution.
7. **Common factors and the dodo bird verdict.** In 1936 Saul Rosenzweig borrowed the dodo's line in *Alice in Wonderland*: "everybody has won and all must have prizes". Bruce Wampold and colleagues have argued that when bona fide therapies (those designed to heal and delivered by trained people) are compared head-to-head, differences are small (for example, a meta-analysis of direct comparisons in PTSD found no differences between bona fide therapies; Benish 2008), and that shared "common factors" (a warm relationship, a believable rationale, expectation of improvement, the therapist's skill) explain most of the benefit. Critics reply that specific techniques clearly matter for some problems (exposure therapy for phobias and OCD, for example) and that treating all therapies as equal ignores condition-specific differences.
8. **The alliance.** The therapeutic alliance (agreement on goals and tasks plus a bond) correlates with outcome. A meta-analysis of 295 studies covering more than 30,000 patients found an association of r = .278 (95% CI .256-.299; equivalent d = .58) for face-to-face therapy and about the same for Internet-based therapy (Flückiger 2018, abstract read). Correlation is not causation: patients who improve may rate the alliance better, so researchers use within-patient and lagged analyses to separate the direction, with mixed conclusions.
9. **Practical reading.** A therapy's average effect hides large individual variation. Many people recover; some do not respond; a few get worse. Therapist skill, patient preference and fit predict outcome as much as the label.

## Key studies
- **Hofmann, S. G., Asnaani, A., Vonk, I. J. J., Sawyer, A. T., & Fang, A. (2012).** The efficacy of cognitive behavioral therapy: a review of meta-analyses. *Cognitive Therapy and Research*, 36(5), 427-440. DOI 10.1007/s10608-012-9476-1 (verified: true; abstract read). Review of 106 meta-analyses; CBT had higher response rates than comparison conditions in 7 of 11 reviews that compared response rates and lower in one. Replication status: **replicated** broadly for anxiety (consistent with the `cbt-efficacy` entry in replication-status.json); **mixed** for other areas (later umbrella reviews not individually checked).
- **Cuijpers, P., et al. (2023).** Cognitive behavior therapy vs. control conditions, other psychotherapies, pharmacotherapies and combined treatment for depression: a comprehensive meta-analysis including 409 trials with 52,702 patients. *World Psychiatry*, 22(1), 105-115. DOI 10.1002/wps.21069 (verified: true; abstract read: 409 trials, 52,702 patients). Finding: CBT g = 0.79 versus controls; difference from other psychotherapies g = 0.06; trial quality rose over time. Status: **replicated** in direction (earlier meta-analyses agree, not individually checked); size depends on control type and bias.
- **Shedler, J. (2010).** The efficacy of psychodynamic psychotherapy. *American Psychologist*, 65(2), 98-109. DOI 10.1037/a0018378 (verified: true). Review of meta-analyses. Status: **mixed**; supportive but critics argue the included studies are weaker than in CBT research.
- **Leichsenring, F., & Rabung, S. (2008).** Effectiveness of long-term psychodynamic psychotherapy: a meta-analysis. *JAMA*, 300(13), 1551-1565. DOI 10.1001/jama.300.13.1551 (verified: true). 23 studies, 1,053 patients (abstract read). Status: **disputed**: Smit et al. (2012, Clinical Psychology Review, DOI 10.1016/j.cpr.2011.11.003, abstract read) found limited and conflicting evidence in 11 trials, and Leichsenring et al. (2013, DOI 10.1521/pdps.2013.41.3.361) disputed that analysis.
- **Flückiger, C., Del Re, A. C., Wampold, B. E., & Horvath, A. O. (2018).** The alliance in adult psychotherapy: a meta-analytic synthesis. *Psychotherapy*, 55(4), 316-340. DOI 10.1037/pst0000172 (verified: true). 295 studies, more than 30,000 patients; r = .278 (abstract read). Status: **replicated** as an association; causation **disputed**.
- **Rosenzweig, S. (1936).** Some implicit common factors in diverse methods of psychotherapy. *American Journal of Orthopsychiatry*, 6, 412-415 (existence, journal, volume, issue and pages confirmed from bibliographic records and a scan; no DOI found). The original dodo bird argument: Rosenzweig argued that diverse therapies all report successes, so implicit common factors likely explain their similar results (secondary descriptions).

## Common misconceptions
- **"Therapy is just paid friendship."** Trials show benefits beyond waiting-list or usual care for many conditions, though relationship quality is genuinely important.
- **"All therapies are exactly equal."** Small average differences, yes; for some conditions (OCD, phobias, PTSD) specific methods do better.
- **"CBT is a quick fix."** It is structured and short, but effects vary and relapse can occur.
- **"Psychodynamic therapy has no evidence."** It has evidence, but fewer and often less rigorous trials, and its strongest claims are disputed.
- **"A high effect size means everyone improves."** It describes group averages.

## Disagreements and open questions
- Are common factors or specific techniques the main driver? Both camps have data.
- How much of the apparent CBT benefit is publication bias and weak controls? Meta-analyses disagree on the bias-adjusted effect.
- What does *research allegiance* (researchers favouring their own therapy) do to results? It is a known bias.
- Can routine clinics match trial results?

## Visual and lab ideas
- **Effect-size overlap picture.** Two bell curves (control and treated) with a slider for d from 0 to 1.2; the learner sees the overlap shrink and a number such as "percent of the treated group beating the average control".
- **Dodo bar chart.** Bars of effect sizes for several therapies with error bars that mostly overlap; clicking a bar shows the control type used.
- **Funnel plot demo.** Dots for trials; toggling "unpublished small trials" fills the missing corner.

## Quiz seeds
1. Cohen's d of 0.5 is conventionally: (a) tiny [no]; (b) medium [correct]; (c) huge [no]; (d) negative [no].
2. The dodo bird verdict claims: (a) therapies are equally effective on average [correct]; (b) birds can be taught CBT [no]; (c) therapy never works [no]; (d) only CBT works [no].
3. A critic of the dodo verdict would point to: (a) exposure therapy's strength for phobias and OCD [correct]; (b) the alliance [no, that supports common factors]; (c) waiting list controls [no]; (d) placebo pills [no].
4. Publication bias in therapy trials tends to: (a) inflate average effects [correct]; (b) deflate them [no]; (c) have no effect [no]; (d) remove all trials [no].
5. Written: Why does the type of control group change how impressive an effect size looks?

## Flashcard seeds
- Q: What is an RCT? A: A study that randomly assigns people to conditions.
- Q: What does Cohen's d measure? A: Group difference in standard deviation units.
- Q: Define the dodo bird verdict. A: Bona fide therapies tend to work about equally well.
- Q: Name two common factors. A: Therapeutic alliance, expectation of improvement.
- Q: What is research allegiance? A: Researcher preference for the therapy they study can bias results.
- Q: What is the decline effect? A: Effects shrinking over successive studies (claimed for CBT in depression by Johnsen & Friborg 2015, and disputed).
- Q: What does CBT target? A: Links among thoughts, feelings and behaviours, with practice between sessions.

## Go deeper
- Paper: Cuijpers et al. (2023), https://doi.org/10.1002/wps.21069 (open access).
- Book chapter: Wampold & Imel, *The Great Psychotherapy Debate* (2nd ed., Routledge, 2015; not free; existence confirmed from the publisher listing), or OpenStax Psychology 2e, "Treatment of psychological disorders", https://openstax.org/books/psychology-2e.
- Lecture: Open Yale PSYC 110 lecture 20 (Paul Bloom), which asks whether therapy works before turning to happiness, https://oyc.yale.edu/psychology/psyc-110/lecture-20 (page opened; recorded 2007, so it predates the newer meta-analyses). Crash Course Psychology #35, Getting Help - Psychotherapy, https://thecrashcourse.com/courses/getting-help-psychotherapy-crash-course-psychology-35/ is a short, shallower option (page opened).

## Sources
hofmann2012, cuijpers2023, shedler2010, leichsenring2008, smit2012, leichsenring2013, benish2008, fluckiger2018, rosenzweig1936, johnsen2015, ljotsson2017, friborg2017, wampold2015, yale110-20, crashcourse35
