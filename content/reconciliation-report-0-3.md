# Reconciliation report: modules 0 to 3

Scope: 00-orientation, 01-foundations, 02-brain-biology, 03-cognition (84 lessons, 268 study cards). Cards were compared with `library/replication/replication-status.json` (210 entries), with the current research briefs in `library/modules/<module>/lessons/`, and across lessons. `node scripts/validate-content.mjs 00-orientation 01-foundations 02-brain-biology 03-cognition` passes (0 errors, 0 warnings).

## Changes made

### Status changes (12)

| Lesson | Study | Old status | New status | Source |
|---|---|---|---|---|
| 00 w2-l3 | Simmons, Nelson and Simonsohn 2011 | not-tested | replicated | entry `p-hacking-flexibility` (original; Head 2015 meta-research) |
| 00 w2-l3 | Open Science Collaboration 2015 | not-tested | mixed | entry `osc-2015-overall` (original and Camerer 2018 row) |
| 02 w10-l1 | Bouchard and colleagues 1990 | mixed | replicated | entry `twin-heritability` (original; Polderman 2015) |
| 02 w4-l2 | Maguire and colleagues 2000 | mixed | replicated | entry `london-taxi-hippocampus` (original; Woollett and Maguire 2011, same group) |
| 02 w5-l3 | Vul and colleagues 2009 | disputed | failed | entry `fmri-correlations-sample-size` (original; Marek 2022) |
| 02 w2-l3 | Kirsch and colleagues 2008 | disputed | replicated | entry `antidepressant-severity` (original; Fournier 2010). Same paper is also the original of `antidepressant-efficacy` (mixed); the card's finding is the severity result, so the severity entry was used |
| 03 w1-l2 | Simons and Levin 1998 | not-tested | replicated | entry `change-blindness` (original; the support is a review, Simons and Rensink 2005, and the new note says so) |
| 01 w2-l3 | Cowan 2001 | not-tested | mixed | cross-lesson agreement (rule 4). 03 w2-l1 already said mixed; entry `millers-magic-seven` is mixed |
| 00 w2-l1 | Button and colleagues 2013 | not-tested | mixed | cross-lesson agreement. 02 w5-l3 said mixed; its brief gives mixed (Nord 2017 reanalysis). See "Judgement calls" |
| 01 w4-l2 | Scoville and Milner 1957 | not-tested | replicated | cross-lesson agreement. 02 w3-l2 and 03 w3-l1 both say replicated (their briefs: later lesion and imaging work, Squire 2004). The 01 brief said not-tested |
| 02 w7-l1 | Cherry 1953 | replicated | not-tested | cross-lesson agreement. 03 w1-l1 brief: no registered replication, later work extended it. The 02 brief's "replicated in many shadowing studies" was unchecked general literature |
| 01 w5-l3 | Nisbett and Wilson 1977 | not-tested | mixed | cross-lesson agreement. 03 w9-l3 brief says mixed (strength of the claim disputed); the 01 brief already says the strong version is contested |

Each changed card's `statusNote` was rewritten in one or two plain sentences from the entry (or from the brief, for the cross-lesson cases).

### Other corrections (3)

| Lesson | Item | Old | New | Source |
|---|---|---|---|---|
| 03 w2-l1 | Peterson and Peterson 1959, card result | "about .57 to .74 after 3 and 6 seconds" | "roughly .6 to .7 after 3 and 6 seconds" (.08 to .15 at 15 and 18 seconds unchanged) | brief w2-l1 (the brief gives roughly .6 to .7; .57 and .74 appear nowhere in it) |
| 03 w4-l3 | Note on "what counts as a false memory" | "The 15% and 53.4% figures" | "The 15% and 30.4% figures" | brief w4-l3. 53.4% is a sum (30.4 + 23) not given in the brief or used elsewhere in the lesson; 30.4% is the figure the lesson actually uses |
| 01 w6-l3 | Müller-Lyer paragraph | "covering 16 societies" | clause removed | brief w6-l3 (the brief says only "the Segall et al. (1966) data reviewed by Henrich"; 16 is not in it) |

## Checks that found nothing to change

- Module 0 final corrections are already in the lessons: Protzko 2023 retracted 24 September 2024 (w2-l3 text and flashcard), Carney (first author) no longer believes the effects are real (w2-l2 and 02 w9-l1 cards), Ranehill N = 200 and Carney N = 42, Hagger 2016 (23 labs, d = 0.04, CI -0.07 to 0.15) plus Vohs 2021, Galak 2012, Messerli (r = 0.791 marked secondary; author floated causes), Cepeda 2008 gap percentages (20 to 40% and 5 to 10%), Keshav pass timings (4 to 5 hours beginner, about 1 hour expert), Hoekstra, Button (21%, 18%), Nieuwenhuis, Funder and Ozer, Gignac and Szodorai figures, and no use of the unconfirmed Rowland g = 0.5.
- Corrected database values already reflected in scope: Loftus and Palmer verb effect (four attempts, d 0.07 to 0.22 against about 0.40, one reversed; both lessons and quiz), Rosenhan "disputed" (not "discredited"), power posing (no "preregistered"), oxytocin (no "preregistered"), Trier/Dickerson and Kemeny (208 studies, any stressor), Buss/Walter 2020 (no "smaller"), Hartshorne 2018 critical period, Many Labs 2 (15 of 28, 54%; 14 or 50% at p < .0001), Godden and Baddeley (Murre 2021 did not replicate), testing effect (Yang 2021 g = 0.499, no use of the unconfirmed 0.5 for Rowland).
- A script compared every number in all 84 lessons (.md and .json) with the matching brief. About 290 tokens were absent from the briefs; nearly all were illustrative examples in quick checks or quiz distractors, list numbers, "minutes" front matter, or decimals written differently in the brief (for example .81 versus 0.81). The three real mismatches are in the table above.
- Prose, myth blocks, quick checks, quizzes and flashcards were searched for "replicat", "fail", "disput", "held up", "retract", "debunk", "fraud" and similar words. None contradicted a card's corrected status or number. The changed cards' statuses are not restated in prose or in the .json files, so no further edits were needed.
- Study-status agreement across lessons: duplicate studies (McGurk, Kornell and Bjork, Loftus and Palmer, Garcia and Koelling, Simons and Chabris, Watson and Rayner, Many Labs 2, Bickel, Hodgkin and Huxley, Cosmides, Schultz) already agreed. The five that disagreed (Scoville and Milner, Button, Cherry, Nisbett and Wilson, Cowan) are fixed above.

## Judgement calls (please review)

1. **Cards whose study is itself the test or critique of the entry's claim were left alone.** The entry's status describes the original claim, but these cards describe the testing or critiquing paper, so applying the entry status would mislabel them. Entry status in brackets.
   - Eklund, Nichols and Knutsson 2016 (card replicated; entry `fmri-cluster-inference` failed, because the claim that standard cluster statistics are valid failed; Eklund's own finding is sound)
   - Scheel, Schijen and Lakens 2021 (not-tested; `publication-bias-positive-results` replicated)
   - Burger 2009 (not-tested; `milgram-obedience` mixed)
   - Woollett and Maguire 2011 (not-tested; `london-taxi-hippocampus` replicated)
   - Lim and Dinges 2010 (not-tested; `sleep-deprivation-cognition` replicated)
   - Cappuccio and colleagues 2010 (mixed; `sleep-duration-mortality` replicated; the brief gives mixed because the data are observational and self-reported)
   - Melby-Lervag, Redick and Hulme 2016 (not-tested; `brain-training-transfer` failed)
   - Cogitate Consortium 2025 (not-tested; `global-workspace-vs-iit` disputed)
   If you want the entry status applied to these too, they are a mechanical change.
2. **Button 2013.** The only entry that cites Button (`neuroscience-low-power`, failed) encodes the opposite claim (that typical neuroscience studies are adequately powered), so "failed" would mislabel Button's own finding. The two Button cards (00 w2-l1 not-tested, 02 w5-l3 mixed) were unified at mixed, following the module 2 brief (Nord 2017 reanalysis). The file has no entry that matches Button's finding directly.
3. **Simmons 2011 and OSC 2015.** The old notes said a badge "does not fit" because these are demonstrations or replication projects. The entries do give them a status with evidence read, so the cards now follow the entries.

## Cards left alone because the file's evidence was not read (`evidence_read: false`)

- Levitt and List 2011 (01 w5-l2), card disputed; entry `hawthorne-effect` disputed, evidence not read. Statuses already agree.
- Simons and Chabris 1999 (03 w1-l2 and 03 w9-l3), card replicated; entry `inattentional-blindness` replicated, evidence not read. Statuses already agree; both lessons give their own figures (46% of 192 observers missed the unexpected event) from the brief.

No other card in scope matched one of the 11 entries with `evidence_read: false`.

## Contradictions not fully resolved

- **Briefs disagreed with each other, with no file entry to decide.** Scoville and Milner (01 brief not-tested; 02 and 03 briefs replicated in outline), Cherry 1953 (02 brief replicated from unchecked general literature; 03 brief no registered replication), Nisbett and Wilson (01 brief not-tested; 03 brief mixed). I chose the better-evidenced or more cautious brief in each case (see the table). The 02 brief for Scoville and Milner says "replicated" on the strength of general knowledge; if you prefer the 01 position, set all three to not-tested.
- **Many Labs 2 rate.** The entry records both 15 of 28 (54%, p < .05) and 14 of 28 (50%, published count at p < .0001). The 00 and 01 lessons use 54%; 01 w6-l3's note gives both. Left as is because they match the entry.
- **H.M. age 27 at surgery** (02 w3-l2) is in the 01 brief (w4-l2) but not in the 02 brief for that lesson. Left unchanged.
- **Statuses with no entry and no brief conflict** (most `not-tested` cards for historical papers, reviews and tools) were not touched.
