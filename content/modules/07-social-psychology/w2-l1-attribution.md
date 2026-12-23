---
title: Attribution and the fundamental attribution error
minutes: 35
summary: How you explain other people's behaviour, why you tend to blame their character when the situation was doing the work, and why a famous related claim about how you explain yourself turned out to be much weaker than textbooks say.
---

A car cuts in front of you on the motorway. Before you have even braked, a thought arrives: *what an idiot*.

A week later you cut someone off. You were late, the sign was hidden behind a lorry, and you only saw your exit at the last second. You are not an idiot. You had a reason.

Same behaviour. Two very different explanations. This lesson is about where those explanations come from, and which of the famous claims about them actually hold up.

```check
{"id": "hook", "q": "A student is told by her teacher to write an essay supporting a political leader. You read the essay. How much should it tell you about what she really thinks of the leader?", "options": ["A lot, because she wrote it", "Very little, because she had no choice about the side", "It depends on how well written it is"], "answer": 1, "explain": "If she was assigned the side, the essay tells you about the assignment, not her views. Yet in a classic experiment, readers in exactly this position still inferred that the writer partly held the view."}
```

## Explaining behaviour

**Attribution** is the process of explaining why something happened, especially why someone acted as they did. The psychologist Fritz Heider, in 1958, described ordinary people as "naive psychologists": we constantly look for causes behind other people's actions, even if we never put it that way.

The explanations come in two broad kinds.

A **dispositional attribution** explains behaviour by something inside the person: a trait, an attitude, their character. "She was short with me because she is rude."

A **situational attribution** explains it by circumstances outside the person. "She was short with me because she had just had bad news."

Both kinds can be right. The question researchers asked is whether people weigh them sensibly.

## The essay experiment

In 1967, the psychologists Jones and Harris ran what became the classic test. Students read an essay that argued either for or against the political leader Fidel Castro. Some were told the writer had freely chosen which side to argue. Others were told the writer had been assigned the side, with no choice.

When the writer chose, it makes sense to infer they believe what they wrote. When the writer was assigned, the essay should tell you almost nothing about their real view.

That is not what happened. Even when readers knew the position had been assigned, they still inferred that the writer partly held it.

Try the same situation yourself. Rate four essay writers, then see how your ratings compare.

```viz
attribution-essay-try
```

```study
{"who": "Jones and Harris", "year": "1967", "title": "The attribution of attitudes. Journal of Experimental Social Psychology, 3(1), 1-24", "method": "Students read pro- or anti-Castro essays and were told the writer had either chosen the side freely or been assigned it. They then estimated the writer's true attitude.", "sample": "According to a teaching handout, the first experiment had 51 introductory students (36 men, 15 women). The paper itself was not read for this course.", "result": "Readers inferred the writer held the essay's position even when they knew the position had been assigned.", "status": "mixed", "statusNote": "No replication project was found for the original finding. The related actor-observer asymmetry shows tiny average effects in a meta-analysis (Malle 2006), so the usual account of dispositional bias is weaker than often told. Mixed is a cautious label, not a direct test.", "href": "https://doi.org/10.1016/0022-1031(67)90034-0"}
```

## Naming the error

The tendency to read behaviour as a direct sign of the person's inner qualities, even when there is an obvious situational cause, is called the **correspondence bias**: people assume behaviour *corresponds* to character.

About ten years after Jones and Harris, Lee Ross gave a broader label to the same family of mistakes. He called it the **fundamental attribution error**: the tendency, when explaining other people's behaviour, to underweight the situation and overweight disposition.

Notice the careful wording. The error is not "situations always matter more than personality". It is that observers give situations *less* weight than they actually deserve.

```myth
Myth: The fundamental attribution error shows that personality does not really matter, only situations do.
Fact: It says observers underweight situations relative to how much they matter. Personality still matters; the error is in the balance.
```

## Why it happens

In 1995, the psychologists Gilbert and Malone reviewed the research on the correspondence bias. They described four routes into it:

1. **Lack of awareness of the situation.** You often simply do not see the pressures acting on someone. You saw the car cut in; you did not see the hidden sign.
2. **Unrealistic expectations about behaviour.** You underestimate how strongly a situation pushes most people, so you think the behaviour says more about this person than it does.
3. **Inflated categorisations of the behaviour.** You read the behaviour itself as more extreme than it was, so it seems to say more about the person.
4. **Incomplete correction.** You make a quick, automatic trait judgement first ("rude"), then try to adjust for the situation, but do not adjust far enough.

The last one fits the essay study well. Readers may have formed an instant impression ("this person supports Castro") and then only partly corrected it after remembering the assignment.

```study
{"who": "Gilbert and Malone", "year": "1995", "title": "The correspondence bias. Psychological Bulletin, 117(1), 21-38", "method": "A review of research on the tendency to infer stable traits from behaviour that is explained by the situation.", "sample": "A narrative review of published studies, not a new experiment.", "result": "Treated the correspondence bias as a widely found phenomenon and set out four mechanisms: lack of awareness of the situation, unrealistic expectations, inflated categorisations and incomplete corrections.", "status": "not-tested", "statusNote": "A narrative review, so it is not itself something that replicates. It summarises the evidence rather than pooling it statistically.", "href": "https://doi.org/10.1037/0033-2909.117.1.21"}
```

```check
{"id": "mechanism", "q": "You see a colleague snap at someone in a meeting and think \"bad-tempered\". Later you learn she had been told her job was at risk an hour before. Your first judgement was quick; you have now adjusted, but you still think of her as a bit bad-tempered. Which mechanism is this?", "options": ["Incomplete correction", "Inflated categorisation", "Lack of awareness, and nothing else"], "answer": 0, "explain": "You made an automatic trait judgement, then corrected for the situation but not fully. Lack of awareness explains the first moment; the leftover judgement after you know the cause is incomplete correction."}
```

## The claim that did not hold up

There is a related, very popular idea called the **actor-observer asymmetry**. It says we explain *our own* behaviour by the situation (we are the actors) but *other people's* by their dispositions (we are observers). The motorway story at the start of this lesson is the standard illustration.

It sounds obviously true. In 2006, the psychologist Malle put it to a large test. He pooled 173 published studies in a **meta-analysis**, a study that combines the results of many earlier ones.

The average effect was tiny: between d = -0.016 and d = 0.095, depending on how it was calculated. **d** is a standard measure of how far apart two groups are, in units of how spread out the scores are. A d of zero means no difference at all.

To see how small this is, move the slider below to Malle's figures.

```viz social-effect-size-overlap
{"title": "How big is the actor-observer asymmetry?", "marks": [{"d": -0.016, "label": "Malle, low estimate"}, {"d": 0.095, "label": "Malle, high estimate"}], "initial": 0.095, "groupA": "Observers", "groupB": "Actors", "caption": "A model, not raw data. The two curves stand for how situational actors' and observers' explanations are, separated by the effect size d. Malle's meta-analysis of 173 studies found d between -0.016 and 0.095: the curves almost completely overlap."}
```

```study
{"who": "Malle", "year": "2006", "title": "The actor-observer asymmetry in attribution: A (surprising) meta-analysis. Psychological Bulletin, 132(6), 895-919", "method": "A meta-analysis pooling published studies that compared how people explain their own behaviour with how they explain others'.", "sample": "173 published studies.", "result": "Average effect sizes between d = -0.016 and d = 0.095: no general asymmetry. It appeared only under some conditions, and for positive events the reverse appeared.", "status": "failed", "statusNote": "The general claim failed in this large meta-analysis. Note this is a close cousin of the fundamental attribution error, not the error itself.", "href": "https://doi.org/10.1037/0033-2909.132.6.895"}
```

The asymmetry did show up in some situations: when the actor was described as highly unusual, when people explained hypothetical events, when actor and observer knew each other intimately, or when researchers coded people's explanations in their own words. And for positive events, it tended to run the other way.

So your motorway intuition is not completely wrong. It is just not the general law of human thinking it is often presented as.

```myth
Myth: It is well established that people always blame situations for their own behaviour and character for other people's.
Fact: A meta-analysis of 173 studies found no general asymmetry. It appears only in specific conditions, and reverses for positive events.
```

You may also read that people give *reasons* for their own actions but *causes* for other people's. That idea comes from Malle's wider work, not from this meta-analysis, and it was not checked for this course.

## Two more threads, held loosely

**Self-serving bias** is the tendency to credit yourself for successes and blame circumstances for failures. It is generally described as better supported than the actor-observer asymmetry, though it depends on culture and context. Its evidence is not reviewed in this lesson, so hold it as a plausible idea rather than a checked one.

**Culture.** You will often read that the fundamental attribution error is a Western habit that East Asians do not share. A secondary summary reports that the error is more common in individualist cultures but that the correspondence bias appears across cultures, with differences of degree. The primary studies were not checked for this course, so treat the strong "only in the West" version as unsupported.

## Using it

The practical skill is simple to state and hard to do: when someone's behaviour annoys you, ask what situation would make a reasonable person do that.

You will often not know the answer. That is the point. The first explanation that arrives is usually about character, and it arrives fast. The situational one has to be looked for.

This also explains why the debates in week 1 were so heated. Milgram and the Stanford prison study were, at heart, arguments about whether the person or the situation did it.

```note What researchers still argue about
**Error or sensible bet?** In real life, the pressures on people are often hidden, and behaviour often does reflect character. Some researchers argue that inferring traits is a reasonable default when you know little else, so "error" overstates it.

**Culture versus task.** How much do attribution habits really differ between cultures, and how much do the differences depend on the particular task used?

**Can it be trained away?** Whether teaching people about the bias reduces it is not well established. The evidence is thin.
```
