---
module: 11
week: 3
lesson: 2
title: Popper, falsification and demarcation
objectives:
  - State Hume's problem of induction.
  - Explain falsifiability and its limits (Duhem-Quine).
  - Judge whether a claim is falsifiable.
  - Describe how people actually test hypotheses (confirmation bias).
---

## Hook
Two theories. One says "this medicine will lower blood pressure by at least ten points in most patients". The other says "your life will go well if you stay open to the energies around you". Which one could the world prove wrong? Karl Popper thought that difference is what separates science from non-science.

## Core ideas
1. **The problem of induction (Hume).** Science generalises from observed cases to unobserved ones: the sun has risen daily, so it will rise tomorrow. But no amount of observation logically guarantees the next case, and appealing to "nature has been uniform so far" is itself an inductive argument. So induction cannot be justified without circularity.
2. **Popper's response.** Popper (*Logik der Forschung*, German original dated 1935 in SEP and Open Library, though first printed in late 1934 on some accounts; English translation 1959) accepted Hume's criticism of induction and held that induction is never actually used in science (SEP "Karl Popper"). He said science does not proceed by induction anyway. Scientists propose bold conjectures and try hard to refute them. A theory is scientific if it forbids some possible observations, i.e. it is **falsifiable**.
3. **Asymmetry.** No number of white swans proves "all swans are white", but one black swan refutes it. Falsification is logically tidy, matching modus tollens (w1-l2).
4. **Demarcation.** Popper wanted a criterion separating science from pseudo-science. He was motivated by comparing Einstein's theory (which made a risky prediction about light bending at the 1919 eclipse) with Freudian and Marxist theories, which he thought could absorb any observation.
5. **Corroboration, not confirmation.** A theory that survives severe tests is *corroborated* (tentatively preferred), never proven.
6. **Problems with naive falsificationism.**
   - *Duhem-Quine thesis*: theories are tested in bundles with auxiliary assumptions (about instruments, conditions). A failed prediction tells you something in the bundle is wrong, not which part. Quine (1951) generalised this. (The SEP Popper entry does not name Duhem-Quine but covers the related auxiliary-hypotheses objection through Putnam and Lakatos's "protective belt".)
   - *Probabilistic theories* (much of psychology and medicine) forbid nothing absolutely, only make outcomes unlikely.
   - *Actual practice*: scientists often keep a theory despite anomalies, sometimes rightly. Lakatos and Kuhn (w3-l3) take this up.
   - *Demarcation is fuzzy*: some well-regarded claims are hard to falsify directly (parts of evolutionary biology or string theory).
7. **How people test ideas.** Wason (1960) gave participants the triple 2, 4, 6 and asked them to discover the rule by proposing triples. Many proposed only triples fitting their guess ("increasing intervals of two"), got "yes", and announced the wrong rule. In Wason's data only 6 of 29 gave the correct rule at their first announcement, and those 6 had tested more negative instances (read in the 1960 paper). They sought confirmation rather than refutation. Later work (Klayman and Ha, 1987) argues that a *positive test strategy* is often sensible, and only a mistake when the hypothesis is narrower than the truth.
8. **Take-away for the learner.** Ask of any claim: what observation would count against it? If the answer is "none", the claim may be unfalsifiable. But also ask whether the failure of a prediction points at the theory or at an auxiliary assumption.

## Key studies
- **Popper, K. (1959)**, *The Logic of Scientific Discovery*, Hutchinson (translation of *Logik der Forschung*, 1934). Argument: falsifiability as demarcation; science as conjecture and refutation. SEP confirms the 1919 eclipse contrast with Freud, Adler and Marx, the asymmetry between verification and falsification, and corroboration. Objections: auxiliary hypotheses and Lakatos's protective belt (SEP); scientists do not abandon theories at the first anomaly; "unfalsifiable" is too crude a label. Verified: true for the content as reported by SEP; Open Library lists the German original (*Logik der Forschung*, 1935) but I did not find the 1959 Hutchinson English edition in its search, so that edition detail rests on SEP only; the book itself was not read.
- **Quine, W. V. O. (1951)**, "Main trends in recent philosophy: two dogmas of empiricism", *Philosophical Review* 60(1):20-43. DOI 10.2307/2181906 (verified by Crossref). Argument: statements face experience as a connected web, not one by one. Objection: threatens the notion that experiments are decisive but is itself debated.
- **Wason, P. C. (1960)**, "On the failure to eliminate hypotheses in a conceptual task", *Quarterly Journal of Experimental Psychology* 12(3):129-140. DOI 10.1080/17470216008416717 (DOI and title confirmed through Semantic Scholar; the paper is also at a free PDF I read). Design: 29 psychology undergraduates (17 men, 12 women) were told that 2, 4, 6 fit a simple rule and proposed triples to discover it; the experimenter's rule was any three numbers in increasing order. Finding: only 6 of 29 gave the correct rule at their first announcement; those who announced a wrong first rule (usually a narrower one such as "increasing intervals of two") had tested fewer negative instances. Replication status: replicated in many forms according to general literature, though interpretation varies (see Klayman and Ha); I did not independently check a named replication. Not in replication-status.json.
- **Mynatt, C. R., Doherty, M. E. and Tweney, R. D. (1977)**, "Confirmation bias in a simulated research environment: an experimental study of scientific inference", *Quarterly Journal of Experimental Psychology* 29:85-95. DOI 10.1080/00335557743000053 (verified). Finding (abstract): in a computer-controlled simulated research environment, subjects first formed hypotheses; the main finding was strong evidence of a confirmation bias, a failure to choose environments that allow tests of alternative hypotheses. A secondary review describes the task as firing particles at shapes to discover the laws governing them. Sample size: not confirmed. Replication status: mixed is my judgement from the Klayman and Ha argument that positive tests are not always biased; I did not confirm specific later studies showing more disconfirmation seeking, so this status is unconfirmed.
- **Klayman, J. and Ha, Y.-W. (1987)**, "Confirmation, disconfirmation, and information in hypothesis testing", *Psychological Review* 94(2):211-228. DOI 10.1037/0033-295X.94.2.211 (verified). Argument (abstract): many phenomena labelled confirmation bias are better explained by a general positive test strategy, testing cases expected to have the property of interest; it can be a very good heuristic under realistic conditions but can lead to systematic errors or inefficiencies, and people use it as a default when task information is lacking or cognitive demands are high. Status: theoretical, widely cited.
- **Open Science Collaboration (2015)**, "Estimating the reproducibility of psychological science", *Science* 349:aac4716. DOI 10.1126/science.aac4716 (verified). Relevance: a modern, large-scale attempt to test psychology's claims. 100 studies from three psychology journals were replicated. Replication effects were about half the size of the originals; 97 percent of originals had significant results versus 36 percent of replications; 47 percent of original effect sizes fell within the replication's 95 percent interval; 39 percent were subjectively rated as replicated (abstract, Europe PMC). The replication library lists this as mixed.

## Common misconceptions
- "Popper said science proves theories false and that is all." He also stressed bold, informative theories and severe tests.
- "A theory that cannot be falsified is false." It may simply not be scientific, or it may be a different type of claim (mathematical, philosophical).
- "Falsification is how scientists really work." Actual practice is messier (next lesson).
- "Confirmation bias means we never seek disconfirmation." People do, depending on task and training.
- "Freud's theories were refuted by Popper." Popper argued that they were not testable; many modern analysts respond that some parts are testable.

## Disagreements and open questions
- Is there a clean demarcation criterion? Most philosophers today doubt there is a single one (the SEP entry on science and pseudo-science is at https://plato.stanford.edu/entries/pseudo-science/ ; I did not read it, so the names Laudan, Pigliucci and Hansson are unconfirmed here).
- Is induction justifiable? Bayesian, reliabilist and pragmatic responses exist; none is universally accepted (SEP "The problem of induction", https://plato.stanford.edu/entries/induction-problem/, URL verified).
- Should scientists seek to confirm or refute? Bayesian philosophers of science say both matter, in proportion to how surprising a result would be.

## Visual and lab ideas
- **The 2-4-6 game.** The learner types triples, gets "fits" or "does not fit", and tries to name the rule. Afterwards a timeline marks which triples were confirming tests versus potential falsifiers, and the app reveals whether the learner could have ended earlier.
- **Falsifiability sorter.** Statements (original, varied: "all metals expand when heated", "everything happens for a reason", etc.) the learner sorts into testable and untestable, with an explanation for borderline cases.
- **Duhem knot.** A diagram of a prediction depending on three assumptions; when the test fails, the learner picks which assumption to blame and sees how many answers are defensible.

## Quiz seeds
1. Popper's criterion of demarcation is: (a) verifiability; (b) falsifiability; (c) popularity; (d) mathematical form. Answer b.
2. Hume's problem of induction says: (a) induction is always false; (b) no observation can logically guarantee the next case; (c) science needs no evidence; (d) logic is unreliable. Answer b.
3. The Duhem-Quine thesis implies that a failed prediction: (a) always refutes the main theory; (b) refutes a bundle of theory plus assumptions; (c) is impossible; (d) proves induction. Answer b.
4. In the 2-4-6 task, many people: (a) tested only triples fitting their hypothesis; (b) refused to answer; (c) always found the rule; (d) used negation tests. Answer a.
5. Written: Give a claim you hear in everyday life that is hard to falsify and explain what observation, if any, would count against it.

## Flashcard seeds
- What is falsifiability? A claim is falsifiable if some possible observation would count against it.
- What is the problem of induction? Past cases cannot logically guarantee future ones.
- Who proposed falsification as demarcation? Karl Popper.
- Corroboration? Surviving severe tests, giving tentative support but never proof.
- Duhem-Quine in one line? Theories are tested together with auxiliary assumptions.
- What is a positive test strategy? Testing cases you expect to fit your hypothesis.
- What did Wason's 2-4-6 task show? People often test only confirming cases.
- What is confirmation bias? Seeking or favouring evidence that supports what you already think.

## Go deeper
- Paper: Klayman and Ha (1987), doi 10.1037/0033-295X.94.2.211.
- Book chapter: Stanford Encyclopedia of Philosophy, "Karl Popper", https://plato.stanford.edu/entries/popper/ (free).
- Lecture video: Crash Course Philosophy #8, "Karl Popper, Science, and Pseudoscience", https://thecrashcourse.com/courses/karl-popper-science-and-pseudoscience-crash-course-philosophy-8/ (free; title and page load confirmed, content not watched).

## Sources
popper1959, quine1951, wason1960, mynatt1977, klayman1987, osc2015, sep-popper, sep-induction-problem, sep-scientific-method, crashcourse
