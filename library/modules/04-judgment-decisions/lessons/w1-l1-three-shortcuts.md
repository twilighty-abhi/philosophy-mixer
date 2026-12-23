---
module: 4
week: 1
lesson: 1
title: Three shortcuts - representativeness, availability, anchoring
objectives:
  - Describe the representativeness, availability and anchoring heuristics with an everyday example of each.
  - Explain why a shortcut can be useful most of the time and still produce predictable errors.
  - State what the replication evidence says about anchoring and where it is weaker for availability.
---

## Hook
Spin a wheel that lands on 10 or 65, then estimate the percentage of African countries in the United Nations. People who saw 65 guess much higher than people who saw 10, even though everyone knows the wheel is random. Why does a number you know is meaningless still pull your answer toward it?

## Core ideas
1. **Judgment under uncertainty** means estimating something (a probability, a quantity, a category) when you lack the full facts. Most real life is like this.
2. A **heuristic** is a mental rule of thumb that swaps a hard question for an easier one. The 1974 Tversky and Kahneman paper argued that people answer "how likely is it?" by asking easier questions such as "how similar is it?" or "how easily can I bring examples to mind?".
3. **Representativeness**: judging the chance that something belongs to a category by how much it resembles the typical member. "Steve is shy and tidy, so he is probably a librarian" ignores that there are far more farmers than librarians (the base rate, covered in lesson w1-l2). It also leads people to expect small samples to look like the population (see w5-l3).
4. **Availability**: judging how common or likely something is by how easily examples come to mind. Plane crashes feel common because they are vivid and heavily reported. Ease of recall is often a good clue to frequency, which is why the shortcut survives; it fails when memory is distorted by drama or media coverage.
5. **Anchoring and adjustment**: starting from a number you were given or generated and adjusting, usually not far enough. A later account (Epley and Gilovich) says that when you generate the starting value yourself, you do adjust but stop early; when the anchor is supplied by someone else, it may work by making anchor-consistent information easier to think of.
6. **Why this matters**: the shortcuts are not "stupidity". They are fast, cheap and usually decent, which is exactly why their errors are systematic (they push in the same direction every time) rather than random.

## Key studies
- **Tversky and Kahneman (1974), "Judgment under uncertainty: heuristics and biases", Science.** DOI 10.1126/science.185.4157.1124. A review paper describing a set of small questionnaire and classroom studies, including the rigged wheel (median estimates of the percentage of African countries in the UN were 25 and 45 for groups given 10 and 65 as starting points, and payoffs for accuracy did not reduce the effect; figures read in the paper text). It is a programme statement rather than one experiment, so there is no single sample size. Replication status: the broad claims are `mixed` as a package, while numeric anchoring is `replicated` (see the next entries). Source: Many Labs 1 (Table 2 read in the accepted manuscript). verified: true (citation and the 25 versus 45 figures).
- **Tversky and Kahneman (1973), "Availability: a heuristic for judging frequency and probability", Cognitive Psychology.** DOI 10.1016/0010-0285(73)90033-9. Participants judged whether letters such as K appear more often first or third in English words; most said first, though third is more common, because words starting with K are easier to retrieve. Replication status: `mixed`. The idea that ease of retrieval drives judgments has support (Schwarz et al., 1991) but later work shows the effect depends on whether people read the experienced ease as informative, and I did not confirm a large preregistered replication. verified: true (citation); status judgment partly unconfirmed.
- **Jacowitz and Kahneman (1995), "Measures of anchoring in estimation tasks", Personality and Social Psychology Bulletin.** DOI 10.1177/01461672952111004. Participants estimated quantities (e.g. lengths, populations) after being shown high or low anchors; the authors proposed an anchoring index (how far the estimate moves relative to the spread of unanchored estimates). Replication status: `replicated`. Source: Many Labs 1 (Klein et al., 2014), which replicated four anchoring items across 36 samples (6,344 participants across all 13 effects in that project). Weighted effect sizes (Cohen's d) were 2.42 (babies born), 2.23 (Mt Everest), 1.79 (Chicago population) and 1.17 (distance to New York) against a pooled original of 0.93, and every sample showed the effect in the expected direction (Table 2, read in the accepted manuscript). The replication used a between-subjects design with random assignment, whereas the original was a test-retest design on 15 questions, so the d values are not strictly like for like. verified: true.
- **Epley and Gilovich (2006), "The anchoring-and-adjustment heuristic: why the adjustments are insufficient", Psychological Science.** DOI 10.1111/j.1467-9280.2006.01704.x. Participants who generated their own anchor adjusted until a plausible value, so they stopped early, and were less likely to stop early when given incentives or warned. Replication status: `not-tested` as a specific claim in large replications that I found. verified: true.
- **Wilson et al. (1996), "A new look at anchoring effects: basic anchoring and its antecedents", Journal of Experimental Psychology: General.** DOI 10.1037/0096-3445.125.4.387. Even arbitrary numbers influenced later estimates, and warnings did not eliminate the effect. Replication status: `not-tested` directly; consistent with Many Labs 1. verified: true.
- **Klein et al. (2018), Many Labs 2, Advances in Methods and Practices in Psychological Science.** DOI 10.1177/2515245918810225. Preregistered replications of 28 findings in 125 samples (15,305 participants, 36 countries and territories). It matters here because it separates two kinds of anchoring: the incidental, environmental anchor of Critcher and Gilovich (2008, original n = 207, d = 0.30; a phone called P97 versus P17) did not replicate (aggregate n = 6,826, d = 0.04, 95% CI -0.01 to 0.09), while the Many Labs 1 numeric anchors did. Source: preprint full text (PsyArXiv 10.31234/osf.io/9654g) read; this study is the replication source. verified: true.

## Common misconceptions
- "Heuristics are always errors." They are usually good enough; the claim is that their mistakes are patterned.
- "Anchoring only works on gullible people or when the anchor is plausible." It appears even with obviously random anchors, and experts show it too.
- "Availability means vivid things are always overestimated." Retrieval ease can be informative, and the effect changes when people have a reason to distrust it.

## Disagreements and open questions
- Is anchoring one process (insufficient adjustment) or several (selective accessibility, numeric priming)? Current reviews (Furnham and Boo, 2011) treat it as a family of mechanisms.
- Critics such as Gigerenzer argued that "representativeness" and "availability" are labels too vague to predict anything (lesson w1-l3).
- Whether availability results transfer from lab questionnaires to real risk perception is still debated.
- Do irrelevant numbers in the environment (not given as an explicit anchor question) bias estimates? The one large test, Many Labs 2, found no effect for the Critcher and Gilovich phone-name anchor, so the strong evidence applies to explicit numeric anchors.

## Visual and lab ideas
- **Anchor spinner (lab w1).** The learner sees a wheel land on a high or low number, then types an estimate for an unrelated quantity (such as the height of Mount Everest in metres). After 10 items the app shows their anchored versus unanchored gap, and a dot plot of high-anchor versus low-anchor groups.
- **Availability bar chart.** The learner recalls as many words starting with a letter as possible in 30 seconds, then compares with an actual count to show retrieval bias.
- **Heuristic swap animation.** A hard question card flips into an easier substitute question card, with the substitute question shown in a different colour.

## Quiz seeds
1. Which heuristic judges likelihood by similarity to a typical case? (a) Anchoring - wrong, that is about a starting number. (b) Availability - wrong, that is ease of recall. (c) **Representativeness** - correct. (d) Satisficing - wrong, that is accepting the first good-enough option.
2. After seeing a high random number, a person gives a high estimate for an unrelated quantity. This shows: (a) availability, wrong; (b) **anchoring**, correct; (c) framing, wrong; (d) base-rate neglect, wrong.
3. Why do plane crashes feel more common than car crashes? (a) They are more common - wrong; (b) **They are easier to bring to mind** - correct; (c) People calculate risk accurately - wrong; (d) Anchoring - wrong.
4. In Many Labs 1, anchoring was: (a) not replicated - wrong; (b) **replicated across samples** - correct; (c) only replicated online - wrong; (d) reversed - wrong.
5. Written: explain why a heuristic can be useful and still produce systematic errors. Model answer: it trades accuracy for speed and effort, matches the environment most of the time, but fails predictably when cues (similarity, ease of recall, a given number) stop tracking the truth.

## Flashcard seeds
- What is a heuristic? A mental shortcut that replaces a hard question with an easier one.
- Representativeness heuristic? Judging probability by similarity to a typical example.
- Availability heuristic? Judging frequency by how easily examples come to mind.
- Anchoring? Estimates pulled toward an initial number, even an irrelevant one.
- Why are heuristic errors "systematic"? They push in the same direction each time because the shortcut relies on a cue that is biased.
- Replication status of anchoring? Replicated strongly (Many Labs 1).
- Epley and Gilovich's account of self-generated anchors? People adjust but stop too early.

## Go deeper
- Primary paper: Tversky and Kahneman (1974), https://doi.org/10.1126/science.185.4157.1124 - the paper that launched the field.
- Book chapter: Gilovich, Griffin and Kahneman (2002), introduction to Heuristics and Biases: The Psychology of Intuitive Judgment, https://doi.org/10.1017/CBO9780511808098.002 - a map of the field after 30 years.
- Free lecture: MIT OpenCourseWare 9.00SC Lecture 13, "Thinking", https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/pages/thinking/ (listed in library/courses/mit-9-00sc-gabrieli-intro-psychology.md; page opened and confirmed). It has a chapter video on representativeness and availability heuristics and one on anchoring, adjustment and framing. Complement: Yale PSYC 110 Lecture 10, https://oyc.yale.edu/psychology/psyc-110/lecture-10 (opened; chapter 5 covers availability bias and base rates). The Kahneman Long Now talk is about System 1 and System 2, so it belongs with lesson w2-l1, not here.

## Sources
tversky1974, tk1973, jk1995, klein2014, klein2018, epley2006, wilson1996, furnham2011, schwarz1991, gilovich2002
