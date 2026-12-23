---
title: Facial feedback and regulatory flexibility
minutes: 40
summary: Does smiling make you happier? Following that claim from a famous 1988 study through two huge replication projects teaches you how findings shrink. Then the lesson turns to the idea that good emotion regulation means flexibility, not one favourite strategy.
---

Self-help articles often say that if you smile, you will feel happier. Some even suggest holding a pen in your teeth to force a smile.

```check
{"id": "hook", "q": "A famous 1988 study found that holding a pen in your teeth, which forces a smile-like shape, made cartoons seem funnier. When 17 labs repeated it under one agreed protocol, what do you think they found?", "options": ["The same effect, about as large", "A much larger effect", "An effect close to zero"], "answer": 2, "explain": "The pooled difference across 17 labs was 0.03 points on a 10-point scale, against 0.82 in the original, and the uncertainty range included zero. The story does not end there, though."}
```

This lesson does two jobs. First, it follows one well-known finding from its first striking study to large replication projects, and to what is left standing. That is a skill you will use throughout the course. Second, it pulls the week together with an idea about what good emotion regulation actually looks like.

## The facial feedback hypothesis

The **facial feedback hypothesis** says that the position of your facial muscles feeds back to the brain and can influence how you feel. It descends from William James's view, from week 1, that the body's changes are part of the emotion.

It comes in two strengths:

- The **strong version**: expressions can *cause* emotions.
- The **weak version**: expressions can *modulate*, turn up or down, feelings you already have.

Keep the two versions apart. They will matter at the end of the story.

The hypothesis is attractive because it turns an old, broad debate into something you can test. James's claim that the body is part of emotion is hard to put in a laboratory. A claim about one set of facial muscles and one feeling, happiness, is much easier: change the face, measure the feeling.

## The pen in the mouth

```study
{"who": "Strack, Martin and Stepper", "year": "1988", "title": "Inhibiting and facilitating conditions of the human smile: a nonobtrusive test of the facial feedback hypothesis. Journal of Personality and Social Psychology, 54(5)", "method": "People held a pen either between their teeth, which forces a smile-like shape without them realising, or between their lips, which prevents a smile. While doing so, they rated how funny some cartoons were.", "sample": "Study 1: 92 people (study 2: 83), according to the course's replication file. The original paper was not read for this course.", "result": "The teeth group rated the cartoons as funnier, by 0.82 points on a 10-point scale.", "status": "mixed", "statusNote": "The pen-in-mouth result failed in a 17-lab registered replication (Wagenmakers and colleagues 2016). A later study with several tasks found that facial mimicry and voluntary facial action amplified or started happy feelings, but was less conclusive for the pen-in-mouth task.", "href": "https://doi.org/10.1037/0022-3514.54.5.768"}
```

The design is clever: participants made a smile-like shape without realising it. A difference of 0.82 points on a 10-point scale is modest, but the finding became widely known.

## Seventeen labs try again

A **Registered Replication Report** is a large replication in which many labs follow one shared, preregistered protocol, agreed before any data are collected, and then pool their results.

```study
{"who": "Wagenmakers and colleagues", "year": "2016", "title": "Registered Replication Report: Strack, Martin, & Stepper (1988). Perspectives on Psychological Science, 11(6)", "method": "17 labs ran the pen-in-mouth procedure under one agreed, preregistered protocol and pooled their results. A video camera was used to check that participants held the pen correctly.", "sample": "1,894 participants in the combined analyses. Individual labs had roughly 130 to 167 each.", "result": "The pooled difference was 0.03 rating units, with a 95% interval from −0.11 to 0.16, against 0.82 in the original. The effect did not replicate.", "status": "failed", "statusNote": "A direct, preregistered replication with many labs. The original author is reported to have raised procedural objections, including the camera, so the debate continued. That commentary was not read for this course.", "href": "https://doi.org/10.1177/1745691616674458"}
```

A **95% interval** is a range of plausible values for the true effect. This one runs from slightly negative to slightly positive, so it includes zero: no effect at all is consistent with the data.

Why might a first study find an effect that a large replication does not? One common reason is size. In a study of 92 people split into two groups, chance alone can produce a noticeable difference, and an exciting difference may be more likely to be published than a dull one. With nearly 1,900 people, chance differences shrink, so the pooled estimate is much more precise. That does not prove the original was a fluke, but it means the large study deserves more weight.

Compare the two results, and then compare how many people each one rests on.

```viz
facial-feedback-replication
```

```check
{"id": "pooled", "q": "Why is the pooled estimate across 17 labs usually more trustworthy than the original single-lab result?", "options": ["Because newer studies are always right", "Because it rests on far more participants, a protocol fixed in advance, and many independent labs, so chance results and flexible analysis matter less", "Because the replication used a camera"], "answer": 1, "explain": "More people make the estimate more precise, preregistration stops the analysis being adjusted after seeing the data, and many labs reduce the influence of any one lab's quirks. That does not make it infallible, which is why the debate continued."}
```

According to news coverage, the original author argued that procedural differences, including the camera, which the original study did not use, may have mattered. The course did not read that commentary, or a later study said to have found the effect without a camera, so neither is assessed here. What matters is that the argument stayed open.

## The adversarial collaboration

The next step was an **adversarial collaboration**: researchers with opposing views designing a study together.

```study
{"who": "Coles and colleagues (the Many Smiles Collaboration)", "year": "2022", "title": "A multi-lab test of the facial feedback hypothesis by the Many Smiles Collaboration. Nature Human Behaviour, 6", "method": "A preregistered study comparing three ways of producing a smile: copying smiling faces (facial mimicry), deliberately moving the face into a smile (voluntary facial action), and the pen-in-mouth task.", "sample": "3,878 participants in 19 countries.", "result": "Facial mimicry and voluntary facial action could amplify and initiate happy feelings. The evidence was less conclusive for the pen-in-mouth task.", "status": "mixed", "statusNote": "The overall hypothesis has some support, with small effects, from deliberate, clear expressions. The famous subtle method did not hold up.", "href": "https://doi.org/10.1038/s41562-022-01458-9"}
```

So where does that leave the claim that smiling makes you happier?

- The **surprising version**, that an unnoticed pen in your mouth changes your feelings, did not replicate.
- A **modest, conditional version** survived: deliberately making a clear smile can produce small increases in happy feelings.

Notice that the surviving effects included *initiating* happy feelings, not only amplifying them. The question to ask of any famous finding is: **what exactly was replicated?**

You can use the same questions on any famous finding:

- **Which method?** A subtle trick, or a clear, deliberate manipulation?
- **How many people,** and in how many labs?
- **Was it preregistered,** with the analysis fixed in advance?
- **Which outcome?** Starting a feeling, or turning up one already there?

The answers often turn a headline into something smaller, more conditional, and more believable.

```myth
Myth: Science has proven that smiling makes you happy.
Fact: The famous pen-in-mouth method failed to replicate. Deliberate, clear smiles show small effects in a large preregistered study. "Smile and you will feel better" overstates what the evidence supports.
```

```myth
Myth: A failed replication means the idea was false all along.
Fact: It means that version, tested that way, was not supported. A narrower version of the idea can still stand, as happened here.
```

## Regulatory flexibility

Now back to emotion regulation. Over this week you have met many strategies: choosing situations, steering attention, reappraisal, suppression, labelling. A natural question is which one is best.

Bonanno and Burton (2013) argue that the question is wrong. They call the assumption that one strategy works best everywhere the **fallacy of uniform efficacy**.

Their alternative is **regulatory flexibility**. People who cope well are not those who always use one "good" strategy, but those who have three things:

1. **Sensitivity to context**: reading what the situation calls for.
2. **A varied repertoire**: having several strategies available.
3. **Responsiveness to feedback**: noticing when a strategy is not working, and changing it.

Suppression is a good example. It can help in a short, high-stakes social situation where you need to look composed. Applied to every feeling, it can be costly. The same tool, in different contexts, gives different results.

Here is how the same tool can change its value. Imagine giving a short speech at a friend's wedding while upset about something else. Keeping your expression steady for five minutes may be exactly right. Now imagine keeping that same steady face, with the same people, about the same upset, for months. The tool has not changed, but the context has, and so has the likely cost.

Bonanno and Burton also note that flexibility is hard to measure, and the theory has not been tested as a whole. Treat it as a well-argued framework, not a proven result. Its appeal is that it fits the rest of this week: every meta-analysis you have seen reports wide differences between tactics and situations, which is what you would expect if context matters.

Try matching tools to situations.

```viz
regulation-flexibility-matcher
```

```myth
Myth: There is one best emotion regulation strategy.
Fact: Context matters. The meta-analyses show average effects, but the same strategy can help in one situation and cost you in another.
```

## Putting the week together

The strategies from this week are tools. When you want to feel differently, three questions come first:

- **What is the target?** Your expression, your feeling, or a loop of thoughts?
- **What does this situation allow?** Can you leave, change it, or only manage your response?
- **Is it working?** If not, switch.

Notice that this checklist is itself an example of the facial feedback lesson: the useful question is never just "does it work?" but "which version, for what, and in which situation?"

Then pick a tool, try it, and keep watching. That is the habit regulatory flexibility describes.

```note What researchers still argue about
**Do small effects matter?** Deliberate smiling produces small effects on happy feelings in the laboratory. Whether they matter in everyday life is open.

**Method or hypothesis?** Are the pen-in-mouth failures down to the method, such as the camera or the subtlety of the task, or to the hypothesis itself?

**Training flexibility.** If flexibility matters, can it be taught, and how would you measure whether it had improved?
```
