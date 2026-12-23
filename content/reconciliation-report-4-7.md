# Reconciliation report, modules 04 to 07

Scope: `04-judgment-decisions`, `05-emotion-motivation`, `06-development-personality`, `07-social-psychology` (72 lessons, 238 study cards). Source of truth: `library/replication/replication-status.json` (entries with `evidence_read: true`), and the lesson briefs for numbers. Validator after edits: 72 lessons, 0 errors, 0 warnings.

## Changes made

| Lesson | Study | Old | New | Source |
|---|---|---|---|---|
| w1-l1-three-shortcuts | Klein and colleagues (Many Labs 2) 2018, incidental anchor | 95% interval "0.01 to 0.09" | "-0.01 to 0.09" (d = 0.04 unchanged) | `anchoring` entry note (read from the published paper); brief is wrong |
| w1-l1-three-shortcuts | Tversky and Kahneman 1974 (anchoring wheel) | mixed | replicated, note rewritten | `anchoring` |
| w3-l3-facial-feedback-and-regulatory-flexibility (05) | Strack, Martin and Stepper 1988 | failed | mixed, note rewritten | `facial-feedback` |
| w1-l3-vygotsky-and-theory-of-mind (06) | Onishi and Baillargeon 2005 | disputed | mixed, note rewritten | `infant-implicit-false-belief` |
| w3-l2-moral-intuition-and-gilligan (06) | Haidt 2001 | mixed | disputed, note rewritten (see judgement calls) | `moral-dumbfounding` |
| w5-l3-nature-and-nurture (06) | Bouchard, Lykken, McGue, Segal and Tellegen 1990 | mixed | replicated, note rewritten | `twin-heritability` |
| w2-l1-attribution (07) | Jones and Harris 1967 | not-tested | mixed, note rewritten (says it is a cautious label, not a direct test) | `fundamental-attribution-error` |
| w4-l3-reducing-prejudice-stereotype-threat (07) | Steele and Aronson 1995 | not-tested | mixed, note rewritten (says status rests on the girls and maths literature) | `stereotype-threat` |
| w7-l3-culture-weird-reliability (07) | Henrich, Heine and Norenzayan 2010 | failed | not-tested, note rewritten (a review, not replicable) | `weird-samples` |
| w5-l1-attraction (07), prose and deeper-reading note | Shaky-bridge study (mentioned, no card) | "failed to replicate" | adds that the 1979 failures used other fear settings, not the bridge, and no direct bridge replication was found | `bridge-arousal-attraction` |

Eight status changes on cards (Many Labs 2 interval and the w5-l1 wording are the two other corrections).

Checked and already correct (no change needed):

- Shaky bridge card (w1-l1-classic-theories-of-emotion, Dutton and Aron 1974): status failed, and its note already says the four 1979 studies used other frightening settings, not the bridge. Its flashcard c7 already says "other fear settings".
- Infant helper and hinderer (w3-l3-are-babies-moral, Hamlin 2007 and ManyBabies 4): both failed, numbers match (49.34%, 55.85%, 37 labs, 1,018 tested, 567 included).
- Marshmallow test (w5-l3 Mischel 1972, Watts 2018; w4-l2 Watts 2018): all mixed; consistent with each other and with `marshmallow-test`.
- Other studies appearing in more than one lesson agree: Berridge and Robinson 1998 (mixed in both). Many Labs 1 and 2 appear as replicated or failed in w1-l1 and as mixed in w7-l3, but these are different findings (the anchoring items, and the incidental anchor, versus the whole project), matching entries `anchoring`/`ml1-overall` and `anchoring`/`many-labs-2-overall`, so I left them.

## Numbers checked against briefs

I checked every number in all study cards, and every number in lesson prose and sidecar JSON, for presence in the lesson's brief (or the module's verification report for a few Asch and Stasser figures). The only mismatch was the Many Labs 2 interval above. Other numbers not in a lesson's own brief were worked examples built by the lesson (cab problem, prospect theory $251 and $214, Brier scores, coin flips, mammography and cancer examples) and checked arithmetically, or came from a different brief for the same study (for example Gigerenzer and Hoffrage, in the w4-l1 brief).

## Brief errors (not edited)

- `library/modules/04-judgment-decisions/lessons/w1-l1-three-shortcuts.md` (line 29) says the Many Labs 2 incidental-anchoring interval is "0.01 to 0.09". It should be -0.01 to 0.09. `library/modules/04-judgment-decisions/verification-report.md` (line 47) has the same error ("[0.01, 0.09]").

## Cards left alone because the file's evidence was not read (`evidence_read: false`)

| Lesson | Study | Card status | File status | Entry |
|---|---|---|---|---|
| w1-l1-classic-theories-of-emotion (05) | Schachter and Singer 1962 | mixed | mixed | `two-factor-emotion` (statuses already agree) |
| w1-l2-piaget-and-infant-knowledge (06) | Baillargeon, Spelke and Wasserman 1985 | disputed | disputed | `infant-object-permanence` (statuses already agree) |
| w3-l3-bias-variance-noise (04) | Kahneman and Klein 2009 | not-tested | mixed (conditions for intuitive expertise) | `expert-intuition-conditions` (differs; left as instructed) |

## Judgement calls and unresolved points

1. **Haidt 2001 (w3-l2-moral-intuition-and-gilligan).** The entry's original is Haidt 2001 but its finding is moral dumbfounding, while the card describes the whole social intuitionist model and its old note said intuition-first is widely supported. I followed the file (disputed) and rewrote the note around dumbfounding, which the lesson prose also ties to this paper. If you prefer to keep the model and the dumbfounding evidence apart, revert to mixed.
2. **Bouchard 1990 (w5-l3).** The entry's original is this paper but its finding is "behavioural traits are moderately heritable", supported by Polderman 2015; the card's finding is twin similarity and IQ. I treated them as the same study and moved the card to replicated.
3. **Strack 1988 versus Wagenmakers 2016 (w3-l3 facial feedback).** The entry treats the pen-in-mouth finding as one entry with status mixed, because the later multi-task study found small real effects. I changed the original-study card to mixed. The Wagenmakers card (the 17-lab replication report, failed) and the Many Smiles card (mixed) are results of replications, so I left them. The lesson prose already says the pen version failed and a modest version survived, which fits.
4. **Cards for replications or related findings inside an entry** were left unchanged where their own finding differs from the entry's headline finding: Plott and Zeiler 2005 (disputed; entry `endowment-effect` is mixed and is matched by the Kahneman, Knetsch and Thaler card), Orben and Przybylski 2019 (mixed; entry `screen-time-wellbeing` is disputed, with Orben as its replication), Greenwald, McGhee and Schwartz 1998 (replicated for the sorting-speed effect; entry `iat-predictive-validity` is disputed and is about behavioural prediction, and the card's note already says what the effect means is disputed), Malle 2006 (failed, about the actor-observer asymmetry, not the entry's headline), Forscher 2019 and Paluck 2019, Miller and Sanjurjo 2018, Kampis 2021, Gross and John 2003.
5. **Onishi and Baillargeon 2005.** The entry's only replication evidence is a related anticipatory-looking task in children (Kaltefleiter 2022). The new note says so. The Kampis 2021 card in the same lesson (failed, not in the file) was left.
6. **Henrich 2010.** I did not name Rad and colleagues 2018 (the entry's audit) in the new card note, to avoid adding a study the lesson does not discuss.
