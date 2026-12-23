<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## This project

Mindworks is a personal, local-only course on psychology and philosophy. Read [README.md](README.md) for the layout and [DECISIONS.md](DECISIONS.md) for the reasons behind it before changing anything.

### Rules that matter most

1. **Facts come from the library.** Lesson and handbook text is written from `library/` (the verified research briefs and the replication database). Do not add studies, numbers, names or dates from memory. If the library marks something unconfirmed, leave it out or say it is uncertain.
2. **Evidence status must match.** A study card's status is one of replicated, mixed, failed, disputed, not-tested, and must agree with the brief and with `library/replication/replication-status.json`.
3. **No copied text.** Write in original words. Short attributed quotes only.
4. **Mental-health content is educational**, never personal clinical advice.
5. **Privacy.** Send no personal details about the owner to any outside service.

### Where things go

| To change | Edit | Guide |
|---|---|---|
| Research briefs, sources, replication data | `library/` | [library/README.md](library/README.md) |
| A finished lesson | `content/modules/<module>/<lesson>.md` and `.json` | [content/AUTHORING.md](content/AUTHORING.md) |
| A lesson visual | `src/components/viz/m<NN>/`, registered in that module's `unit-<letter>.tsx` | content/AUTHORING.md |
| A lab | `src/components/labs/`, registered in `src/lib/labs.ts` | |
| Handbook entries | `content/handbook/entries.json` | |
| Database tables and queries | `src/lib/db.ts` | |

### Code conventions

- Pages are static server components. Anything that reads the database is a client component fetching a JSON endpoint under `src/app/api/`; GET handlers call `await connection()`.
- Visuals are inline SVG with a `viewBox`, use the helpers in `src/components/viz/shared.tsx`, work in light and dark mode, and have an `aria-label`.
- No new npm packages without a reason recorded in DECISIONS.md.
- British spelling, sentence-case headings, no em dashes in learner-facing text.

### Before you finish

```
npx tsc --noEmit
npm run lint
npm run validate:content
node scripts/validate-handbook.mjs
npm run build
```

When several agents work at once, do not run `npm run build` or a dev server (the build output collides); run the first four and leave the build to whoever integrates.

### Agents and models

Research and fact-checking agents run on Sonnet, about five at a time (citation databases rate-limit beyond that). See decision 13.

### Git

Commit in small logical steps with Conventional Commit messages. Do not add AI co-author lines or "generated with" attributions to commits or pull requests.
