# FORRT Replications and Reversals (and the FLoRA atlas)

URLs read:
- https://forrt.org/reversals/ (full page text, 585 effect rows; the page header says 584 effects: 203 replicated, 205 mixed, 154 not replicated, 7 reversed, 15 no status; the project concluded in 2023 and the rows were crowd-sourced and not consistently validated, which the page itself warns about)
- https://forrt.org/flora-replication-atlas/doi/<original-doi>/ (FLoRA, the FORRT Library of Replication Attempts, one page per original DOI; read for all 134 original DOIs in `replication-status.json`)

What I took from it: for each entry the row's status label, the original sample size, the named critiques/replications with their sample sizes, and the original and replication effect sizes. FLoRA pages give a count of recorded replications and an outcome per replication (successful, mixed, failed) with the sentence of the abstract or coding note it was read from.

How it was used: FORRT/FLoRA rows are a secondary source (a curated database). Where the row quoted a number I used it and marked `evidence_url` as the FORRT page or the FLoRA page. Where the database and a primary abstract disagreed I preferred the primary abstract and said so in `evidence_note`.

## Rows read (effect: FORRT status; key numbers)
- Elderly priming: not replicated. Original n=30+30; Doyen 2012 n=120 (d about 0.10), Pashler 2011 n=66, Lakens 2017 meta-analysis.
- Hostility priming (Srull & Wyer 1979): not replicated. Originals n=96+96; McCarthy 2018 n=7,373 (mean d -0.08); McCarthy 2021 n=1,402 close, 1,641 conceptual (d 0.06).
- Intelligence/professor priming: not replicated. O'Donnell 2018 RRR.
- Money priming (Caruso 2013): not replicated. Rohrer 2015 n=136; Lodder 2019 meta-analysis k=246 (47 preregistered experiments, g 0.01 to 0.11).
- Flag priming (Carter 2011): not replicated. Many Labs 1 n=6,344, d around 0.
- Physical warmth (Williams & Bargh 2008): not replicated. Original n=41 and 53; Lynott 2014 n=861; Chabris 2018 r = -.03 and .02.
- Macbeth effect: mixed. Original n=60, 27, 32, 45 (g 0.33 to 0.75); Siev 2018 meta-analysis n=1,746, g = 0.17 [0.04, 0.31].
- Moral priming (cleanliness, Schnall 2008): not replicated. Original n=40, 44; Johnson 2014 n=208 and 126.
- Moral priming (Mazar 2008): not replicated; Verschuere 2018 n=5,786 (replication of Experiment 1).
- Honesty signing (Shu 2012): not replicated/retracted. Original Study 3 n=13,488.
- Power pose: not replicated. Original n=42; Ranehill 2015 n=200; Garrison 2016 n=305; Metzler & Grezes 2019 n=82; Ronay 2017 n=108.
- Facial feedback: mixed. Original n=92 and 83 (d 0.82); Wagenmakers 2016 n=1,894; Coles 2022 n=3,878.
- Ego depletion: not replicated. Original n=67; Hagger 2016 and Vohs 2021 n=3,531.
- Stereotype threat on girls' maths (Spencer 1999): mixed. Original n=30 women (d about -0.7); Flore & Wicherts 2015 g -0.22, corrected -0.07; Flore 2018 n=2,064 d -0.05; Agnoli 2021 n=164+164 null.
- Stereotype threat Asian women (Shih 1999): mixed; Gibson 2014 n=127 and Moon & Roeder 2014 n=139 did not replicate.
- Marshmallow test: mixed. Original n=92; Shoda 1990 n=185; Watts 2018 n=918.
- Stanford prison experiment: status NA. n=24; Le Texier 2019 archival analysis.
- Milgram: mixed. n=40 baseline (740 across conditions); Burger 2011 n=62 transcripts; Dolinski 2017 n=80; Blass 1999 average compliance 63%.
- Asch: replicated. n=123; Bond & Smith 1996 k=137, d = .92 [.89-.96], 25% incorrect; critics note textbooks exaggerate conformity.
- Hungry judges: status NA. 8 judges, about 1,100 rulings; Weinshall-Margel 2011 n=227 decisions; critics: order of cases not random.
- Anchoring: replicated (classic numeric); incidental anchoring (Critcher & Gilovich 2008): not replicated (Many Labs 2).
- Reference framing (Kahneman & Tversky 1979): replicated. Ruggeri 2020 n=4,098 log OR -1.570 vs -2.485.
- Loss aversion: mixed. Brown 2021 n=607 estimates, lambda 1.955 [1.824, 2.104]; Walasek 2018 lambda 1.31.
- Endowment effect: replicated (rows: Carmon & Ariely 2000, Shogren 1994 ratio 1.05 by trial 5).
- Choice overload: mixed (duelling meta-analyses). Scheibehenne 2010 50 experiments N=5,036 d = .02; Chernev 2015 99 observations N=7,202.
- Conjunction fallacy: mixed. Chandrashekar 2021 n=1,026 d 0.49 to -0.17.
- Dunning-Kruger: replicated (pattern) with artefact critiques; Gignac 2020 n=929.
- Hindsight bias: replicated; Chen 2021 n=608 d 0.05 to 0.32 (but FLoRA lists the paper's Study 1 N=890 d=0.60).
- Decoy effect: replicated; Heath & Chatterjee 1995 k=92.
- Spacing effect: replicated; Cepeda 2006 184 articles d = 0.567; Janiszewski 2003 97 studies.
- Loftus & Palmer 1974: not replicated for the verb effect; Winter & Marmolejo 2001 n=60, Goldschmied 2016 n=115 and 112, Raghunath 2021 n=155, Salovich 2020 n=145.
- Stroop: replicated.
- Brain training (Jaeggi 2008): mixed. n=70; Melby-Lervag 2016.
- Mozart effect: Pietschnig meta-analysis found no specific Mozart advantage.
- Pen vs laptop notes: mixed. Original n=65, 149, 109; Urry 2021.
- Bilingual executive-control advantage: mixed.
- Growth mindset: mixed. Blackwell 2007 n=373 and 99; Foliano 2019 n=4,584; Sisk 2018.
- Red and attraction (Elliot & Niesta 2008): mixed. n=42, d = 1.11 in Experiment 1; Peperkoorn 2016 n=830 (d -0.12 to near 0); Pazda 2021 n=116/230/230 (d 0.16 to 0.75).
- Red impairs cognitive performance (Elliot 2007): mixed. 6 experiments N=282, d -0.51 to -1.14; Gnambs 2020 meta-analysis 67 effects d = -0.06 to -0.04.
- Oxytocin on trust (Kosfeld 2005): not replicated. n=128; Declerck 2020 n=677 beta -0.136; Lane 2015 n=95 and 61.
- Mortality salience: not replicated. Original n=58; Burke 2010 k=277 d = .82; Many Labs 4 n=2,281 g 0.03 to 0.06; Saetrevik 2019; Rodriguez-Ferreiro 2019 d = 0.09 vs 1.13.
- Cognitive dissonance, induced compliance: mixed. Croyle & Cooper 1983 n=30+30 d = 2.40; Kenworthy 2011 d = 0.81 (31 studies); Kim 2014 r = .22; Vaidis 2024 39 labs n=4,898 (high vs low choice d = 0.017; counter-attitudinal vs neutral d = 0.31).
- Door-in-the-face: replicated. Cialdini 1975 n=72 OR 2.36; Genschow 2021 n=391 OR 2.08.
- Fake barn intuitions (experimental philosophy): not replicated. Original n=234 (85 analysed) r -.32; Bergenholtz 2021 n=348 null.
- Stakes effect on knowledge attributions (experimental philosophy): mixed. May 2010 n=241; Sripada & Stanley 2012 n=300, d 0.34, 0.36 and 0.03 across vignettes.
- Sleep-assisted learning (hypnopaedia): mixed. Leshan 1942 n=40; Arzi 2012 (n=55; sleepers learned tone-odour associations, d about 1.39 for sniff volume), Wood 1992 n=31.
- Critical period hypothesis: not replicated per FORRT row for Hartshorne 2018 (approx. 670,000), but FLoRA lists a partial replication (Seol 2005, mixed).
