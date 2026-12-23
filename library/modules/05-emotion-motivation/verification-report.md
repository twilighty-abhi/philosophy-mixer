# Verification report: module 5 (emotion and motivation)

Checked against sources actually read (Europe PMC abstracts, Semantic Scholar and Crossref abstracts, open-access full texts, publisher and university pages, web search summaries). Rows resting on a secondary source are marked in the last column. Counts: 50 confirmed, 17 corrected, 21 still unconfirmed (88 rows).

## Disagreements with library/replication/replication-status.json (file not edited)

- Dutton & Aron bridge study: lesson said "mixed / not tested"; the file says "failed" (evidence read: Kenrick, Cialdini & Linder 1979, four failures to replicate). Lesson now follows the file but notes those four studies used other fear-producing settings, not the bridge itself, and that no modern direct replication was found. Suggest the file's summary say "four 1979 failures in related settings".
- Two-factor theory of emotion: lesson said "failed or disputed"; the file says "mixed" with evidence_read false. Lesson now says "mixed (unconfirmed)". I read the Schachter and Singer paper in full (the paper's own tables show modest results), but Reisenzein (1983) has no retrievable abstract, so neither status is source-confirmed.
- Basic emotions and universal faces: lesson called Ekman & Friesen 1971 "mixed"; file says "disputed". Lesson now follows the file. The file notes the original Ekman studies were not re-read; I did not read them either (sample sizes come from secondary sources).
- No disagreement on: ego depletion (failed; Hagger 2016 and Vohs 2021 figures match), facial feedback (Strack failed, overall mixed; 17 labs and 1,894 participants confirmed), marshmallow test (mixed; Watts n=918, Mischel n=92, Shoda 185 all match), overjustification (replicated, with the dispute claim unread), implementation intentions (replicated; d = .65 from 94 tests confirmed), glucose and willpower (failed), reappraisal (replicated, Wang 2021 now cited), dopamine prediction error (replicated; the file's evidence is a human neuroimaging meta-analysis, conceptual support for the monkey work).
- Not in the file or not mentioned: grit, growth mindset (not mentioned in any lesson), the amygdala and fear claims (checked against SM, Feinstein 2011 and 2013, LeDoux and Pine 2016), dopamine as "pleasure chemical" (checked against Berridge abstracts), habits 21 and 66 days (checked against the UCL blog, Surrey interview and the Lally abstract).

## Sources changes (sources.json)

- Added 23 entries: kenrick1979, szczucka2012, darwin1872, panksepp1998, adolphs2005, feinstein2013, wyvell2000, wang2021, grinspoon2020, hull1943, cannon1932, harlow1950, bridgman2019, shoda1990, gailliot2007, vadillo2016, manylabs3-ego2018, baumeister2011book, ucl-habit-21days, yale-psyc110-l11, mit-9-00sc-l15, yale-phil181-l11, crashcourse-psych17. Removed the two course-listing and playlist entries (yale-psyc110, sapolsky-lectures), now unused. Total 99. Each entry has a note field saying what was and was not read.
- The three `verified: false` sources: deci2017book is now true (Guilford page loaded; ISBNs recorded); sdt-site is now true (page loaded); berridge-lab is set true on the strength of a search-result listing with a corrected URL (https://sites.lsa.umich.edu/berridge-lab/research-overview/neuroscience-of-linking-and-wanting/), but automated fetches of both the old and new URL return HTTP 403, so its content was not opened.
- open_access set to true for 17 papers that Europe PMC lists with a free PubMed Central copy or isOpenAccess = Y (barrett2019, cowen2017, jack2012, sauter2010, gendron2014, barrett2017, lindquist2012, barrett2007, feinstein2011, berridge2016, berridge2015, salamone2012, hamid2016, vohs2021, watts2018, kidd2013, gardner2012). Note that many of these are author manuscripts in PMC (Europe PMC's isOpenAccess flag is N for most) so the licence is not an open licence.
- Fixed titles of strack1988 and lepper1973 to include the subtitles; lessons arrays rebuilt from each lesson's Sources line.

## "Go deeper" lecture links

- w1-l1: MIT 9.00SC lecture 15 (page read; covers the three classic theories).
- w1-l2: Open Yale PSYC 110 lecture 11 (page read; Ekman and facial expressions; 2007) plus Barrett's TED talk for the other side.
- w1-l3: Barrett TED kept; plainly states no free lecture on appraisal or constructed emotion was found.
- w2-l1: MIT 9.00SC lecture 15 (brain basis of emotion, fear conditioning, amygdala keywords). Sapolsky link removed (video link never opened by the course library).
- w2-l2, w2-l3, w3-l1, w3-l2, w4-l2, w4-l3: no free lecture found; stated plainly (w2-l3 offers the Harvard Health article as optional reading, w2-l2 offers the Berridge lab page).
- w3-l3: MIT 9.00SC lecture 15 (facial feedback keyword; predates the replications, flagged).
- w4-l1: Crash Course Psychology 17 (page names "four theories of motivation" but not which; video not confirmed from page text).
- w5-l1, w5-l2, w5-l3: Open Yale PHIL 181 lecture 11 (page read; covers Mischel's marshmallow work and self-regulation strategies; about 2011, predates the large replications).
- Open Yale PSYC 110 lecture 12 was read and does not cover regulation, so it was not used. Course-library note: the URL pattern oyc.yale.edu/psychology/psyc-110/lecture-N works.

## Things I could not do

- Reisenzein 1983, Russell 1980, Kashdan 2015, Moors 2013, Gross 1998 and 2015, Ryan & Deci 2000, Locke & Latham 2002, Bandura 1977, Torre & Lieberman 2018, Olds & Milner 1954: no abstract available in Europe PMC or Semantic Scholar, so their descriptions and any statuses resting on them stay flagged.
- Sample sizes still unconfirmed: Olds & Milner, Russell, Sauter, Gross & John (five studies), Tay and Diener effect sizes, Deci 1971 (24 students only from a student review).
- Ekman & Friesen 1971, Strack 1988 original (n=92), Mischel 1972 (n=92) and Shoda 1990 (185) rest on secondary sources or the replication file's FORRT-based rows.
- Crossref and OpenAlex were used sparingly (five Crossref calls). No git, no installs. Full texts were parsed from PDFs with a small local script because no PDF tool was installed.

## Table of items checked

| Lesson | Claim | Old value | Confirmed value | Where confirmed | Outcome | Secondary source? |
|---|---|---|---|---|---|---|
| w1-l1 | Schachter & Singer sample | "a little under 200 men (exact figure not re-checked)" | 185 male Minnesota intro-psych students asked, 184 injected, 11 discarded for suspicion plus 5 with no bodily response; analysed cells 22-26 per group (euphoria 25/25/25/26, anger 22/23/23) | Full text of the 1962 paper (PDF at uniba.it): Method and Tables 1-4 | corrected |  |
| w1-l1 | S&S results strength | "mood differences modest, not all predictions held" (unsourced) | Activity index informed 12.72 vs misinformed 22.56 (p=.05), informed vs ignorant ns; anger self-report informed vs ignorant p about .08; placebo vs epinephrine ns | Same full text, Tables 3-4 | confirmed |  |
| w1-l1 | S&S replication status | "failed or disputed" per Reisenzein | "mixed", status not confirmed: Reisenzein abstract not retrievable (Europe PMC, Semantic Scholar, web); matches replication file (evidence_read false) | Europe PMC, Semantic Scholar, web search; replication-status.json | still unconfirmed |  |
| w1-l1 | Reisenzein (1983) concluded key predictions poorly supported | stated as fact | Removed the claim; citation confirmed only | As above | still unconfirmed |  |
| w1-l1 | Dutton & Aron sample | "not re-checked" | Study 1: 85 male bridge visitors aged 18-35 contacted by a male or female interviewer (quoted from original in a critique) | Szczucka 2012 critique, read as PDF | confirmed | secondary |
| w1-l1 | Dutton & Aron replication status | "mixed / not tested at large scale" | "failed or weak": Kenrick, Cialdini & Linder 1979, four failures to replicate in other fear settings; no direct modern replication | replication-status.json (evidence_read true); Kenrick citation confirmed in Crossref | corrected | follows file; Kenrick studies were not bridge replications |
| w1-l2 | Ekman & Friesen 1971 sample | "not re-checked" | 189 Fore adults, 130 children (minimal Western contact) plus 23 adults with more contact; about 80-90% correct vs 33% chance | Student critique and a review table returned by web search; paper not retrieved | confirmed | secondary |
| w1-l2 | Ekman & Friesen status | "mixed" | "disputed" (follows file) | replication-status.json (evidence_read true; original not re-read there either) | corrected |  |
| w1-l2 | Jack 2012: 30 observers; Easterners less distinct, eye-based intensity | 30 observers | 30 Western and Eastern observers; distinct set of movements for Westerners only; dynamic eye activity for intensity | Europe PMC abstract | confirmed |  |
| w1-l2 | Gendron 2014 sample | "not re-checked" | 65 Himba recruited (54 after exclusions, 2 more dropped), 68 US adults | Author-hosted PDF (affective-science.org), Method section | corrected |  |
| w1-l2 | Gendron 2014 "Ekman-aligned researchers argue task/translation" | stated as fact | Rebuttals not read; claim removed, status disputed kept | Not confirmable | still unconfirmed |  |
| w1-l2 | Sauter 2010 findings | six emotions recognised both ways; others not | Confirmed; abstract adds most positive emotions culture-specific. Sample not in abstract | Europe PMC abstract | confirmed |  |
| w1-l2 | Sauter 2010 sample size | not stated | Not in abstract | - | still unconfirmed |  |
| w1-l2 | Barrett 2019 "three problems: reliability, specificity, generalisability" | three problems | Tests the common view against reliability, specificity, generalisability and validity; wording changed in text and flashcard | Europe PMC abstract; search summary of the paper | corrected |  |
| w1-l2 | Cowen & Keltner 2,185 videos, 27 categories | 2,185; 27; "craving" | Confirmed; abstract names amusement, awe, aesthetic appreciation, anxiety (craving removed as not in abstract) | Europe PMC abstract | confirmed |  |
| w1-l2 | Panksepp systems; Darwin 1872 (no source entries) | no source | Both added as book sources (existence confirmed in Open Library); Panksepp content not re-read | Open Library | confirmed |  |
| w1-l3 | Russell 1980 sample and "replicated" status | not re-checked | Still unconfirmed: no abstract in Europe PMC/Semantic Scholar; status carried over | Europe PMC | still unconfirmed |  |
| w1-l3 | Lindquist 2012 findings | little consistent region-emotion mapping | Confirmed; number of studies not in abstract | Europe PMC abstract | confirmed |  |
| w1-l3 | Kashdan 2015 "mostly correlational" | stated | No abstract retrievable; flagged | Europe PMC | still unconfirmed |  |
| w1-l3 | Moors 2013, Barrett 2017, Barrett 2007 descriptions | as written | Barrett 2017 and 2007 abstracts consistent; Moors abstract not retrieved | Europe PMC | confirmed |  |
| w2-l1 | SM impaired fear recognition (Adolphs 1994) | 1 patient | Confirmed (abstract) | Europe PMC abstract | confirmed |  |
| w2-l1 | SM and eyes (follow-up cited without source) | "not fetched" | Adolphs 2005 added: impairment from not fixating eyes; normal when told to look at eyes | Europe PMC abstract | confirmed |  |
| w2-l1 | Feinstein 2011: SM no fear, snakes/spiders, haunted house, 3-month sampling | as written | Confirmed | Europe PMC abstract | confirmed |  |
| w2-l1 | CO2 panic follow-up (unsourced) | "not covered by sources" | Feinstein 2013 added: 35% CO2 evoked fear and panic in three bilateral amygdala-damage patients; misconception text updated | Europe PMC abstract | confirmed |  |
| w2-l1 | "Low road" thalamus-amygdala; novelty/positive-stimuli claims | as written | Not in any abstract read; flagged as general knowledge | - | still unconfirmed |  |
| w2-l1 | LeDoux & Pine two-system view | as written | Confirmed | Europe PMC abstract | confirmed |  |
| w2-l2 | Olds & Milner sample, "replicated" status | not re-checked | No abstract available; sample unconfirmed; "pleasure" interpretation disputed confirmed by Berridge & Kringelbach 2015 abstract | Europe PMC | still unconfirmed |  |
| w2-l2 | Schultz 1997 RPE burst/dip details | as written | Abstract confirms dopamine neurons signal prediction errors; burst-shift and dip details from body/general knowledge, flagged | Europe PMC abstract | confirmed |  |
| w2-l2 | Dopamine depletion leaves liking intact | "wiping out most dopamine" | Up to 99% depletion in accumbens and neostriatum, taste reactivity intact | PubMed abstract via web search (secondary summary) | corrected | secondary |
| w2-l2 | Boosting dopamine raises wanting not liking | unsourced | Wyvell & Berridge 2000 added (amphetamine in accumbens) | Europe PMC abstract | confirmed |  |
| w2-l2 | Hamid 2016 description | minutes = value of work; seconds = prediction error | Minutes: reward rate and vigour; seconds: value function and TD prediction errors | Europe PMC abstract | corrected |  |
| w2-l2 | Opioid hotspots (Berridge & Kringelbach) | opioid circuits | Abstract names only limbic hedonic hot spots; opioid detail flagged unconfirmed; flashcard reworded | Europe PMC abstract | corrected |  |
| w2-l3 | Dopamine detox origin | "general knowledge, not verified" | Popularised by Cameron Sepah (UCSF) in a 2019 guide; CBT-based; he said the title is not literal. Harvard Health article by Grinspoon, 26 Feb 2020 | Harvard Health page read; press snippets via web search for date and venue (August 2019, LinkedIn) | confirmed | secondary for date/venue |
| w2-l3 | Salamone & Correa "not enjoyment of food" | as written | Abstract says not primary food motivation or appetite; "enjoyment" removed; aversive roles added | Europe PMC abstract | corrected |  |
| w2-l3 | Effort-related choice (rats choose easy low rewards) | as written | Not in abstract; flagged as body-of-review claim | - | still unconfirmed |  |
| w2-l3 | Dopamine "pleasure chemical" wrong | as written | Supported by Berridge & Kringelbach 2015 and Berridge & Robinson 2016 abstracts | Europe PMC abstracts; replication-status.json (no matching entry) | confirmed |  |
| w3-l1 | Webb 2012: 306 comparisons; d+ 0.00 / 0.16 / 0.36; distraction 0.27 | as written | All confirmed; concentration -0.26 added | Europe PMC abstract | confirmed |  |
| w3-l1 | Gross & John 2003 sample sizes | not re-checked | Five studies confirmed; sample sizes not in abstract | Europe PMC abstract | still unconfirmed |  |
| w3-l1 | Gross & John findings (reappraisers more positive emotion etc.) | as written | Confirmed | Europe PMC abstract | confirmed |  |
| w3-l1 | Gross 2015 extended model; Gross 1998 definition | as written | No abstract retrieved; flagged | Europe PMC | still unconfirmed |  |
| w3-l2 | Ochsner 2002 sample | "not re-checked" | 15 healthy right-handed women, ages 18-30 | Full text (psychiatry.wisc.edu PDF) | corrected |  |
| w3-l2 | Ochsner findings (prefrontal up, amygdala down) | as written | Confirmed | Europe PMC abstract | confirmed |  |
| w3-l2 | Ochsner "replicated" status | "replicated in many fMRI studies and meta-analyses (not fetched)" | Meta-analyses not read; behavioural replication of reappraisal benefit exists (Wang 2021, n=21,644, 87 countries); brain pattern status unconfirmed | Europe PMC abstract of Wang 2021; replication-status.json | still unconfirmed |  |
| w3-l2 | Lieberman 2007 sample | "not re-checked" | 30 participants (18 female), ages 18-36 | Full text (UCLA Semel PDF) | corrected |  |
| w3-l2 | Lieberman "replicated in several labs" | stated | Rests on Torre & Lieberman 2018, abstract not retrievable | - | still unconfirmed |  |
| w3-l2 | Webb effects (0.36, 0.45, 0.32, -0.04, -0.12) | as written | All confirmed | Europe PMC abstract | confirmed |  |
| w3-l2 | Aldao 2010: 114 studies, 241 effect sizes; ranking of strategies | as written | Confirmed | Europe PMC abstract | confirmed |  |
| w3-l3 | Strack 1988 sample | "not re-checked" | Study 1 n=92 (Study 2 n=83) from FORRT-based row in replication file; paper not read | replication-status.json | confirmed | secondary |
| w3-l3 | Original 0.82 vs RRR 0.03 [-0.11, 0.16]; 17 labs | as written | Confirmed; 1,894 participants analysed added | Europe PMC abstract; RRR PDF (maynoothuniversity repository) | confirmed |  |
| w3-l3 | Camera objection (original author) | "video camera present in some labs" | Camera used to check pen position in the RRR; Noah 2018 success without camera is from the replication file; neither read | RRR PDF; replication-status.json; web search | still unconfirmed |  |
| w3-l3 | Coles 2022: 3,878 participants, 19 countries | as written | Confirmed | Europe PMC abstract | confirmed |  |
| w3-l3 | Bonanno & Burton flexibility components | as written | Confirmed (context sensitivity, repertoire, feedback responsiveness) | Europe PMC abstract | confirmed |  |
| w3-l3 | Facial feedback overall status | Strack "failed"; Coles "mixed" | Consistent with file (overall "mixed") | replication-status.json | confirmed |  |
| w4-l1 | Hull 1943 and Cannon 1932 (no source entries) | "not re-checked; verified false" | Both added as book sources; existence, author, date confirmed in library catalogues | Open Library; web search of catalogue records | confirmed |  |
| w4-l1 | Harlow monkeys manipulation drive (from memory) | from memory | Harlow, Harlow & Meyer 1950 citation confirmed; finding description unconfirmed (no abstract) | Europe PMC | still unconfirmed |  |
| w4-l1 | Maslow pyramid is a later popularisation | "general knowledge, not verified" | Bridgman, Cummings & Ballard 2019 found no pyramid in Maslow's work | Crossref citation; findings from search summaries (full text not read) | confirmed | secondary |
| w4-l1 | Tay & Diener 123 countries; needs largely independent | as written | Confirmed; income control and ordering of results added | Europe PMC abstract | confirmed |  |
| w4-l1 | Tay & Diener effect sizes; Gallup World Poll | "not re-checked" | Not in abstract | - | still unconfirmed |  |
| w4-l2 | Ng 2012: 184 datasets | as written | Confirmed; effect sizes not in abstract | Europe PMC abstract | confirmed |  |
| w4-l2 | Ryan & Deci 2000; "cultural reach" and critics claims | as written | No abstract; flagged | - | still unconfirmed |  |
| w4-l2 | Ryan & Deci 2017 book (verified false) | verified false | Publisher page loaded, ISBNs recorded | Guilford page | confirmed |  |
| w4-l2 | SDT site (verified false) | verified false | Page loaded | selfdeterminationtheory.org/theory/ | confirmed |  |
| w4-l3 | Lepper 1973 sample | "not re-checked" | 69 selected (24 boys, 45 girls); 14 refused; 55 took part; 1 discarded; final 51 (19 boys, 32 girls; 18/18/15 across expected/unexpected/no award); ages 40-64 months; Bing Nursery School | Full text (heartofcharacter.org PDF): Method | corrected |  |
| w4-l3 | Lepper result | not given | Omnibus F(2,48)=3.25, p<.05; contrast F(1,48)=6.19, p<.025 | Same full text | confirmed |  |
| w4-l3 | Deci 1971 sample | "not re-checked" | 24 students (12/12) per a student review; paper not read. Lepper 1973 describes Deci result as marginal and baseline-dependent | Web search summary; Lepper full text | still unconfirmed | secondary |
| w4-l3 | Deci, Koestner & Ryan 1999: 128 studies; d = -0.40/-0.36/-0.28; 0.33 | as written | All confirmed, plus -0.15/-0.17 and 0.31 for interest | Europe PMC abstract | confirmed |  |
| w4-l3 | "Other meta-analyses dispute size" | not fetched | Existence of the debate confirmed (Cerasoli abstract: 9 meta-analyses; Deci abstract reviews four earlier). Rival analyses not read | Europe PMC abstracts | still unconfirmed |  |
| w4-l3 | Cerasoli 2014: 183 samples, N=212,468, rho .21-.45 | as written | Confirmed | Europe PMC abstract | confirmed |  |
| w4-l3 | Locke & Latham 35 years; Bandura sources of efficacy | as written | No abstract; flagged | - | still unconfirmed |  |
| w5-l1 | Wood, Quinn & Kashy habitual share ("around 40 percent, recalled") | recalled ~40%; "student and adult samples" | 35% (Study 1, 70 students) and 43% (Study 2, 209 students); both Texas A&M undergraduates; "between a third and a half" | Full text (author-hosted USC PDF) | corrected |  |
| w5-l1 | Lally 2010: 96 volunteers, 82 analysed, 62 fitted, 39 good, 18-254 days, one missed day | as written | All confirmed | Crossref abstract | confirmed |  |
| w5-l1 | "66 days is the median" | median | Author and UCL describe 66 days as the average time to plateau; 254 was an extrapolation; wording in paper not read. Text corrected | Surrey interview and UCL blog (WebFetch) | corrected | secondary |
| w5-l1 | "complex behaviours take longer" | as written | Not confirmed | - | still unconfirmed |  |
| w5-l1 | 21-day claim | "no solid basis I could confirm" | Traced to Maltz 1960 Psycho-Cybernetics | UCL blog | confirmed | secondary |
| w5-l1 | Wood & Neal 2007 model; Gardner 2012 commentary | as written | Wood & Neal abstract confirmed; Gardner has no abstract | Europe PMC | confirmed |  |
| w5-l2 | Baumeister 1998 samples | "not re-checked" | Exp 1: 67 students (31 men, 36 women); other experiments 84, 39, 30 (mapping to experiments 2-4 not checked) | Full text (faculty.washington.edu PDF) | corrected |  |
| w5-l2 | Hagger 2010: 83 studies, "medium effect" | medium | 83 studies and significant effect confirmed; "medium" comes from Hagger 2016 abstract; abstract also reports glucose findings | Europe PMC abstracts | confirmed |  |
| w5-l2 | Carter 2015 "bias-corrected" | bias-corrected methods | Abstract says focused meta-analytic tests addressing earlier limitations; methods unnamed; wording and quiz changed | Europe PMC abstract | corrected |  |
| w5-l2 | Hagger 2016: 23 labs, N=2,141, d=0.04 [-0.07, 0.15] | as written | Confirmed | Europe PMC abstract; replication-status.json | confirmed |  |
| w5-l2 | Vohs 2021: 36 labs, N=3,531, d=0.06, BF 4:1, exploratory d=0.08 | as written | Confirmed; exploratory Bayes about equal added | Europe PMC abstract; replication-status.json | confirmed |  |
| w5-l2 | Glucose studies (no source entries) | "not fetched; general knowledge" | Gailliot 2007, Vadillo 2016 and Many Labs 3 reanalysis added and read; glucose claim not supported once bias considered | Europe PMC abstracts; replication-status.json | confirmed |  |
| w5-l2 | Baumeister & Tierney Willpower (no source entry) | not re-checked | Added as book (Open Library confirms) | Open Library | confirmed |  |
| w5-l3 | Watts 2018 sample | "~900, recalled" | 918 children (NICHD SECCYD); effects confirmed in abstract (tenth of SD, half the original, down two thirds, 20 s) | Search-result quote from the paper; Europe PMC abstract; replication-status.json (n=918) | corrected |  |
| w5-l3 | Kidd 2013 sample | "28, recalled" | N=28, mean age 4 years 6 months, p<.0005 | Europe PMC abstract | confirmed |  |
| w5-l3 | Gollwitzer & Sheeran effect size and study count | "over 90 studies; d about 0.65 to verify" | 94 independent tests, d = .65 | Semantic Scholar abstract; replication-status.json | confirmed |  |
| w5-l3 | Mischel 1972 sample and finding | "not re-checked" | 3 experiments, 92 children aged 3-5; distraction and "fun thoughts" helped, sad thoughts or reward thoughts shortened waits | Abstract mirror via web search; replication file n=92 | confirmed | secondary |
| w5-l3 | Shoda, Mischel & Peake 1990 (no source entry) | "not fetched" | Added (Crossref confirms DOI, journal, pages); 185 of 653 contacted per later paper | Crossref; web search | confirmed | secondary for 185 |
| w5-l3 | Marshmallow status | mixed | Consistent with file | replication-status.json | confirmed |  |
