// The links between modules, transcribed from library/modules/12-capstone/connections.md
// (checked against every module's lesson files on 2026-12-23). Ranges such as "M5 w1-l1 to M5 w1-l3"
// are written out in full. Lesson codes are resolved to real lessons by lessonRef in b-lessons.ts.

export const MODULES: { n: number; short: string; name: string }[] = [
  { n: 0, short: "0", name: "Orientation" },
  { n: 1, short: "1", name: "Foundations" },
  { n: 2, short: "2", name: "Brain and biology" },
  { n: 3, short: "3", name: "Cognition" },
  { n: 4, short: "4", name: "Judgment and decisions" },
  { n: 5, short: "5", name: "Emotion and motivation" },
  { n: 6, short: "6", name: "Development and personality" },
  { n: 7, short: "7", name: "Social psychology" },
  { n: 8, short: "8", name: "Influence and persuasion" },
  { n: 9, short: "9", name: "Mental health" },
  { n: 10, short: "10", name: "Philosophy of mind" },
  { n: 11, short: "11", name: "Philosophy for living and thinking" },
  { n: 12, short: "12", name: "Capstone" },
  { n: 13, short: "13", name: "Additional topics" },
];

export type Link = { from: number[]; to: number[]; title: string; why: string; codes: string[] };

export const LINKS: Link[] = [
  {
    from: [11], to: [0, 1, 12], title: "How to know things",
    why: "Logic, epistemology and philosophy of science (what counts as knowledge, falsification, good argument) underpin methods, replication and synthesis.",
    codes: ["M11 w3-l2", "M11 w3-l3", "M0 w2-l3", "M1 w4-l1", "M12 w4-l1"],
  },
  {
    from: [2], to: [3], title: "Brain to cognition",
    why: "Networks and regions support attention, memory and language; lesion and imaging methods produced many classic findings.",
    codes: ["M2 w3-l2", "M2 w4-l1", "M2 w5-l1", "M2 w5-l2", "M2 w5-l3", "M3 w1-l1", "M3 w3-l1"],
  },
  {
    from: [2], to: [5], title: "Brain to emotion",
    why: "Fear and reward circuits, neurotransmitters and drugs ground emotion and motivation; this links to the dopamine myths.",
    codes: ["M2 w2-l2", "M2 w2-l3", "M5 w2-l1", "M5 w2-l2", "M5 w2-l3"],
  },
  {
    from: [2], to: [9], title: "Brain to mental health",
    why: "Neurotransmitters, plasticity and stress biology feed accounts of depression, psychosis, addiction and medication.",
    codes: ["M2 w2-l3", "M2 w4-l2", "M2 w9-l1", "M9 w3-l1", "M9 w4-l2", "M9 w5-l2", "M9 w7-l1"],
  },
  {
    from: [2], to: [10], title: "Brain to philosophy of mind",
    why: "Neural correlates and the limits of fMRI frame the mind-body problem and theories of consciousness; qualia and the hard problem start from perceptual experience.",
    codes: ["M2 w5-l3", "M2 w6-l1", "M2 w6-l2", "M2 w6-l3", "M10 w1-l2", "M10 w2-l1", "M10 w2-l2", "M10 w3-l1"],
  },
  {
    from: [2], to: [3, 4], title: "Perception as inference",
    why: "Illusions and perceptual inference show that perception is constructive; this leads to predictive processing in Module 4. Inattentional and change blindness are the cognitive counterpart.",
    codes: ["M2 w6-l3", "M4 w4-l2", "M3 w1-l2"],
  },
  {
    from: [2], to: [3, 5, 9], title: "Sleep and stress",
    why: "Sleep loss alters attention, memory and mood; stress physiology links to anxiety, trauma and health.",
    codes: ["M2 w8-l2", "M2 w9-l1", "M2 w9-l2", "M3 w1-l1", "M5 w3-l1", "M9 w2-l1", "M9 w3-l3"],
  },
  {
    from: [2], to: [6, 7, 9, 13], title: "Genes and evolution",
    why: "Heritability, twin studies and GWAS inform personality, development and disorders; evolutionary psychology and its critics tie to social behaviour.",
    codes: ["M2 w10-l1", "M2 w10-l2", "M2 w10-l3", "M2 w9-l3", "M6 w5-l3", "M9 w2-l3", "M9 w5-l2", "M13 w1-l3", "M7 w5-l1"],
  },
  {
    from: [3], to: [4], title: "Thinking and choosing",
    why: "Limited attention and memory help explain heuristics; dual-process ideas relate to automatic and controlled processing.",
    codes: ["M3 w1-l1", "M3 w2-l1", "M3 w7-l2", "M4 w1-l1", "M4 w2-l1"],
  },
  {
    from: [3], to: [5, 12], title: "Learning to habits",
    why: "Reward learning underlies habit formation, which Module 12 applies to behaviour change.",
    codes: ["M3 w5-l1", "M3 w5-l2", "M5 w2-l2", "M5 w5-l1", "M12 w2-l2"],
  },
  {
    from: [3], to: [10, 12], title: "Consciousness and introspection",
    why: "Empirical work on awareness meets philosophical theories of consciousness; metacognition and introspection link to the personal model.",
    codes: ["M3 w9-l2", "M3 w9-l3", "M3 w10-l1", "M3 w10-l2", "M10 w3-l1", "M10 w3-l2", "M10 w3-l3", "M12 w3-l2"],
  },
  {
    from: [4], to: [8], title: "Biases as levers",
    why: "Framing, anchoring and loss aversion are levers in persuasion and dark patterns; knowing them helps you resist.",
    codes: ["M4 w1-l1", "M4 w2-l3", "M8 w2-l3", "M8 w3-l3", "M8 w4-l2", "M8 w8-l1"],
  },
  {
    from: [4], to: [2, 5, 10], title: "Predictive processing",
    why: "The \"Bayesian brain\" frame is offered as a way to unify perception, learning, emotion and some consciousness theories. Its claims should be treated as hypotheses.",
    codes: ["M4 w4-l2", "M4 w4-l3", "M2 w6-l3", "M5 w1-l3", "M5 w2-l2", "M10 w3-l2"],
  },
  {
    from: [3, 4], to: [12], title: "Forecasting and calibration",
    why: "Calibration and forecasting research are the basis for testing a personal model.",
    codes: ["M4 w6-l3", "M3 w10-l2", "M3 w10-l3", "M12 w3-l3"],
  },
  {
    from: [5], to: [7, 8, 9], title: "Emotion theories applied",
    why: "Emotion theories feed work on prejudice, persuasion (fear appeals) and mood and anxiety disorders.",
    codes: ["M5 w1-l1", "M5 w1-l2", "M5 w1-l3", "M7 w4-l1", "M8 w2-l2", "M9 w2-l1", "M9 w2-l3"],
  },
  {
    from: [5], to: [12], title: "Motivation and self-change",
    why: "Self-determination theory, habit and the ego depletion debate shape evidence-based behaviour change.",
    codes: ["M5 w4-l2", "M5 w5-l1", "M5 w5-l2", "M5 w5-l3", "M12 w2-l1", "M12 w2-l2", "M12 w2-l3"],
  },
  {
    from: [6], to: [7, 9], title: "Attachment and moral development",
    why: "Attachment and moral development inform relationships and clinical risk.",
    codes: ["M6 w2-l1", "M6 w2-l2", "M6 w2-l3", "M7 w5-l2", "M9 w3-l3", "M6 w3-l1", "M6 w3-l2", "M6 w3-l3", "M7 w6-l2"],
  },
  {
    from: [6], to: [7, 9, 12], title: "Personality",
    why: "The person-situation debate links to social psychology; trait models underlie personality disorder research and person perception accuracy.",
    codes: ["M6 w5-l1", "M6 w5-l2", "M7 w1-l3", "M9 w5-l3", "M12 w1-l1"],
  },
  {
    from: [6], to: [2, 9, 10], title: "Nature and nurture",
    why: "Shared with behavioural genetics and clinical risk; the determinism and responsibility questions sit in Module 10.",
    codes: ["M6 w5-l3", "M2 w10-l3", "M9 w2-l3", "M10 w4-l1", "M10 w4-l3"],
  },
  {
    from: [7], to: [8], title: "Social influence to persuasion",
    why: "Conformity, obedience, dissonance and attitudes are the base science of persuasion, cults and coercive control.",
    codes: ["M7 w1-l1", "M7 w1-l2", "M7 w2-l2", "M7 w2-l3", "M8 w1-l2", "M8 w6-l1", "M8 w6-l2"],
  },
  {
    from: [7, 3, 5, 8, 0, 1], to: [12], title: "Reading people",
    why: "Attribution, stereotypes and the implicit bias debate meet person perception and face judgments, together with attention and memory, emotion expression, lie detection, and evidence and validity.",
    codes: ["M7 w2-l1", "M7 w4-l1", "M7 w4-l2", "M3 w1-l1", "M3 w3-l3", "M8 w7-l2", "M8 w7-l3", "M5 w1-l2", "M5 w3-l3", "M0 w2-l3", "M1 w5-l1", "M12 w1-l1", "M12 w1-l3"],
  },
  {
    from: [3, 4, 8, 9, 11, 0], to: [12], title: "Behaviour change",
    why: "Learning, nudges and biases, CBT techniques and replication caution all feed the behaviour-change lessons.",
    codes: ["M3 w5-l1", "M3 w5-l2", "M3 w5-l3", "M4 w6-l1", "M4 w6-l2", "M8 w4-l1", "M9 w6-l2", "M11 w5-l2", "M0 w2-l3", "M12 w2-l1", "M12 w2-l2", "M12 w2-l3"],
  },
  {
    from: [6, 11], to: [11], title: "Moral psychology and ethics",
    why: "Moral intuition research (Haidt-style) sits in Modules 6 and 11, not 7, and interacts with philosophical ethics.",
    codes: ["M6 w3-l2", "M11 w4-l3", "M11 w4-l1", "M11 w4-l2"],
  },
  {
    from: [8], to: [9, 3], title: "Coercion, confessions and memory",
    why: "Coercive control and gaslighting connect to trauma research; false confessions connect to memory research.",
    codes: ["M8 w6-l1", "M8 w6-l3", "M9 w3-l3", "M8 w7-l1", "M3 w4-l2", "M3 w4-l3"],
  },
  {
    from: [8], to: [11], title: "Resisting persuasion and critical thinking",
    why: "Fallacies, inoculation theory and media literacy are shared skills.",
    codes: ["M8 w5-l3", "M8 w8-l2", "M8 w8-l3", "M11 w1-l3", "M11 w2-l1"],
  },
  {
    from: [9], to: [1, 11], title: "What counts as a disorder",
    why: "What counts as a disorder is a conceptual question (philosophy of science) as well as a clinical one, and there are ethics of treatment.",
    codes: ["M9 w1-l1", "M9 w1-l2", "M1 w6-l2", "M11 w3-l2", "M11 w3-l3"],
  },
  {
    from: [9], to: [11], title: "Therapies and ancient practice",
    why: "CBT's roots in Stoic ideas, and mindfulness research, link ancient and modern practice.",
    codes: ["M9 w6-l2", "M9 w6-l3", "M11 w5-l2", "M11 w7-l2"],
  },
  {
    from: [10], to: [3, 2], title: "Theories of mind and the science",
    why: "Functionalism, theories of consciousness and machine minds respond to cognitive science and neuroscience.",
    codes: ["M10 w1-l3", "M10 w3-l1", "M10 w7-l1", "M10 w7-l2", "M10 w7-l3", "M3 w10-l1", "M2 w5-l3"],
  },
  {
    from: [10], to: [5, 6, 12], title: "Free will and self-change",
    why: "Libet-style experiments, habit and responsibility link to self-change, and to change over a lifetime.",
    codes: ["M10 w4-l2", "M10 w4-l3", "M5 w5-l1", "M5 w5-l2", "M12 w2-l1", "M6 w6-l2"],
  },
  {
    from: [10], to: [6, 9, 11], title: "Personal identity",
    why: "Development, memory, trauma-related dissociation (a minor topic) and existential questions about the self.",
    codes: ["M10 w5-l1", "M10 w5-l2", "M10 w5-l3", "M6 w4-l2", "M9 w3-l3", "M11 w6-l2", "M11 w8-l2"],
  },
  {
    from: [11], to: [5, 9, 12], title: "Ethics and meaning",
    why: "Wellbeing, the critique of positive psychology and the good life frame what behaviour change is for.",
    codes: ["M11 w8-l1", "M11 w8-l3", "M9 w7-l3", "M5 w4-l2", "M12 w4-l3"],
  },
  {
    from: [13], to: [6, 7, 9, 12], title: "Additional topics",
    why: "Eating disorders, autism, ADHD and other neurodevelopmental conditions extend the clinical modules; sex and gender differences tie to development and social psychology; all carry the limits-of-knowledge theme.",
    codes: ["M13 w1-l1", "M13 w1-l2", "M13 w1-l3", "M13 w1-l4", "M9 w1-l3", "M9 w2-l3", "M6 w5-l3", "M13 w2-l1", "M13 w2-l2", "M7 w4-l1", "M12 w4-l3"],
  },
];

export const THEMES: { title: string; why: string; codes: string[] }[] = [
  {
    title: "Replication and evidence strength",
    why: "Priming, ego depletion, power posing, facial feedback, and the Stanford prison and Milgram critiques.",
    codes: ["M8 w2-l3", "M3 w9-l2", "M7 w7-l3", "M5 w5-l2", "M12 w2-l1", "M0 w2-l3", "M2 w9-l1", "M0 w2-l2", "M5 w3-l3", "M7 w1-l2", "M7 w1-l3"],
  },
  {
    title: "Dual-process thinking",
    why: "System 1 and 2, moral intuition versus reasoning, two-route persuasion models, reasoning, and habit.",
    codes: ["M4 w2-l1", "M6 w3-l2", "M11 w4-l3", "M8 w2-l1", "M8 w2-l2", "M3 w7-l2", "M12 w2-l2"],
  },
  {
    title: "Prediction",
    why: "Perception as inference, reward prediction error, constructed emotion and the predictive brain.",
    codes: ["M2 w6-l3", "M5 w2-l2", "M5 w1-l3", "M4 w4-l2"],
  },
  {
    title: "Person versus situation",
    why: "The person-situation debate, the classic social studies, and the situationist challenge to virtue ethics.",
    codes: ["M6 w5-l2", "M7 w1-l1", "M7 w1-l2", "M7 w1-l3", "M11 w4-l2"],
  },
  {
    title: "Levels of explanation",
    why: "Levels and biopsychosocial framing, applied in the personal model.",
    codes: ["M1 w3-l1", "M12 w3-l1", "M9 w1-l3"],
  },
  {
    title: "Self-knowledge and its limits",
    why: "Introspection and metacognition, attribution, personality tests, introspection in consciousness theories, and the personal model.",
    codes: ["M3 w9-l3", "M3 w10-l2", "M7 w2-l1", "M6 w6-l3", "M10 w3-l3", "M12 w3-l2"],
  },
  {
    title: "Ethics of knowing and influencing",
    why: "Research ethics, the ethics of influence, moral philosophy and the limits of applying psychology.",
    codes: ["M1 w6-l1", "M1 w6-l2", "M8 w8-l3", "M11 w4-l1", "M11 w4-l2", "M11 w4-l3", "M12 w4-l3"],
  },
];
