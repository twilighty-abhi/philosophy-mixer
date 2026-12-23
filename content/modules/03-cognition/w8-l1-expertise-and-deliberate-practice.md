---
title: Expertise and deliberate practice
minutes: 40
summary: What do experts actually have that novices lack, and how much of it comes from practice? This lesson covers chunking and pattern recognition, the deliberate-practice claim and the evidence that weakens its strong form, and when expert intuition can be trusted.
---

A chess master glances at a position from the middle of a real game for five seconds. Then the board is cleared. The master puts almost every piece back in the right place.

Now the same number of pieces is scattered on the board at random, positions that would never occur in a game. The master looks for five seconds again, and this time does barely better than a beginner.

```check
{"id": "hook", "q": "What does the chess master's pattern of results suggest?", "options": ["Masters have an unusually large memory in general", "Masters have learned a huge stock of meaningful patterns from real games, which only helps when the position contains those patterns", "Masters were not trying on the random boards"], "answer": 1, "explain": "If masters simply had better memories, they would beat beginners on random boards too. The advantage mostly disappears when the patterns of real games are removed, which points to stored knowledge, not a bigger memory span."}
```

That one experiment changed how psychologists think about expertise. It also sets up the question everyone wants answered: is expertise just a matter of putting in the hours?

## Expertise is specific

The first lesson from research on experts is that expertise is not general brilliance. It belongs to a domain. Early studies of chess players by de Groot found that masters did not search through many more possible moves than weaker players. What they did differently was see good moves first, and remember positions better.

## Chunking: what experts store

William Chase and Herbert Simon (1973) ran the experiment in the opening. They asked players of different strengths to rebuild real and random chess positions after a brief look.

```study
{"who": "Chase and Simon", "year": "1973", "title": "Perception in chess. Cognitive Psychology", "method": "Players of different strengths briefly viewed chess positions, either from real games or with pieces placed at random, and then reconstructed them from memory.", "sample": "Three players in the main study: a master, a strong club player (Class A) and a beginner. This comes from a secondary summary; the paper was not opened.", "result": "The master recalled real game positions far better than the others. With random positions, the advantage largely disappeared.", "status": "replicated", "statusNote": "The real-versus-random pattern recurs in later work. A small but real expert advantage with random positions has also been reported (Gobet and Simon 1996, known here only from a secondary summary). No formal replication project was found.", "href": "https://doi.org/10.1016/0010-0285(73)90004-2"}
```

Their explanation was **chunking**. A **chunk** is a familiar group of items that you store and recall as one unit. For you, "FBI" is one chunk, not three letters. Chase and Simon proposed that chess masters hold tens of thousands of chunks in long-term memory: familiar configurations of pieces, pieces that often sit together in real games. Each chunk takes up only one slot in working memory. So the master is not remembering each piece separately, but a handful of familiar groups.

On this view, expertise is largely **pattern knowledge**, not a bigger memory.

```myth
Myth: Experts have better memories in general.
Fact: Their advantage is knowledge of the patterns in their own domain. Take the patterns away, as with random chess positions, and most of the advantage goes.
```

## Experts see deep structure

The same idea shows up in physics. Chi, Feltovich and Glaser (1981) gave physics problems to experts and novices and asked them to sort the problems into groups.

Novices grouped problems by **surface features**: "these two both have a slope in them." Experts grouped them by **underlying principle**: "these two are both conservation of energy." The size of the expert group could not be confirmed, but the contrast between surface and deep structure has been reused in many later studies.

So experts do not just know more facts. They see a problem in terms of the principles that will solve it.

## The deliberate-practice claim

Where does expert knowledge come from? The most influential answer came from Anders Ericsson and his colleagues.

```study
{"who": "Ericsson, Krampe and Tesch-Römer", "year": "1993", "title": "The role of deliberate practice in the acquisition of expert performance. Psychological Review", "method": "Violin students at the Music Academy of West Berlin were interviewed about how much they had practised over their lives and kept a practice diary for a week. Three groups were compared: the best students, good students, and students training to be music teachers.", "sample": "Three groups of 10 violinists (30 in total), according to a later account of the study. The paper also included pianists, which was not checked.", "result": "By age 18, the best group had an estimated average of about 7,410 hours of practice alone, compared with about 5,301 for the good group.", "status": "mixed", "statusNote": "A 2019 replication with 39 violinists did not reproduce the core finding (see below). The hours were estimated from memory, years later.", "href": "https://doi.org/10.1037/0033-295X.100.3.363"}
```

```viz bars
{"title": "Estimated hours of solo practice by age 18 (Ericsson and colleagues 1993)", "series": ["Estimated practice hours"], "groups": [{"label": "Best violinists", "values": [7410]}, {"label": "Good violinists", "values": [5301]}], "unit": " h", "max": 8000, "caption": "Averages of about 7,410 and about 5,301 hours, estimated by the students themselves. Notice that neither number is 10,000."}
```

**Deliberate practice** means structured activity aimed at improving a specific part of your performance, with feedback, usually designed by a coach or teacher. It is not the same as playing for fun, or repeating what you already do well. It targets weaknesses, and it is usually effortful.

What about the famous "10,000 hours"? That figure is a later popularisation. It could not be traced to a specific result in the 1993 paper.

```myth
Myth: 10,000 hours of practice makes anyone an expert.
Fact: The number is a popular simplification, not a law. The best violinists in the original study had an estimated 7,410 hours by age 18, people differ widely in how many hours they need, and practice explains a modest share of differences in skill.
```

## How much do hours really explain?

If practice were the whole story, then knowing how much someone had practised would tell you almost everything about how good they are. In 2014, Macnamara, Hambrick and Oswald pooled the research in a **meta-analysis**, a study that combines the results of many earlier studies.

They measured how much of the **variance** in performance practice could explain. Variance is the spread of differences between people. "Practice explains 26%" means that 26% of the differences in skill between people line up with differences in how much they practised. The other 74% come from something else.

Pick a domain below and look at the highlighted people, who all practised about the same amount.

```viz
expertise-practice-variance
```

```check
{"id": "variance", "q": "In the 2014 meta-analysis, deliberate practice explained about 26% of the differences in performance in games. What does that mean?", "options": ["Practice matters, but most of the differences between people come from other things", "People who practise reach 26% of their potential", "Practice explains almost everything about skill in games"], "answer": 0, "explain": "26% of the variance is a real, substantial share, but it leaves about three-quarters unexplained. And games were the domain where practice explained the most; in professions it was under 1%."}
```

Practice mattered most in games (26%), music (21%) and sports (18%), and much less in education (4%) and professions (under 1%). The strongest effects also depended on how practice was measured, which was often by people recalling their past practice.

Ericsson disputed the meta-analysis. He argued that many of the included studies did not measure deliberate practice as he defined it. (His response is known here only through a secondary search, not from reading it.) So the wider debate stays contested.

## The violin study, re-run

```study
{"who": "Macnamara and Maitra", "year": "2019", "title": "The role of deliberate practice in expert performance: revisiting Ericsson, Krampe and Tesch-Römer (1993). Royal Society Open Science", "method": "A replication of the violin study, with a double-blind procedure and improved analyses.", "sample": "39 violinists.", "result": "The core finding, that accumulated deliberate practice lined up with each skill level, was not replicated. Practice still had a substantial effect, but a considerably smaller one than in the original. Practice designed by a teacher explained no more than practice in general.", "status": "mixed", "statusNote": "This is itself a replication, and its interpretation is contested by Ericsson.", "href": "https://doi.org/10.1098/rsos.190327"}
```

Other researchers argue that working memory capacity, intelligence, the age you start and genetics all contribute (Hambrick and colleagues 2014). Guillermo Campitelli and Fernand Gobet (2011) described deliberate practice as **necessary but not sufficient**. In chess, their survey suggested a minimum of about 3,000 hours of deliberate practice to reach master level, with individuals differing enormously in how many hours they needed. A range of roughly 800 to 24,000 hours among grandmasters has been reported in a review by Hambrick and colleagues; that figure comes from a summary and was not checked against the paper.

```myth
Myth: Practice just means repetition.
Fact: Deliberate practice targets specific weaknesses with feedback. Repeating what you can already do comfortably is not the same thing.
```

## When can you trust an expert's gut?

In 2009 Daniel Kahneman and Gary Klein, one a sceptic about expert intuition and the other a believer in it, wrote a joint paper subtitled "a failure to disagree". They found they agreed on the conditions.

Intuitive judgement is more likely to be reliable when two things hold. First, the environment must be regular enough to be predictable. Second, the person must have had a long chance to learn its regularities, through fast, clear feedback.

Chess, firefighting and anaesthesiology often meet both conditions. Long-term political or stock forecasting often does not: the patterns are weak and feedback is slow or unclear. An expert in an irregular field can be very confident and still not reliable.

```myth
Myth: Experience always improves judgement.
Fact: Experience improves judgement mainly in environments with regular patterns and quick, clear feedback.
```

## When expertise gets in the way

Expertise has a cost. A familiar solution can block a better one.

```study
{"who": "Bilalić, McLeod and Gobet", "year": "2008", "title": "Why good thoughts block better ones: the mechanism of the pernicious Einstellung (set) effect. Cognition", "method": "Chess experts solved problems that had a familiar solution and a shorter, better one, while an eye tracker recorded where they looked.", "sample": "Chess experts. The exact number is not given in the research brief.", "result": "Players who found the familiar solution kept their attention on that familiar pattern, and missed the better solution, even though they believed they were searching for alternatives.", "status": "not-tested", "statusNote": "The same research group has an additional study, but no independent replication was confirmed.", "href": "https://doi.org/10.1016/j.cognition.2008.05.005"}
```

This is the **Einstellung effect**: a habitual solution blocking a better one. It is the expert's version of the mental set from last lesson. And notice the players' belief that they were still searching. Their own sense of what they were doing was wrong.

## Putting it together

Experts have something real: a large store of domain-specific patterns that lets them see structure fast. Practice builds that store, and the right kind of practice matters. But hours alone do not explain most of the differences between people, the famous 10,000 figure is not a law, and expert intuition is only as good as the feedback that trained it.

```note What researchers still argue about
**How much does practice explain?** Ericsson's side holds that properly measured deliberate practice explains most differences. The meta-analytic side holds that it explains a smaller share and that talent, starting age and cognitive abilities matter.

**Is there a threshold?** Some argue that a minimum level of ability is needed, and beyond it practice dominates. The evidence is mixed.

**Why does it vary by domain?** Practice seems to matter more in highly structured, stable domains (games, music) than in less structured ones (professions). Exactly why is open.
```
