# Reconciliation report: modules 8, 9 and 10

Scope: `08-influence-persuasion`, `09-mental-health`, `10-philosophy-of-mind` (66 lessons). Source of truth: `library/replication/replication-status.json` (entries with `evidence_read: true`), then the lesson's research brief in `library/modules/<module>/lessons/`. Only files under `content/modules/` for these modules were edited. Validation: `node scripts/validate-content.mjs 08-influence-persuasion 09-mental-health 10-philosophy-of-mind` gives 0 errors and 0 warnings.

## Changes

| # | Lesson | Study | Old | New | Source |
|---|---|---|---|---|---|
| 1 | 08 w1-l1 | Open Science Collaboration 2015 | not-tested | mixed | entry `osc-2015-overall` (also Camerer 2018, 13 of 21, now named in the note) |
| 2 | 08 w2-l1 | Ebersole and colleagues (Many Labs 3) 2016, replication of Cacioppo, Petty and Morris 1983 | mixed | failed | entry `ml3-elaboration-likelihood` (the need-for-cognition interaction did not replicate; only the main effect did) |
| 3 | 08 w3-l1 | Cialdini and colleagues 1975 (door-in-the-face) | mixed | replicated | entry `door-in-the-face` (Genschow 2021, n = 391, OR 2.08 vs 2.36) |
| 4 | 08 w4-l1 | Johnson and Goldstein 2003 (defaults, organ donation) | mixed | disputed | entry `default-organ-donation` (Maier 2022 bias-adjusted d = 0.04) |
| 5 | 09 w1-l3 | Kotov and colleagues 2017 (HiTOP) | replicated | not-tested | no entry; the card's own note said support was the consortium's review only; note now says support so far comes from the original group |
| 6 | 09 w2-l1 | Mineka and Cook 1993 | replicated | not-tested | no entry; only Cook and Mineka 1990 (same group); note now says so |
| 7 | 09 w4-l2 | Schultz, Dayan and Montague 1997 | not-tested | replicated | entry `dopamine-reward-prediction-error` (Garrison 2013 meta-analysis; note says this is conceptual support in humans, direct replication of the monkey recordings not read) |
| 8 | 09 w7-l1 | Kirsch and colleagues 2008 (severity) | mixed | replicated | entry `antidepressant-severity` (Fournier 2010 agrees); see "Judgement calls" |
| 9 | 09 w7-l2 | Beecher 1955 | failed | mixed | entry `placebo-effect-overall` (Cochrane: no clinically important effect overall, possible effects on pain and nausea) |
| 10 | 10 w3-l1 | Dehaene and Naccache 2001 | mixed | disputed | entry `global-workspace-vs-iit` (Cogitate 2025) |
| 11 | 10 w6-l1 | Onishi and Baillargeon 2005 | disputed | mixed | entry `infant-implicit-false-belief` (Kaltefleiter 2022, n = 185) |
| 12 | 10 w3-l2 | Cogitate Consortium 2025, method field | "for 0.5, 1.0 or 1.5 seconds" | phrase removed | brief `w3-l2` (the stimulus durations are not in the brief) |

For rows 1 to 11 the `statusNote` was rewritten in one or two sentences from the entry (row 5 and 6 from the card's own note and the brief). No changes were needed in the quizzes or flashcards (.json): their wording already agreed with the corrected statuses (checked for ELM, door-in-the-face, Beecher and Kirsch, Rat Park, Rosenhan, Onishi, Cogitate, backfire, illusory truth, continued influence, accuracy prompts, inoculation, false confessions, dodo bird, dark triad, open-label placebo).

Status changes: 11. Other corrections: 1 (row 12). Prose, myth blocks, checks, quiz and cards needed no edits.

## Items checked and found already consistent

- Illusory truth (08 w5-l1), continued influence and backfire (08 w5-l3), inoculation (08 w8-l2), accuracy prompts (08 w5-l2, w8-l3), false confessions (08 w7-l1): card statuses match the entries; prose and quiz do not claim more than the entries support.
- Rat Park (09 w4-l2): mixed, matches entry; prose says no successful direct replication plus conceptual support.
- Rosenhan (09 w1-l2 and w5-l1): both cards `disputed`, wording says disputed and "cannot be relied on", not "discredited".
- Open-label placebo (09 w7-l2, Kaptchuk 2010): mixed, matches; 0.72 (11 trials) matches the entry.
- Dodo bird verdict (09 w6-l2): lesson presents it as contested with critics' reply; entry is `disputed`; no card to change and no claim added.
- Dark triad (09 w6-l1, Paulhus and Williams 2002): replicated, matches `dark-triad-overlap`; "distinctness argued over" matches.
- Same study in several lessons: Pennycook 2021 (w5-l2, w8-l3) both replicated; Rosenhan 1973 (09 w1-l2, w5-l1) both disputed; Cogitate 2025 (10 w3-l1, w3-l2) both disputed. No status conflicts remain.
- Numbers: every number in every study card and in the prose was checked against the lesson brief by script. All matched except derived or illustrative figures (for example 175% = 1.75 times, 73% minus 100%, worked polygraph examples) and the Cogitate durations fixed in row 12.

## Cards left alone because the file's evidence was not read (`evidence_read: false`)

- 08 w3-l2, Karremans, Stroebe and Claus 2006 (card `disputed`; entry `subliminal-advertising` is `failed`, unread). Left as is.
- 09 w7-l3, Brickman, Coates and Janoff-Bulman 1978 (card `mixed`; entry `hedonic-adaptation-lottery` is `mixed`, unread). Status agrees; left as is.

## Cards left alone as judgement calls

- 08 w4-l1, DellaVigna and Linos 2022 (`replicated`): the entry `nudge-units-scale` (`mixed`) is about Thaler and Sunstein's claim, and this card is the evidence that tested it, so it was not matched.
- 08 w8-l2, Modirrousta-Galian and Higham 2023 (`disputed`): evidence against the finding in entry `inoculation-misinformation` (`mixed`), not the original study.
- Meta-analysis or replication cards with no entry of their own (Scheibehenne 2010, Mertens 2022, Chan 2017, Border 2019, Buttrick Many Labs 5 and similar): not matched to the originals' entries.
- 08 w5-l1, Fazio and colleagues 2015 (`replicated`): not an entry itself; the illusory-truth entry (Hasher 1977) is also `replicated`. The note ("repetition effect is robust, 51 studies") does not contradict the entry's smaller corrected effect (g = 0.37) but does not mention it either; no number was added.

## Contradictions I could not resolve

- Spitzer's critique of Rosenhan is dated 1975 in the 09 w1-l2 brief and card and 1976 in the 09 w5-l1 brief and card. The module 9 verification report lists "Spitzer 1976". The replication file does not mention Spitzer, so I left both lessons as written. Someone should decide whether these are two different Spitzer papers or one.
- Kirsch 2008 appears under two entries with different statuses: `antidepressant-efficacy` (mixed, about overall efficacy) and `antidepressant-severity` (replicated, about severity). The lesson's card describes the severity result, so I used `antidepressant-severity`. The lesson prose still says "later analyses debate this pattern" (from the brief); it does not contradict the card but is more cautious than the entry.
- 08 w7-l1 (false confessions): entry `false-confessions-interrogation` says a direct replication of Kassin and Kiechel was not read and support is conceptual. The card keeps `replicated` (matches the entry) and its note already says "replicated conceptually", so I did not change it.
