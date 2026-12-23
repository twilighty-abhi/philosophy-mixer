---
title: Correcting false beliefs
minutes: 40
summary: Why a retracted claim keeps shaping what people think, how the famous "backfire effect" shrank under larger tests, and what the evidence says makes a correction work.
---

A news report says a warehouse fire started near some oil paint and gas cylinders that were stored inside. A little later, a second message says that was a mistake: there were no such materials in the building.

Then you are asked: "Why was there so much thick, black smoke?"

```check
{"id": "hook", "q": "In experiments built on this kind of story, what do many people answer when asked why there was so much smoke, after they have read the retraction?", "options": ["They say they do not know, because the cause was retracted", "They still mention the paint and gas cylinders", "They give a completely new explanation of their own"], "answer": 1, "explain": "Many still lean on the retracted cause. They can often remember that it was corrected, yet it keeps shaping their answers. This is the continued influence effect."}
```

A correction does not work like the delete key. This lesson is about why, and what helps.

## The continued influence effect

The **continued influence effect** is the finding that after someone reads a claim and then a correction, the claim often still shapes their inferences: the conclusions they draw about what happened and why.

```study
{"who": "Johnson and Seifert", "year": "1994", "title": "Sources of the continued influence effect: When misinformation in memory affects later inferences. Journal of Experimental Psychology: Learning, Memory, and Cognition", "method": "People read a short story about a warehouse fire in which one message was later retracted, then answered questions that called for inferences about the fire.", "sample": "Not confirmed. The original abstract and sample sizes could not be found online for this course.", "result": "The retracted cause still appeared in people's answers, unless an alternative cause had been supplied.", "status": "replicated", "statusNote": "The direction of the effect is replicated across 32 studies in a meta-analysis (Walter and Tukachinsky 2020). The details of the story here follow later papers that reused the materials.", "href": "https://doi.org/10.1037/0278-7393.20.6.1420"}
```

The leading explanation is about **mental models**. When you hear about an event, you build an internal story of what happened, with causes linked to effects. A retraction removes a cause but leaves the effect, the smoke, still needing an explanation. Unless something else fills that gap, the retracted cause keeps doing the job.

Step through the three versions below.

```viz
correction-mental-model-gap
```

The same thing happens in everyday life. Suppose a colleague tells you a project was cancelled because the manager lost interest, and a week later you hear that was wrong. If nobody tells you the real reason, you may find yourself still treating the manager as someone who loses interest. You know the claim was withdrawn. It still colours how you read the next thing that happens.

How strong is the effect? A meta-analysis is a study that pools the results of many earlier studies. Walter and Tukachinsky (2020) pooled 32 studies with 6,527 people. Corrections reduced reliance on the false claim but did not eliminate it. The pooled effect was small, r = -0.05 (p = .045). An r is a correlation, a number between -1 and 1 that measures how strongly two things go together; -0.05 is close to zero.

They also found when corrections worked better or worse:

- **Better** when the correction was coherent, when it fitted the audience's worldview, and when it came from the same source that spread the misinformation.
- **Worse** when the misinformation had been attributed to a credible source, when it had been repeated several times before the correction, and when there was a delay before the correction came.

```myth
Myth: Once a claim has been corrected, it stops affecting people.
Fact: A correction usually reduces the claim's influence, but some influence often lingers, especially when nothing replaces the retracted explanation.
```

## The rise and fall of the backfire effect

A 2010 study launched a frightening idea: that correcting people could make them believe the false claim *more*.

```study
{"who": "Nyhan and Reifler", "year": "2010", "title": "When corrections fail: The persistence of political misperceptions. Political Behavior", "method": "Four experiments. People read mock news articles containing a politician's misleading claim, with or without a correction.", "sample": "College undergraduates, according to later descriptions; the paper's own sample sizes could not be confirmed for this course.", "result": "Corrections often failed to reduce the false belief among the ideological group the claim appealed to, and sometimes strengthened it. This became known as the backfire effect.", "status": "failed", "statusNote": "Later large tests did not find backfire as a general rule (Wood and Porter 2019), and a review concluded it is not a robust phenomenon (Swire-Thompson and colleagues 2020).", "href": "https://doi.org/10.1007/s11109-010-9112-2"}
```

The **backfire effect** became a popular warning against fact-checking: do not correct people, you will only make it worse.

Then came bigger tests. Wood and Porter (2019) ran five experiments with more than 10,100 participants, testing 52 issues where backfire might be expected. They found no correction that triggered backfire. Their paper's title called the effect "elusive".

Swire-Thompson, DeGutis and Lazer (2020) reviewed the research on backfire and concluded that it is not a robust empirical phenomenon. Apparent cases are often noise or problems with how the studies measured belief.

The current view is plainer and more hopeful. Corrections usually move beliefs in the right direction, sometimes only a little. Claims tied to people's worldview are slower to shift.

```myth
Myth: Correcting people backfires and makes them believe the false claim more strongly.
Fact: The famous result has not held up as a general rule. In large studies, corrections usually nudge beliefs towards the truth.
```

```check
{"id": "backfire", "q": "Which statement best fits the current evidence on the backfire effect?", "options": ["It is common, so fact-checking should be avoided", "It happens reliably for one political group", "It is rare in large studies; corrections usually move beliefs the right way, if sometimes only a little"], "answer": 2, "explain": "Wood and Porter found no backfire across 52 issues and more than 10,100 people, and the Swire-Thompson review concluded backfire is not robust. Nothing in these sources supports the idea that it reliably affects one group."}
```

## Does fact-checking work?

Two meta-analyses give an overall answer: yes, on average, but not completely.

Walter, Cohen, Holbert and Morag (2020) pooled 30 studies with 20,963 people. Fact-checking had a positive overall effect on political beliefs, d = 0.29. A **d** is an effect size that says how far apart two groups are, measured in standard deviations (the typical spread of scores). A d of 0.29 means the corrected group's beliefs shifted by a bit under a third of a standard deviation. That is a real but modest change.

The effect was weaker in three situations: when the fact-check used a truth scale (rating a claim, say, "mostly false") rather than a plain verdict, when it refuted only part of a claim, and for statements about election campaigns. It was also substantially reduced by people's existing beliefs, ideology and knowledge.

```study
{"who": "Chan, Jones, Hall Jamieson and Albarracín", "year": "2017", "title": "Debunking: A meta-analysis of the psychological efficacy of messages countering misinformation. Psychological Science", "method": "A meta-analysis comparing the effect of presenting misinformation, the effect of debunking it, and how much of the misinformation persisted afterwards.", "sample": "52 samples, 6,878 people.", "result": "Presenting misinformation had very large effects (ds of 2.41 to 3.08). Debunking also had large effects (ds of 1.14 to 1.33), but misinformation persisted after debunking (ds of 0.75 to 1.06). Persistence was stronger when people had generated their own reasons supporting the false claim. More detailed debunking messages went with larger debunking effects and, surprisingly, also with more persistence.", "status": "not-tested", "statusNote": "This is itself a meta-analysis that pools many experiments. No later re-analysis of it was checked for this course.", "href": "https://doi.org/10.1177/0956797617714579"}
```

Notice the pattern in those numbers. The misinformation effect was larger than the debunking effect, and the debunking did not bring belief all the way back. Planting a false claim is easier than removing it.

The finding about people generating their own reasons is worth holding on to. Once you have explained to yourself why a claim makes sense, that explanation is part of your mental model, and a correction has more to dislodge.

## Facts versus attitudes

There is one more complication. People may update a factual belief and still keep the attitude that rested on it. Someone might accept that a politician's claim was false and still vote for them, or still distrust the same institutions. So when you read that a correction "worked", ask what it changed: recalled facts, attitudes or behaviour.

This matters for how you judge the evidence above. The studies in this lesson are mainly about belief in, or reliance on, specific factual claims. That is what they were designed to measure, and it is a sensible place to start. A d of 0.29 on factual belief is good news for fact-checkers, but it does not by itself show that anyone's vote, trust or behaviour changed. Those are separate questions, and the research on them is thinner.

## How to correct well

Reviews of this research (Lewandowsky and colleagues, 2012; Ecker and colleagues, 2022) suggest a consistent recipe:

1. **Lead with the fact**, not the myth.
2. **Warn briefly** before mentioning the myth, and mention it once.
3. **Explain why** the myth is wrong.
4. **Offer a coherent alternative** that fills the gap the myth leaves.
5. **Avoid repeating the myth** many times. Repetition makes a claim familiar, and from lesson 5.1 you know familiar claims feel truer.
6. **Combine correction with prevention**, which lesson 8.2 covers.

Try building one.

```viz
correction-builder
```

```myth
Myth: Repeating a myth in order to refute it is harmless.
Fact: Repeating a myth many times can make it more familiar, and familiarity raises belief. State it once, clearly flagged, and spend your words on the fact and the alternative.
```

The same recipe applies to your own beliefs. When you discover something you believed was false, look for what now explains the thing it used to explain. A gap left empty is where the old belief tends to return.

```note What researchers still argue about
**Beyond recalled facts.** Do corrections change attitudes and behaviour, or mostly what people can recall? The evidence here is thinner.

**How long corrections last, and how well lab results travel to social media.** Most studies measure belief shortly after a correction, in controlled settings.

**Whether "familiarity backfire" is real.** Swire-Thompson and colleagues (2020) conclude that backfire effects are not robust. But Walter and Tukachinsky found that repeating misinformation before a correction makes the correction less effective, so repetition does seem to matter.
```
