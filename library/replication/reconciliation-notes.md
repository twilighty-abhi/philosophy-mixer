# Reconciliation notes (2026-12-23)

Notes collected from the verification reports in `library/modules/*/verification-report*.md` about `replication-status.json`, grouped by entry id. Each note gives the report it came from and what happened after I checked it against a source. "Applied" means the JSON was changed; "no change" means the file was already right or the note could not be confirmed; "unresolved" means I could not read a source that settles it and left the entry as it was.

Report short names: M0 = 00-orientation, M1 = 01-foundations, M2a/M2b = 02-brain-biology a/b, M3a/M3b = 03-cognition a/b, M4 = 04-judgment-decisions, M5 = 05-emotion-motivation, M6 = 06-development-personality, M7a/M7b = 07-social-psychology a/b, M8a/M8b = 08-influence-persuasion a/b, M9a/M9b = 09-mental-health a/b, M10 = 10-philosophy-of-mind, M11a/M11b = 11-philosophy-living-thinking a/b, M12 = 12-capstone.

## Corrections to existing entries

### terror-management
- M11b: file lists the Many Labs 4 sample as "not confirmed" and says Burke's meta-analysis is "likely inflated by publication bias"; the ML4 abstract gives 21 labs and 2,220 participants (replicating Greenberg 1994); Burke's abstract does not mention publication bias. **Applied.** Checked: the preprint abstract (Semantic Scholar) says 21 labs and 2,220; the published Collabra abstract (Crossref) says 17 labs and 1,550 after exclusions. Both are now in the entry. The publication-bias remark was removed.

### protzko-high-replicability
- M0: coded "disputed"; the paper is retracted (note DOI 10.1038/s41562-024-01997-3, 24 Sept 2024); "retracted" would be more accurate. **Applied to summary and note.** I read the retraction note in PMC (PMC11493675). Status stays "disputed" because the status list has no "retracted"; the summary now begins "RETRACTED".

### weird-samples
- M11b: labelled "failed", which does not fit a conceptual review; Rad et al. 2018 is a descriptive audit. M7b: lesson called the WEIRD critique "replicated"; the file says failed; a conflict of framing. **Applied.** Status failed -> not-tested; finding, summary, note reworded. Rad 2018 abstract read.

### free-will-belief-cheating
- M10: author list wrong (file: Shepard, Nahmias, Sripada, Ross); Europe PMC gives Nadelhoffer, Shepard, Crone, Everett, Earp, Levy. **Applied.** Europe PMC record read.

### cleanliness-moral-judgment
- M11a: sample given as "about 200 across two studies"; abstract gives N = 208 and N = 126 (original N = 40 and 43). **Applied** (the replication sizes were already 208 and 126 from an earlier pass; I added per-experiment effect sizes and corrected the original n from 40/44 to 40/43). Johnson 2014 abstract read.

### anchoring (Many Labs 2 incidental anchoring interval)
- M4: lesson and report say d = 0.04 [0.01, 0.09]; the file says [-0.01, 0.09]. **No change to the JSON (it was right); note clarified.** FORRT quotes ML2 p. 16 as d = 0.04, 95% CI [-0.01, 0.09], original d = 0.30. The interval is symmetric around 0.04, which [0.01, 0.09] is not. The wrong one is the Module 4 verification report row for w1-l1 and, per its own text, the lesson `w1-l1-three-shortcuts.md` (outside my scope). I could not read the ML2 table directly (PDF text not extractable here), so this rests on the FORRT row and the interval's symmetry. N = 6,826 is from the earlier file and M4; not re-read by me (**unresolved**).
- M4: ML1 weighted d values confirmed in ML1 Table 2 by M4. No change.

### rat-park-addiction
- M9a: original DOI empty; is 10.1007/BF00426903. Petrie 1996 failed attempt not listed (Psychol Rep 78(2) 391-400, DOI 10.2466/pr0.1996.78.2.391). **Applied.** Both abstracts read.

### rosenhan-sane-insane
- M9a: summary says "discredited"; "disputed" is right. **Applied.** Scull's abstract concludes fraud; the checker's further points (Scull says non-existence of other pseudopatients is unprovable; Cahalan identified about two and a half of eight) are attributed to M9a in the note and were not re-read by me.

### loss-aversion
- M4: file gives the preprint interval [1.824, 2.104]; published AEA abstract gives [1.820, 2.102]. **Applied.** Crossref abstract for the Journal of Economic Literature version (10.1257/jel.20221698) gives [1.820, 2.102]; the preprint abstract gives [1.820, 2.105]. The file's [1.824, 2.104] matched neither.

### global-workspace-vs-iit
- M3b: `original.doi` 10.1016/S0010-0277(00)00123-2 does not look like the Cogitate 2025 paper (10.1038/s41586-025-08888-1). **No change.** That DOI is Dehaene & Naccache 2001, which is the entry's `original` (the replication row correctly cites Cogitate 2025). Both confirmed in Europe PMC. M10: lesson said not-tested, file says disputed; lesson followed the file. No change.

### power-posing
- M2b: file says "larger preregistered tests"; preregistration of Ranehill 2015 could not be confirmed. **Applied:** "preregistered" removed. The Ranehill abstract is not indexed in Europe PMC or Semantic Scholar, so I could not confirm either way. M0: read Carney's statement (N = 42, no longer believes in the effects); attributed to M0, not re-read.

### trier-stress-cortisol
- M2b: the file says it could not confirm a specific meta-analysis; Dickerson & Kemeny 2004 (208 studies) is it. **Applied.** Abstract re-read; the note now says it covers stressors in general, not the Trier test specifically.

### positivity-ratio
- M9b: JSON says 3:1; Fredrickson and Losada claimed 2.9. **Applied.** Brown 2013 abstract names the ratio 2.9013.

### open-label-placebo
- M9b: "medium-sized effect" in JSON; the 2021 meta-analysis (von Wernsdorff) gives SMD 0.72. **Applied.** Abstract read (Crossref): SMD 0.72 [0.39, 1.05], 11 trials. Entry now carries both 0.72 (clinical) and 0.43 (Spille, non-clinical). "Mostly self-reported outcomes" is from M9b, not in the abstract.

### bridge-arousal-attraction
- M5: lesson now follows the file (failed) but the four 1979 studies used other fear-producing settings, not the bridge; no modern direct replication. M7b: same warning. **Applied.** Kenrick 1979 abstract read: aversive circumstances, no bridge named.

### testing-effect
- M0: g about 0.5 for Rowland 2014 cannot be confirmed from the abstract. **Applied to note only; value kept as approximate.** The abstract has no effect size. A search summary of a secondary meta-analysis (Donoghue & Hattie 2021) gives d = 0.50 and 61 studies; I did not read it myself. **Unresolved** for the exact value and for g versus d.

### critical-period-language
- M3b: file says decline is gradual and later than first claimed, but Hartshorne 2018's own wording is "sharply-defined" ending about 17.4. **Applied.** Abstract read.

### cross-cultural-mate-preferences
- M2b: file says "though smaller"; Walter 2020 abstract says "remains robust" and does not say smaller. **Applied.** Abstract re-read.

### oxytocin-trust
- M2b and M2a: "larger preregistered tests found nothing" not confirmed; Nave 2015 conclusion only via search summary. **Applied:** "preregistered" removed, Nave 2015 context added. M2a also says the file cites Declerck 2020 and Walum 2016, not re-read by M2a; I did not re-read Declerck either (**unresolved**).

### fundamental-attribution-error
- M7a: Malle 2006 tests actor-observer asymmetry, not Jones & Harris. **Applied to summary.** The entry's own result text already said so. Status mixed is a cautious label (**unresolved**: no direct test found).

### ml3-elaboration-likelihood, towel-reuse-social-norms, professor-priming, money-priming-self-reliance
- M8a: ELM marked replicated (suggest mixed); towel reuse not-tested; professor priming N wording; money priming cites Rohrer 2015. **No change.** All four were already corrected in the earlier review (see CHANGES.md): ELM failed with the F = 0.129 detail, towel reuse mixed, professor priming 4,493 across 23 labs (6,454 across 40), money priming replaced by Rohrer 2019. I did not re-open the papers.

### cyberball-ostracism, rubber-hand-illusion, twin-heritability, candidate-gene-5httlpr, education-gwas-polygenic, menstrual-cycle-mate-preference, sleep-memory-consolidation
- M2b: consistent with what was read, except the dACC pain-overlap claim and "120 studies" not checked. No change; "120 studies" unresolved.

### stereotype-threat, stanford-prison, milgram-obedience, iat-predictive-validity, intergroup-contact
- M7a: stanford-prison lists the original as Naval Research Reviews (no DOI) while the lesson cites Haney, Banks & Zimbardo 1973 in Int J Criminology and Penology; "24 participants" versus Le Texier's 11 guards and 11 prisoners; Milgram "n=40 baseline" fits only the 1963 study; ML-style values for dissonance (39 labs, N = 4,898, 19 countries); intergroup contact randomised studies weaker (Paluck 2019). **Unresolved:** I did not open these papers. No change.

### hart-risley-word-gap
- M3b: entry has no DOI or evidence URL; kept disputed in lesson for the broader question. **Unresolved** (book, no DOI).

### money-happiness-plateau
- M11b: "about 33,000 adults" not in the abstract. **No change needed:** `n` is already null and the note says it is unconfirmed.

### inattentional-blindness, expert-intuition-conditions, face-competence-elections, infant-object-permanence, two-factor-emotion, serial-position, hawthorne-effect, subliminal-advertising, watching-eyes, hedonic-adaptation-lottery, gettier-cross-cultural
- M3a, M3b, M4, M5, M6, M12, M1: these have `evidence_read` false and the checkers could not settle them either (M3a read Simons & Chabris and Drew; M6 read Bogartz et al. 2000 for infant object permanence; M12 found only same-lab extensions for face-competence; M4 kept expert-intuition as a conceptual paper). **Unresolved**, left as they were.

### cbt-efficacy, intuitive-cooperation, ml1-overall, many-labs-2-overall, osc-2015-overall, loftus-misinformation, dopamine-reward-prediction-error, harlow-attachment
- M11b (cbt-efficacy verified:false sample), M4/M7b (intuitive-cooperation N 15,850), M4 (ML2 54% vs 50%), M2a/M6 (dopamine, Harlow only conceptual): no error found; these are wording or already flagged in the file. No change.

## Entries requested by checkers

Added (all from sources I read; see CHANGES.md): helper-hinderer-infants (M6; ManyBabies 4), infant-implicit-false-belief (M6, M10), illusory-truth (M8b), continued-influence-misinformation (M8b), backfire-effect (M8b), inoculation-misinformation (M8b), accuracy-prompts (M8b), false-confessions-interrogation (M8b), wason-selection-task (M11a), moral-dumbfounding (M11a), incidental-disgust-moral-judgment (M11a), godden-baddeley-context-memory (M3a), loftus-pickrell-lost-in-mall (M3a), disfluency-analytic-reasoning (M4), rottenstreich-hsee-affect-risk (M4), dark-triad-overlap (M9b), forer-barnum-effect (M12), dodo-bird-verdict (M9b).

Requested but **unresolved** (no abstract or table that I could read, so not added):
- Polygraph accuracy (M8b): the NAS 2003 report and Iacono & Ben-Shakhar 2019 have no retrievable abstract. Existing `lie-detection-accuracy` entry covers human lie detection only.
- Belief bias (M3b, M11a): Dube, Rotello & Heit 2010 and Trippas 2014 had no retrievable abstracts; only titles were read.
- Darley and Batson Good Samaritan study (M7b, M11a): original abstract not retrievable; no replication row found in FLoRA (404). Checkers also say no replication exists.
- Kruger-style thin slices (M12): Ambady & Rosenthal 1992 has no indexed abstract; r = .39 is from a preview text seen by M12 only.
- Dunning-Kruger (M3b): file already "disputed", matching the lesson; no detail needed updating.
- Other gaps named by checkers and not added: Kohlberg and Gilligan, Big Five outcomes, Greene dual process, MBTI (M6); Soon 2008, Strohminger & Nichols 2014 (M10); Beecher's 35 percent, Hrobjartsson & Gotzsche, DBT, Harvard Study of Adult Development (M9b); media multitasking, neonatal imitation, Bobo doll, Bartlett (M3a); adult neurogenesis already in file; Hertwig description-experience gap (M4); Hamlin/Seery/Kral/MYRIAD/Killingsworth & Gilbert (M11b). Not in the task's required list and no source read.
