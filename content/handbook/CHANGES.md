# Handbook changes: alignment with the corrected replication database

Work done against `library/replication/replication-status.json` (210 findings; see `library/replication/CHANGES.md`). Entries now total 1380.

## Statuses changed (6)

- weird-samples: failed -> not-tested
- infant-false-belief-looking-time: disputed -> mixed
- implicit-theory-of-mind: disputed -> mixed
- moral-dumbfounding: mixed -> disputed
- incidental-disgust-effect: failed -> mixed
- dodo-bird-verdict: not-tested -> disputed

Each of these also has a rewritten `evidence.note`. In `incidental-disgust-effect` the sentence in `explanation` that said the evidence was "failed or weak" now says mixed.

## findingIds linked (19 entries, 18 findings)

- helper-hinderer-preference -> helper-hinderer-infants
- infant-false-belief-looking-time -> infant-implicit-false-belief
- implicit-theory-of-mind -> infant-implicit-false-belief
- illusory-truth-effect -> illusory-truth
- continued-influence-effect -> continued-influence-misinformation
- backfire-effect -> backfire-effect
- prebunking -> inoculation-misinformation
- accuracy-prompt -> accuracy-prompts
- false-evidence-ploy -> false-confessions-interrogation
- wason-selection-task -> wason-selection-task
- moral-dumbfounding -> moral-dumbfounding
- incidental-disgust-effect -> incidental-disgust-moral-judgment
- context-dependent-memory -> godden-baddeley-context-memory
- memory-implantation -> loftus-pickrell-lost-in-mall
- disfluency-effect -> disfluency-analytic-reasoning
- affect-rich-probability-weighting -> rottenstreich-hsee-affect-risk
- dark-triad -> dark-triad-overlap
- barnum-effect -> forer-barnum-effect
- dodo-bird-verdict -> dodo-bird-verdict

Notes rewritten where the old note said the library had no replication row (disfluency-effect, affect-rich-probability-weighting) and where the finding added detail (the two infant false-belief entries, moral-dumbfounding, incidental-disgust-effect, dodo-bird-verdict). All other findingIds in the file already matched their finding status except `weird-samples` (failed to not-tested, listed above).

## Entries added (43)

Each has an empty `lessons` list and a valid `evidence.findingId`; they are written only from the replication entry.

- macbeth-effect (failed)
- warm-cup (failed)
- money-priming-self-reliance (failed)
- hostility-priming-srull-wyer (failed)
- verbal-overshadowing (replicated)
- moral-reminders-cheating (failed)
- honesty-pledge-signing (failed)
- hungry-judges (disputed)
- handwriting-vs-typing (mixed)
- bilingual-advantage (disputed)
- growth-mindset (mixed)
- moral-licensing (mixed)
- watching-eyes (failed)
- microdosing-psychedelics (failed)
- face-valence-dominance (mixed)
- bouba-kiki (replicated)
- backpack-hill-slant (disputed)
- red-attractiveness (mixed)
- red-cognitive-performance (failed)
- chimeric-faces-left-bias (replicated)
- unethical-brightness (failed)
- targeted-memory-reactivation (replicated)
- cbt-insomnia (replicated)
- blue-light-glasses-sleep (mixed)
- sleep-learning-hypnopaedia (mixed)
- psilocybin-depression (mixed)
- maoa-maltreatment (replicated)
- iq-candidate-genes (failed)
- planning-fallacy (mixed)
- inner-crowd (replicated)
- swearing-pain (mixed)
- open-label-placebo-ibs-back-pain (mixed)
- placebo-empathy-analgesia (failed)
- future-tense-savings (disputed)
- grammatical-aspect-intentionality (failed)
- action-sentence-compatibility (failed)
- mental-simulation-language (mixed)
- knobe-side-effect (replicated)
- fake-barn-age (failed)
- stakes-knowledge-attribution (mixed)
- false-consensus (replicated)
- chess-skill-cognitive-ability (failed)
- economic-insecurity-pain (replicated)

## Findings skipped (8)

Meta-science projects, methods papers or a health claim rather than a named idea a learner would look up.

- protzko-high-replicability: a (retracted) meta-science paper on replicability
- ml1-overall: Many Labs 1 as a project
- ml5-peer-review: Many Labs 5 as a project
- camerer-2016-economics: a replication project in economics
- prediction-markets-replicability: a meta-science method
- narps-analytic-flexibility: a many-analysts methods project
- task-fmri-reliability: a measurement-reliability finding about a method
- mmr-autism: a debunked health claim, not a named psychological idea

## Code changes

- `scripts/validate-handbook.mjs`: `lessons` may be empty if and only if `evidence.findingId` is valid.
- `src/app/handbook/[id]/page.tsx`: when an entry has no lessons, a line says the idea is not taught in a lesson and links to its Evidence row. `src/lib/handbook.ts` needed no change.
- `content/handbook/README.md`: field note updated.
