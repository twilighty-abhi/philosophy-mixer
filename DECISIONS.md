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

## 6. OpenStax is cited and linked only

OpenStax Psychology 2e carries this notice on its introduction page: "This book may not be used in the training of large language models or otherwise be ingested into large language models or generative AI offerings without OpenStax's prior written permission." The licence is CC BY-NC-SA 4.0. So OpenStax is cited and linked as further reading, and no lesson adapts its text. Do not have agents fetch OpenStax pages. (The plan originally had it as the spine of the early modules. During the first research pass, before the wording was confirmed, some research agents did open OpenStax pages as a reference.)

Noba's licence is CC BY-NC-SA 4.0 with no AI wording, but its terms of service say users may not "use any automated process to access or use the Site". Treat Noba the same way: cite and link, do not fetch with agents.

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

## 15. Theme is chosen by the learner, not only by the system (2026-12-24)

The header has a light, match-system and dark switch. The choice is stored in the browser and applied by a small inline script before first paint, which sets `data-theme` on the page. Tailwind's `dark:` variant is bound to that attribute, so every component follows the switch.

## 16. Lesson prose is set in a serif

Finished lessons are long-form reading, so their body text uses Source Serif 4 at a larger size, with headings, controls and visuals in the sans-serif interface font. Research briefs keep the interface font, which also makes the two kinds of page easy to tell apart.

## 17. Lesson visuals may be models, and say so

Where the research gives a direction but no usable numbers, a visual may be a labelled model or simulation. Its caption must say it is not data. Real figures are charted only when they are in the verified brief. One example is the type-test retest visual in Module 6: it uses the published retest correlations, but its share of people who keep all four letters comes from a simple model, because no confirmed figure exists.

## 18. Trivia in exercises is checked separately

General-knowledge questions inside exercises (the calibration game, the anchoring lab) were written by authoring agents, not taken from the library. They were verified against reference sources afterwards; the record is `library/trivia-verification.md`. New exercise facts need the same check.

## 19. Handbook entries are built from the library and merged across modules

The handbook was compiled unit by unit from the briefs, glossaries and replication file, then merged where the same idea appeared in several modules. When modules disagreed on a status, the replication file wins; otherwise a real status beats "not tested", and between two real statuses the more cautious one is kept. Entry examples are invented everyday illustrations, not findings.

## 20. Illustrations are drawn in code, in one style (2026-12-24)

The owner asked for many illustrations. All of them are inline SVG components under `src/components/art/`, drawn to one written style guide (`src/components/art/ART.md`): flat geometric shapes, ink outlines, no text, abstract people, calm metaphors for sensitive topics. There are no generated or downloaded images, so there is nothing to license and everything stays sharp at any size.

Colour comes only from eight CSS variables set per module from its hue (`artVars` in `kit.tsx`), so the art follows the light and dark themes and can be re-toned in one place. The first palette derived all three accents from the hue and produced muddy olives and a green moon; it was changed so the second accent is always warm and the third always cool.

Every lesson has a banner (266), every module, lab and handbook group a cover, and the main pages a header. Illustrations are decorative and hidden from screen readers.

## 21. Offline copies: only what may legally be kept (2026-12-24)

The owner studies for long stretches without internet, so every resource that can legally be kept is downloaded into `offline/` and opened from the app through `/offline-files/`. The rules:

- **Papers** are fetched only when Europe PMC or OpenAlex lists a free full-text location. No paywall is bypassed and no shadow library is used.
- **Books** are public-domain or openly licensed editions from Project Gutenberg, Standard Ebooks, free-download Internet Archive items or the author's own page. Copyrighted books are listed in `offline/GET-THESE-YOURSELF.md` with the legal ways to obtain them.
- **Reference pages** are saved as PDFs only from sites whose terms allow a personal copy; the wording relied on is in `offline/web/TERMS.md`.
- **Lectures:** transcripts, notes and audio from providers that offer their own downloads under an open licence. No video from YouTube, TED or Coursera.
- **Bot walls are not worked around.** Where a host refuses automated downloads of an open-access file, the file is listed for the owner to save in a browser.
- OpenStax and Noba are not fetched (decision 6).

The downloaded files are not in git (they are large and can be re-fetched); the scripts in `scripts/offline/` and the manifests describe them. `offline/` is excluded from type-checking and linting because saved course websites contain script files.

## 22. Fonts are stored locally

The fonts moved from `next/font/google` to `next/font/local`, with the font files and their open licences in `src/app/fonts/`, so development and production both work with no connection.

## Open items

- Two studies carry different evidence labels in different modules, with no database entry to settle them: social relationships and mortality (replicated in Module 11, not tested in Module 13) and intentions and behaviour (replicated in Module 12, not tested in Module 13). See `content/reconciliation-report-*.md` for everything the reconciliation changed and left open.
- A Module 13 research brief (`w2-l3`) contains two statements about one mortality study that pull in different directions; the lesson uses only the supported one.
- Book summaries: 52 of 68 follow confirmed chapter lists; 15 are still unconfirmed, and many criticism sources are second-hand. See `library/books/verification-report.md`.
- The handbook includes a few clinical and treatment findings (for example CBT for insomnia) that sit oddly among effects and mental models; they were kept.
- The AI tutor has never made a real API call; its answer quality is untested.
- Every page has been loaded in a headless browser without a crash, but visuals and labs have not been clicked through one by one, and phone-width layout is unverified.
- Care ethics and two other ethical traditions were left out of the Module 11 ethics lesson because the brief had no checked source for them.
- Free lectures do not exist for many lessons, and those lessons say so.
