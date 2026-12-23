---
title: Reducing prejudice and stereotype threat
minutes: 40
summary: Two famous ideas about prejudice, that contact between groups reduces it and that stereotypes can drag down the performance of the people they target, both turn out to be more complicated than their textbook summaries. This lesson sorts what has held up from what has been overstated.
---

Suppose you are asked to design a programme to reduce prejudice between two groups in a town. You have a budget for one thing. Which would you pick?

```check
{"id": "hook", "q": "Which of these has the strongest research support for reducing prejudice?", "options": ["A one-off workshop that teaches people about their unconscious biases", "A media campaign with positive stories about the other group", "Getting members of both groups to spend time together, ideally cooperating on a shared goal"], "answer": 2, "explain": "Contact, especially cooperative contact, has by far the largest body of evidence, including randomised studies. Reviews found the causal effects of diversity training and media campaigns largely unknown, and one-off implicit bias training shows little lasting change."}
```

That answer is the good news. The rest of the lesson is about how good the news really is, and about a second idea that turned out shakier than its fame suggests.

## The contact hypothesis

In 1954, the psychologist Gordon Allport proposed what became known as the **contact hypothesis**: contact between members of different groups reduces prejudice, as long as certain conditions are met. His conditions were:

- **Equal status** within the situation.
- **Common goals** that both groups want.
- **Cooperation** rather than competition.
- **Institutional support** for the contact.

The idea is intuitive: getting to know real individuals from a group might loosen general beliefs about it. But intuitive ideas need testing.

## Hundreds of studies, one direction

```study
{"who": "Pettigrew and Tropp", "year": "2006", "title": "A meta-analytic test of intergroup contact theory. Journal of Personality and Social Psychology, 90(5)", "method": "A meta-analysis pooling studies that measured contact between groups and prejudice.", "sample": "713 independent samples from 515 studies.", "result": "Contact typically reduced prejudice. The authors report the effect was not explained by participant selection or publication bias, and more rigorous studies showed larger effects. Allport's conditions helped but were not strictly necessary.", "status": "replicated", "statusNote": "Yes, as an association. The replication database agrees. But most of the studies were observational, so the next study card matters.", "href": "https://doi.org/10.1037/0022-3514.90.5.751"}
```

That is an enormous body of evidence, and it points one way. Notice one detail in the result: Allport's four conditions made contact work better, but contact helped even when they were not all present. Allport's list is best read as a recipe for strengthening the effect, not as a gate that must be passed before anything happens.

The database also contains a well-known weakness.

By a later count, about 71% of the studies in Pettigrew and Tropp's database were **observational surveys**: researchers asked people how much contact they had and how prejudiced they felt. A link between the two could mean contact reduces prejudice. It could also mean prejudiced people avoid contact in the first place. That second possibility is **self-selection**, and surveys cannot rule it out.

The fix is **random assignment**: decide by chance who gets contact and who does not, then compare. Paluck, Green and Green (2019) assembled the contact studies that did this and also measured prejudice some time later, not just at the end of the session.

```study
{"who": "Paluck, Green and Green", "year": "2019", "title": "The contact hypothesis re-evaluated. Behavioural Public Policy, 3(2)", "method": "A meta-analysis of contact studies that used random assignment and measured outcomes after a delay.", "sample": "27 randomised studies.", "result": "The pooled effect was 0.39 standard deviations (95% confidence interval 0.23 to 0.55), consistent with contact typically reducing prejudice. Effects varied, interventions aimed at ethnic or racial prejudice produced substantially weaker effects, and no studies addressed adults' racial or ethnic prejudice.", "status": "mixed", "statusNote": "Supports the overall claim, but the randomised evidence is weaker for racial and ethnic prejudice, and there is none on adults' racial or ethnic prejudice.", "href": "https://doi.org/10.1017/bpp.2018.25"}
```

What does 0.39 standard deviations mean? The **standard deviation** is the typical spread of scores around the average. A shift of 0.39 of that spread is easiest to judge by eye.

```viz
prejudice-effect-overlap
```

Try all three buttons. The **95% confidence interval** is the range of effects that fit the data reasonably well. Even at its low end there is a shift, but the two groups overlap heavily at every value. Contact moves the average. It does not transform everyone.

```myth
Myth: Contact always works.
Fact: Contact tends to reduce prejudice, especially in cooperative settings, but the effect is moderate, it varies a lot, and the randomised evidence is weaker for racial and ethnic prejudice than for other kinds.
```

## What about training and campaigns?

Contact is one approach among many. Paluck and Green (2009) reviewed the whole field of prejudice reduction and concluded that the causal effects of many widespread interventions, such as workplace diversity training and media campaigns, remain unknown. Some contact and cooperation interventions looked promising.

A follow-up review by Paluck and colleagues (2021) covered 418 experiments published from 2007 to 2019. Three findings stand out. About 76% evaluated **light-touch** interventions, short exercises whose long-term impact is unclear. There were signs of publication bias that may exaggerate effects. And landmark studies often found limited effects.

Single-session diversity or implicit bias workshops generally show modest, short-lived changes in attitudes. In the previous lesson, Forscher and colleagues (2019) found little evidence that changing implicit measures changes behaviour.

```myth
Myth: Diversity training fixes bias.
Fact: The causal effects of most workplace diversity training are unknown, and one-off sessions usually produce small, short-lived changes in attitudes, with little evidence of changed behaviour.
```

Many researchers suggest changing processes instead of minds: blind grading, diverse hiring panels and clear criteria agreed in advance. The attraction is that these can work without anyone's attitude changing. This lesson's sources did not test those changes directly, so treat that as a promising direction, not a proven result.

```check
{"id": "selection", "q": "A survey finds that people with more friends from another group report less prejudice toward it. Why does this alone not prove that contact reduces prejudice?", "options": ["Surveys cannot measure prejudice", "Less prejudiced people may seek out more contact in the first place", "Friendship is not a form of contact"], "answer": 1, "explain": "This is self-selection. The link could run from low prejudice to more contact. Random assignment to contact is what rules this out, which is why the 27 randomised studies matter."}
```

## Stereotype threat

The second idea turns the lens around: what do stereotypes do to the people they are about?

```study
{"who": "Steele and Aronson", "year": "1995", "title": "Stereotype threat and the intellectual test performance of African Americans. Journal of Personality and Social Psychology, 69(5)", "method": "Four studies. In the first two, Black and White participants took a difficult verbal test described either as a measure of ability or as not diagnostic of ability. A third tested whether the stereotype was mentally activated; a fourth varied how salient the stereotype was.", "sample": "Sample sizes were not confirmed for this lesson.", "result": "With SAT scores controlled, Black participants underperformed relative to White participants when the test was framed as diagnostic, but not when it was framed as non-diagnostic. Making the stereotype salient could also impair performance.", "status": "mixed", "statusNote": "Stereotype threat effects are real in some lab settings but much smaller than the early papers suggested, and are likely inflated by publication bias. The original Black-student studies were not re-read for the replication file, so this status rests on the girls and maths literature.", "href": "https://doi.org/10.1037/0022-3514.69.5.797"}
```

They called this **stereotype threat**: the concern that you might confirm a negative stereotype about your group. The proposed mechanism was that this concern uses up attention and raises anxiety, leaving less capacity for the test itself. Keep the word "proposed" in mind: the mechanism is an explanation offered for the result, and it stands or falls with the result.

The idea spread quickly. It was extended to women in maths, older adults on memory tests, and other groups.

## The replication record

Then researchers began checking. Most of the large checks are about one extension: girls in maths, science and spatial tasks.

```study
{"who": "Flore and Wicherts", "year": "2015", "title": "Does stereotype threat influence performance of girls in stereotyped domains? A meta-analysis. Journal of School Psychology, 53(1)", "method": "A meta-analysis of studies testing stereotype threat on girls' performance in maths, science and spatial tasks.", "sample": "47 effect sizes.", "result": "A mean effect of -0.22, with several signs of publication bias. A replication database reports the effect shrinks to -0.07 after correcting for that bias (a secondary figure).", "status": "mixed", "statusNote": "A small average effect that may be smaller still. A large registered report (Flore, Mulder and Wicherts 2018, N = 2,064 Dutch high-school students) then found no overall effect on girls' maths performance.", "href": "https://doi.org/10.1016/j.jsp.2014.10.002"}
```

**Publication bias** means studies with striking results are more likely to be published than studies that find nothing. If small studies are common and only the "successful" ones see print, the published average is pushed up. Watch it happen.

```viz
stereotype-threat-funnel
```

Set the true effect near zero and drag the publishing slider down. The published average climbs well above the truth, and almost all of the inflation comes from small studies at the bottom of the funnel. That is the kind of pattern that leads meta-analysts to suspect bias, and to correct estimates such as -0.22 downwards.

Neither the meta-analysis nor the 2018 registered report tests the original finding about Black students on verbal tests. So the prudent summary is this: stereotype threat may occur in some settings, but the textbook effect size is overstated, and it should not be used as the sole explanation for gaps in achievement.

```myth
Myth: Stereotype threat explains test-score gaps between groups.
Fact: At most, it is one small contributor in some contexts. The best-studied version shrinks a lot after correcting for publication bias, and a large registered study found no overall effect.
```

```myth
Myth: Stereotype threat has been debunked.
Fact: The honest verdict is uncertain. The effect is probably smaller than first claimed, and the original design has not been directly replicated, which is not the same as being shown false.
```

## What to take away

Prejudice can be reduced, but by less than the optimistic stories say, and the best evidence points to cooperative contact rather than one-off lessons. Stereotype threat is a real possibility worth keeping in mind, not a settled explanation.

If you return to the programme from the start of the lesson, the evidence suggests a shape for it. Bring people from both groups together on equal terms, around a goal they share and can only reach by cooperating, with visible backing from whoever runs the setting. Measure prejudice again weeks later, not just at the end of the session, because the long-term impact of short, light-touch interventions is so often unclear. A result measured on the way out of the room tells you little about next month. And do not expect one programme to change everyone: even a good result shifts the average while leaving the two groups overlapping heavily. In both cases the pattern is the same: the first studies were striking, and the larger, more careful ones found smaller effects.

```note What researchers still argue about
**How big is stereotype threat, and where?** The true effect size and the conditions under which it appears are still unclear, especially for the original groups and tests.

**Does contact change behaviour?** Most contact studies measure attitudes. Whether contact changes how people actually treat each other is less well studied.

**Which structural changes work?** Blind review and clear criteria are widely recommended, but field experiments testing their causal effect are what the field still needs.
```
