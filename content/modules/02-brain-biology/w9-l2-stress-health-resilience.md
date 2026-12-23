---
title: Stress, health and resilience
minutes: 40
summary: What the evidence says about stress and infection, heart disease and childhood adversity, which features make a stressor harmful, and how far resilience and "stress mindset" findings can be trusted.
---

Imagine volunteering for an unusual experiment. You fill in a questionnaire about how stressed your life has been lately. Then a researcher drips a cold virus into your nose, and you spend the next days in quarantine while they watch to see whether you get ill.

A virus is a virus, you might think. Either it takes hold or it does not. Make a guess.

```check
{"id": "hook", "q": "In an experiment like this, did the volunteers' recent stress make any difference to whether they caught a cold?", "options": ["No: once exposed to the virus, stress made no difference", "Yes: the more stressed people were, the more likely they were to become infected and to develop a cold", "Yes, but the other way round: stressed people got fewer colds"], "answer": 1, "explain": "In Cohen and colleagues' 1991 study, infection rates and clinical colds both rose step by step with psychological stress, even after accounting for things like age, sex, season and existing antibodies."}
```

That experiment is real, and it is one of the cleanest pieces of evidence that stress can reach into the body's defences. But "stress makes you ill" is also one of the most overstated ideas in popular psychology. This lesson is about telling the solid parts from the shaky ones.

## Stress and the immune system

Your **immune system** has many parts. Some respond quickly and generally to any invader (**natural immunity**). Others learn to target a specific invader (**specific immunity**). Within specific immunity, some defences work through cells attacking infected cells (**cellular immunity**) and some through antibodies circulating in the blood (**humoral immunity**).

A meta-analysis by Segerstrom and Miller (2004) pooled more than 300 articles from 30 years of research. The picture depended on how long the stress lasted:

- **Acute stressors** in the laboratory raised some measures of natural immunity and lowered some specific-immunity functions.
- **Brief real-life stressors**, such as exams, suppressed cellular immunity but not humoral immunity.
- **Chronic stressors** suppressed both.

One more finding is worth noticing: people's own reports of how stressed they felt generally did not track the immune changes. Feeling stressed and having a measurably changed immune system are not the same thing.

How might chronic stress do this? One proposed mechanism is **glucocorticoid receptor resistance** (Cohen and colleagues 2012). Cortisol normally helps keep inflammation in check. The idea is that under chronic stress, immune cells become less sensitive to cortisol, so inflammation is less well controlled. This is a hypothesis that has not yet been widely tested.

## The cold experiment

```study
{"who": "Cohen, Tyrrell and Smith", "year": "1991", "title": "Psychological stress and susceptibility to the common cold. New England Journal of Medicine", "method": "Healthy volunteers rated their recent psychological stress. They were then given nasal drops containing one of five respiratory viruses, or salt water, and were quarantined and monitored for infection and cold symptoms.", "sample": "394 volunteers given a virus, plus 26 given salt water.", "result": "Infection rates rose from about 74% to about 90%, and clinical colds from about 27% to about 47%, as stress increased, in a dose-response pattern. The link held after controlling for age, sex, season, antibody levels and other factors.", "status": "mixed", "statusNote": "Related virus-challenge studies by the same group are reported to point the same way, but there is no large independent replication, and this record was not checked in detail for this course.", "href": "https://doi.org/10.1056/NEJM199108293250903"}
```

```viz bars
{"title": "Volunteers given a cold virus (Cohen and colleagues 1991)", "series": ["Lowest stress", "Highest stress"], "groups": [{"label": "Became infected", "values": [74, 90]}, {"label": "Developed a clinical cold", "values": [27, 47]}], "caption": "Approximate percentages at the two ends of the stress scale; the study had several stress levels in between, and the rates rose step by step. Note that most people became infected even at low stress: stress shifted the odds, it did not decide the outcome."}
```

A **dose-response** pattern means more of the cause goes with more of the effect, step by step. It is one of the things that makes a link more believable, because it is harder to explain by a single quirk of the data.

## Stress and the heart

The best-studied form of work stress is **job strain**: a job that combines high demands with low control over how you meet them.

```study
{"who": "Kivimäki and colleagues", "year": "2012", "title": "Job strain as a risk factor for coronary heart disease: a collaborative meta-analysis of individual participant data. Lancet", "method": "Researchers pooled the raw data from 13 European cohort studies, which followed people over time, and compared heart disease in people with and without job strain.", "sample": "197,473 people, 15% of whom reported job strain; 2,358 coronary events.", "result": "Job strain was linked to a modest increase in coronary heart disease risk: hazard ratio 1.23 (95% confidence interval 1.10 to 1.37), adjusted for age and sex. The ratio was 1.43 in studies that had already been published and 1.16 in unpublished ones.", "status": "not-tested", "statusNote": "No replication status is recorded for this analysis; it is itself a pooling of 13 cohorts. The gap between published and unpublished studies is a warning that published results can overstate an effect.", "href": "https://doi.org/10.1016/S0140-6736(12)60994-5"}
```

A **hazard ratio** of 1.23 means that, at any given time, people with job strain had events at about 1.23 times the rate of people without it. That sounds alarming as "23% higher risk". Whether it matters for an individual depends on how common the event is to begin with. Use the visual to turn the ratio into people.

```viz
stress-job-strain-risk
```

The effect is small compared with risk factors such as smoking or high blood pressure. This is also only an association: people in high-strain jobs may differ in other ways too.

```check
{"id": "absolute", "q": "A headline says job strain raises heart disease risk by 23%. What extra piece of information do you most need to judge how much this matters for a typical person?", "options": ["How common heart disease is in the first place", "Whether the study was done in Europe", "How many questions were on the job strain questionnaire"], "answer": 0, "explain": "The baseline rate. A 23% relative increase on a rare event adds only a few cases per thousand people; on a common event it adds many more."}
```

## The social gradient

The **Whitehall II** study followed British civil servants. Health got worse step by step with each lower employment grade, even though every person in the study had a job and access to health care. Lower control at work and other social factors are among the proposed explanations. This step-by-step pattern by social position is called a **social gradient** in health.

## Early adversity

```study
{"who": "Felitti and colleagues", "year": "1998", "title": "Relationship of childhood abuse and household dysfunction to many of the leading causes of death in adults: the Adverse Childhood Experiences (ACE) study. American Journal of Preventive Medicine", "method": "Adults at a large health care organisation (Kaiser Permanente) were mailed a questionnaire asking about seven categories of adverse childhood experience, such as abuse and household dysfunction. Answers were linked to their adult health.", "sample": "13,494 adults were mailed the questionnaire; 9,508 (70.5%) responded.", "result": "A graded relationship: the more categories of adversity, the higher the adult risk. People reporting four or more categories had a 4- to 12-fold higher risk of alcoholism, drug abuse, depression and suicide attempts.", "status": "not-tested", "statusNote": "No replication status is recorded here. The design is retrospective and self-reported: adults remembering their childhood. That makes the link clear but the strength of the causal effect uncertain.", "href": "https://doi.org/10.1016/S0749-3797(98)00017-8"}
```

An **adverse childhood experience (ACE)** is a category of hardship in childhood, such as abuse or household dysfunction. The ACE study is hugely influential, but notice its design. It is **retrospective** (people looking back) and based on **self-report**. Memory is imperfect, and childhood adversity often comes bundled with poverty and other disadvantages, so it is hard to say how much of the adult risk the adversity itself causes.

```myth
Myth: Stress alone causes illness.
Fact: Stress is one contributor among several, and the effects found in good studies are modest. In the cold experiment, most low-stress people still became infected.
```

## What makes a stressor harmful

Across this research, some features keep coming up. A stressor tends to be worse when there is:

- **no control** over it,
- **unpredictability**, so you cannot prepare,
- **no outlet** for the frustration,
- **little social support**,
- and **social-evaluative threat**, being judged by others (lesson 9.1).

Early research tried to measure stress by counting life events. Holmes and Rahe's 1967 **Social Readjustment Rating Scale** ranked life changes by how stressful they were judged to be. Its correlations with illness were modest, and it ignores **appraisal**: how a person interprets the event. The stress researcher Lazarus argued that stress arises when a person judges that the demands on them exceed their resources. In some laboratory studies, seeing a demand as a **challenge** rather than a **threat** goes with better performance.

## Can your beliefs about stress change its effects?

This is where the evidence gets thinner, and the headlines louder.

```study
{"who": "Crum, Salovey and Achor", "year": "2013", "title": "Rethinking stress: the role of mindsets in determining the stress response. Journal of Personality and Social Psychology", "method": "Three studies: one developed a measure of stress mindset (whether you see stress as enhancing or debilitating), one tried to shift mindset with short films, and one linked mindset to cortisol and behaviour under stress.", "sample": "Three studies; sample sizes are not given here.", "result": "Short films shifted stress mindset. A stress-is-enhancing mindset was associated with moderate cortisol reactivity and a greater desire for feedback under stress.", "status": "not-tested", "statusNote": "How reliably these effects replicate could not be confirmed for this course. Treat them as interesting but unsettled.", "href": "https://doi.org/10.1037/a0031201"}
```

A related survey (Keller and colleagues 2012) linked the 1998 US National Health Interview Survey (28,753 adults) to deaths up to 2006. People who reported a lot of stress *and* believed it affected their health a lot had a 43% higher risk of premature death (hazard ratio 1.43, 95% confidence interval 1.2 to 1.7). This is often retold as "believing stress is harmful kills you". But it is correlational. People who say stress is harming their health may simply be people whose health is already being harmed.

```myth
Myth: Thinking positively about stress removes its effects.
Fact: The evidence for mindset interventions is limited. A few studies are promising, but the survey data are correlational and the experiments are not well established.
```

## Resilience

**Resilience** means keeping, or getting back to, healthy functioning after adversity. Bonanno argued that it is the common outcome, not the rare one: most people who go through loss or trauma show stable healthy functioning rather than lasting distress.

```myth
Myth: Resilience is rare, and most people are damaged for years by loss or trauma.
Fact: Bonanno's work argues that most people recover and function well after loss. Lasting distress happens, but it is not the typical path.
```

Seery and colleagues (2010) went further. In a national sample followed over several years, people with *some* lifetime adversity reported lower distress and higher life satisfaction than people with none or with a lot. This is a **U-shaped** relationship. It is correlational, and it has been questioned.

```myth
Myth: Whatever doesn't kill you makes you stronger.
Fact: Even the Seery study, whose title borrows this saying, found that people with a lot of adversity did worse than people with some. Severe or chronic adversity usually harms.
```

## What helps

Exercise, sleep, social support, a sense of control, and psychological approaches such as CBT-based stress management (covered in module 9) all have reasonable support, though how much they help varies from person to person. This lesson is educational, not personal health advice.

The overall picture is consistent. Stress gets under the skin through real biological routes, and the links with infection, heart disease and early adversity are real. But the effects are modest, they mix with many other causes, and the most uplifting claims, about mindsets and adversity making you stronger, rest on the thinnest evidence.

```note What researchers still argue about
**How causal is it?** How strong is the causal effect of psychological stress on physical disease, once you account for everything that travels with stress, such as poverty, smoking and sleep?

**The U-shape.** Is the finding that some adversity beats none real, or a quirk of one data set?

**Stress mindset.** How reliable are the mindset effects, and do brief interventions change health outcomes at all?
```
