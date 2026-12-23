---
module: 5
week: 2
lesson: 2
title: Reward, prediction error, and wanting versus liking
objectives:
  - Describe Olds and Milner's discovery of brain self-stimulation
  - Explain dopamine reward prediction error with a simple example
  - Distinguish wanting from liking and explain why it matters for addiction
---

## Hook
Why can you crave a snack, eat it, and feel oddly disappointed? Wanting something and enjoying it seem to be separate things, and the brain's reward system treats them that way.

## Core ideas
1. **Self-stimulation.** Olds and Milner (1954) found that rats would press a lever to receive electrical stimulation of certain brain regions, including the septal area. This was read as discovering a "pleasure centre". Later work showed that the story is more complex (below).
2. **Dopamine and the reward pathway.** Neurons in the midbrain release dopamine into the nucleus accumbens and prefrontal cortex. This mesolimbic pathway is involved in learning from reward and in motivation. A neurotransmitter, defined in module 2, is a chemical signal between neurons.
3. **Reward prediction error.** Schultz, Dayan and Montague (1997) summarised recordings from dopamine neurons in monkeys. (The abstract says dopamine neurons' output signals errors in predictions of rewarding events; the details that follow, the burst moving to the cue and the dip on omission, are the standard account from the paper and the wider literature and were not re-checked line by line.) When an unexpected reward arrives, the neurons fire a burst. After the animal has learned that a cue predicts the reward, the burst moves to the cue and the expected reward itself triggers little. If an expected reward is omitted, firing dips below baseline. So dopamine neurons seem to signal "better or worse than predicted", a **prediction error**, which matches a learning rule from computer science (temporal-difference learning).
4. **A worked example.** Suppose you expect a coffee to give 5 points of pleasure and get 7: error = +2, the value of the cue goes up. Get 5: error 0, no change. Get 3: error -2, the value goes down. Over repeated trials the predictions settle.
5. **Wanting versus liking.** Kent Berridge and Terry Robinson (1998, 2016) argue that dopamine is not mainly about pleasure ("liking"), which depends on smaller opioid and other hotspot circuits, but about **incentive salience**, "wanting" that makes cues and rewards attractive. In rats, depleting dopamine by up to 99 percent in the nucleus accumbens and neostriatum left the animals' taste-reactivity measure of pleasure intact (Berridge & Robinson 1998, abstract as reported by PubMed and a web summary), although the animals no longer sought rewards as before. Conversely, amphetamine injected into the accumbens increased cue-triggered pursuit of sucrose "wanting" without increasing "liking" (Wyvell & Berridge, 2000, abstract read).
6. **Why it matters for addiction.** Incentive-sensitisation theory says repeated drug use can sensitise the wanting system so cues trigger intense craving, even when the drug is no longer much enjoyed. This helps explain compulsion without pleasure.
7. **Newer work.** Hamid and colleagues (2016) measured dopamine release in the rat nucleus accumbens at several timescales (abstract read). Minute-by-minute dopamine covaried with reward rate and motivational vigour; second-by-second release encoded an estimate of discounted future reward (a value function); and changing dopamine altered willingness to work and reinforced preceding choices by encoding temporal-difference prediction errors. The authors conclude that one rapidly changing signal, the reward available for investment of effort, serves both learning and motivation.

## Key studies
- **Olds & Milner (1954)**, "Positive reinforcement produced by electrical stimulation of septal area and other regions of rat brain", *Journal of Comparative and Physiological Psychology* 47(6), 419-427. DOI 10.1037/h0058775. Design: rats with implanted electrodes pressing levers. Sample size: not confirmed (no abstract is available in Europe PMC or Semantic Scholar). **Replication status: replicated** in the sense that self-stimulation has been shown many times (general knowledge; no replication source read), though the "pleasure" interpretation is **disputed**: Berridge & Kringelbach (2015, abstract read) say classic pleasure electrodes and the mesolimbic dopamine system "may not generate pleasure after all". Verified: true.
- **Schultz, Dayan & Montague (1997)**, "A neural substrate of prediction and reward", *Science* 275(5306), 1593-1599. DOI 10.1126/science.275.5306.1593. A review and model drawing on primate recordings. **Replication status: replicated** across many labs and species for the broad prediction-error idea, though interpretations and exceptions are debated (Hamid et al., 2016; Salamone & Correa, 2012). Verified: true.
- **Berridge & Robinson (1998)**, "What is the role of dopamine in reward: hedonic impact, reward learning, or incentive salience?", *Brain Research Reviews* 28(3), 309-369. DOI 10.1016/S0165-0173(98)00019-8. Review of animal evidence including a new depletion study (6-hydroxydopamine, up to 99 percent dopamine depletion in nucleus accumbens and neostriatum; taste reactivity used to index liking). **Replication status: mixed** (the 'mixed' label is from the earlier draft; Berridge & Robinson 2016, abstract read, reports evidence 'has continued to grow' for the theory). The extension to human pleasure and the exact role of dopamine remain debated. Verified: true.
- **Berridge & Robinson (2016)**, "Liking, wanting, and the incentive-sensitization theory of addiction", *American Psychologist* 71(8), 670-679. DOI 10.1037/amp0000059. Review. Verified: true.
- **Berridge & Kringelbach (2015)**, "Pleasure systems in the brain", *Neuron* 86(3), 646-664. DOI 10.1016/j.neuron.2015.02.018. Review of the circuits of liking (abstract read: liking is generated by a smaller set of hedonic hot spots within limbic circuitry; wanting by a large distributed system). Verified: true.
- **Wyvell & Berridge (2000)**, "Intra-accumbens amphetamine increases the conditioned incentive salience of sucrose reward: enhancement of reward 'wanting' without enhanced 'liking' or response reinforcement", *Journal of Neuroscience* 20(21), 8122-8130. DOI 10.1523/JNEUROSCI.20-21-08122.2000. Rat experiment; abstract read. Verified: true.
- **Hamid et al. (2016)**, "Mesolimbic dopamine signals the value of work", *Nature Neuroscience* 19(1), 117-126. DOI 10.1038/nn.4173. Design: rodent decision-making with microdialysis and voltammetry. **Replication status: not-tested** directly; fits other findings. Verified: true.

## Common misconceptions
- "Olds and Milner found the pleasure centre." The animals might have been "wanting" more rather than "liking"; the evidence is ambiguous.
- "Dopamine is the pleasure chemical." See the next lesson.
- "Prediction error means dopamine only codes surprise." It also relates to motivation, vigour and effort.
- "Addiction is just too much pleasure." Craving can persist or grow while liking declines.

## Disagreements and open questions
- Is dopamine's core role learning (prediction error), motivation (wanting, vigour) or both through one signal?
- How well do rodent liking and wanting measures carry over to humans?
- Do different dopamine cell groups serve different functions?

## Visual and lab ideas
- **Prediction error simulator (Week 2 lab):** a learner agent sees a tone followed by a reward with some probability. The learner changes the reward size and probability and watches a chart of the prediction error per trial move from the reward time to the cue time, and flip negative when the reward is omitted.
- **Wanting vs liking sliders:** the learner adjusts dopamine, opioid and learning levels and sees the effect on "seeking" and "enjoying" meters in a simplified rat model, with a note that it is a cartoon.
- **Quick demo:** rate how much you want a snack before eating, and how much you liked it after, then see your average gap.

## Quiz seeds
1. A reward arrives that is bigger than expected. Dopamine neurons: (a) dip (wrong); (b) **fire a burst (positive prediction error)**; (c) do nothing (wrong); (d) stop permanently (wrong).
2. After learning, the dopamine burst moves to: (a) **the cue that predicts the reward**; (b) the reward only (wrong); (c) the end of the day (wrong); (d) the spinal cord (wrong).
3. Berridge's "wanting" refers to: (a) enjoyment of taste (wrong, that is liking); (b) **incentive salience that motivates pursuit**; (c) memory (wrong); (d) sleep (wrong).
4. Which fits incentive-sensitisation? (a) More pleasure means more addiction (wrong); (b) **Cue-triggered wanting grows even if liking does not**; (c) Dopamine decreases forever (wrong); (d) Addiction does not involve the brain (wrong).
5. Written: Use the example of a notification sound on your phone to explain wanting versus liking.

## Flashcard seeds
- Q: Olds and Milner's key finding? A: Rats pressed levers for brain stimulation.
- Q: What is a reward prediction error? A: The difference between actual and expected reward.
- Q: What happens to dopamine firing when an expected reward is omitted? A: It dips below baseline.
- Q: What is incentive salience? A: The motivational pull of a cue or reward ("wanting").
- Q: Wanting depends mostly on which system? A: Mesolimbic dopamine.
- Q: Liking depends on? A: Smaller hedonic hotspot circuits within limbic regions, not mainly on dopamine.
- Q: What does incentive-sensitisation theory propose? A: Addiction arises when cue-triggered wanting is amplified.
- Q: What did Hamid et al. (2016) add? A: Dopamine tracked reward rate and vigour over minutes and an estimate of future reward and prediction errors over seconds, tying learning and motivation together.

## Go deeper
- Paper: Berridge & Robinson (2016), https://doi.org/10.1037/amp0000059, short and readable.
- Chapter: OpenStax Psychology 2e, chapter 10 (motivation) and the learning chapter on reward, https://openstax.org/books/psychology-2e/pages/10-introduction.
- Lecture: no free lecture on reward prediction error or wanting versus liking was found and confirmed in the course library (syllabus-gaps.md lists dopamine as unconfirmed). For background, Berridge's lab overview of liking and wanting is at https://sites.lsa.umich.edu/berridge-lab/research-overview/neuroscience-of-linking-and-wanting/ (appears in search results; automated fetch returns 403).

## Sources
olds1954, schultz1997, berridge1998, berridge2016, berridge2015, hamid2016, wyvell2000, berridge-lab, openstax-psych2e-ch10
