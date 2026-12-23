---
title: Self-report, surveys and what people can tell you
minutes: 40
summary: Much of psychology rests on asking people about themselves. This lesson shows how a single word, the answer options or the wish to look good can change what people say, and asks how well anyone can report the real reasons for what they do.
---

Two groups of people watch the same film of a car crash. Afterwards, one group is asked: "About how fast were the cars going when they **hit** each other?" The other is asked: "About how fast were the cars going when they **smashed into** each other?"

Same film. Same cars. One word different.

```check
{"id": "hook", "q": "What do you predict happened to the speed estimates?", "options": ["No difference: people remember what they saw", "The 'smashed' group gave higher estimates", "The 'hit' group gave higher estimates"], "answer": 1, "explain": "The 'smashed' group estimated higher speeds, 40.8 mph against 34.0 mph for 'hit' in the original study. A single verb shifted what people reported seeing."}
```

If one word can move an answer like that, how much should you trust what people tell you about themselves? That question matters, because a huge share of psychology is built on asking.

## What self-report is

**Self-report** is any data that comes from people describing their own feelings, behaviour or experience: questionnaires, interviews, diaries.

It has real strengths. It is cheap, and for some things it is the only way in. Nobody else can measure your pain or your mood directly. But self-report is easily shaped by how it is collected, and this lesson is a tour of the main ways.

## A word changes the memory

```study
{"who": "Loftus and Palmer", "year": "1974", "title": "Reconstruction of automobile destruction: an example of the interaction between language and memory. Journal of Verbal Learning and Verbal Behavior", "method": "Students watched short films of traffic accidents, then answered questions. The key question asked how fast the cars were going when they 'smashed', 'collided', 'bumped', 'hit' or 'contacted' each other. In a second experiment, people were asked a week later whether they had seen broken glass.", "sample": "Experiment 1: 45 students. Experiment 2: 150 students, 50 per condition.", "result": "Mean speed estimates rose with the force of the verb, from 31.8 mph for 'contacted' to 40.8 mph for 'smashed'. A week later, 16 of 50 in the 'smashed' group said they had seen broken glass, against 7 of 50 for 'hit' and 6 of 50 in a control group. There was no broken glass in the film.", "status": "mixed", "statusNote": "The broader misinformation effect is well established. But four later attempts at this specific verb effect did not reproduce it cleanly: their effects were much smaller (d from 0.07 to 0.22, against about 0.40 originally), and one reversed.", "href": "https://doi.org/10.1016/S0022-5371(74)80011-3"}
```

Here are the speed estimates from the first experiment.

```viz bars
{"title": "Average speed estimate by verb (Loftus and Palmer 1974, experiment 1)", "series": ["Mean estimate"], "groups": [{"label": "smashed", "values": [40.8]}, {"label": "collided", "values": [39.3]}, {"label": "bumped", "values": [38.1]}, {"label": "hit", "values": [34.0]}, {"label": "contacted", "values": [31.8]}], "unit": " mph", "max": 50, "caption": "The verbs implying more force produced higher estimates. All five groups watched the same films."}
```

And here is the follow-up, a week later, on a detail that was never there.

```viz bars
{"title": "Said yes to 'Did you see any broken glass?' a week later (Loftus and Palmer 1974, experiment 2)", "series": ["Said yes"], "groups": [{"label": "Asked with 'smashed'", "values": [32]}, {"label": "Asked with 'hit'", "values": [14]}, {"label": "Control group", "values": [12]}], "caption": "16, 7 and 6 people out of 50 in each group. No broken glass appeared in the film."}
```

Two lessons sit in this study. The first is about memory, which module 3 picks up: a question asked after an event can change what people later remember. The second is about measurement. The wording of a question is not a neutral window onto what people know. It is part of the measurement, and it can push the answer.

Be careful with the status, though. The general finding, that misleading information after an event can distort memory, is well supported. The exact verb effect from this paper has been harder to reproduce. Both of those statements are true at once.

## Questions are conversations

Schwarz (1999) reviewed a wider set of problems under one idea: people treat a survey question as part of a conversation. In ordinary conversation, you assume the other person's words and choices carry meaning, so you look for clues about what they want to know. Respondents do the same with surveys. They read meaning into:

- **the wording** of the question,
- **the response scale**, since the range of options hints at what counts as normal,
- **the order of questions**, and what was asked just before.

```study
{"who": "Schwarz", "year": "1999", "title": "Self-reports: how the questions shape the answers. American Psychologist, 54(2), 93-105", "method": "A review of research on how features of a questionnaire affect people's answers.", "sample": "Many studies reviewed; not a single sample.", "result": "Respondents infer what the researcher means from the wording, the response options, the order of questions and the preceding questions, so the format of a question can change what people report about their own behaviour.", "status": "not-tested", "statusNote": "A review, not a single finding. Its publication details were checked; how robust each pattern is across later studies was not checked for this course.", "href": "https://doi.org/10.1037/0003-066X.54.2.93"}
```

The response scale is the least obvious of these. Suppose you are asked how many hours a day you spend on your phone. You probably do not know the exact figure, so you estimate. If the options run from "up to half an hour" to "more than two and a half hours", that range quietly suggests what a typical answer looks like. A different range suggests something else.

The model below shows how this could play out. It is not Schwarz's data; it is a picture of the mechanism.

```viz
survey-scale-shift
```

## Looking good: social desirability

**Social desirability bias** is the tendency to answer in ways that make you look good. It is strongest on sensitive topics: drug use, prejudice, whether you voted.

Researchers reduce it with **anonymity**, with **indirect measures** that do not ask the sensitive question head-on, with **randomised-response techniques**, and by measuring **behaviour** instead of asking about it.

```myth
Myth: Anonymous surveys remove all bias.
Fact: Anonymity reduces the pull to look good, but it does nothing about wording, answer scales, question order or the limits of memory.
```

## Answering habits: response styles

Some biases come not from the question but from the person's habits in answering. These are **response styles**:

- **Acquiescence:** a tendency to agree with statements, whatever they say.
- **Extreme or middle responding:** always choosing the end points, or always the middle.
- **Careless responding:** answering quickly without really reading.

Good questionnaires defend against these with **reverse-worded items**. If one item says "I enjoy meeting new people" and another says "I prefer to avoid new people", someone who agrees with both is probably not reading carefully, or just agrees with everything. Some surveys also include check items, such as "Please choose 'disagree' for this question".

```myth
Myth: People lie on surveys all the time.
Fact: Most error is unintentional: misunderstanding the question, the limits of memory, and the context the question creates.
```

## Can people say why they did something?

So far the problems are about *how* we ask. Nisbett and Wilson (1977) raised a deeper one: even with a perfect question, can people actually know the causes of their own behaviour?

```study
{"who": "Nisbett and Wilson", "year": "1977", "title": "Telling more than we can know: verbal reports on mental processes. Psychological Review, 84(3)", "method": "A review of experiments in which people were asked to explain their own choices and judgements, compared with what had actually influenced them.", "sample": "Many studies reviewed. The best-known involved shoppers choosing among identical stockings laid out side by side.", "result": "People often could not accurately report why they did something. They gave plausible reasons based on general beliefs about what causes behaviour. In the stocking study, shoppers favoured the item on the right, but nobody mentioned position, and they denied it when asked.", "status": "mixed", "statusNote": "The strong version of the claim is debated: later work suggests people have more access to their own mental processes than Nisbett and Wilson allowed for some processes. The stocking details come from secondary accounts, not the original paper.", "href": "https://doi.org/10.1037/0033-295X.84.3.231"}
```

According to a secondary source, the choices from left to right were 12%, 17%, 31% and 40%. The stockings were identical, so position seems to have driven the choice. Yet nobody named position as a reason, and when asked about it directly, people denied it had mattered. They offered other, plausible-sounding reasons instead.

The claim is not that all self-report is useless. People can often report their states and outcomes, such as "I feel tired" or "I chose the one on the right", better than the causes behind them. How far this limit stretches is still argued over.

```check
{"id": "nw", "q": "Based on Nisbett and Wilson's argument, which self-report question is likely to be most trustworthy?", "options": ["Why did you choose this job over the others?", "How stressed do you feel right now, on a scale from 1 to 10?", "What made you fall out with your friend last year?"], "answer": 1, "explain": "Reporting a current state is generally easier than explaining the causes of past choices. The other two ask for causes, where people often give plausible stories that may not reflect what actually drove them."}
```

## So when can you trust it?

Put the pieces of this lesson together and a rough rule appears. Self-report tends to be more trustworthy when:

- it asks about a **current state** or a private experience, such as pain or mood, that only the person can access;
- it uses a **validated questionnaire** with neutral wording;
- answers are **anonymous** and the topic is not embarrassing;
- the question is about something **recent and easy to remember**.

It tends to be less trustworthy when:

- it asks people to explain **why** they did something;
- the topic is **sensitive** and the answer is not private;
- it relies on **memory** of events long ago, or after misleading questions;
- it asks for **vague frequencies** ("how often do you...?") where the answer options can steer the estimate.

None of this makes self-report unscientific. It makes it a measurement like any other, with known weak points that good design works around.

```myth
Myth: Self-report is unscientific and should be replaced by "objective" measures.
Fact: Some things, such as pain and mood, can only be reached by asking. The question is never whether to use self-report, but how well it was designed and checked.
```

## Getting better answers

Good survey design does not remove these problems, but it shrinks them:

- **Pilot test** questions on a few people first.
- Use plain, neutral words. Avoid **leading questions** that hint at the "right" answer, and **double-barrelled questions** that ask about two things at once ("Is your manager fair and supportive?").
- Use balanced scales with every point labelled.
- Use **validated instruments**: questionnaires with evidence of reliability and validity, the idea from earlier this week.
- Cross-check with behaviour or physical measures where you can.
- Use **experience sampling**, prompting people at random moments during the day to report what they are feeling right now, which reduces the distortions of memory.

Finally, remember that people from different languages and cultures may use scales differently and read items differently, so scores may not compare directly. Week 6 returns to this.

```note What researchers still argue about
**How much access do we have to our own minds?** Nisbett and Wilson's strong claim is influential and contested. How much people can know about the causes of their own behaviour is still debated.

**Memory change or guessing?** When wording changes what people report remembering, does it change the memory itself, or only what people guess and say? The failed attempts to reproduce the verb effect keep this question open.

**Comparing across cultures.** How to make survey scores truly comparable across languages and cultures is an unsolved problem.
```
