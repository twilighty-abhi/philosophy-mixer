import { BANNER, INK, type Art } from "../kit";

/** A soft cloud outline with a flat base, centred on (cx, cy) and scaled by s. */
const cloud = (cx: number, cy: number, s: number) =>
  `M${cx - 40 * s} ${cy + 14 * s} A${16 * s} ${16 * s} 0 0 1 ${cx - 34 * s} ${cy - 16 * s} A${22 * s} ${22 * s} 0 0 1 ${cx + 6 * s} ${cy - 26 * s} A${20 * s} ${20 * s} 0 0 1 ${cx + 40 * s} ${cy - 10 * s} A${13 * s} ${13 * s} 0 0 1 ${cx + 40 * s} ${cy + 14 * s} Z`;

/** An abstract standing person whose feet rest at (x, y). */
const Figure = ({ x, y, s = 1, body = "var(--art-a)", head = "var(--art-b)" }: { x: number; y: number; s?: number; body?: string; head?: string }) => (
  <g>
    <rect x={x - 16 * s} y={y - 44 * s} width={32 * s} height={44 * s} rx={16 * s} fill={body} {...INK} />
    <circle cx={x} cy={y - 60 * s} r={14 * s} fill={head} {...INK} />
  </g>
);

/** Where normal ends: one smooth band from ordinary to severe, with four flags planted at different points, because no single line is agreed. */
const WhatCountsAsADisorder: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* four definitions, four different places to draw the line */}
    {[
      { x: 300, top: 92, fill: "var(--art-b)" },
      { x: 384, top: 68, fill: "var(--art-c)" },
      { x: 468, top: 100, fill: "var(--art-a)" },
      { x: 556, top: 80, fill: "var(--art-soft)" },
    ].map((f) => (
      <g key={f.x}>
        <line x1={f.x} y1={f.top} x2={f.x} y2="166" {...INK} />
        <path d={`M${f.x} ${f.top} L${f.x + 44} ${f.top + 14} L${f.x} ${f.top + 28} Z`} fill={f.fill} {...INK} />
      </g>
    ))}
    {/* the continuum itself */}
    <rect x="90" y="166" width="620" height="44" rx="22" fill="var(--art-paper)" {...INK} />
    {Array.from({ length: 10 }, (_, i) => (
      <circle
        key={i}
        cx={124 + i * 61}
        cy="188"
        r={4 + i * 1.3}
        fill={i < 4 ? "var(--art-soft)" : i < 7 ? "var(--art-a)" : "var(--art-c)"}
      />
    ))}
    {/* who decides? */}
    <g transform="translate(680 92)">
      <circle r="30" fill="var(--art-paper)" {...INK} />
      <path d="M-9 -8 C-9 -20 9 -20 9 -8 C9 0 0 0 0 8" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="0" cy="18" r="3.5" fill="var(--art-a)" />
    </g>
  </svg>
);

/** The diagnostic manual and its critics: an open manual beside a target whose darts cluster tightly but off-centre, reliable without being valid. */
const DsmAndItsCritics: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the open manual */}
    <rect x="108" y="96" width="264" height="126" rx="10" fill="var(--art-a)" {...INK} />
    <path d="M240 92 C200 78 154 78 120 88 L120 208 C154 198 200 198 240 212 Z" fill="var(--art-paper)" {...INK} />
    <path d="M240 92 C280 78 326 78 360 88 L360 208 C326 198 280 198 240 212 Z" fill="var(--art-paper)" {...INK} />
    {[112, 134, 156, 178].map((y) => (
      <g key={y}>
        <line x1="140" y1={y} x2="222" y2={y + 2} stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
        <line x1="258" y1={y + 2} x2="340" y2={y} stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
      </g>
    ))}
    {/* target on a stand */}
    <line x1="530" y1="200" x2="506" y2="250" {...INK} />
    <line x1="610" y1="200" x2="634" y2="250" {...INK} />
    {[86, 62, 38, 14].map((r, i) => (
      <circle key={r} cx="570" cy="140" r={r} fill={i % 2 ? "var(--art-soft)" : "var(--art-paper)"} {...INK} />
    ))}
    <circle cx="570" cy="140" r="14" fill="var(--art-b)" {...INK} />
    {/* darts: tightly grouped, consistently in the wrong place */}
    {[
      [612, 92],
      [626, 104],
      [606, 110],
      [620, 86],
    ].map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <line x1={x} y1={y} x2={x + 34} y2={y - 26} stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
        <path d={`M${x + 34} ${y - 26} l14 -3 l-5 14 Z`} fill="var(--art-c)" {...INK} strokeWidth="2.5" />
        <circle cx={x} cy={y} r="7" fill="var(--art-c)" {...INK} strokeWidth="2.5" />
      </g>
    ))}
  </svg>
);

/** Beyond boxes: several separate causes flow together into three overlapping circles, read off a single continuous scale. */
const DimensionsComorbidityAndCauses: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* many causes, converging */}
    {[
      { y: 64, c: "var(--art-a)" },
      { y: 116, c: "var(--art-b)" },
      { y: 168, c: "var(--art-c)" },
      { y: 220, c: "var(--art-b)" },
    ].map((s) => (
      <g key={s.y}>
        <path d={`M96 ${s.y} C220 ${s.y} 300 150 420 150`} fill="none" stroke={s.c} strokeWidth="6" strokeLinecap="round" />
        <circle cx="86" cy={s.y} r="11" fill={s.c} {...INK} />
      </g>
    ))}
    {/* overlapping diagnoses */}
    <circle cx="480" cy="118" r="62" fill="var(--art-a)" fillOpacity="0.55" {...INK} />
    <circle cx="560" cy="118" r="62" fill="var(--art-b)" fillOpacity="0.55" {...INK} />
    <circle cx="520" cy="186" r="62" fill="var(--art-c)" fillOpacity="0.55" {...INK} />
    {/* a dimension instead of a box */}
    <rect x="690" y="60" width="24" height="168" rx="12" fill="var(--art-paper)" {...INK} />
    {[84, 108, 132, 156, 180, 204].map((y) => (
      <line key={y} x1="696" y1={y} x2="708" y2={y} stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    ))}
    <circle cx="702" cy="116" r="14" fill="var(--art-a)" {...INK} />
  </svg>
);

/** Anxiety and exposure: a figure climbs a staircase of small steps; the cloud of fear shrinks the higher they go. */
const AnxietyDisorders: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="740" y2="236" {...INK} />
    {/* the exposure ladder */}
    {[0, 1, 2, 3, 4].map((i) => (
      <rect
        key={i}
        x={120 + i * 100}
        y={236 - (i + 1) * 32}
        width="100"
        height={(i + 1) * 32}
        fill={i % 2 ? "var(--art-soft)" : "var(--art-paper)"}
        {...INK}
      />
    ))}
    <Figure x={270} y={172} />
    {/* fear clouds, large below and small above */}
    <path d={cloud(176, 76, 1.4)} fill="var(--art-c)" {...INK} />
    <path d={cloud(420, 66, 0.8)} fill="var(--art-c)" {...INK} />
    <path d={cloud(560, 40, 0.4)} fill="var(--art-c)" {...INK} />
    {/* calm at the top */}
    <circle cx="690" cy="96" r="26" fill="var(--art-b)" {...INK} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <line
        key={a}
        x1={690 + 34 * Math.cos((a * Math.PI) / 180)}
        y1={96 + 34 * Math.sin((a * Math.PI) / 180)}
        x2={690 + 44 * Math.cos((a * Math.PI) / 180)}
        y2={96 + 44 * Math.sin((a * Math.PI) / 180)}
        stroke="var(--art-b)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    ))}
  </svg>
);

/** Obsessive-compulsive loop: thought, worry and ritual chase each other round a ring, and a dotted path leads out through a gap in it. */
const ObsessiveCompulsiveDisorder: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the maintenance loop, with an opening */}
    <path d="M398 104 A86 86 0 1 0 398 176" fill="none" stroke="var(--art-soft)" strokeWidth="18" strokeLinecap="round" />
    <path d="M398 104 A86 86 0 1 0 398 176" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
    <path d="M334 44 L320 54 L334 64" fill="none" {...INK} />
    <path d="M306 216 L320 226 L306 236" fill="none" {...INK} />
    {/* thought, worry, ritual */}
    <circle cx="263" cy="74" r="18" fill="var(--art-b)" {...INK} />
    <circle cx="234" cy="140" r="18" fill="var(--art-c)" {...INK} />
    <circle cx="263" cy="206" r="18" fill="var(--art-paper)" {...INK} />
    <circle cx="263" cy="74" r="5" fill="var(--art-ink)" />
    <path d="M226 140 q4 -8 8 0 t8 0" fill="none" stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" />
    <path d="M256 206 l5 5 l9 -10" fill="none" stroke="var(--art-a)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {/* the way out */}
    <path
      d="M412 140 C470 140 500 196 580 196 C630 196 662 186 690 184"
      fill="none"
      stroke="var(--art-b)"
      strokeWidth="8"
      strokeLinecap="round"
      strokeDasharray="1 16"
    />
    <Figure x={690} y={184} body="var(--art-c)" head="var(--art-b)" />
  </svg>
);

/** Depression, one label many forms: a single large cloud above five tiles, each holding a different kind of weather. */
const DepressionWhatItIs: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d={cloud(400, 92, 2.3)} fill="var(--art-soft)" {...INK} />
    {[140, 250, 360, 470, 580].map((x) => (
      <g key={x}>
        <line x1={x + 40} y1="134" x2={x + 40} y2="164" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
        <rect x={x} y="168" width="80" height="68" rx="14" fill="var(--art-paper)" {...INK} />
      </g>
    ))}
    {/* rain */}
    {[
      [164, 196],
      [190, 210],
      [204, 188],
    ].map(([x, y]) => (
      <path key={x} d={`M${x} ${y - 10} C${x + 6} ${y - 2} ${x + 7} ${y + 2} ${x + 7} ${y + 5} A7 7 0 0 1 ${x - 7} ${y + 5} C${x - 7} ${y + 2} ${x - 6} ${y - 2} ${x} ${y - 10} Z`} fill="var(--art-c)" />
    ))}
    {/* a moon for sleepless nights */}
    <path d="M298 184 A20 20 0 1 0 306 216 A15 15 0 1 1 298 184 Z" fill="var(--art-b)" {...INK} />
    {/* a low sun on the horizon */}
    <line x1="374" y1="214" x2="426" y2="214" {...INK} />
    <path d="M382 212 A18 18 0 0 1 418 212 Z" fill="var(--art-b)" {...INK} />
    {/* fog */}
    {[188, 202, 216].map((y, i) => (
      <path key={y} d={`M${486 + i * 4} ${y} q8 -6 16 0 t16 0 t16 0`} fill="none" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* still, cold air */}
    {[0, 60, 120].map((a) => (
      <line
        key={a}
        x1={620 - 18 * Math.cos((a * Math.PI) / 180)}
        y1={202 - 18 * Math.sin((a * Math.PI) / 180)}
        x2={620 + 18 * Math.cos((a * Math.PI) / 180)}
        y2={202 + 18 * Math.sin((a * Math.PI) / 180)}
        stroke="var(--art-c)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    ))}
  </svg>
);

/** Models that held and one that failed: a roof slab on three columns, the third only a dashed outline with its pieces on the ground. */
const WhyDepressionModelsAndWhatFailed: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="236" x2="740" y2="236" {...INK} />
    {/* two models that hold */}
    {[
      { x: 220, c: "var(--art-soft)" },
      { x: 380, c: "var(--art-c)" },
    ].map((p) => (
      <g key={p.x}>
        <rect x={p.x} y="108" width="56" height="128" fill={p.c} {...INK} />
        <rect x={p.x - 8} y="98" width="72" height="14" rx="4" fill="var(--art-paper)" {...INK} />
        <rect x={p.x - 8} y="224" width="72" height="12" rx="4" fill="var(--art-paper)" {...INK} />
      </g>
    ))}
    {/* the celebrated finding that did not replicate */}
    <rect x="540" y="108" width="56" height="128" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="6 9" strokeLinecap="round" />
    <rect x="532" y="98" width="72" height="14" rx="4" fill="var(--art-paper)" {...INK} />
    <rect x="626" y="214" width="46" height="22" rx="4" fill="var(--art-a)" {...INK} />
    <rect x="664" y="200" width="40" height="18" rx="4" fill="var(--art-a)" transform="rotate(14 684 209)" {...INK} />
    <rect x="606" y="222" width="20" height="14" rx="3" fill="var(--art-a)" {...INK} />
    {/* the slab the models are meant to carry */}
    <rect x="180" y="70" width="460" height="28" rx="8" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Bipolar highs and lows: a long tide-like wave with the sun over its crest, a moon over its trough and a tide post marking the levels. */
const BipolarDisorder: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* sun above the high, moon above the low */}
    <circle cx="200" cy="64" r="26" fill="var(--art-b)" {...INK} />
    <path d="M396 108 A22 22 0 1 0 412 146 A17 17 0 1 1 396 108 Z" fill="var(--art-paper)" {...INK} />
    {/* the water */}
    <path
      d="M0 190 C60 190 120 112 200 112 C280 112 320 226 400 226 C480 226 520 112 600 112 C680 112 740 190 800 190 L800 280 L0 280 Z"
      fill="var(--art-soft)"
    />
    <path
      d="M0 190 C60 190 120 112 200 112 C280 112 320 226 400 226 C480 226 520 112 600 112 C680 112 740 190 800 190"
      fill="none"
      stroke="var(--art-a)"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {[
      [150, 170],
      [420, 252],
      [620, 160],
    ].map(([x, y]) => (
      <path key={x} d={`M${x} ${y} q14 -8 28 0 t28 0`} fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* tide post */}
    <rect x="690" y="60" width="20" height="200" rx="6" fill="var(--art-paper)" {...INK} />
    {[84, 112, 140, 168, 196].map((y) => (
      <line key={y} x1="694" y1={y} x2="706" y2={y} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    ))}
  </svg>
);

/** Trauma and resilience: a tree that has come through a storm, still standing with new leaves as the cloud moves away and the sun returns. */
const TraumaAndPtsd: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="120" cy="78" r="28" fill="var(--art-b)" {...INK} />
    {/* the storm, passing */}
    <path d={cloud(610, 84, 1.5)} fill="var(--art-c)" {...INK} />
    {[560, 596, 632, 668].map((x) => (
      <line key={x} x1={x} y1="124" x2={x + 10} y2="150" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* ground */}
    <path d="M0 226 C200 204 600 204 800 226 L800 280 L0 280 Z" fill="var(--art-soft)" />
    <path d="M0 226 C200 204 600 204 800 226" fill="none" {...INK} />
    {/* the tree */}
    <path d="M330 216 C334 180 326 150 318 120 L338 118 C346 150 352 180 352 214 Z" fill="var(--art-c)" {...INK} />
    <path d="M326 150 C306 140 296 130 290 116" fill="none" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <circle cx="324" cy="96" r="56" fill="var(--art-a)" {...INK} />
    <circle cx="280" cy="110" r="30" fill="var(--art-a)" {...INK} />
    {/* new growth */}
    {[
      [300, 70, -30],
      [350, 64, 20],
      [372, 106, 50],
      [268, 100, -60],
      [318, 120, 0],
    ].map(([x, y, r]) => (
      <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="11" ry="6" fill="var(--art-b)" transform={`rotate(${r} ${x} ${y})`} {...INK} strokeWidth="2" />
    ))}
  </svg>
);

/** Disease, learning or choice: a signpost with three arms pointing different ways, and stones of growing size for a spectrum of severity. */
const WhatIsAddiction: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <ellipse cx="400" cy="238" rx="120" ry="12" fill="var(--art-soft)" />
    {/* three explanations */}
    <path d="M400 64 L250 64 L228 84 L250 104 L400 104 Z" fill="var(--art-a)" {...INK} />
    <path d="M400 116 L556 116 L578 136 L556 156 L400 156 Z" fill="var(--art-b)" {...INK} />
    <path d="M400 168 L272 168 L250 188 L272 208 L400 208 Z" fill="var(--art-c)" {...INK} />
    <rect x="388" y="44" width="24" height="194" rx="6" fill="var(--art-paper)" {...INK} />
    {/* a symbol on each arm */}
    <circle cx="300" cy="84" r="10" fill="var(--art-paper)" {...INK} />
    <path d="M500 126 L512 146 L488 146 Z" fill="var(--art-paper)" {...INK} />
    <rect x="312" y="178" width="20" height="20" rx="3" fill="var(--art-paper)" {...INK} />
    {/* a spectrum of severity */}
    {[
      { x: 600, r: 8 },
      { x: 638, r: 13 },
      { x: 688, r: 20 },
    ].map((s) => (
      <circle key={s.x} cx={s.x} cy={236 - s.r} r={s.r} fill="var(--art-soft)" {...INK} />
    ))}
    {[
      { x: 132, r: 22 },
      { x: 170, r: 15 },
    ].map((b) => (
      <path key={b.x} d={`M${b.x - b.r} 236 A${b.r} ${b.r} 0 0 1 ${b.x + b.r} 236 Z`} fill="var(--art-c)" {...INK} />
    ))}
    <line x1="96" y1="236" x2="210" y2="236" {...INK} />
  </svg>
);

/** Learning and reward: a ringing bell sends a pulse along a line to two bars, a tall one for wanting (a magnet) and a short one for liking (a heart). */
const LearningRewardAndTheAddictedBrain: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the cue */}
    <path d="M110 166 C110 114 122 88 144 88 C166 88 178 114 178 166 Z" fill="var(--art-b)" {...INK} />
    <rect x="100" y="164" width="88" height="14" rx="7" fill="var(--art-b)" {...INK} />
    <circle cx="144" cy="186" r="8" fill="var(--art-ink)" />
    <circle cx="144" cy="82" r="7" fill="var(--art-paper)" {...INK} />
    {[24, 40].map((d) => (
      <g key={d}>
        <path d={`M${180 + d / 2} ${100 - d / 3} q${d / 2} ${d / 2} 0 ${d + 10}`} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
        <path d={`M${108 - d / 2} ${100 - d / 3} q${-d / 2} ${d / 2} 0 ${d + 10}`} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    {/* the teaching signal: a spike that comes at the cue */}
    <path d="M222 156 L270 156 L288 92 L306 206 L322 156 L520 156" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    {/* wanting grows, liking does not */}
    <line x1="556" y1="236" x2="756" y2="236" {...INK} />
    <rect x="578" y="64" width="64" height="172" rx="8" fill="var(--art-a)" {...INK} />
    <path d="M596 92 L596 108 A14 14 0 0 0 624 108 L624 92" fill="none" stroke="var(--art-paper)" strokeWidth="8" />
    <rect x="672" y="176" width="64" height="60" rx="8" fill="var(--art-c)" {...INK} />
    <path d="M704 220 C688 210 688 194 698 194 C702 194 704 198 704 198 C704 198 706 194 710 194 C720 194 720 210 704 220 Z" fill="var(--art-paper)" {...INK} strokeWidth="2" />
  </svg>
);

/** Recovery as the usual outcome: a winding path through rolling hills towards a rising sun, with a handrail along the steep part. */
const RecoveryTreatmentAndHarmReduction: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="676" cy="114" r="36" fill="var(--art-b)" {...INK} />
    {/* hills */}
    <path d="M0 160 C150 108 300 140 420 122 C560 100 680 128 800 110 L800 280 L0 280 Z" fill="var(--art-soft)" {...INK} />
    <path d="M0 224 C200 184 380 240 560 204 C660 186 740 192 800 198 L800 280 L0 280 Z" fill="var(--art-paper)" {...INK} />
    {/* the path */}
    <path d="M150 276 C260 246 170 206 300 194 C420 182 380 152 500 140 C560 134 590 126 618 120" fill="none" stroke="var(--art-b)" strokeWidth="12" strokeLinecap="round" />
    {/* handrail on the steep stretch */}
    <path d="M402 166 L486 138" fill="none" {...INK} />
    {[402, 444, 486].map((x, i) => (
      <line key={x} x1={x} y1={166 - i * 14} x2={x} y2={186 - i * 14} {...INK} />
    ))}
    <Figure x={300} y={192} s={0.8} />
  </svg>
);

/** Psychosis as a continuum: a seashell gives off sound waves beside a gauge with a smooth range and a needle that can sit anywhere along it. */
const WhatPsychosisIs: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* a shell, listening */}
    <path d="M150 224 L100 158 A64 64 0 0 1 200 158 Z" fill="var(--art-b)" {...INK} />
    {[-30, -15, 0, 15, 30].map((d) => (
      <line key={d} x1="150" y1="222" x2={150 + d * 1.5} y2={136 + Math.abs(d) * 0.4} stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    ))}
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${218 + i * 20} ${118 - i * 10} q${14 + i * 6} ${22 + i * 10} 0 ${44 + i * 20}`} fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* the gauge */}
    <path d="M340 224 A160 160 0 0 1 660 224 Z" fill="var(--art-paper)" {...INK} />
    <path d="M376 224 A124 124 0 0 1 438 116.6" fill="none" stroke="var(--art-soft)" strokeWidth="22" />
    <path d="M438 116.6 A124 124 0 0 1 562 116.6" fill="none" stroke="var(--art-b)" strokeWidth="22" />
    <path d="M562 116.6 A124 124 0 0 1 624 224" fill="none" stroke="var(--art-a)" strokeWidth="22" />
    {[150, 165, 180].map((a) => (
      <line key={a} x1={500 + 100 * Math.cos((a * Math.PI) / 180)} y1={224 - 100 * Math.sin((a * Math.PI) / 180)} x2={500 + 88 * Math.cos((a * Math.PI) / 180)} y2={224 - 88 * Math.sin((a * Math.PI) / 180)} stroke="var(--art-line)" strokeWidth="3" />
    ))}
    <line x1="500" y1="224" x2="436" y2="148" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <circle cx="500" cy="224" r="14" fill="var(--art-c)" {...INK} />
    <line x1="320" y1="238" x2="680" y2="238" {...INK} />
  </svg>
);

/** Vulnerability plus stress: drops from a cloud fill a glass whose base is lined with many small pebbles, while a tap lets water out to a growing plant. */
const CausesAndTreatmentOfSchizophrenia: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="120" y1="236" x2="700" y2="236" {...INK} />
    {/* stress falling in */}
    <path d={cloud(392, 54, 0.9)} fill="var(--art-c)" {...INK} />
    {[
      [376, 84],
      [406, 92],
    ].map(([x, y]) => (
      <path key={x} d={`M${x} ${y - 8} C${x + 5} ${y - 2} ${x + 6} ${y + 2} ${x + 6} ${y + 4} A6 6 0 0 1 ${x - 6} ${y + 4} C${x - 6} ${y + 2} ${x - 5} ${y - 2} ${x} ${y - 8} Z`} fill="var(--art-c)" />
    ))}
    {/* the glass: water above a bed of small pebbles (many genes, each small) */}
    <path d="M346 150 L352 234 L448 234 L454 150 Z" fill="var(--art-soft)" />
    {Array.from({ length: 7 }, (_, i) => (
      <circle key={i} cx={362 + i * 13} cy={226 - (i % 2) * 4} r="6" fill="var(--art-a)" />
    ))}
    <line x1="346" y1="150" x2="454" y2="150" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" />
    <path d="M340 108 L352 236 L448 236 L460 108" fill="none" {...INK} />
    {/* a tap: treatment and support let the level fall */}
    <rect x="452" y="170" width="44" height="14" rx="4" fill="var(--art-b)" {...INK} />
    <rect x="484" y="182" width="12" height="12" rx="3" fill="var(--art-b)" {...INK} />
    <path d="M492 202 C510 228 540 226 560 222" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" />
    {/* something growing */}
    <path d="M584 236 L578 204 L626 204 L620 236 Z" fill="var(--art-a)" {...INK} />
    <path d="M602 204 C602 180 598 164 604 142" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="588" cy="170" rx="14" ry="7" fill="var(--art-b)" transform="rotate(30 588 170)" {...INK} />
    <ellipse cx="616" cy="156" rx="14" ry="7" fill="var(--art-b)" transform="rotate(-30 616 156)" {...INK} />
  </svg>
);

/** Personality in dimensions: a panel of five dials each set to its own level, beside a sapling for the slow improvement long-term studies show. */
const PersonalityDisorders: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="130" y="84" width="400" height="128" rx="20" fill="var(--art-paper)" {...INK} />
    {[
      { x: 186, a: 200, c: "var(--art-soft)" },
      { x: 258, a: 300, c: "var(--art-b)" },
      { x: 330, a: 250, c: "var(--art-a)" },
      { x: 402, a: 330, c: "var(--art-c)" },
      { x: 474, a: 220, c: "var(--art-soft)" },
    ].map((k) => (
      <g key={k.x}>
        <path d={`M${k.x - 28} 172 A30 30 0 1 1 ${k.x + 28} 172`} fill="none" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
        <circle cx={k.x} cy="156" r="22" fill={k.c} {...INK} />
        <line
          x1={k.x}
          y1="156"
          x2={k.x + 16 * Math.cos((k.a * Math.PI) / 180)}
          y2={156 + 16 * Math.sin((k.a * Math.PI) / 180)}
          stroke="var(--art-ink)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    ))}
    {[186, 258, 330, 402, 474].map((x) => (
      <circle key={x} cx={x} cy="106" r="4" fill="var(--art-line)" />
    ))}
    {/* a sapling, growing */}
    <ellipse cx="656" cy="238" rx="64" ry="14" fill="var(--art-soft)" {...INK} />
    <path d="M656 230 C656 196 650 166 660 120" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="636" cy="176" rx="20" ry="9" fill="var(--art-a)" transform="rotate(28 636 176)" {...INK} />
    <ellipse cx="678" cy="150" rx="20" ry="9" fill="var(--art-a)" transform="rotate(-30 678 150)" {...INK} />
    <ellipse cx="664" cy="112" rx="14" ry="8" fill="var(--art-b)" transform="rotate(-70 664 112)" {...INK} />
  </svg>
);

/** Psychopathy and the dark triad: a magnifying glass over three linked traits, beside a clipboard checklist for how the construct is measured. */
const PsychopathyAndTheDarkTriad: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* three related traits */}
    <path d="M300 104 L258 176 L342 176 Z" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinejoin="round" />
    <circle cx="300" cy="104" r="24" fill="var(--art-a)" {...INK} />
    <circle cx="258" cy="176" r="24" fill="var(--art-b)" {...INK} />
    <circle cx="342" cy="176" r="24" fill="var(--art-c)" {...INK} />
    {/* looked at closely */}
    <line x1="364" y1="214" x2="404" y2="250" stroke="var(--art-ink)" strokeWidth="18" strokeLinecap="round" />
    <line x1="364" y1="214" x2="404" y2="250" stroke="var(--art-b)" strokeWidth="10" strokeLinecap="round" />
    <circle cx="300" cy="150" r="90" fill="none" stroke="var(--art-ink)" strokeWidth="10" />
    <circle cx="300" cy="150" r="90" fill="none" stroke="var(--art-paper)" strokeWidth="4" />
    {/* a structured checklist */}
    <rect x="520" y="60" width="160" height="180" rx="12" fill="var(--art-paper)" {...INK} />
    <rect x="570" y="46" width="60" height="26" rx="7" fill="var(--art-c)" {...INK} />
    {[94, 130, 166, 202].map((y, i) => (
      <g key={y}>
        <rect x="542" y={y} width="20" height="20" rx="4" fill="none" {...INK} />
        <line x1="578" y1={y + 10} x2="656" y2={y + 10} stroke="var(--art-line)" strokeWidth="6" strokeLinecap="round" />
        {i !== 2 && <path d={`M546 ${y + 10} l5 5 l9 -11`} fill="none" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
      </g>
    ))}
  </svg>
);

/** Do therapies work: two overlapping bell curves showing an effect size, and three podiums of equal height, each with a medal, for the dodo bird verdict. */
const DoPsychotherapiesWork: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* control and treatment groups */}
    <path d="M80 222 C150 222 170 96 220 96 C270 96 290 222 360 222 Z" fill="var(--art-soft)" {...INK} />
    <path d="M170 222 C240 222 260 96 310 96 C360 96 380 222 450 222 Z" fill="var(--art-a)" fillOpacity="0.55" {...INK} />
    <line x1="60" y1="222" x2="470" y2="222" {...INK} />
    {/* the gap between the means */}
    <line x1="220" y1="96" x2="220" y2="64" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
    <line x1="310" y1="96" x2="310" y2="64" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
    <line x1="228" y1="64" x2="302" y2="64" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    {/* everybody has won, and all must have prizes */}
    <line x1="510" y1="222" x2="760" y2="222" {...INK} />
    {[
      { x: 520, c: "var(--art-paper)" },
      { x: 600, c: "var(--art-soft)" },
      { x: 680, c: "var(--art-paper)" },
    ].map((p) => (
      <g key={p.x}>
        <rect x={p.x} y="156" width="64" height="66" rx="6" fill={p.c} {...INK} />
        <path d={`M${p.x + 22} 96 L${p.x + 32} 120 L${p.x + 42} 96`} fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={p.x + 32} cy="130" r="15" fill="var(--art-b)" {...INK} />
      </g>
    ))}
  </svg>
);

/** Third-wave therapies: a calm seated figure on the bank watches thoughts float past on leaves down a stream. */
const ThirdWaveTherapies: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the stream */}
    <path d="M0 152 C200 122 420 190 800 150 L800 234 C560 264 300 206 0 242 Z" fill="var(--art-soft)" />
    <path d="M0 152 C200 122 420 190 800 150" fill="none" {...INK} />
    <path d="M0 242 C300 206 560 264 800 234" fill="none" {...INK} />
    {[
      [300, 220],
      [520, 214],
      [700, 196],
    ].map(([x, y]) => (
      <path key={x} d={`M${x} ${y} q16 -6 32 0`} fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* leaves, each carrying a thought */}
    {[
      { x: 250, y: 194, r: -8, c: "var(--art-b)" },
      { x: 450, y: 206, r: 6, c: "var(--art-a)" },
      { x: 650, y: 198, r: -4, c: "var(--art-b)" },
    ].map((l) => (
      <g key={l.x} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(1.25)`}>
        <path d="M-40 0 C-40 -20 10 -24 46 0 C10 24 -40 20 -40 0 Z" fill={l.c} {...INK} />
        <path d="M-52 4 L-40 0 L30 0" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
        <path d={cloud(2, -24, 0.42)} fill="var(--art-paper)" {...INK} strokeWidth="2.5" />
      </g>
    ))}
    {/* the observer, sitting quietly */}
    <ellipse cx="130" cy="126" rx="36" ry="11" fill="var(--art-c)" {...INK} />
    <rect x="114" y="80" width="32" height="44" rx="16" fill="var(--art-c)" {...INK} />
    <circle cx="130" cy="64" r="14" fill="var(--art-b)" {...INK} />
  </svg>
);

/** The trials you never saw: a few cards pinned up on a board in full view, while a filing cabinet bulges with papers that were never shown. */
const MedicationAndTheSerotoninDebate: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* what was published */}
    <rect x="100" y="56" width="300" height="168" rx="14" fill="var(--art-paper)" {...INK} />
    {[
      { x: 128, y: 82, r: -4 },
      { x: 220, y: 92, r: 3 },
      { x: 312, y: 80, r: -2 },
    ].map((c) => (
      <g key={c.x} transform={`rotate(${c.r} ${c.x + 32} ${c.y + 50})`}>
        <rect x={c.x} y={c.y} width="64" height="104" rx="6" fill="var(--art-soft)" {...INK} />
        <path d={`M${c.x + 14} ${c.y + 80} L${c.x + 32} ${c.y + 50} L${c.x + 50} ${c.y + 80} Z`} fill="var(--art-a)" {...INK} strokeWidth="2" />
        <circle cx={c.x + 32} cy={c.y + 10} r="7" fill="var(--art-b)" {...INK} strokeWidth="2" />
      </g>
    ))}
    {/* what stayed in the drawer */}
    {[0, 1, 2, 3].map((i) => (
      <rect
        key={i}
        x={538 + i * 28}
        y={70 + (i % 2) * 8}
        width="40"
        height="60"
        rx="4"
        fill="var(--art-paper)"
        transform={`rotate(${(i - 1.5) * 6} ${558 + i * 28} 120)`}
        {...INK}
      />
    ))}
    <rect x="520" y="100" width="160" height="136" rx="10" fill="var(--art-c)" {...INK} />
    {[112, 174].map((y) => (
      <g key={y}>
        <rect x="536" y={y} width="128" height="50" rx="6" fill="var(--art-soft)" {...INK} />
        <rect x="584" y={y + 20} width="32" height="10" rx="5" fill="var(--art-paper)" {...INK} strokeWidth="2" />
      </g>
    ))}
  </svg>
);

/** Placebo, taken apart: an open empty gift box, a column split into natural recovery, regression and a thin true-placebo slice, and a line settling back to the mean. */
const ThePlaceboEffect: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="236" x2="740" y2="236" {...INK} />
    {/* an honest, empty box */}
    <rect x="120" y="150" width="140" height="86" rx="6" fill="var(--art-b)" {...INK} />
    <rect x="178" y="150" width="24" height="86" fill="var(--art-paper)" {...INK} />
    <g transform="rotate(-16 120 140)">
      <rect x="108" y="120" width="164" height="24" rx="6" fill="var(--art-b)" {...INK} />
      <rect x="178" y="120" width="24" height="24" fill="var(--art-paper)" {...INK} />
    </g>
    {[
      [242, 132],
      [296, 104],
    ].map(([x, y]) => (
      <path key={x} d={`M${x} ${y - 10} L${x} ${y + 10} M${x - 10} ${y} L${x + 10} ${y}`} stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* where the improvement really comes from */}
    <rect x="370" y="156" width="80" height="80" fill="var(--art-soft)" {...INK} />
    <rect x="370" y="106" width="80" height="50" fill="var(--art-c)" {...INK} />
    <rect x="370" y="80" width="80" height="26" fill="var(--art-a)" {...INK} />
    {/* regression to the mean */}
    <line x1="530" y1="152" x2="752" y2="152" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="4 10" strokeLinecap="round" />
    <path d="M544 74 L594 210 L644 116 L694 172 L744 146" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    {[
      [544, 74],
      [594, 210],
      [644, 116],
      [694, 172],
      [744, 146],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="8" fill="var(--art-paper)" {...INK} />
    ))}
  </svg>
);

/** Wellbeing as a garden: flowers of different heights in a bed under the sun, tended with a watering can. */
const WellbeingAndPositivePsychology: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="680" cy="78" r="30" fill="var(--art-b)" {...INK} />
    {/* the bed */}
    <path d="M0 230 C240 212 560 212 800 230 L800 280 L0 280 Z" fill="var(--art-soft)" />
    <path d="M0 230 C240 212 560 212 800 230" fill="none" {...INK} />
    {/* flowers */}
    {[
      { x: 330, top: 110, p: "var(--art-a)" },
      { x: 420, top: 150, p: "var(--art-c)" },
      { x: 510, top: 96, p: "var(--art-a)" },
      { x: 600, top: 140, p: "var(--art-b)" },
    ].map((f) => (
      <g key={f.x}>
        <line x1={f.x} y1="222" x2={f.x} y2={f.top} stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx={f.x + 14} cy={(222 + f.top) / 2 + 10} rx="14" ry="6" fill="var(--art-c)" transform={`rotate(-30 ${f.x + 14} ${(222 + f.top) / 2 + 10})`} {...INK} strokeWidth="2" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle
            key={a}
            cx={f.x + 15 * Math.cos((a * Math.PI) / 180)}
            cy={f.top + 15 * Math.sin((a * Math.PI) / 180)}
            r="10"
            fill={f.p}
            {...INK}
            strokeWidth="2"
          />
        ))}
        <circle cx={f.x} cy={f.top} r="8" fill="var(--art-b)" {...INK} strokeWidth="2" />
      </g>
    ))}
    {/* a watering can */}
    <rect x="120" y="150" width="90" height="70" rx="12" fill="var(--art-c)" {...INK} />
    <path d="M138 150 C138 118 192 118 192 150" fill="none" {...INK} strokeWidth="6" />
    <path d="M210 196 L262 150" fill="none" stroke="var(--art-ink)" strokeWidth="10" strokeLinecap="round" />
    <path d="M210 196 L262 150" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    {[
      [276, 158],
      [286, 176],
      [272, 190],
    ].map(([x, y]) => (
      <circle key={y} cx={x} cy={y} r="3.5" fill="var(--art-a)" />
    ))}
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-what-counts-as-a-disorder": WhatCountsAsADisorder,
  "w1-l2-the-dsm-and-its-critics": DsmAndItsCritics,
  "w1-l3-dimensions-comorbidity-and-causes": DimensionsComorbidityAndCauses,
  "w2-l1-anxiety-disorders": AnxietyDisorders,
  "w2-l2-obsessive-compulsive-disorder": ObsessiveCompulsiveDisorder,
  "w2-l3-depression-what-it-is": DepressionWhatItIs,
  "w3-l1-why-depression-models-and-what-failed": WhyDepressionModelsAndWhatFailed,
  "w3-l2-bipolar-disorder": BipolarDisorder,
  "w3-l3-trauma-and-ptsd": TraumaAndPtsd,
  "w4-l1-what-is-addiction": WhatIsAddiction,
  "w4-l2-learning-reward-and-the-addicted-brain": LearningRewardAndTheAddictedBrain,
  "w4-l3-recovery-treatment-and-harm-reduction": RecoveryTreatmentAndHarmReduction,
  "w5-l1-what-psychosis-is": WhatPsychosisIs,
  "w5-l2-causes-and-treatment-of-schizophrenia": CausesAndTreatmentOfSchizophrenia,
  "w5-l3-personality-disorders": PersonalityDisorders,
  "w6-l1-psychopathy-and-the-dark-triad": PsychopathyAndTheDarkTriad,
  "w6-l2-do-psychotherapies-work": DoPsychotherapiesWork,
  "w6-l3-third-wave-therapies": ThirdWaveTherapies,
  "w7-l1-medication-and-the-serotonin-debate": MedicationAndTheSerotoninDebate,
  "w7-l2-the-placebo-effect": ThePlaceboEffect,
  "w7-l3-wellbeing-and-positive-psychology": WellbeingAndPositivePsychology,
};
