# Writing finished lessons

A finished lesson is what the learner studies. It is written from a research brief in `library/modules/<module>/lessons/<id>.md`, which has already been fact-checked. Read the brief, the module's `verification-report*.md` and `syllabus*.md` before writing.

The worked example to copy for structure, tone and depth is:

- `content/modules/00-orientation/w1-l1-retrieval-and-spacing.md`
- `content/modules/00-orientation/w1-l1-retrieval-and-spacing.json`

## The learner

A beginner with no background in psychology or philosophy, studying alone, 30 to 45 minutes per lesson. Write the way a good teacher explains things face to face.

## Accuracy rules (these override everything else)

1. Every fact, number, name, date and finding must come from the research brief. Do not add studies, numbers or claims from memory.
2. If the brief marks something as unconfirmed, recalled, secondary or disputed, either leave it out or say plainly that it is uncertain. Never present it as settled.
3. Copy numbers exactly. Do not round a number in a way that changes its meaning, and do not turn a range into a point.
4. Each study card's `status` must match the brief's replication status for that study. If the brief gives no clear status, use `not-tested` and say so in `statusNote`.
5. Do not copy sentences from books, papers or websites. Short quotes under 25 words are fine with attribution.
6. Mental health lessons are educational, not clinical advice. Do not give treatment instructions to the reader.

## Files

For lesson id `w2-l1-some-slug` in module `03-cognition`, create exactly two files with the same name as the brief:

- `content/modules/03-cognition/w2-l1-some-slug.md`
- `content/modules/03-cognition/w2-l1-some-slug.json`

### The .md file

Front matter, then the lesson body in Markdown:

```
---
title: Short-term memory and the magical number
minutes: 35
summary: One or two sentences saying what the lesson covers and why it matters.
---
```

Do not put an H1 in the body. Use `##` for sections. Body prose is 1,000 to 1,800 words (special blocks do not count).

Structure, in order:

1. **Hook.** A puzzle, question or everyday scene, then a quick check so the learner commits to a guess before the answer.
2. **Core explanation** in short steps. Define every term on first use, in bold. One idea per paragraph. Concrete examples before abstractions.
3. **Evidence** woven in: study cards for the 2 to 4 studies that matter most, with at least one visual.
4. **Misconceptions** as myth blocks, placed where they are relevant.
5. **A closing section** that ties it together or says how to use it, then a note block on what researchers still disagree about.

Special blocks are fenced code blocks. Each must start at the beginning of a line.

A quick check (2 or 3 per lesson, spread through the body):

````
```check
{"id": "hook", "q": "Question text?", "options": ["A", "B", "C"], "answer": 0, "explain": "Why the right answer is right, in one to three sentences."}
```
````

A key study:

````
```study
{"who": "Roediger and Karpicke", "year": "2006", "title": "Paper title. Journal, volume(issue)", "method": "What was done, in plain words.", "sample": "Who took part and how many.", "result": "What was found, with the key numbers.", "status": "replicated", "statusNote": "One or two sentences: has it held up, and according to what?", "href": "https://doi.org/..."}
```
````

`status` is one of `replicated`, `mixed`, `failed`, `disputed`, `not-tested`. `href` is optional; use the DOI or URL from the module's sources file.

A misconception:

````
```myth
Myth: The wrong belief, stated the way people say it.
Fact: What is true instead, in one to three sentences.
```
````

A note (used for "What researchers still argue about" and similar asides). The text after `note` is its title; the body is Markdown:

````
```note What researchers still argue about
**First point.** Explanation.
```
````

A visual, either with no settings:

````
```viz
spacing-simulator
```
````

or with settings as JSON:

````
```viz bars
{"title": "...", "series": ["Group A", "Group B"], "groups": [{"label": "After 5 minutes", "values": [81, 75]}], "caption": "..."}
```
````

All JSON must be on a single line or valid multi-line JSON, with double quotes. Escape any double quote inside a string.

### The .json file

```json
{
  "quiz": [
    { "id": "q1", "q": "...", "options": ["...", "...", "...", "..."], "answer": 1, "explain": "..." }
  ],
  "written": { "prompt": "...", "guidance": "What a good answer covers." },
  "cards": [ { "id": "c1", "front": "...", "back": "..." } ],
  "reflection": "A prompt linking the idea to the learner's own life.",
  "deeper": [ { "kind": "Paper", "title": "...", "url": "https://...", "why": "..." } ]
}
```

- `quiz`: 4 or 5 multiple-choice questions with 3 or 4 options. Test understanding, not trivia. Wrong options should be tempting. Vary which position holds the right answer. `answer` is the zero-based index.
- `written`: one question that needs four or five sentences of explanation or application.
- `cards`: 5 to 10 flashcards. One fact or idea per card. The front is a question; the back is short.
- `deeper`: take items from the brief's "Go deeper" section only. `kind` is `Paper`, `Chapter`, `Book`, `Lecture`, `Video` or `Text`. If the brief says no free lecture was found, leave the lecture out.

## Visuals

Every lesson needs at least one visual, and it should teach something the prose cannot: let the learner change a value and see the result, or show real data from a study in the brief.

- **Real data:** use the shared `bars` visual for small tables of percentages or scores (see the example lesson). The numbers must be in the brief.
- **Custom interactive visuals:** write a React client component.
  - Put it in `src/components/viz/m<NN>/<name>.tsx`, where `<NN>` is the two-digit module number (for example `src/components/viz/m03/digit-span.tsx`). Prefix the file name with your unit letter if another agent shares the module (for example `a-digit-span.tsx`).
  - Register it in your own unit's registry file, `src/components/viz/m<NN>/unit-<letter>.tsx` (your assignment names the letter), by importing the component and adding a line `"my-visual-name": MyVisual,` inside the `unit` object. The name must be double-quoted kebab-case and unique across the whole app, so prefix it with the topic, not something generic like "chart". Do not edit `m<NN>.tsx`, `index.tsx` or another unit's file.
  - Start the file with `"use client";`. Use the helpers in `src/components/viz/shared.tsx`: `Frame` (title and caption), `Slider`, `Pill`, the colour set `C`, `rng` and `gauss` for seeded simulation, `phi` for the normal curve, `pct`.
  - Draw with inline SVG and a `viewBox`, so it scales. Use `currentColor`, `C.grid` and `C.soft` for axes and text so it works in light and dark mode. No new npm packages.
  - Give the SVG `role="img"` and an `aria-label` that states what it currently shows. Controls must be real buttons, inputs or selects.
  - If the visual is a model or simulation and not data, the caption must say so.
  - Read `src/components/viz/spacing.tsx` as the pattern.
- Aim for one or two custom visuals per lesson at most. A simple, correct visual beats an ambitious broken one.
- A visual may be reused across lessons with different settings.

## Style

- Plain words. Short sentences. Second person ("you").
- British spelling (behaviour, colour, organisation).
- Sentence-case headings.
- No em dashes. Use a comma, colon or full stop.
- Do not open with "In this lesson we will". Start with the hook.
- No filler such as "it is important to note" or "let us dive in".
- Say how sure the science is. "One study of 40 students found" and "dozens of experiments agree" are different claims; keep them different.

## Checking your work

Run these from the project root and fix everything they report:

```
node scripts/validate-content.mjs <your-module-folder>
npx tsc --noEmit
npx eslint src/components/viz
```

Do not run `npm run build`, `npm run dev` or `next start`: other agents are working in the same folder and the build output would collide. Do not run git commands, install packages, or edit files outside your assignment.
