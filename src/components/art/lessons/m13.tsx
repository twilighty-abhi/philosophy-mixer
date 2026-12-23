import { BANNER, INK, type Art } from "../kit";

const round = (n: number) => Math.round(n * 10) / 10;

/** A gear outline with `teeth` teeth, base radius r and teeth 10 units tall, turned by `turn` of a tooth. */
function gearPath(cx: number, cy: number, r: number, teeth: number, turn = 0) {
  const p = (2 * Math.PI) / teeth;
  const pt = (rad: number, a: number) => `${round(cx + rad * Math.cos(a))} ${round(cy + rad * Math.sin(a))}`;
  const parts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = (i + turn) * p;
    parts.push(pt(r, a - 0.27 * p), pt(r + 10, a - 0.15 * p), pt(r + 10, a + 0.15 * p), pt(r, a + 0.27 * p));
  }
  return `M${parts.join(" L")} Z`;
}

/** A five-pointed star centred on (cx, cy). */
function starPath(cx: number, cy: number, outer: number, inner: number) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? outer : inner;
    return `${round(cx + rad * Math.cos(a))} ${round(cy + rad * Math.sin(a))}`;
  });
  return `M${pts.join(" L")} Z`;
}

const ACCENTS = ["var(--art-a)", "var(--art-b)", "var(--art-c)"];

/** Eating disorders: a tangle of three threads that loosen into calm separate lines and wind neatly onto a spool, under a small sun. */
const EatingDisorders: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="222" x2="730" y2="222" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* the tangle */}
    <circle cx="156" cy="164" r="56" fill="var(--art-soft)" {...INK} />
    <g transform="translate(0 14)" fill="none" strokeWidth="4" strokeLinecap="round">
      <path d="M120 130 C140 100 190 110 186 140 C182 170 130 176 128 150 C126 126 170 120 180 156 C186 182 150 196 132 176" stroke="var(--art-a)" />
      <path d="M114 160 C120 120 170 96 196 126 C214 150 190 194 156 190 C124 186 132 140 164 138" stroke="var(--art-c)" />
      <path d="M140 112 C176 116 204 150 182 178 C164 200 112 186 118 152" stroke="var(--art-b)" />
    </g>
    {/* the threads come loose and run calmly side by side */}
    {[
      "M208 146 C290 84 360 94 430 120 S560 140 620 140",
      "M214 164 C300 164 360 186 430 170 S560 160 620 160",
      "M208 182 C290 226 360 222 430 204 S560 180 620 180",
    ].map((d, i) => (
      <path key={d} d={d} fill="none" stroke={ACCENTS[i]} strokeWidth="6" strokeLinecap="round" />
    ))}
    {/* the spool, wound neatly */}
    <rect x="620" y="116" width="60" height="88" rx="6" fill="var(--art-soft)" {...INK} />
    {[128, 140, 152, 164, 176, 188].map((y, i) => (
      <line key={y} x1="626" y1={y} x2="674" y2={y} stroke={ACCENTS[i % 3]} strokeWidth="5" strokeLinecap="round" />
    ))}
    <rect x="606" y="100" width="88" height="16" rx="6" fill="var(--art-paper)" {...INK} />
    <rect x="606" y="204" width="88" height="16" rx="6" fill="var(--art-paper)" {...INK} />
    {/* a small sun */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <line key={deg} x1="724" y1="30" x2="724" y2="38" transform={`rotate(${deg} 724 66)`} stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" />
    ))}
    <circle cx="724" cy="66" r="22" fill="var(--art-b)" {...INK} />
  </svg>
);

/** A flower whose petal count, size and colour vary, so no two in a row are alike. */
function flower(x: number, h: number, petals: number, size: number, i: number) {
  const hy = 228 - h;
  return (
    <g key={x}>
      <line x1={x} y1="228" x2={x} y2={hy} {...INK} />
      <path d={`M${x} ${228 - h / 2.4} C${x + 10} ${228 - h / 2.4 - 18} ${x + 26} ${228 - h / 2.4 - 14} ${x + 28} ${228 - h / 2.4 - 20} C${x + 22} ${228 - h / 2.4 - 2} ${x + 10} ${228 - h / 2.4 + 2} ${x} ${228 - h / 2.4}`} fill="var(--art-c)" {...INK} strokeWidth="2" />
      {Array.from({ length: petals }, (_, k) => {
        const a = (k * 2 * Math.PI) / petals - Math.PI / 2;
        return <circle key={k} cx={round(x + size * 1.15 * Math.cos(a))} cy={round(hy + size * 1.15 * Math.sin(a))} r={size * 0.78} fill={ACCENTS[i % 2 === 0 ? 0 : 1]} {...INK} strokeWidth="2.5" />;
      })}
      <circle cx={x} cy={hy} r={size * 0.8} fill="var(--art-paper)" {...INK} strokeWidth="2.5" />
    </g>
  );
}

/** Autism: a lamp's widening beam lights up a row of flowers, each a different shape: the spectrum, and how better noticing reveals more of it. */
const Autism: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the beam of attention */}
    <path d="M128 82 L174 82 L744 228 L236 228 Z" fill="var(--art-soft)" />
    <line x1="60" y1="228" x2="744" y2="228" {...INK} />
    {/* the lamp */}
    <rect x="90" y="66" width="12" height="162" rx="4" fill="var(--art-c)" {...INK} />
    <path d="M96 66 C96 52 110 46 130 50" fill="none" {...INK} strokeWidth="5" />
    <path d="M126 50 L174 50 L186 80 L114 80 Z" fill="var(--art-c)" {...INK} />
    <circle cx="150" cy="86" r="9" fill="var(--art-b)" {...INK} />
    <rect x="74" y="218" width="44" height="12" rx="4" fill="var(--art-paper)" {...INK} />
    {/* every flower different */}
    {[
      [300, 74, 5, 13],
      [384, 118, 7, 11],
      [466, 86, 4, 16],
      [548, 128, 6, 12],
      [628, 96, 8, 10],
      [704, 66, 5, 14],
    ].map(([x, h, n, s], i) => flower(x, h, n, s, i))}
  </svg>
);

/** ADHD: a hill of dots showing a trait everyone has, with a dashed cut-off line whose handle can slide either way: where to draw the line? */
const Adhd: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the zone past the cut-off */}
    <rect x="586" y="70" width="130" height="156" rx="12" fill="var(--art-soft)" />
    {[1, 2, 3, 4, 5, 6, 7, 7, 7, 6, 5, 4, 3, 2, 1].map((count, i) =>
      Array.from({ length: count }, (_, k) => (
        <circle key={`${i}-${k}`} cx={120 + i * 40} cy={212 - k * 22} r="8" fill={i >= 12 ? "var(--art-b)" : "var(--art-a)"} />
      )),
    )}
    <line x1="84" y1="226" x2="716" y2="226" {...INK} />
    {/* the movable cut-off */}
    <line x1="580" y1="70" x2="580" y2="226" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" />
    <path d="M546 40 L534 52 L546 64" fill="none" {...INK} />
    <path d="M614 40 L626 52 L614 64" fill="none" {...INK} />
    <circle cx="580" cy="52" r="20" fill="var(--art-paper)" {...INK} />
    <text x="580" y="63" textAnchor="middle" fontSize="28" fontWeight="700" fill="var(--art-ink)">?</text>
  </svg>
);

/** Neurodevelopmental conditions: one umbrella sheltering four linked rings that overlap, related but not one thing. */
const Neurodevelopmental: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* shaft and handle */}
    <path d="M400 130 V228 C400 246 376 246 376 230" fill="none" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    {/* canopy */}
    <line x1="400" y1="38" x2="400" y2="26" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <path
      d="M236 132 C242 70 316 38 400 38 C484 38 558 70 564 132 Q523 112 482 132 Q441 112 400 132 Q359 112 318 132 Q277 112 236 132 Z"
      fill="var(--art-soft)"
      {...INK}
    />
    <path d="M400 38 Q350 76 318 132 M400 38 V132 M400 38 Q450 76 482 132" fill="none" {...INK} />
    {/* overlapping conditions */}
    {[
      [344, 190, "var(--art-a)"],
      [400, 168, "var(--art-b)"],
      [456, 190, "var(--art-c)"],
      [400, 212, "var(--art-ink)"],
    ].map(([cx, cy, stroke]) => (
      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="30" fill="none" stroke={stroke as string} strokeWidth="8" />
    ))}
    {/* gentle drops falling outside the shelter */}
    {[
      [150, 70],
      [190, 150],
      [120, 200],
      [640, 90],
      [610, 180],
      [680, 210],
    ].map(([x, y]) => (
      <path key={`${x}-${y}`} d={`M${x} ${y - 12} C${x + 8} ${y} ${x + 8} ${y + 8} ${x} ${y + 8} C${x - 8} ${y + 8} ${x - 8} ${y} ${x} ${y - 12} Z`} fill="var(--art-c)" {...INK} strokeWidth="2" />
    ))}
  </svg>
);

/** A tiny abstract person: a round head and a rounded body. */
function person(x: number, y: number, fill: string, key: string, s = 1) {
  return (
    <g key={key}>
      <rect x={x - 8 * s} y={y - 2 * s} width={16 * s} height={16 * s} rx={7 * s} fill={fill} {...INK} strokeWidth="2" />
      <circle cx={x} cy={y - 9 * s} r={6 * s} fill={fill} {...INK} strokeWidth="2" />
    </g>
  );
}

/** Sex and gender differences: two crowds that mostly share the same ground, and a magnifier showing that one person is not an average. */
const SexAndGender: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="290" cy="140" r="100" fill="var(--art-paper)" />
    <circle cx="418" cy="140" r="100" fill="var(--art-paper)" />
    <circle cx="290" cy="140" r="100" fill="none" stroke="var(--art-a)" strokeWidth="6" />
    <circle cx="418" cy="140" r="100" fill="none" stroke="var(--art-c)" strokeWidth="6" />
    {/* shared ground */}
    {[[354, 96], [338, 128], [372, 138], [350, 168], [376, 196], [334, 196]].map(([x, y], i) =>
      person(x, y, i % 2 === 0 ? "var(--art-a)" : "var(--art-c)", `o${i}`),
    )}
    {[[262, 78], [244, 120], [228, 166], [276, 196]].map(([x, y], i) => person(x, y, "var(--art-a)", `l${i}`))}
    {[[448, 82], [476, 128], [460, 172], [432, 212]].map(([x, y], i) => person(x, y, "var(--art-c)", `r${i}`))}
    {/* one person, up close */}
    <line x1="652" y1="152" x2="698" y2="198" stroke="var(--art-ink)" strokeWidth="16" strokeLinecap="round" />
    <line x1="652" y1="152" x2="698" y2="198" stroke="var(--art-b)" strokeWidth="8" strokeLinecap="round" />
    <circle cx="616" cy="116" r="48" fill="var(--art-paper)" {...INK} strokeWidth="6" />
    {person(616, 116, "var(--art-b)", "zoom", 2.2)}
  </svg>
);

/** Sexual orientation and gender identity: three arched windows onto the same countryside, each framing it a little differently. */
const OrientationAndIdentity: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[
      { x: 230, hill: [-20, 150, 20, 150, 53, 176], sun: [-18, 102], fill: "var(--art-a)", sunFill: "var(--art-b)" },
      { x: 400, hill: [-10, 140, 30, 168, 53, 160], sun: [6, 96], fill: "var(--art-b)", sunFill: "var(--art-a)" },
      { x: 570, hill: [-30, 168, 10, 140, 53, 150], sun: [22, 108], fill: "var(--art-c)", sunFill: "var(--art-b)" },
    ].map(({ x, hill, sun, fill, sunFill }) => {
      const [c1x, c1y, c2x, c2y, ex, ey] = hill;
      return (
        <g key={x}>
          <path d={`M${x - 65} 222 V120 A65 65 0 0 1 ${x + 65} 120 V222 Z`} fill="var(--art-soft)" {...INK} />
          <path d={`M${x - 53} 216 V120 A53 53 0 0 1 ${x + 53} 120 V216 Z`} fill="var(--art-paper)" {...INK} />
          <circle cx={x + sun[0]} cy={sun[1]} r="12" fill={sunFill} {...INK} strokeWidth="2.5" />
          <path d={`M${x - 53} 182 C${x + c1x} ${c1y} ${x + c2x} ${c2y} ${x + ex} ${ey} V216 H${x - 53} Z`} fill={fill} {...INK} />
          <rect x={x - 76} y="216" width="152" height="16" rx="6" fill="var(--art-paper)" {...INK} />
        </g>
      );
    })}
  </svg>
);

/** Health psychology I: three meshing gears for body, mind and social life, with a storm cloud of stress pushing on the mind and a heart of health. */
const StressAndIllness: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* stress */}
    <path d="M128 116 C108 116 106 88 128 86 C132 62 168 58 176 80 C192 68 220 80 212 100 C228 104 226 124 208 124 H136 C132 124 130 120 128 116 Z" fill="var(--art-paper)" {...INK} />
    <path d="M168 128 L154 160 L168 160 L158 192 L188 150 L174 150 L184 128 Z" fill="var(--art-b)" {...INK} />
    <path d="M232 96 C290 64 350 60 386 74" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
    {/* biology, psychology, social: three gears turning together */}
    <path d={gearPath(370, 172, 54, 12)} fill="var(--art-a)" {...INK} />
    <path d={gearPath(436, 84, 42, 9, 0.5)} fill="var(--art-b)" {...INK} />
    <path d={gearPath(514, 157, 54, 12, 0.5)} fill="var(--art-c)" {...INK} />
    {[[370, 172, 32], [436, 84, 26], [514, 157, 32]].map(([cx, cy, r]) => (
      <circle key={cx} cx={cx} cy={cy} r={r} fill="var(--art-paper)" {...INK} />
    ))}
    {/* a cell */}
    <circle cx="370" cy="172" r="16" fill="var(--art-soft)" {...INK} strokeWidth="2.5" />
    {[[364, 168], [376, 166], [370, 179]].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="3" fill="var(--art-ink)" />
    ))}
    {/* a thought */}
    <circle cx="440" cy="79" r="12" fill="var(--art-soft)" {...INK} strokeWidth="2.5" />
    <circle cx="426" cy="95" r="4" fill="var(--art-soft)" {...INK} strokeWidth="2" />
    {/* two people */}
    {person(504, 158, "var(--art-soft)", "p1")}
    {person(524, 158, "var(--art-b)", "p2")}
    {/* health */}
    <path d="M676 196 C640 170 620 148 620 126 C620 106 636 94 652 94 C664 94 672 102 676 110 C680 102 688 94 700 94 C716 94 732 106 732 126 C732 148 712 170 676 196 Z" fill="var(--art-a)" {...INK} />
    <path d="M676 124 V156 M660 140 H692" stroke="var(--art-paper)" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** A point on the rope of the bridge (a quadratic curve) at fraction t. */
function rope(t: number) {
  const x = (1 - t) ** 2 * 284 + 2 * (1 - t) * t * 400 + t ** 2 * 516;
  const y = (1 - t) ** 2 * 140 + 2 * (1 - t) * t * 180 + t ** 2 * 128;
  return [round(x), round(y)];
}

/** Health psychology II: a person on one cliff pictures a star on the other; a plank bridge is half built across the gap between intending and doing. */
const ChangingBehaviour: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the two cliffs */}
    <path d="M40 240 V150 C40 140 46 134 56 134 H272 C282 134 288 142 286 152 L272 240 Z" fill="var(--art-soft)" {...INK} />
    <path d="M530 240 L514 140 C512 130 518 122 528 122 H744 C754 122 760 128 760 138 V240 Z" fill="var(--art-soft)" {...INK} />
    {/* the rope and the planks laid so far */}
    <path d="M284 140 Q400 180 516 128" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    {[0.07, 0.15, 0.23, 0.31, 0.39, 0.47].map((t) => {
      const [x, y] = rope(t);
      return <rect key={t} x={x - 10} y={y - 7} width="20" height="16" rx="3" fill="var(--art-b)" {...INK} strokeWidth="2.5" />;
    })}
    {/* the person with an intention */}
    <rect x="168" y="88" width="36" height="46" rx="16" fill="var(--art-c)" {...INK} />
    <circle cx="186" cy="70" r="17" fill="var(--art-c)" {...INK} />
    <circle cx="214" cy="80" r="4" fill="var(--art-paper)" {...INK} strokeWidth="2.5" />
    <circle cx="226" cy="66" r="6" fill="var(--art-paper)" {...INK} strokeWidth="2.5" />
    <circle cx="262" cy="52" r="26" fill="var(--art-paper)" {...INK} />
    <path d={starPath(262, 53, 15, 6.5)} fill="var(--art-b)" {...INK} strokeWidth="2" />
    {/* the goal on the far side */}
    <path d={starPath(650, 78, 36, 15)} fill="var(--art-b)" {...INK} />
    {[[600, 50], [702, 44], [706, 110]].map(([x, y]) => (
      <path key={x} d={`M${x} ${y - 7} V${y + 7} M${x - 7} ${y} H${x + 7}`} stroke="var(--art-a)" strokeWidth="3" strokeLinecap="round" />
    ))}
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-eating-disorders": EatingDisorders,
  "w1-l2-autism": Autism,
  "w1-l3-adhd": Adhd,
  "w1-l4-neurodevelopmental-conditions": Neurodevelopmental,
  "w2-l1-sex-and-gender-differences": SexAndGender,
  "w2-l2-sexual-orientation-and-gender-identity": OrientationAndIdentity,
  "w2-l3-health-psychology-stress-and-illness": StressAndIllness,
  "w2-l4-health-psychology-changing-behaviour": ChangingBehaviour,
};
