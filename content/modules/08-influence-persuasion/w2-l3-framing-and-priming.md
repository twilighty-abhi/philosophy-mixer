---
title: Framing and priming, and how well each has held up
minutes: 40
summary: The same facts in different words can change your choice, and that effect has survived large replications. The claim that subtle words can change how you walk or think has mostly not. This lesson shows you how to tell the two apart.
---

"Of 600 people, 200 will be saved." "Of 600 people, 400 will die."

Those two sentences describe exactly the same outcome. If you are choosing between a sure option and a gamble, the wording should make no difference. Should it?

Here is a second claim. Reading words related to old age makes you walk more slowly down a corridor afterwards.

One of these is solid science. The other is a cautionary tale.

```check
{"id": "hook", "q": "Which of the two claims has held up better in large, careful replications?", "options": ["Wording about lives saved versus lives lost changes choices", "Reading old-age words makes people walk more slowly", "Both have held up equally well"], "answer": 0, "explain": "Gain-loss framing replicated across dozens of samples, though more weakly than the original. The walking-speed result failed when it was repeated with automatic timing. This lesson explains both."}
```

## What framing is

**Framing** means presenting the same information in different ways in order to change a judgement. It comes in two broad kinds.

**Equivalence framing** presents options that are logically identical in different words, most often as gains or as losses. "200 saved" and "400 die" are equivalence frames.

**Emphasis framing** highlights different considerations of an issue. A tax can be framed as a cost to families or as funding for schools. The facts are not identical; the spotlight is in a different place.

Levin, Schneider and Gaeth (1998) split equivalence framing further into three types:

- **Risky-choice framing**: the same choice between a sure thing and a gamble, described as gains or as losses.
- **Attribute framing**: one feature described positively or negatively, such as meat labelled "75% lean" or "25% fat".
- **Goal framing**: the third type in their scheme, which their paper describes in detail.

## The disease problem

The classic risky-choice frame comes from the psychologists Tversky and Kahneman. Try a version of it yourself before you see the result.

```viz
framing-disease-problem-demo
```

```study
{"who": "Tversky and Kahneman", "year": "1981", "title": "The framing of decisions and the psychology of choice. Science", "method": "Questionnaire experiments. One group chose between programmes described in terms of lives saved; another group chose between the same programmes described in terms of lives lost.", "sample": "152 people answered the lives-saved version (Problem 1) and 155 the lives-lost version (Problem 2).", "result": "With lives framed as saved, 72% chose the sure option. With lives framed as lost, only 22% did, and most chose the gamble.", "status": "replicated", "statusNote": "Replicated in Many Labs 1 (Cohen's d about 0.6) and Many Labs 2, though in Many Labs 2 only about half as strongly as the original.", "href": "https://doi.org/10.1126/science.7455683"}
```

The result fits **prospect theory** (module 4): here people played safe when the options were described as gains, and gambled when the same options were described as losses.

## How robust is framing?

This is one of the effects that came through the replication crisis in reasonable shape.

**Many Labs 1** (Klein and colleagues 2014) repeated 13 effects across 36 samples with 6,344 participants. Ten replicated consistently, one weakly, and two failed. Gain-loss framing was among the ten, with an effect of about d = 0.6.

**Many Labs 2** (2018) repeated 28 findings in 125 samples with 15,305 participants from 36 countries and territories. Only 15 of the 28 (54%) replicated in the original direction, and the median effect shrank from d = 0.60 in the originals to 0.15. Framing replicated, but about half as strongly as the original.

A meta-analysis of framing in risky choice (Kühberger 1998; 136 papers, nearly 30,000 participants, 230 effect sizes) found a **small to moderate** overall effect, with big differences between research designs.

So framing is real, but moderate. The 72% to 22% swing in the original is at the dramatic end of what the effect does.

```myth
Myth: Framing proves that people are irrational.
Fact: It shows people are sensitive to how options are presented. That can be reasonable when the choice of frame itself carries information.
```

## Recognising and resisting frames

**How framing works on you.** Gains and losses feel different even when they are the same numbers, so whoever chooses the frame can tilt your choice. "Survival rate 90%" and "mortality 10%" are the same fact, felt differently.

**How to recognise it.** Watch for a single number given in one direction only: a percentage saved, a share that is "fat-free", a "cut" that could equally be called a "saving".

**How to resist it.** Translate. Restate the information in the opposite frame and see whether your choice changes. If it does, the wording was doing the work, not the facts. For emphasis frames, ask what considerations have been left out of the spotlight.

```check
{"id": "translate", "q": "An advert says a yoghurt is \"90% fat-free\". What is the most useful first step in resisting the frame?", "options": ["Assume the advert is lying", "Restate it in the other frame: the yoghurt is 10% fat", "Ignore the label completely"], "answer": 1, "explain": "Translating into the opposite frame shows you the same fact without the positive spin. You can then decide whether 10% fat suits you, which is the real question."}
```

## What priming is

**Priming** is when exposure to one stimulus changes how you respond to a later one, without your noticing the link.

**Semantic priming** is well established. If you have just seen the word "doctor", you recognise "nurse" a little faster. Related ideas are linked in memory, and activating one gives its neighbours a head start.

**Behavioural priming** is a much bigger claim: that subtle exposure to a concept changes complex behaviour, such as how fast you walk, how well you do on a quiz or what political views you hold. This is where the evidence fell apart.

## The walking study and its repeat

```study
{"who": "Bargh, Chen and Burrows", "year": "1996", "title": "Automaticity of social behavior: Direct effects of trait construct and stereotype activation on action. Journal of Personality and Social Psychology", "method": "Students were exposed to words related to old age, or to neutral words. Then the time they took to walk down the corridor to the lift was measured.", "sample": "30 New York University undergraduates in the walking study.", "result": "Students primed with old-age words took 8.23 seconds on average, against 7.3 seconds for controls.", "status": "failed", "statusNote": "Doyen and colleagues (2012) found no effect with infrared timing and 120 students. In a second experiment (50 people), slower walking appeared only when experimenters had been led to expect it.", "href": "https://doi.org/10.1037/0022-3514.71.2.230"}
```

That second experiment is the most interesting part. It suggests the original effect may have come from the **experimenters'** expectations, not the participants' primes. When the person doing the timing knows what should happen, small biases can creep in. Automatic timing removes that risk.

## A broader pattern

The walking study was not alone.

```study
{"who": "O'Donnell and colleagues", "year": "2018", "title": "Registered Replication Report: Dijksterhuis and van Knippenberg (1998). Perspectives on Psychological Science, 13(2)", "method": "A Registered Replication Report: many labs followed the same pre-agreed protocol to test whether thinking about a \"professor\" improves trivia scores compared with thinking about a \"hooligan\".", "sample": "40 labs collected data; the main analysis used 23 labs and 4,493 people.", "result": "The difference between professor and hooligan primes was 0.14%, against 13.1% in the 1998 original.", "status": "failed", "statusNote": "An earlier set of 9 experiments with 475 people (Shanks and colleagues 2013) also found no intelligence-priming effect.", "href": "https://doi.org/10.1177/1745691618755704"}
```

Money priming went the same way. Rohrer, Pashler and Harris (2015) ran high-powered replications of four money-priming effects on political views and found a weighted d of 0.03, effectively zero. In Many Labs 1, only 1 of 36 labs found the first of those effects, and the flag-priming effect also failed.

Explore the record below. Notice how small some of the original samples were, and how large the replications became.

```viz
priming-replication-record
```

Why did sample size matter so much? A study with 30 people produces a noisy estimate: by chance alone, two small groups can differ by a second in walking time or by several points on a quiz. When only the striking results get published, noise can look like a discovery. A study with 4,493 people averages most of that chance away, so what is left is much closer to the true effect. This is a general point about statistics, not something special to priming.

Run the four-question check on behavioural priming and it fails at the second question. The famous effects were not reproduced by independent teams, even with far larger samples and automatic measurement.

The story is not entirely one-sided.

```study
{"who": "Weingarten and colleagues", "year": "2016", "title": "From primed concepts to action: A meta-analysis of the behavioral effects of incidentally presented words. Psychological Bulletin", "method": "A meta-analysis of studies in which words were presented incidentally and a behaviour was measured afterwards.", "sample": "133 studies from 84 reports, 352 effect sizes.", "result": "A small average effect (d = 0.35 under random effects), which the authors judged robust across methods and only minimally affected by publication bias.", "status": "disputed", "statusNote": "Sceptics question whether this reflects real behavioural priming. Large preregistered replications of famous individual priming effects have mostly failed.", "href": "https://doi.org/10.1037/bul0000030"}
```

Some researchers also argue that exact replication is an illusion. Stroebe and Strack (2014) said the crisis rests partly on a mistaken focus on repeating exact procedures, when what matters is testing the underlying theory in each new context. Replication advocates reply that if an effect vanishes whenever the context changes slightly, it is not much use as an explanation of everyday behaviour.

```myth
Myth: Priming research proves we are puppets of words we barely notice.
Fact: Semantic priming is real, but large behavioural effects of subtle words have mostly failed to replicate. Small effects might exist; dramatic ones did not survive.
```

```myth
Myth: A failed replication means the original researchers committed fraud.
Fact: Usually it means the effect is smaller than reported, depends on context, or was produced by things like experimenter expectations and small samples.
```

## Using this

**Treat clean gain-loss framing as real but moderate.** When someone controls the frame, translate it.

**Treat claims that subtle words change how you walk, think or vote as unproven.** If a book or a sales pitch tells you a hidden word on a poster will make people buy more, ask for the replication.

The contrast between these two effects is also a lesson in how to read psychology. Both were published in leading journals by respected researchers. One survived large, careful repeats; the other did not. Sample sizes, automatic measurement and independent replication made the difference.

```note What researchers still argue about
**Do small behavioural priming effects exist?** The Weingarten meta-analysis says yes; the large preregistered replications of famous effects say the dramatic versions do not.

**Is exact replication even possible?** Stroebe and Strack argue no; replication advocates argue that effects which only appear in the original lab are not worth much.

**Questionnaires versus real stakes.** Why framing replicates well in questionnaires but more weakly in consequential choices.

**Emphasis versus equivalence.** In political messages the two kinds of frame blur together, and separating them is hard.
```
