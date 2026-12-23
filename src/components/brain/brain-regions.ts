// Region text for the brain explorer. Every function and caveat comes from the module 2
// briefs (w1-l1 to w4-l1 and verification-report-a.md). Lesson lists are navigation only.

export const BRAIN_REGION_IDS = [
  "frontal-lobe",
  "parietal-lobe",
  "temporal-lobe",
  "occipital-lobe",
  "prefrontal-cortex",
  "primary-motor-cortex",
  "primary-somatosensory-cortex",
  "brocas-area",
  "wernickes-area",
  "primary-visual-cortex",
  "primary-auditory-cortex",
  "cerebellum",
  "brainstem",
  "thalamus",
  "hypothalamus",
  "hippocampus",
  "amygdala",
  "corpus-callosum",
  "cingulate-cortex",
] as const;

export type BrainRegionId = (typeof BRAIN_REGION_IDS)[number];

/** Lobes and functional areas overlap, so they are shown as two layers. Structures show in both. */
export type RegionLayer = "lobes" | "areas" | "structures";

export type RegionInfo = {
  name: string;
  layer: RegionLayer;
  hue: string;
  what: string;
  caveat: string;
  lessons: string[];
};

const LOBE_CAVEAT =
  "Lobe names are convenient labels, not units of function: each lobe contains many different areas (one widely cited atlas, Glasser et al. 2016, finds 180 per hemisphere, and boundaries remain approximate). Most functions involve networks spread across lobes.";

export const REGIONS: Record<BrainRegionId, RegionInfo> = {
  "frontal-lobe": {
    name: "Frontal lobe",
    layer: "lobes",
    hue: "#2f7ed8",
    what: "Involved in movement, planning, decision-making and producing language. Myelination continues into the third decade of life and runs roughly from back to front, so frontal regions are among the last to mature.",
    caveat: `${LOBE_CAVEAT} The link between late frontal myelination and maturing planning and control is often made, but the causal story is far from simple.`,
    lessons: ["w3-l1-map-of-the-brain", "w3-l2-what-damage-teaches", "w1-l3-myelin-speed-coding"],
  },
  "parietal-lobe": {
    name: "Parietal lobe",
    layer: "lobes",
    hue: "#059669",
    what: "Involved in touch, sense of body position and spatial attention. Parts of lateral parietal cortex belong to the default mode network, and parietal regions also take part in the frontoparietal control network for flexible, goal-directed tasks.",
    caveat: LOBE_CAVEAT,
    lessons: ["w3-l1-map-of-the-brain", "w4-l1-brain-networks", "w6-l2-vision-eye-to-cortex"],
  },
  "temporal-lobe": {
    name: "Temporal lobe",
    layer: "lobes",
    hue: "#e07b39",
    what: "Involved in hearing, understanding language, memory and recognising objects. Its inner (medial) part, including most of the hippocampus, was removed on both sides in the patient H.M. in 1953, after which he could not form new explicit memories.",
    caveat: LOBE_CAVEAT,
    lessons: ["w3-l1-map-of-the-brain", "w3-l2-what-damage-teaches", "w3-l3-hemispheres-limbic", "w7-l1-hearing"],
  },
  "occipital-lobe": {
    name: "Occipital lobe",
    layer: "lobes",
    hue: "#8b5cf6",
    what: "At the back of the brain, devoted to vision. It holds the primary visual cortex.",
    caveat: LOBE_CAVEAT,
    lessons: ["w3-l1-map-of-the-brain", "w6-l2-vision-eye-to-cortex"],
  },
  "prefrontal-cortex": {
    name: "Prefrontal cortex",
    layer: "areas",
    hue: "#2563eb",
    what: "The front part of the frontal lobe. In modern patients, damage to the prefrontal cortex on both sides impairs decision-making and emotion processing. Its medial part is a core region of the default mode network, which is linked to recalling your own past, imagining the future and taking other people's perspectives. A dopamine pathway for reward learning and motivation runs from the midbrain to the ventral striatum and prefrontal cortex.",
    caveat: "Phineas Gage is the famous case, but how far his injury reached (both sides or left only) and how much his personality changed are disputed; later records suggest he adapted surprisingly well (Macmillan and Lena 2010). Planning and control rely on networks such as the frontoparietal control network, not on this region alone.",
    lessons: ["w3-l2-what-damage-teaches", "w4-l1-brain-networks", "w2-l2-neurotransmitters-receptors", "w7-l3-pain"],
  },
  "primary-motor-cortex": {
    name: "Primary motor cortex",
    layer: "areas",
    hue: "#dc2626",
    what: "A strip at the back of the frontal lobe. When Penfield and Boldrey stimulated it in patients awake under local anaesthesia (126 patients, 1928 to 1936, by secondary reviews), it produced movements, laid out roughly like a body: the motor homunculus. Hands, lips and tongue get far more cortex than the back or legs, because space follows fine control, not body size.",
    caveat: "Imaging and stimulation studies confirm the orderly map, but real maps are less tidy and more overlapping than the cartoon homunculus. As primary cortex, it handles the first stage of movement control in the cortex; most human cortex is association cortex.",
    lessons: ["w3-l2-what-damage-teaches", "w5-l1-lesions-stimulation-recording"],
  },
  "primary-somatosensory-cortex": {
    name: "Primary somatosensory cortex",
    layer: "areas",
    hue: "#d97706",
    what: "A strip at the front of the parietal lobe, just behind the motor strip. Stimulating it caused sensations in parts of the body, mapped in body order (Penfield and Boldrey). Body parts with denser sensation, such as the hands and lips, take up more space.",
    caveat: "The map is real but messier and more overlapping than the cartoon. It is the first cortical stage for touch and body sense; combining that information happens in wider networks.",
    lessons: ["w3-l2-what-damage-teaches", "w7-l2-touch-and-body", "w7-l3-pain"],
  },
  "brocas-area": {
    name: "Broca's area",
    layer: "areas",
    hue: "#be185d",
    what: "A left frontal region named after Paul Broca. In 1861 he studied Leborgne (\"Tan\"), who understood speech but could say almost only \"tan\", and found damage in the left frontal lobe. Today the area is linked to speech planning and grammar-related processing. For most right-handed people, language relies strongly on the left hemisphere.",
    caveat: "High-resolution MRI of Broca's two preserved brains (Dronkers et al. 2007) showed both lesions extended well into medial regions, beyond the surface area now called Broca's area. It is not \"the speech centre\": language needs a wide network.",
    lessons: ["w3-l2-what-damage-teaches", "w3-l3-hemispheres-limbic"],
  },
  "wernickes-area": {
    name: "Wernicke's area",
    layer: "areas",
    hue: "#0891b2",
    what: "The left posterior temporal area. Damage here produces fluent but meaningless speech with poor comprehension (Wernicke's aphasia), the classic contrast with Broca's patients.",
    caveat: "Modern models see language as a network rather than two boxes, and natural lesions are messy: they cross region boundaries and patients are few.",
    lessons: ["w3-l2-what-damage-teaches"],
  },
  "primary-visual-cortex": {
    name: "Primary visual cortex",
    layer: "areas",
    hue: "#7c3aed",
    what: "In the occipital lobe: the first stage of vision in the cortex. Like most senses (smell is the exception), visual signals reach it after passing through the thalamus.",
    caveat: "Primary areas handle only the first stage; association cortex, which combines information, takes up most of the human cortex. Seeing relies on many areas beyond this one.",
    lessons: ["w3-l1-map-of-the-brain", "w6-l2-vision-eye-to-cortex", "w4-l3-neurogenesis-critical-periods-training"],
  },
  "primary-auditory-cortex": {
    name: "Primary auditory cortex",
    layer: "areas",
    hue: "#ea580c",
    what: "In the temporal lobe: the first stage of hearing in the cortex. Sound signals reach it through the thalamus, the relay for most senses.",
    caveat: "Its outline here is approximate. Making sense of speech and other sounds relies on wider networks; understanding language is linked to the left posterior temporal area (Wernicke's area) and beyond.",
    lessons: ["w7-l1-hearing", "w3-l1-map-of-the-brain"],
  },
  cerebellum: {
    name: "Cerebellum",
    layer: "structures",
    hue: "#0d9488",
    what: "The \"little brain\" at the back. It is about 10 percent of brain mass (about 154 g) yet holds about 80 percent of the brain's neurons, about 69 of 86 billion. Classically tied to coordination, balance and the timing of movement; research also links it to attention, language and emotion.",
    caveat: "Whether it plays a core role in thinking or only fine-tunes processes run elsewhere is debated. The neuron counts come from one laboratory and four donated brains, so treat them as good estimates, not exact figures.",
    lessons: ["w1-l1-neuron-and-neighbours", "w3-l1-map-of-the-brain"],
  },
  brainstem: {
    name: "Brainstem",
    layer: "structures",
    hue: "#a16207",
    what: "The midbrain, pons and medulla, linking the brain to the spinal cord. It controls breathing, heart rate, sleep-wake cycles and basic reflexes, which is why damage here is often life-threatening.",
    caveat: "It is not a \"reptilian brain\": the triune brain idea of stacked reptile, mammal and human layers is not supported by comparative anatomy (Cesario et al. 2020). Lesions to some small sites here cause very specific deficits, one reason the balance between local and network views is still debated.",
    lessons: ["w3-l1-map-of-the-brain", "w2-l2-neurotransmitters-receptors", "w7-l1-hearing", "w8-l1-sleep-architecture"],
  },
  thalamus: {
    name: "Thalamus",
    layer: "structures",
    hue: "#9333ea",
    what: "A central relay station that routes most sensory information (all senses except smell) to the cortex. It also gates signals, and its loops with the cortex shape attention and arousal.",
    caveat: "\"Relay\" undersells it, and like every region it works within networks. A good habit is to say a region \"is involved in\" something rather than \"is the centre of\" it.",
    lessons: ["w3-l1-map-of-the-brain", "w3-l3-hemispheres-limbic", "w6-l2-vision-eye-to-cortex", "w7-l1-hearing", "w7-l3-pain"],
  },
  hypothalamus: {
    name: "Hypothalamus",
    layer: "structures",
    hue: "#ca8a04",
    what: "Small but vital. It regulates body temperature, hunger, thirst and sleep timing, and controls hormone release through the pituitary gland just below it.",
    caveat: "A region's textbook job is a rough summary of what its damage or activation most often shows; these functions also depend on wider brain and body systems.",
    lessons: ["w3-l1-map-of-the-brain", "w8-l3-circadian-rhythms", "w9-l1-hormones-stress-response", "w8-l1-sleep-architecture"],
  },
  hippocampus: {
    name: "Hippocampus",
    layer: "structures",
    hue: "#0284c7",
    what: "Deep in the inner temporal lobe. Critical for forming new explicit memories and for spatial navigation. After surgery in 1953 removed most of it on both sides, H.M. (Henry Molaison) could no longer form new everyday memories, yet kept his intelligence, short-term memory and the ability to learn new motor skills.",
    caveat: "The hippocampus does not equal memory: H.M.'s lesion was wider than the hippocampus, and his spared skill learning was early evidence for separate memory systems. It is a deep structure, drawn here as if seen through the surface.",
    lessons: ["w3-l2-what-damage-teaches", "w3-l3-hemispheres-limbic", "w4-l2-neuroplasticity", "w4-l3-neurogenesis-critical-periods-training"],
  },
  amygdala: {
    name: "Amygdala",
    layer: "structures",
    hue: "#e11d48",
    what: "An almond-shaped structure in the temporal lobe, involved in detecting and learning about emotionally significant events, especially threat. It also tracks reward and novelty.",
    caveat: "It is not \"the fear centre\": some fear responses occur without it. It is often grouped into a \"limbic system\", a concept many neuroscientists now regard as incomplete or outdated. Drawn here as if seen through the surface.",
    lessons: ["w3-l3-hemispheres-limbic", "w3-l1-map-of-the-brain"],
  },
  "corpus-callosum": {
    name: "Corpus callosum",
    layer: "structures",
    hue: "#64748b",
    what: "The main bundle of nerve fibres linking the two hemispheres: about 200 million axons by one textbook count (other estimates are around 250 million). It is white matter, white because of the myelin around its axons. Cutting it to stop epileptic seizures spreading let Sperry and Gazzaniga show that each hemisphere can hold information the other cannot reach.",
    caveat: "Split-brain patients act as unified people in daily life, and only special tests expose the split. Whether they have one mind or two is still debated, and the patients were few, some with unusual brains after long histories of epilepsy.",
    lessons: ["w3-l3-hemispheres-limbic", "w3-l1-map-of-the-brain"],
  },
  "cingulate-cortex": {
    name: "Cingulate cortex",
    layer: "structures",
    hue: "#db2777",
    what: "A curved band of cortex on the inner surface, wrapped around the corpus callosum. Its back part (the posterior cingulate, with the precuneus) is a core region of the default mode network. Its front part (the dorsal anterior cingulate), with frontoinsular cortex, anchors the salience network, which is proposed to detect what matters and help switch between networks.",
    caveat: "Network roles are proposals: evidence on what the salience network does is mixed, and resting-state networks show correlated activity, not wiring or cause.",
    lessons: ["w4-l1-brain-networks", "w7-l3-pain"],
  },
};

export const LESSON_TITLES: Record<string, string> = {
  "w1-l1-neuron-and-neighbours": "The neuron and its neighbours",
  "w1-l3-myelin-speed-coding": "Speed, myelin and neural coding",
  "w2-l2-neurotransmitters-receptors": "Neurotransmitters and receptors",
  "w3-l1-map-of-the-brain": "A map of the brain",
  "w3-l2-what-damage-teaches": "What damage teaches us",
  "w3-l3-hemispheres-limbic": "Hemispheres, limbic structures and the left-brain myth",
  "w4-l1-brain-networks": "The brain as a network",
  "w4-l2-neuroplasticity": "Neuroplasticity",
  "w4-l3-neurogenesis-critical-periods-training": "Neurogenesis, critical periods and brain training",
  "w5-l1-lesions-stimulation-recording": "Lesions, stimulation and single-cell recording",
  "w6-l2-vision-eye-to-cortex": "Vision: eye, retina and visual cortex",
  "w7-l1-hearing": "Hearing and the auditory scene",
  "w7-l2-touch-and-body": "Touch, body sense and the body illusions",
  "w7-l3-pain": "Pain",
  "w8-l1-sleep-architecture": "What sleep is: stages, architecture, dreams",
  "w8-l3-circadian-rhythms": "The body clock, light and chronotypes",
  "w9-l1-hormones-stress-response": "Hormones and the stress response",
};
