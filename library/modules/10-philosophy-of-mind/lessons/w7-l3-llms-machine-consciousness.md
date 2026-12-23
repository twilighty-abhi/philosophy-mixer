---
module: 10
week: 7
lesson: 3
title: Could a language model be conscious?
objectives:
  - Explain the indicator-properties approach (Butlin et al.).
  - Explain the "stochastic parrots" critique.
  - Distinguish intelligence, understanding and consciousness.
---

## Hook
A chatbot says, "I feel sad when you leave." Should that sentence count as evidence of anything? Before answering, ask what such a system would say whether or not it felt anything.

## Core ideas
1. **Three questions, not one.** *Intelligence*: can it solve problems? *Understanding*: do its states mean something to it? *Consciousness*: is there something it is like to be it? A system could show the first without the second or third. This lesson is about the third.
2. **The risk of being fooled.** Language models are trained on human text full of talk about feelings. They can produce such talk fluently, so their self-reports are weak evidence (the ELIZA effect, lesson 1). The opposite risk exists too: dismissing a system that does have some form of experience.
3. **Stochastic parrots** (Bender, Gebru, McMillan-Major and Shmitchell, 2021). A language model is likened to a system that stitches together sequences of linguistic forms based on probabilities, without reference to meaning. They emphasise social and environmental risks and warn against reading minds into text generators. Critics reply that larger models display capabilities not captured by "parroting"; the dispute about how to describe their internal workings remains open.
4. **The theory-based approach** (Butlin et al., 2023). Instead of asking the system, take the leading scientific theories of consciousness (week 3), derive from each a list of **indicator properties** (architectural or functional features), and check whether a system has them. They assume computational functionalism (consciousness depends on the right kind of computation, not the substrate), which is itself a contested assumption.
5. **Their conclusion.** For the systems they examined, no current AI systems are conscious, but there are no obvious technical barriers to building systems that would satisfy many indicators.
6. **Examples of indicators.** From workspace theory: a limited-capacity workspace and broadcast to many modules. From higher-order theories: metacognitive monitoring that distinguishes reliable perception from noise. From predictive processing: models that predict their own sensory input. From attention schema theory: a model of its own attention. Embodiment and agency are also considered.
7. **Chalmers (2023)** asked "Could a large language model be conscious?" and weighed reasons for and against. His assessment (abstract of arXiv:2303.07103, read) is that it is "somewhat unlikely" that current large language models are conscious, because of missing features such as recurrent processing, a global workspace and unified agency, but that we should take seriously the possibility that successors may be conscious in the not-too-distant future. Treat that as one expert's estimate.
8. **Theories disagree.** IIT implies conventional digital computers have little consciousness whatever software runs, while functionalist theories could allow it. So the answer depends on which theory (and which philosophy of mind from week 1) is right.
9. **Why it matters.** If AI systems could suffer, creating and deleting them would carry moral weight (Birch's framework in week 6 extends to this). Policy discussions are under way, but there is no consensus.

## Key studies
- **Butlin, P. et al. (2023). Consciousness in artificial intelligence: insights from the science of consciousness. arXiv:2308.08708.** Nineteen authors including Butlin, Long, Bengio, Birch, Fleming, Frith, Mudrik and Schwitzgebel (arXiv list read). Method: derive indicators from theories (recurrent processing, global workspace, higher-order, predictive processing, attention schema); assess current systems. Result: the abstract says current AI systems are not conscious and that there are no obvious technical barriers to building systems that satisfy the indicators. Replication status: not applicable (conceptual framework); the preprint has been widely discussed, not tested empirically. Verified: true (arXiv page read).
- **Bender, E. M., Gebru, T., McMillan-Major, A., & Shmitchell, S. (2021). On the dangers of stochastic parrots: can language models be too big? *Proceedings of FAccT '21*.** DOI 10.1145/3442188.3445922. Position paper. Verified: true (Crossref).
- **Chalmers, D. J. (2023). Could a large language model be conscious? arXiv:2303.07103.** Argues for evidence-based assessment, lists reasons for and against; also appeared in *Boston Review* (9 August 2023). Verified: true (arXiv page read).
- **Seth, A., & Bayne, T. (2022). Theories of consciousness. *Nature Reviews Neuroscience*.** Background on the theories used as indicators. Verified: true (Europe PMC: *Nature Reviews Neuroscience*, 23, 439-452).

## Common misconceptions
- "If it says it is conscious, it is." Its fluency is predicted by its training.
- "If it is only statistics, it cannot understand." Human brains also compute; what matters is argued, not obvious.
- "Experts agree LLMs are not conscious." Most are sceptical about current models, but opinion about future systems and which theory is right is divided.

## Disagreements and open questions
- Is computational functionalism true?
- Does substrate (biology) matter for consciousness?
- How should we act under uncertainty about AI sentience?

## Visual and lab ideas
- **Indicator checklist (Lab 7).** A grid of indicator properties from workspace, higher-order and predictive theories. The learner scores three imaginary systems (a lookup-table chatbot, a language model with a scratchpad, a robot with a workspace-like architecture) and sees how total scores differ by theory.
- **Parrot or mind slider.** The learner reads paired outputs (scripted examples) and rates whether the evidence for understanding goes up, then reads an explanation of why the same output has multiple explanations.
- **Theory vote.** The learner picks a theory from week 3, and the tool shows what it says about each system.

## Quiz seeds
1. Butlin et al. derive indicators from (a) scientific theories of consciousness; (b) system self-reports; (c) IQ scores; (d) Turing tests. Answer: a.
2. Their conclusion about current AI is (a) several are conscious; (b) none appear conscious, but future systems might qualify; (c) conscious is impossible; (d) conscious is proven. Answer: b.
3. "Stochastic parrots" warns that (a) models can output fluent text without grounding in meaning; (b) parrots are intelligent; (c) models are too small; (d) text is random. Answer: a.
4. IIT's implication for digital computers is (a) they are as conscious as the brain; (b) little consciousness because of hardware causal structure; (c) none ever; (d) unknown. Answer: b.
5. Written: Explain why a system's claim "I am conscious" is weak evidence and what could count as stronger evidence.

## Flashcard seeds
- Q: Indicator properties? A: Features derived from theories that suggest consciousness if present.
- Q: Computational functionalism? A: Consciousness depends on the right computation, not substrate.
- Q: Butlin et al. conclusion? A: No current system is conscious; no obvious barrier to future ones.
- Q: Stochastic parrots? A: Language models stitch text from patterns without grounded meaning.
- Q: Chalmers's 2023 view? A: Current LLMs are "somewhat unlikely" to be conscious; successors might be serious candidates.
- Q: Why are self-reports weak? A: Models trained on human text produce such talk regardless.
- Q: Why does it matter? A: Possible moral status of artificial systems.

## Go deeper
- Paper: Butlin et al. (2023), https://arxiv.org/abs/2308.08708.
- Book chapter: SEP "Ethics of Artificial Intelligence and Robotics" (https://plato.stanford.edu/entries/ethics-ai/) and Birch (2024), open access (https://doi.org/10.1093/9780191966729.001.0001).
- Lecture: no free video lecture on machine consciousness was found in the course library; Chalmers (2023) paper (https://arxiv.org/abs/2303.07103) is the reading.

## Sources
butlin2023, bender2021, chalmers2023, sethbayne2022, birch2024, jonesbergen2025, sep_ethics_ai
