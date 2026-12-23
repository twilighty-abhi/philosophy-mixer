# Verification report, module 01 (foundations)

Checked against sources actually opened in this pass. Outcome key: **confirmed** (matches a source I read), **corrected** (lesson changed), **unconfirmed** (no source reached; caveat kept). `[S]` marks rows that rest on a secondary source (a review, encyclopaedia, press release, search-result summary or a re-hosted copy rather than the primary paper). Sources that block automated fetches (CDC, HHS, Science, PNAS, PMC, PubMed) were checked through search-result summaries and are marked `[S]`.

Tools: Europe PMC and Semantic Scholar abstracts, open PDFs text-extracted locally, psychclassics.yorku.ca, Stanford and Internet encyclopaedias, Open Library, Crossref (single lookups), web search.


## w1-l1 What is psychology

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Helmholtz measured nerve signal speed | "1850s", tens of m/s, sourced to OpenStax | 1850; human estimate ~60 m/s, later ~26-34 m/s; OpenStax history page does NOT mention Helmholtz, Fechner or Descartes | Schmidgen 2002 Endeavour 26(4) (epub.uni-regensburg.de/27126), openstax.org 1.2 page [S] | corrected |
| Donders 1868 subtraction method; original | not located, "verified: false" | Donders (1868) Archiv fuer Anatomie, Physiologie und wiss. Medicin, 657-681; translation Acta Psychologica 30:412-431 (1969) doi 10.1016/0001-6918(69)90065-1 | psycharchives.org/handle/20.500.11780/1038 (file listed empty), Semantic Scholar for the translation, search result for MPIWG copy | confirmed (original located; content not read) |
| "pure insertion" dispute over Donders stages | general literature | not re-checked | - | unconfirmed |
| Fechner psychophysics 1860 | 1860 | Elemente der Psychophysik, Leipzig, Breitkopf & Haertel, 1860, 2 vols | library record and Classics in the History of Psychology page (search result) [S] | confirmed |
| Woods 2015: n, mean SRT, age slope | 1,469 + 189; 231 ms (213 corrected); 0.55 ms/yr; no sex/education effect | all match the abstract; Galton values "below 190 ms" | Europe PMC abstract of doi 10.3389/fnhum.2015.00131 | confirmed |
| Leahey 1992 argues revolutions partly myths | title only | title and year confirmed; argument not re-read | Semantic Scholar | unconfirmed (argument) |

## w1-l2 Wundt, James and the first labs

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Wundt lab 1879; "institute recognised formally later; Danziger 1980 discusses this" | formal recognition later; attributed to Danziger | SEP: university formally recognised the lab in 1879; OpenStax: lab established 1879; Sci Am blog: 1879 is one contender (James 1874-75, Fechner earlier). The "recognised later" and Danziger attribution could not be supported and were removed | plato.stanford.edu/entries/wilhelm-wundt/, openstax 1.2, scientificamerican.com blog [S] | corrected |
| Wundt Principles of Physiological Psychology published | not stated | 1873-74 (SEP); OpenStax says 1873; archive.org scan labelled 1874 first edition | SEP, OpenStax, archive.org record [S] | confirmed |
| Wundt reaction-time/attention experiment details | "verified: false for specifics" | Original (Grundzuege 1874) located free at archive.org; experimental details not read | archive.org/details/grundzgederphy00wund | unconfirmed (details); original located |
| Danziger 1980: introspection was a family of practices | title/journal only | Citation confirmed (J Hist Behav Sci 16(3), 241-262); one secondary source cites it for the 1920s decline of pure introspectionism; the "family of practices" summary not confirmed | Semantic Scholar, search result [S] | unconfirmed (summary) |
| James 1890 Principles; chapter 9 "The Stream of Thought" | chapter number "should be checked" | Volume 1 chapter 9 is The Stream of Thought; URL prin9.htm returns 200 | psychclassics.yorku.ca/James/Principles/ and prin9.htm | confirmed |
| James 1884 What is an emotion?, Mind | doi only | Mind 9, 188-205; free text on psychclassics | psychclassics.yorku.ca/James/emotion.htm | confirmed |
| James-Lange claim status "mixed" | mixed, "not assessed" | No entry in replication-status.json; changed to not-tested here, deferred to module 5 | replication-status.json (no matching id) | corrected |
| Stroop 1935 replication status | replicated, source unverified | replicated: Many Labs 3 counted Stroop as replicated (FLoRA), database entry stroop-effect, evidence_read true; I did not open ML3 | library/replication/replication-status.json [S] | confirmed [S] |
| Ebbinghaus 1885 nonsense-syllable memory method | from memory | Memory: A Contribution to Experimental Psychology, 1885 (Ruger & Bussenius transl. 1913) exists on psychclassics; chapter "The Method of Investigation"; nonsense-syllable detail not read | psychclassics.yorku.ca/Ebbinghaus/ [S] | confirmed (book/date); method detail unconfirmed |
| Go-deeper lecture | Open Yale lecture 2 (brain) | No free lecture on Wundt/James found; lecture 2 is about the brain | Open Yale lecture list in library/courses | corrected |

## w1-l3 Freud and psychoanalysis

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Interpretation of Dreams "end of 1899 (dated 1900)" | 1899/1900 | IEP says 1900; the "late 1899" part not confirmed, now stated as unconfirmed | iep.utm.edu/freud/ [S] | corrected (partly unconfirmed) |
| Id/ego/superego "later" | no date | 1923, The Ego and the Id | iep.utm.edu/freud/ [S] | confirmed |
| Anna Freud catalogued defences | from memory | IEP mentions her only as an analyst; cataloguing claim not confirmed | iep.utm.edu/freud/ | unconfirmed |
| Popper: psychoanalysis unfalsifiable; Freudian dispute | Popper only | Confirmed in SEP Popper (secs 1-3); added Gruenbaum objection (sec 12) and IEP sec 7a | plato.stanford.edu/entries/popper/, iep.utm.edu/freud/ | confirmed |
| SEP "Sigmund Freud" entry as go-deeper link and source sepFreud | "verified: true (page resolves)" | The URL returns the text "Not Yet Available"; no SEP Freud entry exists. Replaced by IEP "Freud, Sigmund" (Thornton) | curl and WebFetch of plato.stanford.edu/entries/freud/ | corrected (sources.json too) |
| Westen 1998 five propositions; "defences" listed | listed unconscious, conflict/ambivalence, early experience, defences, changing representations | Abstract fragments confirm unconscious processes, childhood origins, mental representations of self/others; the full list and the "defences" and "ambivalence" items could not be read (PDF is a scan) | search-result excerpt of abstract [S]; jonathanshedler.com PDF has no text layer | corrected (list narrowed); remainder unconfirmed |
| Westen status "mixed" | mixed | not-tested (narrative review, no replication project, no database entry) | replication-status.json (no entry) | corrected |
| Kihlstrom 1987 content | replicated for implicit memory etc. | Abstract confirms claims about automatized skills, subliminal perception, implicit memory, hypnosis; status not-tested (review). Database lists subliminal advertising as failed | Europe PMC abstract; replication-status.json id subliminal-advertising | corrected |
| Shedler 2010 effect size about 0.97 | "from memory, unverified" | 0.97 overall symptom improvement and 1.51 at follow-up per search-result summaries of the paper and APA press release (not read in the paper itself) | web search of APA release, abstract read at Europe PMC [S] | confirmed [S] |
| "Freudian slips explained by ordinary word competition" | not stated | not checked | - | unconfirmed |

## w2-l1 Behaviourism

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Pavlov Nobel Prize 1904 for digestion | 1904 | 1904 Physiology or Medicine, "for his work on the physiology of digestion" | nobelprize.org (search result) [S] | confirmed |
| Thorndike law of effect, 1898, cats | 1898 | 1898 dissertation (Psychological Review monograph) with cats, dogs, chicks; name "law of effect" and fuller statement later (1911) - lesson reworded | search-result summaries of Classics in the History of Psychology and others [S] | corrected (nuance) |
| Little Albert age | "9-month-old"; touched the rat -> noise | Tests began ~9 months (8 mo 26 d first sound test); conditioning at 11 mo 3 d; 2 pairings first session, 7 in all; rat shown while steel bar struck; transfer to rabbit, dog, fur coat, mask; blocks only as informal check | psychclassics.yorku.ca/Watson/emotion.htm (read) | corrected |
| Little Albert status "disputed/failed to replicate" | disputed/failed | disputed; no replication attempt exists | replication-status.json little-albert (evidence_read true) | corrected (wording) |
| Powell 2014: Albert Barger vs Douglas Merritte | from abstract | abstract read: Barger "appears to match" better; allegation of hidden impairment is Fridlund et al. 2012 | Europe PMC abstract | confirmed |
| Harris 1979 documented textbook distortions | title | title/year only (Am Psychol 34(2) article "Whatever happened to little Albert"); content not read | Semantic Scholar | unconfirmed (content) |
| Chomsky 1959 review of Verbal Behavior | doi | title and year confirmed; argument not re-read | Semantic Scholar | confirmed (existence) |
| Breland & Breland 1961 raccoon coins; status "replicated in general form" | replicated (unverified) | Paper exists (Am Psychol 16, 681-684, psychclassics text) and raccoon/coins/pig confirmed via summary; replication status could not be checked | search result [S] | confirmed (content); status unconfirmed, set to not-tested |
| Garcia & Koelling 1966: "single pairing"; status replicated | single pairing, replicated | Single pairing not supported (summaries: X-ray groups three trials; 10 rats per group) so removed; taste-illness vs audiovisual-shock pattern confirmed via summary; no replication entry | search result [S] | corrected / status unconfirmed |
| Tolman 1948 cognitive maps | from memory | title/year confirmed; Yale lecture 4 chapter list mentions Tolman maps | Semantic Scholar; oyc.yale.edu lecture 4 | confirmed (existence) |
| Go-deeper lecture | Yale lecture 4 (unchecked) | Checked: covers Pavlov, Little Albert, Thorndike, Skinner, Tolman, Garcia, Chomsky | oyc.yale.edu/psychology/psyc-110/lecture-4 | confirmed |

## w2-l2 Gestalt and humanistic psychology

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Wertheimer 1912 phi phenomenon, founding of Gestalt | "verified: false" | Wagemans et al. abstract: Wertheimer's 1912 phi-motion paper is widely recognised as the start of Gestalt psychology; original not read | Semantic Scholar abstract of Wagemans 2012 [S] | confirmed [S] |
| Phi status "replicated" | replicated | No source checked; set to not-tested as a formal project | - | unconfirmed |
| Gestalt laws list (proximity, similarity, continuity, closure, common fate) | from lesson | All appear in the Wagemans abstract list | Semantic Scholar abstract | confirmed |
| Maslow 1943 hierarchy; pyramid | priority order; pyramid is later | Psych Rev 50, 370-396; five needs; "hierarchy of prepotency"; no pyramid; explicit partial satisfaction (85% physiological, 70% safety as illustration) | psychclassics.yorku.ca/Maslow/motivation.htm (read) | confirmed; lesson expanded |
| Maslow status | disputed in one place, mixed in another | mixed; no entry in replication database | replication-status.json (no id), Tay & Diener abstract | corrected (made consistent) |
| Tay & Diener 2011: 123 countries | 123 countries; ordering consistent for psychosocial needs | all confirmed, plus findings by type of wellbeing and independence from other needs | Europe PMC abstract | confirmed |
| Bridgman et al.: Maslow never drew a pyramid | abstract read | abstract text states it plainly; year 2019 on Semantic Scholar | Semantic Scholar abstract | confirmed |
| Rogers 1957 status "mixed"; alliance claim | mixed | not-tested here; claims about alliance and "necessary and sufficient" not checked | - | unconfirmed |
| Kohler chimpanzee insight replication | "not assessed" | still not assessed | - | unconfirmed |
| Go-deeper lecture | Yale lecture 1 "touches on schools" | Checked: lecture 1 does not cover schools of thought; no free Gestalt/humanistic lecture found | oyc.yale.edu lecture 1 chapter list | corrected |

## w2-l3 The cognitive revolution

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Miller 2003: Sept 1956 MIT symposium | "September 1956 symposium at MIT" | Second day (11 Sept 1956) of an MIT symposium on information theory, per summaries of the article | web search of Miller 2003 (TiCS 7(3) 141-144) [S] | confirmed [S] |
| Miller 1956 content (tones, dots, digit span) | listed examples | Confirmed from free text: pitch/loudness/taste channel capacity ~1.9-2.5 bits, dot counting to ~7, memory span; first presented EPA 15 Apr 1955 | psychclassics.yorku.ca/Miller/ (read) | confirmed; date added |
| Cowan 2001: capacity ~3-5 chunks | about 3-5 | three to five chunks; Miller meant 7 as rough estimate/rhetorical device | Europe PMC abstract | confirmed |
| Miller status mixed | mixed | mixed, evidence_read true | replication-status.json millers-magic-seven | confirmed |
| Tolman latent learning replicated; place cells | replicated (unchecked) | not checked; status set to not-tested | - | unconfirmed |
| Neisser 1967 Cognitive Psychology; "named the field" | book, verified:false | Book exists (Open Library); OpenStax calls it the first cognitive psychology textbook; "named the field" unsupported and reworded | openlibrary.org search; openstax 1.2 [S] | corrected |
| Shannon/Broadbent/Chomsky/computers background | general | Only Miller 2003 abstract supports the general picture; names unchecked | Europe PMC abstract | unconfirmed (names) |
| Go-deeper lecture (Yale lecture 7) | "confirm fit" | Not a fit; none found for the cognitive revolution; lecture 4 partial | oyc.yale.edu lecture 4 | corrected |

## w3-l1 Modern strands

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Engel 1977 Science | doi only | Science 196(4286), 129-136, 8 April 1977 | Crossref | confirmed |
| Kandel 1998 AJP | doi only | Am J Psychiatry 155(4), 457-469, April 1998 | Crossref, Semantic Scholar | confirmed (existence, pages) |
| Nisbett 2001 holistic vs analytic: status "mixed" | mixed (own assessment) | Abstract content confirmed; no replication entry so status changed to not-tested | Semantic Scholar abstract; replication-status.json (no id) | corrected |
| Tooby & Cosmides 1992 chapter | verified:false | The Adapted Mind, OUP 1992, pp 19-136, DOI 10.1093/oso/9780195060232.003.0002 | Crossref | confirmed |
| "claims are disputed" for evolutionary psychology programme | from memory | not checked (module 2b) | - | unconfirmed |
| Go-deeper lecture Yale 2 | "biological perspective" | Chapter list checked: dualism, neurons, brain parts, neuroimaging; fits the biological strand only | oyc.yale.edu lecture 2 | confirmed (partial fit) |

## w3-l2 Subfields, applied psychology and testing

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Galton coined "nature versus nurture" | coined | 1874 book title contains "Nature and Nurture"; 1876 twins paper; coinage not confirmed, so reworded to "popularised" | web search of Galton 1874/1876 [S] | corrected (reworded) |
| Binet-Simon 1905 first practical scale | first practical test | 1905 scale of 30 items; 1908 revision 58 items; volume/pages not confirmed | web search [S] | confirmed [S] (pages unconfirmed) |
| Yerkes Army tests ~1.7 million | "from memory, unverified" | 1,726,966 examined (41,000 officers) per Wikipedia citing Yerkes; 1,556,011 with statistics; Beta 483,469; other summaries 1-2 million | Army Alpha Wikipedia page, PMC6526409 via search [S] | confirmed [S] |
| Lewis 2011 ~300 skulls | about 300 (from memory) | 308 of 670 (46%); 7 skulls (2%) differed significantly | plos biology page via WebFetch (Results); abstract via Semantic Scholar | corrected |
| Gould reanalysis "contained errors" | errors | Abstract: Morton did not manipulate data, contra Gould. "Errors" wording replaced | Semantic Scholar abstract | corrected (wording) |
| Weisberg 2014 (not located) | not located | Weisberg M (2014) Remeasuring man, Evolution & Development 16(3):166-178, doi 10.1111/ede.12077 (the DOI guessed earlier, ede.12075, is an unrelated worm paper); argues Gould largely right; abstract hidden by publisher. Weisberg & Paul 2016 PLoS Biol PMC4836680 | Semantic Scholar, search results [S] | confirmed (located); content [S] |
| Psychologist/psychiatrist prescribing statements | general | not checked | - | unconfirmed |
| Go-deeper lecture | Yale lecture 1 | Crash Course 23 is a partial fit; Yale 1 is only an introduction | thecrashcourse.com page description | corrected |

## w3-l3 Whose psychology?

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Washburn first woman PhD psychology, Cornell, 1894 | 1894 | 1894 (OpenStax; APA/NWHM biographies via search) | openstax 1.2 (read) [S] | confirmed |
| Calkins denied Harvard PhD; later APA president | as stated | OpenStax: completed requirements mid-1890s, refused; 1905 APA presidency from title of APA page (not opened) | openstax 1.2, search result [S] | confirmed (president year [S]) |
| Sumner first Black American psychology PhD, 1920 | 1920 | Clark University, 14 June 1920; OpenStax also says 1920 | openstax 1.2, Wikipedia/CPA/APA bios via search [S] | confirmed [S] |
| Clarks doll studies 1939, 1947; cited in Brown 1954 | 1939, 1947 | 1939 paper confirmed (J Soc Psychol, doi 10.1080/00224545.1939.9713394); 1940 paper exists; 1947 date not found; Kenneth Clark work among 7 works in footnote 11 of Brown (NAACP LDF) | Semantic Scholar; naacpldf.org via search [S] | confirmed (1939, Brown) / 1947 unconfirmed |
| Clark & Clark sample sizes / status mixed | not checked | not found; status set to not-tested | - | unconfirmed |
| Nisbett 2001 East-West mixed replication; within-country variation | mixed | not checked; no database entry | replication-status.json | unconfirmed |
| Gergen 1973 argument | abstract read | abstract text matches | Semantic Scholar abstract | confirmed |
| Many Labs 2: 28 findings, 125 samples, 15,305, 36 countries, 54%, d 0.60/0.15 | as stated | all confirmed; also little WEIRD vs less-WEIRD heterogeneity | Semantic Scholar abstract of doi 10.1177/2515245918810225 | confirmed |
| Guthrie 1976 / 2004 | verified:false | Exists (Open Library: 1976 and 2004 editions) | openlibrary.org search | confirmed (existence) |
| Go-deeper lecture (placeholder) | placeholder, fit unverified | none found; placeholder removed | library/courses | corrected |

## w4-l1 Scientific thinking

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Platt 1964 Strong inference | doi | Science 146(3642) 347-353; subtitle says systematic methods give faster progress | Crossref, Semantic Scholar | confirmed (existence); essay not re-read |
| Meehl 1967 methodological paradox (physics vs psychology) | description from memory | Philosophy of Science 34(2) 103-115 confirmed; argument summary not confirmed (no abstract) | Crossref | confirmed (existence) / unconfirmed (argument) |
| Nosek 2018 preregistration separates prediction from postdiction | as stated | Abstract matches | Europe PMC abstract (PNAS 115(11) 2600-2606) | confirmed |
| Popper falsifiability; Kuhn/Lakatos critiques | SEP Popper | SEP Popper read: falsifiability as demarcation, psychoanalysis non-testable. Kuhn/Lakatos claims not checked in SEP Scientific method | plato.stanford.edu/entries/popper/ | confirmed (Popper); unconfirmed (Kuhn/Lakatos) |
| Go-deeper lecture MIT | "check the lecture list" | MIT lecture 2 Science & Research: experiments, validity, folk psychology; falsifiability not confirmed | ocw.mit.edu page read | corrected (specific lecture, partial fit) |

## w4-l2 Descriptive methods

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Scoville & Milner 1957: ten patients; H.M. 1953 | ten patients; 1953 | 10 patients (nine plus H.M.); H.M. aged 27 in 1953; J Neurol Neurosurg Psychiatry 20(1) 11-21 | Crossref; web search summary [S] | confirmed [S] |
| H.M. "preserved short-term memory and some skills" | as stated | not checked | - | unconfirmed |
| Gage 1848; Chile coach driver; exaggeration | 1848; Chile | Macmillan full text read: Currier coach service 18 months, Chile (1852 or 1854), years of stagecoach driving, returned 1859, died 21 May 1860; Harlow documented real changes; popular version exaggerated. Old URL redirects; new URL given | bps.org.uk/psychologist/phineas-gage-unravelling-myth (read) | confirmed; URL corrected |
| Rosenhan: 8 pseudopatients, 12 hospitals | "from memory; nearly all admitted" | 8 (3 women, 5 men); 12 hospitals, 5 states; ALL admitted (one without schizophrenia label) and none detected by staff; stays 7-52 days, mean 19; discharged "schizophrenia in remission" | Rosenhan 1973 full text (sjsu.edu copy), read | corrected |
| Rosenhan status disputed; Cahalan; Spitzer 1975 | Spitzer not located | Spitzer 1975 J Abnorm Psychol 84(5) 442-452 doi 10.1037/h0077124; Scull 2023 concludes fraud (database, evidence_read true); status disputed matches file | Crossref; Semantic Scholar; replication-status.json | confirmed (Spitzer located) |
| Cahalan 2019 book | verified:false | Exists (Open Library); contents not read | openlibrary.org | confirmed (existence) |
| Literary Digest 1936 poll | "millions of responses from car and phone owners; from memory" | >10 million ballots, >2 million replies; forecast Landon; sampling-list bias is only part: non-response may have mattered more (Lusinchi 2012, Squire 1988 via summaries) | web search [S] | corrected [S] |
| Go-deeper lecture (Yale 2 includes Gage) | Yale lecture 2 | Not covered in lecture 2; lecture 1 previews Gage; Crash Course 2 covers methods | oyc.yale.edu lectures 1-2; thecrashcourse.com | corrected |

## w4-l3 Correlation and experiments

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Anscombe 1973: four datasets, 11 points, r about 0.82 | from memory | Citation confirmed (Am Stat 27(1) 17-21). Recomputed r = 0.816 (0.817 set 4), means 9 and 7.5 from standard table values (my memory of the table). DOI 10.2307/2682899 does not resolve in Crossref; correct DOI 10.1080/00031305.1973.10478966 | Crossref; local computation; search summary [S] | confirmed (consistency); DOI corrected |
| Bickel 1975: 8,442 men, 4,321 women, 44% vs 35% | "about ... from memory" | Same numbers in several secondary summaries; paper abstract confirms the pattern and adds that pooled analysis shows small significant bias favouring women. Open PDF returned 404 | Europe PMC abstract; web search [S] | confirmed [S]; wording corrected |
| Hill 1965 nine viewpoints | listed | All nine confirmed (strength, consistency, specificity, temporality, biological gradient, plausibility, coherence, experiment, analogy); Proc R Soc Med 58(5) 295-300 | Semantic Scholar commentary abstract; Crossref | confirmed |
| Temporality is the only viewpoint most agree is necessary | stated | not checked | - | unconfirmed |
| Rohrer 2018 tutorial | doi | AMPPS 1(1) 27-42 confirmed; "free" not checked | Crossref | confirmed (existence) |
| Go-deeper video link | "verified false" | MIT lecture 2 (correlation vs causation, experiments) found | ocw.mit.edu page read | corrected |

## w5-l1 Measurement, reliability and validity

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Stevens 1946; Cronbach 1951; Cronbach & Meehl 1955; Campbell & Fiske 1959; Messick 1995; Borsboom 2004 | dois only | All confirmed with journal/volume/pages (Science 103(2684) 677-680; Psychometrika 16(3) 297-334; Psych Bull 52(4) 281-302; 56(2) 81-105; Am Psychol 50(9) 741-749; Psych Rev 111(4) 1061-1071) | Crossref | confirmed (existence); positions unconfirmed from texts |
| Flake & Fried 2020 | abstract read | Abstract matches the lesson; frequency of QMPs not re-checked | Semantic Scholar abstract | confirmed |
| Four scales; alpha criticised; validity positions | general | not confirmed from texts | - | unconfirmed |
| Go-deeper lecture and OpenStax page | generic / "verify" | MIT lecture 2 partial; OpenStax measurement page not found | ocw.mit.edu page read | corrected (partial) |

## w5-l2 Bias in experiments

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Rosenthal & Fode 1963: about a dozen experimenters, rats | about a dozen, details from memory | 12 student experimenters x 5 rats, 5 days; bright > dull; combined one-tailed p = .01; one assistant who knew labels were fake did even better | Open copy of the paper, text extracted and read | corrected / confirmed |
| Rosenthal & Fode later meta-analyses give smaller effects | stated | not checked | - | unconfirmed |
| Jussim & Harber 2005: effects small, expectations largely accurate | as stated | Summaries of abstract confirm; status mixed; FORRT lists original as not replicated | web search; replication-status.json pygmalion-effect | confirmed [S] |
| Hawthorne: day-of-week explanation | stated | could not confirm; removed. Abstract: described data patterns "entirely fictional"; subtle evidence of possible Hawthorne effects remains | web search of Levitt & List abstract [S] | corrected |
| Hawthorne status disputed | disputed | disputed per database (evidence_read false); consistent with abstract | replication-status.json hawthorne-effect | confirmed [S] |
| Orne 1962, Campbell 1957 | doi | metadata confirmed (Am Psychol 17(11) 776-783; Psych Bull 54(4) 297-312); content general | Crossref | confirmed (existence) |
| Orne status mixed | mixed | not-tested here | - | unconfirmed |
| Go-deeper lecture | "to be added" | MIT lecture 2 + Crash Course 2 | ocw.mit.edu, thecrashcourse.com | corrected |

## w5-l3 Self-report and surveys

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Loftus & Palmer Exp 1: 45 students; 32-41 mph | "from memory" | 45 students; 40.8, 39.3, 38.1, 34.0, 31.8 mph (smashed, collided, bumped, hit, contacted) | Open copy of the paper (gwern.net PDF), read | confirmed |
| Loftus & Palmer Exp 2: 150 students; broken glass | "more yes in smashed group" | 150 students, 50 per condition; yes 16/50 (smashed), 7/50 (hit), 6/50 (control) | Same, Table 2 | confirmed; detail added |
| Loftus status mixed | mixed (verb effect less replicated) | mixed; four attempts failed to replicate verb effect, d 0.07-0.22 vs 0.40; misinformation effect robust (Loftus 2005) | replication-status.json loftus-misinformation (evidence_read true) [S] | confirmed [S] |
| Nisbett & Wilson stockings | "my recollection" | rightmost item favoured; nobody mentioned position; shares 12/17/31/40% from a secondary citation; original not read. Crossref has no record for the doi; Psych Rev 84(3) 231-259 via summary | web search [S] | confirmed [S] |
| Nisbett & Wilson status mixed; "later work suggests more access" | mixed | not-tested; the "later work" claim not checked | - | unconfirmed |
| Schwarz 1999 | doi | Am Psychol 54(2) 93-105; robust-patterns claim unchecked | Crossref | confirmed (existence) |
| Go-deeper lecture | "to be matched" | none found; Crash Course 2 partial | thecrashcourse.com | corrected |

## w6-l1 Ethics: history

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Nuremberg Code 1947; voluntary consent first principle | 1947 | Verdict of the Doctors Trial Aug 1947 (19 or 20 Aug by source); first point voluntary consent absolutely essential | web search of Nuremberg Code sources [S] | confirmed [S] |
| Declaration of Helsinki 1964 | 1964 | Adopted June 1964, Helsinki; WMA page loads (200) | web search; curl [S] | confirmed [S] |
| Tuskegee 1932-1972, "nearly 400" | nearly 400 men | 600 men: 399 with syphilis, 201 controls; no informed consent; AP story 1972; panel Oct 1972; $10M settlement 1974 | CDC timeline via search results [S] (CDC site returns 403 to bots) | corrected [S] |
| National Research Act 1974 -> Belmont 1979 | as stated | Act signed 12 July 1974; Commission report dated 18 April 1979; three principles confirmed | HHS/OHRP and Federal Register via search [S] | confirmed [S] |
| Beecher 1966: 22 examples | from memory | 22 examples, NEJM 274(24) 1354-1360, 16 June 1966; no names given | web search [S]; Crossref (via earlier lookup) | confirmed [S] |
| Milgram 1963: 26 of 40 at 450 V | from memory | 26 of 40 obeyed fully; 14 broke off; 40 men | Reproduced copy of article at library.whistleblower.org/resource/419 (fetched) [S] | confirmed [S] |
| Milgram status "replicated in broad terms" | replicated | mixed (database, evidence_read true) | replication-status.json milgram-obedience | corrected (disagreed with lesson; followed file) |
| Burger 2009: 70 adults, stopped at 150 V | as stated | confirmed; 79% of Milgram participants past 150 V continued; confederate refusal no effect | Europe PMC abstract | confirmed |
| Baumrind 1964 | title | Am Psychol 19(6) 421-423 | Crossref | confirmed |
| Milgram reply to Baumrind (not located) | not located | Milgram (1964) "Issues in the study of obedience: A reply to Baumrind", Am Psychol 19(11) 848-852, doi 10.1037/h0044954; PDF copy not downloadable so text unread | Crossref; Semantic Scholar record with PDF link | confirmed (located) |
| Milgram said most participants glad they took part | from memory | not checked (reply text unread) | - | unconfirmed |
| Belmont, CDC, 45 CFR 46 pages "verified:false" | 403 to bots | Pages exist and are returned by search; contents summarised via search [S]; changed to verified | web search | confirmed [S] |
| Go-deeper lecture | "verified false" | No confirmed free lecture; Crash Course 38 does not mention Milgram in its description | thecrashcourse.com | corrected |

## w6-l2 Ethics in practice

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Kramer 2014: about 689,000 users | from memory | N = 689,003; 10-90% chance of omitting emotional posts; >3 million posts, 122 million words | Open copy of paper (Stanford-hosted PDF), read | corrected (exact N) |
| Kramer effect sizes "very small" | not quantified | Cohen d = 0.02 (positive words, t(310,044)=5.63) and d = 0.001 (negative words) | same | corrected (quantified) |
| PNAS expression of concern content | paraphrase | Dated 22 July 2014, signed by editor-in-chief; quoted concern about informed consent/opt-out; Facebook not bound by Common Rule; vol 111(29) p 10779 | web search summaries [S]; Crossref | confirmed [S] |
| Russell & Burch 1959; 3Rs | verified:false | Book exists (Open Library); 3Rs content not read | openlibrary.org | confirmed (existence); content unconfirmed |
| 45 CFR 46 exempt low-risk research | stated | not checked; page exists | search result [S] | unconfirmed |
| Go-deeper ethics lecture | "to be sourced" | none found | library/courses | corrected |

## w6-l3 WEIRD and generalisability

| Claim | Old value | Confirmed value | Where confirmed | Outcome |
|---|---|---|---|---|
| Henrich 2010: 96% Western, 68% US | "from memory, unverified" | Read in the paper: from Arnett 2008, top journals in six subdisciplines 2003-2007: 68% US subjects, 96% Western industrialised (countries with 12% of world population); 73% US first authors | henrich et al 2010 open PDF, text extracted and read | confirmed |
| Henrich 2010: 67% of US samples psychology undergraduates | 67% of US samples | Only in JPSP: 67% of American samples (80% of non-American samples) were solely psychology undergraduates | same | corrected |
| Mueller-Lyer: US undergraduates among most susceptible | "among the most" | American undergraduates anchor the extreme end (line a about a fifth longer); San foragers unaffected; data from Segall et al. 1966 (16 societies) | same | corrected (sharpened) |
| Ultimatum Game variation (Henrich 2001) | title only | 2010 review: student offers 40-50%, mode 50%; US adult sample extreme in Dictator offers. 2001 paper itself unread | same; Semantic Scholar | confirmed (via 2010); 2001 content unconfirmed |
| Arnett 2008: <5% world population, six APA journals | abstract read | abstract matches; "over 70% of samples and authors" per Thalmayer abstract; Arnett tables unread | Europe PMC abstracts | confirmed |
| Thalmayer 2021: a little over 60%; 11% of world | as stated | confirmed; majority-world authors and samples 4-5% | Europe PMC abstract | confirmed |
| Rad 2018, Muthukrishna 2020 | abstract read | confirmed | Europe PMC / Semantic Scholar abstracts | confirmed |
| Many Labs 2 WEIRD vs non-WEIRD wording | "variation by site usually smaller than gap" | Abstract: variability attributable more to the effect than sample/setting; little WEIRD vs less-WEIRD heterogeneity. Reworded | Semantic Scholar abstract | corrected (wording) |
| Simons, Shoda & Lindsay 2017; Henrich 2020 book | existence | Confirmed (Semantic Scholar; Open Library) | Semantic Scholar; openlibrary.org | confirmed (existence) |
| Go-deeper lecture | placeholder | none found | library/courses | corrected |

## Summary counts (rows in this report: 146)

- Confirmed: 70 (plus 9 confirmed in part, with a remaining piece unconfirmed)
- Corrected: 43
- Still unconfirmed: 24

Counts are by report row, not by sentence in the lessons; many rows bundle several figures.

## Disagreements with library/replication/replication-status.json (file not edited)

| Lesson | Lesson said | File says | Action |
|---|---|---|---|
| w6-l1 Milgram 1963 | replicated in broad terms | mixed (evidence_read true) | lesson changed to mixed |
| w2-l1 Little Albert | "disputed/failed to replicate" | disputed; no replication exists | lesson changed to disputed |
| w5-l2 Hawthorne | disputed | disputed, but evidence_read false (carried from earlier file) | lesson keeps disputed, marked [S]; my abstract-level reading of Levitt & List agrees but the full text was paywalled |
| w1-l3 Kihlstrom 1987 | replicated for implicit memory etc., disputed for strong subliminal perception | no entry for Kihlstrom; subliminal-advertising is failed | lesson changed to not-tested (review), with the database entry noted |
| w1-l3 Westen 1998, w3-l1 and w3-l3 Nisbett et al. 2001, w2-l2 Maslow and Rogers, w5-l2 Orne and Rosenthal-Fode, w5-l3 Nisbett and Wilson, w3-l3 Clark and Clark, w2-l1 Breland and Garcia-Koelling, w2-l3 Tolman, w1-l2 James 1884 | various "mixed" or "replicated" labels that were the earlier agent's judgement | no entries | I found no evidence, so they are set to not-tested (or, for Maslow, mixed on the strength of the Tay and Diener test I read) |

Agreements: Loftus and Palmer (mixed), Miller seven (mixed), Pygmalion (mixed), Rosenhan (disputed), Stroop (replicated, via Many Labs 3 as recorded in the file), Many Labs 2 (mixed; 54 per cent at p < .05, 50 per cent at p < .0001).

## Items the earlier agent could not find

| Item | Outcome |
|---|---|
| Milgram's reply to Baumrind | Found: Milgram (1964), Am Psychol 19(11), 848-852, doi 10.1037/h0044954 (Crossref); PDF copy listed at psyc604.stasson.org but download failed, text unread |
| Spitzer 1975 | Found: J Abnorm Psychol 84(5), 442-452, doi 10.1037/h0077124; text unread |
| Weisberg 2014 | Found: Evol Dev 16(3), 166-178, doi 10.1111/ede.12077 (the DOI guessed earlier was wrong); abstract hidden by publisher |
| Donders original | Found: PsychArchives record (file listed empty) and MPIWG Virtual Laboratory copy; translation Acta Psychologica 30 (1969). Text unread |
| Wundt original | Found: Grundzuege der physiologischen Psychologie (1874), free scan on archive.org (also Wellcome Collection); text unread |

Sources marked verified:false earlier: Neisser, Guthrie, Cahalan, Henrich 2020, Russell and Burch (Open Library), Tooby and Cosmides (Crossref), Belmont, CDC Tuskegee, 45 CFR 46 (search results; these sites return 403 to scripted requests). All now verified for existence, not for contents of the books. One earlier "verified: true" source was wrong: the Stanford Encyclopedia has no Freud entry (the page says "Not Yet Available"); replaced by the Internet Encyclopedia of Philosophy entry.

## What I could not do

- Science, PNAS, PMC, PubMed, CDC and HHS block scripted fetches; claims resting on them are marked [S] and come from search-result summaries.
- Westen (1998) is a scanned PDF with no text layer; the Shedler (2010) full text was not reachable, so the 0.97 and 1.51 effect sizes are from secondary summaries.
- The Bickel (1975) paper PDF returned 404; the applicant counts and admission rates are from secondary summaries (the abstract was read).
- Not opened at all: Milgram's reply, Spitzer, Weisberg, Donders, Wundt, Yerkes 1921, Lusinchi 2012, Squire 1988, Harris 1979, Clark and Clark 1947, Binet and Simon 1905, Meehl 1967, Messick, Borsboom, Stevens, Cronbach papers (existence and journal details only).
- Not checked: Tolman and Breland replication, Kohler chimpanzee work, the psychologist/psychiatrist prescribing rules, the 3Rs wording, 45 CFR 46 exemptions, Kuhn and Lakatos claims.
- No Open Yale lecture was found for the history of psychology, Wundt and James, Gestalt and humanistic psychology, the cognitive revolution, modern perspectives, WEIRD psychology, self-report, or research ethics. Those Go deeper entries now say so plainly.
