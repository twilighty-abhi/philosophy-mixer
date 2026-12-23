---
title: The bystander effect
minutes: 40
summary: Why the presence of other people can make each person less likely to help, why the most famous example of it is largely a myth, and what video of real street conflicts shows.
---

In 1964 a young woman named Kitty Genovese was murdered in New York. The newspapers reported that 38 of her neighbours watched and did nothing. The story shocked the country and launched a whole field of research on why people fail to help.

Here is the puzzle. Suppose you collapse in the street. Would you rather be seen by one passer-by, or by a crowd of ten?

```check
{"id": "hook", "q": "You collapse in a public place. Based on what you know now, which is more likely to get you help?", "options": ["One passer-by, because a crowd makes everyone wait for someone else", "A crowd, because more people means more chances that someone acts", "It makes no difference"], "answer": 1, "explain": "Probably the crowd, which surprises most people. In laboratory studies each individual is less likely to help when others are present. But video of real public conflicts found that more bystanders went with a higher chance that somebody helped. The lesson explains how both can be true."}
```

If you picked the single passer-by, you are in good company. That is what the classic research seemed to say. The full answer is more interesting.

## What the bystander effect is

The **bystander effect** is the finding that an individual is less likely to help when other people are present. Notice the word *individual*. The claim is about each person's chance of acting, not about whether the victim gets help from someone.

The idea came straight out of the Genovese story. If 38 people could watch a murder and do nothing, perhaps it was not because they were cruel. Perhaps it was *because* there were 38 of them.

## The seizure experiment

Darley and Latané tested this in 1968 with a clever set-up. Students sat alone in separate booths and talked with others over an intercom about student life.

Partway through, one voice, which was really a recording, seemed to have a seizure. The question was simple: would the participant report it, and how fast?

The key variable was how many other people the participant *believed* were on the line. Some thought it was just them and the victim. Some thought one other person could also hear. Some thought four others could.

```study
{"who": "Darley and Latané", "year": "1968", "title": "Bystander intervention in emergencies: diffusion of responsibility. Journal of Personality and Social Psychology, 8(4)", "method": "Students in separate booths talked over an intercom. A recorded voice seemed to have a seizure. The researchers varied how many other listeners the participant believed were present, and recorded whether and how fast they reported it.", "sample": "72 New York University students (59 women, 13 men). Two were dropped for not believing the seizure, leaving 70.", "result": "The more listeners the participant believed were present, the less often and the more slowly they reported. Reported rates of responding before the victim fell silent: 85%, 62% and 31%.", "status": "mixed", "statusNote": "Similar effects appear in many laboratory studies, but the effect is reliable mainly in ambiguous situations and is weaker or reversed in clear, dangerous emergencies. The sample and percentages come from secondary summaries; the paper's own tables were not read.", "href": "https://doi.org/10.1037/h0025589"}
```

```viz bars
{"title": "Share who reported the seizure before the victim fell silent (Darley and Latané 1968)", "series": ["Reported in time"], "groups": [{"label": "Just the victim (11 of 13)", "values": [85]}, {"label": "Victim + 1 other (16 of 26)", "values": [62]}, {"label": "Victim + 4 others (4 of 13)", "values": [31]}], "caption": "Groups show who else the participant believed was on the intercom. Figures from secondary summaries of the paper, which agree with each other. The counts shown do not add up to the 70 people analysed, so treat them as approximate."}
```

The drop is steep. Believing four other people could hear dropped the reporting rate from 85% to 31%, compared with believing you were alone with the victim.

## Why other people hold us back

Researchers offered three reasons, and they can all work at once.

**Diffusion of responsibility** is the sense that responsibility is shared out among everyone present. If you are the only one who can help, it is clearly your job. If five people can help, it is only a fifth your job, or someone else's.

**Pluralistic ignorance** happens when everyone looks at everyone else to work out what is going on. Each person stays calm while they decide. Each sees the others looking calm, and concludes it must not be an emergency. The group talks itself out of acting without anyone saying a word.

**Evaluation apprehension** is the fear of looking foolish in front of others, for example by rushing to help when nothing is wrong.

Latané and Darley also proposed a **five-step model** of helping. To help, a bystander has to: notice the event, interpret it as an emergency, take responsibility, decide how to help, and act. Other people can block any step. A crowd can distract you from noticing, its calm can make you misread the event, and its size can make you feel it is not your responsibility.

```check
{"id": "pluralistic", "q": "Smoke starts coming under a door in a waiting room. Three strangers glance at each other, see that nobody looks worried, and keep reading. Which mechanism is this?", "options": ["Diffusion of responsibility", "Pluralistic ignorance", "Evaluation apprehension"], "answer": 1, "explain": "Pluralistic ignorance. Each person reads the others' calm as a sign that it is not an emergency, even though each of them is privately unsure. The failure is at the interpret step."}
```

## The story that started it is largely wrong

In 2007 Manning, Levine and Collins went back to the archive material on the Genovese case, including the trial record. Use the toggle below to compare the story with what they found.

```viz
bystander-genovese-record
```

```study
{"who": "Manning, Levine and Collins", "year": "2007", "title": "The Kitty Genovese murder and the social psychology of helping: the parable of the 38 witnesses. American Psychologist, 62(6)", "method": "A historical review of archive material on the case, including the trial record.", "sample": "Documentary evidence, not participants.", "result": "No evidence for 38 witnesses, that witnesses saw the murder, or that they stayed inactive. Five apartment witnesses were called at the trial, three of whom had seen Genovese and her attacker together.", "status": "failed", "statusNote": "This status is for the popular claim of 38 passive witnesses, which the record does not support. It says nothing against the laboratory research on bystanders, which is a separate matter.", "href": "https://doi.org/10.1037/0003-066X.62.6.555"}
```

The textbook version was a media simplification. Be careful not to swing to the opposite certainty, though. The later account of a neighbour, Sophie Farrar, phoning the police and going to Genovese is one the authors themselves treat as not conclusive. The safe summary is that the "38 passive witnesses" story is unsupported, not that we now know exactly what happened that night.

```myth
Myth: 38 people watched Kitty Genovese being murdered and did nothing.
Fact: A review of the archive found no evidence for 38 witnesses, for witnesses seeing the murder, or for all of them staying inactive. The famous version was a newspaper simplification.
```

## When the effect shrinks

If the story was wrong, is the effect wrong too? No. But it is conditional.

```study
{"who": "Fischer and colleagues", "year": "2011", "title": "The bystander-effect: a meta-analytic review on bystander intervention in dangerous and non-dangerous emergencies. Psychological Bulletin, 137(4)", "method": "A meta-analysis: a study that pools the results of many earlier experiments to find the overall pattern.", "sample": "105 independent effect sizes from over 7,700 participants.", "result": "Overall, other bystanders reduced helping, with g = -0.35, a small to moderate effect. The effect was weaker when the situation was seen as dangerous, when a perpetrator was present, and when the cost of helping was physical.", "status": "mixed", "statusNote": "The effect is real on average but depends heavily on the situation, so it is best described as conditional rather than universal.", "href": "https://doi.org/10.1037/a0023304"}
```

The effect was also weaker when the other bystanders could offer support: when they were all male, when they were genuine participants rather than actors told to stay passive, and when they were not strangers. The authors explain the danger finding this way: a dangerous emergency is recognised faster and causes more arousal, so people act despite the crowd. That explanation is their interpretation, not something the meta-analysis measured directly.

## What real cameras show

Lab studies use intercoms and staged events. What happens in the street?

Philpot, Liebst, Levine and colleagues analysed CCTV recordings of 219 real public conflicts in the United Kingdom, the Netherlands and South Africa. In 9 of 10 conflicts, at least one bystander stepped in. And more bystanders went with a *higher* chance that someone helped. Intervention rates were similar across the three countries.

```study
{"who": "Philpot, Liebst, Levine and colleagues", "year": "2020", "title": "Would I be helped? Cross-national CCTV footage shows that intervention is the norm in public conflicts. American Psychologist, 75(1)", "method": "Researchers coded CCTV footage of real arguments and fights in public places for whether bystanders intervened.", "sample": "219 public conflicts from the United Kingdom, the Netherlands and South Africa.", "result": "In 9 of 10 conflicts at least one bystander intervened (a university press summary gives 91%). More bystanders went with a greater likelihood that someone helped.", "status": "not-tested", "statusNote": "A single multi-site study that has not yet been widely replicated. It is correlational, and critics note that its definition of intervention is broad, including gestures and calming touches.", "href": "https://doi.org/10.1037/amp0000469"}
```

So how can the lab say "fewer people help" while the cameras say "more people, more help"? They are answering different questions. The intercom study asked whether *this one participant* reported. The CCTV study asked whether *anyone at all* stepped in. Play with the model below to see how both can be true at once.

```viz
bystander-anyone-helps
```

With mild dilution, each person's chance falls but the chance that someone acts still climbs. Only when the dilution is very strong does the overall chance fall too. This is arithmetic, not evidence about which situation the real world is in; for that you need studies like the two above.

```myth
Myth: The bystander effect means people in crowds are callous and do nothing.
Fact: In real public conflicts caught on camera, someone stepped in nine times out of ten, and larger groups were more likely to contain a helper. The effect is about each person's hesitation, not about crowds being heartless.
```

## Who we help

Group membership matters as well. Levine and colleagues ran two real-life experiments in 2005 involving football shirts. In the first, an injured stranger wearing the shirt of the participant's own team was helped more than one wearing a rival team's shirt or a plain sports shirt. In the second, making a broader shared identity salient extended help to people who had previously counted as the other side. It did not extend help to people showing no group signs at all.

This fits the CCTV picture. Other people are not just a crowd that dilutes responsibility. They can also be "us", and "us" tends to help.

## Using this

If you are ever in an emergency with others around, the research points to a practical lesson: the hard steps are usually interpreting and taking responsibility. Saying out loud "this is an emergency" and pointing at one specific person ("you in the blue coat, call an ambulance") removes both barriers at once. That advice follows from the five-step model; it has not been tested as a script in the studies here.

Training can help in some areas. A meta-analysis of 14 studies with 7,881 participants looked at bystander programmes about sexual assault for adolescents and college students. It found a significant effect on bystander intervention, but none on self-reported perpetration. That is one domain, not evidence about bystander training in general.

```note What researchers still argue about
**Lab versus street.** How well do findings from anonymous intercom set-ups carry over to real emergencies on the street, where people can see each other and may know each other?

**What counts as helping.** In video studies, should a gesture or a shout count as intervention, or only a physical act? The answer changes the numbers.

**Online bystanders.** Do people watching harassment on social media behave like bystanders on a street? This is still an open question.
```
