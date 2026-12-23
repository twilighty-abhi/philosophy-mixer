# Changes made in the source-checking review

The first version of this database was written from memory; Crossref was used only to confirm that citations exist. This review re-checked every one of the original 134 entries against abstracts, paper tables and the FORRT Replications and Reversals / FLoRA databases (see `sources/`), then added entries to fill thin subfields. All 134 original entries now have `evidence_read`, `evidence_url` and `evidence_note`.

## Status changes (12)

| Entry | From | To | Why |
|---|---|---|---|
| milgram-obedience | replicated | mixed | FORRT row lists status mixed: partial replications (Burger 2009, n=70, stopped at 150 V) found slightly lower obedience; evidence that many participants doubted the scenario and rejection of Milgram's own interpretation. The headline compliance finding replicates in modified form; the full procedure cannot be rerun. |
| ml3-elaboration-likelihood | replicated | failed | Many Labs 3 (read via FLoRA coding of the paper, p. 76): argument-quality main effect replicated but the need-for-cognition x argument-quality interaction, the Cacioppo et al. 1983 finding, did not (F = 0.129, p = .72). The previous file wrongly called it replicated. |
| terror-management | mixed | failed | Many Labs 4 (21 labs, preregistered, about 2,200 participants) found no mortality-salience effect on worldview defence, Hedges g 0.03 to 0.06 with narrow CIs (FORRT row, FLoRA, ML4 abstract). Other direct replications (Saetrevik & Sjastad 2019; Rodriguez-Ferreiro 2019, d = 0.09) were also null. The meta-analysis (r = .35) is the only support and is bias-prone. |
| verbal-overshadowing | mixed | replicated | Two Registered Replication Reports (RRR1 and RRR2, Alogna 2014) found a robust but smaller effect: 4% (immediate) and 16% (20-min delay) fewer correct lineup picks versus 25% originally. FORRT row also lists replicated. |
| loftus-misinformation | replicated | mixed | FORRT row for Loftus & Palmer 1974 (the cited original) lists 4 later attempts (Winter & Marmolejo 2001, Goldschmied 2016 two experiments, Raghunath 2021, Salovich 2020) that did not replicate the verb effect on speed estimates or broken-glass reports (d 0.07 to 0.22 vs 0.40 originally). The broader misinformation effect is robust (Loftus 2005 review), so the finding is split. |
| handwriting-vs-typing | failed | mixed | FORRT row lists status mixed and FLoRA lists 2 replications (1 mixed, 1 failed). Urry 2021 (n=142) failed to find the quiz advantage and its meta-analysis of 8 similar studies agreed, but Morehead 2019 was mixed and verbatim-notes finding did replicate. |
| oxytocin-trust | mixed | failed | FORRT row lists status not replicated: Declerck 2020 preregistered replication (n=677) found no support (beta -0.136) and Lane 2015 (n=95 and 61) found no effect; original n=128. |
| bridge-arousal-attraction | not-tested | failed | Previously not-tested, but FLoRA records Kenrick et al. 1979, four studies that all failed to reproduce the Dutton & Aron attraction finding. Abstract read. |
| door-in-the-face | mixed | replicated | FLoRA records a successful direct replication (Genschow 2021, n=391, OR 2.08 vs original OR 2.36) and the FORRT row lists replicated. |
| towel-reuse-social-norms | not-tested | mixed | Previously not-tested. Bohner & Schlueter 2014 (two hotel field experiments, N=724 and 204) found norm messages were not more effective than a standard environmental message, though both beat no message; Goldstein 2008 field effect not matched. |
| rat-park-addiction | not-tested | mixed | Previously not-tested. Khoo 2020 review: Rat Park has not been directly replicated and has methodological criticisms, but conceptual replications of enrichment reducing drug intake exist alongside null reports. |
| sleep-memory-consolidation | replicated | mixed | Newbury & Monaghan 2018 meta-analysis (DRM word-list paradigm) found no overall effect of sleep on accurate or false memory, only under moderators (list length, recall vs recognition). The broad claim needs a separate meta-analysis (searched in the sleep batch). |

Cases where FORRT or another database label differs from my status and I kept my status: Macbeth effect (FORRT mixed; kept failed because 4 of 5 direct replications failed and Many Labs 2 N=7,001 found d = 0.00); red impairs performance (FORRT mixed; kept failed, pooled d near zero); conjunction fallacy and Dunning-Kruger (kept disputed because the argument concerns interpretation); hindsight bias (FLoRA 2 failed, 1 successful; kept replicated because the largest replication succeeded); attraction/decoy effect (FORRT replicated; kept mixed, the contrary Frederick 2014 abstract was not read); handwriting (moved to FORRT's mixed).

## Numbers and citations corrected

- cleanliness-moral-judgment: sample was "about 200 across two studies"; Johnson 2014 ran n = 208 and n = 126.
- professor-priming: RRR was recorded as 4,493 across 40 labs; 23 labs met inclusion criteria (N = 4,493); all 40 labs gave N = 6,454.
- moral-reminders-cheating: recorded as 4,674 across 25 labs; the primary meta-analysis contained 19 replications (n = 4,674).
- money-priming-self-reliance: the cited replication (Rohrer 2015) tested Caruso 2013 (currency priming), not Vohs, Mead & Goode 2006. Replaced with Rohrer 2019 (failed) and a student replication project (mixed).
- intuitive-cooperation: total N of 15,850 could not be confirmed (set to null); added that the compliers-only analysis shows a 10.37-point effect and the authors read it as selection bias.
- ml3-elaboration-likelihood: the effect recorded as replicated was only the argument-quality main effect; the need-for-cognition interaction did not replicate (see status table). In-lab N is 2,365 (2,696 is the whole project).
- honesty-pledge-signing: sample sizes filled in (1,235 direct replication; 4,559 across five conceptual replications).
- hindsight-bias: the cited replication (a review) was replaced by Chen 2021 (N = 890, d = 0.60) with FLoRA failures (Seda 2025, Pinto 2024) noted.
- terror-management: Many Labs 4 numbers filled in (21 labs, about 2,220 to 2,281 participants, g = 0.03 to 0.06).
- protzko-high-replicability: the paper is listed by Crossref as RETRACTED ARTICLE; noted, status kept disputed.
- superforecasting: the citation was a book with no DOI; replaced with Mellers et al. 2014 and 2015 (Good Judgment Project).
- hart-risley-word-gap, birth-order-personality, twin-heritability, personality-stability, cyberball and others: sample sizes that were "not confirmed" were filled from the abstract; where none could be confirmed they are now null with an `n_note`.
- money-happiness-plateau and nudge-units-scale: the previous n values could not be confirmed; set to null.
- rosenhan-sane-insane: the cited book has no abstract; replaced by Scull 2023 (history-of-psychiatry article on Cahalan's findings).
- many-labs-2-overall: preprint text says 15 of 28 (54%) at p < .05; a later passage says 14 of 28 (50%). Both recorded.
- power-posing: removed the unconfirmed claim that felt power rose (Garrison 2016 found it did not).
- loftus-misinformation: the cited review supports the general misinformation effect; the specific verb effect of Loftus & Palmer 1974 failed 4 replications (FORRT row), so status is now mixed.
- levels-of-processing, serial-position, inattentional-blindness, two-factor-emotion: no accessible replication abstract; see unread list below.

## Fields added

`evidence_read` (true only if the abstract, table or database row behind the numbers was read), `evidence_url`, `evidence_note`, `area` (grouping), `status_previous` (where changed), `n_note`, and `added_in_review`. `verified` now equals `evidence_read`. `verification_note` was removed.

## Entries added (58)

- **Perception**: face-valence-dominance (mixed); bouba-kiki (replicated); backpack-hill-slant (disputed); red-attractiveness (mixed); red-cognitive-performance (failed); chimeric-faces-left-bias (replicated); unethical-brightness (failed)
- **Sleep**: sleep-deprivation-cognition (replicated); targeted-memory-reactivation (replicated); cbt-insomnia (replicated); blue-light-glasses-sleep (mixed); sleep-duration-mortality (replicated); school-start-times (replicated); sleep-learning-hypnopaedia (mixed)
- **Neuroscience and brain imaging**: narps-analytic-flexibility (mixed); fmri-cluster-inference (failed); task-fmri-reliability (failed); neuroscience-low-power (failed); adult-neurogenesis (disputed); london-taxi-hippocampus (replicated); brain-size-iq (replicated)
- **Mental health and treatment**: antidepressant-severity (replicated); psychological-debriefing (failed); psilocybin-depression (mixed)
- **Behavioural genetics**: maoa-maltreatment (replicated); height-gwas (replicated); schizophrenia-polygenic (replicated); schizophrenia-candidate-genes (failed); iq-candidate-genes (failed); iq-heritability-age (replicated)
- **Forecasting and expertise**: clinical-vs-mechanical (replicated); planning-fallacy (mixed); inner-crowd (replicated); prediction-markets-replicability (replicated); expert-intuition-conditions (mixed); chess-skill-cognitive-ability (failed)
- **Pain and placebo**: placebo-effect-overall (mixed); naloxone-placebo-analgesia (replicated); swearing-pain (mixed); mindfulness-chronic-pain (mixed); open-label-placebo-ibs-back-pain (mixed); placebo-empathy-analgesia (failed); economic-insecurity-pain (replicated)
- **Language**: future-tense-savings (disputed); grammatical-aspect-intentionality (failed); action-sentence-compatibility (failed); mental-simulation-language (mixed)
- **Philosophy-adjacent (free will and moral psychology)**: xphi-replication-project (replicated); knobe-side-effect (replicated); trolley-double-effect (replicated); gettier-cross-cultural (failed); fake-barn-age (failed); stakes-knowledge-attribution (mixed)
- **Foundations and methods**: ml1-overall (mixed); ml5-peer-review (failed); camerer-2016-economics (mixed)
- **Emotion and motivation**: reappraisal-covid-psa (replicated)
- **Social psychology**: false-consensus (replicated)

## Entries where evidence_read is false (11)

These keep the status from the earlier file or a cautious label, with sample sizes null. They should not drive evidence badges until checked.

- `serial-position` (replicated): No replication or meta-analysis abstract was found and read for Murdock 1962 or Glanzer & Cunitz 1966. The effect is taught as very robust, but that is not verified here, so evidence_read is false. A targeted search of Europe PMC and the web returned only related recall-dynamics papers.
- `inattentional-blindness` (replicated): No replication abstract read. Hyman 2010 abstract not indexed in Europe PMC; a 2025 eLife paper on inattentional blindness measurement exists but does not give replication rates. Sample size and rate of missing the gorilla left unconfirmed.
- `two-factor-emotion` (mixed): No replication source read: FLoRA had no record for Schachter & Singer 1962 and the Reisenzein 1983 abstract was not retrievable. Status mixed is carried from the earlier file unverified.
- `hedonic-adaptation-lottery` (mixed): Lucas 2007 abstract could not be retrieved from Europe PMC or Semantic Scholar and no replication row was found in FORRT or FLoRA. Status mixed carried from earlier file; Brickman 1978 lottery sample not re-read.
- `subliminal-advertising` (failed): No replication or meta-analysis abstract found. The Vicary 1957 claim being fabricated is from the earlier file and was not re-read; a 2020 review of unconscious processing in marketing was found but gives no replication numbers. FORRT row exists for subliminal anchoring (not replicated), a different effect.
- `hawthorne-effect` (disputed): Levitt & List 2011 abstract could not be retrieved from Europe PMC or Semantic Scholar and FLoRA has no record for the original. Status disputed carried from the earlier file, not verified.
- `watching-eyes` (failed): Northover 2017 abstract not retrievable; FORRT shows related not-replicated priming rows (religious priming) but not the eyes effect. Status failed carried from the earlier file and not verified here.
- `face-competence-elections` (mixed): Original (Todorov 2005, Science) found; Sussman 2013 and Lei 2017 preregistered 2008 analysis exist but abstracts were not retrieved; FLoRA had no record. Status mixed carried over unverified.
- `infant-object-permanence` (disputed): The cited paper (Schoner & Thelen 2006) is a dynamic-field model of habituation, not a replication. No multi-lab replication of Baillargeon 1985 was found and FLoRA has no record, so status disputed is carried over unverified.
- `expert-intuition-conditions` (mixed): Title and discussion framing read; the abstract text was not retrieved. Marked evidence_read false for specifics.
- `gettier-cross-cultural` (failed): Only title and journal read; also FLoRA's Many Labs 3 sidebar lists "Normativity and Epistemic Intuitions". Marked evidence_read false.

## Sources used

See `sources/` for one note per project: FORRT Replications and Reversals (forrt.org/reversals) and the FLoRA atlas, Many Labs 1 to 5, Registered Replication Reports, Open Science Collaboration 2015, Camerer 2016 and 2018, Psychological Science Accelerator and other large studies. Abstract-level evidence for individual entries is recorded in each entry's `evidence_url` and `evidence_note`.

## 2026-12-23: reconciliation with the module verification reports

Fact-checkers for each module recorded disagreements with this file. Each correction below was checked against an abstract, a Crossref or Europe PMC record or a retraction note before being applied. Collected notes, including those left unresolved, are in `reconciliation-notes.md`.

### Corrections

- terror-management: Many Labs 4 sample stated as 21 labs / 2,220 (preprint abstract) and 17 labs / 1,550 after exclusions (published abstract); replicates Greenberg 1994 paradigm; removed unsupported "publication bias" remark about Burke 2010. Reason: Module 11b checker; abstracts read.
- protzko-high-replicability: Summary and note now say plainly the paper is RETRACTED (24 Sep 2024) and give the notice reasons; replication row now cites the retraction note DOI. Status kept disputed (no retracted value). Reason: Module 0 checker; notice read in PMC.
- weird-samples: Status failed -> not-tested; finding, summary and note reworded as a review and a descriptive audit, not a replication target. Reason: Module 11b checker; Rad 2018 abstract read.
- free-will-belief-cheating: Author list corrected to Nadelhoffer, Shepard, Crone, Everett, Earp, Levy. Reason: Module 10 checker; Europe PMC record confirms.
- cleanliness-moral-judgment: Replication sizes 208 and 126 stated per experiment with effect sizes; original n corrected from 40/44 to 40/43. Reason: Module 11a checker; Johnson 2014 abstract read.
- anchoring: Note keeps CI -0.01 to 0.09 and states the source (FORRT row quoting ML2 p. 16, symmetric about d=0.04). The file was right; the Module 4 verification report and w1-l1 lesson (0.01 to 0.09) are the ones that are wrong.
- rat-park-addiction: Added missing original DOI 10.1007/BF00426903 and the Petrie 1996 failed attempt (DOI 10.2466/pr0.1996.78.2.391); summary updated. Status stays mixed. Reason: Module 9a checker; both abstracts read.
- rosenhan-sane-insane: Summary and note reworded: "disputed", not "discredited". Reason: Module 9a checker; Scull abstract read, the checker's further detail on Scull and Cahalan not re-read.
- loss-aversion: Interval corrected to published [1.820, 2.102]; DOI changed to the JEL 2024 version. Earlier [1.824, 2.104] matched neither abstract. Reason: Module 4 checker; Crossref and Europe PMC read.
- power-posing: Removed "preregistered" from the summary; named Ranehill N = 200; original-author statement attributed to the Module 0 checker. Reason: Modules 0 and 2b checkers could not confirm preregistration.
- trier-stress-cortisol: Summary now names Dickerson & Kemeny 2004 (208 studies) instead of saying no meta-analysis was found, and says it is not TSST-specific. Reason: Module 2b checker; abstract re-read.
- positivity-ratio: Finding and summary now give the claimed ratio as 2.9013 (about 3:1). Reason: Module 9b checker; Brown 2013 abstract names 2.9013.
- open-label-placebo: Added von Wernsdorff 2021 meta-analysis (SMD 0.72) and replaced "medium-sized effect" with both figures (0.72 clinical, 0.43 non-clinical). Reason: Module 9b checker; abstract read.
- bridge-arousal-attraction: Summary and note now say the four 1979 failures tested other fear-producing settings, not the bridge; no direct replication found. Status stays failed. Reason: Module 5 checker; Kenrick abstract read.
- testing-effect: Note now states the effect size 0.5 is unconfirmed in the abstract and only seen in a secondary source; value kept as approximate. Reason: Module 0 checker.
- critical-period-language: Summary reworded to match Hartshorne 2018 abstract (sharply defined period ending near 17.4) instead of "gradual". Reason: Module 3b checker.
- cross-cultural-mate-preferences: Removed "though smaller" from summary (not in the abstract). Reason: Module 2b checker.
- oxytocin-trust: Removed "preregistered" from summary and added Nave 2015 context. Reason: Modules 2a and 2b checkers could not confirm preregistration.
- fundamental-attribution-error: Summary reworded: Malle 2006 tests the actor-observer asymmetry, not Jones & Harris; mixed kept as cautious label. Reason: Module 7a checker.

### Status changes

- weird-samples: failed -> not-tested. Reason: the entry is a review and a descriptive sampling audit, not a replication target.
- No other status changed. protzko-high-replicability stays disputed because the allowed statuses have no "retracted"; its summary now says RETRACTED.

### Entries added (18)

- helper-hinderer-infants (failed): Infants prefer a character who helped over one who hindered
- infant-implicit-false-belief (mixed): Infants and young children track others' false beliefs implicitly (looking-time and anticipatory-looking tasks)
- illusory-truth (replicated): Repeated statements are judged more true
- continued-influence-misinformation (replicated): Misinformation keeps influencing reasoning after it has been corrected
- backfire-effect (failed): Correcting a false belief can make people believe it more
- inoculation-misinformation (mixed): Playing a game that exposes manipulation tactics makes people better at spotting fake news
- accuracy-prompts (replicated): Prompting people to think about accuracy reduces sharing of false news
- false-confessions-interrogation (replicated): Interrogation tactics and false evidence can lead innocent people to confess
- wason-selection-task (replicated): Most people fail to pick the falsifying cards in Wason's selection task
- moral-dumbfounding (disputed): People stubbornly condemn harmless taboo acts without reasons (moral dumbfounding)
- incidental-disgust-moral-judgment (mixed): Feeling disgust makes moral judgments harsher
- godden-baddeley-context-memory (mixed): Memory is better when recall context matches learning context (divers on land and underwater)
- loftus-pickrell-lost-in-mall (replicated): Suggestion can implant a false childhood memory (lost in the mall)
- disfluency-analytic-reasoning (failed): Hard-to-read fonts make people reason more analytically
- rottenstreich-hsee-affect-risk (failed): Affectively attractive options are preferred more when outcomes are uncertain
- dark-triad-overlap (replicated): Narcissism, Machiavellianism and psychopathy overlap strongly (the Dark Triad)
- forer-barnum-effect (replicated): People rate vague personality descriptions as accurate for themselves
- dodo-bird-verdict (disputed): All bona fide psychotherapies work about equally well (the dodo bird verdict)

Reason for all additions: a module checker reported no entry for the finding and a source with a readable abstract exists. Polygraph accuracy, belief bias, Darley and Batson, and thin slices were requested but not added because no abstract or table could be read (see `reconciliation-notes.md`).

Totals after this change: 210 entries; evidence_read true for 199 and false for 11. `replication-status.md` was rebuilt from the JSON.
