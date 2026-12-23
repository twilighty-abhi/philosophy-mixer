---
title: Why misinformation spreads and who believes it
minutes: 40
summary: False stories travel further online than true ones, yet most people see very little fake news. This lesson holds both findings together and weighs the two main explanations for why people believe and share falsehoods.
---

In 2018 a headline went round the world: "Fake news spreads six times faster than the truth." Is it accurate? Partly. The real finding is narrower than the headline, and other large studies suggest that most people barely see any fake news at all.

Both things can be true at once. Before reading on, make a guess about the second one.

```check
{"id": "hook", "q": "On Twitter during the 2016 US election, researchers followed a large panel of registered voters. Roughly what share of all exposures to fake news sources came from the most exposed 1% of that panel?", "options": ["About 10%", "About 30%", "About 80%"], "answer": 2, "explain": "About 80%. Grinberg and colleagues (2019) found exposure was extremely concentrated: 1% of the panel accounted for 80% of exposures to fake news sources. For most people, fake news was a tiny part of what they saw."}
```

## Three words, three meanings

Wardle and Derakhshan (2017) proposed a vocabulary that many researchers now use.

- **Misinformation** is false content shared without intent to harm. Your uncle forwarding a wrong health tip is the usual example.
- **Disinformation** is false content shared deliberately, to harm or deceive.
- **Malinformation** is true content used to harm, such as leaked private material.

The difference is intent, and intent is hard to see from outside. Researchers do not use these words uniformly either, so when you read a paper, check how it defines its terms.

## How false stories travel

```study
{"who": "Vosoughi, Roy and Aral", "year": "2018", "title": "The spread of true and false news online. Science", "method": "Traced how news stories spread on Twitter from 2006 to 2017. Each story was classified as true or false using six fact-checking organisations, which agreed on 95 to 98% of classifications.", "sample": "About 126,000 stories, tweeted by about 3 million people more than 4.5 million times.", "result": "False news spread farther, faster, deeper and more broadly than true news, most strongly for political news. False stories were more novel. Bots sped up true and false news at the same rate, so people, not bots, explained the gap.", "status": "disputed", "statusNote": "The data are not in question, but the general claim is. Altay and colleagues (2023) argue that how misinformation is defined changes the result, and that falsehood does not spread faster than truth in general.", "href": "https://doi.org/10.1126/science.aap9559"}
```

Two details in that card matter for the rest of the lesson. First, **novelty**: false stories tended to be newer and more surprising, which gives people a reason to pass them on. Second, the bots. A popular story says bots drive fake news. In this study, they did not explain why false news travelled further.

```myth
Myth: Bots are the main reason fake news spreads.
Fact: In Vosoughi and colleagues' data, bots spread true and false stories at about the same rate. Human sharing explained why false stories travelled further.
```

## Who actually sees it

"Spreads further" is a claim about stories. It does not tell you how many people saw them, or who. Three studies of the 2016 US election period looked at people instead.

Grinberg and colleagues (2019) followed a panel of registered US voters on Twitter. Exposure was astonishingly concentrated. Explore the figures below.

```viz
misinformation-concentration
```

The users most likely to engage with fake news sources were conservative-leaning, older and highly politically engaged. A cluster of fake news sources shared overlapping audiences on the extreme right. Even so, for people across the political spectrum, most political news still came from mainstream outlets.

On Facebook, Guess, Nagler and Tucker (2019) linked survey answers to people's actual sharing records. Sharing articles from fake news domains was rare. Conservatives shared more of them, and users over 65 shared nearly seven times as many as the youngest group.

Allen and colleagues (2020) zoomed out further, using a nationally representative dataset of mobile, desktop and television use. News of any kind was at most 14.2% of Americans' daily media diet. Television news was about five times online news. Fake news was 0.15%. That is the third view in the chart.

These three studies were not direct replications of one another, but they point the same way.

## What each study can and cannot show

It helps to be precise about what each kind of study measures, because the headline versions blur them.

Vosoughi and colleagues measured **stories**. Their data tell you how far and how fast a false story travelled once it got going. They do not tell you how many different people saw false stories, or whether those people believed them.

Grinberg and colleagues and Guess and colleagues measured **people**. They tell you who was exposed and who shared, during one election, on one platform each. They cannot tell you whether the same pattern holds in other countries or other years, and neither study, as summarised here, measured what exposure did to anyone's beliefs or votes.

Allen and colleagues measured **time**. Their figures show how small fake news is next to everything else people watch and read. A small share of time can still matter if it reaches the wrong people at the wrong moment, and time spent is not the same as influence.

So "false news spreads further" and "most people see very little fake news" do not contradict each other. A story can travel deep into a small, highly engaged network while most of the population never meets it.

```myth
Myth: Fake news is everywhere, and everyone is drowning in it.
Fact: In the large US studies, most exposure and sharing was concentrated in a small group of heavy users. For the typical person, fake news was a sliver of their media day.
```

## Why people believe false claims

There are two broad explanations.

The first is **motivated reasoning**: people accept claims that fit their group identity and reject others, using their reasoning to defend a position they already hold. On this view, the problem is bias: we reason like lawyers for our own side, not like judges.

The second is sometimes called the **lazy thinking** account. It says the problem is not mainly bias but a failure to stop and reflect.

```study
{"who": "Pennycook and Rand", "year": "2019", "title": "Lazy, not biased: Susceptibility to partisan fake news is better explained by lack of reasoning than by motivated reasoning. Cognition", "method": "People rated the accuracy of real and fake headlines and took the Cognitive Reflection Test, a test of analytic thinking.", "sample": "Two studies, total N = 3,446 Mechanical Turk workers (people paid to do online tasks).", "result": "People who scored higher on the test rated fake headlines as less accurate and were better at telling fake from real, including for headlines that fitted their own politics. Discernment was actually better for politically aligned headlines than for misaligned ones.", "status": "mixed", "statusNote": "The authors conclude that lack of reasoning explains susceptibility better than motivated reasoning. Whether both reflection and partisanship matter is still debated, and this course could not tie a firmer verdict to a checked source.", "href": "https://doi.org/10.1016/j.cognition.2018.06.011"}
```

That last result in the card is the surprise. If motivated reasoning were the whole story, people should be worst at judging headlines that flatter their own side. Here they were better.

```myth
Myth: People only believe what fits their politics.
Fact: Politically congenial headlines are favoured, but analytic thinking also predicts who can tell true from false, even for headlines on their own side.
```

## Sharing is not believing

If people can often tell true from false, why do false stories get shared? A later set of studies suggests people are simply not thinking about accuracy when they press share.

```study
{"who": "Pennycook and colleagues", "year": "2021", "title": "Shifting attention to accuracy can reduce misinformation online. Nature", "method": "Four survey experiments and a field experiment on Twitter. People judged headlines for accuracy or said whether they would share them. Some were first nudged, subtly, to think about accuracy.", "sample": "Survey participants plus Twitter users in the field experiment; sizes are not given in the abstract.", "result": "Whether a headline was true had a large effect on accuracy judgements but little effect on sharing intentions. Subtly shifting attention to accuracy raised the quality of what people shared.", "status": "replicated", "statusNote": "Replicated in direction: Arechar and colleagues (2023), with 34,286 people in 16 countries, found accuracy prompts generally improved sharing quality in every region studied. How big the effect is varies.", "href": "https://doi.org/10.1038/s41586-021-03344-2"}
```

```check
{"id": "share", "q": "Pennycook and colleagues (2021) found that whether a headline was true strongly affected accuracy judgements but barely affected sharing intentions. What does that suggest?", "options": ["People share things they know are false in order to deceive", "People's attention is often elsewhere when they share, not on whether the item is accurate", "People cannot tell true headlines from false ones"], "answer": 1, "explain": "The same people could judge accuracy when asked. When deciding to share, accuracy was not what they were attending to, which is why a gentle reminder about accuracy helped."}
```

## How harmful is it?

Here the field is genuinely split.

One side argues that misinformation drives polarisation and damages health and democracy.

The other side argues that claims about how much misinformation there is, how much algorithms push it and how much it changes behaviour are often overstated. Altay and colleagues (2023) list six misconceptions. Two of them: that falsehoods necessarily spread faster than truth, and that misinformation has big effects on behaviour, when it often "preaches to the choir", reaching people who already agree. Budak and colleagues (2024) reviewed the evidence and named three misperceptions: that average exposure to problematic content is high, that algorithms are largely responsible, and that social media is a primary cause of wider problems such as polarisation. They document low exposure concentrated in a narrow fringe of people with strong motives to seek it out, and recommend that platforms be held accountable for that fringe.

Mercier (2020) adds a broader argument: people are less gullible than often assumed, and the **demand side**, what people already want to believe, may matter more than the supply of false stories.

Both camps accept that false beliefs can cause real harm in specific cases, such as health scares.

## Putting it together

Hold three ideas at once. False stories can travel further than true ones. Most people see very little of them, because exposure is concentrated in a small, motivated group. And belief and sharing are different acts: many people share without thinking about accuracy at all, which is the easiest point to change in yourself. Before you share, ask whether the item is true.

```note What researchers still argue about
**Measuring harm.** It is hard to show causally that misinformation changed what people did, rather than reflecting what they already believed.

**What is new.** Rumours, tabloids and propaganda existed long before social media. Researchers disagree about how much the internet changes the picture.

**Panic or underestimate.** Some see alarm about fake news as a moral panic. Others worry that studies of short-term exposure miss slow effects, such as a gradual loss of trust in institutions.
```
