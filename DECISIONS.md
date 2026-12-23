# Decisions

A running record of choices that shaped this project and the reasons for them. Newest at the bottom. Add an entry when a choice would otherwise have to be rediscovered.

## 1. A local app with no login (2026-12-23)

The course is for one person. It runs on the owner's machine and stores progress in a SQLite file. No accounts, no deployment. A deployed copy with no login would be readable by anyone with the link.

## 2. Original writing from cited sources

Lessons are written fresh and cite papers, books and lectures. Copyrighted books and articles are summarised and linked, never copied. This keeps the course legal to keep and makes every claim traceable.

## 3. Every key study carries its evidence strength

Psychology has many famous findings that did not hold up when repeated. Each study card shows one of five statuses (replicated, mixed, failed, disputed, not tested), drawn from `library/replication/replication-status.json`.

## 4. Research, then a separate verification pass

The first research pass confirmed that citations exist but wrote many figures from memory. A second pass checked the content against abstracts and full texts and corrected a quarter to a half of the checked items in most modules. Consequences:

- A source marked `verified: true` means the citation exists and matches. It does not mean every number attributed to it was read.
- The module `verification-report` files are the record of what was actually checked.
- Finished lessons are written from verified briefs only, and leave out anything still marked unconfirmed.

## 5. The replication database was rebuilt from primary projects

The first version was written from memory. It was rebuilt from the FORRT replications list, the Many Labs papers and the Registered Replication Reports, and each entry now has an `evidence_read` flag. Twelve statuses changed, including Milgram (replicated to mixed) and terror management (mixed to failed).

## 6. OpenStax is cited, not adapted

The OpenStax Psychology page was reported to restrict use of its text with AI models. Until the exact wording is confirmed, OpenStax is used as a reference to cite and link, not as text to adapt. (The plan originally had it as the spine of the early modules.)

## 7. Stack

Next.js (App Router) with TypeScript and Tailwind, because the app is mostly static content with a few interactive islands. SQLite through Node's built-in `node:sqlite`, to avoid a native dependency. Flashcard scheduling uses the `ts-fsrs` library instead of a hand-written algorithm.

## 8. Pages are static; personal data loads in the browser

Next.js Cache Components is on. Lesson and reference pages are prerendered from files. Anything that reads the database (progress, due cards, journal) is fetched by client components from JSON endpoints under `/api`. This keeps 300 pages static and avoids stale personal data being baked into them.

## 9. Lesson files are Markdown with fenced blocks, not MDX

A finished lesson is a `.md` file with special fenced blocks (`viz`, `study`, `check`, `myth`, `note`) and a `.json` sidecar for the quiz, flashcards and reflection. A small parser splits the body into segments. This avoids an MDX compile step, lets a script validate every lesson, and lets many authors write lessons in parallel without touching shared code.

Front matter is parsed by hand because lesson titles often contain colons, which strict YAML rejects.

## 10. Visuals are registered per authoring unit

Each module has a visuals registry split into unit files (`src/components/viz/m<NN>/unit-<letter>.tsx`), so several agents can add visuals to one module at the same time without editing the same file.

## 11. The brain atlas is 2D

The plan called for a 3D brain using an openly licensed model. No model with a clear licence was sourced, so the brain explorer is a schematic 2D atlas drawn in SVG with lateral and medial views. A 3D version can replace it later if a suitably licensed mesh is found.

## 12. Research scripts were replaced by research agents

The plan listed scripts to fetch papers and open text. The research was done by agents instead, working to the rules in `library/README.md`, and the scripts were not written. What remains scripted is validation: `scripts/validate-content.mjs` and `scripts/validate-handbook.mjs`.

## 13. Which model does what

The owner asked that research and data collection run on Sonnet agents, several at a time. Sonnet's weekly limit ran out during verification on 2026-12-23, so lesson writing and feature building ran on Opus agents instead. Citation databases rate-limit when about twenty agents query them at once; verification ran five at a time.

## 14. A handbook of named effects and models

Added at the owner's request: one classified, searchable reference for every named effect, bias, heuristic, model, fallacy and thought experiment, each with its evidence status and links to the lessons that teach it. Entries are built from the research library, not from memory.

## Open items

- Verification is not finished for Module 6 and Module 12; their finished lessons wait on it.
- Eight lessons on topics the gap review found missing (eating disorders, autism, ADHD, sex and gender, sexual orientation and gender identity, health psychology) are one-eighth written.
- The 68 book summaries have not been fact-checked: chapter lists are mostly unconfirmed and criticisms are unsourced.
- Lesson evidence labels have not yet been reconciled against the rebuilt replication database.
- Topic gaps found: free lectures do not exist for many lessons, and those lessons say so.
