---
title: Classic theories of emotion
minutes: 35
summary: Does your body react first and the feeling follow, or the other way round? The three oldest theories of emotion give three different answers, and the famous experiment behind the third is weaker than most textbooks admit.
---

You are walking along a hiking trail and you almost step on a snake. Your heart is already pounding and you have jumped back before you have even worked out that it is only a stick shaped like a snake.

So which came first: the fear or the pounding heart?

```check
{"id": "hook", "q": "On the trail, what does common sense say happens first?", "options": ["You feel afraid, and the fear makes your heart pound", "Your heart pounds, and feeling that is the fear", "Both happen at exactly the same moment"], "answer": 0, "explain": "Common sense says the feeling comes first and causes the body's reaction. The first scientific theory of emotion argued the reverse, and the other two answers are the positions of the two theories that followed it."}
```

That ordering puzzle started psychology's oldest debate about emotion. Each of the three answers above has its own theory. Learning them in order is the quickest way to see what a modern theory of emotion has to explain.

## Body first: James and Lange

In 1884 William James wrote a paper called "What is an emotion?". He attacked the everyday view, in which you meet a bear, feel fear, and then run.

James proposed that the order is different. Seeing the bear directly sets off **bodily changes**: the racing heart, the trembling, the urge to flee. Your sense of those changes *is* the emotion. The feeling does not cause the body's reaction; it is the body's reaction, as you experience it.

Carl Lange argued something similar, focusing on changes in the blood vessels. The two names are now joined as the **James-Lange theory**. Its slogan: we feel afraid because we run, not the other way round.

James's paper was an argument, not an experiment. Its importance is that it made the body part of the question.

```myth
Myth: James said emotions are nothing but bodily reactions.
Fact: James gave the body a bigger role than most people did, but his question was how felt experience arises. Later work suggests the brain's reading of body signals is part of the answer, which is close to what he was reaching for.
```

## Brain first: Cannon and Bard

In 1927 Walter Cannon published a critical examination of the James-Lange theory. His main objections were these:

- **The body is slow.** Changes in the internal organs take time, but emotions seem to arrive fast.
- **The body is not specific.** Very different emotions produce similar changes. Fear and rage both raise your heart rate, so how could the body alone tell you which one you are feeling?
- **Cut the body off and emotion remains.** Animals whose internal organs were disconnected from the brain still seemed to show emotion.
- **Adrenaline is not enough.** Injecting adrenaline does not reliably produce a real emotion.

Cannon's alternative put the key step in the brain, in a structure called the thalamus as he saw it. In what became the **Cannon-Bard theory**, the brain receives the signal and then triggers two things at the same time, in parallel: the feeling, and the bodily response. Neither causes the other.

Modern readers think some of Cannon's objections went too far. The body's signals turn out to be richer than he allowed.

```myth
Myth: Cannon disproved James.
Fact: Cannon's objections were useful, and some still stand. But part of James's view, that feedback from the body contributes to what you feel, is back in fashion.
```

## Arousal plus a label: Schachter and Singer

In 1962 Stanley Schachter and Jerome Singer offered a middle path, the **two-factor theory**.

The first factor is **arousal**: a general state of bodily activation, such as a racing heart. They thought arousal is needed for emotion but does not say *which* emotion. The second factor is **cognitive labelling**: you look at the situation to work out what the arousal means. The same racing heart could become fear, anger or excitement, depending on what is going on around you.

Try putting the bear scene in order for each of the three theories. Then press play to watch each version unfold.

```viz
emotion-theory-sequencer
```

```check
{"id": "parallel", "q": "Which theory says the feeling and the bodily response happen at the same time, both triggered by the brain?", "options": ["James-Lange", "Schachter-Singer", "Cannon-Bard"], "answer": 2, "explain": "Cannon-Bard. James-Lange puts the body first, and Schachter-Singer adds a step in which you interpret the arousal before you feel a particular emotion."}
```

## The adrenaline experiment

Schachter and Singer tested their idea with a famous and ingenious experiment.

```study
{"who": "Schachter and Singer", "year": "1962", "title": "Cognitive, social, and physiological determinants of emotional state. Psychological Review, 69(5)", "method": "Men were told they were testing a vitamin injection's effect on vision. Some got epinephrine (adrenaline), others a placebo. Epinephrine groups were told the true side effects, told false ones, or told nothing. In the waiting room, an actor posing as another participant behaved either euphorically or angrily.", "sample": "Male introductory-psychology students at the University of Minnesota: 185 asked, 184 agreed. 11 were discarded for suspicion and a few more because the injection caused no bodily symptoms. About 22 to 26 men per group.", "result": "In the euphoria condition, the misinformed and uninformed groups joined in with the actor more than the informed group. But the placebo group did not differ reliably from the epinephrine groups, and several key comparisons were not significant.", "status": "mixed", "statusNote": "The course's replication file lists it as mixed: the original was not well replicated, and only a weaker version (arousal can intensify emotion) survives. That file had not read its own evidence, and no direct replication was found, so this status is not confirmed.", "href": "https://doi.org/10.1037/h0046234"}
```

The logic is clever. If you know the injection will make your heart race, you have an explanation for your arousal and should not borrow the actor's mood. If you have no explanation, you should look around for one, find the actor, and label your arousal as euphoria or anger.

It helps to spell out the groups. Men in the **informed** group were told the true side effects of the injection, the bodily stirring adrenaline produces. Men in the **misinformed** group, used only in the euphoria condition, were told about side effects that were false, and men in the **ignorant** group were told nothing. A **placebo** group got an injection with no active ingredient, so they had no extra arousal at all.

The theory makes a clear set of predictions. The informed men should borrow least from the actor, because they already know why they feel stirred up. The misinformed and ignorant men should borrow most. And the placebo men, with nothing to label, should feel less emotion than any injected group.

Now look at how big the differences were. On the paper's own measure of how much the men joined in with the euphoric actor, these were the two groups that clearly differed:

```viz bars
{"title": "Joining in with the euphoric actor (Schachter and Singer 1962, activity index)", "series": ["Told the true side effects", "Told false side effects"], "groups": [{"label": "Euphoria condition", "values": [12.72, 22.56]}], "unit": "", "max": 40, "caption": "Higher means more joining in. This difference reached p = .05, the edge of the usual cut-off. The informed versus uninformed comparison was not significant, and in the anger condition the key self-report comparison was only about p = .08."}
```

Three things make the result weaker than its fame suggests.

First, the groups were small: about 22 to 26 men each. Second, the differences were modest, and several comparisons the theory needed did not reach the usual level of significance. Third, and most awkward, the placebo group had no injected arousal, so by the theory it should have felt less emotion. It did not differ reliably from the epinephrine groups.

A critical review by Rainer Reisenzein in 1983 examined the evidence two decades on. Its full conclusions could not be checked for this course, so they are not summarised here.

```myth
Myth: Schachter and Singer proved that emotion is just labelling your arousal.
Fact: The paper's own tables show modest differences in groups of about 22 to 26 men, a placebo group that behaved much like the injected groups, and some exclusions. It is a famous idea with thin original support.
```

## Misattribution: the bridge study

The idea that survived best is **misattribution of arousal**: if you are aroused and unsure why, you may credit the feeling to whatever is nearby.

```study
{"who": "Dutton and Aron", "year": "1974", "title": "Some evidence for heightened sexual attraction under conditions of high anxiety. Journal of Personality and Social Psychology, 30(4)", "method": "A field experiment. Men crossed either a high, wobbly suspension bridge or a low, sturdy bridge, and were approached by an interviewer who gave them her phone number.", "sample": "Study 1, as quoted in a later critique: 85 male bridge visitors aged 18 to 35, approached by a male or a female interviewer. Not checked in the original paper.", "result": "Men on the high bridge were more likely to call the female interviewer, and wrote more sexual imagery in a story task. The authors read this as fear arousal misread as attraction.", "status": "failed", "statusNote": "The course's replication file rates it failed, based on four 1979 studies that did not reproduce the effect. Those used other frightening settings, not the bridge, and no large modern replication was found, so treat it as weakly supported.", "href": "https://doi.org/10.1037/h0037031"}
```

There is also a design problem. The study could not rule out that the two groups differed in who chose to cross which bridge. If different kinds of men pick the scary bridge, that alone could explain the difference.

```myth
Myth: The bridge study proves that fear makes you more attracted to people.
Fact: It supports one reading, but other explanations were never ruled out, and four later studies in other frightening settings did not find the effect.
```

## What survives

None of the three theories is accepted today in its original form. But most modern researchers keep three lessons from them:

1. **Bodily signals matter.** Sensing your body's inner state is called **interoception**, and you will meet it again later in this module.
2. **Interpretation matters.** How you read a situation shapes what you feel. That idea grows into appraisal theory in lesson 3 of this week.
3. **No simple line is right.** Neither "body first" nor "mind first" works. Emotion is better thought of as a loop, in which body and interpretation keep feeding each other.

Each theory also got one thing right that the others missed. James was right that the body is part of the story. Cannon was right that very different emotions can look similar in the body, so the body alone struggles to tell them apart. Schachter and Singer were right that the situation helps decide what a bodily state becomes. The modern loop keeps all three insights.

The next time your heart pounds on a trail, all three are probably happening: a fast bodily reaction, a brain that is busy making sense of it, and a feeling that comes out of both.

```note What researchers still argue about
**How much the body contributes.** Research on interoception and the constructed-emotion theory (lesson 3 this week) bring back a James-like emphasis on body signals. How much they add compared with interpretation is unsettled.

**Whether each emotion has its own body pattern.** Cannon said fear and rage look alike in the body. The evidence for strongly distinct patterns is mixed, as the next lesson shows.

**What "labelling" really is.** Schachter and Singer pictured something like a conscious inference. Constructed-emotion theory says it is closer to an automatic prediction the brain makes without you noticing.
```
