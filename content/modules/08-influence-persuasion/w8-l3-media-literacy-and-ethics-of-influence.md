---
title: Media literacy and the ethics of influence
minutes: 45
summary: What actually works for judging information online, from lateral reading to accuracy prompts, and a set of questions for telling legitimate persuasion from manipulation. The closing lesson of the influence module.
---

You land on an unfamiliar website making a confident claim. What do you do? Most people read it carefully, top to bottom. They look at the design, the About page, the references at the bottom.

Professional fact-checkers do something that looks lazy. They leave the page almost straight away.

```check
{"id": "hook", "q": "Researchers watched three groups evaluate unfamiliar websites: PhD historians, university undergraduates and professional fact-checkers. Which group reached the best-founded judgements?", "options": ["The historians, because they are trained to evaluate sources", "The undergraduates, because they grew up online", "The fact-checkers"], "answer": 2, "explain": "The fact-checkers, and in a fraction of the time. Historians and students often fell for site features that are easy to fake. The fact-checkers left the site to see what others said about it."}
```

This lesson has two halves. The first is practical: what the research says about judging information. The second asks a question that runs under the whole module: if influence is everywhere, where does legitimate persuasion end and manipulation begin?

## Reading sideways

```study
{"who": "Wineburg and McGrew", "year": "2019", "title": "Lateral reading and the nature of expertise: Reading less and learning more when evaluating digital information. Teachers College Record", "method": "Participants thought aloud while they evaluated live websites, so researchers could see how they worked, not just what they concluded.", "sample": "45 people: 10 professional fact-checkers, 10 PhD historians and 25 undergraduates.", "result": "Historians and students often stayed on the page and fell for easily manipulated features of the site. Fact-checkers quickly left to see what other sources said about it, and reached more warranted conclusions in a fraction of the time.", "status": "not-tested", "statusNote": "The expert comparison has not been independently replicated. A later classroom trial by the same research group points in the same direction.", "href": "https://doi.org/10.1177/016146811912101102"}
```

The researchers called the two styles vertical and lateral. **Vertical reading** means staying on the page and judging it by how it presents itself. **Lateral reading** means opening new tabs to find out what other sources say about the site, the people behind it and the claim.

The idea behind lateral reading is simple: a page's own account of itself is the one thing it fully controls. A polished design, a .org address and a list of footnotes cost little to produce. What independent sources say about the publisher is much harder to fake.

Try it on an invented website.

```viz
media-lateral-reading-exercise
```

Every check on the left was something the site wrote about itself. Every check on the right came from somewhere else.

Can lateral reading be taught? Wineburg and colleagues (2022) ran a district-wide, **cluster-randomised** field study in high-school government classes in an urban school district. Cluster-randomised means whole classrooms, not individual students, were assigned at random to get the lessons or not. According to the research group's own summary, students in the experimental classrooms improved significantly at judging the credibility of digital content. The size of that improvement could not be confirmed for this lesson.

```myth
Myth: The more carefully you read a website, the better you can judge it.
Fact: Close reading of a site mostly tells you what the site wants you to think. Fact-checkers got further, faster, by leaving the site and checking what others said about it.
```

## Tips and prompts

Two other kinds of intervention have been tested at scale.

The first is short **digital literacy tips**: a few rules of thumb for spotting false news.

```study
{"who": "Guess and colleagues", "year": "2020", "title": "A digital media literacy intervention increases discernment between mainstream and false news in the United States and India. PNAS", "method": "Preregistered survey experiments testing a set of tips for spotting false news, modelled on a large media literacy campaign.", "sample": "A nationally representative sample in the United States, a highly educated online sample in India, and a representative sample from a largely rural area of northern India.", "result": "The tips lowered how accurate people judged both mainstream and false headlines, but more for false ones, so discernment improved: by 26.5% in the US sample and 17.5% in the educated Indian sample. The gain was still measurable several weeks later in the US but not in India. There was no effect in the rural northern Indian sample.", "status": "mixed", "statusNote": "Clear effects in two samples, none in the third, and the effect lasted in the US but not in India.", "href": "https://doi.org/10.1073/pnas.1920498117"}
```

```viz bars
{"title": "Improvement in discernment after digital literacy tips (Guess and colleagues 2020)", "series": ["Improvement in discernment"], "groups": [{"label": "US, nationally representative", "values": [26.5]}, {"label": "India, highly educated online", "values": [17.5]}], "max": 40, "caption": "Discernment means rating false headlines as less accurate than mainstream ones. A third sample, from a largely rural area of northern India, showed no effect."}
```

Notice the word **discernment**: the gap between how you rate true and false items. The tips made people more doubtful of everything, but more doubtful of false news than of mainstream news, so the gap widened. That is the distinction from the last lesson in action.

The second kind is an **accuracy prompt**: a small nudge to think about whether something is true before you share it.

```study
{"who": "Pennycook and colleagues", "year": "2021", "title": "Shifting attention to accuracy can reduce misinformation online. Nature", "method": "Four survey experiments and a field experiment on Twitter, in which people were subtly prompted to think about accuracy.", "sample": "Survey participants and Twitter users; the sample sizes are not given here.", "result": "People's sharing intentions were relatively insensitive to whether headlines were true. Shifting their attention to accuracy improved the quality of the news they shared, including in the field experiment.", "status": "replicated", "statusNote": "Replicated in direction: Arechar and colleagues (2023) found that accuracy prompts and minimal digital literacy tips generally helped across 16 countries, with 34,286 participants.", "href": "https://doi.org/10.1038/s41586-021-03344-2"}
```

The striking part is the first finding. People often share things without asking whether they are true at all. A reminder to ask brings judgement they already have into play.

There is also a broader meta-analysis of media literacy programmes. Jeong, Cho and Hwang (2012) pooled 51 interventions and found an average effect of d = .37. The **d** is a standard way of expressing the size of a difference between groups, measured in units of how spread out people's scores are. Programmes with more sessions did better, and programmes with more components did worse.

```check
{"id": "discern", "q": "After a media literacy intervention, people rate all headlines as less accurate, and false headlines much less accurate than true ones. What has happened?", "options": ["Discernment has improved, because the gap between true and false ratings has widened", "Nothing useful, because people now doubt true news too", "People have become more gullible"], "answer": 0, "explain": "Discernment is the gap. Some general doubt came with it, but the gap widened, which is what happened in Guess and colleagues' US and educated Indian samples."}
```

## What media literacy cannot do

Literacy training is not a cure-all. It can tip into **cynicism**, a habit of distrusting everything. Many people do not read much news in the first place. Time and attention are limited, so shortcuts such as a source's reputation will always matter. And the systems that deliver information, such as platform design and the incentives behind it, shape what people see whatever their skills. Literacy is one lever, not the only one.

```myth
Myth: Being media literate means distrusting everything.
Fact: Good practice is calibrated trust: checking sources and then trusting the reliable ones more and the unreliable ones less. Distrusting everything fails to tell good information from bad.
```

## Where persuasion ends and manipulation begins

Philosophers usually distinguish three kinds of influence.

**Rational persuasion** gives reasons the person can assess for themselves. **Coercion** uses threats. **Manipulation** is influence that bypasses or subverts a person's capacity to reason.

Sunstein (2016) describes manipulation as influence that does not sufficiently engage or appeal to a person's capacity for reflection and deliberation. Susser, Roessler and Nissenbaum (2019) focus on the online world. They define online manipulation as using information technology to covertly influence someone's decision-making by targeting and exploiting their decision-making vulnerabilities, and they stress the harm this does to **autonomy**: a person's ability to govern their own choices.

Notice the word "covertly". On this account, influence that only works while it stays hidden is a warning sign in itself.

But the line is contested. Emotional appeals, framing and nudges are not clearly manipulation. A moving story about a real patient engages emotion; it may also give a perfectly good reason.

```myth
Myth: All persuasion is manipulation.
Fact: Giving honest reasons that a person can weigh for themselves is persuasion, not manipulation. The concern is influence that bypasses or exploits a person's reasoning.
```

## Nudges and the publicity test

Thaler and Sunstein (2008) defended **nudges**: changes to how choices are presented that steer people while leaving them free to choose, such as a default option. Critics argue that some nudges work precisely by bypassing reflection. The evidence for nudges is itself mixed: this course's replication records list the default organ-donation effect as disputed and the scale of nudge-unit effects as mixed.

Defenders propose a **publicity test**: would the nudge still work if people knew about it? A default that people would happily accept once they understood it passes. A trick that only works in the dark fails.

```myth
Myth: Nudges are always manipulative, or never are.
Fact: It depends on the nudge. Transparency, and whether it engages or bypasses people's reasoning, make the difference.
```

## Five questions to ask

Research ethics offers a starting point. The **Belmont Report** (1979), which sets out principles for research on human participants, names three: **respect for persons**, **beneficence** (doing good and avoiding harm) and **justice**. Combined with the philosophical accounts above, they give five questions you can ask of any attempt to influence someone, including your own:

1. **Transparency:** would it still work if the person knew exactly what was being done?
2. **Reasons:** does it give reasons the person can evaluate, or does it exploit a bias?
3. **Vulnerability:** does it target a weakness, such as fear, loneliness, fatigue or a cognitive limit?
4. **Consent:** would the person agree to it if they understood it?
5. **Benefit and harm:** who gains, and who might be harmed?

These are teaching heuristics, not rules that settle every case. Try them on four real kinds of influence below.

```viz
influence-ethics-checklist
```

You will probably find that the fake countdown timer lands clearly on one side, and that the health warning and the organ-donation default are harder. That disagreement is real, and it is where the philosophical debate lives.

## Closing the module

This module has moved from everyday influence to its hardest edges: propaganda, coercive control, false confessions. The common thread is that influence is most dangerous when it is hidden, when it targets a weakness, and when it leaves the person no room to reason. The tools for resisting it are the same throughout: notice the method, separate it from the content, check claims against sources you did not get from the persuader, and keep your trust calibrated rather than switched off.

```note What researchers still argue about
**What makes something manipulation?** Philosophers disagree about whether manipulation requires deception, bypassing rational capacities, or something else.

**Does literacy training transfer?** How far digital literacy training carries over beyond the study setting, and how long it lasts, is still debated.

**Are the fixes themselves nudges?** Prebunking and accuracy prompts steer people's attention. Whether that makes them paternalistic nudges in their own right is an open question.
```
