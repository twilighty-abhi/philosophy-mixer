---
title: "Health psychology I: stress, behaviour and illness"
minutes: 40
summary: Does stress make you more likely to catch a cold, and does loneliness shorten life? This lesson covers the biopsychosocial model, what stress does to the immune system, a famous experiment with cold viruses, and the evidence linking social relationships to survival, along with why that evidence is harder to interpret than headlines suggest.
---

Imagine volunteering for an unusual experiment. You fill in a questionnaire about how stressed your life is. Then a researcher drips a measured dose of a cold virus into your nose, and you spend the next days in quarantine while staff check whether you get infected and whether you develop a cold.

This experiment was really run, with 394 volunteers. Make a guess before you read on.

```check
{"id": "hook", "q": "In that experiment, how did the volunteers' stress scores relate to whether they caught a cold?", "options": ["No relationship: a virus is a virus", "The more stressed people were, the more often they became infected and developed colds", "Stressed people caught fewer colds, because stress hormones fight infection"], "answer": 1, "explain": "Rates of infection and of clinical colds rose step by step with stress. The rise was steady, not huge, and it is one of the clearest designs linking stress to illness. Details below."}
```

This lesson describes what studies found. It is educational and is not medical advice. Every finding is a group average, and none of it can tell you what will happen to any one person.

## Putting the mind back into medicine

It is easy to think of illness as purely a matter of the body: a germ, a broken part, a faulty chemical. In 1977 Engel argued that medicine must consider the psychological and social sides of illness alongside the biology, and applied a new term to that view.

The **biopsychosocial model** says that health and illness depend on biological, psychological and social factors acting together. Biology covers things like genes, viruses and immune cells. Psychology covers thoughts, feelings and stress. Social factors cover relationships, work and income.

Explore the three parts and where they overlap. Each region holds an example from later in this lesson.

```viz
biopsychosocial-diagram
```

The model is popular, but it has critics. A 2012 review of 62 publications looked at how it is used in mental health care and concluded that it is "not yet a model of mental health practice", because it lacks practical tools that tell clinicians what to measure or do.

```myth
Myth: The biopsychosocial model explains why people get ill.
Fact: It is a framework that tells you where to look, not a theory that makes testable predictions on its own. Its critics say it still lacks the practical tools to guide care.
```

## Stress and the immune system

Your **immune system** is the body's defence against infection. Researchers divide it roughly into **natural immunity**, a fast general response, and **specific immunity**, which targets particular invaders. Specific immunity includes **cellular immunity** (cells that attack infected cells) and **humoral immunity** (antibodies carried in the blood).

```study
{"who": "Segerstrom and Miller", "year": "2004", "title": "Psychological stress and the human immune system: a meta-analytic study of 30 years of inquiry. Psychological Bulletin, 130(4)", "method": "A meta-analysis pooling studies that measured immune function in people under different kinds of stress.", "sample": "More than 300 studies.", "result": "Stressors lasting minutes were linked to a rise in some natural-immunity measures and a fall in some specific-immunity functions. Brief real-life stressors such as exams tended to suppress cellular immunity while sparing humoral immunity. Chronic stressors were linked to suppression of both. People's own reports of how stressed they felt generally did not track immune changes.", "status": "not-tested", "statusNote": "No replication status is recorded for this meta-analysis. It is itself a summary of many studies, which makes its broad pattern more trustworthy than any single result.", "href": "https://doi.org/10.1037/0033-2909.130.4.601"}
```

So "stress weakens your immune system" is too simple. The effect depends on how long the stress lasts and what kind it is. The authors described the rise during stress lasting minutes as potentially adaptive, meaning it may be useful to the body. Long-running stress is the pattern linked to broad suppression.

The last finding matters for research. If how stressed people *say* they feel does not track their immune changes, then studies relying only on questionnaires will miss part of the picture.

```myth
Myth: Stress always weakens your immune system.
Fact: Stress lasting minutes was linked to a rise in some immune measures. Suppression of both main branches of specific immunity was linked to chronic stress.
```

## The common-cold experiment

Most stress research can only observe people. The cold study did something stronger: it controlled the exposure to the virus.

```study
{"who": "Cohen, Tyrrell and Smith", "year": "1991", "title": "Psychological stress and susceptibility to the common cold. New England Journal of Medicine, 325", "method": "Healthy volunteers completed stress questionnaires, were given nasal drops containing one of five respiratory viruses, then were quarantined and monitored for infection and for clinical colds.", "sample": "394 healthy people given a virus, plus 26 given harmless salt-water drops as controls.", "result": "Rates of infection and of clinical colds rose in a dose-response way with psychological stress. Infection ranged from about 74% to 90%, and clinical colds from about 27% to 47%, across stress levels. Age, sex, education, allergies, weight, season and housing did not explain the link.", "status": "not-tested", "statusNote": "No replication record was read for this study. The wider stress and immunity literature, such as the Segerstrom and Miller meta-analysis, supports a modest link between stress and immune function.", "href": "https://doi.org/10.1056/nejm199108293250903"}
```

A **dose-response** pattern means that more of the cause goes with more of the effect, step by step. It is one of the signs researchers look for when judging whether a link is real.

```viz bars
{"title": "Common-cold study: outcomes at the lowest and highest stress levels (Cohen, Tyrrell and Smith 1991)", "series": ["Lowest stress", "Highest stress"], "groups": [{"label": "Became infected", "values": [74, 90]}, {"label": "Developed a clinical cold", "values": [27, 47]}], "caption": "Approximate figures: the ends of the reported ranges across stress levels. Most people exposed to the virus became infected whatever their stress, but the more stressed were more likely to become infected and to develop a cold."}
```

The design has a clear strength: everyone was exposed to the virus in the same controlled way, so differences in exposure cannot explain the result. It also has limits. Stress was measured by questionnaire beforehand, not assigned, so something else about stressed people could still be at work. And the outcome was a cold, not a serious illness.

## Stress at work and the heart

Larger studies of serious disease have to follow people over years. A **cohort study** recruits a group of people, measures them, and waits to see who becomes ill.

**Job strain** means a job that combines high demands with little control. A pooled analysis of 13 European cohorts, with 197,473 people and 2,358 coronary events, found a **hazard ratio** of 1.23 (95% confidence interval 1.10 to 1.37) for coronary heart disease after adjusting for sex and age. A hazard ratio of 1.23 means the rate of events was about 23% higher in the strained group.

Two details in that study are worth noticing. The link was stronger in published studies (1.43) than in unpublished ones (1.16), a sign of **publication bias**: striking results are more likely to reach print. And the link stayed similar when events in the first years were excluded, which makes it less likely that people already ill were simply reporting more strain. A separate meta-analysis of 14 cohorts (232,767 people) found a relative risk of 1.26 for high-strain jobs. These are modest effects.

## Social relationships and how long people live

```study
{"who": "Holt-Lunstad, Smith and Layton", "year": "2010", "title": "Social relationships and mortality risk: a meta-analytic review. PLoS Medicine", "method": "A meta-analysis of observational studies that measured people's social relationships and followed them to see who died.", "sample": "148 studies with 308,849 participants.", "result": "People with stronger social relationships had about 50% greater odds of survival (odds ratio 1.50, 95% CI 1.42 to 1.59). The association was consistent across age, sex, initial health status and length of follow-up.", "status": "not-tested", "statusNote": "No replication status is recorded. A 2015 follow-up meta-analysis by the same lead author found associations in the same direction for isolation, loneliness and living alone. All the data are observational, so the link is not proof of cause.", "href": "https://doi.org/10.1371/journal.pmed.1000316"}
```

An **odds ratio** compares the odds of an outcome in two groups. A value of 1 means no difference. The 2015 follow-up reported odds ratios for death of 1.29 for social isolation, 1.26 for loneliness and 1.32 for living alone, with no difference between objective measures (such as living alone) and subjective ones (such as feeling lonely). The authors compare these effects to well-established risk factors.

Here are the ratios from this lesson side by side. Then use the buttons to see what happened to the largest heart-attack cohort in a 2026 review once the analysis was fully adjusted.

```viz
social-health-risk-ratios
```

That last row is the key lesson about this kind of evidence. In the basic analysis, the cohort showed a 43% excess risk of heart attack. After full adjustment the excess shrank by about 84% and was no longer statistically significant. Once other differences between people were taken into account, most of the link was gone. Differences in health, income and behaviour can produce exactly this pattern. A hidden common cause of this kind is called a **confound**.

There is a second problem, **reverse causation**: illness can cause isolation, because sick people go out less and lose contact. Observational studies struggle to rule this out.

```check
{"id": "causal", "q": "A meta-analysis of observational studies finds lonely people are more likely to die during follow-up. Which is the best reason to be cautious about saying loneliness causes earlier death?", "options": ["The samples were too small to detect anything", "Poor health, low income or other factors could cause both loneliness and earlier death, and illness itself can cause isolation", "Odds ratios cannot be calculated for death"], "answer": 1, "explain": "Confounding and reverse causation. In one large cohort, full adjustment shrank the excess heart-attack risk by about 84%, to non-significance."}
```

```myth
Myth: Loneliness is as deadly as smoking 15 cigarettes a day.
Fact: None of the sources behind this lesson gives that figure. They describe the effects as comparable with well-established risk factors, and adjusted effects can shrink a great deal.
```

## Loneliness is not the same as isolation

**Social isolation** is the objective lack of social ties. **Loneliness** is the felt gap between the relationships you want and the ones you have. A person can be isolated without feeling lonely, or lonely while surrounded by people.

They may also work through different routes in the body. A 2026 scoping review of 73 studies linked isolation with the inflammatory markers CRP and fibrinogen, and loneliness with another marker, IL-6. Inflammatory or metabolic markers accounted for only about 5 to 19% of the link with health outcomes. This is early-stage evidence.

## Can loneliness be reduced?

Some trials suggest it can, a little. A 2026 meta-analysis of nine randomised trials with 1,085 older adults found that arts-based and creative activities gave a modest reduction in loneliness (Hedges' g = -0.39, 95% CI -0.57 to -0.21; the minus sign means loneliness went down). A 2026 meta-analysis in adult cancer survivors found a moderate effect (standardised mean difference 0.46), but the results varied a lot between studies and many studies were at high risk of bias.

None of these sources shows that reducing loneliness makes people live longer. That question is still open.

## Putting it together

The biopsychosocial model tells you to look at body, mind and social world together. The studies show why. Stress is linked to immune changes, but the pattern depends on duration. In the cold experiment, stress went with more infections when exposure was controlled. Work strain and weak social ties go with worse health, at modest sizes. But most of this evidence is observational, so ask of every claim: what else differs between these groups, and could the illness have come first?

```note What researchers still argue about
**How much is causal.** How much of the link between social relationships and death is caused by the relationships themselves, rather than by health, income or behaviour.

**Do interventions change health?** Whether reducing loneliness improves health or survival, not just loneliness scores.

**The model itself.** Whether the biopsychosocial model should be sharpened into something testable or replaced.

**Measuring stress.** How to measure stress without relying on self-report, given that self-reported stress did not track immune changes in the 2004 meta-analysis.
```
