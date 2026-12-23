---
title: "Types, tests and what to trust: MBTI, attachment styles and self-knowledge"
minutes: 45
summary: Why most personality researchers are sceptical of four-letter type tests but take the Big Five seriously, three questions to ask of any test, why vague descriptions feel so accurate, and how the whole module fits together.
---

Millions of people know their four-letter type, and many employers use it. Yet most personality researchers treat it with scepticism, while taking the Big Five seriously.

What do researchers see that popular culture does not? Start with a prediction.

```check
{"id": "hook", "q": "If people really came in two kinds, introverts and extraverts, what shape would you expect scores on an introversion-extraversion scale to have?", "options": ["One hump in the middle, with most people there", "Two humps, one for each type, with few people in between", "A flat line: every score equally common"], "answer": 1, "explain": "Two humps. A true type theory predicts two clusters. Trait theories predict one hump in the middle, and that is what careful analyses of type-test scores find."}
```

## Types versus traits

A **type** theory sorts people into categories: you are an introvert *or* an extravert, with nothing between. A **trait** theory places people on a continuum, a line from one end to the other.

The difference matters because of where most people are. On most traits, most people score near the middle. If you force a split at the midpoint, you create many people who sit just either side of the line. Two people whose scores are almost identical get opposite labels, while two people at very different points on the same side get the same one.

## The MBTI

The **Myers-Briggs Type Indicator (MBTI)** was built by Isabel Myers and Katharine Briggs from Carl Jung's ideas about psychological types. It sorts people on four either-or scales, extraversion or introversion (E/I), sensing or intuition (S/N), thinking or feeling (T/F), and judging or perceiving (J/P), giving 16 types.

A major review of its usefulness reached a blunt verdict.

```study
{"who": "Pittenger", "year": "1993", "title": "The utility of the Myers-Briggs Type Indicator. Review of Educational Research", "method": "A review of the evidence on the MBTI's reliability and validity.", "sample": "Not applicable: a review of published studies.", "result": "The literature gave little support for the instrument's underlying assumptions or for its claimed practical usefulness.", "status": "not-tested", "statusNote": "A review, so replication does not apply in the usual way. Later work is mixed: some finds acceptable retest reliability in student samples, while studies of score distributions do not support the type idea. The course read this conclusion through a catalogue record of the abstract.", "href": "https://doi.org/10.3102/00346543063004467"}
```

### Are there really types?

The test of a type theory is whether scores bunch into two groups.

```study
{"who": "McCrae and Costa", "year": "1989", "title": "Reinterpreting the Myers-Briggs Type Indicator from the perspective of the five-factor model of personality. Journal of Personality", "method": "Compared MBTI scores with a Big Five questionnaire, using people's own reports and ratings by peers.", "sample": "267 men and 201 women aged 19 to 93.", "result": "No support for the idea that the MBTI measures truly either-or preferences or distinct types. It measures four relatively independent dimensions, and those four indices tap aspects of four of the five Big Five dimensions.", "status": "not-tested", "statusNote": "No direct replication was read, but the conclusion is consistent with Bess and Harvey's (2002) analysis of about 12,000 people.", "href": "https://doi.org/10.1111/j.1467-6494.1989.tb00759.x"}
```

Bess and Harvey (2002) looked at the scores of about 12,000 people. Earlier reports had claimed two-humped, **bimodal** score distributions, which would support types. Bess and Harvey showed those humps were an artefact of a default setting in the scoring software. Properly scored, the distributions were strongly centre-weighted: one hump, most people in the middle.

Which Big Five trait do the four MBTI scales leave out? It is commonly said to be emotional stability (neuroticism), with the other four lining up roughly as E/I with extraversion, S/N with openness, T/F with agreeableness and J/P with conscientiousness. The summary of McCrae and Costa's paper that the course read does not name the missing dimension, so treat the exact mapping as a common claim, not a checked one.

```myth
Myth: Introverts and extraverts are two different kinds of people.
Fact: Scores form one hump with most people near the middle. Introversion-extraversion is a dimension; "introvert" and "extravert" are labels for its ends.
```

### Why the letters can change

How consistent are MBTI scores? A 2017 systematic review by Randall and colleagues pooled three retest studies with 314 university students. The **test-retest correlations** of the underlying scores were .76 for E-I, .75 for S-N, .61 for T-F and .78 for J-P. The authors called these satisfactory except for T-F, and warned that every sample was university students.

You will often read that a large share of people get a different type when they retake the test. The course did not find that figure in any source it checked, so it is not stated here as a finding. But you can see why it is plausible. Try the model.

```viz
personality-type-retest-flips
```

Notice which dots turn red: the ones near the cut-off. Their scores hardly changed, but the label flipped. A correlation of .61 or even .78 still lets many people near the middle cross the line. The model's numbers are not measurements, but the mechanism is simple arithmetic: with most people near the middle, a hard cut-off makes labels fragile.

A fair judgement, and it is a judgement rather than a checked finding, is that the MBTI can be a conversation starter, but the evidence reviewed here does not support using it for hiring or diagnosis.

## Three questions for any test

You can judge any personality test, including ones you meet online, with three questions.

1. **Reliability.** Does it give consistent results? The same person should get a similar score on different days, and the items meant to measure one thing should agree with each other.
2. **Validity.** Does it measure what it claims to measure? And does it predict something useful, beyond what you already know?
3. **Norms.** Compared with whom is your score worked out? Is that group appropriate for you? Your 70th percentile among university students may not be your 70th percentile among everyone.

Measured against these, the Big Five (and HEXACO) have much more evidence than type tests: a structure that kept reappearing across languages and cultures, and links to life outcomes that mostly survived careful replication (week 5). Their limits remain: they rely on self-report, their effects are small to moderate, and five traits are not a whole person.

```check
{"id": "criteria", "q": "A quiz gives you the same result every time you take it, but its scores do not predict anything about how you behave. Which quality does it have, and which does it lack?", "options": ["It is valid but not reliable", "It is reliable but not shown to be valid", "It is both reliable and valid"], "answer": 1, "explain": "Consistent results show reliability. Measuring the claimed quality and predicting something useful is validity, and consistency alone does not prove it."}
```

## Why labels feel so right

If type tests are weak, why do so many people find their results uncannily accurate?

Part of the answer is the **Barnum effect**: the tendency to accept vague, general statements as accurate descriptions of yourself. The classic demonstration is Forer's 1949 paper, titled "The fallacy of personal validation: a classroom demonstration of gullibility". Try a version of it.

```viz
personality-barnum-profile-demo
```

The lesson is uncomfortable but important: feeling that a description fits you is not evidence that the test works. Satisfaction is cheap. Reliability and validity are what count.

```myth
Myth: If a personality description feels accurate, the test must be valid.
Fact: Vague, flattering statements feel accurate to almost everyone. Only evidence of reliability and validity shows that a test measures something real.
```

## Attachment styles: another label to hold loosely

Adult **attachment styles**, which describe how people approach close relationships, are a popular piece of self-knowledge. In research they are usually measured by questionnaire as two dimensions, **anxiety** (worry about being rejected or abandoned) and **avoidance** (discomfort with closeness), not as fixed categories.

A review of long-term research by Fraley and Roisman (2019) drew several lessons. Adult attachment styles have only weak and inconsistent links with early caregiving. They are more changeable in childhood and adolescence than in adulthood. And early experiences do not determine adult outcomes. So "your attachment style came from your mother" is far too simple, as you saw in week 2.

```myth
Myth: Your attachment style is a fixed label set in infancy.
Fact: Adult styles are usually measured as dimensions, their links to early caregiving are weak and inconsistent, and early experience does not determine adult outcomes.
```

## Putting the module together

Here is the story of the last six weeks in one place.

- Personality begins as **temperament**, visible early and partly inherited (week 4).
- **Genes** account for about 40% of the differences in personality between people. The shared family home contributes little; experiences unique to each person contribute more (week 5).
- **Situations** matter alongside traits, and averages over time reveal stable differences that single moments hide (week 5).
- Traits are **moderately stable** and become more stable with age, yet people **mature** on average, and can change with life roles, therapy and sustained effort (week 6).
- Development unfolds inside **culture**, and many textbook findings come from Western, educated, industrialised, rich and democratic samples (weeks 2 to 4).

When you meet a new claim about personality, ask: Is it about a type or a continuum? Is the test reliable and valid, and against what norms? How big is the effect? Has it been replicated? Who was studied? And does the claim sound more certain than the evidence allows?

One last point on self-knowledge. Your own ratings capture how you see yourself. Ratings from people who know you well often add information that self-reports miss, which module 12 returns to.

```note What researchers still argue about
**Can type-like profiles ever be useful?** Some research finds replicable clusters of Big Five scores, but whether they add anything over the dimensions is debated.

**Ethics of testing.** How organisations should use personality tests, if at all, is contested.

**Self versus others.** How much self-ratings and others' ratings diverge, and whose view is more accurate, is still studied.

**Traits, goals and stories.** How best to combine traits with the goals and life stories that make a person distinctive remains open.
```
