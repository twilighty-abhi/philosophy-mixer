---
title: "Feelings and risk: the affect heuristic and dread"
minutes: 35
summary: How ordinary people actually judge risk, why that differs from how experts count it, and how feelings quietly decide what seems dangerous. Includes the case of the road deaths that followed the September 11 attacks.
---

Nuclear power and swimming pools both turn up in lists of hazards that people are asked to rank. Experts who count deaths judge power stations to cause far fewer of them than many everyday hazards. Yet when ordinary people rank hazards, nuclear power often lands among the most frightening of all.

So which is it? Are the public simply wrong? Or are they measuring something the experts are not?

```check
{"id": "hook", "q": "Before reading on: why do you think many people rate nuclear power as one of the scariest hazards, when experts count it as causing relatively few deaths?", "options": ["Because people are simply bad at numbers", "Because people judge risk on more than the death count, such as control, catastrophe and dread", "Because experts hide the true figures"], "answer": 1, "explain": "There is good reason to think the second answer is a large part of it. People weigh features such as how controllable, catastrophic and dreaded a hazard is, not only how many deaths it causes. Both sides can be right on their own terms."}
```

## Two ways to think about risk

Experts usually define risk as **expected harm**: the probability of something bad happening multiplied by how bad it would be. That gives one number, often deaths per year.

To see what that definition does, compare two made-up hazards. Hazard A kills 1 person a year, every year, in separate accidents. Hazard B kills nobody for 99 years and then 100 people in a single disaster. Over a century, both kill 100 people, so on the expected-harm definition they are equally risky. Almost nobody feels that way. Hazard B is catastrophic, sudden and hard to imagine controlling, and that changes how it feels, even though the death count is the same.

Ordinary people judge risk on many more dimensions. Is it voluntary or forced on me? Can I control it? Could it kill many people at once? Is it fair? Do I trust the people in charge of it? These are not the same question as "how many people will die", and treating them as if they were hides the real source of the disagreement.

## Mapping how people feel about hazards

Slovic and colleagues set out to measure these dimensions directly. In what became known as the **psychometric paradigm**, people rated many hazards (nuclear power, X-rays, cars, pesticides and so on) on scales such as how voluntary, controllable, new, catastrophic and dreaded each one was. A statistical method called **factor analysis** then looked for the few underlying dimensions that explained most of the ratings.

The standard summary, set out in Slovic's 1987 review in Science, is that two clusters stood out:

- **Dread risk**: hazards that feel uncontrollable, catastrophic, fatal and involuntary.
- **Unknown risk**: hazards that are new, hard to observe and slow to show their effects.

Nuclear power scores high on both. Many everyday hazards score low on both, even when they cause more deaths.

```study
{"who": "Slovic", "year": "1987", "title": "Perception of risk. Science", "method": "A review of psychometric studies in which laypeople, and experts, rated dozens of hazards on qualitative scales, analysed with factor analysis.", "sample": "Several survey studies. Sample sizes are not given in the abstract.", "result": "Risk perception is usually summarised as resting on two main factors, dread risk and unknown risk. The abstract describes the aims of the research but gives no factor figures, so the details of the two-factor structure could not be checked against the paper for this course.", "status": "not-tested", "statusNote": "No replication project was found. An earlier claim that later surveys had replicated the factor structure could not be supported, so it is not repeated here.", "href": "https://doi.org/10.1126/science.3563507"}
```

Treat the dread and unknown dimensions as a useful way of describing risk perception that is widely taught, not as precise figures that have been checked here.

## The affect heuristic

Here is a second idea, and it explains a lot. When people judge a risk, they often do not calculate at all. They consult a feeling: how do I feel about this? Psychologists call that quick good-or-bad feeling **affect**, and using it as a shortcut is the **affect heuristic**.

The affect heuristic makes a striking prediction. If you feel good about something, you will tend to judge it as both low in risk and high in benefit. If you feel bad about it, you will judge it high in risk and low in benefit. Your feelings tie the two judgements together.

That is odd, because in the world risk and benefit often go together. Cars, surgery and powerful medicines are risky precisely because they do a lot. But in people's heads, things judged more beneficial tend to be judged less risky.

Try it on yourself. Rate each item for its risk and its benefit to society as a whole, and watch the pattern in your own answers.

```viz
risk-benefit-rater
```

Finucane and colleagues tested this in two experiments.

```study
{"who": "Finucane, Alhakami, Slovic and Johnson", "year": "2000", "title": "The affect heuristic in judgments of risks and benefits. Journal of Behavioral Decision Making, 13(1)", "method": "Study 1: students rated the risk or the benefit of activities and technologies, some under time pressure and some without. Study 2: students read information designed to make them feel more or less favourable about a technology, such as nuclear power, and then judged its risks and benefits.", "sample": "Study 1: 54 first-year psychology students at the University of Western Australia. Study 2: 213 University of Oregon undergraduates.", "result": "In Study 2, changing how people felt about a technology moved their risk and benefit judgements together: information that made it seem more beneficial also made it seem less risky, and the reverse. Study 1 was designed on the prediction that the inverse link would be stronger under time pressure.", "status": "not-tested", "statusNote": "No replication project was found. An earlier claim that follow-up work replicated it could not be supported. Both studies used modest student samples.", "href": "https://doi.org/10.1002/(SICI)1099-0771(200001/03)13:1<1::AID-BDM333>3.0.CO;2-S"}
```

The time-pressure idea matters because it suggests when the feeling shortcut takes over: when there is little time to think. That is the usual reading of the first study, though the checking for this course confirmed its design more clearly than the size of its result.

```myth
Myth: Risk and benefit go in opposite directions in reality.
Fact: In the world they are often positively related: things that bring big benefits frequently carry real risks. The opposite pattern is in people's judgements, and the affect heuristic explains why.
```

## When dread costs lives

Feelings about risk are not only an academic curiosity. They change behaviour.

```study
{"who": "Gigerenzer", "year": "2004", "title": "Dread risk, September 11, and fatal traffic accidents. Psychological Science", "method": "An analysis of US Department of Transportation data on road deaths for the three months after the attacks of 11 September 2001, when many Americans avoided flying.", "sample": "National road-fatality records, not an experiment with participants.", "result": "The analysis suggests that more Americans died on the road by avoiding flying, in the months after the attacks, than the total number of passengers killed on the four fatal flights.", "status": "not-tested", "statusNote": "No independent re-analysis was found. The exact number of extra road deaths is not given in the abstract, so none is quoted here.", "href": "https://doi.org/10.1111/j.0956-7976.2004.00668.x"}
```

A terrorist attack is a textbook dread risk: sudden, catastrophic, uncontrollable and involuntary. Driving is familiar and feels controllable. The argument shows how fear of a vivid, dreaded risk can push people towards a larger statistical risk.

```check
{"id": "dread", "q": "Which feature of the September 11 case best fits the idea of dread risk?", "options": ["Driving was familiar and felt controllable", "The attacks were sudden, catastrophic and uncontrollable, so flying came to feel more dangerous than driving", "Road deaths are usually reported in the news"], "answer": 1, "explain": "Dread risk is about hazards that feel uncontrollable and catastrophic. That feeling made flying seem worse, even though the switch to driving may have raised people's overall risk."}
```

## Misjudging how often people die

Feelings also shape simpler judgements, such as how common a cause of death is.

In five experiments with 660 adults, Lichtenstein and colleagues (1978) asked people how many people die each year from various causes. Their answers formed a consistent scale, but a biased one. Rare causes were overestimated, and common ones underestimated. Some specific causes were exaggerated or played down relative to others of the same true frequency. The authors traced this to how much people are exposed to each cause, how memorable it is, and how easily it can be imagined. When told about these biases, people could not correct for them.

That fits the availability heuristic from week 1: what comes easily to mind seems common. No replication project for this study was found.

## Who is right, experts or the public?

The honest answer is that they are often answering different questions. Experts count deaths. The public also cares about fairness, trust, control and catastrophe. Neither definition is simply wrong.

But the disagreement can still hide real errors. Feelings can lead people to neglect probability altogether, so that a tiny chance of a dreadful outcome looms larger than a large chance of an ordinary one. And experts can miss what matters to people.

```myth
Myth: The public is irrational about risk, and the experts are right.
Fact: The two sides use different definitions. Each can be right on its own terms and wrong on particular facts. Good risk policy has to take both seriously.
```

```myth
Myth: Dread always makes people overreact.
Fact: Dread also shapes attention, regulation and trust, with mixed results. Sometimes it pushes people towards larger risks; sometimes it draws attention to hazards that deserve it.
```

Seen this way, many arguments about risk are really arguments about which features should count. Someone who opposes a new technology may accept that its expected death toll is low and still object that the risk is imposed on them without consent, or that a single failure could be catastrophic. Pointing at the death count does not answer that objection, because it is about a different question.

## Using this

When something feels very dangerous, ask two questions. How many people does this actually harm, compared with the alternatives I would choose instead? And which part of my fear is about the death count, and which is about dread, control or trust? Both parts can be legitimate. Knowing which is which helps you choose.

```note What researchers still argue about
**What is affect?** Some see it as a separate, feeling-based system. Others see it as a fast form of ordinary information processing.

**Does it predict behaviour?** How well do dread and unknown-risk ratings predict what people actually do, such as buying insurance or avoiding flights? The link is less studied than the ratings themselves.

**What should policy do?** When public dread and expert expected-harm figures disagree, how much weight should each get? This is partly a question of values, not just of evidence.
```
