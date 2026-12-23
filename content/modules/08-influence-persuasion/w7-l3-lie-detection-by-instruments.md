---
title: Lie detection by instruments and methods
minutes: 40
summary: Polygraphs, cognitive-load interviews, microexpressions and brain scans each promise to beat human judgement. This lesson weighs the evidence for each, and shows why a test can be better than chance and still unfit for screening.
---

The last lesson ended badly for human judgement: people tell lies from truths at about 54%, barely above a coin toss. So perhaps a machine can do better. Perhaps a method, or a trained eye for tiny facial flickers, can find what ordinary observers miss.

Start with a puzzle that has nothing to do with psychology and everything to do with arithmetic.

```check
{"id": "hook", "q": "Suppose a lie detector catches 90% of liars and clears 90% of honest people. A company uses it on 1,000 staff, and 10 of them are really lying. Of the people it flags as liars, roughly how many are actually honest?", "options": ["About 1 in 10", "About half", "More than 9 in 10"], "answer": 2, "explain": "It flags 9 of the 10 liars, but also 10% of the 990 honest staff, which is 99 people. So 99 of the 108 people flagged, more than 9 in 10, did nothing wrong. Even a very good test produces mostly false alarms when the thing it looks for is rare."}
```

Keep that answer in mind. It matters more than any detail of how the machines work.

## What a polygraph measures

A **polygraph** records the body's arousal while a person answers questions: heart rate, breathing and **skin conductance** (how well the skin carries a tiny electrical current, which rises with sweating).

Notice what is missing from that list: lies. A polygraph does not detect lying. It detects arousal, and arousal has many causes. One of them is the fear of being falsely accused. The whole method rests on a theory that lying produces a distinctive kind of arousal.

The most common format is the **comparison question technique**. The examiner asks **relevant questions** about the crime ("Did you take the money?") and **comparison questions** about general misdeeds ("Have you ever lied to get out of trouble?"). A stronger reaction to the relevant questions is read as deception.

Critics point to a flaw in that logic. An innocent person may react more strongly to the relevant questions simply because those are the ones with stakes attached. Being wrongly suspected of a crime is frightening.

```myth
Myth: A polygraph detects lies.
Fact: It records arousal. Arousal goes up for many reasons, including fear of being disbelieved. Accuracy is above chance, but the error rates are unknown and substantial.
```

## What the scientific review found

In 2003 the US National Research Council, part of the National Academies, reviewed the evidence.

```study
{"who": "National Research Council", "year": "2003", "title": "The Polygraph and Lie Detection. National Academies Press", "method": "An expert committee reviewed the scientific research on polygraph testing.", "sample": "57 laboratory-style studies.", "result": "For questions about a specific incident, polygraph tests separated lying from truth-telling well above chance but well below perfection. The research was of low quality, and accuracy in real use was almost certainly lower than in the studies. Evidence on screening employees and job applicants was extremely limited, and screening accuracy should be lower still.", "status": "not-tested", "statusNote": "A committee review, not an experiment. Iacono and Ben-Shakhar (2019) reviewed the later research and concluded the main conclusions still stand. The findings here come from descriptions of the executive summary, because the report site blocks automated access.", "href": "https://www.nationalacademies.org/read/10420"}
```

Iacono and Ben-Shakhar's 2019 update also concluded that claims of 90% accuracy or better for the comparison question technique are unfounded. Polygraph proponents disagree.

Now go back to the hook. In that puzzle the test was 90% accurate, which reviewers say is better than the evidence supports, and still most of the people it flagged were innocent. Try different settings below.

```viz
polygraph-base-rate
```

Any test like this can go wrong in two ways. A **false positive** is an honest person flagged as a liar. A **false negative** is a liar who is cleared. A test's accuracy figures tell you how often each error happens within each group. They do not, on their own, tell you how many of the people flagged are guilty.

That depends on the **base rate**: how common the thing you are looking for is in the group you test. Compare two of the presets above, using the same hypothetical test that catches 80% of liars and clears 80% of honest people.

- **One crime, half the suspects lying.** Out of 1,000, the test flags 400 of the 500 liars and 100 of the 500 honest people. About 1 in 5 of those flagged is innocent.
- **Screening staff, 1 in 100 lying.** Out of 1,000, it flags 8 of the 10 liars and 198 of the 990 honest people. More than 9 in 10 of those flagged are innocent.

The test did not change. Only the base rate did. When you test one suspect about one specific incident, the base rate of guilt may be high. When you screen a whole workforce, it is usually low, and false positives swamp true hits. That arithmetic, together with how little evidence exists on screening, is why the National Research Council was most doubtful about screening use.

```check
{"id": "base", "q": "A test that is equally accurate is used in two settings. In which will a larger share of the people it flags be innocent?", "options": ["Questioning a few suspects about one crime, where many are guilty", "Screening thousands of job applicants, where very few are lying", "It makes no difference, because the test is equally accurate in both"], "answer": 1, "explain": "When the thing you are looking for is rare, even a small false-positive rate applied to a huge number of honest people produces far more false alarms than true hits."}
```

A different method, the **concealed information test**, works on another principle. It shows details only the culprit would know, such as the real weapon among several alternatives, and looks for signs of recognition. It rests on recognising information, not on lying. It is described as better supported in the laboratory, but it only works if the examiner knows details the culprit would recognise and the suspect has not learned them some other way.

## Making the interview harder for liars

Instead of measuring the body, Vrij and colleagues (2008) proposed changing the interview. Their **cognitive load approach** starts from the idea that lying is mentally harder than telling the truth. So make the interview more demanding: ask for the account in reverse order, ask unexpected questions, encourage more detail. The extra load should hit liars harder.

```study
{"who": "Vrij, Fisher and Blank", "year": "2017", "title": "A cognitive approach to lie detection: A meta-analysis. Legal and Criminological Psychology", "method": "A meta-analysis comparing the accuracy of judgements made with the cognitive approach against judgements made with standard interviewing.", "sample": "14 studies that compared the two approaches directly.", "result": "Total accuracy was 71% with the cognitive approach (67% for truths, 67% for lies) against 56% with standard methods (57% for truths, 47% for lies).", "status": "disputed", "statusNote": "A published critique by Levine, Blair and Carpenter (2017) questioned the control conditions and whether the approach generalises. Promising, but contested.", "href": "https://doi.org/10.1111/lcrp.12088"}
```

```viz bars
{"title": "Accuracy of lie judgements by interview approach (Vrij, Fisher and Blank 2017)", "series": ["Cognitive approach", "Standard approach"], "groups": [{"label": "All statements", "values": [71, 56]}, {"label": "Truths", "values": [67, 57]}, {"label": "Lies", "values": [67, 47]}], "caption": "Pooled from 14 direct comparisons. The biggest gain is on lies. A published critique disputes how fair the comparison conditions were."}
```

Two things stand out. The standard figures (56% overall, 47% on lies) look much like Bond and DePaulo's averages from the last lesson. And the cognitive approach's gain comes mostly on lies, where the truth bias usually does the damage. Whether those gains survive outside research settings is the open question.

```check
{"id": "load", "q": "What is the core idea of the cognitive load approach?", "options": ["Measure heart rate while someone answers difficult questions", "Lying is mentally harder than truth-telling, so a more demanding interview should expose liars more than truth-tellers", "Watch for brief facial expressions under stress"], "answer": 1, "explain": "It changes the interview rather than measuring the body: reverse-order recall, unexpected questions and requests for detail add load that should hurt liars more."}
```

## Microexpressions

A popular claim says fleeting facial expressions, flashing across the face for a fraction of a second, leak the emotions a liar is hiding. These are called **microexpressions**.

```study
{"who": "Porter and ten Brinke", "year": "2008", "title": "Reading between the lies: Identifying concealed and falsified emotions in universal facial expressions. Psychological Science", "method": "Facial expressions, including expressions in which people concealed or faked an emotion, were coded frame by frame.", "sample": "697 expressions, coded across 104,550 frames.", "result": "Full microexpressions were rare: they appeared in about 2% of expressions, shown by 21.95% of participants. Partial, inconsistent expressions were common. Untrained observers performed only slightly above chance.", "status": "not-tested", "statusNote": "Not directly replicated, but consistent with reviews that find microexpression-based lie detection unvalidated.", "href": "https://doi.org/10.1111/j.1467-9280.2008.02116.x"}
```

If the tell appears in about 2 expressions in every 100, it cannot be the basis of a reliable method. Most of the time there is no full microexpression to see, and untrained observers in the study did only slightly better than chance at reading the expressions they were shown.

```myth
Myth: Microexpressions reveal when someone is lying.
Fact: Full microexpressions are rare, appearing in about 2% of expressions in the main study, and reading them is not a validated lie-detection method.
```

## Brain scans

If the body and the face are unreliable, what about the brain itself? Researchers have tested lie detection using **fMRI** (functional magnetic resonance imaging), which tracks changes in blood flow in the brain.

```study
{"who": "Farah, Hutchinson, Phelps and Wagner", "year": "2014", "title": "Functional MRI-based lie detection: Scientific and societal challenges. Nature Reviews Neuroscience", "method": "A review of the research on fMRI lie detection, including a meta-analysis.", "sample": "Published fMRI studies of deception.", "result": "There was a lack of evidence for accuracy in realistic conditions, and serious challenges for legal use. The authors recommended caution. At least three US courts had been asked to admit fMRI lie-detection evidence.", "status": "not-tested", "statusNote": "A review, not a single experiment. It describes the method as unvalidated for real-world use.", "href": "https://doi.org/10.1038/nrn3665"}
```

```myth
Myth: Brain scans can read whether someone is lying.
Fact: fMRI lie detection has not been shown to be accurate in realistic conditions, and reviewers advise caution about using it in court.
```

## Putting it together

Every method in this lesson shares one problem: lying has no single, reliable signature. The polygraph measures arousal, which fear produces too. Microexpressions are too rare. Brain scans have not been shown to work outside the laboratory. The cognitive approach looks the most promising, and it is disputed.

The base-rate lesson applies to all of them. "Better than chance" is not the same as "good enough to act on", especially when the thing you are looking for is rare and the cost of a false accusation is high. When you next meet a claim that some tool or trick can catch liars, three questions will take you a long way:

1. **What does it actually measure?** Arousal, faces and blood flow are not lies.
2. **How accurate is it outside the laboratory?** Laboratory figures are usually the best case.
3. **How common is the thing it looks for, in the group being tested?** The rarer it is, the more of the people flagged will be innocent.

Lesson 8.3 returns to the ethics of using tools like these on people.

```note What researchers still argue about
**Polygraph accuracy.** Proponents claim high accuracy; academic reviewers say the evidence does not support it and that field accuracy is unknown.

**The cognitive approach.** Whether its gains hold across contexts and in real investigations is open, and its meta-analytic support has been formally challenged.

**The concealed information test.** It looks promising in laboratory studies but needs crime details that only the culprit knows, which real cases often cannot guarantee.
```
