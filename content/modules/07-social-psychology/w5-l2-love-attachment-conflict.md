---
title: Love, attachment and conflict
minutes: 40
summary: Adult romantic love can be studied as a form of attachment, and couples' arguments can be watched and coded in the laboratory. This lesson covers both, and the difference between predicting which couples split up and knowing what would keep them together.
---

Two couples have the same argument about the same thing: who forgot to pay a bill. One couple is laughing about it ten minutes later. The other is still at it an hour later, and the argument has somehow become about everything.

Researchers have brought couples into laboratories, filmed them arguing, recorded their physiology, and then waited years to see who stayed together. A popular claim grew out of that work: that divorce can be predicted with around 90% accuracy.

```check
{"id": "hook", "q": "A model predicts which couples in a study later divorced with very high accuracy. What is the most important question to ask before believing the figure?", "options": ["How many couples were in the study", "Was the model tested on new couples, or on the same couples it was built from?", "Whether the couples were married or living together"], "answer": 1, "explain": "A model fitted to couples whose outcomes are already known will look more accurate on those couples than it really is. Critics argued that published divorce-prediction figures had not been tested on new couples, and that matters more than any other detail."}
```

Hold that question. First, a different way of thinking about love.

## Love as attachment

In module 6 you met John Bowlby's **attachment theory**: the idea that infants form a bond with caregivers that gives them safety and a base from which to explore. In 1987, Hazan and Shaver proposed that romantic love works in a similar way.

On this view, adult love involves the same ingredients as an infant's bond: seeking closeness, distress when separated, and using a partner as a **secure base**, a source of safety that makes it easier to take on the world.

To test this, they placed a "love quiz" in a newspaper. Readers picked which of three short descriptions best matched their feelings in relationships: **secure**, **avoidant** or **anxious**.

```study
{"who": "Hazan and Shaver", "year": "1987", "title": "Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52(3)", "method": "Two questionnaire studies: a newspaper 'love quiz' and a student sample. People chose the attachment description that fitted them and answered questions about their experience of love.", "sample": "620 newspaper respondents aged 14 to 82 (205 men, 415 women), according to a secondary summary, plus a student sample.", "result": "The relative prevalence of the three styles in adults was roughly the same as in infancy: a majority secure, with minorities avoidant and anxious. The styles differed in how people experienced love and in their mental models of themselves and their parents.", "status": "replicated", "statusNote": "The core association holds up: a later nationally representative survey, run partly to replicate earlier findings, found a similar distribution. How attachment is measured has changed a lot since.", "href": "https://doi.org/10.1037/0022-3514.52.3.511"}
```

You will often see the newspaper split quoted as about 56% secure, about a quarter avoidant and about a fifth anxious. Treat those exact numbers as unconfirmed: two secondary sources disagree by a point, and the paper's results table was not read for this lesson. There is a bigger issue anyway. Newspaper readers who choose to fill in a love quiz are a **self-selected sample**, not a picture of the population.

A better population estimate comes from a nationally representative survey of US adults by Mickelson, Kessler and Shaver (1997).

```viz bars
{"title": "Adult attachment styles in a nationally representative US sample (Mickelson, Kessler and Shaver 1997)", "series": ["Share of adults"], "groups": [{"label": "Secure", "values": [59]}, {"label": "Avoidant", "values": [25]}, {"label": "Anxious", "values": [11]}], "caption": "The three figures add to 95%; how the remaining 5% were classified is not covered here. The same study found insecure attachment strongly related to interpersonal adversity in childhood, and to psychopathology and personality traits."}
```

```study
{"who": "Mickelson, Kessler and Shaver", "year": "1997", "title": "Adult attachment in a nationally representative sample. Journal of Personality and Social Psychology, 73(5)", "method": "A nationally representative survey of US adults that included the attachment style descriptions.", "sample": "A nationally representative US sample. The exact number was not confirmed for this lesson.", "result": "59% secure, 25% avoidant, 11% anxious, a distribution similar to earlier findings. Insecure attachment was strongly related to interpersonal adversity in childhood, and to psychopathology and personality traits.", "status": "not-tested", "statusNote": "This study was itself designed partly as a replication of earlier work. No later check of its own figures was read for this lesson.", "href": "https://doi.org/10.1037/0022-3514.73.5.1092"}
```

Notice that those links with childhood adversity are correlations from a survey. They do not show that childhood events caused adult styles.

## From boxes to dimensions

Researchers now mostly describe adult attachment with two dimensions instead of three boxes:

- **Attachment anxiety**: fear of rejection or abandonment.
- **Attachment avoidance**: discomfort with closeness.

A secure person is low on both. Most people fall somewhere along each line rather than neatly in one category.

```viz
attachment-dimensions-map
```

What does attachment predict? The general summary in the field is that secure adults tend to report higher relationship satisfaction, while anxious and avoidant styles go with more conflict and lower satisfaction. The effects are described as modest, and self-reported styles are not fixed: they can shift with relationship experiences. That is a general summary; no meta-analysis was checked for this lesson.

```myth
Myth: Everyone has one of exactly three attachment types, fixed in childhood.
Fact: Two continuous dimensions, anxiety and avoidance, describe people better than three boxes, and self-reported styles can shift with later relationships.
```

## Watching couples argue

John Gottman and Robert Levenson took a different approach: instead of asking people about their feelings, they watched what couples did.

```study
{"who": "Gottman and Levenson", "year": "1992", "title": "Marital processes predictive of later dissolution: behavior, physiology, and health. Journal of Personality and Social Psychology, 63(2)", "method": "Married couples had conversations in the laboratory while their behaviour and physiology were recorded. The researchers followed up four years later.", "sample": "73 married couples, studied in 1983 and again in 1987.", "result": "Couples classified as 'nonregulated' showed more negative and less positive emotion, more stubbornness and withdrawal, and more defensiveness, and had a greater risk of separation or divorce. The authors' cascade model received what they called preliminary support.", "status": "not-tested", "statusNote": "No independent replication of this paper was found. Heyman and Slep (2001) is a methodological critique of the field, not a replication.", "href": "https://doi.org/10.1037/0022-3514.63.2.221"}
```

Gottman later popularised the "Four Horsemen", a label for four kinds of behaviour: criticism, contempt, defensiveness and stonewalling. That label is not in the 1992 paper's abstract; it comes from his later writing, which was not checked for this lesson. The same goes for the widely quoted "5 to 1" ratio of positive to negative interactions. It is said to come from specific laboratory conversations and is not a precise rule; its original source was not checked.

## The accuracy problem

Gottman and colleagues have reported divorce-prediction accuracies in the 80s and 90s per cent. The exact figures were not verified for this lesson, and the 1992 paper itself describes its model as receiving only preliminary support.

Heyman and Slep (2001) explained why such figures need care. When you build a statistical model, you choose the measures and weights that best separate the couples who split from those who stayed. If you then test the model on *the same couples*, it is partly marking its own homework. The fix is **cross-validation**: testing the model on couples it has never seen.

They argued that studies without cross-validation should be treated with extreme caution, especially when the outcome is fairly rare, and that no published divorce-prediction study on general-population couples had done it. A reply published alongside Gottman and Levenson's 2002 follow-up also noted that the analysis was not true prediction.

Try the problem yourself. The measures below are random numbers with no connection to anything.

```viz
divorce-prediction-overfit
```

With a handful of measures, the model built from noise does no better on new couples than chance would allow. Add more measures and its accuracy on the original couples climbs towards 100%, while on new couples it stays flat. And look at the grey bar: when few couples separate, simply guessing "everyone stays together" scores well, so a high accuracy figure can hide very little real skill.

```check
{"id": "overfit", "q": "In the simulation, adding more random measures raised accuracy on the original couples. Why?", "options": ["Random numbers contain hidden information about relationships", "With more measures, the model can fit the quirks of those particular couples, which do not carry over to new ones", "The new couples were harder to predict"], "answer": 1, "explain": "With enough measures, a model can always find a combination that happens to separate the couples it was built on. That is overfitting. Only testing on new couples reveals it."}
```

## Prediction is not advice

Suppose contempt really does predict divorce. Does that mean avoiding contempt would save a marriage? Not necessarily.

A predictor can be a **symptom** rather than a cause. Couples who are already unhappy may show contempt *because* they are unhappy. Removing the symptom would not remove the unhappiness. The studies are observational, so they cannot tell these possibilities apart.

Couples treatments inspired by this research exist. But evidence that they work has to come from testing the treatments themselves, ideally in randomised trials. The original prediction studies cannot supply it. The samples are also reported to be mostly white US couples, although that was not verified for this lesson.

```myth
Myth: Gottman can predict divorce with 90% accuracy.
Fact: Figures like this come from models fitted and tested on the same couples, without cross-validation. Their accuracy on new couples has not been established.
```

```myth
Myth: Never criticise your partner or you will divorce.
Fact: The studies show associations between patterns of conflict and later break-up, not rules about single behaviours, and not proof that changing one behaviour changes the outcome.
```

## Putting it together

This lesson used two very different methods. Attachment research mostly asks people to describe themselves, and it shows that adults differ in how anxious they are about rejection and how comfortable they are with closeness. Conflict research watches what couples actually do, and it finds that some patterns of arguing go with later break-up.

Both are useful descriptions. Neither, on the evidence here, hands you a formula. When you next meet a confident claim about relationships, such as a style that dooms you or a behaviour that predicts divorce with near-certainty, ask the two questions from this lesson. Was the prediction tested on new people? And is the predictor a cause, or only a sign of something else?

```note What researchers still argue about
**Childhood or current relationship?** How much does adult attachment reflect early experience, and how much the relationship a person is in now?

**Questionnaire or interview?** Does attachment measured by self-report questionnaires capture the same thing as attachment measured by interviews? Researchers still debate it.

**Do the treatments work?** Whether interventions based on these findings improve relationships in randomised trials is a separate question from whether the original patterns predict break-up.
```
