// Schematic geometry for the brain explorer, in a 800 x 520 viewBox. Front of the head is on
// the left in both views. The lateral view is the left hemisphere. Shapes are hand-placed
// approximations of standard atlas diagrams, not traced from a scan.

import type { BrainRegionId } from "./brain-regions";

type Pt = [number, number];

/** Catmull-Rom spline through the points, sampled densely, returned as points. */
function dense(points: Pt[], closed = false, per = 8): Pt[] {
  const n = points.length;
  const out: Pt[] = [];
  const get = (i: number) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))]);
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = get(i - 1);
    const p1 = get(i);
    const p2 = get(i + 1);
    const p3 = get(i + 2);
    for (let k = 0; k < per; k++) {
      const t = k / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const x = 0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const y = 0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      out.push([x, y]);
    }
  }
  if (!closed) out.push(points[n - 1]);
  return out;
}

const fmt = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const poly = (pts: Pt[]) => `M${pts.map(fmt).join(" L")} Z`;
const line = (pts: Pt[]) => `M${pts.map(fmt).join(" L")}`;
const blob = (pts: Pt[]) => poly(dense(pts, true));
const curve = (pts: Pt[]) => line(dense(pts));
const rev = <T,>(a: T[]) => [...a].reverse();
const shift = (pts: Pt[], dx: number): Pt[] => pts.map(([x, y]) => [x + dx, y]);

// ---------- cerebrum outline (shared by both views) ----------

export const CEREBRUM =
  "M96 262 C 92 186, 146 118, 232 86 C 304 60, 404 50, 484 62 C 574 76, 652 122, 692 192 C 712 228, 716 262, 706 290 C 696 318, 660 340, 604 352 C 566 370, 526 400, 470 412 C 404 424, 322 418, 272 400 C 238 388, 222 368, 228 348 C 232 336, 244 330, 252 328 C 244 326, 236 323, 226 322 C 190 322, 130 318, 106 296 C 98 286, 96 274, 96 262 Z";

// ---------- lateral boundaries ----------

const FISSURE_A: Pt[] = [
  [236, 325],
  [280, 316],
  [330, 305],
  [368, 296],
];
const FISSURE_B: Pt[] = [
  [368, 296],
  [410, 287],
  [460, 276],
  [500, 266],
  [528, 258],
];
const CENTRAL: Pt[] = [
  [462, 40],
  [454, 76],
  [441, 106],
  [433, 134],
  [428, 162],
  [418, 190],
  [404, 214],
  [394, 238],
  [384, 260],
  [374, 280],
  [368, 296],
];
const PFC_EDGE: Pt[] = [
  [388, 0],
  [384, 34],
  [372, 92],
  [356, 152],
  [338, 210],
  [318, 262],
  [298, 312],
];
const fa = dense(FISSURE_A);
const fb = dense(FISSURE_B);
const cs = dense(CENTRAL);

const LAT_FRONTAL = poly([[0, 0], [462, 0], ...cs, ...rev(fa), [226, 330], [0, 342]]);
const LAT_PARIETAL = poly([[462, 0], [675, 0], [655, 100], [621, 266], ...rev(fb), ...rev(cs)]);
const LAT_TEMPORAL = poly([...fa, ...fb.slice(1), [621, 266], [604, 352], [604, 520], [200, 520], [200, 334]]);
const LAT_OCCIPITAL = poly([[675, 0], [800, 0], [800, 520], [604, 520], [604, 352], [621, 266], [655, 100]]);

const csMotorEdge = dense(shift(CENTRAL.slice(0, -1), -34).concat([[334, 304]]));
const csSomaEdge = dense(shift(CENTRAL.slice(0, -1), 32).concat([[400, 289]]));
const LAT_MOTOR = poly([[462, 0], ...cs, ...rev(csMotorEdge), [428, 0]]);
const LAT_SOMA = poly([[462, 0], ...cs, ...rev(csSomaEdge), [494, 0]]);
const LAT_PFC = poly([[0, 0], ...dense(PFC_EDGE), [280, 316], [236, 325], [226, 330], [0, 342]]);
const LAT_BROCA = blob([
  [252, 298],
  [256, 274],
  [276, 258],
  [302, 255],
  [322, 264],
  [328, 282],
  [320, 299],
  [290, 308],
  [266, 309],
]);
const LAT_WERNICKE = blob([
  [470, 290],
  [482, 279],
  [508, 272],
  [538, 270],
  [566, 271],
  [588, 282],
  [588, 302],
  [566, 316],
  [530, 320],
  [496, 316],
  [474, 304],
]);
const LAT_AUDITORY = blob([
  [384, 305],
  [398, 296],
  [424, 290],
  [448, 286],
  [462, 291],
  [456, 303],
  [430, 311],
  [400, 313],
]);
const LAT_VISUAL = blob([
  [662, 240],
  [690, 232],
  [714, 250],
  [718, 278],
  [708, 304],
  [684, 320],
  [666, 302],
  [658, 270],
]);
const LAT_CEREBELLUM = blob([
  [536, 372],
  [566, 352],
  [630, 346],
  [690, 360],
  [718, 388],
  [708, 424],
  [668, 452],
  [604, 462],
  [556, 448],
  [530, 420],
  [528, 392],
]);
const LAT_BRAINSTEM = blob([
  [476, 404],
  [540, 402],
  [550, 440],
  [546, 480],
  [540, 512],
  [506, 512],
  [502, 490],
  [488, 468],
  [470, 452],
  [464, 428],
]);

// ---------- medial geometry ----------

const B_LINE: Pt[] = [
  [226, 330],
  [300, 330],
  [420, 320],
  [446, 315],
  [530, 300],
  [590, 282],
];
const POS: Pt[] = [
  [668, 0],
  [655, 64],
  [646, 128],
  [628, 190],
  [608, 246],
  [590, 282],
];
const bl = dense(B_LINE);
const pos = dense(POS);
const MED_FRONTAL = poly([[0, 0], [456, 0], [452, 112], [446, 315], ...rev(bl.slice(0, bl.findIndex((p) => p[0] >= 446) + 1)), [0, 342]]);
const MED_PARIETAL = poly([[456, 0], ...pos, ...rev(bl.slice(bl.findIndex((p) => p[0] >= 446))), [452, 112]]);
const MED_TEMPORAL = poly([...bl, [604, 352], [604, 520], [200, 520], [200, 334]]);
const MED_OCCIPITAL = poly([[668, 0], [800, 0], [800, 520], [604, 520], [604, 352], ...rev(pos)]);
const MED_PFC = poly([[0, 0], [366, 0], ...dense([[366, 0], [360, 60], [322, 150], [298, 240], [300, 330]]).slice(1), [226, 330], [0, 342]]);
const MED_MOTOR = poly([[420, 0], [460, 0], [455, 104], [418, 109]]);
const MED_SOMA = poly([[460, 0], [500, 0], [494, 106], [455, 104]]);
const MED_VISUAL = blob([
  [588, 280],
  [620, 262],
  [664, 256],
  [712, 262],
  [716, 300],
  [680, 304],
  [630, 299],
  [598, 296],
]);

// Corpus callosum: outer edge from rostrum over the genu and body to the splenium, then the inner edge back.
const CC_OUTER = "M300 262 C 262 250, 250 200, 290 170 C 330 148, 420 144, 480 150 C 530 156, 566 188, 556 222 C 552 240, 540 248, 528 246";
const CC_INNER = "C 520 236, 520 222, 508 210 C 490 192, 440 182, 400 182 C 350 182, 310 192, 298 214 C 292 228, 300 244, 312 252 Z";
const MED_CC = `${CC_OUTER} ${CC_INNER}`;
const MED_CINGULATE =
  "M282 294 C 236 274, 220 208, 254 166 C 292 118, 380 106, 450 110 C 530 114, 590 150, 600 206 C 604 236, 592 262, 572 278 L 528 246 C 540 248, 552 240, 556 222 C 566 188, 530 156, 480 150 C 420 144, 330 148, 290 170 C 250 200, 262 250, 300 262 Z";
const MED_CORE = blob([
  [312, 254],
  [300, 238],
  [298, 216],
  [318, 198],
  [362, 186],
  [420, 182],
  [480, 188],
  [514, 206],
  [532, 230],
  [544, 258],
  [544, 290],
  [530, 318],
  [490, 334],
  [420, 334],
  [372, 326],
  [330, 310],
  [306, 284],
]);
const MED_THALAMUS = blob([
  [392, 232],
  [404, 212],
  [440, 204],
  [478, 210],
  [496, 228],
  [490, 252],
  [460, 263],
  [420, 262],
  [398, 250],
]);
const MED_HYPOTHALAMUS = blob([
  [342, 272],
  [360, 263],
  [392, 263],
  [404, 277],
  [398, 297],
  [382, 310],
  [358, 312],
  [340, 300],
  [336, 286],
]);
const MED_BRAINSTEM = blob([
  [452, 270],
  [510, 262],
  [530, 282],
  [536, 316],
  [534, 352],
  [526, 386],
  [520, 420],
  [520, 486],
  [484, 486],
  [482, 420],
  [464, 396],
  [450, 370],
  [446, 340],
  [450, 310],
  [456, 290],
]);
const MED_CEREBELLUM = blob([
  [542, 372],
  [574, 350],
  [632, 344],
  [690, 356],
  [718, 384],
  [712, 424],
  [676, 454],
  [616, 464],
  [568, 452],
  [542, 424],
  [536, 396],
]);
const MED_HIPPOCAMPUS = blob([
  [404, 352],
  [416, 341],
  [442, 342],
  [468, 340],
  [490, 330],
  [506, 308],
  [514, 284],
  [526, 266],
  [540, 272],
  [536, 298],
  [522, 330],
  [498, 356],
  [466, 370],
  [436, 372],
  [414, 366],
]);
const MED_AMYGDALA = blob([
  [366, 348],
  [372, 338],
  [388, 335],
  [402, 341],
  [404, 354],
  [394, 361],
  [376, 361],
]);

export type Shape = {
  id: BrainRegionId;
  d: string;
  /** Clip to the cerebral outline. */
  clip?: boolean;
  /** Deep structure, drawn with a dashed outline as if seen through the surface. */
  deep?: boolean;
  label: { x: number; y: number; text: string[]; rotate?: number; anchor?: "start" | "middle" | "end"; leader?: [number, number] };
};

export type Decor = { d: string; kind: "sulcus" | "major" | "fine" | "fill"; clip?: "cerebrum" | "cerebellum" };

type ViewDef = {
  /** Drawn below the cerebrum (lateral view only). */
  under: Shape[];
  lobes: Shape[];
  areas: Shape[];
  /** Neutral fill that blocks clicks through the centre of the medial view. */
  core?: string;
  over: Shape[];
  decor: Decor[];
  smallLabels: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end"; italic?: boolean; rotate?: number; layer?: "lobes" | "areas" }[];
};

export const VIEWS: Record<"lateral" | "medial", ViewDef> = {
  lateral: {
    under: [
      { id: "brainstem", d: LAT_BRAINSTEM, label: { x: 452, y: 500, text: ["Brainstem"], anchor: "end", leader: [494, 488] } },
      { id: "cerebellum", d: LAT_CEREBELLUM, label: { x: 640, y: 432, text: ["Cerebellum"] } },
    ],
    lobes: [
      { id: "frontal-lobe", d: LAT_FRONTAL, clip: true, label: { x: 230, y: 180, text: ["Frontal lobe"] } },
      { id: "parietal-lobe", d: LAT_PARIETAL, clip: true, label: { x: 548, y: 160, text: ["Parietal lobe"] } },
      { id: "temporal-lobe", d: LAT_TEMPORAL, clip: true, label: { x: 400, y: 368, text: ["Temporal lobe"] } },
      { id: "occipital-lobe", d: LAT_OCCIPITAL, clip: true, label: { x: 664, y: 236, text: ["Occipital", "lobe"] } },
    ],
    areas: [
      { id: "prefrontal-cortex", d: LAT_PFC, clip: true, label: { x: 200, y: 176, text: ["Prefrontal", "cortex"] } },
      {
        id: "primary-motor-cortex",
        d: LAT_MOTOR,
        clip: true,
        label: { x: 340, y: 30, text: ["Primary motor cortex"], anchor: "end", leader: [436, 74] },
      },
      {
        id: "primary-somatosensory-cortex",
        d: LAT_SOMA,
        clip: true,
        label: { x: 560, y: 30, text: ["Primary somatosensory cortex"], anchor: "start", leader: [474, 80] },
      },
      { id: "brocas-area", d: LAT_BROCA, label: { x: 190, y: 362, text: ["Broca's area"], anchor: "end", leader: [282, 296] } },
      { id: "wernickes-area", d: LAT_WERNICKE, label: { x: 530, y: 298, text: ["Wernicke's", "area"] } },
      { id: "primary-auditory-cortex", d: LAT_AUDITORY, label: { x: 330, y: 470, text: ["Primary auditory cortex"], anchor: "end", leader: [420, 306] } },
      { id: "primary-visual-cortex", d: LAT_VISUAL, clip: true, label: { x: 760, y: 214, text: ["Primary", "visual", "cortex"], anchor: "middle", leader: [702, 262] } },
    ],
    over: [],
    decor: [
      // Major fissures
      { d: line(fa.concat(fb.slice(1))) + " L 546 240", kind: "major", clip: "cerebrum" },
      { d: curve([[458, 62], ...CENTRAL.slice(1, -1), [372, 286]]), kind: "major", clip: "cerebrum" },
      // Other sulci, for texture
      { d: curve([[300, 98], [270, 140], [232, 178], [180, 214]]), kind: "sulcus", clip: "cerebrum" },
      { d: curve([[352, 120], [326, 170], [296, 214], [244, 262], [200, 284]]), kind: "sulcus", clip: "cerebrum" },
      { d: curve([[408, 74], [392, 118], [380, 164], [364, 214], [348, 254]]), kind: "sulcus", clip: "cerebrum" },
      { d: curve([[496, 80], [486, 120], [474, 160], [460, 204], [440, 250]]), kind: "sulcus", clip: "cerebrum" },
      { d: curve([[480, 172], [540, 160], [592, 176], [630, 210]]), kind: "sulcus", clip: "cerebrum" },
      { d: curve([[290, 352], [360, 338], [440, 322], [520, 304], [576, 300]]), kind: "sulcus", clip: "cerebrum" },
      { d: curve([[300, 388], [380, 380], [460, 366], [540, 344]]), kind: "sulcus", clip: "cerebrum" },
      { d: curve([[650, 128], [644, 150]]), kind: "major", clip: "cerebrum" },
      // Cerebellar folia
      { d: curve([[530, 386], [600, 380], [670, 384], [716, 398]]), kind: "fine", clip: "cerebellum" },
      { d: curve([[530, 402], [604, 400], [672, 404], [716, 414]]), kind: "fine", clip: "cerebellum" },
      { d: curve([[534, 418], [604, 418], [670, 422], [712, 428]]), kind: "fine", clip: "cerebellum" },
      { d: curve([[540, 434], [604, 436], [664, 440], [700, 440]]), kind: "fine", clip: "cerebellum" },
      { d: curve([[556, 448], [610, 452], [660, 452]]), kind: "fine", clip: "cerebellum" },
      // Brainstem: pons bulge and spinal cord continuation
      { d: curve([[470, 432], [500, 438], [544, 436]]), kind: "fine" },
      { d: curve([[488, 466], [516, 470], [546, 468]]), kind: "fine" },
    ],
    smallLabels: [
      { x: 120, y: 470, text: "front", anchor: "start" },
      { x: 236, y: 512, text: "Left hemisphere, seen from the side", anchor: "start", italic: true },
      { x: 300, y: 330, text: "lateral sulcus", anchor: "start", italic: true, rotate: -13, layer: "lobes" },
      { x: 470, y: 48, text: "central sulcus", anchor: "start", italic: true, layer: "lobes" },
    ],
  },
  medial: {
    under: [],
    lobes: [
      { id: "frontal-lobe", d: MED_FRONTAL, clip: true, label: { x: 160, y: 210, text: ["Frontal lobe"] } },
      { id: "parietal-lobe", d: MED_PARIETAL, clip: true, label: { x: 560, y: 96, text: ["Parietal lobe"] } },
      { id: "temporal-lobe", d: MED_TEMPORAL, clip: true, label: { x: 250, y: 448, text: ["Temporal lobe"], anchor: "end", leader: [318, 396] } },
      { id: "occipital-lobe", d: MED_OCCIPITAL, clip: true, label: { x: 668, y: 214, text: ["Occipital", "lobe"] } },
    ],
    areas: [
      { id: "prefrontal-cortex", d: MED_PFC, clip: true, label: { x: 160, y: 200, text: ["Prefrontal", "cortex"] } },
      { id: "primary-motor-cortex", d: MED_MOTOR, clip: true, label: { x: 340, y: 30, text: ["Primary motor cortex"], anchor: "end", leader: [436, 72] } },
      {
        id: "primary-somatosensory-cortex",
        d: MED_SOMA,
        clip: true,
        label: { x: 560, y: 30, text: ["Primary somatosensory cortex"], anchor: "start", leader: [476, 76] },
      },
      { id: "primary-visual-cortex", d: MED_VISUAL, clip: true, label: { x: 760, y: 240, text: ["Primary", "visual", "cortex"], anchor: "middle", leader: [708, 282] } },
    ],
    core: MED_CORE,
    over: [
      { id: "cingulate-cortex", d: MED_CINGULATE, label: { x: 420, y: 131, text: ["Cingulate cortex"] } },
      { id: "corpus-callosum", d: MED_CC, label: { x: 420, y: 168, text: ["Corpus callosum"] } },
      { id: "thalamus", d: MED_THALAMUS, label: { x: 446, y: 238, text: ["Thalamus"] } },
      { id: "hypothalamus", d: MED_HYPOTHALAMUS, label: { x: 300, y: 318, text: ["Hypothalamus"], anchor: "end", leader: [342, 296] } },
      { id: "brainstem", d: MED_BRAINSTEM, label: { x: 470, y: 470, text: ["Brainstem"], anchor: "end", leader: [490, 452] } },
      { id: "cerebellum", d: MED_CEREBELLUM, label: { x: 650, y: 446, text: ["Cerebellum"] } },
      { id: "hippocampus", d: MED_HIPPOCAMPUS, deep: true, label: { x: 592, y: 326, text: ["Hippocampus"], anchor: "start", leader: [538, 300] } },
      { id: "amygdala", d: MED_AMYGDALA, deep: true, label: { x: 384, y: 394, text: ["Amygdala"] } },
    ],
    decor: [
      // Pituitary stalk and gland (labelled, not clickable)
      { d: curve([[352, 310], [348, 320], [344, 327]]), kind: "major" },
      { d: "M330 334 a 12 8 0 1 0 24 0 a 12 8 0 1 0 -24 0 Z", kind: "fill" },
      // Fornix, an arc under the corpus callosum
      { d: curve([[522, 238], [500, 216], [440, 206], [372, 214], [344, 236], [346, 262]]), kind: "fine" },
      // Calcarine and parieto-occipital sulci, cingulate sulcus, central sulcus notch
      { d: curve([[592, 282], [630, 276], [672, 274], [712, 282]]), kind: "major", clip: "cerebrum" },
      { d: curve([[648, 126], [628, 190], [608, 246], [592, 282]]), kind: "major", clip: "cerebrum" },
      { d: curve([[262, 298], [214, 270], [204, 196], [244, 148], [300, 104], [400, 92], [454, 94]]), kind: "sulcus", clip: "cerebrum" },
      { d: curve([[462, 60], [456, 94]]), kind: "major", clip: "cerebrum" },
      { d: curve([[300, 70], [276, 110], [226, 130], [170, 170]]), kind: "sulcus", clip: "cerebrum" },
      { d: curve([[530, 92], [560, 150], [580, 196]]), kind: "sulcus", clip: "cerebrum" },
      // Brainstem divisions
      { d: curve([[450, 312], [490, 314], [536, 312]]), kind: "fine" },
      { d: curve([[462, 394], [494, 398], [526, 392]]), kind: "fine" },
      // Arbor vitae, the branching white matter of the cerebellum
      { d: curve([[544, 404], [580, 400], [612, 396], [640, 392]]), kind: "fine", clip: "cerebellum" },
      { d: curve([[596, 398], [610, 376], [626, 360]]), kind: "fine", clip: "cerebellum" },
      { d: curve([[618, 395], [650, 378], [676, 368]]), kind: "fine", clip: "cerebellum" },
      { d: curve([[636, 393], [670, 394], [704, 396]]), kind: "fine", clip: "cerebellum" },
      { d: curve([[620, 398], [654, 420], [684, 434]]), kind: "fine", clip: "cerebellum" },
      { d: curve([[598, 401], [620, 430], [634, 452]]), kind: "fine", clip: "cerebellum" },
      { d: curve([[574, 402], [584, 426], [588, 448]]), kind: "fine", clip: "cerebellum" },
    ],
    smallLabels: [
      { x: 342, y: 356, text: "pituitary", anchor: "end", italic: true },
      { x: 492, y: 296, text: "midbrain", anchor: "middle", italic: true },
      { x: 492, y: 360, text: "pons", anchor: "middle", italic: true },
      { x: 502, y: 420, text: "medulla", anchor: "middle", italic: true },
      { x: 236, y: 512, text: "Cut down the midline, seen from the middle", anchor: "start", italic: true },
      { x: 120, y: 470, text: "front", anchor: "start" },
    ],
  },
};

export const CEREBELLUM_CLIP = { lateral: LAT_CEREBELLUM, medial: MED_CEREBELLUM };
