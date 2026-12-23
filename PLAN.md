# Mindworks: a personal psychology and philosophy course platform

## Context

You want one place to learn how the human mind works: psychology first, with philosophy alongside it. It should feel like a real course (ordered, paced, tested), be grounded in published research and the best open courses and books, and use visuals, animations and hands-on demos instead of walls of text.

Decisions already made:

| Decision | Choice |
|---|---|
| Pace | 5-7 hours a week |
| Starting level | Beginner, no jargon assumed |
| AI tutor | Built in (Claude API) |
| Hosting | Local only, on your Mac, no login |
| Project folder | `/Users/abhi/Documents/Projects/psycology-learn` (empty today) |

Outcome: a local web app holding about 86 weeks of curriculum (roughly 20 months), 13 modules and about 260 lessons, each with cited sources, interactive visuals, quizzes, flashcards and a tutor.

## Three principles that shape everything

1. **Original writing, cited sources.** Lessons are written fresh in plain language and cite papers, books and lectures. Copyrighted books and articles are summarised and linked, never copied in. Openly licensed material (OpenStax, Noba, Wikipedia, MIT and Yale open courses) can be adapted with credit.
2. **Every claim carries its evidence strength.** Psychology has many famous findings that failed to replicate (ego depletion, power posing, much of social priming, the Stanford prison experiment as usually told). Each key study gets a badge: replicated, mixed, failed or disputed, with sample size and effect size.
3. **Learning science is built in.** Retrieval practice, spaced repetition, interleaving and explain-it-back are part of every lesson, because they are among the best supported findings in the field.

## Curriculum (86 weeks at about 6 hours a week)

Each week has 3 lessons of 30-45 minutes, one interactive lab, one primary reading and one review session. Modules unlock in order by default, but nothing is locked.

| # | Module | Weeks | Main topics |
|---|---|---|---|
| 0 | Orientation | 2 | How to learn, how to read a paper, basic statistics, the replication crisis |
| 1 | Foundations | 6 | History of psychology, schools of thought, research methods, experiment design, ethics |
| 2 | Brain and biology | 10 | Neurons, brain anatomy, neurotransmitters, senses and perception, sleep, hormones and stress, evolution, behavioural genetics |
| 3 | Cognition | 10 | Attention, working and long-term memory, learning and conditioning, language, reasoning, intelligence, consciousness |
| 4 | Judgment and decisions | 6 | Heuristics and biases, prospect theory, bounded rationality, the predictive brain, risk and probability |
| 5 | Emotion and motivation | 5 | Theories of emotion, fear and reward circuits, drives, self-determination, habits |
| 6 | Development and personality | 6 | Attachment, childhood to ageing, moral development, the Big Five, nature and nurture |
| 7 | Social psychology | 7 | Conformity, obedience, attribution, groups, identity, prejudice, attraction, crowds |
| 8 | Influence, persuasion and manipulation | 8 | Cialdini's principles, two routes to persuasion, framing, propaganda, advertising, dark patterns, cults and coercive control, negotiation, lie detection (and why it mostly fails), resisting influence |
| 9 | Mental health and the clinical mind | 7 | Anxiety, depression, trauma, psychosis, personality disorders, the dark triad, therapies (CBT and others), medication |
| 10 | Philosophy of mind | 7 | Mind and body, the hard problem of consciousness, free will, personal identity, other minds, machine minds |
| 11 | Philosophy for living and thinking | 8 | Logic and fallacies, theory of knowledge, ethics, Stoicism, existentialism, Buddhist psychology, meaning |
| 12 | Capstone | 4 | Reading people, changing your own behaviour, synthesis essays, a personal model of the mind |

Module 8 teaches influence in both directions: how each technique works, the evidence for it, how to spot it and how to resist it.

### What every lesson contains

- A hook question or puzzle
- Core explanation in plain language, built up in short steps
- At least one interactive visual or animation
- Key study cards: who, when, method, sample size, result, evidence badge, link to the paper
- A common-misconceptions box
- A retrieval quiz (multiple choice plus one written answer graded by the tutor)
- 5-10 flashcards added to the review deck automatically
- Go deeper: one primary paper, one book chapter, one lecture video
- A reflection prompt saved to your journal

### Interactive labs (one per week, examples)

- Run classic experiments on yourself: Stroop, digit span, change blindness, anchoring, the Müller-Lyer illusion, the implicit association test, a reaction-time task, the prisoner's dilemma
- 3D brain explorer: rotate, click a region, see its function and related lessons
- Animated neuron: fire an action potential, change ion levels, add a drug at the synapse
- Conditioning simulator: train a virtual animal on different reward schedules
- Prospect theory playground: make gambles and see your own value curve plotted
- Persuasion lab: label the technique used in real ads and speeches
- Philosophy thought experiments as branching interactive stories (the trolley problem, Mary's room, the teleporter)

## Sources and the research pipeline

Research scripts collect metadata and open-access text into a local library. Lessons are then written from that library.

| Source type | Where from | How it is used |
|---|---|---|
| Research papers | OpenAlex, Semantic Scholar, PubMed and Europe PMC, Crossref, Unpaywall, PsyArXiv (all free public APIs) | Metadata, abstracts and open-access full text; cited by DOI |
| Replication evidence | Many Labs, Registered Replication Reports, Open Science Collaboration 2015, FORRT replication database | Evidence badges |
| Open textbooks | OpenStax Psychology 2e, Noba Project, Wikipedia | Adapted with credit, as the spine of the early modules |
| Open courses | Yale PSYC 110 (Paul Bloom), MIT OpenCourseWare 9.00 and 9.13, Stanford Human Behavioral Biology (Robert Sapolsky), Yale's philosophy of death and of mind courses | Syllabus cross-checks and linked lecture videos |
| Philosophy references | Stanford Encyclopedia of Philosophy, Internet Encyclopedia of Philosophy | Read, summarised and linked (not copied) |
| Books | About 60 core titles, such as Kahneman, Sapolsky's Behave, Cialdini's Influence, Kandel, Gazzaniga, Haidt, Frankl, Nagel, Dennett, Chalmers, Marcus Aurelius | Chapter-level summaries in original words, mapped to lessons as reading |

Pipeline steps, each a script in `scripts/research/`:

1. `build-syllabus-map`: compare the open courses and textbook contents to confirm the topic list has no gaps.
2. `fetch-papers`: for each lesson topic, pull the landmark papers, the most cited reviews and recent meta-analyses into `library/papers/*.json`.
3. `fetch-open-text`: download open-access full text and openly licensed chapters into `library/text/`.
4. `tag-replication`: match key studies against replication databases.
5. `validate-citations`: confirm every DOI and URL cited in a lesson resolves and matches the library record.

Scripts respect each site's terms and rate limits, and identify themselves with a generic client name only.

### Writing the lessons

Content is produced one module at a time, staying two modules ahead of where you are studying. For each module:

1. A research pass builds a brief per lesson from the library (key claims, studies, disagreements).
2. A writing pass drafts the lesson to the template above.
3. A separate fact-check pass verifies every claim against its cited source and flags anything unsupported.
4. A visuals pass builds the lesson's interactive pieces.
5. You review the first module closely, so tone and depth can be adjusted before the rest is produced.

## The app

**Stack:** Next.js (App Router, TypeScript) run locally, Tailwind for styling, MDX for lessons, SQLite (one file, `data/mindworks.db`) for progress, the Anthropic SDK for the tutor. No login and no deployment.

**Visuals:** D3 and SVG for diagrams and charts, Motion for animation, React Three Fiber for the 3D brain (using an openly licensed brain model), and small canvas apps for the experiments.

**Pages:**

| Page | Purpose |
|---|---|
| Home | Today's plan: next lesson, cards due, streak, weekly hours |
| Course map | All 13 modules as a visual path with progress |
| Lesson | The lesson itself, with the tutor in a side panel |
| Labs | All experiments and simulators, with your past results |
| Review | Spaced-repetition flashcards (FSRS scheduling) |
| Library | Every paper, book and lecture, searchable, with reading status |
| Glossary and concept map | Every term, linked as a graph across modules |
| Journal | Reflections and written answers |
| Progress | Mastery per module, quiz history, time spent |

**AI tutor** (key kept in `.env.local`, used only by the local server):

- Ask anything about the current lesson; answers are grounded in the lesson text and its sources
- Grade written answers with specific feedback
- Explain-it-back mode: you teach the concept, it finds the gaps
- Socratic debate for the philosophy modules
- Default model `claude-sonnet-5-5` to keep cost to a few dollars a month, switchable in settings

**Project layout:**

```
content/modules/<nn-slug>/<lesson>.mdx    lessons, with frontmatter (objectives, sources, cards)
content/glossary/ , content/books/        terms and book summaries
library/                                  papers, open text, replication tags
scripts/research/                         the pipeline scripts above
src/app/                                  pages and the tutor API route
src/components/viz/ , src/components/labs/  visuals and experiments
src/lib/                                  database, spaced repetition, content loader
data/mindworks.db                         progress (ignored by git)
```

## Build order

| Phase | What gets built | Result |
|---|---|---|
| 1. Skeleton | Project setup, git, lesson renderer, course map, database, progress tracking | An empty course you can click through |
| 2. Pilot | Research pipeline, plus Module 0 complete with visuals and quizzes | Two weeks of real content to judge quality on |
| 3. Learning tools | Flashcard review, tutor, journal, home dashboard | The full study loop works |
| 4. Signature visuals | 3D brain, neuron animation, experiment framework | Ready for Modules 1-3 |
| 5. Content, in batches | Modules 1-12, one at a time, each with its labs | About 2 modules a month, ahead of your pace |
| 6. Finishing | Library, glossary graph, concept map, search, data export and backup | Complete platform |

Phases 1-4 are a few working sessions. Phase 5 is the long part and runs alongside your study.

## Verification

- `npm run dev`, then walk the full loop in a browser: open a lesson, use a visual, take the quiz, see cards appear in Review, ask the tutor a question, check Progress updates.
- Playwright smoke test covering that loop, plus one test per lab.
- `npm run validate:content`: every lesson has all template sections, every citation resolves, every key study has an evidence badge.
- `npm run lint` and `npm run build` pass.
- Fact-check report per module, with zero unsupported claims before a module is marked ready.
- Restart the app and confirm progress, cards and journal entries are still there.

## What you need to provide

- An Anthropic API key for the tutor (Phase 3).
- About an hour to review the pilot module and say what to change in tone, depth or visuals.
