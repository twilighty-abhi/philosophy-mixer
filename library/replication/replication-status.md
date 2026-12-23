# Replication status of famous psychology findings

This file is generated from `replication-status.json` (210 entries). It was rebuilt after the first version, which was written from memory and checked only for whether the citations exist. Each entry now carries `evidence_read`, `evidence_url` and an `evidence_note`, and the numbers come from the sources listed in `sources/`.

## How to read this

**Statuses**

- **replicated**: the best-powered, preregistered or meta-analytic evidence found the same direction, usually with a smaller effect than first reported.
- **mixed**: some support, but the effect is much smaller, depends on conditions, or good tests disagree.
- **failed**: the best-powered replications found effects near zero (or opposite). A small early literature may still exist.
- **disputed**: the data exist on both sides, or the argument is about what the effect means (or whether the original was sound), not just whether it appears.
- **not-tested**: no replication attempt or meta-analysis was found after searching. One entry has this status (`weird-samples`), because it is a review and a sampling audit, not a replication target (see `CHANGES.md`, 2026-12-23). The three earlier ones were found to have tests.

**evidence_read**

`true` means I read the abstract, table or database row that the numbers come from (Europe PMC abstract, Semantic Scholar abstract, a paper table, or a FORRT Replications and Reversals / FLoRA row) and the cited `evidence_url` points to it. `false` means I could not retrieve a source for the replication evidence; the status is carried over from the earlier file, any sample size is null, and the entry should be treated as unverified. Reading an abstract does not mean the full paper was read, and several entries rest on a review or a meta-analysis abstract; where that is the case the entry says so. A secondary database row (FORRT) is a crowd-sourced summary and its own page warns it was not consistently validated.

**Other fields.** `verified` now equals `evidence_read`. `n` is a number, or text if there were several samples, or null if not confirmed (with `n_note`). `status_previous` is present where I changed a status. `area` is the grouping used here; `subfield` is the finer label. Entries added during this review have `added_in_review: true`.

**Caution.** Status is a judgement about the best available evidence, not a vote count, and it can change. Original effect sizes are often not comparable with replication effect sizes (different measures, designs and sample sizes).

## Counts

Total 210 entries; evidence_read true for 199, false for 11.

| Status | Entries |
|---|---|
| replicated | 68 |
| mixed | 60 |
| failed | 55 |
| disputed | 26 |
| not-tested | 1 |

| Area | Entries | evidence_read true |
|---|---|---|
| Foundations and methods | 12 | 11 |
| Perception | 11 | 9 |
| Attention | 1 | 1 |
| Memory and learning | 12 | 11 |
| Learning and conditioning | 1 | 1 |
| Language | 9 | 9 |
| Education and intelligence | 7 | 7 |
| Neuroscience and brain imaging | 12 | 12 |
| Sleep | 8 | 8 |
| Stress and hormones | 2 | 2 |
| Behavioural genetics | 9 | 9 |
| Pain and placebo | 8 | 8 |
| Judgment and decisions | 15 | 15 |
| Forecasting and expertise | 9 | 8 |
| Emotion and motivation | 13 | 11 |
| Development and personality | 11 | 10 |
| Social psychology | 25 | 24 |
| Influence and persuasion | 15 | 14 |
| Evolutionary psychology | 2 | 2 |
| Mental health and treatment | 12 | 12 |
| Philosophy-adjacent (free will and moral psychology) | 16 | 15 |

## Foundations and methods

### Almost all published psychology studies find positive results (replicated, evidence read)

Journals publish mostly positive results. Registered Reports reveal a far lower rate.

- Original: Sterling (1959). Publication decisions and their possible effects on inferences drawn from tests of significance. J American Statistical Association 54(285). https://doi.org/10.1080/01621459.1959.10501497
- Test: Scheel, Schijen & Lakens (2021). An excess of positive results: comparing the standard Psychology literature with Registered Reports. Advances in Methods and Practices in Psychological Science 4(2). https://doi.org/10.1177/25152459211007467 (N: not confirmed). Scheel 2021: 96% positive results in a random sample of standard psychology articles (N=152) versus 44% in Registered Reports.
- Evidence: https://doi.org/10.1177/25152459211007467. Abstract read via Semantic Scholar.

### Analytic flexibility lets researchers find false positives (replicated, evidence read)

Simulations and meta-research show p-hacking is real. Its effect on overall conclusions is debated.

- Original: Simmons, Nelson & Simonsohn (2011). False-positive psychology. Psychological Science 22(11). https://doi.org/10.1177/0956797611417632
- Test: Head, Holman, Lanfear, Kahn & Jennions (2015). The extent and consequences of p-hacking in science. PLoS Biology 13(3). https://doi.org/10.1371/journal.pbio.1002106 (N: not confirmed). Head 2015: text-mining shows p-hacking is widespread across science, but its effect appears weak relative to real effect sizes, so meta-analytic conclusions are not drastically changed.
- Evidence: https://doi.org/10.1371/journal.pbio.1002106. Abstract read. Simmons 2011 simulation not re-read.

### Being observed improves productivity (disputed, evidence NOT read)

Reanalysis of the original data finds weak evidence. Observer effects exist in other settings.

- Original: Roethlisberger & Dickson (1939). Management and the Worker (book, no DOI).
- Test: Levitt & List (2011). Was there really a Hawthorne effect at the Hawthorne plant? American Economic Journal: Applied Economics 3(1). https://doi.org/10.1257/app.3.1.224 (N: not confirmed). Original data show little evidence
- Evidence: no source read. Levitt & List 2011 abstract could not be retrieved from Europe PMC or Semantic Scholar and FLoRA has no record for the original. Status disputed carried from the earlier file, not verified.

### Classic social and judgment findings replicate across labs (Many Labs 1) (mixed, evidence read)

Ten of thirteen classic effects replicated, some much larger than originally reported (anchoring) and some much smaller; priming effects did not.

- Original: 13 published effects tested in Many Labs 1 (e.g. anchoring, framing, sunk costs, flag and currency priming).
- Test: Klein et al. (2014). Investigating variation in replicability: a "many labs" replication project. Social Psychology 45(3). https://doi.org/10.1027/1864-9335/a000178 (N: 6,344 participants in 36 samples). 10 of 13 effects replicated in the aggregate; imagined contact weak (11% of samples significant); flag and currency priming did not replicate; four anchoring tasks had weighted d from 1.17 to 2.42.
- Evidence: https://eprints.lse.ac.uk/65158/. Paper Table 2 read from the accepted manuscript; see sources/many-labs-1.md.

### Expert pre-data-collection review rescues failed replications (Many Labs 5) (failed, evidence read)

Having original authors and experts redesign the protocols before data collection did not recover the original effects.

- Original: 10 Reproducibility Project: Psychology replications whose original authors had raised design concerns.
- Test: Ebersole et al. (2020). Many Labs 5: testing pre-data-collection peer review as an intervention to increase replicability. AMPPS. https://doi.org/10.1177/2515245920958687 (N: median 6.5 labs per study, median total N 1,279.5). Revised protocols did not raise effects (difference in r .002 or .014); median r .05 revised, .04 RP:P, .11 original RP:P replications, .37 originals; pooled median r .07, 78% smaller than originals.
- Evidence: https://forrt.org/flora-replication-atlas/doi/10.1177/2515245920958687/. Abstract summary read via web search of index pages; FLoRA target list read; full paper not read.

### Laboratory experiments in leading economics journals replicate (mixed, evidence read)

About six in ten lab economics experiments replicated, with effects about two thirds as large as originally published.

- Original: 18 laboratory experiments published in the American Economic Review and Quarterly Journal of Economics, 2011-2014.
- Test: Camerer et al. (2016). Evaluating replicability of laboratory experiments in economics. Science. https://doi.org/10.1126/science.aaf0918 (N: 18 studies). 11 of 18 (61%) replicated in the same direction; mean replicated effect 66% of the original; other indicators 67% to 78%, including a prediction-market measure.
- Evidence: https://doi.org/10.1126/science.aaf0918. Abstract read (Europe PMC).

### Newly discovered preregistered findings replicate at 86 percent (disputed, evidence read)

RETRACTED. This 2023 paper claimed an 86 percent replication rate for 16 new findings using preregistration and other rigour practices. Nature Human Behaviour retracted it in September 2024 because preregistration was misstated and analyses were chosen with knowledge of the data. Do not cite the 86 percent figure as evidence. The authors agreed to retraction over the preregistration statements but disputed the other concerns.

- Original: Protzko et al. (2023). High replicability of newly discovered social-behavioural findings is achievable. Nature Human Behaviour. https://doi.org/10.1038/s41562-023-01749-9
- Test: Retraction Note: High replicability of newly discovered social-behavioural findings is achievable. Nature Human Behaviour (2024). https://doi.org/10.1038/s41562-024-01997-3 (N: not applicable (retracted)). The Editors retracted the article on 24 September 2024 after concerns raised by Bak-Coleman and Devezer: lack of transparency and misstatement of the hypotheses the meta-study tested; lack of preregistration for the measures and analyses behind the headline claim, against statements in the paper asserting preregistration; selection of outcome measures and analyses with knowledge of the data; incomplete reporting. The Editors no longer have confidence in the findings. All authors agreed to retraction because of incorrect statements about preregistration but disagreed with the other concerns.
- Evidence: https://doi.org/10.1038/s41562-023-01749-9. Original abstract read (Crossref/Semantic Scholar: 86% of attempts, effect size 97% of original). Retraction note read in full (PMC11493675, doi 10.1038/s41562-024-01997-3, 24 Sept 2024). Status kept as disputed because the allowed statuses have no 'retracted' value; the paper is retracted.

### Participants can sense future events (precognition) (failed, evidence read)

Seven large replications found no evidence of precognition. The paper became a catalyst for psychology's reform movement.

- Original: Bem (2011). Feeling the future. JPSP 100(3). https://doi.org/10.1037/a0021524 (N: Study 8 n=100, Study 9 n=50 (nine studies, 1,000+ total))
- Test: Galak, LeBoeuf, Nelson & Simmons (2012). Correcting the past: failures to replicate psi. JPSP 103(6). https://doi.org/10.1037/a0029709 (N: 3,289 across 7 experiments). Galak 2012 replicated Bem experiments 8 and 9 and failed; meta-analysis of all replication attempts d = 0.04, no different from zero. FLoRA lists 7 replications, all failed.
- Evidence: https://doi.org/10.1037/a0029709. Galak abstract and FLoRA read.

### Psychology samples are mostly Western, educated, industrialised, rich and democratic (WEIRD), and may not generalise to humans (not-tested, evidence read)

Henrich, Heine & Norenzayan (2010) is a review arguing that WEIRD samples are unusual; it is not a study that can be replicated. Rad et al. (2018) show that Psychological Science still relies almost entirely on Western samples. The concern is well documented, but no replication project has tested whether the claim itself holds, so it has no replication status.

- Original: Henrich, Heine & Norenzayan (2010). The weirdest people in the world? Behavioral and Brain Sciences 33(2-3). https://doi.org/10.1017/S0140525X0999152X
- Test: Rad, Martingano & Ginges (2018). Toward a psychology of Homo sapiens: making psychological science more representative of the human population. PNAS 115(45). https://doi.org/10.1073/pnas.1721165115 (N: not confirmed). Rad, Martingano & Ginges 2018 is a descriptive audit and call to action, not a replication: almost all research published in Psychological Science relies on Western samples and draws inferences about humans in general. Henrich et al. 2010 is itself a review.
- Status changed from failed in this review.
- Evidence: https://doi.org/10.1073/pnas.1721165115. Rad 2018 abstract read (Semantic Scholar, Crossref). Status changed from failed because a review and a sampling audit are not replication targets: failed does not describe them.

### Published psychology findings generally replicate (mixed, evidence read)

Roughly one-third to two-thirds of tested findings replicated, depending on the sample. Effect sizes shrank by about half.

- Original: Open Science Collaboration (2015). Estimating the reproducibility of psychological science. Science 349(6251). https://doi.org/10.1126/science.aac4716 (N: 100 studies from Psychological Science, JPSP and JEP:LMC)
- Test: Open Science Collaboration (2015): 100 replications of studies from three journals. https://doi.org/10.1126/science.aac4716 (N: 100 replications). OSC 2015: 97% of originals significant versus 36% of replications; replication effects about half the original magnitude (mean r .197 vs .403 per the paper, not in abstract); 47% of originals within the replication CI; 39% rated replicated; 68% significant when combined.
- Test: Camerer et al. (2018). Evaluating the replicability of social science experiments in Nature and Science between 2010 and 2015. Nature Human Behaviour 2. https://doi.org/10.1038/s41562-018-0399-z (N: 21 studies (Camerer 2018)). Camerer 2018 (Nature and Science social science 2010-2015): 13 of 21 (62%) replicated with samples about five times larger; replication effect size about 50% of the original; 12 to 14 of 21 on other indicators.
- Evidence: https://doi.org/10.1126/science.aac4716. Both abstracts read (Europe PMC). Mean r values quoted are from the earlier file and marked unconfirmed in the abstract.

### Researchers commonly use questionable research practices (replicated, evidence read)

Surveys across fields find QRPs are widespread.

- Original: John, Loewenstein & Prelec (2012). Measuring the prevalence of questionable research practices with incentives for truth telling. Psychological Science 23(5). https://doi.org/10.1177/0956797611430953
- Test: Fraser et al. (2018). Questionable research practices in ecology and evolution. PLoS ONE 13(7). https://doi.org/10.1371/journal.pone.0200303 (N: 807 researchers (494 ecologists, 313 evolutionary biologists)). Fraser 2018: several QRPs (cherry-picking, p-hacking, HARKing) were prevalent in ecology and evolution. Note this survey is not of psychologists; John 2012 (psychologists) was not read.
- Evidence: https://doi.org/10.1371/journal.pone.0200303. Abstract read; this sample is ecology/evolution, not psychology.

### Social and cognitive findings generalize across samples and cultures (mixed, evidence read)

Half of the tested effects replicated, and differences between countries were smaller than expected.

- Original: Klein et al. (2018). Many Labs 2: investigating variation in replicability across samples and settings. Advances in Methods and Practices in Psychological Science 1(4). https://doi.org/10.1177/2515245918810225
- Test: Klein et al. (2018): 28 findings tested in 125 samples from 36 countries. https://doi.org/10.1177/2515245918810225 (N: 15,305 across 125 samples, 36 countries). Many Labs 2: 28 findings; 15 (54%) significant in the same direction at p<.05 (14 or 50% in the published count at p<.0001); median d 0.60 originally vs 0.15 in replications; 75% of replications had smaller effects, 9 of 28 in the opposite direction; variation across samples small compared with variation across effects (ICC .004 vs .782).
- Evidence: https://psyarxiv.com/9654g/. Preprint full text and abstract read. Preprint states 54% (15 of 28), another passage in the same text says 14 of 28 (50%); both are reported.

## Perception

### Face judgments reduce to two universal dimensions, valence and dominance (mixed, evidence read)

The two-dimension model of how we read faces holds up across world regions when analysed the original way, but weakens when dimensions are allowed to correlate. It describes judgments of faces, not whether those judgments are accurate.

- Original: Oosterhof & Todorov (2008). The functional basis of face evaluation. PNAS. https://doi.org/10.1073/pnas.0805664105
- Test: Jones et al. (2021). To which world regions does the valence-dominance model of social perception apply? Nature Human Behaviour (Psychological Science Accelerator). https://doi.org/10.1038/s41562-020-01007-2 (N: 11,570 participants, 41 countries, 11 world regions). With the original orthogonal analysis the model generalised across regions; with an alternative method allowing correlated dimensions, much less generalisation.
- Evidence: https://doi.org/10.1038/s41562-020-01007-2. Both abstracts read (Europe PMC). Registered Report by the Psychological Science Accelerator.

### Hills look steeper when you carry a heavy backpack (embodied perception) (disputed, evidence read)

Claims that wearing a heavy pack or feeling tired changes how steep a hill looks are widely questioned. Critics argue participants are reporting what they think the researcher wants, not what they see.

- Original: Bhalla & Proffitt (1999). Visual-motor recalibration in geographical slant perception. J Experimental Psychology: Human Perception and Performance. https://doi.org/10.1037/0096-1523.25.4.1076
- Test: Firestone & Scholl (2016). Cognition does not affect perception: evaluating the evidence for top-down effects. Behavioral and Brain Sciences. https://doi.org/10.1017/S0140525X15000965 (N: not confirmed). Review of claimed top-down effects on perception (including effort and slant): identifies recurring pitfalls such as demand characteristics and judgment rather than perception, and offers a checklist; argues no convincing top-down effect has yet passed.
- Evidence: https://doi.org/10.1017/S0140525X15000965. Firestone & Scholl abstract read (Europe PMC); original abstract not available. No direct multi-lab replication was found, so n is null.

### People fail to notice large visual changes (replicated, evidence read)

Change blindness is robust across many methods.

- Original: Simons & Levin (1998). Failure to detect changes to people during a real-world interaction. Psychonomic Bulletin and Review 5(4). https://doi.org/10.3758/BF03208840
- Test: Simons & Rensink (2005). Change blindness: past, present, and future. Trends in Cognitive Sciences 9(1). https://doi.org/10.1016/j.tics.2004.11.006 (N: review). Simons & Rensink 2005 review: change blindness is robust and has broad appeal; authors discuss which inferences are legitimate. No pooled effect size.
- Evidence: no source read. Abstract read; a review, not a replication.

### People favour the left side of a face when judging emotion (chimeric faces) (replicated, evidence read)

People choosing which of two chimeric faces looks happier lean toward the face whose emotion is on the left side of the picture; a recent 551-person replication found it, with a somewhat smaller effect.

- Original: Levy, Heller, Banich & Burton (1983). Asymmetry of perception in free viewing of chimeric faces. Brain and Cognition.
- Test: Dyson (2023), as summarised in the FORRT Replications and Reversals database. (N: 551). Three samples: Hedges g 0.321, 0.317, 0.171; fixed-effect g = 0.262 [0.177, 0.347], versus d about 0.30 to 0.69 originally (n = 111 + 111).
- Evidence: https://forrt.org/reversals/. FORRT row read.

### People match the nonword bouba to round shapes and kiki to spiky shapes (replicated, evidence read)

A cross-cultural online test with speakers of 25 languages found the round-bouba, spiky-kiki link almost everywhere. It looks like a real link between speech sounds and visual shape.

- Original: Kohler (1929), Gestalt Psychology (book; no DOI), popularised by Ramachandran & Hubbard (2001).
- Test: Cwiek et al. (2022). The bouba/kiki effect is robust across cultures and writing systems. Philosophical Transactions of the Royal Society B. https://doi.org/10.1098/rstb.2020.0390 (N: speakers of 25 languages, nine language families, 10 writing systems (sample size not in the part of the abstract read)). Strong evidence for the effect across languages: bouba elicited more congruent (round) responses than kiki; effect largely independent of writing system.
- Evidence: https://doi.org/10.1098/rstb.2020.0390. Abstract read. Original Kohler study not re-read; it predates DOIs.

### People miss a gorilla while counting passes (replicated, evidence NOT read)

Roughly half of participants miss the unexpected event in many replications. Attention is selective more than people assume.

- Original: Simons & Chabris (1999). Gorillas in our midst. Perception 28(9). https://doi.org/10.1068/p281059
- Test: Hyman, Boss, Wise, McKenzie & Caggiano (2010). Did you see the unicycling clown? Applied Cognitive Psychology 24(5). https://doi.org/10.1002/acp.1638 (N: not confirmed). Many people miss even a unicycling clown while walking
- Evidence: no source read. No replication abstract read. Hyman 2010 abstract not indexed in Europe PMC; a 2025 eLife paper on inattentional blindness measurement exists but does not give replication rates. Sample size and rate of missing the gorilla left unconfirmed.

### Quick face judgments of competence predict election outcomes (mixed, evidence NOT read)

Later work finds the effect is smaller and less consistent across countries and contexts; I could not confirm a specific large replication.

- Original: Todorov, Mandisodza, Goren & Hall (2005). Inferences of competence from faces predict election outcomes. Science 308(5728). https://doi.org/10.1126/science.1110589
- Evidence: no source read. Original (Todorov 2005, Science) found; Sussman 2013 and Lei 2017 preregistered 2008 analysis exist but abstracts were not retrieved; FLoRA had no record. Status mixed carried over unverified.

### Recalling unethical acts makes a room look darker (failed, evidence read)

The claim that remembering bad deeds changes how bright a room looks did not hold up in large replications. It is an example of morality effects on perception that rest on small early samples.

- Original: Banerjee, Chatterjee & Sinha (2012). Is it light or dark? Recalling moral behavior changes perception of brightness. Psychological Science.
- Test: Brandt et al. (2014) and Firestone & Scholl (2013), as summarised in the FORRT Replications and Reversals database. (N: 475, 482 (online); 100, 121 (lab); Firestone & Scholl 89 and 91). Not replicated: four well-powered replication studies and a meta-analysis (k = 11) found no reliable brightness effect; original n = 40 and 74, d about 0.65.
- Evidence: https://forrt.org/reversals/. FORRT row read (status not replicated).

### Seeing red before a test impairs performance (failed, evidence read)

Small early studies said red hurts test performance; pooled later data show an effect near zero. FORRT lists the row as mixed, but the meta-analytic estimate is close to no effect.

- Original: Elliot, Maier, Moller, Friedman & Meinhardt (2007). Color and psychological functioning: the effect of red on performance attainment. J Experimental Psychology: General. https://doi.org/10.1037/0096-3445.136.1.154
- Test: Gnambs (2020) meta-analysis, as summarised in the FORRT Replications and Reversals database. (N: 67 effect sizes from 22 studies (38 samples)). Pooled effect d about -0.06 to -0.04 versus d = -0.51 to -1.14 in the original six experiments (N = 282).
- Evidence: https://forrt.org/reversals/. FORRT row read; original abstract read in Europe PMC. Status chosen as failed because the pooled d is near zero; FORRT says mixed.

### Synchronous touch makes a rubber hand feel like one's own (replicated, evidence read)

The illusion is widely reproduced. Its strength differs between people.

- Original: Botvinick & Cohen (1998). Rubber hands 'feel' touch that eyes see. Nature 391. https://doi.org/10.1038/35784
- Test: Riemer, Trojan, Beauchamp & Fiedler (2019). The rubber hand universe: on the impact of methodological differences. Neuroscience and Biobehavioral Reviews 104. https://doi.org/10.1016/j.neubiorev.2019.07.008 (N: not confirmed). Riemer 2019 review of the rubber hand illusion literature: it is robust, but the many procedural variations explain much of the contradictory findings. A multi-lab replication was not found.
- Evidence: no source read. Riemer abstract read (partly). No preregistered multi-lab replication was located; original Botvinick & Cohen 1998 sample (n=10) not re-read.

### The colour red makes men rate women as more attractive (mixed, evidence read)

Early studies suggested red clothing or backgrounds raise attractiveness ratings; a large replication found nothing while others found smaller effects. The effect, if real, is much smaller than first reported.

- Original: Elliot & Niesta (2008). Romantic red: red enhances men's attraction to women. JPSP. https://doi.org/10.1037/0022-3514.95.5.1150
- Test: Peperkoorn, Roberts & Pollet (2016) and Pazda et al. (2021), as summarised in the FORRT Replications and Reversals database. (N: 830 (Peperkoorn); 116, 230, 230 (Pazda)). Peperkoorn: no red advantage (d about -0.12 to 0; one study favoured white). Pazda: small to medium effects (d 0.16 to 0.75). Original Experiment 1 d = 1.11, n = 42.
- Evidence: https://forrt.org/reversals/. FORRT row read (status mixed); original abstract read in Europe PMC (5 experiments).

## Attention

### Naming ink color is slower when the word names another color (replicated, evidence read)

The Stroop effect is among the most replicated results in psychology.

- Original: Stroop (1935). Studies of interference in serial verbal reactions. J Experimental Psychology 18(6). https://doi.org/10.1037/h0054651
- Test: MacLeod (1991). Half a century of research on the Stroop effect. Psychological Bulletin 109(2). https://doi.org/10.1037/0033-2909.109.2.163 (N: review of hundreds of studies). Many Labs 3 included the Stroop effect and counted it as replicated (FLoRA). FORRT row lists the Stroop effect as replicated. MacLeod 1991 review (hundreds of studies) abstract not retrievable.
- Evidence: https://forrt.org/flora-replication-atlas/doi/10.1037/h0054651/. FLoRA (1 successful replication: Many Labs 3) and FORRT row read; MacLeod abstract not indexed, so no per-study numbers.

## Memory and learning

### Deeper meaning-based encoding produces better memory (replicated, evidence read)

Thinking about meaning helps memory more than thinking about appearance. The mechanism is debated, but the effect is solid.

- Original: Craik & Lockhart (1972). Levels of processing. J Verbal Learning and Verbal Behavior 11(6). https://doi.org/10.1016/S0022-5371(72)80001-X
- Test: Craik & Tulving (1975). Depth of processing and the retention of words in episodic memory. J Experimental Psychology: General 104(3). https://doi.org/10.1037/0096-3445.104.3.268 (N: not confirmed). Craik & Tulving 1975, ten experiments: deeper semantic encoding gave better memory (as summarised by secondary sources; abstract not read here).
- Test: Online levels-of-processing test with pictures and size-judgment tasks (2025). Journal of Cognition. https://doi.org/10.5334/joc.437 (N: 307). Better memory in deep (pleasantness and real-life-size judgments) than shallow (line and displayed-size judgments) encoding conditions, supporting the levels-of-processing framework for pictures.
- Test: Peng, Logie & Della Sala (2025). Effect of levels-of-processing on rates of forgetting. Memory & Cognition. https://doi.org/10.3758/s13421-024-01599-4 (N: not confirmed). Large effect of levels of processing on immediate recognition and medium-to-large on delayed recognition (30 min to 24 h); no levels x delay interaction, so rates of forgetting did not differ.
- Evidence: https://doi.org/10.5334/joc.437. Abstracts of both 2025 studies read (Europe PMC). Craik & Tulving 1975 abstract not retrievable. These are extensions, not direct replications of the 1975 design.

### Describing a face in words impairs later recognition of it (replicated, evidence read)

Describing a face in words made witnesses worse at picking it from a lineup in two big replications, but the effect was smaller than first reported and depended on the timing of the tasks.

- Original: Schooler & Engstler-Schooler (1990). Verbal overshadowing of visual memories. Cognitive Psychology 22(1). https://doi.org/10.1016/0010-0285(90)90003-M (N: Study 4 n=117; Study 1 n=88; Study 2 n=104)
- Test: Alogna et al. (2014). Registered Replication Report: Schooler & Engstler-Schooler (1990). Perspectives on Psychological Science 9(5). https://doi.org/10.1177/1745691614545653 (N: 1,105 for Experiments 1 and 4 (FORRT)). RRR1: describers 4% less likely to pick the robber; RRR2 (description delayed 20 min): 16% less likely. Original: 25% worse. Effect depends on timing of tasks.
- Status changed from mixed in this review.
- Evidence: https://doi.org/10.1177/1745691614545653. RRR abstract and FORRT row read.

### First and last list items are remembered best (replicated, evidence NOT read)

The U-shaped recall curve is one of the most reliable findings in memory research.

- Original: Murdock (1962). The serial position effect of free recall. J Experimental Psychology 64(5). https://doi.org/10.1037/h0045106
- Evidence: no source read. No replication or meta-analysis abstract was found and read for Murdock 1962 or Glanzer & Cunitz 1966. The effect is taught as very robust, but that is not verified here, so evidence_read is false. A targeted search of Europe PMC and the web returned only related recall-dynamics papers.

### Leading questions alter eyewitness memory (mixed, evidence read)

Misleading post-event information can change what people say they remember, and this is one of the sturdier findings in memory research. The classic 'smashed vs hit' verb result itself, however, did not replicate cleanly.

- Original: Loftus & Palmer (1974). Reconstruction of automobile destruction. J Verbal Learning and Verbal Behavior 13(5). https://doi.org/10.1016/S0022-5371(74)80011-3 (N: Experiment 1 n=45, Experiment 2 n=150)
- Test: Loftus (2005). Planting misinformation in the human mind: a 30-year investigation of the malleability of memory. Learning and Memory 12(4). https://doi.org/10.1101/lm.94705 (N: review of many studies (Loftus 2005); verb-effect attempts n=60 to 155 each). Loftus 2005 review: misinformation effect reliable over about 30 years, limited by warnings. But the specific 'smashed vs hit' verb effect of Loftus & Palmer 1974 did not replicate in four attempts (effects d 0.07 to 0.22, one reversed).
- Status changed from replicated in this review.
- Evidence: https://forrt.org/reversals/. FORRT row for Loftus & Palmer and Loftus 2005 abstract read.

### Memory is better when recall context matches learning context (divers on land and underwater) (mixed, evidence read)

The classic underwater study did not replicate in a small direct replication (16 divers). The broader idea that matching context helps memory is supported by the Module 3a checker's reading of a meta-analysis (Smith & Vela 2001) as reliable but modest, which I could not read. So: the famous experiment failed once, the general effect is weaker and uncertain.

- Original: Godden & Baddeley (1975). Context-dependent memory in two natural environments: on land and underwater. British Journal of Psychology 66. https://doi.org/10.1111/j.2044-8295.1975.tb01468.x
- Test: Murre (2021). The Godden and Baddeley (1975) experiment on context-dependent memory on land and underwater: a replication. Royal Society Open Science. https://doi.org/10.1098/rsos.200724 (N: 16 divers (all four conditions)). Contrary to the original study, recall in the same context was not better than in the other context. An addendum (doi 10.1098/rsos.211924) re-did the analysis with order as a covariate and reports the conclusion was reinforced: not a successful replication.
- Evidence: https://doi.org/10.1098/rsos.200724. Murre 2021 abstract and addendum abstract read (Crossref/Europe PMC). Smith & Vela 2001 abstract not available to me; its description rests on the checker. Original sample not read. Added from the Module 3a checker's request.

### Memory loss is steepest right after learning (Ebbinghaus curve) (replicated, evidence read)

A modern one-person replication reproduced Ebbinghaus's curve. The exact rate varies with material and learning method.

- Original: Ebbinghaus (1885). Uber das Gedachtnis (book, no DOI). (N: n=1 (Ebbinghaus himself))
- Test: Murre & Dros (2015). Replication and analysis of Ebbinghaus' forgetting curve. PLoS ONE 10(7). https://doi.org/10.1371/journal.pone.0120644 (N: 1 participant (the author), 70 hours of learning). Murre & Dros 2015 replicated the curve with the savings method at delays from 20 minutes to 31 days; results similar to Ebbinghaus.
- Evidence: https://doi.org/10.1371/journal.pone.0120644. Abstract read. Single-participant replication, so evidence for the curve shape is strong but not a population estimate.

### Retrieval practice beats rereading for long-term retention (replicated, evidence read)

Testing yourself reliably beats rereading for later recall. It is among the best-supported study strategies.

- Original: Roediger & Karpicke (2006). Test-enhanced learning. Psychological Science 17(3). https://doi.org/10.1111/j.1467-9280.2006.01693.x
- Test: Rowland (2014). The effect of testing versus restudy on retention: a meta-analytic review of the testing effect. Psychological Bulletin 140(6). https://doi.org/10.1037/a0037559 (N: 61 articles). Rowland 2014 meta-analysis: testing beats restudy; initial recall tests produce bigger benefits than recognition tests. The effect size (g about 0.5) is quoted from the earlier file; the abstract read here gives direction only.
- Evidence: https://doi.org/10.1037/a0037559. Rowland abstract re-read: direction and moderators only, no effect size. The figure 0.5 is supported only by a secondary source (Donoghue & Hattie 2021 via search summary); Module 0 checker also could not confirm it. Left as approximate.

### Spaced practice beats massed practice (replicated, evidence read)

Spreading study across time improves long-term memory in hundreds of experiments. The optimal gap depends on how long you need to remember.

- Original: Cepeda, Pashler, Vul, Wixted & Rohrer (2006). Distributed practice in verbal recall tasks. Psychological Bulletin 132(3). https://doi.org/10.1037/0033-2909.132.3.354 (N: Ebbinghaus single-case series (n=1))
- Test: Cepeda et al. (2006), meta-analysis within same paper (317 experiments). https://doi.org/10.1037/0033-2909.132.3.354 (N: 839 assessments, 317 experiments, 184 articles). Cepeda 2006 meta-analysis: spaced beats massed learning; optimal gap depends on how long you need to remember. FORRT calculates d about 0.57 for massed vs spaced in verbal recall; Janiszewski 2003 (97 studies) also supports it.
- Evidence: https://doi.org/10.1037/0033-2909.132.3.354. Cepeda abstract and FORRT row read.

### Studying related words induces false memory for a missing lure (replicated, evidence read)

The DRM illusion is easy to reproduce and used worldwide. People often remember the missing word as if it had been shown.

- Original: Roediger & McDermott (1995). Creating false memories. J Experimental Psychology: Learning, Memory, and Cognition 21(4). https://doi.org/10.1037/0278-7393.21.4.803
- Test: Stadler, Roediger & McDermott (1999). Norms for word lists that create false memories. Memory and Cognition 27. https://doi.org/10.3758/bf03211543 (N: 36 lists (Stadler 1999 norms)). Stadler 1999: lists built to cause false memory produced it in most cases; 60% or more of subjects falsely recalled 'window' and 'sleep' and false recognition exceeded 80%, but the list for 'king' gave only 10% false recall. A norming study, not a formal replication.
- Evidence: https://doi.org/10.3758/bf03211543. Stadler abstract read. This is normative data across lists, not an independent direct replication; DRM is replicated widely but no multi-lab test was read.

### Suggestion can implant a false childhood memory (lost in the mall) (replicated, evidence read)

A preregistered replication with five times the sample (N = 123) got 35% false memories for a fabricated mall event, compared with 25% originally. Note that the false memory rates depend on how researchers code interview responses.

- Original: Loftus & Pickrell (1995). The formation of false memories. Psychiatric Annals 25(12). https://doi.org/10.3928/0048-5713-19951201-07 (N: about one fifth the size of the replication (abstract: replication increased sample size fivefold))
- Test: Murphy, Dawson, Huston et al. (2023). Lost in the mall again: a preregistered replication and extension of Loftus & Pickrell (1995). Memory. https://doi.org/10.1080/09658211.2023.2198327 (N: 123). Preregistered direct replication: 35% of participants coded as reporting a false memory of being lost in a mall, versus 25% in the original; in an extension participants self-reported high rates of memories and beliefs for the fabricated event, and mock jurors tended to believe it occurred.
- Evidence: https://doi.org/10.1080/09658211.2023.2198327. Murphy 2023 abstract read (Europe PMC). The note on how memories were coded is general and is not from the abstract. Original paper not read. Added from the Module 3a checker's request.

### Vivid memories of shocking events are accurate and special (mixed, evidence read)

Such memories feel vivid and certain, but accuracy fades like ordinary memories. Confidence is not a guide to accuracy.

- Original: Brown & Kulik (1977). Flashbulb memories. Cognition 5(1). https://doi.org/10.1016/0010-0277(77)90018-X (N: Brown & Kulik 1977 (80 participants, per earlier file not re-read))
- Test: Talarico & Rubin (2003). Confidence, not consistency, characterizes flashbulb memories. Psychological Science 14(5). https://doi.org/10.1111/1467-9280.02453 (N: 54). Talarico & Rubin 2003: 54 students recorded memories of 9/11 and an everyday event; consistency declined equally over 1, 6 or 32 weeks, but vividness and belief in accuracy declined only for everyday memories.
- Evidence: https://doi.org/10.1111/1467-9280.02453. Abstract read.

### Working memory holds 7 plus or minus 2 items (mixed, evidence read)

The classic number is revised downward: about 4 chunks under controlled conditions. The idea of a limited capacity holds.

- Original: Miller (1956). The magical number seven, plus or minus two. Psychological Review 63(2). https://doi.org/10.1037/h0043158
- Test: Cowan (2001). The magical number 4 in short-term memory. Behavioral and Brain Sciences 24(1). https://doi.org/10.1017/S0140525X01003922 (N: review). Cowan 2001 review: capacity limit of about 3 to 5 chunks when rehearsal and chunking are controlled; Miller himself called seven a rough estimate.
- Evidence: https://doi.org/10.1017/S0140525X01003922. Abstract read.

## Learning and conditioning

### Fear can be conditioned in an infant and generalized (disputed, evidence read)

The study is a single-case demonstration with sloppy methods. Later conditioning research supports learned fear but not this study's details.

- Original: Watson & Rayner (1920). Conditioned emotional reactions. J Experimental Psychology 3(1). https://doi.org/10.1037/h0069608
- Test: Beck, Levinson & Irons (2009). Finding Little Albert: a journey to John B. Watson's infant laboratory. American Psychologist 64(7). https://doi.org/10.1037/a0017234 (N: historical case). Beck, Levinson & Irons 2009 traced Albert's identity from Watson's correspondence and records; it cannot be replicated ethically. Original conditioning was a single infant with unclear generalisation; later identification attempts disagree.
- Evidence: no source read. Abstract read (identity search only). No replication attempt exists. The additional dispute (a 2014 claim of a different identity) is from the earlier file and not read.

## Language

### A sharp critical period ends language learning in childhood (mixed, evidence read)

Early learners do better. Hartshorne et al. (2018, 669,498 speakers) estimated that grammar-learning ability stays intact until about 17.4 years and then declines steadily; the authors describe this as a sharply defined critical period that ends later than previously thought. Others would read the same data as a gradual decline.

- Original: Johnson & Newport (1989). Critical period effects in second language learning. Cognitive Psychology 21(1). https://doi.org/10.1016/0010-0285(89)90003-0
- Test: Hartshorne, Tenenbaum & Pinker (2018). A critical period for second language acquisition: evidence from 2/3 million English speakers. Cognition 177. https://doi.org/10.1016/j.cognition.2018.04.007 (N: 669,498 English speakers). Hartshorne 2018: grammar-learning ability stays intact until about 17.4 years then declines steadily rather than ending sharply in childhood. FLoRA lists Seol 2005 as a partial replication of Johnson & Newport 1989 (mixed).
- Evidence: https://doi.org/10.1016/j.cognition.2018.04.007. Abstract re-read in Europe PMC: authors say 'sharply-defined critical period' with offset at 17.4. Earlier summary said the decline is gradual, which did not match the paper's own wording (Module 3b checker). FORRT lists the claim as not replicated; an independent replication was not found.

### Bilingualism improves executive function (disputed, evidence read)

Early studies reported a bilingual executive advantage but many large studies find none. Publication bias is likely.

- Original: Bialystok, Craik, Klein & Viswanathan (2004). Bilingualism, aging, and cognitive control. Psychology and Aging 19(2). https://doi.org/10.1037/0882-7974.19.2.290
- Test: Lehtonen et al. (2018). Is bilingualism associated with enhanced executive functioning in adults? A meta-analytic review. Psychological Bulletin 144(4). https://doi.org/10.1037/bul0000142 (N: 891 effect sizes from 152 adult studies). Lehtonen 2018: very small bilingual advantage for inhibition, shifting and working memory before bias correction; none after correcting for publication bias; a small disadvantage for verbal fluency.
- Evidence: https://doi.org/10.1037/bul0000142. Abstract read; FORRT rows for bilingual advantages list status mixed.

### Describing an action as in progress (was doing) increases perceived intent (failed, evidence read)

The idea that "was doing" wording makes people see more intent did not replicate across 12 labs.

- Original: Hart & Albarracin (2011). Learning about what others were doing: verb aspect and attributions of mundane and criminal intent for past actions. Psychological Science. https://doi.org/10.1177/0956797610395393
- Test: Eerland et al. (2016). Registered Replication Report: Hart & Albarracin (2011). Perspectives on Psychological Science. https://doi.org/10.1177/1745691615605826 (N: 12 direct replications (including one MTurk study)). No effect of grammatical aspect on judged intentionality (d between 0 and -0.24) or imagery (d = -0.08), versus d 0.67 to 0.77 and 0.73 originally.
- Evidence: https://doi.org/10.1177/1745691615605826. Both abstracts read; FORRT row also lists status mixed for the grammar and intentionality effect.

### Infants prefer infant-directed speech (replicated, evidence read)

A giant multi-lab project confirmed that babies prefer infant-directed speech.

- Original: Cooper & Aslin (1990). Preference for infant-directed speech in the first month after birth. Child Development 61(5). https://doi.org/10.2307/1130766
- Test: ManyBabies Consortium (2020). Quantifying sources of variability in infancy research using the infant-directed-speech preference. Advances in Methods and Practices in Psychological Science 3(1). https://doi.org/10.1177/2515245919900809 (N: 2,329 infants). ManyBabies 1 (67 labs): infants prefer infant-directed speech, meta-analytic d = 0.35, 95% CI [0.29, 0.42], smaller than the literature mean of 0.67; stronger in older infants, native-language stimuli and head-turn procedures.
- Evidence: https://doi.org/10.1177/2515245919900809. Abstract read via Semantic Scholar. The number of infants (2,329) is from the earlier file, not visible in the abstract.

### Language shapes how we perceive color categories (mixed, evidence read)

Language effects on perception exist but are modest and context-dependent. Strong versions of the Whorfian view are not supported.

- Original: Winawer et al. (2007). Russian blues reveal effects of language on color discrimination. PNAS 104(19). https://doi.org/10.1073/pnas.0701644104
- Test: Lupyan, Rahman, Boroditsky & Clark (2020). Effects of language on visual perception. Trends in Cognitive Sciences 24(11). https://doi.org/10.1016/j.tics.2020.08.005 (N: not confirmed). Lupyan et al. 2020 review of behavioural and electrophysiological evidence: language makes perception more categorical, shown in recognition, discrimination and detection. A review, not a replication; no pooled effect size quoted.
- Evidence: https://doi.org/10.1016/j.tics.2020.08.005. Abstract read. No direct multi-lab replication of Winawer 2007 or Roberson/Davidoff cross-linguistic colour studies was found in the sources read, so the status rests on a review that favours the claim.

### Poorer children hear 30 million fewer words (failed, evidence read)

Later studies using varied samples found much smaller differences. The 30-million-word claim is widely considered overstated.

- Original: Hart & Risley (1995). Meaningful Differences in the Everyday Experience of Young American Children (book, no DOI).
- Test: Sperry, Sperry & Miller (2019). Reexamining the verbal environments of children from different socioeconomic backgrounds. Child Development 90(4). https://doi.org/10.1111/cdev.13072 (N: 42 children (18 to 48 months) in five US communities). Sperry 2019: did not support the claim of a 30-million-word gap; large variation within each income group, and counting only primary caregiver speech undercounts the words low-income children hear.
- Evidence: https://doi.org/10.1111/cdev.13072. Abstract read.

### Readers mentally simulate object shape, orientation and colour while reading (mixed, evidence read)

Shape and orientation matching replicated; the colour result did not. Reading seems to involve some perceptual simulation, with details varying by property.

- Original: Stanfield & Zwaan (2001); Zwaan, Stanfield & Yaxley (2002); Connell (2007), sentence-picture verification studies.
- Test: Zwaan & Pecher (2012). Revisiting mental simulation in language comprehension: six replication attempts. PLoS ONE. https://doi.org/10.1371/journal.pone.0051382 (N: six web-based attempts (two each for orientation, shape, colour)). Mixed: participants were faster for pictures matching the implied orientation or shape, replicating the originals (stronger for shape than orientation); for colour the match advantage reversed to a mismatch advantage.
- Evidence: https://doi.org/10.1371/journal.pone.0051382. Abstract read.

### Speaking a language with a grammatical future makes people save less (disputed, evidence read)

The link between grammatical future marking and saving weakens when related languages are not treated as independent: weaker overall, non-significant under the strictest tests.

- Original: Chen (2013). The effect of language on economic behavior: evidence from savings rates, health behaviors, and retirement assets. American Economic Review. https://doi.org/10.1257/aer.103.2.690
- Test: Roberts, Winters & Chen (2015). Future tense and economic decisions: controlling for cultural evolution. PLoS ONE. https://doi.org/10.1371/journal.pone.0132145 (N: not confirmed). Roberts 2015: the correlation is weaker once the geographic and historical relatedness of languages is controlled; under the strictest tests, with non-aggregated data, it is not significant, though it stays reasonably robust under several other tests. The authors recommend experiments or case studies.
- Evidence: https://doi.org/10.1371/journal.pone.0132145. Both abstracts read (replication abstract only partly: it states the correlation depends on assuming independence; its final robustness result is not in the portion read).

### Understanding a sentence activates matching motor actions (ACE) (failed, evidence read)

A classic embodied-language effect vanished in 18 labs; the sentence-to-action link in that task is not supported.

- Original: Glenberg & Kaschak (2002). Grounding language in action. Psychonomic Bulletin & Review. https://doi.org/10.3758/BF03196313
- Test: Morey et al. (2022). A pre-registered, multi-lab non-replication of the action-sentence compatibility effect. Psychonomic Bulletin & Review. https://doi.org/10.3758/s13423-021-01927-8 (N: 18 labs). None of the 18 labs observed a reliable ACE; the meta-analytic estimate was essentially zero.
- Evidence: https://doi.org/10.3758/s13423-021-01927-8. Both abstracts read.

## Education and intelligence

### Believing intelligence is malleable improves achievement (mixed, evidence read)

Effects are real but small, and mostly for at-risk students under supportive conditions. Early claims of dramatic transformation overstated results.

- Original: Blackwell, Trzesniewski & Dweck (2007). Implicit theories of intelligence predict achievement across an adolescent transition. Child Development 78(1). https://doi.org/10.1111/j.1467-8624.2007.00995.x (N: Blackwell 2007: Study 1 n=373, Study 2 n=99)
- Test: Sisk et al. (2018). To what extent and under which circumstances are growth mind-sets important to academic achievement? Psychological Science 29(4). https://doi.org/10.1177/0956797617739704 (N: 273 studies, N=365,915 (association); 43 studies, N=57,155 (interventions)). Sisk 2018: overall effects weak in both meta-analyses; some support for benefits among low-SES or at-risk students.
- Test: Yeager et al. (2019). A national experiment reveals where a growth mindset improves achievement. Nature 573. https://doi.org/10.1038/s41586-019-1466-y (N: 12,490). Yeager 2019 national experiment: short online intervention raised grades among lower-achieving students and enrolment in advanced maths, mainly where peer norms matched the message; blinded Bayesian analysis agreed. FLoRA also lists 2 failed replications (e.g. Brez 2020).
- Evidence: https://doi.org/10.1177/0956797617739704. Abstracts read (Sisk, Yeager) and FLoRA/FORRT rows (status mixed).

### IQ scores rose steadily across the 20th century (replicated, evidence read)

The rise is well replicated. Recent decades show reversal in some countries.

- Original: Flynn (1987). Massive IQ gains in 14 nations. Psychological Bulletin 101(2). https://doi.org/10.1037/0033-2909.101.2.171
- Test: Pietschnig & Voracek (2015). One century of global IQ gains: a formal meta-analysis of the Flynn effect (1909-2013). Perspectives on Psychological Science 10(3). https://doi.org/10.1177/1745691615577701 (N: 271 samples, almost 4 million people, 31 countries). Pietschnig & Voracek 2015: IQ gains seen worldwide from 1909 to 2013; the pattern differs by domain and country and favours life-history-speed and economic explanations.
- Evidence: https://forrt.org/reversals/. Abstract read; FORRT status replicated. Recent reversals in some countries are not covered here.

### Listening to Mozart makes you smarter (failed, evidence read)

Large meta-analyses find no special Mozart boost. Any tiny gain is from mood or arousal.

- Original: Rauscher, Shaw & Ky (1993). Music and spatial task performance. Nature 365. https://doi.org/10.1038/365611a0
- Test: Pietschnig, Voracek & Formann (2010). Mozart effect-Shmozart effect: a meta-analysis. Intelligence 38(3). https://doi.org/10.1016/j.intell.2010.03.001 (N: not confirmed). Pietschnig 2010 meta-analysis (summarised in FORRT): Mozart and other music improved spatial performance by similar amounts compared with silence; the difference between Mozart and other music was negligible, so little evidence remains for a specific Mozart effect.
- Evidence: https://forrt.org/reversals/. FORRT row read (quotes the meta-analysis conclusion); FLoRA lists one successful replication of a related office-noise/music effect (Smith 2010), not of the spatial claim.

### Longhand note-taking beats laptop note-taking (mixed, evidence read)

Laptop note-takers wrote more, but a 142-person direct replication found they did not do worse on conceptual quiz questions, and a meta-analysis of similar studies agreed. The pen-beats-keyboard result is unreliable, though other studies were mixed.

- Original: Mueller & Oppenheimer (2014). The pen is mightier than the keyboard. Psychological Science 25(6). https://doi.org/10.1177/0956797614524581 (N: Study 1 n=65 after exclusions; Exp 2 n=149; Exp 3 n=109)
- Test: Urry et al. (2021). Don't ditch the laptop just yet: a direct replication. Psychological Science 32(3). https://doi.org/10.1177/0956797620965541 (N: 142 (74 laptop, 68 longhand)). Urry 2021 direct replication: laptop notes contained more words and more verbatim text as in the original, but laptop users did not do worse on the quiz; an exploratory meta-analysis of 8 similar studies agreed. Higher verbatim overlap hurting scores was not robust.
- Status changed from failed in this review.
- Evidence: https://doi.org/10.1177/0956797620965541. Urry abstract, FORRT row and FLoRA read.

### Teacher expectations raise student IQ (mixed, evidence read)

Expectation effects exist but are far smaller than the famous claim. Teachers' predictions mostly reflect real differences.

- Original: Rosenthal & Jacobson (1966). Teachers' expectancies. Psychological Reports 19(1). https://doi.org/10.2466/pr0.1966.19.1.115
- Test: Jussim & Harber (2005). Teacher expectations and self-fulfilling prophecies. Personality and Social Psychology Review 9(2). https://doi.org/10.1207/s15327957pspr0902_3 (N: review). Jussim & Harber 2005 review of 35 years: self-fulfilling prophecies in classrooms occur but are typically small and do not accumulate; larger effects may occur for stigmatised groups; effects on IQ remain unclear. FORRT lists the Rosenthal-Jacobson effect as not replicated.
- Evidence: https://doi.org/10.1207/s15327957pspr0902_3. Abstract and FORRT row read.

### Teaching to a person's learning style improves learning (failed, evidence read)

Matching teaching to claimed styles does not improve outcomes in well-designed tests. This is a popular myth.

- Original: Pashler, McDaniel, Rohrer & Bjork (2008). Learning styles: concepts and evidence. Psychological Science in the Public Interest 9(3). https://doi.org/10.1111/j.1539-6053.2009.01038.x
- Test: Pashler et al. (2008), the same review of the evidence. https://doi.org/10.1111/j.1539-6053.2009.01038.x (N: not confirmed). Pashler et al. 2008 review: no adequate evidence base to justify using learning-styles assessments in education; many versions simply have not been tested properly.
- Evidence: https://doi.org/10.1111/j.1539-6053.2009.01038.x. Abstract read (Europe PMC). FORRT row also lists status not replicated. Same review as original, not an independent replication.

### Working-memory training raises general intelligence (failed, evidence read)

Training makes you better at the trained task but does not raise general intelligence. Commercial brain-training promises overreach.

- Original: Jaeggi, Buschkuehl, Jonides & Perrig (2008). Improving fluid intelligence with training on working memory. PNAS 105(19). https://doi.org/10.1073/pnas.0801268105 (N: Jaeggi 2008 n=70 (FORRT))
- Test: Melby-Lervag, Redick & Hulme (2016). Working memory training does not improve performance on measures of intelligence or other measures of far transfer. Perspectives on Psychological Science 11(4). https://doi.org/10.1177/1745691616635612 (N: 87 publications, 145 experimental comparisons). Melby-Lervag 2016: training improves trained and similar working-memory tasks but transfer to non-verbal ability, verbal ability, reading and arithmetic is not reliable; no evidential value after publication-bias analysis.
- Test: Simons et al. (2016). Do brain-training programs work? Psychological Science in the Public Interest 17(3). https://doi.org/10.1177/1529100616661983 (N: review). Simons 2016 review of brain-training claims: abstract covers the 2014 open letters and the evidence; it concludes training improves trained tasks, with little evidence of broad transfer (conclusion from the earlier file, abstract read only in part).
- Evidence: https://doi.org/10.1177/1745691616635612. Melby-Lervag abstract read in full; Simons abstract read in part. FORRT row status: mixed (brain training far transfer).

## Neuroscience and brain imaging

### Bigger brains go with higher IQ (replicated, evidence read)

Brain volume and IQ are weakly positively related (about r = .24); earlier, larger estimates were inflated by selective reporting.

- Original: Long-standing hypothesis (suspected for more than 150 years); no single original study.
- Test: Pietschnig, Penke, Wicherts, Zeiler & Voracek (2015). Meta-analysis of associations between human brain volume and intelligence differences. Neuroscience & Biobehavioral Reviews. https://doi.org/10.1016/j.neubiorev.2015.09.017 (N: 88 studies, 148 samples, over 8,000 people). Positive association r = .24 (R squared = .06); generalises over age, IQ domain and sex; publication bias means earlier estimates were inflated; effects declining over time.
- Evidence: https://doi.org/10.1016/j.neubiorev.2015.09.017. Abstract read.

### Brain activity strongly predicts personality or behavior in small fMRI studies (failed, evidence read)

Small-sample brain-behavior correlations are inflated. Real associations exist but are much smaller than early papers suggested.

- Original: Vul, Harris, Winkielman & Pashler (2009). Puzzlingly high correlations in fMRI studies of emotion, personality, and social cognition. Perspectives on Psychological Science 4(3). https://doi.org/10.1111/j.1745-6924.2009.01125.x
- Test: Marek et al. (2022). Reproducible brain-wide association studies require thousands of individuals. Nature 603. https://doi.org/10.1038/s41586-022-04492-9 (N: about 50,000 across three large datasets). Marek 2022: brain-wide association effects are smaller than previously thought, so typical studies (median n about 25) are underpowered with inflated effects and replication failures; reliability improves only at thousands of participants. Structural vs functional MRI, cognitive tests vs mental-health questionnaires, and multivariate methods gave larger effects.
- Evidence: https://doi.org/10.1038/s41586-022-04492-9. Abstract read. Marek is a large-sample test of the whole class of claims, not of one named original paper (Vul 2009 not re-read).

### Competing theories of consciousness make distinct predictions (disputed, evidence read)

An adversarial collaboration found evidence difficult for both theories. Debate continues.

- Original: Dehaene & Naccache (2001). Towards a cognitive neuroscience of consciousness: basic evidence and a workspace framework. Cognition 79(1-2). https://doi.org/10.1016/S0010-0277(00)00123-2
- Test: Cogitate Consortium et al. (2025). Adversarial testing of global neuronal workspace and integrated information theories of consciousness. Nature. https://doi.org/10.1038/s41586-025-08888-1 (N: 256 participants). Cogitate 2025 (Nature): preregistered adversarial test using fMRI, MEG and intracranial EEG found results aligned with some predictions of each theory and challenged key tenets of both (no sustained posterior synchronization for IIT; limited ignition and prefrontal content for GNWT).
- Evidence: https://doi.org/10.1038/s41586-025-08888-1. Abstract read. Published version replaces the earlier preprint citation.

### Different teams analysing the same fMRI data reach the same conclusions (mixed, evidence read)

Seventy teams analysing one dataset disagreed on several yes/no brain-activation conclusions. Averaging across teams recovered a clear consensus, which shows that a single analysis path is fragile.

- Original: Tom, Fox, Trepel & Poldrack (2007). The neural basis of loss aversion in decision-making under risk. Science (source of the nine hypotheses tested). https://doi.org/10.1126/science.1134239
- Test: Botvinik-Nezer et al. (2020). Variability in the analysis of a single neuroimaging dataset by many teams. Nature (NARPS). https://doi.org/10.1038/s41586-020-2314-9 (N: 70 analysis teams, 9 hypotheses). No two teams used the same workflow; results varied considerably, even among teams whose statistical maps correlated highly; a meta-analytic aggregation across teams gave a significant consensus in activated regions.
- Evidence: https://doi.org/10.1038/s41586-020-2314-9. Both abstracts read.

### Dopamine neurons signal reward prediction errors (replicated, evidence read)

Widely replicated in animals and humans; humans-specific causal tests continue.

- Original: Schultz, Dayan & Montague (1997). A neural substrate of prediction and reward. Science 275(5306). https://doi.org/10.1126/science.275.5306.1593
- Test: Garrison, Erdeniz & Done (2013). Prediction error in reinforcement learning: a meta-analysis of neuroimaging studies. Neuroscience & Biobehavioral Reviews. https://doi.org/10.1016/j.neubiorev.2013.03.023 (N: not confirmed). Striatum is the key area encoding prediction error for instrumental and Pavlovian learning, rewards and punishments; also medial prefrontal and other areas.
- Evidence: https://doi.org/10.1016/j.neubiorev.2013.03.023. Garrison 2013 neuroimaging meta-analysis read: the striatum encodes prediction error in human instrumental and Pavlovian learning. This is conceptual support for Schultz 1997 (monkey single neurons); direct replication of dopamine-neuron recordings was not read.

### Learning London's streets enlarges the posterior hippocampus (replicated, evidence read)

A follow-up that scanned trainees before and after four years of training found the hippocampus grew in those who qualified. Both studies come from the same research group.

- Original: Maguire et al. (2000). Navigation-related structural change in the hippocampi of taxi drivers. PNAS. https://doi.org/10.1073/pnas.070039597
- Test: Woollett & Maguire (2011). Acquiring "the Knowledge" of London's layout drives structural brain changes. Current Biology. https://doi.org/10.1016/j.cub.2011.11.018 (N: trainee taxi drivers followed for 4 years plus controls (sample size not in the part read)). Qualifying trainees showed a selective increase in posterior hippocampal grey-matter volume; trainees who failed and controls showed no change.
- Evidence: https://doi.org/10.1016/j.cub.2011.11.018. Both abstracts read; replication is by the original group (no independent replication read).

### Mirror neurons underlie understanding of actions and empathy (disputed, evidence read)

Mirror neurons exist but their role in understanding is hotly debated.

- Original: di Pellegrino, Fadiga, Fogassi, Gallese & Rizzolatti (1992). Understanding motor events: a neurophysiological study. Experimental Brain Research 91(1). https://doi.org/10.1007/BF00230027
- Test: Hickok (2009). Eight problems for the mirror neuron theory of action understanding in monkeys and humans. J Cognitive Neuroscience 21(7). https://doi.org/10.1162/jocn.2009.21189 (N: not confirmed). Hickok 2009 critical review: no evidence from monkey data directly tests the action-understanding claim and human evidence argues against it.
- Evidence: no source read. Abstract read; a critical review, not a replication.

### New neurons keep forming in the adult human hippocampus (disputed, evidence read)

Whether adults keep making new hippocampal neurons is still contested: two high-profile 2018 studies reached opposite conclusions, mostly over how to identify young neurons.

- Original: Eriksson et al. (1998). Neurogenesis in the adult human hippocampus. Nature Medicine. https://doi.org/10.1038/3305
- Test: Sorrells et al. (2018). Human hippocampal neurogenesis drops sharply in children to undetectable levels in adults. Nature. https://doi.org/10.1038/nature25975 (N: 17 post-mortem control samples and 12 surgical samples (ages 18-77)). Young neurons were not detected in the adult dentate gyrus; numbers fell sharply in the first year of life and only a few were seen by 7 to 13 years.
- Test: Boldrini et al. (2018). Human hippocampal neurogenesis persists throughout aging. Cell Stem Cell. https://doi.org/10.1016/j.stem.2018.03.015 (N: autopsy hippocampi from healthy people aged 14 to 79). Found similar numbers of intermediate progenitors and thousands of immature neurons across ages.
- Evidence: https://doi.org/10.1038/nature25975. Both abstracts and Eriksson 1998 abstract read.

### People are left-brained or right-brained (failed, evidence read)

Brain imaging finds no sign that people are predominantly left or right brained.

- Original: Sperry (1968). Hemisphere deconnection and unity in conscious awareness. American Psychologist 23(10). https://doi.org/10.1037/h0026839
- Test: Nielsen, Zielinski, Ferguson, Lainhart & Anderson (2013). An evaluation of the left-brain vs. right-brain hypothesis with resting state functional connectivity MRI. PLoS ONE 8(8). https://doi.org/10.1371/journal.pone.0071275 (N: 1,011 individuals). Nielsen 2013: lateralisation of brain connections is a local property, with no whole-brain left-brained or right-brained network type across individuals; small increases with age, no sex difference.
- Evidence: no source read. Abstract read.

### Standard fMRI cluster statistics control false positives at 5% (failed, evidence read)

A large test showed that a popular way of finding active brain regions produced more false positives than claimed. The authors traced it to wrong assumptions about spatial smoothness.

- Original: Standard parametric cluster-extent inference in SPM, FSL and AFNI (method in wide use; no single original paper).
- Test: Eklund, Nichols & Knutsson (2016). Cluster failure: why fMRI inferences for spatial extent have inflated false-positive rates. PNAS. https://doi.org/10.1073/pnas.1602413113 (N: 3 million random group analyses on real resting-state data). Parametric methods were conservative for voxelwise inference but invalid for clusterwise inference (false-positive rates above the nominal 5%); permutation tests gave nominal rates.
- Evidence: https://doi.org/10.1073/pnas.1602413113. Abstract read. The much-quoted "up to 70%" figure is not in the abstract, so it is not repeated here.

### Task-fMRI activation is a reliable measure of individual differences (failed, evidence read)

Brain activation maps from the same person at two time points agree only weakly. That makes small-sample brain-behaviour correlations unreliable.

- Original: Task-fMRI measures proposed as individual-difference biomarkers (no single original paper).
- Test: Elliott et al. (2020). What is the test-retest reliability of common task-functional MRI measures? New empirical evidence and a meta-analysis. Psychological Science. https://doi.org/10.1177/0956797620916786 (N: meta-analysis of 90 experiments (N = 1,008); Human Connectome Project N = 45; Dunedin N = 20). Mean intraclass correlation .397; reliabilities across 11 tasks .067 to .485: poor, unsuitable for individual-difference biomarkers.
- Evidence: https://doi.org/10.1177/0956797620916786. Abstract read.

### Typical neuroscience studies are large enough to give reliable results (failed, evidence read)

Low statistical power is common in neuroscience, so many significant results are exaggerated or false.

- Original: Common practice in neuroscience research (no single original paper).
- Test: Button et al. (2013). Power failure: why small sample size undermines the reliability of neuroscience. Nature Reviews Neuroscience. https://doi.org/10.1038/nrn3475 (N: not confirmed). Average statistical power in neuroscience is very low; consequences are overestimated effect sizes and low reproducibility. (Specific power values are not in the abstract text read.)
- Evidence: https://doi.org/10.1038/nrn3475. Abstract read.

## Sleep

### Blue-light blocking glasses improve sleep (mixed, evidence read)

Trials of blue-light blocking glasses give mixed and low-certainty results for sleep. The idea that they clearly help is not established.

- Original: Marketing and small trial claims; no single original study.
- Test: Cochrane review (2023 update). Blue-light filtering spectacle lenses for visual performance, sleep, and macular health in adults. https://doi.org/10.1002/14651858.CD013244.pub2 (N: not confirmed). Randomised-trial evidence is of low certainty and mixed; no evidence from trials on several outcomes (macular health, melatonin); better trials are needed. (Individual trial counts not read.)
- Evidence: https://doi.org/10.1002/14651858.CD013244.pub2. Abstract read (partly): conclusions about sleep outcomes only as uncertain.

### CBT for insomnia improves sleep without drugs (replicated, evidence read)

CBT for insomnia shortens the time to fall asleep and reduces night waking, though it adds little total sleep time. Effects appear to last.

- Original: Consensus first-line treatment for chronic insomnia; no single original study (see Trauer et al. review).
- Test: Trauer, Qian, Doyle, Rajaratnam & Cunnington (2015). Cognitive behavioral therapy for chronic insomnia: a systematic review and meta-analysis. Annals of Internal Medicine. https://doi.org/10.7326/M14-2841 (N: 20 studies, 1,162 participants). After treatment sleep onset latency improved 19.0 min, wake after sleep onset 26.0 min, sleep efficiency 9.9 percentage points; total sleep time +7.6 min (not significant); benefits seemed sustained; no adverse outcomes reported.
- Evidence: https://doi.org/10.7326/M14-2841. Abstract read.

### Later school start times improve teenage sleep (replicated, evidence read)

Delaying the school bell by under an hour reliably gave teenagers more sleep in small experimental studies, but the evidence base is small.

- Original: Carskadon, Wolfson, Acebo, Tzischinsky & Seifer (1998). Adolescent sleep patterns, circadian timing, and sleepiness at a transition to early school days. Sleep. https://doi.org/10.1093/sleep/21.8.871
- Test: Minges & Redeker (2016). Delayed school start times and adolescent sleep: a systematic review of the experimental evidence. Sleep Medicine Reviews. https://doi.org/10.1016/j.smrv.2015.06.002 (N: 6 studies (2 randomised, 1 quasi-experimental, 3 pre-post)). Start times delayed 25 to 60 minutes; weeknight sleep rose 25 to 77 minutes; some gains in mood and attendance; calls for stronger randomised designs.
- Evidence: https://doi.org/10.1016/j.smrv.2015.06.002. Both abstracts read.

### Losing sleep impairs attention, memory and mood (replicated, evidence read)

Going without sleep for up to two days reliably worsens attention and speed, hits attention lapses hardest and reasoning accuracy least. Mood suffers more than cognition in the earlier meta-analysis.

- Original: Pilcher & Huffcutt (1996). Effects of sleep deprivation on performance: a meta-analysis. Sleep. https://doi.org/10.1093/sleep/19.4.318
- Test: Lim & Dinges (2010). A meta-analysis of the impact of short-term sleep deprivation on cognitive variables. Psychological Bulletin. https://doi.org/10.1037/a0018883 (N: 70 articles, 147 cognitive tests). Effects from small and non-significant (reasoning accuracy g = -0.125) to large (lapses in simple attention g = -0.776); no speed-accuracy difference.
- Evidence: https://doi.org/10.1037/a0018883. Both abstracts read.

### Replaying cues during slow-wave sleep strengthens memory (replicated, evidence read)

Cueing a memory with a smell or sound while someone sleeps gives a small but consistent boost to later recall, mainly in non-REM sleep.

- Original: Rasch, Buchel, Gais & Born (2007). Odor cues during slow-wave sleep prompt declarative memory consolidation. Science. https://doi.org/10.1126/science.1138581
- Test: Hu et al. (2020). Promoting memory consolidation during sleep: a meta-analysis of targeted memory reactivation. Psychological Bulletin. https://doi.org/10.1037/bul0000223 (N: 91 experiments, 212 effect sizes, N = 2,004). Overall Hedges g = 0.29 [0.21, 0.38]; NREM stage 2 g = 0.32; slow-wave sleep g = 0.27; benefits across declarative and skill memory.
- Evidence: https://doi.org/10.1037/bul0000223. Both abstracts read.

### Short and long sleep predict earlier death (replicated, evidence read)

Across over a million people, both short and long sleepers died earlier on average, but the link is an association and may reflect illness. Kripke 2002 found short sleep added little risk beyond existing health problems.

- Original: Kripke, Garfinkel, Wingard, Klauber & Marler (2002). Mortality associated with sleep duration and insomnia. Archives of General Psychiatry. https://doi.org/10.1001/archpsyc.59.2.131
- Test: Cappuccio, D'Elia, Strazzullo & Miller (2010). Sleep duration and all-cause mortality: a systematic review and meta-analysis of prospective studies. Sleep. https://doi.org/10.1093/sleep/33.5.585 (N: 16 studies, 27 cohorts, 1,382,999 people, 112,566 deaths). Short sleep: relative risk 1.12 (95% CI 1.06 to 1.18); long sleep also predicted death. Association, not proof that sleep length causes mortality.
- Evidence: https://doi.org/10.1093/sleep/33.5.585. Both abstracts read. Kripke 2002 result summarised from the abstract end ("little risk distinct from comorbidities").

### Sleep consolidates memory (mixed, evidence read)

A meta-analysis of the word-list (DRM) paradigm found no overall effect of sleep on memory; effects depend on list length and recall versus recognition. Cueing memories during slow-wave sleep gives a small boost (see targeted memory reactivation).

- Original: Diekelmann & Born (2010). The memory function of sleep. Nature Reviews Neuroscience 11. https://doi.org/10.1038/nrn2762
- Test: Newbury & Monaghan (2019). When does sleep affect veridical and false memory consolidation? A meta-analysis. Psychonomic Bulletin & Review. https://doi.org/10.3758/s13423-018-1528-4 (N: not confirmed). No overall effect of sleep on accurate or false memory in the DRM paradigm; effects moderated by number of words per list and larger in recall than recognition.
- Status changed from replicated in this review.
- Evidence: https://doi.org/10.3758/s13423-018-1528-4. Newbury & Monaghan meta-analysis abstract read (DRM word lists only). A broader sleep-and-memory meta-analysis is the sleep batch entry on targeted memory reactivation (Hu 2020).

### You can learn new information while asleep (sleep-assisted learning) (mixed, evidence read)

Simple associations such as tone-smell pairings can form during sleep, but there is no good evidence that you can memorise facts or languages by listening while asleep.

- Original: Leshan (1942). The breaking of a habit by suggestion during sleep. J Abnormal and Social Psychology (earliest of several sources in the FORRT row).
- Test: Aarons (1976), Wood et al. (1992) and Arzi et al. (2012), as summarised in the FORRT Replications and Reversals database. (N: Aarons 11 studies; Wood n=31; Arzi n=55 after exclusions). Reviews are inconclusive; Arzi 2012 found sleepers learned tone-odour associations (sniff effect d about 1.39); original Leshan n = 40 (40% vs 0% broke nail-biting).
- Evidence: https://forrt.org/reversals/. FORRT row read (status mixed).

## Stress and hormones

### Intranasal oxytocin increases trust (failed, evidence read)

Early work reported that sniffing oxytocin raises trust in a money game. Later and larger tests (Declerck 2020, N = 677; Lane 2015) found no support, and Nave et al. 2015 concluded the simplest version has not replicated well. Whether the larger tests were preregistered was not confirmed.

- Original: Kosfeld, Heinrichs, Zak, Fischbacher & Fehr (2005). Oxytocin increases trust in humans. Nature 435. https://doi.org/10.1038/nature03701 (N: 128 (29 per arm in the trust-game result quoted))
- Test: Walum, Waldman & Young (2016). Statistical and methodological considerations for the interpretation of intranasal oxytocin studies. Biological Psychiatry 79(3). https://doi.org/10.1016/j.biopsych.2015.06.016 (N: 677 (Declerck 2020); 95 and 61 (Lane 2015)). Declerck 2020: no support for the hypothesis that oxytocin raises trust under minimal social contact (beta = -0.136). Lane 2015 Study 1 and 2: no significant effects. Walum 2016 review lists statistical and methodological weaknesses of intranasal oxytocin studies.
- Status changed from mixed in this review.
- Evidence: https://forrt.org/reversals/. FORRT row and Walum abstract read; FLoRA lists 1 failed replication (2020). 'Preregistered' removed because neither the Module 2a nor 2b checker could confirm it. Nave et al. conclusion seen via a checker's search summary.

### Social evaluative stress reliably raises cortisol (replicated, evidence read)

Laboratory stressors raise cortisol, and tasks that are both uncontrollable and socially evaluated give the largest and longest responses (Dickerson & Kemeny 2004, a meta-analysis of 208 studies). That meta-analysis covers stressors in general, not the Trier Social Stress Test specifically, and cortisol does not respond to every stressor.

- Original: Kirschbaum, Pirke & Hellhammer (1993). The Trier Social Stress Test. Neuropsychobiology 28(1-2). https://doi.org/10.1159/000119004
- Test: Dickerson & Kemeny (2004). Acute stressors and cortisol responses: a theoretical integration and synthesis of laboratory research. Psychological Bulletin. https://doi.org/10.1037/0033-2909.130.3.355 (N: 208 laboratory studies). Psychological stressors raise cortisol; tasks that are uncontrollable and socially evaluated produce the largest cortisol and ACTH rises and longest recovery.
- Evidence: https://doi.org/10.1037/0033-2909.130.3.355. Dickerson & Kemeny 2004 abstract re-read in Europe PMC: 208 laboratory studies; uncontrollable plus social-evaluative tasks had the largest cortisol and ACTH changes; the abstract says cortisol is not responsive to all stressor types. A TSST-specific meta-analysis was not found.

## Behavioural genetics

### 5-HTTLPR gene moderates stress effects on depression (failed, evidence read)

Large samples found no support for historical candidate gene claims in depression.

- Original: Caspi et al. (2003). Influence of life stress on depression: moderation by a polymorphism in the 5-HTT gene. Science 301(5631). https://doi.org/10.1126/science.1083968
- Test: Culverhouse et al. (2018). Collaborative meta-analysis finds no evidence of a strong interaction between stress and 5-HTTLPR genotype contributing to the development of depression. Molecular Psychiatry 23. https://doi.org/10.1038/mp.2017.44 (N: 38,802 across 31 datasets). Culverhouse 2018: stress strongly predicts depression, 5-HTTLPR genotype does not; any interaction is modest and not broadly generalisable.
- Test: Border et al. (2019). No support for historical candidate gene or candidate gene-by-interaction hypotheses for major depression across multiple large samples. American J Psychiatry 176(5). https://doi.org/10.1176/appi.ajp.2018.18070881 (N: large population and case-control samples (n not read)). Border 2019: no support for 18 depression candidate genes or gene-by-environment interactions; earlier findings are likely false positives.
- Evidence: https://doi.org/10.1038/mp.2017.44. Abstracts read. FLoRA lists one successful replication of 5-HTTLPR moderation in youth (2015), so a few small positive reports exist.

### Behavioral traits are moderately heritable (replicated, evidence read)

Genes account for about half of variation across traits in twin data. This does not mean traits are fixed.

- Original: Bouchard, Lykken, McGue, Segal & Tellegen (1990). Sources of human psychological differences: the Minnesota Study of Twins Reared Apart. Science 250(4978). https://doi.org/10.1126/science.2218526
- Test: Polderman et al. (2015). Meta-analysis of the heritability of human traits based on fifty years of twin studies. Nature Genetics 47. https://doi.org/10.1038/ng.3285 (N: 2,748 publications, 14,558,903 twin pairs, 17,804 traits). Polderman 2015: average heritability 49%; for 69% of traits twin resemblance fits a simple additive-genetic model with no shared-environment effect.
- Evidence: https://doi.org/10.1038/ng.3285. Abstract read.

### Genetic scores predict educational attainment (mixed, evidence read)

The associations are real but shrink within families because of environmental confounding.

- Original: Okbay et al. (2016). Genome-wide association study identifies 74 loci associated with educational attainment. Nature 533. https://doi.org/10.1038/nature17671
- Test: Howe et al. (2022). Within-sibship genome-wide association analyses decrease bias in estimates of direct genetic effects. Nature Genetics 54. https://doi.org/10.1038/s41588-022-01062-7 (N: 178,086 siblings from 19 cohorts). Howe 2022: within-sibship estimates were smaller than population estimates for height, educational attainment, cognitive ability, age at first birth, depressive symptoms and smoking; the genetic correlation of education with BMI shrank to near zero. The earlier file's claim that direct effects are about half of population estimates was not stated in the abstract read.
- Evidence: https://doi.org/10.1038/s41588-022-01062-7. Abstract read.

### Height is highly polygenic and genome-wide studies find its variants (replicated, evidence read)

GWAS of height is the cleanest success of the method: a 2010 study with hundreds of loci was extended to a saturated map from 5.4 million people.

- Original: Lango Allen et al. (2010). Hundreds of variants clustered in genomic loci and biological pathways affect human height. Nature. https://doi.org/10.1038/nature09410
- Test: Yengo et al. (2022). A saturated map of common genetic variants associated with human height. Nature. https://doi.org/10.1038/s41586-022-05275-y (N: 5.4 million individuals). 12,111 independent significant SNPs; the map is saturated for European-ancestry populations; common SNPs predicted to explain 40-50% of height variance.
- Evidence: https://doi.org/10.1038/s41586-022-05275-y. Both abstracts read.

### Heritability of IQ rises from childhood to adulthood (replicated, evidence read)

Twin studies find genes matter more for IQ as people get older, rising from about 41% at age 9 to 66% at 17; the 1981 review of 111 studies reached a polygenic picture.

- Original: Bouchard & McGue (1981). Familial studies of intelligence: a review. Science. https://doi.org/10.1126/science.7195071
- Test: Haworth et al. (2010). The heritability of general cognitive ability increases linearly from childhood to young adulthood. Molecular Psychiatry. https://doi.org/10.1038/mp.2009.55 (N: about 11,000 twin pairs from four countries). Heritability rose from 41% at age 9 to 55% at 12 and 66% at 17.
- Evidence: https://doi.org/10.1038/mp.2009.55. Both abstracts read (111 studies from the 1981 abstract).

### Individual genes explain differences in general intelligence (failed, evidence read)

Twelve published gene-IQ associations mostly failed to replicate in 5,571 and other samples, while IQ is still substantially heritable through many small effects.

- Original: Many candidate-gene reports, e.g. COMT, BDNF, DRD2 associations with intelligence (no single original).
- Test: Chabris et al. (2012). Most reported genetic associations with general intelligence are probably false positives. Psychological Science. https://doi.org/10.1177/0956797611435528 (N: three cohorts: 5,571, 1,759 and 2,441 individuals). Of 32 independent tests of 12 variants only 1 was nominally significant, versus 10 to 15 expected; positive controls (Alzheimer's, BMI) replicated; common variants jointly explain about half the variance in g.
- Evidence: https://doi.org/10.1177/0956797611435528. Abstract read.

### MAOA genotype moderates the effect of child maltreatment on antisocial behaviour (replicated, evidence read)

Unlike most candidate-gene findings, the MAOA-maltreatment interaction held up in a meta-analysis in males, with a weaker result in females. It is one of the few gene-by-environment claims that survived.

- Original: Caspi et al. (2002). Role of genotype in the cycle of violence in maltreated children. Science. https://doi.org/10.1126/science.1072290
- Test: Byrd & Manuck (2014). MAOA, childhood maltreatment, and antisocial behavior: meta-analysis of a gene-environment interaction. Biological Psychiatry. https://doi.org/10.1016/j.biopsych.2013.05.004 (N: not confirmed). Common regulatory variation in MAOA moderated the effect of maltreatment on antisocial behaviour in males, confirming the sentinel finding; a weaker, less consistent pattern in females.
- Evidence: https://doi.org/10.1016/j.biopsych.2013.05.004. Both abstracts read.

### Schizophrenia risk is highly polygenic (replicated, evidence read)

From 3,322 cases in 2009 to much larger studies by 2022, schizophrenia is consistently linked to thousands of common variants of tiny effect.

- Original: International Schizophrenia Consortium (2009). Common polygenic variation contributes to risk of schizophrenia and bipolar disorder. Nature. https://doi.org/10.1038/nature08185
- Test: Trubetskoy et al. (2022). Mapping genomic loci implicates genes and synaptic biology in schizophrenia. Nature. https://doi.org/10.1038/s41586-022-04434-5 (N: not confirmed). Identified many genomic loci, convergence of common and rare variants with neurodevelopmental disorders, and synaptic biology; sample size not in the part of the abstract read.
- Evidence: https://doi.org/10.1038/s41586-022-04434-5. Both abstracts read (the 2009 abstract gives 3,322 cases and 3,587 controls).

### Specific candidate genes such as COMT drive schizophrenia risk (failed, evidence read)

Genes picked in the pre-GWAS era for biological plausibility were no better predictors of schizophrenia than random genes.

- Original: Egan et al. (2001). Effect of COMT Val108/158 Met genotype on frontal lobe function and risk for schizophrenia. PNAS. https://doi.org/10.1073/pnas.111134598
- Test: Johnson et al. (2017). No evidence that schizophrenia candidate genes are more associated with schizophrenia than noncandidate genes. Biological Psychiatry. https://doi.org/10.1016/j.biopsych.2017.06.033 (N: not confirmed). Historical candidate genes were no more associated with schizophrenia than genes chosen at random in the large GWAS; the abstract states the candidate-gene variants showed associations no higher than expected by chance.
- Evidence: https://doi.org/10.1016/j.biopsych.2017.06.033. Abstract read (first half and conclusion).

## Pain and placebo

### Economic insecurity increases physical pain (replicated, evidence read)

Thinking about economic insecurity increased reported pain in the original studies and in a 603-person replication, with effects of about r = .2.

- Original: Chou, Parmar & Galinsky (2016). Economic insecurity increases physical pain. Psychological Science. https://doi.org/10.1177/0956797615625640
- Test: O'Donnell et al. (2021), as summarised in the FORRT Replications and Reversals database. (N: 603). Replicated: r = .209 versus r = .155 in the original Study 3 (n = 231).
- Evidence: https://forrt.org/reversals/. FORRT row and original abstract read.

### Mindfulness meditation reduces chronic pain (mixed, evidence read)

The original 1982 programme was an uncontrolled study. Randomised trials find a small pain benefit of low quality evidence.

- Original: Kabat-Zinn (1982). An outpatient program in behavioral medicine for chronic pain patients based on the practice of mindfulness meditation. General Hospital Psychiatry. https://doi.org/10.1016/0163-8343(82)90026-3
- Test: Hilton et al. (2017). Mindfulness meditation for chronic pain: systematic review and meta-analysis. Annals of Behavioral Medicine. https://doi.org/10.1007/s12160-016-9844-2 (N: 38 randomised trials (30 in the pain meta-analysis)). Low-quality evidence for a small decrease in pain versus all controls; also improved depression and quality of life; higher-quality trials needed.
- Evidence: https://doi.org/10.1007/s12160-016-9844-2. Both abstracts read.

### Open-label placebo pills help irritable bowel syndrome and back pain (mixed, evidence read)

Open-label placebo pills improved short-term pain and IBS ratings in small unblinded trials, but a longer follow-up found no lasting effect. Expectation and lack of blinding are open concerns.

- Original: Kaptchuk et al. (2010). Placebos without deception: a randomized controlled trial in irritable bowel syndrome. PLoS ONE. https://doi.org/10.1371/journal.pone.0015591
- Test: Carvalho et al. (2016). Open-label placebo treatment in chronic low back pain: a randomized controlled trial. Pain. https://doi.org/10.1097/j.pain.0000000000000700 (N: 97 randomised, 83 completed). Open-label placebo added to usual care reduced pain more than usual care alone, moderate to large effects (composite NRS reduction 1.5 points, 95% CI 1.0 to 2.0).
- Test: Kleine-Bording et al. (2022). No long-term effects after a 3-week open-label placebo treatment for chronic low back pain. Pain. https://doi.org/10.1097/j.pain.0000000000002752 (N: not confirmed). Title read: no long-term effects of a 3-week open-label placebo course; abstract not read.
- Evidence: https://doi.org/10.1097/j.pain.0000000000000700. Kaptchuk and Carvalho abstracts read; Kleine-Bording title only.

### Placebo pain relief also reduces empathy for others' pain (failed, evidence read)

A striking claim that a placebo that eases your own pain also dulls empathy for others' pain did not replicate in two follow-ups.

- Original: Rutgen et al. (2015). Placebo analgesia and its opioidergic regulation suggest that empathy for pain is grounded in self pain. PNAS.
- Test: Hartmann et al. (2021, 2022), as summarised in the FORRT Replications and Reversals database. (N: 45 and 90). Partial eta-squared near zero for unpleasantness ratings (below .001 to .002): original effect (d = 0.44, n = 102) not replicated.
- Evidence: https://forrt.org/reversals/. FORRT row read (status not replicated).

### Placebo pain relief works through the body's opioid system (replicated, evidence read)

Blocking opioid receptors with naloxone reduced placebo pain relief in both a 1978 dental-pain study and a 2009 brain-imaging study.

- Original: Levine, Gordon & Fields (1978). The mechanism of placebo analgesia. The Lancet. https://doi.org/10.1016/S0140-6736(78)92762-9
- Test: Eippert et al. (2009). Activation of the opioidergic descending pain control system underlies placebo analgesia. Neuron. https://doi.org/10.1016/j.neuron.2009.07.014 (N: not confirmed). Naloxone reduced behavioural and neural placebo effects, including in the rostral anterior cingulate and brainstem pain-modulatory structures.
- Evidence: https://doi.org/10.1016/j.neuron.2009.07.014. Both abstracts read.

### Placebo treatments have powerful effects on symptoms (mixed, evidence read)

Placebos can ease self-reported pain and nausea, but the large Cochrane review found no clinically important effect overall and warns that reporting bias is hard to separate out. The original "powerful placebo" claim was overstated.

- Original: Beecher (1955). The powerful placebo. JAMA. https://doi.org/10.1001/jama.1955.02960340022006
- Test: Hrobjartsson & Gotzsche (2010). Placebo interventions for all clinical conditions. Cochrane Database of Systematic Reviews. https://doi.org/10.1002/14651858.CD003974.pub3 (N: not confirmed). Earlier versions of the review found placebo interventions in general had no clinically important effects; the 2010 update reports possible beneficial effects on patient-reported outcomes, especially pain and nausea, but notes it is hard to separate these from reporting bias; effect on pain varied from negligible to clinically important.
- Test: Hrobjartsson 2001 systematic review (130 trials, n = 4,730) as summarised in the FORRT Replications and Reversals database. (N: 130 trials, 4,730 patients). Same pattern; FORRT lists the placebo effect as replicated.
- Evidence: https://doi.org/10.1002/14651858.CD003974.pub3. Cochrane abstract and FORRT row read. Beecher 1955 abstract not retrievable.

### Placebos work even when patients know they are placebos (mixed, evidence read)

Placebo pills that people know are placebos can reduce symptoms in short trials. A 2021 clinical meta-analysis found SMD 0.72 (large, imprecise, with high heterogeneity, mostly self-reported outcomes), while a 2023 meta-analysis of non-clinical experiments found SMD 0.43 for self-reported outcomes. Evidence for objective outcomes and long-term benefit is thin, and blinding is an issue.

- Original: Kaptchuk et al. (2010). Placebos without deception: a randomized controlled trial in irritable bowel syndrome. PLoS ONE 5(12). https://doi.org/10.1371/journal.pone.0015591
- Test: von Wernsdorff, Loef, Tuschen-Caffier & Schmidt (2021). Effects of open-label placebos in clinical trials: a systematic review and meta-analysis. Scientific Reports. https://doi.org/10.1038/s41598-021-83148-6 (N: 11 trials in the meta-analysis (13 in the review)). Clinical trials of open-label placebo versus no treatment (back pain, cancer-related fatigue, ADHD, allergic rhinitis, depression, IBS, hot flushes): overall SMD = 0.72 [0.39, 1.05], I2 = 76%; moderate risk of bias; authors call the research 'in its infancy'.
- Test: Spille et al. (2023). Open-label placebos: a systematic review and meta-analysis of experimental studies with non-clinical samples. Scientific Reports. https://doi.org/10.1038/s41598-023-30362-z (N: 1,201 participants in 20 studies). Self-reported outcomes SMD = 0.43 [0.28, 0.58]; objective outcomes not clearly improved (abstract truncated).
- Evidence: https://doi.org/10.1038/s41598-023-30362-z. Spille 2023 abstract (20 studies, 1,201 participants) and von Wernsdorff 2021 abstract (SMD 0.72, 11 trials) read via Europe PMC/Crossref. Spille's abstract was cut before the objective-outcome result. 'Mostly self-reported' for von Wernsdorff is from the Module 9b checker, not in the abstract.

### Swearing increases pain tolerance (mixed, evidence read)

Repeating a swear word raised cold-water tolerance in a small repeated-measures lab study; a preregistered extension tested invented swear words. I did not read its results, so replication strength is unconfirmed.

- Original: Stephens, Atkins & Kingston (2009). Swearing as a response to pain. NeuroReport. https://doi.org/10.1097/WNR.0b013e32832e64b1
- Test: Stephens & colleagues (2019 preprint). Swearing as a response to pain: assessing hypoalgesic effects of novel "swear" words. https://doi.org/10.31234/osf.io/cdvyf (N: N = 92). Preregistered extension testing a swear word, two invented words and a neutral word on cold-pressor outcomes; result text not read in the portion retrieved.
- Evidence: https://doi.org/10.1097/WNR.0b013e32832e64b1. Original abstract read (increased tolerance, higher heart rate, lower perceived pain; not in males who catastrophise). The preprint results were not read.

## Judgment and decisions

### A worse third option shifts preference toward a similar better option (mixed, evidence read)

The decoy effect works with some visual or vague attributes but largely disappears with clear numerical information. It is far less general than first thought.

- Original: Huber, Payne & Puto (1982). Adding asymmetrically dominated alternatives. J Consumer Research 9(1). https://doi.org/10.1086/208899 (N: n=153 (93 within-subjects))
- Test: Frederick, Lee & Baskin (2014). The limits of attraction. J Marketing Research 51(4). https://doi.org/10.1509/jmr.12.0061 (N: 92 studies in the Heath & Chatterjee 1995 meta-analysis). Heath & Chatterjee: decoy effect found across studies but magnitude varies with option features. Frederick, Lee & Baskin 2014 (not read here) report it disappears with numerical attributes and clear value.
- Evidence: https://forrt.org/reversals/. FORRT row read (status replicated for the effect with variability). Frederick 2014 abstract not indexed, so that claim is carried over unread; hence evidence is partial.

### Affectively attractive options are preferred more when outcomes are uncertain (failed, evidence read)

The predicted pattern did not replicate in Many Labs 2: the tiny effect that appeared went the opposite way (d = -0.08 versus 0.74 originally).

- Original: Rottenstreich & Hsee (2001). Money, kisses, and electric shocks: on the affective psychology of risk. Psychological Science 12(3). https://doi.org/10.1111/1467-9280.00334
- Test: Klein et al. (2018). Many Labs 2. Advances in Methods and Practices in Psychological Science 1(4). https://doi.org/10.1177/2515245918810225 (N: 7,218 (aggregate, from the earlier Many Labs 2 notes in sources/many-labs-2.md)). d = -0.08, 95% CI [-0.13, -0.03], p = .002, OR = 0.87: significant but in the direction opposite the hypothesis, and much smaller than the original d = 0.74 (FLoRA outcome read from p. 14).
- Evidence: https://forrt.org/flora-replication-atlas/doi/10.1111/1467-9280.00334/. FLoRA atlas row read (1 failed replication) and ML2 notes in sources/many-labs-2.md. The ML2 paper was not read directly. Added from the Module 4 checker's request.

### After learning an outcome, people think they knew it all along (replicated, evidence read)

Hindsight bias is a very robust finding across many methods. It does not seem to vanish with awareness or expertise.

- Original: Fischhoff (1975). Hindsight not equal to foresight. J Experimental Psychology: Human Perception and Performance 1(3). https://doi.org/10.1037/0096-1523.1.3.288 (N: Slovic & Fischhoff 1977 n=184)
- Test: Chen et al. (2021). Retrospective and prospective hindsight bias: replications and extensions of Fischhoff (1975) and Slovic and Fischhoff (1977). J Experimental Social Psychology. (N: 890 (Chen 2021 Study 1); 608 total per FORRT; Seda 2025 and Pinto 2024 smaller). Chen 2021 replicated Fischhoff 1975 Experiment 2, retrospective d = 0.60 (original d 0.36 to 0.61). Preregistered replications by Seda 2025 and Pinto 2024 failed to find the effect in their samples. Roese & Vohs 2012 review: reliable across tasks, ages and cultures.
- Test: Roese & Vohs (2012). Hindsight bias. Perspectives on Psychological Science 7(5). https://doi.org/10.1177/1745691612460688 (N: review of many studies). Review: hindsight bias reliable across tasks, ages and cultures.
- Evidence: https://forrt.org/flora-replication-atlas/doi/10.1037/0096-1523.1.3.288/. FLoRA (3 replications: 1 successful, 2 failed) and FORRT row read; Roese & Vohs abstract read. Kept replicated because the largest replication succeeded, with a caution on small failed ones.

### Arbitrary numbers pull later numeric estimates toward them (replicated, evidence read)

Anchoring is one of the sturdiest findings in psychology, with large effects in Many Labs 1. Open questions concern its mechanism, not whether it happens.

- Original: Tversky & Kahneman (1974). Judgment under uncertainty: heuristics and biases. Science 185(4157). https://doi.org/10.1126/science.185.4157.1124 (N: Jacowitz & Kahneman 1995 anchoring design, 15 questions)
- Test: Klein et al. (2014). Investigating variation in replicability: Many Labs 1. Social Psychology 45(3). https://doi.org/10.1027/1864-9335/a000178 (N: 6,344 across 36 samples). Many Labs 1 Table 2: all four anchoring tasks replicated, weighted d = 2.42 (babies born), 2.23 (Mt Everest), 1.79 (Chicago), 1.17 (distance to NYC) versus 0.93 originally; 100% of samples significant.
- Evidence: https://eprints.lse.ac.uk/65158/. Many Labs 1 Table 2 read from accepted-manuscript PDF. FORRT also lists incidental environmental anchoring (Critcher & Gilovich 2008) as not replicated: only the classic numeric anchoring is supported here. Incidental environmental anchors (Critcher & Gilovich 2008) did not replicate in Many Labs 2 (d = 0.04, 95% CI [-0.01, 0.09] vs original d = 0.30, read from p. 16 of the published paper via the FORRT atlas row; N = 6,826 from the earlier file and the Module 4 checker, not re-read by me). The interval is symmetric about 0.04, which a lower bound of 0.01 would not be.

### Gain versus loss framing changes risky choices (Asian disease problem) (replicated, evidence read)

Describing identical outcomes as lives saved or lives lost still shifts choices across many samples. The effect is real but typically smaller than in the 1981 paper.

- Original: Tversky & Kahneman (1981). The framing of decisions and the psychology of choice. Science 211(4481). https://doi.org/10.1126/science.7455683
- Test: Klein et al. (2014). Many Labs 1. Social Psychology 45(3). https://doi.org/10.1027/1864-9335/a000178 (N: 6,344 across 36 samples). Many Labs 1: weighted d = 0.60, 99% CI [0.53, 0.67], versus 1.13 originally; 86% of samples significant.
- Test: Klein et al. (2018). Many Labs 2 (Tversky & Kahneman 1981 Study 10, cheap versus costly item). AMPPS. https://doi.org/10.1177/2515245918810225 (N: 7228). 49% vs 32% willing to travel, d = 0.40 [0.35, 0.45], OR 2.06 versus original OR 4.96: same direction, smaller.
- Evidence: https://eprints.lse.ac.uk/65158/. Many Labs 1 Table 2 and FORRT row (Ruggeri n=4,098) read. Second replication entry added from FORRT row; the exact upper CI bound was truncated in my read so is not quoted. Many Labs 2 text read for the second replication (a different framing problem).

### Hard-to-read fonts make people reason more analytically (failed, evidence read)

Making text harder to read did not improve reasoning in Many Labs 2 (d = -0.03 versus 0.64 originally) or in an earlier attempt by Thompson and colleagues.

- Original: Alter, Oppenheimer, Epley & Eyre (2007). Overcoming intuition: metacognitive difficulty activates analytic reasoning. J Experimental Psychology: General 136(4). https://doi.org/10.1037/0096-3445.136.4.569
- Test: Klein et al. (2018). Many Labs 2. Advances in Methods and Practices in Psychological Science 1(4). https://doi.org/10.1177/2515245918810225 (N: not read (aggregate N for this effect not recorded here)). Syllogism performance was not higher with a hard-to-read font: d = -0.03, 95% CI [-0.08, 0.01], versus original d = 0.64; slightly opposite and indistinguishable from zero (FLoRA outcome read from p. 13).
- Test: Thompson et al. (2013). The role of answer fluency and perceptual fluency as metacognitive cues for initiating analytic thinking. Cognition. (N: not read). Failed to replicate that perceptual disfluency prompts correct answers (FLoRA, from the Highlights).
- Evidence: https://forrt.org/flora-replication-atlas/doi/10.1037/0096-3445.136.4.569/. FLoRA atlas row read (two failed replications, outcome text quoting ML2 p. 13). The ML2 paper was not read directly. Added from the Module 4 checker's request.

### Judges give harsher rulings before meal breaks (disputed, evidence read)

Critics argue the apparent drop in favorable rulings is explained by how cases are ordered and scheduled. Real effects of hunger on judges remain unproven.

- Original: Danziger, Levav & Avnaim-Pesso (2011). Extraneous factors in judicial decisions. PNAS 108(17). https://doi.org/10.1073/pnas.1018033108 (N: 8 judges, about 1,100 rulings)
- Test: Weinshall-Margel & Shapard (2011). Overlooked factors in the analysis of parole decisions. PNAS 108(42). https://doi.org/10.1073/pnas.1110910108 (N: 227 decisions in the Weinshall-Margel re-analysis (FORRT)). Case order is not random: unrepresented prisoners usually go last and are less likely to win, and easier cases may be placed after breaks, so scheduling can mimic a hunger effect. Glockner 2016 and Lakens 2017 argue the effect size is implausible.
- Evidence: https://forrt.org/reversals/. FORRT row read (status NA). No direct replication exists; the old file already described this correctly.

### Losses loom larger than equal gains (mixed, evidence read)

Losses weigh more than gains in many settings, but the size is context-dependent. The idea that people have a universal fixed multiplier is oversimplified.

- Original: Kahneman & Tversky (1979). Prospect theory: an analysis of decision under risk. Econometrica 47(2). https://doi.org/10.2307/1914185 (N: n between 66 and 95)
- Test: Brown, Imai, Vieider & Camerer (2024). Meta-analysis of empirical estimates of loss aversion. Journal of Economic Literature 62(2). (Preprint 2020: doi 10.31222/osf.io/hnefr.) https://doi.org/10.1257/jel.20221698 (N: 607 estimates from 150 articles). Brown et al. meta-analysis of 607 estimates: mean loss-aversion coefficient 1.955, 95% interval [1.820, 2.102] (published version; the preprint abstract says [1.820, 2.105]); Walasek 2018 (19 studies) lambda 1.31 [1.10, 1.53]; original lambda about 2.25. Varies by context; some designs show little or none.
- Evidence: https://forrt.org/reversals/. Published JEL abstract (Crossref, doi 10.1257/jel.20221698) and preprint abstract (Europe PMC) read; FORRT row read. The earlier interval [1.824, 2.104] matched neither abstract and was replaced.

### Low performers overestimate ability, high performers underestimate (disputed, evidence read)

Self-estimates do correlate weakly with performance, and noise plus regression produces much of the famous curve. Real overconfidence in low performers is smaller than the popular story.

- Original: Kruger & Dunning (1999). Unskilled and unaware of it. JPSP 77(6). https://doi.org/10.1037/0022-3514.77.6.1121 (N: Study 1 n=15 (humour) analysed; whole paper n=334 undergraduates)
- Test: Gignac & Zajenkowski (2020). The Dunning-Kruger effect is (mostly) a statistical artefact. Intelligence 80. https://doi.org/10.1016/j.intell.2020.101449 (N: 929 (Gignac & Zajenkowski 2020); Nuhfer 2016/2017 n=1,154). Gignac 2020: the classic quartile pattern appears (eta-squared 0.20) but two cleaner tests show no link of the kind claimed (r about -0.05, quadratic r about 0.02). The pattern is largely explained by regression to the mean and by everyone overestimating hard tasks and underestimating easy ones.
- Evidence: https://forrt.org/reversals/. FORRT row (replication effect sizes) read. FORRT status says replicated for the descriptive pattern; kept disputed because the explanation (unawareness of incompetence) is what is challenged.

### More options lead to less choice and satisfaction (mixed, evidence read)

The jam-jar result is not reliable overall. Choice overload occurs under specific conditions such as complex options without clear preferences.

- Original: Iyengar & Lepper (2000). When choice is demotivating. JPSP 79(6). https://doi.org/10.1037/0022-3514.79.6.995 (N: Study 1 n=502, Study 2 n=197, Study 3 n=134)
- Test: Scheibehenne, Greifeneder & Todd (2010). Can there ever be too many options? A meta-analytic review of choice overload. J Consumer Research 37(3). https://doi.org/10.1086/651235 (N: 63 conditions from 50 experiments, N=5,036). Scheibehenne 2010: mean effect size virtually zero (d about .02) with large variation. Chernev 2015 meta-analysis (99 observations, N=7,202) found a reliable effect under specific moderators; Simonsohn 2014 p-curve found choice-overload studies lack evidential value. The original jam study failed direct replication (Scheibehenne 2008, n=850).
- Evidence: https://forrt.org/reversals/. FORRT row (duelling meta-analyses) read; Scheibehenne 2010 abstract not indexed, numbers from the FORRT row.

### Most people fail to pick the falsifying cards in Wason's selection task (replicated, evidence read)

The basic pattern, that people often pick confirming cards instead of the ones that could falsify the rule, shows up across hundreds of experiments. What it means is contested, and content and framing change performance a lot.

- Original: Wason (1968). Reasoning about a rule. Quarterly Journal of Experimental Psychology 20. https://doi.org/10.1080/14640746808400161
- Test: Ragni, Kola & Johnson-Laird (2018). On selecting evidence to test hypotheses: a theory of selection tasks. Psychological Bulletin. https://doi.org/10.1037/bul0000146 (N: meta-analysis of 228 experiments). Across 228 experiments, participants tended to select cards matching instances of the hypothesis, or its counterexamples, or both; certain contents, instructions or framings made selection of potential counterexamples more likely; feedback in a repeated task led people to switch to counterexamples. The abstract gives no overall proportion correct.
- Evidence: https://doi.org/10.1037/bul0000146. Ragni 2018 abstract read (Semantic Scholar). 'Replicated' refers to the general pattern of choices and its dependence on content, not to any one explanation; Kellen & Klauer dispute the model comparison (abstract of reply read). Original sample not read. Added from the Module 11a checker's request.

### People ignore base rates when given case information (disputed, evidence read)

The neglect shows up in classic word problems but much less when information is given as natural frequencies. The scale of the bias is contested.

- Original: Kahneman & Tversky (1973). On the psychology of prediction. Psychological Review 80(4). https://doi.org/10.1037/h0034747
- Test: Barbey & Sloman (2007). Base-rate respect: from ecological rationality to dual processes. Behavioral and Brain Sciences 30(3). https://doi.org/10.1017/S0140525X07001653 (N: not confirmed). Barbey & Sloman 2007 target article reviews the literature: neglect shrinks when problems are posed in natural frequencies and make set relations clear; they argue a dual-process account fits the data best.
- Evidence: https://doi.org/10.1017/S0140525X07001653. Abstract of Barbey & Sloman read (Europe PMC). This is a review, not a pooled effect estimate, so no n is quoted.

### People judge 'feminist bank teller' as likelier than 'bank teller' (Linda problem) (disputed, evidence read)

The error is easy to reproduce, but critics argue many people interpret 'probable' differently. Whether it reflects real irrationality is debated.

- Original: Tversky & Kahneman (1983). Extensional versus intuitive reasoning. Psychological Review 90(4). https://doi.org/10.1037/0033-295X.90.4.293 (N: Mellers 2001 design: n=108 per condition)
- Test: Hertwig & Gigerenzer (1999). The 'conjunction fallacy' revisited: how intelligent inferences look like reasoning errors. J Behavioral Decision Making 12(4). https://doi.org/10.1002/(SICI)1099-0771(199912)12:4<275::AID-BDM323>3.0.CO;2-M (N: 18 and 90 (Hertwig & Gigerenzer 1999); 1,026 (Chandrashekar 2021)). Hertwig & Gigerenzer: people read 'probable' in non-mathematical ways; clearer contexts reduce the error. Chandrashekar 2021 replication of the Mellers 2001 adversarial collaboration: d from 0.49 down to -0.17 versus 1.0 to 1.08 originally. FORRT status: mixed.
- Evidence: https://forrt.org/reversals/. FORRT row read. Kept disputed because the debate is about what the error means (wording and frequency formats) as much as whether it appears.

### People value what they own more than identical things they do not (mixed, evidence read)

The ownership gap appears in many experiments, but careful procedures can shrink it. It looks more fragile than the standard textbook account.

- Original: Kahneman, Knetsch & Thaler (1990). Experimental tests of the endowment effect and the Coase theorem. J Political Economy 98(6). https://doi.org/10.1086/261737 (N: Experiments n=42, 38, 26, 74)
- Test: Plott & Zeiler (2005). The willingness to pay-willingness to accept gap, the 'endowment effect,' subject misconceptions, and experimental procedures for eliciting valuations. American Economic Review 95(3). https://doi.org/10.1257/0002828054201387 (N: 142 (Shogren 1994); Carmon & Ariely 2000 n=91 to 472 per study). Original selling/buying price ratio about 5 for some goods in the first trading rounds. Shogren: ratio 1.05 by trial 5 as market experience grows; Plott & Zeiler 2005 report the gap shrinks or vanishes under training and anonymity.
- Evidence: https://forrt.org/reversals/. FORRT row (Shogren, Carmon & Ariely). The Plott & Zeiler abstract was not indexed in Europe PMC; its claim in result text comes from the earlier file and is marked as not re-read.

### The hot hand in basketball is a cognitive illusion (disputed, evidence read)

A statistical flaw in the original analysis hides real streakiness. People may overestimate streaks, but streaks are not a pure illusion.

- Original: Gilovich, Vallone & Tversky (1985). The hot hand in basketball. Cognitive Psychology 17(3). https://doi.org/10.1016/0010-0285(85)90010-6
- Test: Miller & Sanjurjo (2018). Surprised by the hot hand fallacy? A truth in the law of small numbers. Econometrica 86(6). https://doi.org/10.3982/ECTA14943 (N: re-analysis of shooting data). Miller & Sanjurjo 2018 show the streak statistic used in Gilovich 1985 is biased toward finding no hot hand; correcting for it reverses the conclusion toward a modest real hot hand.
- Evidence: https://arxiv.org/abs/1902.01265. Abstract summary read via web search of the arXiv/RePEc abstracts. Whether the effect is large enough to matter in games is still argued, hence disputed.

## Forecasting and expertise

### Aggregating independent guesses beats individuals (mixed, evidence read)

Independent averages are accurate. Social influence quickly destroys the benefit.

- Original: Galton (1907). Vox populi. Nature 75. https://doi.org/10.1038/075450a0
- Test: Lorenz, Rauhut, Schweitzer & Helbing (2011). How social influence can undermine the wisdom of crowd effect. PNAS 108(22). https://doi.org/10.1073/pnas.1008636108 (N: 144 participants). Lorenz 2011: social influence undermines the wisdom of crowds by reducing diversity without improving accuracy ('range reduction' and 'confidence' effects). Independent averaging still works.
- Evidence: no source read. Abstract read. Galton 1907 not re-read.

### Averaging your own repeated guesses improves accuracy (the crowd within) (replicated, evidence read)

Averaging a first guess with a second guess made from a different angle can reduce error, a way to simulate a small crowd inside one head.

- Original: Vul & Pashler (2008). Measuring the crowd within: probabilistic representations within individuals. Psychological Science. https://doi.org/10.1111/j.1467-9280.2008.02136.x
- Test: Herzog & Hertwig (2009). The wisdom of many in one mind: improving individual judgments with dialectical bootstrapping. Psychological Science. https://doi.org/10.1111/j.1467-9280.2009.02271.x (N: not confirmed). Averaging a first estimate with a second based on different knowledge reduces error; benefits go beyond mere reliability gains (conditions derived and demonstrated empirically).
- Evidence: https://doi.org/10.1111/j.1467-9280.2009.02271.x. Replication abstract read; original abstract not shown.

### Chess expertise is explained by practice alone, not cognitive ability (failed, evidence read)

Chess ability is related to cognitive abilities, especially in young and lower-skill players, so practice alone is not the whole story. Effects are modest.

- Original: Ericsson, Krampe & Tesch-Romer (1993). The role of deliberate practice in the acquisition of expert performance. Psychological Review 100(3). https://doi.org/10.1037/0033-295X.100.3.363
- Test: Burgoyne et al. (2016). The relationship between cognitive ability and chess skill: a comprehensive meta-analysis. Intelligence. https://doi.org/10.1016/j.intell.2016.08.002 (N: not confirmed). Chess skill correlates with fluid reasoning (r = .24), comprehension-knowledge (.22), short-term memory (.25) and processing speed (.24); stronger in youth (Gf r = .32) than adults (.11) and in unranked than ranked players (.32 vs .14); numerical ability r = .35.
- Evidence: https://doi.org/10.1016/j.intell.2016.08.002. Abstract read.

### Expert intuition is trustworthy when the environment is regular and feedback is quick (mixed, evidence NOT read)

The two big schools agreed on conditions under which expert gut feeling can be trusted, but few direct empirical tests of those conditions exist.

- Original: Klein (1998), Sources of Power (book); Kahneman & Tversky heuristics tradition.
- Test: Kahneman & Klein (2009). Conditions for intuitive expertise: a failure to disagree. American Psychologist. https://doi.org/10.1037/a0016755 (N: not confirmed). Joint paper by the two camps: skilled intuition is trustworthy when the environment is stable and regular enough to learn and the person has had practice with feedback.
- Evidence: https://doi.org/10.1037/a0016755. Title and discussion framing read; the abstract text was not retrieved. Marked evidence_read false for specifics.

### Expertise requires roughly 10,000 hours of deliberate practice (mixed, evidence read)

Practice matters but explains far less than the popular 10,000-hour rule implies. There is no magic number.

- Original: Ericsson, Krampe & Tesch-Romer (1993). The role of deliberate practice in the acquisition of expert performance. Psychological Review 100(3). https://doi.org/10.1037/0033-295X.100.3.363
- Test: Macnamara, Hambrick & Oswald (2014). Deliberate practice and performance in music, games, sports, education, and professions: a meta-analysis. Psychological Science 25(8). https://doi.org/10.1177/0956797614535810 (N: 88 studies). Macnamara 2014: deliberate practice explained 26% of performance variance in games, 21% in music, 18% in sports, 4% in education and under 1% in professions; important but far from the whole story.
- Evidence: https://doi.org/10.1177/0956797614535810. Abstract read; FORRT row status mixed.

### People underestimate how long tasks will take (mixed, evidence read)

Underestimating task time is common in applied settings but is not universal in psychology experiments, and several supposed moderators did not hold.

- Original: Buehler, Griffin & Ross (1994). Exploring the "planning fallacy": why people underestimate their task completion times. JPSP. https://doi.org/10.1037/0022-3514.67.3.366
- Test: Halkjelsvik & Jorgensen (2012). From origami to software development: a review of studies on judgment-based predictions of performance time. Psychological Bulletin. https://doi.org/10.1037/a0025996 (N: not confirmed). Underestimation was reported more often than overestimation in engineering and management studies but not in the psychology literature; challenges earlier claims about task size and experience.
- Evidence: https://doi.org/10.1037/a0025996. Both abstracts read (original abstract title match only).

### Prediction markets can forecast which studies will replicate (replicated, evidence read)

Researchers betting on studies picked out the ones that later failed to replicate better than chance, in Dreber 2015 (44 studies), Camerer 2016 and 2018, and Many Labs 2.

- Original: Dreber et al. (2015). Using prediction markets to estimate the reproducibility of scientific research. PNAS. https://doi.org/10.1073/pnas.1516179112
- Test: Camerer et al. (2018). Evaluating the replicability of social science experiments in Nature and Science between 2010 and 2015. Nature Human Behaviour. https://doi.org/10.1038/s41562-018-0399-z (N: 21 studies). Peer beliefs (prediction market and surveys) strongly related to replicability; Many Labs 2 text reports a market price vs replication correlation of .755.
- Evidence: https://doi.org/10.1073/pnas.1516179112. Abstracts read; Many Labs 2 value from the preprint text.

### Simple statistical rules predict outcomes at least as well as expert judgment (replicated, evidence read)

Across many fields, a formula combining the same data beat or matched the expert far more often than the reverse.

- Original: Meehl (1954). Clinical versus statistical prediction (book; no DOI).
- Test: Grove, Zald, Lebow, Snitz & Nelson (2000). Clinical versus mechanical prediction: a meta-analysis. Psychological Assessment. https://doi.org/10.1037/1040-3590.12.1.19 (N: not confirmed). Mechanical prediction was about 10% more accurate on average and substantially better in 33% to 47% of studies; clinical judgment was substantially better in only 6% to 16%; consistent across tasks, judges and experience.
- Evidence: https://doi.org/10.1037/1040-3590.12.1.19. Abstract read.

### Some people forecast geopolitical events well beyond chance (replicated, evidence read)

Training, teaming and selection raise forecasting accuracy in repeated tournaments.

- Original: Mellers et al. (2014). Psychological strategies for winning a geopolitical forecasting tournament. Psychological Science 25(5). https://doi.org/10.1177/0956797614524255
- Test: Mellers et al. (2014). Psychological strategies for winning a geopolitical forecasting tournament. Psychological Science. https://doi.org/10.1177/0956797614524255 (N: geopolitical tournament with thousands of forecasters (n not in abstract)). Mellers 2014 (Good Judgment Project): training, teaming and tracking improved accuracy; top performers placed in elite teams beat the other research groups.
- Test: Mellers et al. (2015). Identifying and cultivating superforecasters as a method of improving probabilistic predictions. Perspectives on Psychological Science. https://doi.org/10.1177/1745691615577794 (N: not confirmed). Top performers culled each year and placed in elite teams kept high accuracy for two years running, defying regression to the mean; support for cognitive style, task skills, motivation and enriched environments as explanations.
- Evidence: https://doi.org/10.1177/0956797614524255. Abstract read; replaces the book citation (no DOI). Number of forecasters not given in the abstract. Mellers 2015 abstract also read.

## Emotion and motivation

### A critical positive-to-negative emotion ratio of about 3:1 (2.9013) divides flourishing from languishing (failed, evidence read)

Fredrickson and Losada (2005) claimed a critical ratio of 2.9013, roughly 3:1. Brown, Sokal & Friedman (2013) showed the fluid-dynamics mathematics behind it had no justification and contained conceptual and mathematical errors, and the claim was partly withdrawn. Positive emotion matters but no magic ratio exists.

- Original: Fredrickson & Losada (2005). Positive affect and the complex dynamics of human flourishing. American Psychologist 60(7). https://doi.org/10.1037/0003-066X.60.7.678
- Test: Brown, Sokal & Friedman (2013). The complex dynamics of wishful thinking: the critical positivity ratio. American Psychologist 68(9). https://doi.org/10.1037/a0032850 (N: reanalysis). Brown, Sokal & Friedman 2013: no theoretical or empirical basis for the fluid-dynamics equations used to derive the 2.9013 ratio; they contain basic conceptual and mathematical errors.
- Evidence: https://doi.org/10.1037/a0032850. Brown 2013 abstract re-read in Europe PMC: names the claimed critical ratio of 2.9013 as entirely unfounded. Re-analysis of published work, not a new sample. The partial withdrawal is from the earlier file and was not re-read.

### Arousal plus a cognitive label creates emotion (mixed, evidence NOT read)

The original experiment is not well replicated, but a weaker version (arousal can intensify emotion) survives.

- Original: Schachter & Singer (1962). Cognitive, social, and physiological determinants of emotional state. Psychological Review 69(5). https://doi.org/10.1037/h0046234
- Test: Reisenzein (1983). The Schachter theory of emotion: two decades later. Psychological Bulletin 94(2). https://doi.org/10.1037/0033-2909.94.2.239 (N: review). Support for the strong claim is weak; arousal intensifies emotion
- Evidence: no source read. No replication source read: FLoRA had no record for Schachter & Singer 1962 and the Reisenzein 1983 abstract was not retrievable. Status mixed is carried from the earlier file unverified.

### Brief cognitive reappraisal improves emotions in a global sample (replicated, evidence read)

A one-session reappraisal exercise lifted mood a little across 87 countries; it did not change health behaviour intentions.

- Original: Gross (1998). The emerging field of emotion regulation: an integrative review. Review of General Psychology. https://doi.org/10.1037/1089-2680.2.3.271
- Test: Wang et al. (2021). A multi-country test of brief reappraisal interventions on emotions during the COVID-19 pandemic. Nature Human Behaviour (Psychological Science Accelerator). https://doi.org/10.1038/s41562-021-01173-x (N: 21,644 participants from 87 countries and regions). Both reappraisal interventions reduced negative emotions and increased positive emotions versus active and passive controls; they did not change intentions to follow health behaviours.
- Evidence: https://doi.org/10.1038/s41562-021-01173-x. Replication abstract read; Gross 1998 reference article not re-read.

### Ego depletion: self-control draws on a limited resource (failed, evidence read)

Two large preregistered multi-lab studies found almost no sign that a first hard self-control task leaves people worse at a second one. Whether depletion exists in any form is still argued, but the classic effect is not reliable.

- Original: Baumeister, Bratslavsky, Muraven & Tice (1998). Ego depletion: is the active self a limited resource? JPSP 74(5). https://doi.org/10.1037/0022-3514.74.5.1252
- Test: Hagger et al. (2016). A multilab preregistered replication of the ego-depletion effect. Perspectives on Psychological Science 11(4). https://doi.org/10.1177/1745691616652873 (N: 2,141 across 23 labs). Pooled effect d = 0.04, 95% CI [-0.07, 0.15], includes zero.
- Test: Vohs et al. (2021). A multisite preregistered paradigmatic test of the ego-depletion effect. Psychological Science 32(10). https://doi.org/10.1177/0956797621989733 (N: 3,531 across 36 labs). Confirmatory test not significant, d = 0.06; Bayesian analyses with an informed prior favoured no effect of the size originally claimed.
- Test: Many Labs 3 reanalysis: Searching for the bottom of the ego well: failure to uncover ego depletion in Many Labs 3. Royal Society Open Science (2018). https://doi.org/10.1098/rsos.180390 (N: more than 2,000). No evidence that a Stroop depleting task reduced later anagram persistence.
- Evidence: https://doi.org/10.1177/1745691616652873. Both abstracts read (Europe PMC). FORRT row status: not replicated. Proponents dispute the paradigms used.

### Glucose restores depleted willpower (failed, evidence read)

Re-analyses found the sugar and self-control claim is not supported once publication bias is considered.

- Original: Gailliot et al. (2007). Self-control relies on glucose as a limited energy source. JPSP 92(2). https://doi.org/10.1037/0022-3514.92.2.325
- Test: Vadillo, Gold & Osman (2016). The bitter truth about sugar and willpower. Psychological Science 27(9). https://doi.org/10.1177/0956797616654911 (N: meta-analysis). Vadillo 2016 p-curve meta-analysis: reported effects likely affected by publication or reporting bias and the evidential value is weak; no conclusion should be drawn about glucose and self-control.
- Evidence: https://doi.org/10.1177/0956797616654911. Abstract read; FORRT row for the original (Gailliot 2007) lists status mixed.

### Gratitude and positive-psychology exercises raise wellbeing (mixed, evidence read)

Effects are real but small, and some meta-analyses find bias. Not a replacement for therapy.

- Original: Seligman, Steen, Park & Peterson (2005). Positive psychology progress. American Psychologist 60(5). https://doi.org/10.1037/0003-066X.60.5.410
- Test: Sin & Lyubomirsky (2009). Enhancing well-being and alleviating depressive symptoms with positive psychology interventions. J Clinical Psychology 65(5). https://doi.org/10.1002/jclp.20593 (N: 51 interventions, 4,266 people). Sin & Lyubomirsky 2009: positive psychology interventions raise well-being (mean r = .29) and lower depressive symptoms; effects larger for individual delivery, longer duration and depressed or older participants. Published-literature meta-analysis, so likely inflated by publication bias.
- Evidence: https://doi.org/10.1002/jclp.20593. Abstract read. Bias caveat is inference, not quoted from the abstract.

### Happiness stops rising after about $75,000 income (mixed, evidence read)

Happiness does not stop rising at a fixed income for most people. A 2023 adversarial collaboration found it rises steadily with log income, flattening only among the least happy.

- Original: Kahneman & Deaton (2010). High income improves evaluation of life but not emotional well-being. PNAS 107(38). https://doi.org/10.1073/pnas.1011492107
- Test: Killingsworth, Kahneman & Mellers (2023). Income and emotional well-being: a conflict resolved. PNAS 120(10). https://doi.org/10.1073/pnas.2208661120 (N: not confirmed). Killingsworth, Kahneman & Mellers 2023 adversarial collaboration: happiness keeps rising with log income for most people; the flattening at higher incomes appears only for the least happy group, and accelerates in the happiest. Kahneman & Deaton 2010 overstated the plateau.
- Evidence: https://doi.org/10.1073/pnas.2208661120. Abstract read (Europe PMC). Sample size of about 33,000 comes from the earlier file and was not visible in the abstract text, so n is marked unconfirmed.

### Holding a pen in the teeth (smile) makes cartoons funnier (mixed, evidence read)

The pen-in-mouth funniness result failed in a registered replication report. A later, bigger study using several expressions found a small real effect of facial expression on feelings.

- Original: Strack, Martin & Stepper (1988). Inhibiting and facilitating conditions of the human smile. JPSP 54(5). https://doi.org/10.1037/0022-3514.54.5.768 (N: Study 1 n=92, Study 2 n=83)
- Test: Wagenmakers et al. (2016). Registered Replication Report: Strack, Martin & Stepper (1988). Perspectives on Psychological Science 11(6). https://doi.org/10.1177/1745691616674458 (N: 1,894 across 17 labs). Meta-analytic difference in funniness 0.03 rating units, 95% CI [-0.11, 0.16], against 0.82 in the original.
- Test: Coles et al. (2022). A multi-lab test of the facial feedback hypothesis by the Many Smiles Collaboration. Nature Human Behaviour 6. https://doi.org/10.1038/s41562-022-01458-9 (N: 3,878 from 19 countries). Facial mimicry and voluntary facial action tasks amplified or started feelings of happiness; evidence was less conclusive when facial feedback was produced unobtrusively with the pen-in-mouth task.
- Evidence: https://doi.org/10.1177/1745691616674458. Both abstracts read. FLoRA also lists Noah 2018 (successful when no camera present) and FORRT cites Coles 2019 meta-analysis of 286 effect sizes.

### If-then plans improve goal attainment (replicated, evidence read)

If-then plans help people follow through on goals across many studies. Effects are smaller in real-world health settings.

- Original: Gollwitzer (1999). Implementation intentions: strong effects of simple plans. American Psychologist 54(7). https://doi.org/10.1037/0003-066X.54.7.493
- Test: Gollwitzer & Sheeran (2006). Implementation intentions and goal achievement: a meta-analysis of effects and processes. Advances in Experimental Social Psychology 38. https://doi.org/10.1016/S0065-2601(06)38002-1 (N: 94 independent tests). Gollwitzer & Sheeran 2006: medium-to-large positive effect on goal attainment (d = .65).
- Evidence: https://doi.org/10.1016/S0065-2601(06)38002-1. Abstract read via Semantic Scholar. Later meta-analyses and replications of smaller size were not read.

### Lottery winners and accident victims return to baseline happiness (mixed, evidence NOT read)

People adapt to many changes, but not completely or to all events. The idea of a fixed set-point is too simple.

- Original: Brickman, Coates & Janoff-Bulman (1978). Lottery winners and accident victims: is happiness relative? JPSP 36(8). https://doi.org/10.1037/0022-3514.36.8.917
- Test: Lucas (2007). Adaptation and the set-point model of subjective well-being. Current Directions in Psychological Science 16(2). https://doi.org/10.1111/j.1467-8721.2007.00479.x (N: review). Adaptation varies by event; some events (disability, unemployment) cause lasting change
- Evidence: no source read. Lucas 2007 abstract could not be retrieved from Europe PMC or Semantic Scholar and no replication row was found in FORRT or FLoRA. Status mixed carried from earlier file; Brickman 1978 lottery sample not re-read.

### Mindfulness meditation reduces anxiety, depression and pain (mixed, evidence read)

Moderate benefits for some conditions, but marketing and low-quality research exaggerate claims.

- Original: Kabat-Zinn (1982). An outpatient program in behavioral medicine for chronic pain patients. General Hospital Psychiatry 4(1). https://doi.org/10.1016/0163-8343(82)90026-3
- Test: Goyal et al. (2014). Meditation programs for psychological stress and well-being. JAMA Internal Medicine 174(3). https://doi.org/10.1001/jamainternmed.2013.13018 (N: 3,515 across 47 trials). Goyal 2014: small to moderate reductions in multiple negative dimensions of stress; evidence for positive mood, attention, sleep and weight was weaker, and stronger designs are needed.
- Test: Van Dam et al. (2018). Mind the hype: a critical evaluation of mindfulness. Perspectives on Psychological Science 13(1). https://doi.org/10.1177/1745691617709589 (N: critical review). Van Dam 2018 critical review: mindfulness hype outruns evidence; poor methodology, adverse effects under-reported.
- Evidence: https://doi.org/10.1001/jamainternmed.2013.13018. Abstracts read. Both are reviews rather than replications.

### Rewards undermine intrinsic motivation (replicated, evidence read)

Controlling tangible rewards tend to undercut interest in already-enjoyable tasks. The effect depends on how the reward is framed.

- Original: Lepper, Greene & Nisbett (1973). Undermining children's intrinsic interest with extrinsic reward. JPSP 28(1). https://doi.org/10.1037/h0035519
- Test: Deci, Koestner & Ryan (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. Psychological Bulletin 125(6). https://doi.org/10.1037/0033-2909.125.6.627 (N: 128 studies). Deci, Koestner & Ryan 1999: tangible, expected and engagement-, completion- and performance-contingent rewards undermined free-choice intrinsic motivation (d = -0.40, -0.36, -0.28); also lowered self-reported interest (d about -0.15 to -0.17). Other meta-analyses (Cameron/Eisenberger) dispute the generality.
- Evidence: https://doi.org/10.1037/0033-2909.125.6.627. Abstract read. Dispute with other meta-analyses is from the earlier file, not re-read.

### Six basic emotions have universal facial expressions (disputed, evidence read)

People can match posed faces to emotion labels, but recent reviews argue expressions are context-dependent. The strong universality claim is actively debated.

- Original: Ekman & Friesen (1971). Constants across cultures in the face and emotion. JPSP 17(2). https://doi.org/10.1037/h0030377
- Test: Barrett, Adolphs, Marsella, Martinez & Pollak (2019). Emotional expressions reconsidered. Psychological Science in the Public Interest 20(1). https://doi.org/10.1177/1529100619832930 (N: review of over 1,000 studies). Barrett 2019 review: emotional states cannot be reliably read from facial movements; expression-emotion links are weaker and more variable than the basic-emotion view assumes.
- Test: Cowen & Keltner (2017). Self-report captures 27 distinct categories of emotion bridged by continuous gradients. PNAS 114(38). https://doi.org/10.1073/pnas.1702247114 (N: 2,185 videos (Cowen & Keltner 2017)). Self-reports to 2,185 videos map onto 27 overlapping categories connected by gradients, not six discrete emotions.
- Evidence: https://doi.org/10.1177/1529100619832930. Abstracts read. Original Ekman/Izard cross-cultural recognition studies were not re-read; status disputed reflects an ongoing debate, not a replication failure count.

## Development and personality

### Birth order shapes personality (failed, evidence read)

Large samples found no consistent birth-order effects on personality traits.

- Original: Sulloway (1996). Born to Rebel (book, no DOI).
- Test: Rohrer, Egloff & Schmukle (2015). Examining the effects of birth order on personality. PNAS 112(46). https://doi.org/10.1073/pnas.1506451112 (N: over 20,000 across three national panels (US, UK, Germany)). Rohrer 2015: firstborns score slightly higher on intelligence, but no birth-order effects on extraversion, emotional stability, agreeableness, conscientiousness or imagination.
- Evidence: https://doi.org/10.1073/pnas.1506451112. Abstract read.

### Delay of gratification at age 4 predicts later success (mixed, evidence read)

Waiting longer for a treat at age 4 predicts some later outcomes, but far less than the legend says. Much of the link is explained by family background and thinking skills.

- Original: Mischel, Ebbesen & Zeiss (1972). Cognitive and attentional mechanisms in delay of gratification. JPSP 21(2). https://doi.org/10.1037/h0032198 (N: Mischel 1972 n=92; Shoda 1990 follow-up n=185)
- Test: Watts, Duncan & Quan (2018). Revisiting the marshmallow test: a conceptual replication. Psychological Science 29(7). https://doi.org/10.1177/0956797618761661 (N: 918 (FORRT row), about 900 children). Watts 2018: waiting one more minute at age 4 predicted about 0.1 SD higher achievement at 15; correlation half the original size and cut by two thirds with family-background and early-ability controls. Most of the link came from waiting 20 seconds or more.
- Evidence: https://doi.org/10.1177/0956797618761661. Watts 2018 abstract and FORRT row (n=918) read.

### Infant attachment styles reflect caregiving and predict later outcomes (replicated, evidence read)

Attachment categories are reliably observed and moderately stable. How much they cause adult outcomes is contested.

- Original: Ainsworth & Bell (1970). Attachment, exploration, and separation. Child Development 41(1). https://doi.org/10.2307/1127388
- Test: Verhage et al. (2016). Narrowing the transmission gap: a synthesis of three decades of research on intergenerational transmission of attachment. Psychological Bulletin 142(4). https://doi.org/10.1037/bul0000038 (N: not confirmed). Verhage 2016 meta-analysis: caregiver attachment representations relate to child attachment, but unpublished and recent studies show smaller effects, and caregiver sensitivity does not fully explain the link (the transmission gap).
- Evidence: https://doi.org/10.1037/bul0000038. Abstract read. The original Ainsworth strange-situation study was not re-read; this tests the later parent-child transmission claim.

### Infant monkeys prefer contact comfort to food (replicated, evidence read)

The core finding is widely accepted, though the study is ethically contentious.

- Original: Harlow (1958). The nature of love. American Psychologist 13(12). https://doi.org/10.1037/h0047884
- Test: Nelson et al. (2007). Cognitive recovery in socially deprived young children: the Bucharest Early Intervention Project. Science. https://doi.org/10.1126/science.1143921 (N: not confirmed). Children randomised to foster care did much better cognitively than those kept in institutions; benefit largest for the youngest. Conceptual support, not a replication of Harlow.
- Evidence: https://doi.org/10.1126/science.1143921. No direct modern replication of Harlow 1958 (ethics). Nelson 2007 BEIP randomised trial in humans read as conceptual support that early deprivation harms development; it does not test contact comfort versus food.

### Infants and young children track others' false beliefs implicitly (looking-time and anticipatory-looking tasks) (mixed, evidence read)

Early work suggested infants understand false beliefs long before age four. Replication attempts of implicit looking tasks have often failed. The best-powered test found here (185 children, ages 2 to 4) did not reproduce the combined above-chance pattern and gave mixed results by condition. Whether infants have an implicit grasp of false belief is an open question.

- Original: Onishi & Baillargeon (2005). Do 15-month-old infants understand false beliefs? Science 308. https://doi.org/10.1126/science.1107621
- Test: Kaltefleiter, Schuwerk & Grosse Wiesmann (2022). Evidence for goal- and mixed evidence for false belief-based action prediction in 2- to 4-year-old children: a large-scale longitudinal replication study. Developmental Science. https://doi.org/10.1111/desc.13224 (N: 185 children tested at ages 2, 3 and 4). A large-scale replication of an anticipatory-looking false-belief paradigm (Grosse Wiesmann et al. 2017): the combined score of two false-belief conditions was not above chance at any age; children were above chance in one condition and below chance in the other, giving mixed evidence. The authors add that the work questions the reliability of anticipatory-looking false-belief tasks as a measure of implicit belief tracking.
- Evidence: https://doi.org/10.1111/desc.13224. Kaltefleiter 2022 abstract read. This tests a related paradigm in children aged 2 to 4, not the Onishi and Baillargeon 15-month design, and not infants. Other non-replications (Kulke 2018, Burnside 2018, Crivello & Poulin-Dubois 2018) were located by title only and not read. Added from the Module 6 and 10 checkers' requests.

### Infants prefer a character who helped over one who hindered (failed, evidence read)

The famous finding that babies reach for the helper over the hinderer did not show up in ManyBabies 4, a preregistered study across 37 labs. Infants chose at chance. The effect may be weaker than thought, absent in this paradigm, or appear later in development; earlier smaller replications had given mixed results.

- Original: Hamlin, Wynn & Bloom (2007). Social evaluation by preverbal infants. Nature 450. https://doi.org/10.1038/nature06288
- Test: Lucca et al. (ManyBabies 4, 2025). Infants' social evaluation of helpers and hinderers: a large-scale, multi-lab, coordinated replication study. Developmental Science. https://doi.org/10.1111/desc.13581 (N: 1,018 infants tested, 567 included (5.5 to 10.5 months), 37 labs on five continents). Preregistered multi-lab replication: 49.34% of infants preferred the Helper in the social condition and 55.85% preferred the character that pushed up in the nonsocial condition; neither differed from chance or from each other. The authors say this is evidence against prosocial preferences in the hill paradigm, suggesting the effect is weaker, absent or develops later.
- Evidence: https://doi.org/10.1111/desc.13581. ManyBabies 4 abstract read (Europe PMC). A correction notice exists (doi 10.1111/desc.70029) and was not read. Original Hamlin 2007 sample not read. Added from the Module 6 checker's request.

### Infants understand object permanence by 3.5 months (disputed, evidence NOT read)

Looking-time findings replicate but their interpretation as innate knowledge is contested.

- Original: Baillargeon, Spelke & Wasserman (1985). Object permanence in five-month-old infants. Cognition 20(3). https://doi.org/10.1016/0010-0277(85)90008-3
- Test: Schoner & Thelen (2006). Using dynamic field theory to rethink infant habituation. Psychological Review 113(2). https://doi.org/10.1037/0033-295X.113.2.273 (N: theory paper). Looking-time results can arise without core knowledge
- Evidence: no source read. The cited paper (Schoner & Thelen 2006) is a dynamic-field model of habituation, not a replication. No multi-lab replication of Baillargeon 1985 was found and FLoRA has no record, so status disputed is carried over unverified.

### Men and women are psychologically similar on most variables (mixed, evidence read)

Meta-analyses support most similarities but larger differences exist in interests and some personality facets.

- Original: Hyde (2005). The gender similarities hypothesis. American Psychologist 60(6). https://doi.org/10.1037/0003-066X.60.6.581
- Test: Zell, Krizan & Teeter (2015). Evaluating gender similarities and differences using metasynthesis. American Psychologist. https://doi.org/10.1037/a0038208 (N: 106 meta-analyses, 386 effects). Average absolute male-female difference d = 0.21 (SD 0.14); 46% of effects small, 39% very small; varies by domain. A commentary argues the similarities hypothesis is untestable as formulated.
- Evidence: https://doi.org/10.1037/a0038208. Zell 2015 metasynthesis read.

### Narcissism, Machiavellianism and psychopathy overlap strongly (the Dark Triad) (replicated, evidence read)

Meta-analysis confirms the three traits are substantially correlated, with the overlap largely explained by low agreeableness and honesty-humility. Whether they are three traits or one is debated, and most evidence is self-report and cross-sectional.

- Original: Paulhus & Williams (2002). The Dark Triad of personality: narcissism, Machiavellianism, and psychopathy. J Research in Personality 36. https://doi.org/10.1016/S0092-6566(02)00505-6
- Test: Muris, Merckelbach, Otgaar & Meijer (2017). The malevolent side of human nature: a meta-analysis and critical review of the literature on the Dark Triad. Perspectives on Psychological Science. https://doi.org/10.1177/1745691616666070 (N: meta-analysis (number of studies not in the abstract)). Dark triad traits are substantially intercorrelated, somewhat more prevalent among men, mainly related to low agreeableness and low honesty-humility, and associated with negative psychosocial outcomes. The authors question whether the three traits are sufficiently distinct and whether current measures are too simple.
- Evidence: https://doi.org/10.1177/1745691616666070. Muris 2017 abstract read (Crossref/Europe PMC); original abstract not read. Added from the Module 9b checker's request.

### People rate vague personality descriptions as accurate for themselves (replicated, evidence read)

Many studies since 1949 show people accept vague, flattering personality statements as personal. Evidence here is a narrative review, not a replication project, so the size of the effect is not given. Acceptance depends on how favourable and relevant the statements seem.

- Original: Forer (1949). The fallacy of personal validation: a classroom demonstration of gullibility. J Abnormal and Social Psychology 44(1). https://doi.org/10.1037/h0059240
- Test: Dickson & Kelly (1985). The 'Barnum effect' in personality assessment: a review of the literature. Psychological Reports 57. https://doi.org/10.2466/pr0.1985.57.2.367 (N: narrative review (no sample)). The review summarises the research on the tendency to accept vague, general statements as uniquely descriptive; acceptance depends on the profile's relevance and favourability and, to some extent, on the type of assessment used.
- Evidence: https://doi.org/10.2466/pr0.1985.57.2.367. Dickson & Kelly 1985 abstract read (Crossref). Forer 1949 mean rating not read (secondary sources differ, per the Module 12 checker). Added from the Module 12 checker's request.

### Personality becomes more stable with age (replicated, evidence read)

Test-retest correlations of traits rise from childhood to about age 50. People do change, but ranks stay relatively stable.

- Original: Roberts & DelVecchio (2000). The rank-order consistency of personality traits from childhood to old age. Psychological Bulletin 126(1). https://doi.org/10.1037/0033-2909.126.1.3
- Test: Roberts & DelVecchio (2000) meta-analysis itself (152 longitudinal studies). https://doi.org/10.1037/0033-2909.126.1.3 (N: 152 longitudinal studies, 3,217 test-retest coefficients). Roberts & DelVecchio 2000: trait consistency rises from .31 in childhood to .54 in college years, .64 at age 30 and about .74 at ages 50 to 70.
- Evidence: https://doi.org/10.1037/0033-2909.126.1.3. Abstract read.

## Social psychology

### 38 bystanders watched and did nothing in the Kitty Genovese murder (failed, evidence read)

Historical review shows the story of 38 inactive witnesses was inaccurate. The bystander effect still has independent support.

- Original: New York Times (1964), report of the murder; basis for the bystander research tradition (news article, no DOI).
- Test: Manning, Levine & Collins (2007). The Kitty Genovese murder and the social psychology of helping. American Psychologist 62(6). https://doi.org/10.1037/0003-066X.62.6.555 (N: historical analysis). Manning, Levine & Collins 2007: archival evidence does not support 38 witnesses who saw the murder and did nothing; many heard unclear noises and some did act.
- Evidence: https://doi.org/10.1037/0003-066X.62.6.555. Abstract read. This is a historical correction, not an experiment.

### Being excluded in a ball-tossing game causes distress (replicated, evidence read)

Exclusion in Cyberball reliably lowers mood and belonging across 120 studies.

- Original: Williams, Cheung & Choi (2000). Cyberostracism: effects of being ignored over the Internet. JPSP 79(5). https://doi.org/10.1037/0022-3514.79.5.748
- Test: Hartgerink, van Beest, Wicherts & Williams (2015). The ordinal effects of ostracism: a meta-analysis of 120 Cyberball studies. PLoS ONE 10(5). https://doi.org/10.1371/journal.pone.0127002 (N: 120 studies, N=11,869). Hartgerink 2015: average ostracism effect large (|d| > 1.4) and generalises across game structure, gender, age and country; support for later-time recovery predictions is weak.
- Evidence: https://doi.org/10.1371/journal.pone.0127002. Abstract read.

### Contact between groups reduces prejudice (replicated, evidence read)

Contact reliably reduces prejudice on average, even without Allport's ideal conditions. Effects on behavior and structural inequality are less clear.

- Original: Allport (1954). The Nature of Prejudice (book, no DOI).
- Test: Pettigrew & Tropp (2006). A meta-analytic test of intergroup contact theory. JPSP 90(5). https://doi.org/10.1037/0022-3514.90.5.751 (N: 713 samples from 515 studies, over 250,000 people). Pettigrew & Tropp 2006: contact typically reduces prejudice; not explained by participant selection or publication bias; more rigorous studies show larger effects. Imagined contact (FORRT) is mixed.
- Evidence: https://doi.org/10.1037/0022-3514.90.5.751. Abstract and FORRT imagined-contact rows read.

### Digital technology use harms teen wellbeing (disputed, evidence read)

Large datasets show very small correlations. The size and causal direction remain disputed.

- Original: Twenge, Joiner, Rogers & Martin (2018). Increases in depressive symptoms, suicide-related outcomes, and suicide rates among U.S. adolescents after 2010 and links to increased new media screen time. Clinical Psychological Science 6(1). https://doi.org/10.1177/2167702617723376
- Test: Orben & Przybylski (2019). The association between adolescent well-being and digital technology use. Nature Human Behaviour 3. https://doi.org/10.1038/s41562-018-0506-1 (N: 355,358 adolescents). Orben & Przybylski 2019: association between digital technology use and wellbeing is negative but explains at most 0.4% of variance; too small to justify policy change. Analytic choices (specification curve) matter.
- Evidence: https://doi.org/10.1038/s41562-018-0506-1. Abstract read. FORRT row for Twenge 2018 (status N/A) lists the opposing claim.

### Elderly-words priming makes people walk slower (failed, evidence read)

The classic claim that reading words about old age makes you walk more slowly did not hold up when walking speed was timed by sensors. The original effect looks like experimenter expectation, not automatic priming.

- Original: Bargh, Chen & Burrows (1996). Automaticity of social behavior. J Personality and Social Psychology 71(2), 230-244. https://doi.org/10.1037/0022-3514.71.2.230 (N: Study 2a n=30, Study 2b n=30)
- Test: Doyen, Klein, Pichon & Cleeremans (2012). Behavioral priming: it's all in the mind, but whose mind? PLoS ONE 7(1). https://doi.org/10.1371/journal.pone.0029081 (N: 120 (Doyen 2012); Pashler 2011 n=66). Doyen: automated timing found no priming of walking speed (eta-squared .01, d about 0.10); slowing appeared only when experimenters were led to expect it. Pashler 2011 (n=66) also failed.
- Evidence: https://forrt.org/flora-replication-atlas/doi/10.1037/0022-3514.71.2.230/. FORRT Replications & Reversals row (n and effect sizes), FLoRA (2 replications, both failed), Doyen 2012 abstract.

### Eye images increase prosocial behavior (failed, evidence NOT read)

Meta-analyses find no robust effect of watching-eyes images on generosity.

- Original: Bateson, Nettle & Roberts (2006). Cues of being watched enhance cooperation in a real-world setting. Biology Letters 2(3). https://doi.org/10.1098/rsbl.2006.0509
- Test: Northover et al. (2017). Artificial surveillance cues do not increase generosity: two meta-analyses. Evolution and Human Behavior 38(1). https://doi.org/10.1016/j.evolhumbehav.2016.07.001 (N: not confirmed). No reliable effect after bias correction
- Evidence: no source read. Northover 2017 abstract not retrievable; FORRT shows related not-replicated priming rows (religious priming) but not the eyes effect. Status failed carried from the earlier file and not verified here.

### Fear arousal on a high bridge increases attraction (failed, evidence read)

Four 1979 studies in other fear-producing settings (not the bridge itself) failed to reproduce the claim that fear is misread as attraction, so the evidence is thin and no direct modern replication of the bridge was found. Treat the famous bridge study as unconfirmed.

- Original: Dutton & Aron (1974). Some evidence for heightened sexual attraction under conditions of high anxiety. JPSP 30(4). https://doi.org/10.1037/h0037031
- Test: Kenrick et al. (1979). Misattribution under fear-producing circumstances: four failures to replicate. Personality and Social Psychology Bulletin. https://doi.org/10.1177/014616727900500312 (N: not confirmed). Kenrick, Cialdini & Linder 1979: four studies of the misattribution explanation, each with an aversive or fear-producing circumstance; none reproduced the original attraction finding and subjects correctly attributed their arousal to the situation. These studies tested other fear-producing settings, not the suspension bridge.
- Status changed from not-tested in this review.
- Evidence: https://doi.org/10.1177/014616727900500312. Kenrick 1979 abstract read (Crossref): four studies, aversive stimulus settings, none reproduced the attraction finding. The abstract names no bridge. No direct replication of the bridge found. Wording changed after the Module 5 checker noted the evidence tested other settings.

### Holding a warm drink makes people see others as warmer (failed, evidence read)

A much larger replication found no link between holding warm or cold objects and judging people as warm or cold. The embodied warmth effect is not supported.

- Original: Williams & Bargh (2008). Experiencing physical warmth promotes interpersonal warmth. Science 322(5901). https://doi.org/10.1126/science.1162548 (N: n1=41, n2=53)
- Test: Lynott et al. (2014). Replication of 'Experiencing physical warmth promotes interpersonal warmth'. Social Psychology 45(3). https://doi.org/10.1027/1864-9335/a000187 (N: 861 across three replications (Lynott 2014); Chabris 2019 n=128 and 177). Lynott 2014: no effect in any lab or pooled (total N = 861). Chabris 2019 field replications with more than triple the sample: r = -.03 and .02.
- Evidence: https://forrt.org/flora-replication-atlas/doi/10.1126/science.1162548/. FLoRA (2 replications, both failed; abstracts quoted there) and FORRT row read.

### Hostile-word priming makes ambiguous behavior seem more hostile (failed, evidence read)

A registered replication report on a classic priming study found little or no effect. Evidence for priming of person judgments is weaker than textbook accounts suggest.

- Original: Srull & Wyer (1979). The role of category accessibility in the interpretation of information about persons. JPSP 37(10). https://doi.org/10.1037/0022-3514.37.10.1660 (N: Studies n=96 and n=96)
- Test: McCarthy et al. (2018). Registered Replication Report on Srull and Wyer (1979). Advances in Methods and Practices in Psychological Science 1(3). https://doi.org/10.1177/2515245918777487 (N: 7,373 (McCarthy 2018 Study 1); 1,402 close and 1,641 conceptual (McCarthy 2021)). McCarthy 2018 RRR: average d = -0.08 across labs; one outcome had a CI excluding zero in the predicted direction but the effect was tiny. McCarthy 2021: close replication d = 0.09 [-0.04, 0.22], conceptual d = 0.05 [-0.04, 0.15].
- Evidence: https://forrt.org/reversals/. FORRT row and FLoRA (3 replications, all failed) read.

### IAT scores predict discriminatory behavior (disputed, evidence read)

IAT effects are reliable at group level but individual scores are unstable and weakly predict behavior. The debate about meaning continues.

- Original: Greenwald, McGhee & Schwartz (1998). Measuring individual differences in implicit cognition: the implicit association test. JPSP 74(6). https://doi.org/10.1037/0022-3514.74.6.1464
- Test: Oswald, Mitchell, Blanton, Jaccard & Tetlock (2013). Predicting ethnic and racial discrimination: a meta-analysis of IAT criterion studies. JPSP 105(2). https://doi.org/10.1037/a0032734 (N: meta-analysis of IAT-criterion studies (n not read)). Oswald 2013: IATs were poor predictors of every criterion category except brain activity and no better than simple explicit measures.
- Test: Forscher et al. (2019). A meta-analysis of procedures to change implicit measures. JPSP 117(3). https://doi.org/10.1037/pspa0000160 (N: 492 studies, 87,418 participants). Forscher 2019: implicit measures can be changed but effects are weak, and changes do not transfer to explicit measures or behaviour.
- Evidence: https://doi.org/10.1037/a0032734. Abstracts read; FORRT row lists a test-retest reliability of 0.44 and IAT-behaviour r = 0.15 (secondary summary).

### Money reminders make people self-sufficient and less helpful (failed, evidence read)

Careful attempts to reproduce money-priming effects have mostly turned up nothing. Reminders of money do not reliably change behavior or attitudes.

- Original: Vohs, Mead & Goode (2006). The psychological consequences of money. Science 314(5802). https://doi.org/10.1126/science.1132491 (N: not read)
- Test: Rohrer, Pashler & Harris (2019). Discrepant data and improbable results: an examination of Vohs, Mead, and Goode (2006). Basic and Applied Social Psychology. https://doi.org/10.1080/01973533.2019.1624965 (N: Rohrer 2019 multiple studies (n not read); Boyce 2023 student replication). Rohrer, Pashler & Harris 2019 re-ran Vohs, Mead & Goode (2006) studies and found no evidence of money priming; a student replication project (Boyce 2023) scored it 0.25 on a 0-1 scale (mixed).
- Evidence: https://forrt.org/flora-replication-atlas/doi/10.1126/science.1132491/. FLoRA row for Vohs 2006 read (2 replications: 1 failed, 1 mixed). The previous file cited Rohrer 2015, which tested Caruso 2013 (see currency-priming), not Vohs 2006: replacement made.

### More bystanders reduce the chance anyone helps (mixed, evidence read)

The effect is reliable in ambiguous situations but weaker or reversed in clear, dangerous emergencies.

- Original: Darley & Latane (1968). Bystander intervention in emergencies: diffusion of responsibility. JPSP 8(4). https://doi.org/10.1037/h0025589
- Test: Fischer et al. (2011). The bystander-effect: a meta-analytic review on bystander intervention in dangerous and non-dangerous emergencies. Psychological Bulletin 137(4). https://doi.org/10.1037/a0023304 (N: not confirmed). Fischer 2011 meta-analysis: bystanders reduce helping on average, but the effect weakens or reverses in dangerous emergencies and when bystanders are not strangers. Overall k and N not read.
- Evidence: https://doi.org/10.1037/a0023304. Abstract read; FORRT row status mixed.

### Ordinary people obey authority to deliver apparent severe shocks (mixed, evidence read)

People do often comply with an authority's instructions to harm in modified versions of Milgram's procedure, so the broad finding stands. The original's exact numbers and its explanation (blind obedience) are contested, partly because many participants doubted the shocks were real.

- Original: Milgram (1963). Behavioral study of obedience. J Abnormal and Social Psychology 67(4). https://doi.org/10.1037/h0040525 (N: n=40 in baseline condition (740 across all conditions))
- Test: Burger (2009). Replicating Milgram: would people still obey today? American Psychologist 64(1). https://doi.org/10.1037/a0010932 (N: 70 (Burger 2009); Dolinski 2017 n=80; Grzyb 2025 later). Burger 2009: obedience rates only slightly lower than Milgram's at the 150 V point; a confederate who refused did not change obedience; no gender difference. Dolinski 2017 reports comparable levels in Poland.
- Status changed from replicated in this review.
- Evidence: https://doi.org/10.1037/a0010932. Burger abstract and FORRT row (status mixed) read; FLoRA lists Grzyb 2025 (successful, 2 replications, 1 mixed).

### People conform to a unanimous group's wrong answer (replicated, evidence read)

The basic conformity effect shows up across decades and countries, though the rate varies with culture and era. Most people still answer correctly most of the time.

- Original: Asch (1956). Studies of independence and conformity. Psychological Monographs 70(9). https://doi.org/10.1037/h0093718 (N: n=123)
- Test: Bond & Smith (1996). Culture and conformity: a meta-analysis of studies using Asch's line judgment task. Psychological Bulletin 119(1). https://doi.org/10.1037/0033-2909.119.1.111 (N: 133 studies in 17 countries (FORRT lists k=137)). Bond & Smith 1996: d = 0.92 [0.89, 0.96]; average 25% incorrect answers (Asch: 36.8%). Franzen & Mader 2023 direct replication: 33% error rate. Textbooks overstate conformity (the often-quoted 75% means at least one yield in 12 trials).
- Evidence: https://forrt.org/reversals/. FORRT row and FLoRA (2 successful replications) read. Bond & Smith abstract not indexed; k reported as 133 in old file vs 137 in FORRT, left as stated by FORRT.

### People overweight personality and underweight situation (mixed, evidence read)

The classic Jones & Harris (1967) finding has not been tested in a replication project that I found. The related actor-observer asymmetry shows tiny average effects in a meta-analysis of 173 studies (Malle 2006), so the textbook account of dispositional bias is weaker than usually told. Status mixed is a cautious label, not a direct test.

- Original: Jones & Harris (1967). The attribution of attitudes. J Experimental Social Psychology 3(1). https://doi.org/10.1016/0022-1031(67)90034-0
- Test: Malle (2006). The actor-observer asymmetry in attribution: a (surprising) meta-analysis. Psychological Bulletin 132(6). https://doi.org/10.1037/0033-2909.132.6.895 (N: not confirmed). Malle 2006 meta-analysis of 173 studies: the actor-observer asymmetry, a close cousin of the fundamental attribution error, shows average effects of only d = -0.016 to 0.095. This tests the asymmetry, not the FAE itself.
- Evidence: no source read. Abstract read. The FAE proper (Jones & Harris 1967) was not tested here; FLoRA had no record. Status mixed carried over with that caveat.

### People think their own choices are more common than they are (false consensus) (replicated, evidence read)

One of the clearest Many Labs 2 successes: people overestimate how many others agree with their own choice.

- Original: Ross, Greene & House (1977). The "false consensus effect": an egocentric bias in social perception and attribution processes. J Experimental Social Psychology. https://doi.org/10.1016/0022-1031(77)90049-X
- Test: Klein et al. (2018). Many Labs 2, supermarket scenario (finding report #13). AMPPS. https://doi.org/10.1177/2515245918810225 (N: 7,205). People who chose the first option estimated 69.2% of others would choose it versus 43.4% for those who chose the second; d = 1.18 [1.13, 1.23], larger than the original (d = 0.79 in the pooled scenario results).
- Evidence: https://psyarxiv.com/9654g/. Many Labs 2 preprint finding report read.

### Power posing changes hormones and risk-taking (failed, evidence read)

Standing in an expansive pose did not change hormones or risk-taking in a larger sample (Ranehill 2015, N = 200) or in later attempts. The first author of the original paper has said she no longer believes the effects are real (statement reported by the Module 0 checker); some self-reported feeling-of-power effects are contested.

- Original: Carney, Cuddy & Yap (2010). Power posing: brief nonverbal displays affect neuroendocrine levels and risk tolerance. Psychological Science 21(10). https://doi.org/10.1177/0956797610383437 (N: n=42)
- Test: Ranehill et al. (2015). Assessing the robustness of power posing: no effect on hormones and risk tolerance. Psychological Science 26(5). https://doi.org/10.1177/0956797614553946 (N: 200 (Ranehill 2015); also Garrison 2016 n=305, Metzler & Grezes 2019 n=82, Ronay 2017 n=108). Ranehill: no effect on cortisol (d = -0.157) or risk-taking. Garrison 2016: no effect on gambling, and an expansive pose did not raise felt power. Original effects: d about 0.35 testosterone, -0.30 cortisol, 0.79 felt power.
- Evidence: https://forrt.org/reversals/. FORRT row (sample sizes and effect sizes) and FLoRA (3 replications: 2 failed, 1 mixed). The word 'preregistered' was removed: the Ranehill abstract is not indexed (no text read) and two checkers could not confirm preregistration. Carney's statement was read by the Module 0 checker (N = 42, no longer believes the effects are real); I did not re-read it.

### Reminders of death increase worldview defence (failed, evidence read)

Early studies and a large meta-analysis (r = .35) said reminders of death increase defence of one's worldview, but Many Labs 4 (21 labs, 2,220 participants in the preprint abstract) could not reproduce the Greenberg 1994 finding under any condition. The theory remains debated, but the main lab effect is currently unsupported.

- Original: Greenberg et al. (1990). Evidence for terror management theory II. JPSP 58(2). https://doi.org/10.1037/0022-3514.58.2.308 (N: Greenberg 1994 Experiment 1 n=58)
- Test: Burke, Martens & Faucher (2010). Two decades of terror management theory: a meta-analysis of mortality salience research. Personality and Social Psychology Review 14(2). https://doi.org/10.1177/1088868309352321 (N: 164 articles, 277 experiments). Burke 2010 meta-analysis: moderate effects of mortality salience on worldview and self-esteem defence, r = .35 across 164 articles and 277 experiments. The abstract does not mention publication bias.
- Test: Klein et al. (2022). Many Labs 4: failure to replicate mortality salience effect with and without original author involvement. Collabra: Psychology 8(1). https://doi.org/10.1525/collabra.35271 (N: Preprint abstract: 21 labs, 2,220 participants; published Collabra abstract: 17 labs, 1,550 participants after exclusions). Many Labs 4 replicated the Greenberg et al. (1994) mortality-salience paradigm and could not reproduce the finding under any condition (with or without original-author involvement); Hedges g = 0.03 [-0.06, 0.12], 0.06, 0.04 across three exclusion sets. Authors conclude the original was either a false positive or depends on conditions not yet understood. A Bayesian multiverse reanalysis (Haaf) found evidence against an effect in most analyses.
- Status changed from mixed in this review.
- Evidence: https://forrt.org/reversals/. FORRT row; Burke 2010 abstract (Europe PMC, no publication-bias statement); Many Labs 4 abstract read in Semantic Scholar (preprint version: 21 labs, 2,220) and Crossref (published version: 17 labs, 1,550 after exclusions). Some terror management researchers dispute ML4 analysis choices (Chatard 2020; not re-read). Earlier wording 'likely inflated by publication bias' removed: not in the abstract.

### Seeing money images makes people more system-justifying (failed, evidence read)

Many Labs 1 found no sign that glimpsing money shifts attitudes toward free markets. It is one of the clearest failures among the social priming studies.

- Original: Caruso, Vohs, Baxter & Waytz (2013). Mere exposure to money increases endorsement of free-market systems. J Experimental Psychology: General 142(2). https://doi.org/10.1037/a0029288
- Test: Klein et al. (2014). Many Labs 1. Social Psychology 45(3). https://doi.org/10.1027/1864-9335/a000178 (N: 6,344 across 36 samples). Many Labs 1: weighted d = -0.02, 99% CI [-0.08, 0.04], p = .83; original d = 0.80. Rohrer 2015 preregistered attempts: weighted d = 0.03.
- Evidence: https://eprints.lse.ac.uk/65158/. Many Labs 1 Table 2, FLoRA and FORRT rows read (Lodder 2019 meta-analysis k=246 listed by FORRT).

### Small payment for lying creates more attitude change than large payment (mixed, evidence read)

Conceptually replicated many times, but exact conditions matter and the original design has been criticized.

- Original: Festinger & Carlsmith (1959). Cognitive consequences of forced compliance. J Abnormal and Social Psychology 58(2). https://doi.org/10.1037/h0041593
- Test: Kenworthy, Miller, Collins, Read & Earleywine (2011) and Kim et al. (2014) meta-analyses of induced compliance, as summarised in the FORRT Replications and Reversals database. (N: 31 studies (Kenworthy); 230 effects (Kim)). Attitude change after counter-attitudinal behaviour is real on average (d about 0.81; r = .22) versus d = 2.40 in a small original (Croyle & Cooper 1983, n=60).
- Test: Vaidis et al. (2024). Multi-lab test of the induced-compliance paradigm, as summarised in FORRT. (N: 4898). High-choice versus low-choice counter-attitudinal essay: attitude change d = 0.017 [-0.071, 0.11], not replicated; counter-attitudinal versus neutral essay d = 0.31 regardless of choice.
- Evidence: https://forrt.org/reversals/. FORRT row for the induced-compliance paradigm read: meta-analyses support dissonance effects (Kenworthy 2011, 31 studies, d about 0.81; Kim 2014, 230 effects, r = .22) but the free-choice manipulation did not replicate in a 39-lab test (Vaidis 2024).

### Stanford prison experiment: roles make ordinary people cruel (disputed, evidence read)

Archive material shows guards were guided toward harshness and the study had no control condition. It is a demonstration of how authority can shape behavior, not proof that roles alone corrupt.

- Original: Haney, Banks & Zimbardo (1973). Study of prisoners and guards in a simulated prison. Naval Research Reviews 9 (no DOI). (N: 24 participants)
- Test: Le Texier (2019). Debunking the Stanford Prison Experiment. American Psychologist 74(7). https://doi.org/10.1037/amp0000401 (N: archival review plus interviews with 15 participants). Le Texier 2019 found guards were coached and participants knew what was expected; textbooks mostly ignore these criticisms. No direct replication; BBC Prison Study (Reicher & Haslam) found a different outcome.
- Evidence: https://doi.org/10.1037/amp0000401. Le Texier abstract and FORRT row (status NA: not a replicable experiment, n=24) read. The BBC Prison Study was not read.

### Stereotype threat lowers test scores of stereotyped groups (mixed, evidence read)

Stereotype threat effects are real in some lab settings but much smaller than the early papers suggested, and likely inflated by publication bias. Real-world effects on exam gaps are unproven.

- Original: Steele & Aronson (1995). Stereotype threat and the intellectual test performance of African Americans. JPSP 69(5). https://doi.org/10.1037/0022-3514.69.5.797
- Test: Flore & Wicherts (2015). Does stereotype threat influence performance of girls in stereotyped domains? A meta-analysis. J School Psychology 53(1). https://doi.org/10.1016/j.jsp.2014.10.002 (N: 47 effect sizes (girls, math/science/spatial)). Flore & Wicherts 2015: mean g = -0.22 overall, but g = -0.07 (CI -0.21 to 0.06) after publication-bias correction. Preregistered Flore 2018 (n=2,064 Dutch students): d = -0.05, CI -0.18 to 0.07.
- Evidence: https://forrt.org/reversals/. Flore & Wicherts abstract (Europe PMC) plus FORRT rows for Spencer 1999 and Shih 1999 (Gibson 2014 n=127 and Moon & Roeder 2014 n=139 did not replicate Shih; Agnoli 2021 null). The Steele & Aronson 1995 Black-student studies were not re-read; status rests on the girls/math literature, so treat as mixed.

### Subtle flag exposure shifts people toward conservative views (failed, evidence read)

Many Labs 1 found no effect of flag exposure on political attitudes. The original claim of long-term political shifts from one subtle cue is not supported.

- Original: Carter, Ferguson & Hassin (2011). A single exposure to the American flag shifts support toward Republicanism up to 8 months later. Psychological Science 22(8). https://doi.org/10.1177/0956797611414726
- Test: Klein et al. (2014). Many Labs 1. Social Psychology 45(3). https://doi.org/10.1027/1864-9335/a000178 (N: 4,896 (US samples counted)). Many Labs 1: weighted d = 0.03, 99% CI [-0.04, 0.10], p = .38; original d = 0.50. International samples also null.
- Evidence: https://eprints.lse.ac.uk/65158/. Many Labs 1 Table 2, FLoRA row (Klein 2014 failed) read.

### Thinking about professors improves trivia performance (failed, evidence read)

A 40-lab registered replication found essentially zero effect of professor priming on trivia scores. It is a flagship failure of behavioral priming.

- Original: Dijksterhuis & van Knippenberg (1998). The relation between perception and behavior, or how to win a game of Trivial Pursuit. JPSP 74(4). https://doi.org/10.1037/0022-3514.74.4.865 (N: Studies n=60, 58, 95, 43)
- Test: O'Donnell et al. (2018). Registered Replication Report: Dijksterhuis & van Knippenberg (1998). Perspectives on Psychological Science 13(2). https://doi.org/10.1177/1745691618755704 (N: 4,493 across 23 labs that met criteria (6,454 across all 40 labs)). RRR: 0.14% difference in trivia accuracy between professor and hooligan primes, no gender moderation; original reported 13%.
- Evidence: https://doi.org/10.1177/1745691618755704. RRR abstract read (Europe PMC). Old file said 4,493 across 40 labs: only 23 labs met inclusion criteria.

### Violent video games increase aggression (disputed, evidence read)

Meta-analyses disagree on size, with some finding small effects and others nothing. Researchers argue about measures and bias.

- Original: Anderson & Dill (2000). Video games and aggressive thoughts, feelings, and behavior in the laboratory and in life. JPSP 78(4). https://doi.org/10.1037/0022-3514.78.4.772
- Test: Ferguson (2015). Do angry birds make for angry children? A meta-analysis of video game influences on children's and adolescents' aggression, mental health, prosocial behavior, and academic performance. Perspectives on Psychological Science 10(5). https://doi.org/10.1177/1745691615592234 (N: not confirmed). Ferguson 2015 meta-analysis of studies in youth: effects on aggression, prosocial behaviour, depression (r = .04) and attention problems (r = .03) are minimal; publication bias and researcher degrees of freedom remain problems. Other meta-analyses (Anderson 2010) report larger effects, not read here.
- Evidence: no source read. Ferguson abstract read (tail); the contested larger-effect side is from the earlier file and was not read.

## Influence and persuasion

### A large rejected request increases compliance with a smaller one (replicated, evidence read)

Asking for a big favour first and then a smaller one raised compliance in a 2021 direct replication of the 1975 study, with a slightly smaller effect.

- Original: Cialdini et al. (1975). Reciprocal concessions procedure for inducing compliance: the door-in-the-face technique. JPSP 31(2). https://doi.org/10.1037/h0076284 (N: n=72)
- Test: Genschow, Westfal, Crusius, Bartosch, Feikes, Pallasch, Wozniak (2021). Does social psychology persist over half a century? A direct replication of Cialdini et al.'s (1975) classic door-in-the-face technique. J Personality and Social Psychology. https://doi.org/10.1037/pspa0000261 (N: 391). Compliance rates as high as in 1975 (OR 2.08 vs 2.36); supports reciprocity-norm explanation.
- Test: O'Keefe & Hale (1998). The door-in-the-face influence strategy: a random-effects meta-analytic review. Communication Yearbook 21. (N: not confirmed). O'Keefe & Hale 1998 meta-analysis; abstract not read, so no numbers quoted.
- Status changed from mixed in this review.
- Evidence: https://doi.org/10.1037/pspa0000261. Genschow abstract and FORRT row read. The older O'Keefe & Hale 1998 meta-analysis abstract was not retrievable.

### A small request increases compliance with a later larger one (mixed, evidence read)

The technique works under specific conditions but the average effect is small. It is not a universal trick.

- Original: Freedman & Fraser (1966). Compliance without pressure: the foot-in-the-door technique. JPSP 4(2). https://doi.org/10.1037/h0023552
- Test: Burger (1999). The foot-in-the-door compliance procedure: a multiple-process analysis and review. Personality and Social Psychology Review 3(4). https://doi.org/10.1207/s15327957pspr0304_2 (N: review of many studies). Burger 1999 review and meta-analyses: the effect is supported when several psychological processes operate, but moderators matter. FORRT lists the status as mixed.
- Evidence: https://forrt.org/reversals/. Burger abstract and FORRT row read; no effect size read. Treat as mixed until a replication with numbers is read.

### Argument quality persuades people high in need for cognition (ELM) (failed, evidence read)

Strong arguments persuaded people more than weak ones, but the claim that this differs by need for cognition did not replicate in the Many Labs 3 samples. Treat the interaction as unsupported.

- Original: Cacioppo, Petty & Morris (1983). Effects of need for cognition on message evaluation, recall, and persuasion. JPSP 45(4). https://doi.org/10.1037/0022-3514.45.4.805
- Test: Ebersole et al. (2016). Many Labs 3: evaluating participant pool quality across the academic semester via replication. J Experimental Social Psychology 67. https://doi.org/10.1016/j.jesp.2015.10.012 (N: 2,365 in-lab participants (2,696 across 20 samples in the whole project)). In-lab samples: strong arguments more persuasive (partial eta-squared .033) but the need-for-cognition x argument-quality interaction was not different from zero (F(1,2361) = 0.129, p = .72).
- Status changed from replicated in this review.
- Evidence: https://forrt.org/flora-replication-atlas/doi/10.1037/0022-3514.45.4.805/. FLoRA outcome row quoting Ebersole 2016 p. 76. The full ML3 effect table was not accessible; ML3 pooled counts come from a secondary review.

### Correcting a false belief can make people believe it more (failed, evidence read)

The claim that correcting a false belief often makes believers dig in deeper has not held up as a general rule. A review by the researchers who ran the large tests says such backfire is exceedingly rare and may be an artifact of design. Corrections mostly do move beliefs toward the facts.

- Original: Nyhan & Reifler (2010). When corrections fail: the persistence of political misperceptions. Political Behavior 32. https://doi.org/10.1007/s11109-010-9112-2
- Test: Wood & Porter (online 2018). The elusive backfire effect: mass attitudes' steadfast factual adherence. Political Behavior. https://doi.org/10.1007/s11109-018-9443-y (N: not read (abstract not retrievable)). Abstract not retrieved here; the Module 8b checker reports that it found backfire as a general rule not supported.
- Test: Porter & Wood (2023). Factual corrections: concerns and current evidence. PsyArXiv preprint. https://doi.org/10.31234/osf.io/svbru (N: review (no sample)). Review: factual corrections improve belief accuracy across many countries and groups; instances of backfire are exceedingly rare and may be an artifact of research design; corrections' effects are not permanent but not ephemeral either.
- Evidence: https://doi.org/10.31234/osf.io/svbru. Evidence is a review preprint abstract by the same authors as the large tests (Porter & Wood 2023); the Wood & Porter paper's own abstract was not retrievable, so its status label rests on the review. Nyhan & Reifler 2010 sample sizes not read. Added from the Module 8b checker's request.

### Interrogation tactics and false evidence can lead innocent people to confess (replicated, evidence read)

Laboratory studies in different designs show that pressure tactics and false evidence raise the rate of false confessions along with true ones. This is conceptual support, not an exact repeat of the computer-crash study; a direct replication of Kassin and Kiechel was not read. Real-world rates cannot be read from lab rates.

- Original: Kassin & Kiechel (1996). The social psychology of false confessions: compliance, internalization, and confabulation. Psychological Science 7. https://doi.org/10.1111/j.1467-9280.1996.tb00344.x
- Test: Russano, Meissner, Narchet & Kassin (2005). Investigating true and false confessions within a novel experimental paradigm. Psychological Science 16. https://doi.org/10.1111/j.0956-7976.2005.01560.x (N: not in abstract). A different paradigm (accusation of cheating): guilty people confessed more than innocent people, and minimization and an offer of a deal increased both true and false confessions.
- Evidence: https://doi.org/10.1111/j.0956-7976.2005.01560.x. Kassin & Kiechel 1996 and Russano 2005 abstracts read. Horselenberg 2003 (conceptual replication of Kassin & Kiechel) found by title only. Samples and effect sizes not read. Added from the Module 8b checker's request; polygraph accuracy not added (no abstract read).

### Misinformation keeps influencing reasoning after it has been corrected (replicated, evidence read)

Corrections reduce but do not fully remove the effect of a false claim on later reasoning. A meta-analysis of 32 studies found the leftover influence is small (r = -.05) but present, and corrections work less well when the falsehood was repeated or the correction came late.

- Original: Johnson & Seifert (1994). Sources of the continued influence effect: when misinformation in memory affects later inferences. J Experimental Psychology: Learning, Memory, and Cognition 20(6). https://doi.org/10.1037/0278-7393.20.6.1420
- Test: Walter & Tukachinsky (online 2019). A meta-analytic examination of the continued influence of misinformation in the face of correction. Communication Research. https://doi.org/10.1177/0093650219854600 (N: 32 studies, N = 6,527). Correction does not entirely eliminate the effect of misinformation (r = -.05, p = .045). Corrections work better when coherent, consistent with the audience's worldview, or delivered by the source of the misinformation; worse when the source is credible, the misinformation was repeated, or there was a time lag.
- Evidence: https://doi.org/10.1177/0093650219854600. Meta-analysis abstract read (Crossref). Johnson & Seifert 1994 sample not read. Added from the Module 8b checker's request.

### Nudges deliver large effects at scale (mixed, evidence read)

Real-world nudge trials find effects about one-sixth the size of published academic studies.

- Original: Thaler & Sunstein (2008). Nudge (book, no DOI).
- Test: DellaVigna & Linos (2022). RCTs to scale: comprehensive evidence from two nudge units. Econometrica 90(1). https://doi.org/10.3982/ECTA18709 (N: not confirmed). DellaVigna & Linos 2022: nudge-unit trials show much smaller effects than published academic nudge papers (abstract not retrievable; figure from the earlier file and FORRT summary). FORRT status for nudges overall: mixed.
- Evidence: https://forrt.org/reversals/. FORRT nudge row read; DellaVigna & Linos abstract not accessible, so n and effect are unconfirmed (null).

### Opt-out defaults greatly raise organ donation (disputed, evidence read)

Defaults do affect behavior, but headline nudge effects shrink greatly after correcting for bias. Real-world nudge unit trials show small effects.

- Original: Johnson & Goldstein (2003). Do defaults save lives? Science 302(5649). https://doi.org/10.1126/science.1091721
- Test: Mertens et al. (2022). The effectiveness of nudging: a meta-analysis of choice architecture interventions across behavioral domains. PNAS 119(1). https://doi.org/10.1073/pnas.2107346118 (N: 447 effect sizes from 200+ studies). Mertens 2022: choice-architecture nudges work on average with moderate publication bias; effects larger in food than other domains.
- Test: Maier et al. (2022). No evidence for nudging after adjusting for publication bias. PNAS 119(31). https://doi.org/10.1073/pnas.2200300119 (N: reanalysis). Maier 2022 re-analysis: after adjusting for publication bias the combined effect is d = 0.04 [0.00, 0.14] with Bayes factor 0.95 (inconclusive); heterogeneity suggests some nudges work.
- Evidence: https://doi.org/10.1073/pnas.2107346118. Abstracts read. The default organ donation effect itself: FLoRA lists 1 successful replication (2023) of defaults; FORRT lists the default effect (Johnson & Goldstein 2003) as replicated. Organ-donation field effects specifically are not read here.

### People (including experts) can detect lies from behavior (replicated, evidence read)

Humans are poor lie detectors, with about 54 percent accuracy. Training and experience help little.

- Original: Bond & DePaulo (2006). Accuracy of deception judgments. Personality and Social Psychology Review 10(3). https://doi.org/10.1207/s15327957pspr1003_2
- Test: Bond & DePaulo (2006), meta-analysis of 206 documents. https://doi.org/10.1207/s15327957pspr1003_2 (N: 206 documents, 24,483 judges). Bond & DePaulo 2006: people judging lies and truths in real time average 54% correct (47% of lies, 61% of truths). Observers are barely above chance.
- Evidence: https://doi.org/10.1207/s15327957pspr1003_2. Abstract read.

### Playing a game that exposes manipulation tactics makes people better at spotting fake news (mixed, evidence read)

Game-based inoculation lowers belief in fake headlines, with some decay over weeks. But a reanalysis separating discrimination from response bias found no improvement in telling true from false, only more general suspicion. The effect depends on how it is measured.

- Original: Roozenbeek & van der Linden (2019). Fake news game confers psychological resistance against online misinformation. Palgrave Communications. https://doi.org/10.1057/s41599-019-0279-9
- Test: Maertens, Roozenbeek, Basol & van der Linden (2021). Long-term effectiveness of inoculation against misinformation: three longitudinal experiments. J Experimental Psychology: Applied. https://doi.org/10.1037/xap0000315 (N: 151, 194 and 170 (three experiments, two preregistered)). Participants rated fake news as less reliable after playing Bad News versus Tetris; the effect stayed stable for at least 3 months in Experiment 1 but showed significant decay over 2 months in Experiment 2 (abstract truncated before the rest).
- Test: Modirrousta-Galian & Higham (2023). Gamified inoculation interventions do not improve discrimination between true and fake news: reanalyzing existing research with ROC analysis. J Experimental Psychology: General. https://doi.org/10.1037/xge0001395 (N: reanalysis of 5 prior studies). With signal-detection (ROC) analysis, Bad News and Go Viral! did not improve discrimination between true and fake news when comparable items were used; they made people respond 'false' more often to all items, so the interventions may be less effective than thought.
- Evidence: https://doi.org/10.1037/xap0000315. Maertens 2021 and Modirrousta-Galian & Higham 2023 abstracts read (Europe PMC); original 2019 paper not read. Added from the Module 8b checker's request.

### Prompting people to think about accuracy reduces sharing of false news (replicated, evidence read)

A cross-country extension (16 countries, 34,286 people) found that a light accuracy nudge generally improved the quality of news people said they would share. The abstract gives no effect size, and the studies measure sharing intentions rather than real sharing.

- Original: Pennycook, Epstein, Mosleh et al. (2021). Shifting attention to accuracy can reduce misinformation online. Nature. https://doi.org/10.1038/s41586-021-03344-2
- Test: Arechar, Allen, Berinsky et al. (2023). Understanding and combatting misinformation across 16 countries on six continents. Nature Human Behaviour. https://doi.org/10.1038/s41562-023-01641-6 (N: 34,286 participants in 16 countries (676,605 observations)). Subtly prompting people to think about accuracy had a generally positive effect on the veracity of news that people were willing to share across countries, as did minimal digital literacy tips. Effect size not in the abstract.
- Evidence: https://doi.org/10.1038/s41562-023-01641-6. Arechar 2023 abstract read (Semantic Scholar). 'Replicated' means the direction held across countries; the size was not read. Original Pennycook 2021 not read. Added from the Module 8b checker's request.

### Repeated exposure increases liking (replicated, evidence read)

Familiarity reliably increases liking in many settings. Too much repetition can backfire.

- Original: Zajonc (1968). Attitudinal effects of mere exposure. JPSP 9(2, Pt.2). https://doi.org/10.1037/h0025848
- Test: Bornstein (1989). Exposure and affect: overview and meta-analysis of research, 1968-1987. Psychological Bulletin 106(2). https://doi.org/10.1037/0033-2909.106.2.265 (N: 208 experiments). Bornstein 1989 meta-analysis: 208 experiments (per the earlier file) show repeated exposure raises liking. FORRT lists the mere exposure effect as replicated; abstract not retrievable.
- Evidence: https://forrt.org/reversals/. FORRT row read (status replicated); Bornstein abstract not accessible.

### Repeated statements are judged more true (replicated, evidence read)

Hearing a statement again makes it feel truer. A 2026 meta-analysis of 182 studies finds a small but reliable effect even after correcting for publication-type bias (g = 0.37). The effect is clearest for factual statements and was not reliably found for opinion statements.

- Original: Hasher, Goldstein & Toppino (1977). Frequency and the conference of referential validity. J Verbal Learning and Verbal Behavior 16. https://doi.org/10.1016/S0022-5371(77)80012-1
- Test: Ye, Attali, Ghazi, Cachia, Cassotti & Borst (2026). Systematic review and meta-analysis of the evidence for an illusory truth effect and its determinants. Nature Communications. https://doi.org/10.1038/s41467-026-70041-x (N: 182 studies, 366 effect sizes, N = 31,184 participants (1977 to 2025)). After correcting for small-study effects, a small illusory truth effect remains: g = 0.37, 95% CI [0.30, 0.44], with substantial heterogeneity (item type, first-exposure instructions, veracity cues, presentation duration).
- Test: Riesthuis & Woods (2026). Limits of the illusory truth effect for social-political opinions: two experiments and a mini meta-analysis. Consciousness and Cognition. https://doi.org/10.1016/j.concog.2026.104119 (N: 457 across two preregistered experiments). For social-political opinion statements, repetition did not reliably increase subjective truth judgments.
- Evidence: https://doi.org/10.1038/s41467-026-70041-x. Meta-analysis abstract (Europe PMC) and Riesthuis abstract read. Hasher 1977 sample not read. Added from the Module 8b checker's request; the original 1977 DOI confirmed in Crossref.

### Social norm messages raise hotel towel reuse (mixed, evidence read)

Hotel towel signs do raise reuse, but a German replication found the 'most guests reuse their towels' message worked no better than a plain environmental appeal.

- Original: Goldstein, Cialdini & Griskevicius (2008). A room with a viewpoint. J Consumer Research 35(3). https://doi.org/10.1086/586910
- Test: Bohner & Schluter (2014). A room with a viewpoint revisited: descriptive norms and hotel guests' towel reuse behavior. PLoS ONE. https://doi.org/10.1371/journal.pone.0104086 (N: 724 (Study 1), 204 (Study 2)). Reuse was high overall; both message types beat a no-message baseline, but descriptive norm messages were not more effective than the standard message; proximity effects inconsistent.
- Test: Hotels re-explored: experience and influence of reciprocity and social normative appeals (2023). PLoS ONE. https://doi.org/10.1371/journal.pone.0289602 (N: 2,004 (Experiment 1)). Preregistered Experiment 1: no significant effect on intentions to reuse towels from reciprocity framing (reactance lower); social-norm results not fully read.
- Status changed from not-tested in this review.
- Evidence: https://doi.org/10.1371/journal.pone.0104086. Bohner & Schlueter 2014 abstract (via Europe PMC) and the 2023 PLoS ONE preregistered hotel study abstract read. Goldstein, Cialdini & Griskevicius 2008 original not re-read.

### Subliminal messages manipulate consumer behavior (failed, evidence NOT read)

The famous popcorn study was a hoax. Lab effects are small and only on already-motivated people.

- Original: Karremans, Stroebe & Claus (2006). Beyond Vicary's fantasies: the impact of subliminal priming and brand choice. J Experimental Social Psychology 42(6). https://doi.org/10.1016/j.jesp.2005.12.002
- Test: Vicary (1957) popcorn claim was later admitted fabricated (no peer-reviewed source). (N: not confirmed). No evidence for original claims; modest effects in narrow lab conditions
- Evidence: no source read. No replication or meta-analysis abstract found. The Vicary 1957 claim being fabricated is from the earlier file and was not re-read; a 2020 review of unconscious processing in marketing was found but gives no replication numbers. FORRT row exists for subliminal anchoring (not replicated), a different effect.

## Evolutionary psychology

### Men and women show universal differences in mate preferences (replicated, evidence read)

A 45-country replication (N = 14,399) found that the main sex differences in mate preferences remain robust; pathogen prevalence and gender equality did not robustly predict the size of differences. Whether the differences were smaller than in the original is not stated in the abstract.

- Original: Buss (1989). Sex differences in human mate preferences. Behavioral and Brain Sciences 12(1). https://doi.org/10.1017/S0140525X00023992
- Test: Walter et al. (2020). Sex differences in mate preferences across 45 countries: a large-scale replication. Psychological Science 31(4). https://doi.org/10.1177/0956797620904154 (N: 14,399 across 45 countries). Walter 2020: universal sex differences in preferences remain robust (men prefer attractive, young mates; women prefer older mates with financial prospects); pathogen prevalence and gender equality did not robustly predict the size of differences.
- Evidence: no source read. Walter 2020 abstract re-read: 'remain robust', no statement that effects were smaller. The earlier 'though smaller' removed (Module 2b checker).

### Women prefer masculine faces at peak fertility (failed, evidence read)

Large hormone-tracked studies found no link between fertility cycle and masculinity preference.

- Original: Penton-Voak et al. (1999). Menstrual cycle alters face preference. Nature 399. https://doi.org/10.1038/21557
- Test: Jones et al. (2018). No compelling evidence that preferences for facial masculinity track changes in women's hormonal status. Psychological Science 29(6). https://doi.org/10.1177/0956797618760197 (N: 584 women (longitudinal)). Jones 2018: no evidence that women's preferences for masculine faces rise at high fertility, and no oral-contraceptive effect; women overall preferred masculinised faces, especially for short-term relationships.
- Evidence: no source read. Abstract read; FORRT fertility facial-preference row lists mixed.

## Mental health and treatment

### A single debriefing session after trauma prevents PTSD (failed, evidence read)

Single-session debriefing after trauma has no evidence of preventing PTSD, and the Cochrane review concludes it should not be compulsory.

- Original: Mitchell (1983) critical-incident stress debriefing model (no DOI in sources read).
- Test: Rose, Bisson, Churchill & Wessely. Cochrane review: Brief psychological interventions ("debriefing") for trauma-related symptoms and the prevention of post traumatic stress disorder. https://doi.org/10.1002/14651858.CD000560 (N: not confirmed). No evidence that debriefing prevents PTSD or reduces general psychological morbidity, depression or anxiety; two trials with follow-up had odds ratio 2.0 (95% CI 0.9 to 4.5); the reviewers conclude compulsory debriefing of trauma victims should cease.
- Evidence: https://doi.org/10.1002/14651858.CD000560. Abstract read (Cochrane). Which version/year of the review is not shown in the text retrieved.

### All bona fide psychotherapies work about equally well (the dodo bird verdict) (disputed, evidence read)

Meta-analyses have found little difference between bona fide therapies, but the head-to-head trials are too small to rule out clinically relevant differences. The question is open, not settled in either direction.

- Original: Wampold, Mondin, Moody, Stich, Benson & Ahn (1997). A meta-analysis of outcome studies comparing bona fide psychotherapies: empirically, 'all must have prizes'. Psychological Bulletin 122(3). https://doi.org/10.1037/0033-2909.122.3.203
- Test: Cuijpers (2016). Are all psychotherapies equally effective in the treatment of adult depression? The lack of statistical power of comparative studies. Evidence-Based Mental Health. https://doi.org/10.1136/eb-2016-102341 (N: 3 meta-analyses of psychotherapies for adult depression). Individual head-to-head trials are heavily underpowered: the largest CBT comparison (178 patients) could detect only d = 0.42, versus a clinically relevant d = 0.24 needing 548 patients; it is still unclear whether there are clinically relevant differences between therapies.
- Evidence: https://doi.org/10.1136/eb-2016-102341. Cuijpers 2016 abstract read (Europe PMC). Wampold 1997 abstract not available to me (its claim is as named in its title). Added from the Module 9b checker's request.

### Antidepressants work better than placebo (mixed, evidence read)

Drugs beat placebo on average but effects are modest and vary a lot between people. The size of the benefit is still debated.

- Original: Kirsch et al. (2008). Initial severity and antidepressant benefits: a meta-analysis of data submitted to the FDA. PLoS Medicine 5(2). https://doi.org/10.1371/journal.pmed.0050045
- Test: Cipriani et al. (2018). Comparative efficacy and acceptability of 21 antidepressant drugs. Lancet 391(10128). https://doi.org/10.1016/S0140-6736(17)32802-7 (N: 116,477 across 522 trials). Cipriani 2018: all 21 antidepressants beat placebo for response, odds ratios from 1.37 (reboxetine) to 2.13 (amitriptyline); effects were modest on average.
- Evidence: https://doi.org/10.1016/S0140-6736(17)32802-7. Abstract read. The phrase modest effect size is not quoted from the abstract (no SMD seen); mixed status reflects the debate on clinical size and on trial biases.

### Antidepressants work mainly for severe depression (replicated, evidence read)

Two meta-analyses agree that the extra benefit of antidepressants over placebo is small in mild to moderate depression and larger in very severe depression. Kirsch attributes this to lower placebo response in severe cases.

- Original: Kirsch et al. (2008). Initial severity and antidepressant benefits: a meta-analysis of data submitted to the FDA. PLoS Medicine. https://doi.org/10.1371/journal.pmed.0050045
- Test: Fournier et al. (2010). Antidepressant drug effects and depression severity: a patient-level meta-analysis. JAMA. https://doi.org/10.1001/jama.2009.1943 (N: patient-level data from placebo-controlled trials). Drug-placebo difference rises with severity; minimal or nonexistent on average in mild to moderate depression, substantial in very severe depression.
- Evidence: https://doi.org/10.1001/jama.2009.1943. Both abstracts read.

### CBT is effective for many disorders (replicated, evidence read)

CBT shows consistent benefits across many disorders, though effects shrink in higher-quality trials.

- Original: Hofmann, Asnaani, Vonk, Sawyer & Fang (2012). The efficacy of cognitive behavioral therapy: a review of meta-analyses. Cognitive Therapy and Research 36(5). https://doi.org/10.1007/s10608-012-9476-1
- Test: Cuijpers et al. (2013). The efficacy of psychotherapy and pharmacotherapy in treating depressive and anxiety disorders: a meta-analysis of direct comparisons. World Psychiatry 12(2). https://doi.org/10.1002/wps.20038 (N: 67 randomised trials, 5,993 patients). Cuijpers 2013: psychotherapy and medication did about equally well after treatment, overall g = 0.02 (95% CI -0.07 to 0.10); medication better for dysthymia (g = 0.30), psychotherapy better for OCD (g = 0.64). This compares treatments, not CBT against no treatment.
- Test: Hofmann, Asnaani, Vonk, Sawyer & Fang (2012). The efficacy of cognitive behavioral therapy: a review of meta-analyses. Cognitive Therapy and Research. https://doi.org/10.1007/s10608-012-9476-1 (N: 106 meta-analyses reviewed (from 269 identified)). Strongest support for CBT in anxiety disorders, somatoform disorders, bulimia, anger control and general stress; CBT had higher response rates than comparison conditions in 7 of 11 reviews comparing response rates and lower in 1; the authors call the evidence base very strong but ask for more randomised trials.
- Evidence: https://doi.org/10.1002/wps.20038. Abstract read. The cited meta-analysis does not isolate CBT versus control, so an additional CBT-specific source is added in the new-entries batch; status unchanged. Hofmann 2012 review abstract read (CBT-specific support). Added CBT-versus-control evidence.

### Healthy pseudopatients were admitted to psychiatric hospitals and not detected (disputed, evidence read)

Later archival reporting raised serious doubts about the study's data and honesty: Scull (2023), drawing on Cahalan's investigation, calls it scientific fraud. Whether the other pseudopatients existed cannot be proved either way, so the claim is disputed rather than settled. The paper's critique of diagnostic reliability stands on other evidence.

- Original: Rosenhan (1973). On being sane in insane places. Science 179(4070). https://doi.org/10.1126/science.179.4070.250
- Test: Scull (2023). Rosenhan revisited: successful scientific fraud. History of Psychiatry (draws on Cahalan 2019, The Great Pretender). https://doi.org/10.1177/0957154x221150878 (N: archival investigation (Cahalan 2019 book; Scull 2023 article)). Scull 2023, drawing on Cahalan's investigation and records she shared, concludes Rosenhan's study was a case of scientific fraud. No independent replication exists.
- Evidence: https://doi.org/10.1177/0957154x221150878. Abstract of Scull 2023 read (Europe PMC, Semantic Scholar, Crossref): concludes fraud on the basis of Cahalan's records. The Module 9a checker reports that Scull says the non-existence of the other pseudopatients is unprovable and that Cahalan identified only about two and a half of eight (not re-read by me). Status disputed; 'discredited' removed as stronger than the evidence.

### Low serotonin causes depression (disputed, evidence read)

The simple low-serotonin explanation lacks support in umbrella reviews. Antidepressants still help some people, so mechanism and efficacy are separate questions.

- Original: Schildkraut (1965). The catecholamine hypothesis of affective disorders. American J Psychiatry 122(5). https://doi.org/10.1176/ajp.122.5.509
- Test: Moncrieff et al. (2023). The serotonin theory of depression: a systematic umbrella review of the evidence. Molecular Psychiatry 28. https://doi.org/10.1038/s41380-022-01661-0 (N: umbrella review incl. SERT gene study n=115,257 and collaborative meta-analysis n=43,165). Moncrieff 2023: the main areas of serotonin research show no consistent evidence linking serotonin to depression and no support for lowered serotonin activity as the cause; possible lowering of serotonin with long-term antidepressant use. Critics argue the review does not test modern serotonin accounts.
- Evidence: https://doi.org/10.1038/s41380-022-01661-0. Abstract read. The final critics sentence is carried from the earlier file, not from the abstract.

### Microdosing psychedelics improves mood and cognition (failed, evidence read)

A self-blinded placebo-controlled study found benefits match placebo expectations.

- Original: Anderson et al. (2019). Psychedelic microdosing benefits and challenges: an empirical codebook. Harm Reduction Journal 16. https://doi.org/10.1186/s12954-019-0308-4
- Test: Szigeti et al. (2021). Self-blinding citizen science to explore psychedelic microdosing. eLife 10. https://doi.org/10.7554/eLife.62878 (N: 191 completers). Szigeti 2021: largest placebo-controlled microdosing trial to date, self-blinded; improvements occurred but were similar on placebo, so expectation explains them. (Rest of abstract not read.)
- Evidence: no source read. Abstract (first half) read.

### MMR vaccine causes autism (failed, evidence read)

The original paper was retracted for ethical violations and data problems. Large studies find no link.

- Original: Wakefield et al. (1998). Ileal-lymphoid-nodular hyperplasia, non-specific colitis, and pervasive developmental disorder in children. Lancet 351 (retracted). https://doi.org/10.1016/S0140-6736(97)11096-0
- Test: Taylor, Swerdfeger & Eslick (2014). Vaccines are not associated with autism: an evidence-based meta-analysis of case-control and cohort studies. Vaccine 32(29). https://doi.org/10.1016/j.vaccine.2014.04.085 (N: 1,256,407 children in 5 cohort studies; 9,920 in 5 case-control studies). Taylor 2014 meta-analysis: no link between vaccination and autism (OR 0.99, 95% CI 0.92 to 1.06); MMR OR 0.84 (0.70 to 1.01); thimerosal and mercury no link.
- Evidence: https://doi.org/10.1016/j.vaccine.2014.04.085. Abstract read.

### Psilocybin with psychological support treats treatment-resistant depression (mixed, evidence read)

An open-label pilot looked very promising, and a randomised single-dose trial found a smaller, shorter-lived benefit at the higher dose only. Evidence is early and blinding is hard.

- Original: Carhart-Harris et al. (2016). Psilocybin with psychological support for treatment-resistant depression: an open-label feasibility study. Lancet Psychiatry. https://doi.org/10.1016/S2215-0366(16)30065-7
- Test: Goodwin et al. (2022). Single-dose psilocybin for a treatment-resistant episode of major depression. New England Journal of Medicine. https://doi.org/10.1056/NEJMoa2206443 (N: not confirmed). A single 25 mg dose, but not 10 mg, reduced depression scores significantly more than 1 mg over 3 weeks, with adverse effects; larger and longer trials needed. The open-label pilot reported Hedges g about 2.
- Evidence: https://doi.org/10.1056/NEJMoa2206443. Both abstracts read. Later phase 3 trials not read.

### Rats in enriched housing avoid morphine (mixed, evidence read)

Rats in rich, social housing drank less morphine in the 1970s-80s experiments. Petrie (1996) tried the design in Wistar rats in two studies and could not reproduce the housing difference, and a 2020 review found no successful direct replication, only partial conceptual support from enrichment studies with some null results.

- Original: Alexander, Coambs & Hadaway (1978). The effect of housing and gender on morphine self-administration in rats. Psychopharmacology 58(2), 175-179. https://doi.org/10.1007/BF00426903 (N: not stated in abstract (isolated vs socially housed rats, 57 days forced consumption then choice days))
- Test: Petrie (1996). Environment is not the most important variable in determining oral morphine consumption in Wistar rats. Psychological Reports 78(2), 391-400. https://doi.org/10.2466/pr0.1996.78.2.391 (N: two studies (sample size not in abstract)). Outbred Wistar rats in two studies: the earlier finding that colony-housed rats drank less sucrose-morphine than isolated rats could not be replicated, because the isolated animals drank less than expected. The author suggests strain differences in the supplied rats.
- Test: Khoo et al. (2020). Have we reproduced Rat Park? Conceptual but not direct replication of the protective effects of social and environmental enrichment on addiction-like behaviour in rodents. Journal for Reproducibility in Neuroscience. https://doi.org/10.31885/jrn.1.2020.1318 (N: not confirmed). No successful direct replication; conceptual support from enrichment studies, with some negative results and genetic caveats.
- Status changed from not-tested in this review.
- Evidence: https://doi.org/10.31885/jrn.1.2020.1318. Alexander 1978 abstract (DOI 10.1007/BF00426903) and Petrie 1996 abstract read in Europe PMC; Khoo 2020 review abstract read. The Alexander 1981 papers were not read. Petrie's explanation (strain differences) is the author's suggestion only.

### Uncontrollable shocks produce passive helplessness (mixed, evidence read)

The behavior replicates, but the original explanation was reversed by later neuroscience. Passivity appears to be default, control is learned.

- Original: Seligman & Maier (1967). Failure to escape traumatic shock. J Experimental Psychology 74(1). https://doi.org/10.1037/h0024514
- Test: Maier & Seligman (2016). Learned helplessness at fifty: insights from neuroscience. Psychological Review 123(4). https://doi.org/10.1037/rev0000033 (N: review). Maier & Seligman 2016 review: the original theory 'got it backward'. Passivity after uncontrollable shock is the default response (driven by the dorsal raphe nucleus), and what is learned is control, detected by the medial prefrontal cortex. The behavioural finding stands; its explanation was reversed.
- Evidence: https://doi.org/10.1037/rev0000033. Abstract read. Review by the original authors, not an independent replication.

## Philosophy-adjacent (free will and moral psychology)

### Brain activity precedes conscious intent, so free will is an illusion (disputed, evidence read)

The data replicate, but the interpretation is contested. A prominent alternative says the potential reflects noise, not a hidden decision.

- Original: Libet, Gleason, Wright & Pearl (1983). Time of conscious intention to act in relation to onset of cerebral activity (readiness-potential). Brain 106(3). https://doi.org/10.1093/brain/106.3.623
- Test: Schurger, Sitt & Dehaene (2012). An accumulator model for spontaneous neural activity prior to self-initiated movement. PNAS 109(42). https://doi.org/10.1073/pnas.1210467109 (N: modeling study). Schurger 2012 accumulator model: the readiness potential can arise from random fluctuations crossing a threshold, so it need not mark an unconscious decision. This is a modelling reinterpretation, not a direct replication.
- Evidence: https://doi.org/10.1073/pnas.1210467109. Abstract read.

### Cleanliness cues make moral judgments less harsh (failed, evidence read)

A direct replication found no reduction in moral harshness after cleanliness priming. The original and replicators still dispute the details.

- Original: Schnall, Benton & Harvey (2008). With a clean conscience: cleanliness reduces the severity of moral judgments. Psychological Science 19(12). https://doi.org/10.1111/j.1467-9280.2008.02227.x (N: n=40 (Experiment 1) and n=43 (Experiment 2) per the replication abstract)
- Test: Johnson, Cheung & Donnellan (2014). Does cleanliness influence moral judgments? A direct replication of Schnall, Benton & Harvey (2008). Social Psychology 45(3). https://doi.org/10.1027/1864-9335/a000186 (N: 334 (Experiment 1: 208; Experiment 2: 126)). Johnson, Cheung & Donnellan 2014: Experiment 1 replication d = -0.01 [-0.28, 0.26], N = 208 (original d = -0.60, N = 40); Experiment 2 replication d = 0.01 [-0.34, 0.36], N = 126 (original d = -0.85, N = 43). No effect of cleanliness on moral severity, with over .99 power for the original effect sizes. FLoRA lists 8 replications overall (4 failed, 2 mixed, 2 successful).
- Evidence: https://forrt.org/reversals/. Johnson 2014 abstract read (Semantic Scholar and Crossref): N = 208 and 126; original N = 40 and 43. FLoRA read. Earlier original n of 40 and 44 corrected to 40 and 43. The 'about 200' wording had already been replaced by 208 and 126.

### Doing good makes people more likely to behave badly later (mixed, evidence read)

A small average effect that is probably overstated. Effects vary by context.

- Original: Monin & Miller (2001). Moral credentials and the expression of prejudice. JPSP 81(1). https://doi.org/10.1037/0022-3514.81.1.33
- Test: Blanken, van de Ven & Zeelenberg (2015). A meta-analytic review of moral licensing. Personality and Social Psychology Bulletin 41(4). https://doi.org/10.1177/0146167215572134 (N: 91 studies, 7,397 participants). Blanken 2015: overall effect d = 0.31; published studies show larger effects than unpublished; the study says samples need to be much larger. FORRT lists the original (Sachdeva 2009) as not replicated; FLoRA lists a 2024 failed replication.
- Evidence: no source read. Abstract, FORRT and FLoRA read.

### Experimental-philosophy findings are reproducible (replicated, evidence read)

Philosophers' surveys on intuitions did better than social psychology classics, replicating about 70% in a 40-study project.

- Original: A representative sample of 40 experimental-philosophy studies published 2003 to 2015 (Cova et al.).
- Test: Cova et al. (2021, online 2018). Estimating the reproducibility of experimental philosophy. Review of Philosophy and Psychology (X-Phi Replicability Project). https://doi.org/10.1007/s13164-018-0400-9 (N: 40 studies, 20 teams in 8 countries). Experimental-philosophy studies in the sample replicated about 70% of the time.
- Evidence: https://doi.org/10.1007/s13164-018-0400-9. Abstract read. Per-study outcomes were not read.

### Fast decisions are more cooperative than slow ones (failed, evidence read)

A 21-lab report found no support for the idea that intuition makes people more cooperative. Time pressure mostly changes how many people comply, not generosity itself.

- Original: Rand, Greene & Nowak (2012). Spontaneous giving and calculated greed. Nature 489. https://doi.org/10.1038/nature11467
- Test: Bouwmeester et al. (2017). Registered Replication Report: Rand, Greene & Nowak (2012). Perspectives on Psychological Science 12(3). https://doi.org/10.1177/1745691617693624 (N: 15,850 across 21 labs). RRR across 21 labs: intention-to-treat difference in contributions -0.37 points (original 8.6). Compliers-only analysis, as in the original: +10.37 points (original 15.31), which the authors interpret as selection bias, not a time-pressure effect.
- Evidence: https://doi.org/10.1177/1745691617693624. RRR abstract and FLoRA (3 replications all failed, including Camerer 2018 and Verkoeijen & Bouwmeester 2014) read. Total N not seen in the abstract, so the earlier 15,850 figure is unconfirmed.

### Feeling disgust makes moral judgments harsher (mixed, evidence read)

A meta-analysis of 50 studies found only a tiny average effect of incidental disgust on moral severity (d = 0.11), which vanishes after adjusting for publication bias. The idea is not dead but the strong version is unsupported.

- Original: Wheatley & Haidt (2005). Hypnotic disgust makes moral judgments more severe. Psychological Science 16; Schnall, Haidt, Clore & Jordan (2008). Disgust as embodied moral judgment. PSPB 34. https://doi.org/10.1111/j.1467-9280.2005.01614.x
- Test: Landy & Goodwin (2015). Does incidental disgust amplify moral judgment? A meta-analytic review of experimental evidence. Perspectives on Psychological Science. https://doi.org/10.1177/1745691615583128 (N: k = 50 studies, published and unpublished). Small amplification effect of disgust, d = 0.11, strongest for gustatory/olfactory induction; some sign of publication bias, and when it is accounted for the effect disappears entirely.
- Evidence: https://doi.org/10.1177/1745691615583128. Landy & Goodwin abstract read (Crossref). Original sample sizes not read. Related failure for hand-washing is in cleanliness-moral-judgment. Added from the Module 11a checker's request.

### Gettier-case intuitions differ across cultures and social classes (failed, evidence NOT read)

The headline that Westerners and East Asians have different intuitions about knowledge in Gettier cases did not replicate in a published attempt. I have only the title of that paper, so treat the details as unread.

- Original: Weinberg, Nichols & Stich (2001). Normativity and epistemic intuitions. Philosophical Topics. https://doi.org/10.5840/philtopics2001291/217
- Test: Seyedsayamdost (2015). On normativity and epistemic intuitions: failure of replication. Episteme. https://doi.org/10.1017/epi.2014.27 (N: not confirmed). Title read: reported failure to replicate the ethnic and socioeconomic differences in epistemic intuitions; abstract not retrievable.
- Evidence: https://doi.org/10.1017/epi.2014.27. Only title and journal read; also FLoRA's Many Labs 3 sidebar lists "Normativity and Epistemic Intuitions". Marked evidence_read false.

### Higher stakes change whether people say someone knows something (mixed, evidence read)

Whether stakes change knowledge attributions depends on the vignette: two scenarios showed small effects, one showed none.

- Original: May, Sinnott-Armstrong, Hull & Zimmerman (2010). Practical interests, relevant alternatives, and knowledge attributions: an empirical study. Review of Philosophy and Psychology.
- Test: Sripada & Stanley (2012), as summarised in the FORRT Replications and Reversals database. (N: 300). Stakes effects d = 0.34 and 0.36 in two vignettes but 0.03 in the basic vignette; original n = 241 with small mean differences (5.07 vs 5.33 on a 7-point scale).
- Evidence: https://forrt.org/reversals/. FORRT row read (status mixed).

### Older people are less likely to attribute knowledge in fake-barn cases (failed, evidence read)

The claim that knowledge intuitions in fake-barn cases change with age did not replicate with 348 participants.

- Original: Colaco, Buckwalter, Stich & Machery (2014). Epistemic intuitions in fake-barn thought experiments. Episteme.
- Test: Bergenholtz et al. (2021), as summarised in the FORRT Replications and Reversals database. (N: 348). No significant age effect (no effect size given); original r = -0.32 with n = 234 (85 in the analysis).
- Evidence: https://forrt.org/reversals/. FORRT row read (status not replicated).

### People judge harmful side effects as intentional more than helpful ones (Knobe effect) (replicated, evidence read)

In Many Labs 2, thousands of people across 36 countries judged a side effect that harms as more intentional than one that helps, a stronger effect than originally reported.

- Original: Knobe (2003). Intentional action and side effects in ordinary language. Analysis. https://doi.org/10.1093/analys/63.3.190
- Test: Klein et al. (2018). Many Labs 2. AMPPS. https://doi.org/10.1177/2515245918810225 (N: 7,982). Harm condition rated more intentional than help condition: d = 1.75, 95% CI [1.70, 1.80], somewhat stronger than the original.
- Evidence: https://psyarxiv.com/9654g/. Many Labs 2 preprint finding report #27 read.

### People judge harming as a side effect more permissible than harming as a means (double effect) (replicated, evidence read)

People consistently judge harming as a side effect more permissible than harming as a means, though less strongly than the original. Large-scale Moral Machine data (40 million decisions) show broad cultural variation in related choices.

- Original: Hauser, Cushman, Young, Jin & Mikhail (2007). A dissociation between moral judgments and justifications. Mind & Language. https://doi.org/10.1111/j.1468-0017.2006.00297.x
- Test: Klein et al. (2018). Many Labs 2, trolley dilemma 1 (scenarios 1+2). AMPPS. https://doi.org/10.1177/2515245918810225 (N: 6,842). 71% vs 17% judged the action permissible, d = 1.35 [1.28, 1.41], about half the original effect.
- Test: Klein et al. (2018). Many Labs 2, trolley dilemma 2 (scenarios 3+4). AMPPS. https://doi.org/10.1177/2515245918810225 (N: 7,923). 64% vs 53% permissible, d = 0.25 [0.20, 0.30], OR 1.58; original d = 0.34.
- Evidence: https://psyarxiv.com/9654g/. Many Labs 2 finding reports #11 and #17 read; Moral Machine abstract (Nature 2018) read for the 40 million decisions figure.

### People stubbornly condemn harmless taboo acts without reasons (moral dumbfounding) (disputed, evidence read)

Many people do stick to a moral judgment about a harmless taboo story while failing to give reasons. Critics argue this is partly because they do not accept that the act is truly harmless. No large replication project was found.

- Original: Haidt (2001). The emotional dog and its rational tail: a social intuitionist approach to moral judgment. Psychological Review 108. https://doi.org/10.1037/0033-295X.108.4.814
- Test: Royzman, Kim & Leeman (2015). The curious tale of Julie and Mark: unraveling the moral dumbfounding effect. Judgment and Decision Making 10. https://doi.org/10.1017/s193029750000512x (N: 3 studies (sizes not in abstract)). Critical re-examination of the Julie and Mark vignette: subjects tended not to believe the siblings' act was harmless; yet they could be maneuvered into showing the signs of being dumbfounded, which they later recanted.
- Evidence: https://doi.org/10.1017/s193029750000512x. Royzman 2015 abstract read (Semantic Scholar). Haidt 2001 abstract not read here. A book chapter by Fedyk (2017) also questions the evidence. Added from the Module 11a checker's request.

### Reading anti-free-will passages makes people cheat more (failed, evidence read)

Larger replications found no cheating boost after reading deterministic passages.

- Original: Vohs & Schooler (2008). The value of believing in free will. Psychological Science 19(1). https://doi.org/10.1111/j.1467-9280.2008.02045.x
- Test: Nadelhoffer, Shepard, Crone, Everett, Earp & Levy (2020). Does encouraging a belief in determinism increase cheating? Reconsidering the value of believing in free will. Cognition 203. https://doi.org/10.1016/j.cognition.2020.104342 (N: 162, 283, 268, 804, 982 (five studies, four preregistered)). Nadelhoffer 2020: five studies (N = 162, 283, 268, 804, 982; four preregistered) closely tried to replicate Vohs & Schooler 2008 and were 'largely unsuccessful'; several attempts to replicate Vohs & Schooler 2008 did not find that anti-free-will prompts increase cheating. FLoRA lists 3 replications, all failed (including Many Labs 5, whose 95% CI included zero).
- Evidence: https://forrt.org/reversals/. Nadelhoffer abstract (Europe PMC) and FLoRA read. Author list corrected from Europe PMC (earlier file had Shepard, Nahmias, Sripada, Ross).

### Recalling immoral acts makes people want to clean themselves (failed, evidence read)

Attempts to repeat the finding that guilt triggers a desire to wash found nothing. The link between moral threat and cleansing is not established.

- Original: Zhong & Liljenquist (2006). Washing away your sins: threatened morality and physical cleansing. Science 313(5792). https://doi.org/10.1126/science.1130726 (N: Studies n=60, 27, 32, 45)
- Test: Earp, Everett, Madva & Hamlin (2014). Out, damned spot: can the 'Macbeth effect' be replicated? Basic and Applied Social Psychology 36(1). https://doi.org/10.1080/01973533.2013.856792 (N: 1,746 across studies (Siev 2018 meta-analysis); Earp 2014 several experiments). Siev 2018: pooled g = 0.17 [0.04, 0.31] versus 0.33-0.75 in the original studies; Earp 2014: no Macbeth effect in any experiment (g near 0.02-0.05).
- Test: Klein et al. (2018). Many Labs 2 (Zhong & Liljenquist 2006 Study 2 replication). AMPPS. https://doi.org/10.1177/2515245918810225 (N: 7001). Copying an unethical account did not change how desirable cleansing products were: d = 0.00, 95% CI [-0.05, 0.04].
- Evidence: https://psyarxiv.com/9654g/. FORRT row and FLoRA (5 replications: 4 failed, 1 successful) read. FORRT lists status mixed; kept failed because direct replications mostly null and the pooled effect is small and likely bias-inflated. Many Labs 2 (preprint full text read) adds N = 7,001, d = 0.00 for Zhong & Liljenquist Study 2.

### Signing an honesty pledge before (not after) reporting reduces lying (failed, evidence read)

Replications found no benefit of signing first, and the original field data showed signs of fabrication. The claim is considered discredited.

- Original: Shu, Mazar, Gino, Ariely & Bazerman (2012). Signing at the beginning makes ethics salient and decreases dishonest self-reports. PNAS 109(38). https://doi.org/10.1073/pnas.1209746109
- Test: Kristal et al. (2020). Signing at the beginning versus at the end does not decrease dishonesty. PNAS 117(13). https://doi.org/10.1073/pnas.1911695117 (N: 1,235 in the direct replication; 4,559 across five conceptual replications). Kristal 2020: no effect of signing first on honest reporting in any of six studies.
- Evidence: https://doi.org/10.1073/pnas.1911695117. Abstract read (Europe PMC). Fabrication of the original field study is from FORRT row status (not replicated / retracted) and not re-verified here.

### Ten Commandments recall reduces cheating (failed, evidence read)

A huge replication found that recalling the Ten Commandments did not reduce cheating. The proposed link between moral reminders and honest behavior is not supported.

- Original: Mazar, Amir & Ariely (2008). The dishonesty of honest people. J Marketing Research 45(6). https://doi.org/10.1509/jmkr.45.6.633 (N: Study 1 n=229)
- Test: Verschuere et al. (2018). Registered Replication Report on Mazar, Amir & Ariely (2008). Advances in Methods and Practices in Psychological Science 1(3). https://doi.org/10.1177/2515245918781032 (N: 4,674 across 19 replications in the primary meta-analysis). Moral reminder group solved 0.11 more matrices (95% CI -0.09 to 0.31) than neutral, numerically opposite to the original direction; original d about -0.04 per FLoRA coding.
- Evidence: https://forrt.org/flora-replication-atlas/doi/10.1509/jmkr.45.6.633/. FLoRA quoting RRR abstract read. The earlier file said 25 labs: the primary meta-analysis contained 19 replications.
