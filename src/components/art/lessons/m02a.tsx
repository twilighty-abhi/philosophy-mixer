import { BANNER, INK, type Art } from "../kit";

/** Points for a regular hexagon, used as a small molecule shape. */
const hex = (cx: number, cy: number, r: number) =>
  [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    })
    .join(" ");

/** The neuron and its neighbours: a branching neuron beside a star-shaped astrocyte that reaches a blood vessel, with a small microglia cell nearby. */
const NeuronAndNeighbours: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* blood vessel */}
    <rect x="520" y="200" width="240" height="34" rx="17" fill="var(--art-soft)" {...INK} />
    {[566, 630, 694].map((x) => (
      <ellipse key={x} cx={x} cy="217" rx="16" ry="8" fill="var(--art-paper)" {...INK} />
    ))}
    {/* neuron: dendrites, axon and terminals */}
    {[
      "M220 130 L150 76 L118 58",
      "M150 76 L144 44",
      "M220 130 L132 138 L86 120",
      "M132 138 L98 174",
      "M220 130 L168 196 L176 230",
      "M220 130 L230 62 L262 40",
      "M220 130 C320 150 380 110 470 124",
      "M470 124 L510 96",
      "M470 124 L516 132",
      "M470 124 L500 166",
    ].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-a)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    ))}
    {[
      [510, 96],
      [516, 132],
      [500, 166],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="9" fill="var(--art-a)" {...INK} />
    ))}
    <circle cx="220" cy="130" r="36" fill="var(--art-a)" {...INK} />
    <circle cx="220" cy="130" r="13" fill="var(--art-paper)" {...INK} />
    {/* astrocyte, one foot on the vessel */}
    {[
      "M640 110 L640 202",
      "M640 110 L700 72",
      "M640 110 L712 128",
      "M640 110 L616 52",
      "M640 110 L572 82",
      "M640 110 L586 160",
    ].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-b)" strokeWidth="9" strokeLinecap="round" />
    ))}
    <circle cx="640" cy="110" r="24" fill="var(--art-b)" {...INK} />
    {/* microglia */}
    <g transform="translate(360 216)">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <line key={a} x1="0" y1="0" x2="0" y2="-24" transform={`rotate(${a})`} stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
      ))}
      <circle r="12" fill="var(--art-c)" {...INK} />
    </g>
  </svg>
);

/** Resting and action potential: one all-or-none spike above a membrane strip, its moment linked to a channel opening and letting ions through. */
const RestingAndActionPotential: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* threshold */}
    <line x1="60" y1="100" x2="740" y2="100" stroke="var(--art-b)" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
    {/* the spike */}
    <path
      d="M60 120 L250 120 C264 120 270 112 276 104 L300 40 L324 136 C338 144 364 126 394 120 L740 120"
      fill="none"
      stroke="var(--art-a)"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="300" cy="40" r="11" fill="var(--art-b)" {...INK} />
    <line x1="300" y1="146" x2="300" y2="168" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
    {/* membrane with channels */}
    <rect x="48" y="180" width="704" height="34" rx="17" fill="var(--art-soft)" {...INK} />
    {[150, 460, 620].map((x) => (
      <rect key={x} x={x - 13} y="172" width="26" height="50" rx="10" fill="var(--art-c)" {...INK} />
    ))}
    {/* the open channel */}
    <rect x="276" y="172" width="16" height="50" rx="7" fill="var(--art-c)" {...INK} />
    <rect x="308" y="172" width="16" height="50" rx="7" fill="var(--art-c)" {...INK} />
    {[180, 197, 214].map((y) => (
      <circle key={y} cx="300" cy={y} r="5" fill="var(--art-b)" />
    ))}
    {/* ions outside and inside */}
    {[
      [210, 158],
      [380, 160],
      [530, 154],
      [690, 158],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="7" fill="var(--art-b)" {...INK} />
    ))}
    {[
      [110, 238],
      [300, 240],
      [420, 236],
      [560, 240],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="7" fill="var(--art-paper)" {...INK} />
    ))}
  </svg>
);

/** Myelin, speed and coding: a sheathed axon whose signal leaps node to node above a bare, slow one, each ending in a dense or sparse spike train. */
const MyelinSpeedCoding: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* fast lane: myelinated axon */}
    <line x1="70" y1="104" x2="560" y2="104" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    {[90, 206, 322, 438].map((x) => (
      <rect key={x} x={x} y="88" width="96" height="32" rx="16" fill="var(--art-a)" {...INK} />
    ))}
    {[198, 314, 430, 546].map((x, i) => (
      <g key={x}>
        <path d={`M${x - 116} 82 Q${x - 58} 34 ${x} 82`} fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" />
        <circle cx={x} cy="104" r={i === 3 ? 10 : 6} fill="var(--art-b)" {...INK} />
      </g>
    ))}
    {/* slow lane: bare axon, signal creeping */}
    <line x1="70" y1="200" x2="560" y2="200" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    {[90, 112, 134, 156, 178, 200].map((x, i) => (
      <circle key={x} cx={x} cy="200" r={3 + i} fill="var(--art-c)" opacity={0.4 + i * 0.12} />
    ))}
    {/* spike trains: a lot and a little */}
    <rect x="598" y="64" width="150" height="80" rx="14" fill="var(--art-paper)" {...INK} />
    {[620, 636, 652, 668, 684, 700, 716, 730].map((x) => (
      <line key={x} x1={x} y1="124" x2={x} y2="84" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
    ))}
    <rect x="598" y="160" width="150" height="80" rx="14" fill="var(--art-paper)" {...INK} />
    {[630, 690].map((x) => (
      <line key={x} x1={x} y1="220" x2={x} y2="180" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    ))}
  </svg>
);

/** The chemical synapse: a terminal full of vesicles spilling transmitter across the gap onto receptors, and a neuron gathering many small inputs. */
const ChemicalSynapse: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* presynaptic terminal */}
    <rect x="40" y="70" width="230" height="38" rx="19" fill="var(--art-a)" {...INK} />
    <ellipse cx="340" cy="100" rx="112" ry="64" fill="var(--art-a)" {...INK} />
    {[
      [290, 80],
      [340, 62],
      [392, 84],
      [318, 118],
      [372, 124],
    ].map(([x, y]) => (
      <g key={x}>
        <circle cx={x} cy={y} r="15" fill="var(--art-paper)" {...INK} />
        <circle cx={x - 4} cy={y - 3} r="3" fill="var(--art-c)" />
        <circle cx={x + 5} cy={y + 3} r="3" fill="var(--art-c)" />
      </g>
    ))}
    {/* transmitter crossing the gap */}
    {[
      [300, 180],
      [326, 172],
      [348, 186],
      [372, 176],
      [394, 188],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="5" fill="var(--art-b)" {...INK} strokeWidth={2} />
    ))}
    {/* postsynaptic membrane with receptors */}
    <rect x="200" y="204" width="300" height="40" rx="20" fill="var(--art-soft)" {...INK} />
    {[270, 320, 370, 420].map((x) => (
      <path key={x} d={`M${x - 12} 204 L${x - 12} 194 Q${x} 206 ${x + 12} 194 L${x + 12} 204`} fill="var(--art-c)" {...INK} />
    ))}
    {/* a neuron summing many small inputs */}
    {[
      [560, 70],
      [650, 40],
      [740, 80],
      [748, 190],
      [560, 210],
      [690, 236],
    ].map(([x, y]) => (
      <g key={x}>
        <line x1={x} y1={y} x2="650" y2="140" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
        <circle cx={x} cy={y} r="7" fill="var(--art-b)" {...INK} />
      </g>
    ))}
    <circle cx="650" cy="140" r="38" fill="var(--art-c)" {...INK} />
    <circle cx="650" cy="140" r="12" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** Neurotransmitters and receptors: one molecule drifting to two cells, fitting a round receptor that lights one cell up and a square receptor that calms the other. */
const NeurotransmittersReceptors: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the same molecule, released once */}
    <g transform="translate(400 70)">
      <line x1="-26" y1="8" x2="0" y2="-8" stroke="var(--art-ink)" strokeWidth="4" />
      <line x1="0" y1="-8" x2="26" y2="8" stroke="var(--art-ink)" strokeWidth="4" />
      <circle cx="-26" cy="8" r="13" fill="var(--art-b)" {...INK} />
      <circle cx="0" cy="-8" r="16" fill="var(--art-b)" {...INK} />
      <circle cx="26" cy="8" r="13" fill="var(--art-b)" {...INK} />
    </g>
    <path d="M360 96 C320 120 290 130 250 140" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
    <path d="M440 96 C480 120 510 130 550 140" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
    {/* left cell: round receptor, excited */}
    <path d="M90 200 C90 176 110 166 140 166 L210 166 C210 186 250 186 250 166 L280 166 C310 166 330 176 330 200 C330 230 310 240 280 240 L140 240 C110 240 90 230 90 200 Z" fill="var(--art-a)" {...INK} />
    {[
      [110, 140, 96, 118],
      [168, 132, 162, 106],
      [346, 190, 372, 184],
      [72, 186, 48, 178],
    ].map(([x1, y1, x2, y2]) => (
      <line key={x1} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
    ))}
    {/* right cell: square receptor, calmed */}
    <path d="M470 200 C470 176 490 166 520 166 L534 166 L534 186 L574 186 L574 166 L660 166 C690 166 710 176 710 200 C710 230 690 240 660 240 L520 240 C490 240 470 230 470 200 Z" fill="var(--art-c)" {...INK} />
    {[200, 220].map((y) => (
      <path key={y} d={`M596 ${y} q12 -8 24 0 t24 0 t24 0`} fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* the molecule arriving at each */}
    <g transform="translate(230 150)">
      <circle cx="-14" cy="4" r="8" fill="var(--art-b)" {...INK} />
      <circle cx="0" cy="-4" r="10" fill="var(--art-b)" {...INK} />
      <circle cx="14" cy="4" r="8" fill="var(--art-b)" {...INK} />
    </g>
    <g transform="translate(554 152)">
      <circle cx="-14" cy="4" r="8" fill="var(--art-b)" {...INK} />
      <circle cx="0" cy="-4" r="10" fill="var(--art-b)" {...INK} />
      <circle cx="14" cy="4" r="8" fill="var(--art-b)" {...INK} />
    </g>
  </svg>
);

/** Drugs at the synapse: steam from a coffee cup turns into small molecules that plug receptors on a membrane, leaving the natural messenger nowhere to land. */
const DrugsAtSynapse: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* coffee cup */}
    <ellipse cx="140" cy="236" rx="86" ry="14" fill="var(--art-soft)" {...INK} />
    <path d="M188 168 C224 166 224 214 186 210" fill="none" {...INK} strokeWidth={10} />
    <path d="M188 168 C224 166 224 214 186 210" fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    <path d="M84 150 L196 150 L188 214 C186 226 176 230 164 230 L116 230 C104 230 94 226 92 214 Z" fill="var(--art-paper)" {...INK} />
    <rect x="84" y="150" width="112" height="14" rx="7" fill="var(--art-b)" {...INK} />
    {/* steam becoming molecules */}
    {[118, 156].map((x) => (
      <path key={x} d={`M${x} 136 C${x - 14} 116 ${x + 14} 104 ${x} 82`} fill="none" stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
    ))}
    {[
      [220, 74, 12],
      [300, 56, 14],
      [380, 84, 13],
    ].map(([x, y, r]) => (
      <polygon key={x} points={hex(x, y, r)} fill="var(--art-c)" {...INK} />
    ))}
    {/* membrane with receptor cups */}
    <rect x="330" y="200" width="420" height="42" rx="21" fill="var(--art-soft)" {...INK} />
    {[420, 500, 580, 660].map((x) => (
      <path key={x} d={`M${x - 20} 200 L${x - 20} 180 Q${x} 206 ${x + 20} 180 L${x + 20} 200`} fill="var(--art-a)" {...INK} />
    ))}
    {/* plugged receptors */}
    {[420, 580, 660].map((x) => (
      <polygon key={x} points={hex(x, 176, 14)} fill="var(--art-c)" {...INK} />
    ))}
    {/* the natural messenger, waiting */}
    {[
      [470, 120],
      [520, 100],
      [620, 126],
      [700, 92],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="10" fill="var(--art-b)" {...INK} />
    ))}
    <circle cx="500" cy="172" r="10" fill="var(--art-b)" {...INK} />
  </svg>
);

/** A map of the brain: a side view of the brain in coloured lobes, laid on a folded paper map with a pin in the frontal lobe. */
const MapOfTheBrain: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* folded map */}
    {[
      "120,56 300,40 300,228 120,244",
      "300,40 500,56 500,244 300,228",
      "500,56 680,40 680,228 500,244",
    ].map((p) => (
      <polygon key={p} points={p} fill="var(--art-paper)" {...INK} />
    ))}
    <path d="M140 210 C170 170 150 130 190 100 C210 86 230 90 250 76" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeDasharray="4 9" strokeLinecap="round" />
    <path d="M600 216 C620 180 650 170 660 130" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeDasharray="4 9" strokeLinecap="round" />
    {/* brainstem and cerebellum */}
    <rect x="462" y="180" width="30" height="64" rx="14" fill="var(--art-soft)" {...INK} />
    <ellipse cx="540" cy="200" rx="46" ry="27" fill="var(--art-paper)" {...INK} />
    {[-10, 0, 10].map((d) => (
      <path key={d} d={`M506 ${204 + d} Q540 ${194 + d} 576 ${204 + d}`} fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    ))}
    {/* lobes */}
    <path d="M410 150 C370 156 330 158 300 158 C278 166 252 164 246 142 C230 88 280 48 360 44 L410 42 C420 90 415 120 410 150 Z" fill="var(--art-a)" {...INK} />
    <path d="M410 42 C460 40 515 54 548 88 L520 150 L410 150 C415 120 420 90 410 42 Z" fill="var(--art-b)" {...INK} />
    <path d="M548 88 C586 122 584 166 552 184 L520 150 Z" fill="var(--art-c)" {...INK} />
    <path d="M300 158 C330 158 370 156 410 150 L520 150 L552 184 C514 200 476 196 446 202 C404 214 362 212 332 202 C300 194 276 180 280 166 C284 160 292 158 300 158 Z" fill="var(--art-soft)" {...INK} />
    {/* folds */}
    {["M284 96 q16 -14 32 0 t32 0", "M300 128 q16 -14 32 0 t32 0", "M440 84 q16 -14 32 0 t32 0", "M446 120 q14 -12 28 0", "M340 184 q16 -12 32 0 t32 0 t32 0"].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* pin */}
    <g transform="translate(500 112)">
      <path d="M0 0 L0 -26" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="0" cy="-36" r="15" fill="var(--art-c)" {...INK} />
      <circle cx="-5" cy="-41" r="4" fill="var(--art-paper)" />
    </g>
  </svg>
);

/** What damage teaches: a brain built from tiles with one piece lifted out, leaving a gap, and a magnifying glass studying the missing piece. */
const WhatDamageTeaches: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* brainstem */}
    <rect x="268" y="196" width="34" height="50" rx="14" fill="var(--art-soft)" {...INK} />
    {/* tiles, one missing */}
    {[
      [110, 60, "var(--art-a)"],
      [290, 60, "var(--art-a)"],
      [110, 134, "var(--art-soft)"],
      [200, 134, "var(--art-a)"],
      [290, 134, "var(--art-soft)"],
    ].map(([x, y, fill]) => (
      <g key={`${x}-${y}`}>
        <rect x={x} y={y} width="86" height="70" rx="16" fill={fill as string} {...INK} />
        <path d={`M${(x as number) + 18} ${(y as number) + 40} q12 -16 24 0 t24 0`} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      </g>
    ))}
    <rect x="200" y="60" width="86" height="70" rx="16" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" />
    {/* the trail of the lifted piece */}
    <path d="M276 70 C330 30 400 30 440 64" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
    <g transform="translate(470 92) rotate(12)">
      <rect x="-43" y="-35" width="86" height="70" rx="16" fill="var(--art-b)" {...INK} />
      <circle cx="43" cy="0" r="11" fill="var(--art-b)" {...INK} />
      <rect x="30" y="-9" width="10" height="18" fill="var(--art-b)" />
      <path d="M-24 6 q12 -16 24 0 t24 0" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
    </g>
    {/* magnifying glass */}
    <g transform="translate(626 150)">
      <line x1="34" y1="34" x2="84" y2="84" stroke="var(--art-ink)" strokeWidth="14" strokeLinecap="round" />
      <line x1="34" y1="34" x2="84" y2="84" stroke="var(--art-c)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="0" cy="0" r="50" fill="var(--art-paper)" {...INK} strokeWidth={6} />
      <path d="M-26 -12 A30 30 0 0 1 -8 -28" fill="none" stroke="var(--art-soft)" strokeWidth="6" strokeLinecap="round" />
    </g>
  </svg>
);

/** Hemispheres and the left-brain myth: the brain from above as two equal halves joined by a little plank bridge. */
const HemispheresLimbic: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* left half */}
    <path d="M370 44 C290 34 206 72 200 140 C194 208 290 248 370 236 C380 180 380 100 370 44 Z" fill="var(--art-a)" {...INK} />
    {/* right half */}
    <path d="M430 44 C510 34 594 72 600 140 C606 208 510 248 430 236 C420 180 420 100 430 44 Z" fill="var(--art-c)" {...INK} />
    {/* folds */}
    {[
      "M250 92 C280 84 300 108 330 98",
      "M228 140 C262 128 290 156 340 140",
      "M252 190 C280 180 310 204 340 192",
    ].map((d) => (
      <g key={d}>
        <path d={d} fill="none" stroke="var(--art-paper)" strokeWidth="5" strokeLinecap="round" />
        <path d={d} fill="none" stroke="var(--art-paper)" strokeWidth="5" strokeLinecap="round" transform="translate(800 0) scale(-1 1)" />
      </g>
    ))}
    {/* bridge between the halves */}
    <path d="M372 118 Q400 130 428 118" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    <path d="M372 162 Q400 174 428 162" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    {[380, 394, 408, 422].map((x) => (
      <rect key={x} x={x - 5} y="124" width="10" height="44" rx="4" fill="var(--art-b)" {...INK} strokeWidth={2.5} />
    ))}
  </svg>
);

const DMN: [number, number][] = [
  [330, 96],
  [452, 60],
  [574, 104],
  [478, 168],
  [650, 62],
];
const TASK: [number, number][] = [
  [392, 212],
  [560, 222],
  [690, 196],
  [716, 128],
  [306, 176],
];

/** The brain as a network: a resting figure whose drifting thought links to a web of nodes, where the resting team glows and the task team is dim. */
const BrainNetworks: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* task network, quiet */}
    {[
      [0, 1],
      [1, 2],
      [2, 3],
      [0, 4],
      [3, 1],
    ].map(([a, b]) => (
      <line key={`t${a}${b}`} x1={TASK[a][0]} y1={TASK[a][1]} x2={TASK[b][0]} y2={TASK[b][1]} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* default network, busy */}
    {[
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [1, 4],
      [2, 4],
    ].map(([a, b]) => (
      <line key={`d${a}${b}`} x1={DMN[a][0]} y1={DMN[a][1]} x2={DMN[b][0]} y2={DMN[b][1]} stroke="var(--art-b)" strokeWidth="7" strokeLinecap="round" />
    ))}
    {TASK.map(([x, y]) => (
      <circle key={`${x}`} cx={x} cy={y} r="11" fill="var(--art-paper)" {...INK} />
    ))}
    {DMN.map(([x, y]) => (
      <circle key={`${x}`} cx={x} cy={y} r="17" fill="var(--art-b)" {...INK} />
    ))}
    {/* resting figure */}
    <rect x="48" y="222" width="210" height="14" rx="7" fill="var(--art-soft)" {...INK} />
    <rect x="96" y="192" width="140" height="32" rx="16" fill="var(--art-a)" {...INK} />
    <circle cx="76" cy="200" r="20" fill="var(--art-a)" {...INK} />
    {/* drifting thought */}
    <circle cx="112" cy="160" r="6" fill="var(--art-paper)" {...INK} />
    <circle cx="140" cy="130" r="10" fill="var(--art-paper)" {...INK} />
    <circle cx="186" cy="100" r="16" fill="var(--art-paper)" {...INK} />
    <path d="M206 92 C240 80 280 84 312 94" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" />
  </svg>
);

/** Neuroplasticity: two neurons joined by three links, from a faint unused one to a thick, busy one strengthened by use. */
const Neuroplasticity: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* links: thin, medium, thick */}
    <path d="M150 140 C300 50 500 50 650 140" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
    <path d="M168 160 C300 150 500 150 632 160" fill="none" stroke="var(--art-c)" strokeWidth="8" strokeLinecap="round" />
    <path d="M150 182 C300 250 500 250 650 182" fill="none" stroke="var(--art-b)" strokeWidth="18" strokeLinecap="round" />
    {/* signals travelling the busy link */}
    {[290, 400, 510].map((x) => (
      <circle key={x} cx={x} cy={x === 400 ? 233 : 228} r="6" fill="var(--art-paper)" {...INK} strokeWidth={2} />
    ))}
    {/* the two neurons */}
    {[
      [128, "var(--art-a)", -1],
      [672, "var(--art-c)", 1],
    ].map(([x, fill, s]) => (
      <g key={x as number} transform={`translate(${x} 160)`}>
        {[-50, 0, 50].map((a) => (
          <line key={a} x1="0" y1="0" x2={(s as number) * 70} y2="0" transform={`rotate(${a})`} stroke={fill as string} strokeWidth="8" strokeLinecap="round" />
        ))}
        <circle r="40" fill={fill as string} {...INK} />
        <circle r="13" fill="var(--art-paper)" {...INK} />
      </g>
    ))}
  </svg>
);

/** Neurogenesis, critical periods and brain training: on one shelf, a sprouting neuron in a pot, an hourglass, and a puzzle game with a question mark. */
const NeurogenesisCriticalPeriods: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="70" y1="228" x2="730" y2="228" {...INK} />
    {/* pot with a new neuron sprouting */}
    <path d="M136 168 L244 168 L232 226 L148 226 Z" fill="var(--art-c)" {...INK} />
    <rect x="128" y="156" width="124" height="18" rx="7" fill="var(--art-c)" {...INK} />
    <path d="M190 156 C190 130 184 110 192 86" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    {["M192 86 L168 62", "M192 86 L216 60", "M192 86 L192 52", "M190 128 L214 112"].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    ))}
    <circle cx="192" cy="86" r="14" fill="var(--art-a)" {...INK} />
    {/* hourglass: windows that close */}
    <rect x="344" y="44" width="112" height="14" rx="7" fill="var(--art-soft)" {...INK} />
    <rect x="344" y="212" width="112" height="14" rx="7" fill="var(--art-soft)" {...INK} />
    <path d="M360 58 L440 58 C440 100 412 120 406 135 C412 150 440 170 440 212 L360 212 C360 170 388 150 394 135 C388 120 360 100 360 58 Z" fill="var(--art-paper)" {...INK} />
    <path d="M378 84 L422 84 C418 100 406 110 400 118 C394 110 382 100 378 84 Z" fill="var(--art-b)" />
    <path d="M370 210 C374 186 390 176 400 176 C410 176 426 186 430 210 Z" fill="var(--art-b)" />
    <line x1="400" y1="136" x2="400" y2="172" stroke="var(--art-b)" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
    {/* puzzle game */}
    <rect x="540" y="68" width="160" height="158" rx="18" fill="var(--art-paper)" {...INK} />
    {[0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => (
        <rect
          key={`${r}${c}`}
          x={562 + c * 40}
          y={90 + r * 40}
          width="32"
          height="32"
          rx="7"
          fill={(r + c) % 3 === 0 ? "var(--art-a)" : "var(--art-soft)"}
          {...INK}
          strokeWidth={2.5}
        />
      )),
    )}
    <g transform="translate(722 52)">
      <circle r="22" fill="var(--art-b)" {...INK} />
      <path d="M-7 -6 C-7 -16 9 -16 9 -6 C9 0 1 1 1 7" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="1" cy="14" r="2.5" fill="var(--art-ink)" />
    </g>
  </svg>
);

/** Lesions, stimulation and recording: a fine electrode touching a neuron and a beam of light shining on it, with the recorded spikes on a screen. */
const LesionsStimulationRecording: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* light beam for stimulation */}
    <polygon points="196,62 214,48 360,170 300,206" fill="var(--art-b)" opacity="0.45" />
    <rect x="150" y="30" width="64" height="26" rx="12" transform="rotate(38 182 43)" fill="var(--art-b)" {...INK} />
    {/* neuron */}
    {["M340 180 L260 236", "M340 180 L250 160", "M340 180 L400 240", "M340 180 L436 196", "M340 180 L296 104"].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-a)" strokeWidth="9" strokeLinecap="round" />
    ))}
    <circle cx="340" cy="180" r="44" fill="var(--art-a)" {...INK} />
    <circle cx="340" cy="180" r="14" fill="var(--art-paper)" {...INK} />
    {/* electrode and its wire */}
    <path d="M524 44 C560 36 560 96 590 96" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    <polygon points="496,54 506,62 384,148" fill="var(--art-paper)" {...INK} />
    <rect x="494" y="40" width="40" height="18" rx="6" transform="rotate(-38 514 49)" fill="var(--art-c)" {...INK} />
    {/* recording screen */}
    <rect x="590" y="66" width="160" height="110" rx="16" fill="var(--art-paper)" {...INK} />
    <path
      d="M606 136 L632 136 L638 96 L644 146 L650 136 L676 136 L682 96 L688 146 L694 136 L702 136 L708 96 L714 146 L720 136 L734 136"
      fill="none"
      stroke="var(--art-c)"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="640" y="176" width="60" height="24" fill="var(--art-soft)" {...INK} />
    <rect x="616" y="198" width="108" height="14" rx="7" fill="var(--art-soft)" {...INK} />
  </svg>
);

/** EEG and MEG: a person wearing a cap of electrodes, wires carrying noisy waves that are averaged into one clear bump. */
const EegMeg: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* wires run behind the head */}
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M150 ${100 + i * 12} C220 ${100 + i * 12} 236 ${70 + i * 30} 290 ${70 + i * 30}`} fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    ))}
    {/* person */}
    <path d="M66 256 C66 214 100 200 150 200 C200 200 234 214 234 256 Z" fill="var(--art-a)" {...INK} />
    <circle cx="150" cy="130" r="62" fill="var(--art-soft)" {...INK} />
    {/* electrode cap */}
    <path d="M92 108 C104 64 196 64 208 108" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    {[
      [96, 100],
      [122, 76],
      [156, 70],
      [190, 82],
      [208, 110],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="8" fill="var(--art-b)" {...INK} />
    ))}
    {/* noisy single trials */}
    {[70, 100, 130, 160, 190].map((y) => (
      <path
        key={y}
        d={`M290 ${y} l14 -8 l12 12 l14 -14 l12 10 l14 -6 l12 12 l14 -16 l12 10 l14 -4 l12 8 l14 -10 l12 6 l14 -2 l12 4`}
        fill="none"
        stroke="var(--art-c)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
    ))}
    {/* combining arrow */}
    <path d="M500 130 L560 130" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    <path d="M548 118 L562 130 L548 142" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {/* the clean average */}
    <rect x="584" y="62" width="168" height="136" rx="18" fill="var(--art-paper)" {...INK} />
    <line x1="604" y1="150" x2="732" y2="150" stroke="var(--art-line)" strokeWidth="3" />
    <path d="M604 150 C630 150 640 160 650 160 C664 160 672 92 690 92 C708 92 712 150 732 150" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** fMRI and its limits: a fish sliding on a bed into a big ring scanner, beside a grid of voxels where a few light up by chance. */
const FmriLimits: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* scanner */}
    <rect x="304" y="210" width="156" height="30" rx="10" fill="var(--art-soft)" {...INK} />
    <circle cx="382" cy="128" r="96" fill="var(--art-paper)" {...INK} />
    <circle cx="382" cy="128" r="52" fill="var(--art-soft)" {...INK} />
    <circle cx="382" cy="128" r="74" fill="none" stroke="var(--art-line)" strokeWidth="3" />
    {/* bed */}
    <rect x="100" y="162" width="20" height="74" rx="6" fill="var(--art-soft)" {...INK} />
    <rect x="90" y="150" width="334" height="16" rx="8" fill="var(--art-a)" {...INK} />
    {/* fish */}
    <g transform="translate(206 128)">
      <path d="M44 0 L74 -18 L70 0 L74 18 Z" fill="var(--art-c)" {...INK} />
      <ellipse cx="0" cy="0" rx="52" ry="20" fill="var(--art-c)" {...INK} />
      <circle cx="-30" cy="-4" r="4" fill="var(--art-ink)" />
      <path d="M-6 -16 C2 -4 2 4 -6 16" fill="none" stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" />
    </g>
    {/* voxel grid with chance hits */}
    <rect x="530" y="48" width="210" height="190" rx="18" fill="var(--art-paper)" {...INK} />
    {[0, 1, 2, 3, 4].map((r) =>
      [0, 1, 2, 3, 4].map((c) => {
        const lit = (r === 1 && c === 3) || (r === 3 && c === 1) || (r === 4 && c === 4);
        return (
          <rect
            key={`${r}${c}`}
            x={550 + c * 36}
            y={64 + r * 33}
            width="28"
            height="26"
            rx="5"
            fill={lit ? "var(--art-b)" : "var(--art-wash)"}
            stroke={lit ? "var(--art-ink)" : "var(--art-line)"}
            strokeWidth={lit ? 3 : 2}
          />
        );
      }),
    )}
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-neuron-and-neighbours": NeuronAndNeighbours,
  "w1-l2-resting-and-action-potential": RestingAndActionPotential,
  "w1-l3-myelin-speed-coding": MyelinSpeedCoding,
  "w2-l1-chemical-synapse": ChemicalSynapse,
  "w2-l2-neurotransmitters-receptors": NeurotransmittersReceptors,
  "w2-l3-drugs-dopamine-serotonin": DrugsAtSynapse,
  "w3-l1-map-of-the-brain": MapOfTheBrain,
  "w3-l2-what-damage-teaches": WhatDamageTeaches,
  "w3-l3-hemispheres-limbic": HemispheresLimbic,
  "w4-l1-brain-networks": BrainNetworks,
  "w4-l2-neuroplasticity": Neuroplasticity,
  "w4-l3-neurogenesis-critical-periods-training": NeurogenesisCriticalPeriods,
  "w5-l1-lesions-stimulation-recording": LesionsStimulationRecording,
  "w5-l2-eeg-meg": EegMeg,
  "w5-l3-fmri-and-its-limits": FmriLimits,
};
