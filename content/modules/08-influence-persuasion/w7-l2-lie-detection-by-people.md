---
title: Can people detect lies?
minutes: 40
summary: Decades of experiments show that people tell lies from truths only slightly better than a coin toss. This lesson explains why, what the real cues are, and what works better than reading faces.
---

Ask a room of people whether they can tell when someone is lying and most will say yes, at least with people they know. They will mention shifty eyes, fidgeting, a story that sounds too smooth, or just a feeling in the gut.

Researchers have been testing that confidence in laboratories for decades. Before you see what they found, make a guess.

```check
{"id": "hook", "q": "Researchers pooled studies covering 24,483 people who judged whether others were lying or telling the truth. Pure guessing would score 50%. What was the average accuracy?", "options": ["About 85%", "About 70%", "About 54%"], "answer": 2, "explain": "About 54%. That is only four points above what you would get by tossing a coin. Most people expect to do far better."}
```

## Barely better than a coin

The figure comes from the largest review of the question.

```study
{"who": "Bond and DePaulo", "year": "2006", "title": "Accuracy of deception judgments. Personality and Social Psychology Review", "method": "A meta-analysis: the results of many earlier lie-detection experiments were pooled to find the overall pattern. In the typical study, people watch or listen to others making true or false statements and judge each one.", "sample": "206 documents and 24,483 judges.", "result": "Average accuracy was 54%, where 50% is chance. Judges correctly classified 61% of truths but only 47% of lies.", "status": "replicated", "statusNote": "Yes. This is itself a pooling of many studies, and later reviews reach the same conclusion that accuracy hovers just above chance.", "href": "https://doi.org/10.1207/s15327957pspr1003_2"}
```

Look at the split between truths and lies.

```viz bars
{"title": "Share of statements judged correctly (Bond and DePaulo 2006)", "series": ["Judged correctly"], "groups": [{"label": "All statements", "values": [54]}, {"label": "Truths", "values": [61]}, {"label": "Lies", "values": [47]}], "caption": "Chance is 50%. People get truths right more often than lies because they say \"true\" more often than \"lie\"."}
```

People are better at spotting truths than lies, and they are actually worse than chance on lies. The reason is not skill. It is a habit called the **truth bias**: a tendency to judge statements as true. If you lean towards "true", you will be right about most truths simply by leaning, and you will miss most lies for the same reason.

Now try it yourself. The speakers below are invented, and so is the link between their behaviour and whether they are lying. But the cues are set up the way the research says real ones work: weak.

```viz
lie-detection-judge-game
```

Pay attention to the table at the end. It shows how simple rules would have scored on the same statements. In this simulation the cues are built to be weak, so no rule can do much better than about 60%, and a rule based on eye contact is no better than guessing. Careful judgement cannot squeeze out information that is not there.

## Why the cues fail

If lying showed up clearly in behaviour, people would learn to spot it. So the next question is what liars actually do differently.

```study
{"who": "DePaulo and colleagues", "year": "2003", "title": "Cues to deception. Psychological Bulletin", "method": "A meta-analysis of studies that measured how liars and truth-tellers behave, cue by cue.", "sample": "1,338 estimates of 158 possible cues to deception.", "result": "Many behaviours had no discernible link to lying, or only a weak one. Liars were somewhat less forthcoming, told less compelling stories, made a more negative impression and were more tense. Cues were stronger when liars were motivated to succeed and when the lies were about wrongdoing.", "status": "replicated", "statusNote": "The conclusion that cues are weak is echoed by later reviews (Hartwig and Bond 2011; Vrij, Hartwig and Granhag 2019).", "href": "https://doi.org/10.1037/0033-2909.129.1.74"}
```

Read the list of differences again: "somewhat", "less compelling", "more tense". These are small, average differences across many people. Plenty of honest people are tense, and plenty of liars are calm. A cue that is slightly more common among liars cannot sort one person into the right box with much confidence.

Notice also when the cues were a little clearer: when liars were motivated to succeed, and when the lie was about wrongdoing. Many laboratory lies are about trivial things, told by people with little to lose, which is one reason researchers still argue about how far lab results stretch.

A 2019 review by Vrij, Hartwig and Granhag put it bluntly: nonverbal cues to deceit are faint and unreliable, and people are mediocre lie catchers when they pay attention to behaviour.

```myth
Myth: Liars look away.
Fact: This is the most widely held belief about lying in the world, but gaze aversion is not a reliable sign of deception. Honest people look away too, and liars can hold eye contact.
```

That belief really is worldwide. The Global Deception Research Team ran two surveys covering 75 countries and 43 languages and found one dominant stereotype everywhere: liars avert their gaze.

```study
{"who": "The Global Deception Research Team", "year": "2006", "title": "A world of lies. Journal of Cross-Cultural Psychology", "method": "Two worldwide surveys asking people how you can tell when someone is lying.", "sample": "Respondents in 75 countries, in 43 languages.", "result": "The most common belief, across cultures, was that liars avert their gaze.", "status": "not-tested", "statusNote": "A large cross-cultural survey; it has not been directly replicated. It measures beliefs, not whether those beliefs are correct.", "href": "https://doi.org/10.1177/0022022105282295"}
```

## Is the problem the judge or the world?

There are two possible explanations for poor accuracy. Maybe people use the wrong cues, staring at eyes when they should be listening to content. Or maybe the right cues are themselves too weak to be much use.

Hartwig and Bond (2011) tested this with a **lens model**. The idea is to measure two links separately: how strongly each cue is tied to actual lying, and how strongly each cue is tied to people's judgements of lying. If people used the wrong cues, those two patterns would not match.

```study
{"who": "Hartwig and Bond", "year": "2011", "title": "Why do lie-catchers fail? A lens model meta-analysis of human lie judgments. Psychological Bulletin", "method": "Four meta-analyses using a lens model, comparing the cues linked to real deception with the cues people use when judging deception.", "sample": "66 cues and 153 samples in the first analysis.", "result": "The cues people rely on matched the cues that actually go with lying fairly closely (correlations of .59 to .72). People rarely rely on the wrong cues. The problem is that the real cues are weak, which caps how accurate anyone can be.", "status": "not-tested", "statusNote": "A meta-analysis, so it already pools many studies. Its conclusion agrees with DePaulo and colleagues (2003) and Vrij and colleagues (2019), but the analysis itself has not been re-run.", "href": "https://doi.org/10.1037/a0023589"}
```

A **correlation** (written r) measures how closely two things move together, from 0 (no link) to 1 (a perfect link). It is negative when one goes up as the other goes down. So .59 to .72 is a strong match between what people use and what is there.

One more number from the same work is worth knowing. Across the studies Hartwig and Bond combined, how much eye contact a speaker made had only a weak link with whether observers judged them to be lying (r = -.15). So even the world's favourite stereotype about liars plays a small part in people's actual judgements, and, as you have seen, gaze is not a reliable sign of lying in the first place.

In other words, the limit is mostly in the world, not only in the judge. You are not failing because you look at the wrong things. You are failing because there is not much to see.

```check
{"id": "lens", "q": "According to Hartwig and Bond (2011), why is human lie detection so close to chance?", "options": ["People mostly rely on the wrong cues, such as eye contact", "People use roughly the right cues, but those cues are only weakly linked to lying", "People do not try hard enough in experiments"], "answer": 1, "explain": "The lens model showed that judgements track the real cues fairly well. The cues themselves are weak, so accuracy is capped no matter how carefully you watch."}
```

## Truth-default theory

If people are so poor at this, why do we not walk around suspicious all the time? Levine's **truth-default theory** offers an answer.

According to the theory, people by default assume that what others tell them is honest. That is efficient and usually correct, because most people tell the truth most of the time. The default shifts only when something **triggers** suspicion, such as a statement that clashes with facts you already know.

The theory also says where accuracy really comes from: the content of what is said and its context, for example whether you can check a statement against evidence. Reading someone's demeanour is not where the information is.

Levine presented the theory in 2014 and in a 2020 book, *Duped*. The theory as a whole has not been tested in one decisive study; the 2014 paper summarises research its author sees as consistent with it.

```myth
Myth: The more suspicious you are, the better you will be at catching liars.
Fact: Suspicion just shifts your bias. If you call every statement a lie, you will catch every liar and accuse every honest person. Your overall accuracy does not improve; you trade missed lies for false accusations.
```

## What about experts?

You might expect police officers, customs officers or intelligence agents to do better. An early study by Ekman and O'Sullivan (1991) tested 509 people, including law-enforcement groups, on videotaped interviews and reported that some professional groups, such as US Secret Service agents, did better than others. No abstract of the paper is available online, and the details come from secondary reports. How well this result has held up was not checked for this lesson, so treat it as an open question rather than proof that expert lie catchers exist.

You will also often read that confidence is a poor guide to accuracy, and that professional experience raises confidence without reliably raising accuracy. These claims are widely repeated, but none of the sources checked for this lesson states them in its summary, so hold them loosely. The Bond and DePaulo and Vrij reviews are the places to check them.

## What helps instead

If faces and fidgeting tell you little, what tells you more? Truth-default theory and Vrij and colleagues point in the same direction: the content of what is said, and whether it can be checked.

In practice that means three habits. Check claims against facts you can verify. Ask for specifics that could be confirmed or contradicted. Look for evidence rather than for a feeling. Lesson 7.3 looks at interviewing methods built on this idea, and at machines that claim to do better than people.

```note What researchers still argue about
**Can anyone detect lies from behaviour?** Most reviews say not well, but some researchers think context-specific strategies can do better than the lab averages suggest.

**Do lab findings generalise?** In most studies the stakes are low and the liars are strangers. Real lies between people who know each other, or with high stakes, may differ.

**Context or cues?** Truth-default theory says accuracy depends on context and content. A rival "adaptive lie detector" account (associated with Street) gives more weight to cues that are better than chance. Vrij and colleagues argue that verbal content carries more information than behaviour.
```
