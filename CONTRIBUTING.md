# Contributing to Mindworks

Thanks for helping. Corrections to facts matter most here, so they are the most welcome kind of contribution.

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md). For security problems, see [SECURITY.md](SECURITY.md) instead of opening an issue.

## Reporting an error in the course

Open an issue with the **Factual correction** template, which asks for:

- the module and lesson (or handbook entry)
- what the text says now
- what it should say, with a source: a paper (DOI if possible), an open textbook, or a replication report

Lessons are written from the research library, so a fix usually touches both the brief in `library/modules/<nn>/` and the lesson in `content/modules/<nn>/`.

## Changing the code or content

1. Fork the repository and create a branch.
2. Install with Node.js 24 or later: `npm install`, then `npm run dev`.
3. Follow [content/AUTHORING.md](content/AUTHORING.md) for lessons and [library/README.md](library/README.md) for research briefs.
4. Run the checks before opening a pull request:

   ```
   npm run lint
   npx tsc --noEmit
   npm run validate:content
   node scripts/validate-handbook.mjs
   npm run build
   ```

5. Keep pull requests focused, and explain the why in the description.

## Ground rules

- Every factual claim needs a citation that a reviewer can check.
- Mark replication status honestly. If a finding is disputed, say so.
- Do not commit copyrighted papers, books or lecture files. The `offline/` downloads stay out of git; only the manifests are tracked.
- Never commit `.env.local` or API keys.

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
