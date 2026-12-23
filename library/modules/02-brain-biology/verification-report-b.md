# Verification report, unit 2b (weeks 6-10)

Scope: lessons w6-l1 to w10-l3, sources-b.json, glossary-b.md. Checked against abstracts via the Europe PMC API, open-access full text where available (PMC, Science Advances), and web search summaries. `(S)` marks a row that rests on a secondary source (a web search summary, press release, later review or Wikipedia) rather than the paper or its abstract. PDFs could not be opened in this environment (no PDF tools), so several paywalled or PDF-only papers were checked by abstract or by secondary summary only.

Outcome key: confirmed, corrected (the lesson was changed), unconfirmed (caveat kept, nothing invented).

## Item table

| Lesson | Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|---|
| w6-l1 | Hecht 1942: quanta needed for threshold seeing | 5 to 14 absorbed | 54-148 quanta at cornea, 5-14 absorbed by rods (about 500 rods involved); frequency-of-seeing analysis gives 5-8 events | Europe PMC abstract of DOI 10.1085/jgp.25.6.819 | confirmed |
| w6-l1 | Hecht 1942: number of observers | "a few observers" | not in abstract; not found | Europe PMC abstract | unconfirmed |
| w6-l1 | Single-photon human detection (Tinsley 2016, previously "not verified here") | unverified mention | Exists; humans detect a single photon at the cornea significantly above chance; priming effect on seconds timescale. Added as a key study | Europe PMC abstract of DOI 10.1038/ncomms12172 | confirmed |
| w6-l1 | Green and Swets 1966 book exists | verified: false | Wiley 1966, ISBN records | Open Library API | confirmed |
| w6-l1 | Quiz 2: guard 90%/40% vs 70%/10% sensitivity | "sensitivity not obviously higher" | d-prime about 1.5 versus 1.8 (first guard slightly less sensitive) | My own calculation from z-scores | corrected |
| w6-l2 | Rod and cone counts per eye | about 120 million rods, 6 million cones | about 92 million rods, 4.6 million cones in 8 retinas (older textbooks 120M/6M) | Search summary of Curcio 1990, PubMed 2324310 (S) | corrected (S) |
| w6-l2 | Hubel and Wiesel 1962 sample | "a few hundred cells" | Not confirmed; secondary summary says about 40 cats; total cells not found | Search summary of the paper (S) | unconfirmed |
| w6-l2 | Goodale and Milner: ventral = identification, dorsal = visually guided action | status mixed, "not checked" | Proposal confirmed in abstract; "mixed" status unconfirmed | Europe PMC abstract of DOI 10.1016/0166-2236(92)90344-8 | confirmed (claim); status unconfirmed |
| w6-l2 | Land and McCann 1971; Hubel and Wiesel status "replicated" | not checked | Not checked against any paper | - | unconfirmed |
| w6-l2 | SEP colour entry link | "not link-checked" | Loads (HTTP 200); first published 1997, last revised Aug 2024 | WebFetch and curl of https://plato.stanford.edu/entries/color/ | confirmed |
| w6-l3 | Segall et al. 1963: societies tested | "several societies" | 15 societies; two types of intersociety difference; learned habits of perceptual inference. Western-more-susceptible detail not in abstract | Europe PMC abstract of DOI 10.1126/science.139.3556.769 | corrected; Western detail unconfirmed |
| w6-l3 | Ernst and Banks 2002 | small sample, replicated | Maximum-likelihood integrator matches human behaviour; sample size and replications not confirmed | Europe PMC abstract | confirmed (claim); sample unconfirmed |
| w6-l3 | Lafer-Sousa 2015 dress survey | "large online survey" | N = 1,401; white/gold more common in older people and women; some switch on re-test; three stable percepts; flipped with illumination cues. Follow-up replications not checked | Europe PMC abstract of DOI 10.1016/j.cub.2015.04.053 | corrected; replication unconfirmed |
| w7-l1 | About a third notice own name in unattended channel (Moray 1959) | "not cited here" | 33% (Moray 1959), 34.6% (Wood and Cowan 1995); Conway et al. 2001 link to working memory | Web search summaries of Conway et al. 2001 (S) | confirmed (S) |
| w7-l1 | McGurk and MacDonald 1976 sample and status | status source "not checked" | Abstract unavailable; unchanged | - | unconfirmed |
| w7-l1 | Kujawa and Liberman 2009: synapse loss | "a large share" | Abstract: afferent terminal loss and delayed nerve degeneration despite recovered thresholds; secondary descriptions give more than 50% (up to about 50%+) in 16-week CBA/CaJ mice, 2 h at 100 dB | Europe PMC abstract; search summaries (S) | confirmed; numbers (S) |
| w7-l1 | Hearing range 20 Hz to 20 kHz; Shepard 1964 | not checked | Not checked | - | unconfirmed |
| w7-l2 | Botvinick and Cohen 1998 sample | "about ten, not verified" | Ten participants, nine-item questionnaire | Search summary quoting the paper methods (S) | confirmed (S) |
| w7-l2 | Ehrsson 2004 premotor cortex tracks ownership | mixed; meta-analyses "not checked" | Premotor finding confirmed in abstract; later-meta-analysis claim not confirmed (Grivaz 2017 does implicate ventral premotor) | Europe PMC abstract; search summary (S) | confirmed (claim); status unconfirmed |
| w7-l2 | Olausson 2002 CT fibres | "case study ... plus healthy controls" | One patient lacking large myelinated afferents; faint pleasant sensation; insula activated, not S1/S2 | Europe PMC abstract | corrected |
| w7-l2 | Ramachandran 1996 mirror box series | "small series" | Ten patients; 6 felt phantom movement; 5 had painful clenching spasms, 4 relieved with mirror | Europe PMC abstract | corrected |
| w7-l2 | Mirror therapy RCTs "mixed" | unchecked | 2016 systematic review: evidence insufficient for first-line use; other pooled analyses report benefit with low certainty | Search summaries of PubMed 27256539 and others (S) | confirmed (S) |
| w7-l2 | Lenggenhager 2007 finding; RHI replication status | not checked | Finding confirmed in abstract; replication unchecked (replication-status.json lists RHI as replicated) | Europe PMC abstract | confirmed (claim); status unconfirmed |
| w7-l3 | Wager 2013 NPS accuracy and samples | "above 90%"; "did not respond to social pain or placebo" | 4 studies, 114 participants; 94%/93% sens-spec for heat vs warmth; 85%/73% physical vs social pain; reduced by remifentanil. Placebo was not tested | Europe PMC abstract of DOI 10.1056/NEJMoa1204471 | corrected |
| w7-l3 | Placebo and NPS | claimed no response in original tests | Zunhammer 2018: 603 people, 20 studies, pain-rating effect g = -0.66, very small NPS effect | Search summary (S) | corrected (S) |
| w7-l3 | Eisenberger 2003 sample | "13 participants" | 13 UCLA undergraduates (press summary); abstract says ACC; later Cyberball meta-analyses question dorsal ACC | Search summaries (S) | confirmed (S) |
| w7-l3 | Woo 2014 | "two studies" | N = 60 plus N = 91 resting-state; 92% and 80% accuracy; cross-classification at chance | Europe PMC abstract | corrected |
| w7-l3 | Cochrane placebo review size | "over 200 trials" | 234 trials (202 with data); binary RR 0.93; continuous SMD -0.23; pain -0.28; only 16 low risk of bias | Europe PMC abstract | corrected |
| w7-l3 | Cox 2006 SCN9A | "several families in Pakistan" | Three consanguineous families, northern Pakistan; three nonsense mutations | Europe PMC abstract | confirmed |
| w7-l3 | Wager 2004 DOI | 10.1126/science.1093577, unverified | 10.1126/science.1093065; two fMRI experiments | Europe PMC title search | corrected |
| w7-l3 | Melzack and Wall 1965; endogenous opioids in placebo | status from general literature | Abstract unavailable; not checked | - | unconfirmed |
| w8-l1 | Aserinsky and Kleitman 1953 sample | "small group, including children" | Twenty normal adult subjects across series; children not confirmed (dropped) | Search summary of paper (S) | corrected (S) |
| w8-l1 | Sleep spindle frequency | 12-15 Hz approximate | 11-16 Hz (AASM table) | Search summary of StatPearls (S) | corrected (S) |
| w8-l1 | Cycle length about 90 minutes; 4 to 6 cycles | textbook | About 90 min; 4 to 6 (another entry says 4 to 5) | Search summary of StatPearls (S) | confirmed (S) |
| w8-l1 | Alpha waves 8-12 Hz; Hobson 1977 "disputed" status | not checked | Not confirmed | - | unconfirmed |
| w8-l2 | Van Dongen 2003 sample | "48, my recollection" | n = 48 healthy adults aged 21-38; 6 h or less gave deficits equal to up to 2 nights of total deprivation | Europe PMC abstract | confirmed |
| w8-l2 | Lim and Dinges 2010 | "large deficits in simple attention" | 70 articles, 147 tests; lapses g = -0.776; reasoning accuracy g = -0.125 ns | Europe PMC abstract | corrected |
| w8-l2 | Cappuccio 2010 sample | "about 1.3 million" | 1,382,999 participants, 16 studies, 27 samples, 112,566 deaths; RR 1.12 and 1.30 | Europe PMC abstract | corrected |
| w8-l2 | Xie 2013 | interstitial space about 60% | 60% increase; faster beta-amyloid clearance in mice | Europe PMC abstract | confirmed |
| w8-l2 | Glymphatic status "disputed" | unchecked | Miao 2024: clearance reduced about 30% in sleep, 50% anaesthesia; critique of that paper exists | Search summary (S) | confirmed (S) |
| w8-l2 | Watson 2015 "7 or more hours"; Hirshkowitz 2015 | unchecked | 7+ h (AASM/SRS); NSF 18-member panel, 7-9 h adults, 7-8 older adults | Search summary (S); Europe PMC abstract | confirmed |
| w8-l2 | Why We Sleep critique | general wording | Specific claims, grounds and Walker concessions written in; Neuron duplication retraction noted | Guzey page and Walker reply (read via summarising fetch); Retraction Watch page | corrected |
| w8-l2 | Memory-sleep effect "real but not always large"; SHY, Diekelmann, Rasch statuses | unchecked | Not checked | - | unconfirmed |
| w8-l3 | Czeisler 1999 period and sample | "24 adults, my recollection" | 24.18 h in young and older; N = 24 (secondary) | Europe PMC abstract; search summary (S) | confirmed (S for N) |
| w8-l3 | Wright 2013 sample and shift | "8 people; about 2 hours" | 8 participants; about 2 hours earlier | Full text via PMC author manuscript | confirmed |
| w8-l3 | Chang 2015 | "12 adults crossover" | 12 adults, randomised crossover, 5 evenings each; melatonin suppression 55%; DLMO 1.5 h later; latency +10 min | PMC full text | confirmed |
| w8-l3 | Jones 2019 loci | "hundreds of loci" | 351 loci (up from 24); 697,828 participants | Europe PMC abstract | corrected |
| w8-l3 | Dunster 2018 | "34 minutes, grades modestly" | Start 7:50 to 8:45; median sleep +34 min; median grades +4.5%; attendance better; two schools, pre/post | Open-access full text | confirmed |
| w8-l3 | Roenneberg 2012 sample | "large sample" | Number not in abstract; later paper says over 65,000 | Search summary (S) | unconfirmed |
| w8-l3 | Wolfson and Carskadon 1998 DOI | not confirmed, verified false | DOI 10.2307/1132351; 3,120 students, 4 Rhode Island schools | Europe PMC title search | corrected |
| w8-l3 | Konopka and Benzer 1971; Hattar 2002; 2017 Nobel; school start-time consistency | not checked | Not checked | - | unconfirmed |
| w9-l1 | Dickerson and Kemeny 2004 size | "about 200 (208 per recollection)" | 208 laboratory studies | Europe PMC abstract | confirmed |
| w9-l1 | Sapolsky 2000 four actions | listed | Permissive, stimulatory, suppressive, preparative | Europe PMC abstract | confirmed |
| w9-l1 | Kosfeld 2005 design and sample | "128 men, double-blind (recollection)" | Trust game with intranasal oxytocin confirmed; 128 men and double-blind not confirmed | Europe PMC abstract | unconfirmed |
| w9-l1 | Carney 2010 sample | "42, recollection" | 42 participants (secondary) | Wikipedia and search summary (S) | confirmed (S) |
| w9-l1 | Ranehill 2015 sample and preregistration | "200 participants, preregistered" | N = 200; no effect on testosterone (p=.162), cortisol, risk; effect on felt power; preregistration not found | Search summary (S) | corrected (S) |
| w9-l1 | Simmons and Simonsohn p-curve | "no evidential value for hormonal claims" | P-curve of the 33 studies cited by Carney et al. 2015: consistent with zero true effect; disputed by Cuddy et al. | Search summary (S) | corrected (S) |
| w9-l1 | Carney statement that she no longer believes effects are real | stated | 2016 statement on Berkeley site | Search summary and Wikipedia (S) | confirmed (S) |
| w9-l1 | Nave 2015 conclusion | "little reliable support" | Not robustly supported; plasma oxytocin measurement flawed | Search summary (S) | confirmed (S) |
| w9-l1 | Selye 1936; McEwen 1998; tend-and-befriend; testosterone review; Stanford lectures on stress | not checked | Not checked; Stanford 2010 list has no stress lecture, link replaced | Course list | unconfirmed |
| w9-l2 | Cohen 1991 | "394 volunteers" | 394 plus 26 saline; infection 74-90%, colds 27-47% | Europe PMC abstract | confirmed |
| w9-l2 | Kivimaki 2012 | "13 cohorts, about 197,000, 23%" | 13 cohorts, 197,473, 2,358 events, HR 1.23 (1.10-1.37) | Europe PMC abstract | confirmed |
| w9-l2 | Felitti 1998 | "about 9,500" | 9,508 of 13,494 (70.5%) | Europe PMC abstract | confirmed |
| w9-l2 | Segerstrom and Miller 2004 | "about 300" | more than 300 articles | Europe PMC abstract | corrected |
| w9-l2 | Crum 2013 outcomes | "cortisol and attention responses" | Moderate cortisol reactivity and desire for feedback | Europe PMC abstract | corrected |
| w9-l2 | Keller 2012 | "about 29,000, DOI not confirmed" | n = 28,753; HR 1.43; DOI 10.1037/a0026743 | Europe PMC abstract | corrected |
| w9-l2 | Seery 2010 | "survey sample" | Multiyear longitudinal national sample; U-shape | Europe PMC abstract | corrected |
| w9-l2 | Whitehall II, Holmes-Rahe, Cohen 2012, Bonanno, mindset replication status | not checked | Not checked | - | unconfirmed |
| w9-l3 | Buss 1989 | "over 10,000 in 37 cultures" | 10,047 in 37 samples, 33 countries | Search summary of abstract (S) | corrected (S) |
| w9-l3 | Walter 2020 | "about 14,000"; "small-to-moderate"; kindness ranked highest | N = 14,399, 45 countries; robust sex differences; pathogen prevalence and gender equality did not robustly predict. Size and kindness claims not confirmed | Europe PMC abstract | corrected; extras unconfirmed |
| w9-l3 | Eastwick and Finkel 2008 | "163 by recollection" | 163 undergraduates (APA summary); stated sex differences but not in real-partner interest | Search summary (S); Europe PMC abstract | confirmed (S) |
| w9-l3 | Jones 2018 ovulatory shift | "large preregistered study" | N = 584, largest longitudinal; preregistration not stated | Europe PMC abstract | corrected |
| w9-l3 | Dunbar number | "wide uncertainty" | Lindenfors: 69-109 and 16-42, CIs 4-520 and 2-336 | Europe PMC abstract | confirmed |
| w9-l3 | Cosmides 1989, Gould and Lewontin, Eagly and Wood, Hyde, Confer statuses | not checked | Not checked | - | unconfirmed |
| w10-l1 | Polderman 2015 | "2,748 pubs, about 14.5 million pairs" | 17,804 traits, 14,558,903 pairs, 49%, 69% additive | Europe PMC abstract | confirmed |
| w10-l1 | Bouchard 1990 sample | "I recall 56 MZA pairs" | More than 100 sets of twins or triplets; about 70% of IQ variance genetic | Europe PMC abstract | corrected |
| w10-l1 | Turkheimer 2003 DOI and finding | DOI not confirmed | DOI 10.1046/j.0956-7976.2003.psci_1475.x; poor families 60% shared environment, genes near 0 | Europe PMC title search and abstract | corrected |
| w10-l1 | Replications of SES-heritability; zygosity-misclassification claim; three laws | not checked | Not checked | - | unconfirmed |
| w10-l2 | Caspi 2003 sample | "about 850" | 847 (later review); abstract has no number | Search summary (S) | confirmed (S) |
| w10-l2 | Risch 2009 | "14 studies" | 14 studies, 14,250 participants, interaction OR 1.01 | Europe PMC abstract | confirmed |
| w10-l2 | Border 2019 | "18 genes (recollection)" | 18 genes; Ns 62,138-443,264; preregistered; null | Europe PMC abstract | confirmed |
| w10-l2 | Chabris 2012 | "probably false positives" | 12 variants, 3 samples (5,571; 1,759; 2,441), 1 of 32 tests significant | Europe PMC abstract | confirmed |
| w10-l2 | Duncan and Keller 2011 | DOI not confirmed | DOI 10.1176/appi.ajp.2011.11020191; 103 studies, 96% vs 27% | Europe PMC title search | corrected |
| w10-l2 | Wray 2018 | "135,000 cases, 345,000 controls, 44 loci" | 135,458; 344,901; 44 | Europe PMC abstract | confirmed |
| w10-l2 | Lee 2018 / PGS variance | "10% or more" | 1.1 million; 1,271 SNPs; 11-13% (EA), 7-10% (cognition) | Europe PMC abstract | corrected |
| w10-l2 | Okbay 2022 / Howe 2022 / Kong 2018 | "3 million"; sibship; nurture | ~3M, 3,952 SNPs, 12-16%; 178,086 siblings; 21,637 probands, 29.9% | Europe PMC abstracts | confirmed |
| w10-l2 | Sirugo 2019 "78%" | "around 78% in the 2019 count" | 78% of GWAS participants (2018); by study 52% European, 21% Asian | Search summary of Penn Today article and paper (S) | confirmed (S) |
| w10-l2 | Height PGS explains more than EA; Martin 2019; Manolio; Zuk | not checked | Zuk and Martin abstracts consistent; height claim unconfirmed | Europe PMC abstracts | confirmed (Zuk, Martin); height unconfirmed |
| w10-l3 | Harden 2021 and Plomin 2018 books | verified: false | Both exist (Princeton UP 2021; Allen Lane and MIT Press 2018) | Open Library API | confirmed |
| w10-l3 | Epigenetics rat and human claims; Kong replications | not checked | Not checked | - | unconfirmed |

## Counts

90 rows: 43 confirmed, 31 corrected, 16 still unconfirmed (several unconfirmed rows bundle multiple unchecked textbook-level claims).

## Disagreements with replication/replication-status.json (file not edited)

- power-posing: the file says "larger preregistered tests". I read Ranehill et al. 2015 only through secondary summaries (N = 200, no effect on testosterone, cortisol or risk, effect on felt power) and could not confirm that it was preregistered. The lesson now omits the word. The file's other point (original author no longer endorses it) is confirmed from secondary summaries of Carney's 2016 statement. Note also that the p-curve dispute (Simmons and Simonsohn versus Cuddy et al.) is about the felt-power effect, which the file calls contested.
- trier-stress-cortisol: the file says it could not confirm a specific meta-analysis. Dickerson and Kemeny 2004 (208 laboratory studies) confirms it, with the nuance that uncontrollable plus social-evaluative tasks give the largest responses and cortisol does not respond to every stressor.
- cross-cultural-mate-preferences: the file says the 45-country replication confirmed the differences "though smaller". The abstract of Walter et al. 2020 (N = 14,399) says support for the sex differences "remains robust" and that pathogen prevalence and gender equality did not robustly predict differences; I could not confirm "smaller".
- oxytocin-trust: the file says "larger preregistered tests found nothing". I only confirmed Nave et al.'s conclusion (not robustly supported) from a search summary, not the preregistered tests themselves.
- cyberball-ostracism: consistent for the behavioural effect (distress). The lesson's neural claim (dorsal ACC = pain overlap) is separately disputed; a 2017 Cyberball meta-analysis cited in a review found the dACC not reliably engaged (search summary only). The file's "120 studies" was not checked.
- rubber-hand-illusion, twin-heritability, candidate-gene-5httlpr, education-gwas-polygenic, menstrual-cycle-mate-preference, sleep-memory-consolidation: consistent with what I read (Polderman 2015 abstract gives 49% heritability across traits; Risch 2009 and Border 2019 abstracts confirm the null; Jones 2018 N = 584 null).
- Not in the file but used in lessons: glymphatic clearance (contested, Miao 2024 versus Xie 2013), Muller-Lyer cross-cultural findings, McGurk effect, SCN9A pain insensitivity, Why We Sleep.

## Specific tasks

- w8-l2 Why We Sleep: core idea 8 now lists the disputed claims, Guzey's grounds and Walker's replies (concessions on the WHO attribution, impossible percentages, the omitted 5-hour injury group, the cancer claim, the depression response rate, fatal familial insomnia being inconclusive; disputes on mortality and drowsy driving). Guzey's page was read via a summarising fetch tool, not directly, and its last few paragraphs were not read, so specific figures there should be re-checked before quoting. Retraction Watch confirms Neuron retracted Walker's 2019 essay for duplication of his 2018 Lancet piece; Guzey's page says "at the request of the author", which differs from the notice's duplication wording, so the lesson uses the duplication reason. I did not read the Berkeley statement directly (taken from Guzey's page).
- w6-l2 SEP colour link: loads, first published 1997, last revised 9 Aug 2024.
- w6-l1 single-photon mention: resolved. It is Tinsley et al. 2016, Nature Communications, DOI 10.1038/ncomms12172 (abstract read); added as a key study with its own source entry.

## sources-b.json

- Now verified: wager2004 (DOI corrected to 10.1126/science.1093065), wolfson1998 (10.2307/1132351), keller2012 (10.1037/a0026743), turkheimer2003 (10.1046/j.0956-7976.2003.psci_1475.x), duncan2011 (10.1176/appi.ajp.2011.11020191), green1966, walker2017, harden2021, plomin2018b (books via Open Library).
- Still verified: false: tooby1992. The book The Adapted Mind (OUP 1992) exists at Open Library, but the chapter title was not independently confirmed.
- Added: tinsley2016, curcio1990, zunhammer2018, miao2024, conway2001, walker2019response, retractionwatch2020 and 15 specific lecture entries. Removed the whole-course entries mit-ocw-9-01 and sapolsky-hbb (no longer cited). The lessons arrays were rebuilt from each lesson's Sources line.
- open_access: set true where Europe PMC reports open access or a PMC copy (63 entries); 5 books set false; the rest left null.

## Go deeper lectures (all page titles or YouTube titles confirmed; none were watched)

- w6-l1: MIT 9.00SC Vision I. w6-l2: 9.00SC Vision I and II. w6-l3: Open Yale PSYC 110 guest lecture Brain and Perception.
- w7-l1: MIT 9.13 Lecture 15 Hearing and Speech. w7-l2 and w7-l3: no free lecture found in /library/courses/ (stated plainly).
- w8-l1 and w8-l2: Open Yale PSYC 110 Lecture 17 (sleep and dreams). w8-l3: none found; Crash Course #9 mentioned as general sleep only.
- w9-l1: MIT 9.00SC Stress or Sapolsky lecture 12 Endocrinology (the earlier claim of dedicated Sapolsky stress lectures was wrong). w9-l2: 9.00SC Stress. w9-l3: Sapolsky lectures 2 and 3.
- w10-l1: Sapolsky lectures 6 and 7. w10-l2: none found for GWAS. w10-l3: MIT 9.13 Lecture 10 (fit by title only).

## Quiz and flashcard fixes

- w6-l1 quiz 2 option A explanation (computed d-prime). w7-l2 quiz 4 option B and w7-l3 quiz 4 option B reworded to match the evidence. w8-l1 spindle flashcard (11-16 Hz). Glossary-b glymphatic and power posing entries corrected.

## Could not do

- No PDF reader was available, so the following were checked only by abstract or secondary summary: Botvinick and Cohen, Kosfeld (sample size and double-blind unconfirmed), Buss, Eastwick, Hubel and Wiesel (cell count unconfirmed), Kujawa and Liberman numbers, Ranehill (preregistration unconfirmed), Simmons and Simonsohn.
- Not checked at all: Land and McCann, Shepard, Melzack and Wall, Selye, McEwen, Taylor, Eisenegger, Holmes and Rahe, Marmot, Cohen 2012, Bonanno, Cosmides, Gould and Lewontin, Eagly and Wood, Hyde, Konopka and Benzer, Hattar, and replication claims for Tononi, Diekelmann, Rasch, Hobson 1977 and Lenggenhager. Textbook figures such as alpha 8-12 Hz and the 20 Hz to 20 kHz hearing range were left as written.
- Crossref and OpenAlex were not used.
