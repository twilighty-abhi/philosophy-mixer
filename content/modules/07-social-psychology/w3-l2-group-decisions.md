---
title: "Group decisions: groupthink, polarisation and hidden profiles"
minutes: 40
summary: Why groups often decide worse than they could, how discussion tends to circle the facts everyone already knows, why groups drift to extremes, and why the famous idea of groupthink has less evidence behind it than its fame suggests.
---

Three sensible people sit on a hiring panel. Between them they know everything needed to pick the best candidate. Each knows some things the others do not.

They talk for an hour, agree warmly, and choose the wrong person. Nobody was lazy or stupid. Nobody hid anything on purpose.

```check
{"id": "hook", "q": "In group discussions, which kind of information tends to get talked about most?", "options": ["Facts only one member knows, because they are new to the others", "Facts that everyone already knows", "Both kinds about equally"], "answer": 1, "explain": "Shared facts dominate discussion. That is the root of the hidden profile problem: the unique facts, which are often the ones the group most needs, tend not to come up."}
```

The promise of a group is that it pools knowledge and catches each other's mistakes. Whether that happens depends on how information actually flows in the room.

## Hidden profiles

In 1985 the psychologists Stasser and Titus ran a simulated political caucus. Group members each read descriptions of candidates before meeting. The descriptions were partial, and each member's set was biased against the best candidate. The best candidate could only be identified if the group pooled facts that were spread across different members.

That is not what happened. Discussion was dominated by the information members held in common, and by information that supported what members already preferred. Groups chose the candidate that most members had favoured beforehand, not the best one. Discussion reinforced members' distorted pictures instead of correcting them.

Later researchers named this the **hidden profile** problem: the best option is hidden from each member individually, and only becomes visible when the group pools its unshared information.

Try one yourself. Each member below alone prefers Candidate A. Click facts to raise them in the meeting, or use the buttons.

```viz
group-hidden-profile
```

Notice what the "typical meeting" button does. If the group discusses only what everyone already knows, it will confidently confirm the wrong choice. The facts that would change the answer are each held by one person, and so are each mentioned least.

```study
{"who": "Stasser and Titus", "year": "1985", "title": "Pooling of unshared information in group decision making: Biased information sampling during discussion. Journal of Personality and Social Psychology, 48(6), 1467-1478", "method": "A political caucus simulation. Members read partial candidate descriptions, biased against the best candidate, then discussed as a group.", "sample": "Group sizes and number of groups were not confirmed for this course.", "result": "Discussion was dominated by shared information and by information supporting existing preferences. Groups chose the candidate most members already favoured, not the best one.", "status": "replicated", "statusNote": "A 2012 meta-analysis of 65 studies (101 effects, 3,189 groups) found groups mentioned more shared than unique information, and hidden-profile groups were eight times less likely to find the solution than groups given full information.", "href": "https://doi.org/10.1037/0022-3514.48.6.1467"}
```

That meta-analysis, by Lu, Yuan and McLeod in 2012, is what turns one experiment into a reliable pattern. Across 3,189 groups, the hidden profile made groups eight times less likely to reach the right answer.

Why does shared information win? The simplest reason is arithmetic: if three people know a fact, three people can mention it, while a unique fact has only one chance. It is also often suggested that shared facts feel more credible, because others confirm them, and that discussion rewards agreement. Those last two explanations were not checked against specific studies for this course.

You can see the same structure outside the lab. A hiring panel where each interviewer asked different questions. A family deciding where an elderly parent should live, where each sibling has had different conversations with them. A project team where each person spoke to different customers. In each case, the decisive facts may be scattered, one per person, while the conversation keeps returning to what everyone already knows.

```myth
Myth: A bigger group means more of the available information gets used.
Fact: Groups tend to discuss what everyone already knows. Unique facts, often the ones that matter most, are the least likely to come up.
```

## Group polarisation

A second pattern is about where groups end up, not what they discuss.

**Group polarisation** is the tendency for a group, after discussion, to move to a more extreme position in the direction its members already leaned. A group of mildly cautious people becomes more cautious. A group of mildly bold people becomes bolder.

You will often read that the effect was first noticed as a "risky shift", with groups appearing to take more risks than individuals, and that this was later seen as one case of a more general shift towards whichever pole the group started nearer. That history is the standard textbook account; the early studies were not checked for this course.

```check
{"id": "polar", "q": "A group of friends who each mildly distrust a new phone app discuss it for an evening. Going by group polarisation, where are they likely to end up?", "options": ["More neutral, as they balance each other out", "More strongly distrustful than they started", "Split into two camps"], "answer": 1, "explain": "Polarisation pushes a group further in the direction it already leaned. It is not the same as a group splitting apart, despite the everyday meaning of the word."}
```

There are two main explanations:

- **Persuasive arguments.** In discussion you hear new arguments, and most of them point the way the group already leans. Hearing more reasons for your view strengthens it.
- **Social comparison.** People want to be seen as at least as committed to the group's view as everyone else, so they shift a little further to stay in step.

```study
{"who": "Isenberg", "year": "1986", "title": "Group polarization: A critical review and meta-analysis. Journal of Personality and Social Psychology, 50(6), 1141-1151", "method": "A review and meta-analysis of studies from 1974 to 1982 testing the social comparison and persuasive arguments explanations.", "sample": "Studies published between 1974 and 1982.", "result": "Secondary summaries report that both mechanisms were supported. The paper's own summary could not be fully retrieved for this course.", "status": "replicated", "statusNote": "A meta-analytic review. The conclusion that both mechanisms operate rests on secondary summaries, so treat the details as less certain.", "href": "https://doi.org/10.1037/0022-3514.50.6.1141"}
```

```myth
Myth: Polarisation means a group always moves towards more risk.
Fact: It moves towards whichever direction the group already leaned. A cautious group gets more cautious.
```

## Groupthink

The best-known idea in this area is **groupthink**. In 1972 Irving Janis described it as a way of thinking in close-knit groups, where the wish for agreement overrides a realistic look at the options. His book, *Victims of Groupthink*, built the idea from historical case studies.

The concept has been hugely influential. The evidence is a different matter.

Case studies chosen after a disaster are a weak test. If you pick famous failures and look for signs of excessive agreement, you will probably find them. You need to know whether the same signs appear in groups that decided well.

When researchers did test it, the results were patchy. A meta-analysis by Mullen and colleagues in 1994 found no significant overall effect of group **cohesiveness**, how close-knit a group is, on the quality of its decisions. But it did find two narrower patterns: more cohesive groups made poorer decisions when they had a directive leader, and when their closeness came from members liking each other rather than from commitment to the task.

A later review by Esser in 1998 described a small but growing body of tests and concluded that most of the theory's ideas remained untested.

```study
{"who": "Janis", "year": "1972", "title": "Victims of Groupthink. Houghton Mifflin", "method": "A book analysing historical cases.", "sample": "Selected historical cases, chosen after the fact.", "result": "Proposed that cohesive groups seeking agreement fail to appraise options realistically.", "status": "disputed", "statusNote": "Influential, but a 1994 meta-analysis found no overall effect of cohesiveness on decision quality, only effects under directive leadership and when cohesion rested on liking. A 1998 review said most of the theory remained untested."}
```

So groupthink is a useful word with only partial support. Close-knit groups are not doomed. Close-knit groups with a leader who pushes a view, or whose bond is about liking each other more than the job, may be at more risk.

```myth
Myth: Groupthink is an established law: cohesive groups make bad decisions.
Fact: Overall, cohesion was not linked to worse decisions in a 1994 meta-analysis. Problems showed up only under a directive leader, or when cohesion rested on liking rather than the task.
```

## Making groups decide better

The hidden profile results suggest the main fix: get unshared information onto the table before the group starts converging. Commonly recommended procedures include:

- Have each person write down what they know, or their own estimate, **before** discussion starts.
- Ask explicitly for facts that only one person has.
- Assign someone to argue the other side.
- Have the most senior person speak last, so their view does not set the direction.

These follow from the research above, but the evidence for each specific procedure was not reviewed for this course. The underlying point is solid: a group is only as good as the information that actually gets said out loud.

This lesson also connects to the first two weeks. Conformity pressure, from Asch's lesson, is part of why unique facts and dissenting views go unspoken: raising a fact that cuts against the emerging view means being the odd one out. And attribution errors, from week 2, affect how members read each other. A colleague who keeps pushing an unpopular point may be judged as stubborn, when in fact they hold information nobody else has.

```note What researchers still argue about
**Is cohesion good or bad?** The evidence is mixed. Cohesion seems harmless or helpful in many groups, and risky in some conditions.

**Surfacing hidden information reliably.** Researchers still look for procedures that make groups share unique facts consistently, not just in the lab.

**Online discussion.** How do social media and online groups change polarisation compared with face-to-face groups? This is actively debated.
```
