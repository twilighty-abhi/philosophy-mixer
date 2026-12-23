---
title: Milgram's obedience studies and the modern reanalysis
minutes: 40
summary: What Stanley Milgram's shock experiments actually found, why "65% of people obey" is the wrong takeaway, and how newer work on the prods, the archives and the tapes changes the story.
---

A man in a grey lab coat stands beside you. In front of you is a machine with a row of switches, marked from 15 volts up to 450. In the next room, a man you met a few minutes ago is strapped to a chair. Each time he gets an answer wrong, you are to give him a stronger shock.

He starts to complain. Then to shout. You turn round. The man in the coat says, evenly, "The experiment requires that you continue."

```check
{"id": "hook", "q": "Across all of Milgram's analysable conditions (740 people in total), roughly what share went all the way to 450 volts?", "options": ["About 65%", "About 44%", "About 10%"], "answer": 1, "explain": "43.6% overall. The famous 65% comes from one condition, the first published study. Other set-ups produced rates as low as 1 in 40."}
```

If you guessed 65%, you guessed the number most textbooks print. It is a real number, but it belongs to one version of the experiment. The full picture is more varied, and more interesting.

## What Milgram did

**Obedience** means carrying out an instruction from someone you see as an authority. In work published from 1963, the psychologist Stanley Milgram set out to measure it.

People were recruited for what they were told was a study of learning and punishment. Each real participant became the "teacher". The "learner" was a **confederate**, an actor working with the experimenter, who sat in another room. For each wrong answer the teacher pressed a switch on a shock generator, starting at 15 volts and going up in steps to 450.

No shocks were actually delivered. The learner's protests were part of the act. But the teachers did not know that, or at least were not told it.

When a teacher hesitated, the experimenter used four fixed **prods**, in order:

1. "Please continue."
2. "The experiment requires that you continue."
3. "It is absolutely essential that you continue."
4. "You have no other choice, you must go on."

## The headline result

In the first published study, 40 men aged 20 to 50 from New Haven and nearby took part. Twenty-six of them, 65%, went all the way to 450 volts. The other 14 defied the experimenter at some point.

These were not cold people. Many sweated, trembled or protested while carrying on. The situation put them in real conflict, and that conflict is part of the finding.

```study
{"who": "Milgram", "year": "1963", "title": "Behavioral study of obedience. Journal of Abnormal and Social Psychology, 67(4), 371-378", "method": "Participants, as 'teachers', gave what they believed were rising electric shocks to a confederate 'learner' for wrong answers. An experimenter used four fixed prods when they hesitated.", "sample": "40 men aged 20 to 50 from New Haven and the surrounding area.", "result": "26 of 40 (65%) went to the maximum of 450 volts; 14 defied the experimenter at some point.", "status": "mixed", "statusNote": "The behaviour recurs: a partial replication in 2009 found similar rates. But how uniform the original procedure was, and what the behaviour means, are both disputed.", "href": "https://doi.org/10.1037/h0040525"}
```

## Not one experiment, but many

Milgram did not run one study. He ran a long series of variations. A 2014 synthesis by Haslam, Loughnan and Perry counted 23 conditions. In the 21 that could be analysed the same way, with 740 participants in total, 43.6% went to the maximum voltage.

The rate swung a great deal depending on the set-up. Choose a condition below.

```viz
milgram-conditions
```

Look at what moves the number. When the learner was physically close, 16 of 40 went to the end. When the teacher had to touch the learner's hand to the shock plate, 12 of 40. When the experimenter was absent, 9 of 40. When other teachers refused, 4 of 40. When teachers could choose any shock level they liked, 1 of 40.

That last one matters. Left to themselves, almost nobody chose to give the highest shock. The behaviour came from the situation, and small changes to the situation changed it a lot.

```myth
Myth: Milgram showed that about two thirds of people will obey any authority.
Fact: The 65% comes from one condition. Across 21 conditions the overall rate was 43.6%, and some versions produced single-digit rates, such as 1 of 40 when teachers chose the shock level themselves.
```

## Would people still do it?

Full repeats are now blocked by research-ethics rules. In 2009 the psychologist Jerry Burger found a workaround. He reran one of Milgram's conditions but stopped at 150 volts, the first point where the learner protests.

The logic is clever. In Milgram's data, 79% of the people who went past 150 volts carried on to the end. So 150 volts is a reasonable point at which to estimate who would have gone all the way, without putting anyone through the rest.

```study
{"who": "Burger", "year": "2009", "title": "Replicating Milgram: Would people still obey today? American Psychologist, 64(1), 1-11", "method": "A partial replication of one of Milgram's conditions, stopped at 150 volts for ethical reasons.", "sample": "70 adults.", "result": "Obedience rates were 'only slightly lower' than Milgram's. Men and women did not differ. A confederate who refused did not reduce obedience.", "status": "mixed", "statusNote": "It shows the behaviour can still be produced. Because it stops at 150 volts, it cannot say how many would have gone to 450, which limits the comparison.", "href": "https://doi.org/10.1037/a0010932"}
```

A research digest from the British Psychological Society reports that about 70% of Burger's participants continued past 150 volts, against 82.5% in Milgram's version. Those exact figures come from that secondary report, not the paper's summary.

## Was it really obedience?

Here is where the modern story turns. Go back to the four prods. Only the fourth, "You have no other choice, you must go on", is clearly an order. The first three are requests and appeals to the needs of the experiment.

If people were simply obeying orders, the order should work best. It worked worst. In Burger's replication, as reported by Haslam and colleagues, the share of people who continued after each prod fell steeply.

```viz bars
{"title": "Share who continued after each prod (Burger 2009, as cited by Haslam and colleagues)", "series": ["Continued"], "groups": [{"label": "Prod 1: please continue", "values": [64]}, {"label": "Prod 2: experiment requires", "values": [46]}, {"label": "Prod 3: absolutely essential", "values": [10]}, {"label": "Prod 4: no other choice", "values": [0]}], "caption": "The only prod that is a direct order was the least effective: nobody continued after it. These figures are quoted from a later paper, not from Burger's own summary."}
```

```check
{"id": "prod", "q": "Why does the prod 4 result matter for how we read Milgram's studies?", "options": ["It shows people stopped because they got tired", "It suggests people were not simply following orders, since the one true order worked worst", "It proves the shocks were fake"], "answer": 1, "explain": "If obedience to orders were the whole story, the direct order should have been most powerful. It was the least. That fits better with people carrying on because they accepted the experiment's goals."}
```

Haslam, Reicher and colleagues offer an alternative they call **engaged followership**. On this view, people kept going not because they surrendered their judgement to a man in a coat, but because they identified with the scientific project and trusted the person running it. They thought they were helping something worthwhile.

To test this, Haslam, Reicher and Birney ran a new experiment in 2014. It did not use shocks. In an online task, people chose negative words to describe pictures of groups, and received one of the four prods.

```study
{"who": "Haslam, Reicher and Birney", "year": "2014", "title": "Nothing by mere authority: Evidence that in an experimental analogue of the Milgram paradigm participants are motivated not by orders but by appeals to science. Journal of Social Issues, 70(3)", "method": "An online analogue task, not shocks: participants described pictures of groups with negative words and were given one of Milgram's four prods.", "sample": "100 participants, 25 per prod.", "result": "Carrying on was predicted by how much a prod appealed to scientific goals, and negatively by how much it was an order.", "status": "not-tested", "statusNote": "A single analogue study with no independent replication found. The engaged-followership reading is contested.", "href": "https://doi.org/10.1111/josi.12072"}
```

Be clear about what this is. It is one study on a very different task. It supports the reinterpretation; it does not settle it.

## What the archives and tapes show

A second line of criticism looks at what actually happened in the lab.

A 2013 study by Gibson analysed audio recordings from two of Milgram's conditions. It found that participants could draw the experimenter into negotiation, and that this led to some quite large departures from the standard procedure. It also noted that the fourth prod was ineffective.

```study
{"who": "Gibson", "year": "2013", "title": "Milgram's obedience experiments: A rhetorical analysis. British Journal of Social Psychology, 52(2)", "method": "Analysis of audio recordings of sessions from two conditions: one with voice feedback from the learner, one with women as participants.", "sample": "Recorded sessions from two of Milgram's conditions.", "result": "Participants negotiated with the experimenter, producing quite radical departures from the scripted procedure. The fourth prod was ineffective.", "status": "not-tested", "statusNote": "This is an analysis of archive recordings, not an experiment, so replication in the usual sense does not apply.", "href": "https://doi.org/10.1111/j.2044-8309.2011.02070.x"}
```

The journalist and psychologist Gina Perry went through Milgram's papers and interviewed former participants for her book *Behind the Shock Machine*. According to reviews and secondary reports, she argues that the procedure was less uniform than the published papers suggest, and that some participants doubted the shocks were real. The fact-check for this course could not read the book, so treat those specific claims as unconfirmed.

One piece of that argument has been published as a paper. Perry and colleagues reanalysed an unpublished test run by Milgram's assistant. According to the paper's summary, people who believed the learner was really in pain were more likely to defy the experimenter, and people who were sceptical were more likely to go on. The detailed counts were not checked for this course.

Put together, these suggest that the clean "65% obeyed" figure hides a messier, negotiated situation.

```myth
Myth: Milgram's procedure was a fixed script, identical for every participant.
Fact: Audio recordings show participants negotiating with the experimenter, and the experimenter sometimes departing from the script. How much this varied is still being worked out.
```

## What you can safely conclude

Strip away the popular version, and a few things still stand.

Ordinary people, in a situation built to pull them along step by step, will do things to another person that they would not choose to do on their own. That is a real and repeatable finding.

But the amount depends heavily on the details: how close the victim is, whether the authority is present, and above all whether other people refuse. And newer evidence suggests that "blind obedience to orders" may not be the right description. The prods that appealed to the needs of the experiment kept people going; the one direct order did not.

The studies also changed science itself. They helped drive modern rules on informed consent and debriefing, although Milgram argued that most participants were glad to have taken part.

```note What researchers still argue about
**Obedience or identification?** Did people carry on because they deferred to authority, or because they identified with the scientific project? The prod evidence points to the second, but the key new experiment is a single analogue study.

**How many believed it?** Archival work suggests some participants doubted the shocks were real, and that doubt may have made carrying on easier. How common this was is unclear.

**The ethics trade-off.** How much distress is acceptable for this kind of insight? Today's ethics rules block full replications, which is why the modern repeat stopped at 150 volts and why some questions may never be tested directly.
```
