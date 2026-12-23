# Handbook data

`entries.json` is the source for `/handbook` and `/handbook/<id>`: every named effect, bias, heuristic, model, theory, law, paradox, fallacy, thought experiment, technique and principle taught in the course. `categories.json` lists the groups (id, name, one-line description, hue for colour).

Every statement comes from the fact-checked research library (`library/modules/*/lessons`, glossaries, verification reports and `library/replication/replication-status.json`). The same accuracy and style rules as `content/AUTHORING.md` apply when editing.

## Entry fields

- `id`: kebab-case, unique, used in the URL. Required.
- `name`, `aka` (optional list of other names).
- `kind`: effect, bias, heuristic, model, theory, law, paradox, fallacy, thought-experiment, technique or principle.
- `category`: an id from `categories.json`.
- `oneLine` (one plain sentence), `explanation` (80 to 150 words), `example`.
- `evidence`: `status` (replicated, mixed, failed, disputed, not-tested), `note`, and `findingId` when a row in the replication file covers the idea. With a `findingId` the status must equal that row's status.
- `watchFor`, `counter`, `origin`: optional; include only what the library supports.
- `related`: ids of other entries.
- `lessons`: lesson keys `<module-folder>/<lesson-file-without-.md>`. May be empty only when `evidence.findingId` is valid (the idea is then in the replication record but taught in no lesson); the entry page says so and links to the Evidence row.

## Linking from lessons

Link to `/handbook/<id>`. `getEntriesForLesson(key)` in `src/lib/handbook.ts` returns the entries that list a lesson.

## Checking

```
node scripts/validate-handbook.mjs
```

It fails on missing fields, invalid kinds, categories or statuses, duplicate ids, unknown related ids, lessons that do not exist (an empty list is allowed only with a valid findingId), unknown findingIds, status mismatches and dashes. Short or long explanations are warnings.
