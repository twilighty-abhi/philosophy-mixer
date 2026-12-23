---
module: 13
week: 2
lesson: 4
title: Health psychology II - changing health behaviour
objectives:
  - Explain the intention-behaviour gap and why adherence is hard.
  - Evaluate the evidence for the theory of planned behaviour and implementation intentions.
  - Summarise what meta-analyses show for smoking, exercise and diet interventions.
---

Educational note: research summary, not medical advice. Talk to a clinician before stopping or starting any treatment.

## Hook
Almost everyone knows they should exercise more, eat better and not smoke. Knowing is not doing. What does research say actually moves behaviour, and which famous models turn out to explain less than their popularity suggests?

## Core ideas
1. **Adherence is low.** The opening of a Cochrane review on medication adherence states that people prescribed self-administered medications typically take only about half their prescribed doses. The review (Nieuwlaat 2014) covered 182 RCTs; studies were so heterogeneous that no meta-analysis was done, most had high risk of bias, and only 17 had the lowest risk of bias. Of those 17, which tended to be complex multi-component interventions with tailored ongoing support, only five improved both adherence and clinical outcomes, and even the most effective interventions did not lead to large improvements. Plain reading: adherence is hard to improve, and simple fixes rarely work.
2. **Models of health behaviour.** The Theory of Planned Behaviour (TPB) says behaviour follows intention, which follows attitudes, subjective norms and perceived behavioural control (PBC). A meta-analysis of 185 independent studies (Armitage and Conner 2001) found the TPB accounted for 27% of the variance in behaviour and 39% in intention; the share was larger when behaviour was self-reported (R2 .31) than objectively observed (.21), and subjective norm was a weak predictor. A prospective meta-analysis of health behaviours (McEachan 2011) exists but I could not read its abstract, so no numbers. So the TPB explains a modest share, and measurement method inflates it.
3. **The intention-behaviour gap.** A meta-analysis of 47 experimental tests (Webb and Sheeran 2006) found that a medium-to-large change in intention (d = 0.66) produced only a small-to-medium change in behaviour (d = 0.36). That is causal evidence that intentions matter but leak. A 2026 study of 228 young adults with 20,491 hourly observations found within-person intention predicted subsequent accelerometer-measured activity, with self-regulation moderating how strongly (details truncated in the abstract).
4. **Implementation intentions (if-then plans).** The replication-status record for this finding (library/replication/replication-status.json, `implementation-intentions`, status replicated) reports a medium-to-large effect, d = .65 across 94 tests in Gollwitzer and Sheeran (2006); I did not re-read that abstract myself and the record notes effects are smaller in real-world health settings. A 2026 meta-analysis in children (42 studies, N = 12,957) found a small-to-medium effect (Hedges' g = 0.31, 95% CI 0.21-0.41) with high heterogeneity, stronger for younger children. See module 5 week 5.
5. **Smoking.** Cochrane nicotine replacement therapy review: 133 studies with 64,640 participants gave a risk ratio for abstinence of 1.55 (95% CI 1.49-1.61) versus control, rated high quality; patch RR 1.64, gum 1.49. A Cochrane network meta-analysis of 267 studies (101,804 participants) found nicotine replacement and bupropion both about OR 1.8 versus placebo (1.84 and 1.82), varenicline OR 2.88, varenicline better than single NRT (OR 1.57) and bupropion (OR 1.59) but not better than combination NRT (OR 1.06). The authors conclude these drugs improve quitting chances and none has adverse events that would mitigate use. These are drug results; I did not read a Cochrane abstract on behavioural support or on stage-of-change (transtheoretical) interventions, so I make no claim on them.
6. **Exercise.** A 2026 meta-analysis of 17 RCTs of community group walking found higher overall physical activity (g = 0.39, 95% CI 0.16-0.61; 7 studies) but an uncertain effect on depressive symptoms (g = 0.18, CI -0.11 to 0.47). A 2026 meta-analysis in people with knee or hip osteoarthritis (12 studies, 1,162 participants) found little to no difference in device-measured total activity from combined behaviour-change and exercise interventions, with low to very low certainty. Takeaway: modest, setting-dependent effects.
7. **Diet and weight.** A 2026 meta-analysis of 65 RCTs (about 10,000 adults with overweight, at least 6 months follow-up) found behavioural interventions gave a mean total weight loss effect of g = -0.19 (about 3.25 kg more than controls) but no significant effect on weight maintenance after initial loss, and neither number of behaviour-change techniques nor intervention type moderated results. Keeping weight off is the unsolved part.
8. **Reading the pattern.** Across smoking drugs (large, high quality), implementation intentions (moderate), exercise and diet programmes (small and fragile) and adherence (weak), the best-supported effects are from pharmacological or tightly structured interventions; theory-driven education alone does little.

## Key studies
- Nieuwlaat et al. 2014, Cochrane. DOI 10.1002/14651858.CD000011.pub4. Verified true (abstract read).
- Armitage and Conner 2001, Br J Soc Psychol. DOI 10.1348/014466601164939. Verified true.
- Webb and Sheeran 2006, Psychol Bull. DOI 10.1037/0033-2909.132.2.249. Verified true.
- Gollwitzer and Sheeran 2006. DOI 10.1016/S0065-2601(06)38002-1. Replication status `replicated` from the repo record; verified false in my sources file because I did not read the abstract myself.
- Hartmann-Boyce et al. 2018, Cochrane NRT. DOI 10.1002/14651858.CD000146.pub5; Cochrane network meta-analysis, DOI 10.1002/14651858.CD009329.pub2; Theodoulou 2023, DOI 10.1002/14651858.CD013308.pub2 (abstract partly read). Verified true.
- Breitwieser and Reinelt 2026, DOI 10.1111/bjop.70065; Liu and Zhang 2026, DOI 10.3389/fpubh.2026.1958790; Meiring 2026, DOI 10.1155/jare/5852133; Preuhs 2026, DOI 10.1111/obr.70195; Samuelson 2026, DOI 10.3389/fdgth.2026.1924099. New; lightly scrutinised. Verified true.

## Common misconceptions
- "Motivation is enough." Intentions change behaviour only partly (d = 0.66 to 0.36).
- "Willpower failures are personal failings." Adherence trials show even intensive support yields small gains.
- "Scare tactics work." A 2021 experiment on fear appeals found no significant differences between message versions on intention (a single online study; not a verdict).
- "Diets work once you lose the weight." Maintenance showed no significant effect in the meta-analysis.

## Disagreements and open questions
- Whether the TPB should be retired (a commentary exists, titled "Time to retire the theory of planned behaviour?"; I could not read it) or refined.
- How to move from intentions to habits (see module 5 week 5).
- How to keep weight and activity changes going beyond the trial period.
- Behavioural support for smoking: not read here.

## Visual and lab ideas
- Leaky pipeline diagram: 100 people intend, show how many act using d = 0.66 to 0.36 as a conceptual illustration (not a literal percentage).
- If-then planner (shared with module 5 lab): write a plan, simulate cues.
- Forest plot of quitting odds ratios: NRT, bupropion, varenicline with credible intervals.

## Quiz seeds
1. The Cochrane adherence review concluded (a) simple reminders solve adherence (b) even the best interventions did not produce large improvements - correct (c) all trials were low risk (d) meta-analysis showed OR 3. Abstract states high heterogeneity and no large improvements.
2. TPB variance explained in behaviour was about (a) 27% - correct (b) 90% (c) 5% (d) 60%. From the 185-study meta-analysis.
3. Changing intention by d = 0.66 changed behaviour by (a) d = 0.66 (b) d = 0.36 - correct (c) 0 (d) 1.0. Webb and Sheeran.
4. Varenicline compared with combination NRT (a) clearly better (b) not clearly better (OR 1.06) - correct (c) worse (d) untested. Network meta-analysis.
5. Written: why might weight-loss programmes succeed at loss but fail at maintenance?

## Flashcard seeds
- What does TPB predict behaviour from? Intention, itself shaped by attitude, norms and perceived control.
- Variance in behaviour explained by TPB? 27%.
- Intention-behaviour gap numbers? d = 0.66 intention change gives d = 0.36 behaviour change.
- NRT RR for abstinence? 1.55.
- Varenicline OR versus placebo? 2.88.
- What is an implementation intention? An if-then plan linking a cue to an action.
- Group walking effect on activity? g = 0.39.
- Share of people who take medication as prescribed on average (Cochrane opening)? About half the prescribed doses.

## Go deeper
- Paper: Webb and Sheeran 2006, DOI 10.1037/0033-2909.132.2.249.
- Book chapter: OpenStax Psychology 2e, "Stress, Lifestyle, and Health" (chapter title not verified).
- Lecture: no specific free lecture on health behaviour change was found in library/courses; Coursera "Learning How to Learn" and "The Science of Well-Being" touch habits (see those course files). Be plain: none dedicated.

## Sources
nieuwlaat2014, armitage2001, mceachan2011-unread, webb2006, gollwitzer2006, hartmannboyce2018, cochrane-nma-smoking, theodoulou2023, breitwieser2026, liu2026walking, meiring2026, preuhs2026, samuelson2026, moussaoui2021, ogden2015-unread
