---
title: Culture, WEIRD samples and how reliable is social psychology?
minutes: 45
summary: Who the people in social psychology's studies actually are, what happened when large teams tried to repeat famous findings, and how to sort this module's findings into ones to trust, hold loosely and discard.
---

Over the last seven weeks you have met dozens of studies. Now picture the people who took part in most of them. Many of them were students at American and European universities.

And several of the most famous findings you met have since failed when other researchers tried to repeat them.

Here is a question to start. In 2015 a large team tried to repeat 100 published psychology studies. Almost all the originals had reported a statistically significant result.

```check
{"id": "hook", "q": "What share of the 100 repeated studies gave a statistically significant result again?", "options": ["About 90%", "About 60%", "About 36%"], "answer": 2, "explain": "36%, against 97% of the originals. And on average the effects in the replications were about half the size of the original effects. You will see the full picture below."}
```

This lesson asks two questions about everything in the module. Whose minds were studied? And how many of the results would come out the same if you ran the study again?

## The WEIRD problem

In 2010 Henrich, Heine and Norenzayan published a paper with a memorable title: "The weirdest people in the world?" Their point was about who gets studied.

**WEIRD** stands for **W**estern, **E**ducated, **I**ndustrialised, **R**ich and **D**emocratic. Most behavioural science, they argued, draws its samples from such societies. And on many measures, people from those societies are statistically unusual compared with the rest of humanity.

```study
{"who": "Henrich, Heine and Norenzayan", "year": "2010", "title": "The weirdest people in the world? Behavioral and Brain Sciences, 33(2-3)", "method": "A review of cross-cultural evidence comparing people from WEIRD societies with people from other societies.", "sample": "A review, not a single experiment. Domains covered include visual perception, fairness, cooperation, spatial reasoning, categorisation, moral reasoning, reasoning styles, self-concepts and the heritability of IQ.", "result": "People from WEIRD societies are often unusual, not typical, on these measures. So findings from WEIRD samples cannot be assumed to hold for humans in general.", "status": "failed", "statusNote": "This status refers to the claim the review attacks: that findings from WEIRD samples generalise to everyone. The replication-status file lists that claim as failed. The review itself is not the kind of thing that gets replicated.", "href": "https://doi.org/10.1017/S0140525X0999152X"}
```

Look at that list of domains. Some of them, such as visual perception and reasoning, sound like they should be the same everywhere. That is exactly the point: you cannot know until you check.

Now apply this to the module. Much of what you learned about conformity, obedience, attribution, attraction and helping comes from students at American and European universities. That does not make it wrong. It means that each time a lesson said "people do X", the honest version is "people in these samples did X", and whether people elsewhere do the same is a separate question.

```myth
Myth: If a finding comes from a WEIRD sample, it must be wrong for other people.
Fact: It means you cannot assume it holds elsewhere. It may turn out to be universal, culturally specific, or somewhere in between. Only testing in other populations can tell.
```

Samples matter in a narrower way too. Student samples tend to be small, young and alike in education. A lab effect that shows up reliably in young university students may mostly tell you about young university students.

## Can the results be repeated?

The second problem is reliability. A **replication** is an attempt to repeat a study, usually with new participants, to see whether the same result appears. If a finding is real, a careful replication should usually find it again.

In the 2010s, large teams began testing this systematically. The result became known as the **replication crisis**.

```study
{"who": "Open Science Collaboration", "year": "2015", "title": "Estimating the reproducibility of psychological science. Science, 349(6251)", "method": "Teams repeated 100 studies published in three psychology journals, and compared the results with the originals.", "sample": "100 replication studies.", "result": "36% of the replications were statistically significant, against 97% of the originals. Replication effects were on average about half the size of the original effects.", "status": "mixed", "statusNote": "Matches the replication-status file. The project shows that many results did not repeat, but how many 'failed' depends on how you define success.", "href": "https://doi.org/10.1126/science.aac4716"}
```

That last point is worth seeing for yourself. In the visual below, start with the Open Science Collaboration and change what counts as a replication. Then look at the two Many Labs projects.

```viz
replication-projects-results
```

Depending on the definition, the Open Science Collaboration's success rate runs from 36% to 68%. None of those definitions is the "true" one. Each answers a slightly different question.

Social psychology did worse than cognitive psychology in this project. According to secondary reports, roughly a quarter of the social studies replicated against about half of the cognitive ones. The project's own breakdown was not read for this lesson, so treat those fractions as approximate. Part of the gap may be that the cognitive studies started with larger effects.

```check
{"id": "half", "q": "In the 2015 project, replication effects were on average about half the size of the originals. Which is one likely reason published effects come out bigger than replications?", "options": ["Replication teams are less skilled", "Results that happen to come out large and significant are more likely to be published in the first place", "People have changed since the original studies"], "answer": 1, "explain": "This is the publication bias you met in the aggression lesson. If striking results are more likely to be published, the published record overstates effects, and honest replications come back smaller. The project itself does not settle how much of the shrinkage this explains."}
```

## Many labs, one experiment

The Open Science Collaboration ran each study once. The **Many Labs** projects took a different approach: run the same set of experiments in many labs at once, so you can see both whether an effect is real and whether it varies from place to place.

```study
{"who": "Klein and colleagues (Many Labs 1)", "year": "2014", "title": "Investigating variation in replicability: a 'Many Labs' replication project. Social Psychology, 45(3)", "method": "13 effects were tested in many samples at once, in labs and online, in the US and elsewhere.", "sample": "36 samples (27 lab and 9 online; 25 in the US and 11 elsewhere), 6,344 participants in total.", "result": "10 effects replicated consistently. Imagined contact reducing prejudice had weak support. 2 did not replicate: flag priming and currency priming. Setting and country did not, by and large, predict effect sizes.", "status": "mixed", "statusNote": "Matches the replication-status file. The figures come from summaries of the abstract; the names of the two failures come from the replication-status file.", "href": "https://doi.org/10.1027/1864-9335/a000178"}
```

```study
{"who": "Klein and colleagues (Many Labs 2)", "year": "2018", "title": "Many Labs 2: investigating variation in replicability across samples and settings. Advances in Methods and Practices in Psychological Science, 1(4)", "method": "28 findings were tested with preregistered plans across many samples around the world.", "sample": "125 samples, 15,305 participants, 36 countries and territories.", "result": "15 of 28 (54%) showed a significant effect in the original direction. 21 had smaller effects than the originals. The median effect size fell from d = 0.60 in the originals to d = 0.15.", "status": "mixed", "statusNote": "Matches the replication-status file. Figures come from summaries of the abstract and a university record.", "href": "https://doi.org/10.1177/2515245918810225"}
```

**Preregistration** means writing down your hypotheses and analysis plan before collecting data, so you cannot quietly change them after seeing the results.

Notice one finding from Many Labs 1: whether a sample was in a lab or online, in the US or elsewhere, did not by and large change the results. On the face of it, that counts against the idea that failed replications are mostly caused by small local differences between labs, though researchers still argue about this.

```myth
Myth: The replication crisis shows social psychology is all false.
Fact: Many findings replicated, and some replicated strongly. The problem is knowing which ones. Projects like Many Labs exist to sort them.
```

```myth
Myth: A failed replication means the original researchers cheated.
Fact: A failed replication does not by itself tell you why it failed. A small, noisy effect, a result that depended on its setting, or simple chance in the original can all produce the same outcome.
```

## Sorting this module

So what should you do with the seven weeks behind you? The lists below are the course author's synthesis, checked against the replication-status file where it has an entry. Treat them as a starting point you can argue with.

**Stronger support (still provisional):**

- Mere exposure: liking for familiar things (replicated).
- Intergroup contact and reduced prejudice (replicated, mostly correlational).
- The bystander effect as a *conditional* pattern: real in ambiguous situations, weaker in dangerous ones (mixed overall).

**Hold loosely:**

- Stereotype threat (mixed).
- Dissonance in the classic induced-compliance studies (mixed).
- Milgram's obedience findings (mixed).
- The predictive claims made for the implicit association test (disputed).
- The Stanford prison experiment (disputed).

**Discard in their popular form:**

- "38 witnesses watched Kitty Genovese die and did nothing."
- "Everyone obeys authority."
- "The Stanford prison experiment shows that bad situations turn ordinary people evil."

Social loafing, group polarisation, hidden profiles and minimal group effects have no entry in the replication-status file and were not checked here, so they are left off the lists.

Two cautions about using these lists. "Hold loosely" does not mean "false". It means the evidence is mixed or disputed, so you should not lean much weight on the finding, and you should expect the picture to keep changing. And "discard in their popular form" applies to the popular *story*, not to all the research nearby. The Genovese myth is gone, but the conditional bystander effect is still there.

## How to judge a claim from now on

When you meet a new social psychology finding, in this course or in a news story, run through six questions:

1. **How big was the sample?** Small samples produce noisy results.
2. **Was it preregistered?** If not, the analysis may have been shaped by the data.
3. **Has an independent team replicated it?** One study is a lead, not a fact.
4. **How big is the effect?** A significant but tiny effect may not matter in life.
5. **Who were the participants?** WEIRD students, or a wider population?
6. **Does the task resemble real life?** A noise blast is not a punch; a word count is not a feeling.

Reforms such as preregistration, registered reports, larger samples and data sharing are now changing how studies are done. The hope is that newer studies will be more trustworthy, though that has to be judged study by study too.

```note What researchers still argue about
**Hidden moderators or false positives?** When a replication fails, was the original effect never real, or does it depend on conditions that differed between labs? Many Labs 1 found setting mattered little, but the debate continues.

**Widening the sample.** Can findings from Western samples be extended simply by adding non-WEIRD samples at scale, or do some questions need to be rethought from the start?

**Teaching disputed classics.** How should a course handle studies, like the Stanford prison experiment, that are disputed but were hugely influential? This module's answer has been to teach them with their critiques.
```
