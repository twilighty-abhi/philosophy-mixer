# Mindworks

[![CI](https://github.com/twilighty-abhi/philosophy-mixer/actions/workflows/ci.yml/badge.svg)](https://github.com/twilighty-abhi/philosophy-mixer/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A personal course on how the human mind works: psychology first, with philosophy alongside it. It runs locally as a web app with no login. Lessons are written from a fact-checked research library that lives in this repository.

Educational material only. Nothing here is medical or psychological advice.

## Run it

Requires Node.js 24 or later (the app uses the built-in `node:sqlite` module).

```
git clone https://github.com/twilighty-abhi/philosophy-mixer.git
cd philosophy-mixer
npm install
npm run dev
```

Then open http://localhost:3000. The header has a light, dark and match-system theme switch.

To study with no internet, see [OFFLINE.md](OFFLINE.md): run `npm run offline` once while online, and the course, labs and every downloaded paper, book and lecture open from this machine.

To turn on the AI tutor, copy `.env.example` to `.env.local`, add your Anthropic API key, and restart. Everything else works without it.

## What is in the app

| Page | What it does |
|---|---|
| Course | The module map, your next lesson and today's review load |
| Lesson | A finished lesson (explanation, interactive visuals, key study cards, quiz, written answer, reflection) or, where the lesson is not written yet, its research brief |
| Review | Spaced-repetition flashcards, added automatically when you complete a lesson |
| Labs | Classic experiments you run on yourself |
| Journal | Your written answers and reflections |
| Handbook | Every named effect, bias, model and thought experiment in the course, classified |
| Library | Papers, books and free courses behind the lessons, plus data export |
| Offline | Everything downloaded to this machine: papers, books, reference pages, lecture transcripts and audio |
| Glossary | Every term, with a concept map across modules |
| Evidence | Well-known findings and how they held up when others repeated them |
| Progress | Completion, quiz accuracy and study time |

## How the repository is organised

```
library/            The research library (the source of truth for facts)
  modules/<nn>/     Per module: syllabus, one research brief per lesson, glossary,
                    sources, and a verification report from the fact-check pass
  replication/      How well about 190 famous findings have held up, with sources read
  trivia-verification.md  Source check for general-knowledge facts used in exercises
  books/            Summaries of core books
  courses/          Free university courses and lecture lists
content/            What the learner sees
  modules/<nn>/     Finished lessons: <lesson>.md plus <lesson>.json
  handbook/         Handbook entries
  AUTHORING.md      How finished lessons are written
src/app/            Pages and JSON endpoints
src/components/     UI, lesson blocks, visuals (viz/), illustrations (art/), labs, tutor
src/lib/            Content loader, database, flashcard scheduling
scripts/            Content and handbook validators
offline/            Downloaded papers, books, pages and lectures (not in git)
data/mindworks.db   Your progress (created on first run, not in git)
```

Key documents:

- [PLAN.md](PLAN.md): the curriculum and the build plan
- [DECISIONS.md](DECISIONS.md): why things are the way they are
- [AGENTS.md](AGENTS.md): rules for AI agents working in this repository
- [library/README.md](library/README.md): formats and rules for the research library
- [content/AUTHORING.md](content/AUTHORING.md): how to write a finished lesson
- [src/components/art/ART.md](src/components/art/ART.md): the illustration style guide

## How content gets made

1. **Research.** A brief is written for each lesson from papers, open textbooks and course material, with citations.
2. **Verification.** A separate pass checks every number, attribution and replication status against the source and corrects the brief. Each module has a `verification-report` listing what was confirmed, corrected, or left unconfirmed.
3. **Writing.** The finished lesson is written from the verified brief only. Anything the brief marks as unconfirmed is left out or labelled as uncertain.

Every key study in a lesson carries an evidence badge: replicated, mixed, failed, disputed or not tested.

## Checks

```
npm run lint
npx tsc --noEmit
npm run validate:content      # finished lessons: structure, quiz data, visuals
node scripts/validate-handbook.mjs
npm run build
```

## Your data

Progress, flashcards, journal entries and lab results are stored in `data/mindworks.db` on your machine. The Library page has an export and import control for backups.

## Contributing

Corrections are the most useful contribution: if a fact, number or replication status is wrong, open an issue with a source. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to report errors and send changes. Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems privately as described in [SECURITY.md](SECURITY.md).

## Licence

The code and the written course material are released under the [MIT License](LICENSE).

Third-party material keeps its own terms:

- Fonts in `src/app/fonts/` (Geist, Geist Mono, Source Serif 4) are under the SIL Open Font License; the licence texts sit next to the font files.
- Papers, books, reference pages and lectures that `npm run offline` downloads are not part of this repository and stay under their publishers' terms. Only the lists of what to fetch are tracked.
