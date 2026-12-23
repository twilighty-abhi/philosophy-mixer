---
module: 8
week: 4
lesson: 2
title: Dark patterns
objectives:
  - Define dark patterns and list their main families
  - Report evidence on how well they work
  - Describe how regulators treat them
  - Audit an interface and resist common tricks
---

## Hook
You tried to cancel a subscription and found the cancel button buried five screens deep, while "keep my plan" was bright and huge. Was that bad design, or design that worked exactly as intended?

## Core ideas
1. **Dark pattern.** Harry Brignull coined the term (2010; his own site says he founded darkpatterns.org that year, and secondary sources date it to July or August 2010) for user interface designs that trick or steer users into choices they would not otherwise make, benefiting the business. His site (deceptive.design) catalogues examples.
2. **Families.** Gray et al. (2018) proposed five broad strategies: *nagging* (repeated interruptions), *obstruction* (making a task hard, such as cancelling), *sneaking* (hidden costs or pre-checked boxes), *interface interference* (visual tricks, confirmshaming) and *forced action* (requiring something unrelated). Other taxonomies list scarcity cues, fake social proof, countdown timers and trick questions.
3. **Prevalence.** Mathur et al. (2019) analysed about 53,000 product pages from about 11,000 shopping websites and found 1,818 dark pattern instances, of 15 types in 7 broader categories, on 1,254 of the sites (about 11.1%), including fake countdown timers and low-stock messages; 183 sites used them deceptively and 22 third-party entities sold them as ready-made products (abstract figures). Narayanan et al. (2020) discuss where the concept is heading.
4. **Effectiveness.** Luguri and Strahilevitz (2021) ran two online experiments (final samples of 1,963 and 3,777) where people were offered an identity-theft protection plan. In the first, acceptance was 11.3% in the control group, 25.8% with mild dark patterns and 41.9% with aggressive ones (37.2% if dropouts count as declining). The authors report that aggressive patterns produced a strong consumer backlash while mild patterns did not, and that less-educated people were more susceptible to mild patterns.
5. **Why they work.** They exploit effort aversion, defaults, social proof, scarcity and loss framing (weeks 1-4). A dark pattern is thus a *nudge turned against the user*.
6. **Regulation.** The US Federal Trade Commission published a staff report on dark patterns in September 2022 ("Bringing Dark Patterns to Light"; https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf; its press release says the Commission approved release 5-0 and it grew out of an April 2021 workshop). The European Union's Digital Services Act (Regulation (EU) 2022/2065) has a provision (Article 25) barring online platforms from designing interfaces that deceive or manipulate users or impair free and informed decisions; it does not use the phrase "dark pattern" in its text (Recital 67 does), and 25(3) lets the Commission issue guidelines. I confirmed this from legal commentary, not from the official EUR-Lex text. Enforcement is still evolving.
7. **Spotting them.** Ask: is the option I want visible? Is the cost clear before I commit? Does cancelling take more steps than signing up? Is urgency real?
8. **Resisting.** Slow down, read the secondary buttons, screenshot the terms, use calendar reminders for free trials, check for cancel-by-email options, and report abusive designs.

## Key studies
- **Gray, Kou, Battles, Hoggatt and Toombs (2018), "The dark (patterns) side of UX design", CHI.** DOI 10.1145/3173574.3174108. Qualitative analysis of designers' examples into five strategies. Replication status: not-tested (a taxonomy). Verified: true.
- **Mathur et al. (2019), "Dark patterns at scale", Proceedings of the ACM on Human-Computer Interaction.** DOI 10.1145/3359183. Crawl of about 53,000 product pages on about 11,000 shopping sites: 1,818 instances, 15 types, 7 categories, on 1,254 sites. Replication status: not-tested; I did not check later crawls, so "replicated in direction" is unsupported. Verified: true (abstract figures via web search; Crossref confirms the DOI).
- **Luguri and Strahilevitz (2021), "Shining a light on dark patterns", Journal of Legal Analysis.** DOI 10.1093/jla/laaa006. Two large online experiments (final N = 1,963 and 3,777); study 1 acceptance 11.3% control, 25.8% mild, 41.9% aggressive (OUP full text). Replication status: not-tested independently. Verified: true.
- **Narayanan, Mathur, Chetty and Kshirsagar (2020), "Dark patterns: Past, present, and future", ACM Queue.** DOI 10.1145/3400899.3400901. Replication status: a commentary. Verified: true.
- **Deceptive Design (Brignull).** Web resource, https://www.deceptive.design (reachable when checked). Verified: true.
- **FTC (2022), "Bringing Dark Patterns to Light", staff report, September 2022.** https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf. Verified: true (URL and press release found via web search; the report itself was not opened).

## Common misconceptions
- *"Dark patterns are just poor design."* Many are tested and optimised because they raise conversions.
- *"Only shady companies use them."* Mathur found them on mainstream sites.
- *"They are illegal everywhere."* Rules are patchy and still developing.
- *"Users always notice."* Many do not; those who do feel anger and distrust.

## Disagreements and open questions
- Where to draw the line between persuasive and deceptive design.
- How to measure harm, given user-level consent clicks.
- How effective regulation can be.
- How AI-personalised interfaces change dark patterns.

## Visual and lab ideas
- **Dark pattern audit (Lab 4a).** A mock checkout with ten hidden traps; the learner clicks the tricks, and the page reveals the family and a fix.
- **Cancel race.** Two timers show clicks to sign up versus cancel in a mock subscription.
- **Confirmshaming translator.** Replace guilt-laden button text with neutral wording.

## Quiz seeds
1. A dark pattern is: (a) good design (b) an interface that steers users against their interests (c) a colour (d) a font. Answer: b.
2. "Obstruction" means: (a) nagging (b) making a task harder than necessary (c) hidden costs (d) fake timer. Answer: b.
3. Luguri and Strahilevitz found aggressive dark patterns: (a) lowered acceptance (b) raised acceptance (from 11.3% to 41.9%) but caused backlash (c) had no effect (d) improved trust. Answer: b.
4. Which law addresses deceptive interface design in the EU? (a) GDPR only (b) Digital Services Act (c) none (d) the Treaty of Rome. Answer: b.
5. Written: Describe a time you struggled to cancel something and name the dark pattern.

## Flashcard seeds
- Q: Who coined "dark patterns"? A: Harry Brignull.
- Q: Five strategies (Gray 2018)? A: Nagging, obstruction, sneaking, interface interference, forced action.
- Q: Confirmshaming? A: Guilt-laden decline wording.
- Q: Mathur 2019? A: Crawl of about 11K shopping sites: 1,818 dark pattern instances on 1,254 sites (about 11%).
- Q: Luguri 2021? A: Acceptance of a paid plan was 11.3% (control), 25.8% (mild) and 41.9% (aggressive dark patterns).
- Q: Sneaking? A: Hidden costs or pre-selected extras.
- Q: A resistance move? A: Check cancel steps before signing up.

## Go deeper
- Paper: Mathur et al. (2019), https://doi.org/10.1145/3359183. Why: an open, large-scale evidence base.
- Book chapter: none confirmed. Free alternative: the Deceptive Design site (https://www.deceptive.design), a catalogue of examples by Harry Brignull. Why: real examples to audit.
- Free lecture: no free lecture on dark patterns was found in the library's course list or elsewhere in this pass.

## Sources
gray2018, mathur2019, luguri2021, narayanan2020, deceptivedesign, ftc2022
