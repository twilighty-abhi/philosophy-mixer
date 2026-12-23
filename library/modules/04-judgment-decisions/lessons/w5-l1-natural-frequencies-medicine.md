---
module: 4
week: 5
lesson: 1
title: Natural frequencies and Bayesian reasoning in medicine
objectives:
  - Explain the false-positive problem in a screening example.
  - Show how natural frequencies help and what evidence supports that.
  - Distinguish relative from absolute risk.
---

## Hook
A woman has a positive mammogram. Her doctor knows that 1 in 100 women her age has breast cancer, that the test catches 9 in 10 cancers, and that it falsely alarms in about 9 of 100 healthy women. How likely is it that she has cancer? When this kind of question has been put to physicians, many answer "around 90%". The real answer is about 10%.

## Core ideas
1. **Screening** tests people without symptoms. Because most people tested are healthy, even a small false-positive rate produces many false alarms.
2. **Key numbers**: **prevalence** (base rate), **sensitivity** (share of sick people the test catches), **false-positive rate** (share of healthy people wrongly flagged). **Positive predictive value (PPV)** is the share of positives who are truly sick. PPV depends on all three, not only on "accuracy".
3. **Worked example in natural frequencies**: of 1,000 women, 10 have cancer; the test catches 9. Of the 990 without cancer, about 89 get a false alarm (9% of 990). So 9 + 89 = 98 women test positive, and 9 of them have cancer: about 9%, close to 1 in 10. The same problem in conditional probabilities is far harder.
4. **Natural frequencies** are the counts you would get by sampling people, with the base rate built in ("9 of the 98 who test positive"). They differ from **relative frequencies** such as percentages, which lose the base-rate information, so the calculation needs more steps.
5. **Why they help**: Gigerenzer and Hoffrage (1995) argue the mind is better suited to counting cases than manipulating conditional probabilities. An alternative explanation, the **nested-sets** account, says the benefit comes from making the part-whole structure of the sets visible; helping people see that structure (for example with icon arrays) works too.
6. **Relative versus absolute risk**: if a treatment cuts risk "by 20%", that might mean from 5 in 1,000 to 4 in 1,000, an absolute change of 1 in 1,000. Relative risk numbers sound bigger and are easy to misread. Both should be reported (Gigerenzer and Edwards, 2003).
7. **Statistical illiteracy** among professionals and patients is a documented problem in health (Gigerenzer et al., 2007), and fixes include natural frequencies, icon arrays and absolute risks.

## Key studies
- **Gigerenzer and Hoffrage (1995)**, see w4-l1. The original natural frequency experiments. Status: `replicated`. Source: McDowell and Jacobs (2017). verified: true.
- **McDowell and Jacobs (2017), "Meta-analysis of the effect of natural frequencies on Bayesian reasoning", Psychological Bulletin.** DOI 10.1037/bul0000126. Reviewed 35 articles with 226 performance estimates; found the natural frequency facilitation effect, with short-menu formats and visual aids among the strongest moderators. The abstract does not give a single headline effect size (abstract read; I did not read the full paper). Status: `replicated` (meta-analysis). verified: true.
- **Hoffrage, Lindsey, Hertwig and Gigerenzer (2000), "Communicating statistical information", Science.** DOI 10.1126/science.290.5500.2261. A short article; the abstract says most people, experts included, find statistical information hard to combine, and that difficulties are considerably reduced by natural frequencies, with applications in medicine, law and education (abstract read). Status: `replicated` in direction (see McDowell and Jacobs). verified: true.
- **Gigerenzer, Gaissmaier, Kurz-Milcke, Schwartz and Woloshin (2007), "Helping doctors and patients make sense of health statistics", Psychological Science in the Public Interest.** DOI 10.1111/j.1539-6053.2008.00033.x. Review documenting statistical illiteracy among doctors and patients and the benefit of better formats; includes a study of gynecologists: at the start of a continuing-education session in 2007, 160 gynecologists were given the mammography information in conditional probabilities; most grossly overestimated the chance of cancer (answering 90% or 81%), and only 21% found the best answer (1 in 10). After a training session on translating conditional probabilities into natural frequencies, 87% understood that 1 in 10 is the best answer (full text read, Berkeley-hosted PDF; the abstract has no such figures). Status: `replicated` in direction, but this is a single uncontrolled before-and-after session, not a trial, and the 87% is reported for the gynecologists after training. verified: true.
- **Gigerenzer and Edwards (2003), "Simple tools for understanding risks: from innumeracy to insight", BMJ.** DOI 10.1136/bmj.327.7417.741. Short practical guide. verified: true.
- **Gøtzsche and Jørgensen (2013), "Screening for breast cancer with mammography", Cochrane Database of Systematic Reviews.** DOI 10.1002/14651858.CD001877.pub5. A systematic review on the benefits and harms of mammography screening, including overdiagnosis; its conclusions are debated by other groups. Abstract numbers: eight eligible randomised trials with 600,000 women aged 39 to 74; the three trials with adequate randomisation showed no significant reduction in breast cancer mortality at 13 years (relative risk 0.90, 95% CI 0.79 to 1.02) while all seven trials combined gave 0.81 (0.74 to 0.87); the authors judge breast cancer mortality an unreliable outcome biased in favour of screening. Their illustration: if screening cuts breast cancer mortality by 15% and overdiagnosis is 30%, then of 2,000 women invited over 10 years one avoids dying of breast cancer and 10 healthy women are treated unnecessarily (abstract read). Status: `disputed`. verified: true.

## Common misconceptions
- "A test that is 90% accurate gives 90% certainty." Accuracy without prevalence says little about what a positive means.
- "Natural frequencies are just a trick." They are a data format with substantial evidence behind them, though the mechanism is debated.
- "Relative risk is wrong." It is correct but misleading if given alone.

## Disagreements and open questions
- Do natural frequencies work because of evolved frequency processing or because of nested-set clarity?
- Do improvements last, or do people forget after training?
- How much do patients value or act on better numbers compared with doctors' recommendations?

## Visual and lab ideas
- **Screening icon array (lab w5).** 1,000 person icons; the learner adjusts prevalence, sensitivity and false-positive rate; positives are highlighted in two colours (true and false). A toggle switches between probability wording and frequency wording.
- **Relative versus absolute risk bar.** A drug cuts risk "20%"; two bars show the same change as 5 versus 4 in 1,000, with a sentence generator.
- **Doctor's quiz.** Give the learner the mammography problem in probability format, then in frequency format, and record each answer.

## Quiz seeds
1. PPV stands for: (a) **positive predictive value, the share of positives who truly have the condition** - correct; (b) prior probability value - wrong; (c) proportion of patients vaccinated - wrong; (d) a type of bias - wrong.
2. With a rare condition, a positive screening test is often wrong because: (a) tests never work - wrong; (b) **the many healthy people generate many false positives** - correct; (c) doctors guess - wrong; (d) sensitivity is zero - wrong.
3. Natural frequencies are: (a) **counts such as 9 of 98 people** - correct; (b) probabilities like 0.09 - wrong; (c) percentages without base rates - wrong; (d) log odds - wrong.
4. A "20% relative risk reduction" could correspond to: (a) 20 in 100 absolute - wrong; (b) **1 in 1,000 absolute** - correct; (c) no change - wrong; (d) 20 in 1,000 absolute - wrong.
5. Written: rewrite the mammography problem in natural frequencies. Model answer: of 1,000 women, 10 have cancer, 9 test positive; of 990 healthy, about 89 test positive; so about 9 of 98 positives have cancer.

## Flashcard seeds
- Prevalence? How common the condition is in the group tested.
- Sensitivity? Share of sick people the test detects.
- False-positive rate? Share of healthy people wrongly flagged.
- PPV? Share of positive results that are true cases.
- Natural frequencies? Counts from a sample that keep the base rate.
- Relative versus absolute risk? Proportional change versus change in actual numbers.
- Why does base rate matter? It determines how many false alarms there are.
- Nested-sets account? Benefits come from showing part-whole structure.

## Go deeper
- Primary paper: Gigerenzer et al. (2007), https://doi.org/10.1111/j.1539-6053.2008.00033.x (also at https://www.stat.berkeley.edu/~aldous/157/Papers/health_stats.pdf, which responded with HTTP 200 in my check).
- Book chapter: Gigerenzer, Calculated Risks / Risk Savvy (books; no free copy known).
- Free lecture: no lecture on risk literacy or natural frequencies was found in library/courses/ (syllabus-gaps.md: "None found"). The Harding Center video page could not be opened by my tools (it timed out), so it is not confirmed.

## Sources
gh1995, mcdowell2017, hoffrage2000, gigerenzer2007, gigerenzer2003, gotzsche2013
