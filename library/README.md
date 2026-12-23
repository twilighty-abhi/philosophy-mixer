# Mindworks research library

This folder is the knowledge base for a personal psychology and philosophy course (see `/PLAN.md`). Lessons for the app will be written later from these files, so everything here must be accurate, sourced and self-contained.

The learner is a beginner studying 5-7 hours a week. Each course week has 3 lessons of 30-45 minutes and 1 interactive lab.

## Rules for every research agent

1. **Read `/PLAN.md` first** for the course shape, then do only your own unit from the table below.
2. **Use the web.** Search and fetch real sources: OpenAlex, Semantic Scholar, PubMed, Europe PMC, Crossref (`https://api.crossref.org/works/<doi>`), PsyArXiv, OpenStax Psychology 2e, Noba Project, Stanford Encyclopedia of Philosophy, Internet Encyclopedia of Philosophy, MIT OpenCourseWare, Open Yale Courses, Wikipedia as a starting point.
3. **Never invent a citation, DOI, URL, sample size or effect size.** If you could not confirm something online, still record it if you are confident, but mark it `verified: false`. If a web tool is unavailable, say so in your final report.
4. **Write in your own words.** Do not copy passages from books, papers or websites. Short quotes (under 25 words) are fine with attribution.
5. **Record evidence strength.** For every key study give a replication status: `replicated`, `mixed`, `failed`, `disputed` or `not-tested`, with the source for that status (for example Many Labs, a Registered Replication Report, a meta-analysis). Be alert to famous findings that are weaker than textbooks say.
6. **Save as you go.** Write each lesson file as soon as it is researched. Do not hold work until the end.
7. **Stay in your own folder.** Do not edit other units' files, `/PLAN.md` or this file. Do not run git commands or install anything.
8. **Privacy.** Send no personal details about the learner to any website. Use a generic client name.
9. Plain language, no jargon without a definition. Sentence-case headings.

## What each module unit produces

In `library/modules/<folder>/`:

- `syllabus.md`: week by week, 3 lessons per week plus 1 lab, each with a one-line description and 2-4 learning objectives. Order topics so each builds on the last.
- `lessons/w<week>-l<n>-<slug>.md`: one research brief per lesson, 700-1200 words, using the template below.
- `glossary.md`: every term introduced, with a one or two sentence plain definition and the lesson that introduces it.
- `sources.json`: an array of every source cited in the unit:
  `{"id": "kahneman1979", "type": "paper|book|chapter|lecture|web", "authors": "...", "year": 1979, "title": "...", "venue": "...", "doi": "...", "url": "...", "open_access": true, "verified": true, "lessons": ["w1-l2"]}`

Units that share a module (a and b) use the same module folder. Unit a owns weeks in the first half, unit b the second half, as listed. For shared files use a suffix: `syllabus-a.md`, `glossary-a.md`, `sources-a.json` (and `-b`).

### Lesson brief template

```markdown
---
module: 3
week: 2
lesson: 1
title: Working memory
objectives:
  - ...
---

## Hook
A question, puzzle or everyday observation that opens the lesson.

## Core ideas
The explanation, built in short numbered steps. Define each term on first use.

## Key studies
For each: full citation, DOI or URL, design, sample size, main finding, effect size if known,
replication status and where that status comes from, verified true or false.

## Common misconceptions
What people get wrong, and what is actually true.

## Disagreements and open questions
Where researchers or philosophers still disagree.

## Visual and lab ideas
Concrete ideas for an interactive diagram, animation or try-it-yourself experiment.
Describe what the learner sees and does.

## Quiz seeds
5 questions with answers: 4 multiple choice (with wrong options and why they are wrong) and 1 written.

## Flashcard seeds
6-10 question and answer pairs.

## Go deeper
One primary paper, one book chapter and one free lecture video, each with a working URL and one line on why.

## Sources
Source ids from sources.json.
```

## Unit assignments

| Unit | Folder | Weeks | Scope |
|---|---|---|---|
| 0 | `00-orientation` | 1-2 | Science of learning (retrieval practice, spacing, interleaving), how to read a research paper, basic statistics for psychology (p-values, effect sizes, confidence intervals, correlation and causation), the replication crisis and open science |
| 1 | `01-foundations` | 1-6 | History of psychology (Wundt, James, Freud, behaviourism, cognitive revolution, modern strands), schools of thought, research methods, experiment design, measurement and validity, research ethics, WEIRD samples |
| 2a | `02-brain-biology` | 1-5 | Neurons and action potentials, synapses, neurotransmitters and drugs, gross brain anatomy and functional regions, brain networks, neuroplasticity, methods of neuroscience (lesions, EEG, fMRI and their limits) |
| 2b | `02-brain-biology` | 6-10 | Sensation and perception (vision, hearing, touch, pain, illusions), sleep and circadian rhythms, hormones and stress, evolutionary psychology and its critics, behavioural genetics (twin studies, heritability, GWAS) |
| 3a | `03-cognition` | 1-5 | Attention, working memory, long-term memory systems, encoding and retrieval, forgetting and false memory, classical and operant conditioning, observational learning |
| 3b | `03-cognition` | 6-10 | Language and thought, concepts and categories, reasoning and problem solving, expertise, intelligence and its measurement, creativity, consciousness and unconscious processing, metacognition |
| 4 | `04-judgment-decisions` | 1-6 | Heuristics and biases, dual-process theories and their critics, prospect theory, framing, bounded and ecological rationality (Gigerenzer), predictive processing and Bayesian brain, risk and probability intuition, nudges and their evidence, forecasting |
| 5 | `05-emotion-motivation` | 1-5 | Theories of emotion (James-Lange to constructed emotion), basic emotions debate, fear and reward circuits, dopamine myths, emotion regulation, drives and needs, self-determination theory, habits, willpower and the ego depletion debate |
| 6 | `06-development-personality` | 1-6 | Prenatal to ageing, Piaget and Vygotsky and modern critiques, attachment theory, moral development, adolescence, Big Five and trait theory, person-situation debate, temperament, nature and nurture, personality change |
| 7 | `07-social-psychology` | 1-7 | Conformity (Asch), obedience (Milgram, with modern reanalysis), Stanford prison experiment critique, attribution, cognitive dissonance, attitudes, groups and group decisions, social identity, prejudice and stereotyping, implicit bias debate, attraction and relationships, helping and bystander effect, aggression, crowds |
| 8a | `08-influence-persuasion` | 1-4 | Cialdini's principles and their evidence, elaboration likelihood and heuristic-systematic models, framing and priming (with replication status), compliance techniques (foot-in-the-door and others), advertising and marketing psychology, behavioural design and dark patterns, negotiation research |
| 8b | `08-influence-persuasion` | 5-8 | Propaganda and misinformation, coercive control and undue influence in cults and abusive relationships (how researchers describe it and how people recognise and leave it), interrogation and false confessions, deception and lie detection research (why it mostly fails), gaslighting as studied in psychology, resistance to persuasion, inoculation theory, media literacy, ethics of influence |
| 9a | `09-mental-health` | 1-4 | What counts as a disorder, DSM and its critics, anxiety disorders, depression, bipolar disorder, trauma and PTSD, OCD, addiction |
| 9b | `09-mental-health` | 5-7 | Psychosis and schizophrenia, personality disorders, psychopathy and the dark triad, psychotherapies and their evidence (CBT, psychodynamic, third wave), medication and the serotonin debate, placebo, wellbeing and positive psychology critique |
| 10 | `10-philosophy-of-mind` | 1-7 | Mind-body problem (dualism, physicalism, functionalism), the hard problem and theories of consciousness (global workspace, IIT, higher-order, illusionism), qualia and thought experiments, free will and the Libet debate, personal identity, other minds and animal minds, machine minds and the Chinese room |
| 11a | `11-philosophy-living-thinking` | 1-4 | Logic and argument, informal fallacies, critical thinking, epistemology (knowledge, scepticism, Gettier, testimony), philosophy of science (Popper, Kuhn, demarcation), ethics (consequentialism, deontology, virtue ethics, moral psychology) |
| 11b | `11-philosophy-living-thinking` | 5-8 | Stoicism and its link to CBT, Epicureanism, existentialism (Kierkegaard, Nietzsche, Sartre, Camus, de Beauvoir), Buddhist psychology and mindfulness research, Indian and Chinese traditions on mind and self, meaning in life, death, the good life |
| 12 | `12-capstone` | 1-4 | Reading people (what person perception and nonverbal research does and does not support), evidence-based behaviour change, building a personal model of the mind, synthesis essay prompts linking all modules, a map of how every module connects |

## Cross-cutting units

| Unit | Folder | Produces |
|---|---|---|
| R | `library/replication/` | `replication-status.json` and `replication-status.md`: 120+ famous psychology findings with original citation, replication attempts (Many Labs 1-5, Registered Replication Reports, Open Science Collaboration 2015, large meta-analyses), a status and a two-line plain summary. Cover every subfield in the unit table. |
| B | `library/books/` | `core-books.md` and one file per book for about 60 core titles across all modules (popular science, textbooks, philosophy classics): what it argues, chapter-by-chapter summary in original words, which modules and weeks it supports, known criticisms and errors, whether a free legal copy exists. |
| C | `library/courses/` | `open-courses.md` and one file per course: free university courses and lecture series in psychology, neuroscience and philosophy (Open Yale, MIT OCW, Stanford, Harvard, Coursera audit, YouTube lecture series, podcasts). For each: lecture list with URLs, and a mapping of lectures to the units above. Also `syllabus-gaps.md`: topics those courses cover that the unit table misses. |
