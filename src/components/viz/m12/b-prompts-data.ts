// The essay prompt bank from library/modules/12-capstone/lessons/w4-l2-essay-prompt-bank.md.
// Questions, modules and tensions are from the brief. "reread" lists lessons in those modules whose
// titles match the prompt's topic; they are suggestions for where to start, not a complete reading list.
// "evidence" uses only the five example studies the brief lists, with the badges it gives them.

export type Interest = "brain" | "behaviour" | "philosophy" | "applied";

export type Prompt = {
  q: string;
  modules: string;
  tension: string;
  reread: string[];
  tags: Partial<Record<Interest, number>>;
  evidence?: { who: string; badge: "replicated" | "mixed" | "failed" | "disputed" | "not-tested"; note: string }[];
};

export const PROMPTS: Prompt[] = [
  {
    q: "Is rationality an illusion?",
    modules: "Modules 3, 4, 10, 11",
    tension: "Biases and heuristics (Kahneman) against ecological rationality (Gigerenzer): what normative standard are we using?",
    reread: ["M4 w1-l1", "M4 w1-l3", "M4 w3-l1", "M4 w3-l2", "M3 w7-l2", "M11 w1-l2"],
    tags: { behaviour: 1, philosophy: 2 },
  },
  {
    q: "How much of who you are is chosen?",
    modules: "Modules 2, 6, 10",
    tension: "Behavioural genetics and temperament against free-will debates and personality change.",
    reread: ["M2 w10-l1", "M2 w10-l3", "M6 w4-l2", "M6 w5-l3", "M6 w6-l2", "M10 w4-l1", "M10 w4-l3"],
    tags: { brain: 2, philosophy: 2, applied: 1 },
  },
  {
    q: "Why do good people do harm?",
    modules: "Modules 7, 8, 5",
    tension: "Conformity and obedience studies and their modern critiques against individual dispositions.",
    reread: ["M7 w1-l1", "M7 w1-l2", "M7 w1-l3", "M7 w7-l1", "M6 w5-l2", "M8 w6-l2"],
    tags: { behaviour: 2, philosophy: 1 },
  },
  {
    q: "Can you trust your own memory, perception and introspection?",
    modules: "Modules 2, 3, 12 (W3-L2)",
    tension: "Constructive memory and perception against the practical need to rely on them.",
    reread: ["M2 w6-l3", "M3 w1-l2", "M3 w4-l2", "M3 w4-l3", "M3 w9-l3", "M12 w3-l2"],
    tags: { brain: 2, behaviour: 1, applied: 1 },
    evidence: [{ who: "Nisbett and Wilson 1977", badge: "mixed", note: "people often cannot report the causes of their behaviour" }],
  },
  {
    q: "What does it mean to say a finding \"replicates\"?",
    modules: "Modules 0, 1, 5, 7",
    tension: "Failed replications of ego depletion and social priming versus context sensitivity and hidden moderators.",
    reread: ["M0 w2-l1", "M0 w2-l3", "M1 w4-l1", "M5 w5-l2", "M7 w7-l3", "M8 w2-l3", "M3 w9-l2"],
    tags: { behaviour: 1, philosophy: 1 },
    evidence: [{ who: "Hagger et al. 2016", badge: "failed", note: "multilab ego-depletion replication, d = 0.04" }],
  },
  {
    q: "How should we weigh persuasion and respect for autonomy?",
    modules: "Modules 8, 4, 11",
    tension: "Nudges and influence science (with the publication-bias critique) against the ethics of manipulation.",
    reread: ["M4 w6-l1", "M4 w6-l2", "M8 w4-l1", "M8 w4-l2", "M8 w8-l3", "M11 w4-l1", "M12 w2-l3"],
    tags: { behaviour: 1, philosophy: 1, applied: 2 },
    evidence: [{ who: "Maier et al. 2022", badge: "disputed", note: "no evidence for nudging after adjusting for publication bias" }],
  },
  {
    q: "Is a mental disorder a disease, a pattern or a label?",
    modules: "Modules 9, 1, 11",
    tension: "Biomedical models against social and philosophical critiques; the serotonin debate.",
    reread: ["M9 w1-l1", "M9 w1-l2", "M9 w1-l3", "M9 w7-l1", "M1 w6-l2", "M11 w3-l2", "M11 w3-l3"],
    tags: { brain: 1, philosophy: 2, applied: 1 },
  },
  {
    q: "Could a machine have a mind?",
    modules: "Modules 10, 3, 4",
    tension: "Functionalism and the Chinese room against what evidence of consciousness would even look like.",
    reread: ["M10 w1-l3", "M10 w2-l1", "M10 w7-l1", "M10 w7-l2", "M10 w7-l3", "M3 w10-l1", "M4 w4-l2"],
    tags: { brain: 1, philosophy: 2 },
  },
  {
    q: "What makes a life go well?",
    modules: "Modules 5, 9 (positive psychology), 11",
    tension: "Hedonic wellbeing, meaning, Stoic and existentialist answers against positive-psychology claims and their replication status.",
    reread: ["M5 w4-l2", "M9 w7-l3", "M11 w5-l1", "M11 w6-l3", "M11 w7-l2", "M11 w8-l1", "M11 w8-l3"],
    tags: { philosophy: 2, applied: 2 },
  },
  {
    q: "Is habit the secret of self-change?",
    modules: "Modules 5, 12 (W2), 4",
    tension: "Habit evidence (Lally, Wood) against willpower failures and the weak nudge literature.",
    reread: ["M5 w5-l1", "M5 w5-l2", "M12 w2-l1", "M12 w2-l2", "M12 w2-l3", "M4 w6-l1"],
    tags: { behaviour: 2, applied: 2 },
    evidence: [
      { who: "Webb and Sheeran 2006", badge: "replicated", note: "intention change of d = 0.66 moved behaviour by d = 0.36" },
      { who: "Hagger et al. 2016", badge: "failed", note: "ego depletion did not replicate" },
      { who: "Maier et al. 2022", badge: "disputed", note: "the nudge effect may vanish after bias correction" },
    ],
  },
  {
    q: "Do first impressions deserve trust?",
    modules: "Modules 7, 12 (W1), 4",
    tension: "Thin slices and face judgments against stereotypes and bias.",
    reread: ["M7 w4-l1", "M7 w4-l2", "M12 w1-l1", "M12 w1-l3", "M4 w1-l1", "M4 w3-l3"],
    tags: { behaviour: 2, applied: 1 },
    evidence: [{ who: "Bond and DePaulo 2006", badge: "replicated", note: "lie detection about 54%, near chance" }],
  },
  {
    q: "What can one person know about another mind?",
    modules: "Modules 10 (other minds), 7, 12 (W1)",
    tension: "Philosophical scepticism about other minds against practical person perception.",
    reread: ["M10 w6-l1", "M7 w2-l1", "M12 w1-l1", "M12 w1-l2", "M8 w7-l2"],
    tags: { behaviour: 1, philosophy: 2 },
    evidence: [
      { who: "Bond and DePaulo 2006", badge: "replicated", note: "people spot lies at about 54%" },
      { who: "Nisbett and Wilson 1977", badge: "mixed", note: "even our own causes are often hidden" },
    ],
  },
  {
    q: "Does culture change the brain?",
    modules: "Modules 2, 6, 7",
    tension: "Neuroplasticity and WEIRD samples against universals.",
    reread: ["M2 w4-l2", "M2 w4-l3", "M1 w6-l3", "M7 w7-l3", "M6 w1-l3"],
    tags: { brain: 2, behaviour: 1 },
  },
  {
    q: "Is free will compatible with psychology's causal explanations?",
    modules: "Modules 10, 3, 5",
    tension: "The Libet debate and determinism against compatibilist accounts and the need for responsibility.",
    reread: ["M10 w4-l1", "M10 w4-l2", "M10 w4-l3", "M3 w9-l2", "M5 w5-l1"],
    tags: { brain: 1, philosophy: 2 },
  },
  {
    q: "How should an individual decide when experts disagree?",
    modules: "Modules 0, 4, 11",
    tension: "Base rates, calibration and epistemic humility against the need to act.",
    reread: ["M0 w1-l3", "M0 w2-l3", "M4 w4-l1", "M4 w6-l3", "M11 w3-l1", "M12 w3-l3"],
    tags: { philosophy: 1, applied: 2 },
  },
];
