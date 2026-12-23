import { BANNER, INK, type Art } from "../kit";

/** Points for a star polygon with n tips, used for sparks and sparkles. */
function star(cx: number, cy: number, ro: number, ri: number, n: number) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? ri : ro;
    const a = (Math.PI * i) / n - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

/** A drawn question mark centred on (x, y). */
function QMark({ x, y, s = 1, color = "var(--art-ink)" }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-8 -7 A8.5 8.5 0 1 1 4 1 C0 3 0 5 0 8" fill="none" stroke={color} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="0" cy="15" r="2.8" fill={color} />
    </g>
  );
}

/** A thick outlined limb or bar: an ink stroke with a narrower coloured stroke on top. */
function Bar({ d, color, w = 12 }: { d: string; color: string; w?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="var(--art-ink)" strokeWidth={w + 6} />
      <path d={d} stroke={color} strokeWidth={w} />
    </g>
  );
}

/** The mind-body problem: a weightless glowing orb and a body raising its arm, joined by a dotted "how?". */
const MindBodyDualism: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="460" y1="236" x2="720" y2="236" {...INK} />
    {/* the mind: an orb that floats, with no weight or place */}
    <ellipse cx="220" cy="228" rx="54" ry="7" fill="var(--art-line)" />
    <circle cx="220" cy="128" r="62" fill="var(--art-soft)" {...INK} />
    <circle cx="220" cy="128" r="30" fill="var(--art-a)" {...INK} />
    {[
      [134, 66],
      [306, 70],
      [130, 192],
      [310, 188],
    ].map(([x, y]) => (
      <polygon key={x} points={star(x, y, 10, 3, 4)} fill="var(--art-b)" {...INK} strokeWidth={2} />
    ))}
    {/* the body, arm raised */}
    <Bar d="M600 168 L642 98" color="var(--art-c)" />
    <Bar d="M560 170 L538 220" color="var(--art-c)" />
    <rect x="542" y="146" width="76" height="90" rx="34" fill="var(--art-c)" {...INK} />
    <circle cx="580" cy="116" r="26" fill="var(--art-b)" {...INK} />
    <circle cx="646" cy="90" r="11" fill="var(--art-b)" {...INK} />
    {/* how does one move the other? */}
    <path d="M290 108 C380 70 540 56 632 80" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />
    <circle cx="462" cy="72" r="24" fill="var(--art-paper)" {...INK} />
    <QMark x={462} y={70} />
  </svg>
);

/** Identity theory: a lens over the brain finds the pain itself inside it, while the stubbed foot sends its signal in. */
const PhysicalismIdentity: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the foot that was stubbed */}
    <path d="M90 236 V214 C90 200 104 196 118 200 L200 210 C214 212 218 236 204 236 Z" fill="var(--art-soft)" {...INK} />
    <polygon points={star(214, 190, 14, 6, 6)} fill="var(--art-b)" {...INK} strokeWidth={2} />
    <path d="M226 206 C250 200 262 196 282 184" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    {/* the brain */}
    <rect x="364" y="196" width="34" height="48" rx="14" fill="var(--art-soft)" {...INK} />
    <ellipse cx="390" cy="140" rx="118" ry="80" fill="var(--art-soft)" {...INK} />
    <g fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round">
      <path d="M300 118 q18 -22 40 -4 t42 -6" />
      <path d="M296 160 q24 16 46 -2 t40 6" />
      <path d="M390 90 q-6 30 12 48" />
      <path d="M348 196 q10 -18 30 -16" />
    </g>
    {/* the lens: the activity is the pain */}
    <Bar d="M562 182 L630 244" color="var(--art-c)" w={14} />
    <circle cx="520" cy="134" r="64" fill="var(--art-paper)" {...INK} />
    <circle cx="520" cy="134" r="56" fill="none" stroke="var(--art-a)" strokeWidth="6" />
    <polygon points={star(520, 134, 34, 15, 8)} fill="var(--art-b)" {...INK} />
  </svg>
);

/** Functionalism: a person, an octopus and a robot, built from different stuff, all sharing the same spark of pain. */
const Functionalism: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="110" y1="236" x2="690" y2="236" {...INK} />
    {/* one role, three realisers */}
    <line x1="200" y1="52" x2="600" y2="52" stroke="var(--art-a)" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />
    {[200, 400, 600].map((x) => (
      <polygon key={x} points={star(x, 52, 18, 8, 6)} fill="var(--art-b)" {...INK} />
    ))}
    {/* person */}
    <rect x="164" y="150" width="72" height="86" rx="32" fill="var(--art-c)" {...INK} />
    <circle cx="200" cy="120" r="26" fill="var(--art-b)" {...INK} />
    {/* octopus */}
    {[362, 381, 400, 419, 438].map((x, i) => (
      <Bar key={x} d={`M${x} 160 q${i % 2 ? -12 : 12} 22 0 40 q${i % 2 ? 10 : -10} 16 ${i < 2 ? -6 : i > 2 ? 6 : 0} 30`} color="var(--art-a)" w={8} />
    ))}
    <path d="M350 170 C350 96 450 96 450 170 Z" fill="var(--art-a)" {...INK} />
    <circle cx="386" cy="146" r="4" fill="var(--art-ink)" />
    <circle cx="414" cy="146" r="4" fill="var(--art-ink)" />
    {/* robot */}
    <line x1="600" y1="106" x2="600" y2="90" {...INK} />
    <circle cx="600" cy="88" r="6" fill="var(--art-b)" {...INK} />
    <rect x="562" y="160" width="76" height="76" rx="12" fill="var(--art-soft)" {...INK} />
    <rect x="572" y="106" width="56" height="46" rx="10" fill="var(--art-paper)" {...INK} />
    <circle cx="588" cy="128" r="4" fill="var(--art-ink)" />
    <circle cx="612" cy="128" r="4" fill="var(--art-ink)" />
    <rect x="584" y="184" width="32" height="12" rx="6" fill="var(--art-c)" {...INK} strokeWidth={2} />
  </svg>
);

/** The hard problem: an iceberg whose small visible tip is the brain's workings and whose vast hidden mass is a question. */
const HardProblem: Art = ({ className }) => {
  const waves = Array.from({ length: 16 }, () => "q25 -8 50 0").join(" ");
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      <circle cx="680" cy="72" r="28" fill="var(--art-b)" {...INK} />
      <rect x="0" y="128" width="800" height="152" fill="var(--art-soft)" />
      {/* the hidden mass */}
      <path d="M300 132 L532 132 L592 178 L562 230 L452 250 L330 242 L262 194 Z" fill="var(--art-wash)" {...INK} />
      <circle cx="430" cy="192" r="30" fill="var(--art-b)" {...INK} />
      <QMark x={430} y={188} s={1.25} />
      <path d={`M0 128 ${waves}`} fill="none" {...INK} />
      {/* the visible tip: the easy problems of processing */}
      <path d="M318 128 L360 78 L388 92 L420 52 L452 86 L476 74 L512 128 Z" fill="var(--art-paper)" {...INK} />
      <g stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round">
        <line x1="376" y1="112" x2="420" y2="88" />
        <line x1="420" y1="88" x2="466" y2="112" />
        <line x1="376" y1="112" x2="466" y2="112" />
      </g>
      {[
        [376, 112],
        [420, 88],
        [466, 112],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="7" fill="var(--art-c)" {...INK} />
      ))}
    </svg>
  );
};

/** Mary's room: a grey room of books and screens, its door open on a single bright tomato in a coloured world. */
const MarysRoom: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the colourless room */}
    <rect x="80" y="40" width="340" height="200" rx="8" fill="var(--art-paper)" {...INK} />
    <line x1="104" y1="140" x2="250" y2="140" {...INK} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect
        key={i}
        x={110 + i * 22}
        y={i % 3 === 1 ? 90 : 80}
        width="18"
        height={i % 3 === 1 ? 50 : 60}
        rx="3"
        fill={i % 2 ? "var(--art-ink)" : "var(--art-line)"}
        {...INK}
        strokeWidth={2}
      />
    ))}
    <rect x="110" y="166" width="96" height="56" rx="6" fill="var(--art-line)" {...INK} />
    {[182, 196, 208].map((y) => (
      <line key={y} x1="122" y1={y} x2={y === 208 ? 166 : 194} y2={y} stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* Mary, in shades of grey */}
    <rect x="290" y="160" width="56" height="78" rx="26" fill="var(--art-line)" {...INK} />
    <circle cx="318" cy="134" r="21" fill="var(--art-paper)" {...INK} />
    {/* the open door */}
    <rect x="414" y="98" width="12" height="140" fill="var(--art-wash)" />
    <polygon points="420,98 480,84 480,252 420,240" fill="var(--art-paper)" {...INK} />
    <circle cx="468" cy="172" r="4" fill="var(--art-ink)" />
    {/* the coloured world outside */}
    <line x1="500" y1="240" x2="740" y2="240" stroke="var(--art-a)" strokeWidth="8" strokeLinecap="round" />
    {[0, 1, 3, 4, 5, 6, 7].map((i) => {
      const a = (Math.PI * i) / 4;
      return (
        <line
          key={i}
          x1={620 + 58 * Math.cos(a)}
          y1={166 + 58 * Math.sin(a)}
          x2={620 + 72 * Math.cos(a)}
          y2={166 + 72 * Math.sin(a)}
          stroke="var(--art-a)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      );
    })}
    <circle cx="620" cy="166" r="44" fill="var(--art-b)" {...INK} />
    <ellipse cx="634" cy="118" rx="18" ry="8" transform="rotate(-20 634 118)" fill="var(--art-c)" {...INK} />
    <line x1="620" y1="122" x2="616" y2="108" {...INK} />
  </svg>
);

/** What is it like to be a bat: a bat under a crescent moon sends out echoes that bounce back from a moth. */
const BatExplanatoryGap: Art = ({ className }) => {
  const arc = (cx: number, cy: number, r: number, deg: number, dir: 1 | -1) => {
    const a = (deg * Math.PI) / 180;
    const x = cx + dir * r * Math.cos(a);
    return `M${x.toFixed(1)} ${(cy - r * Math.sin(a)).toFixed(1)} A${r} ${r} 0 0 ${dir === 1 ? 1 : 0} ${x.toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  };
  const wing = "M290 140 C320 108 370 104 400 118 C388 128 384 140 380 152 C368 142 352 142 344 156 C334 146 316 148 306 162 C300 152 294 150 290 156 Z";
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      <path d="M126 46 A36 36 0 1 0 126 114 A44 44 0 0 1 126 46 Z" fill="var(--art-b)" {...INK} />
      {[
        [220, 60],
        [560, 56],
        [700, 210],
        [120, 210],
        [520, 230],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill="var(--art-ink)" />
      ))}
      {/* outgoing calls */}
      {[150, 185, 220].map((r) => (
        <path key={r} d={arc(280, 140, r, 24, 1)} fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
      ))}
      {/* returning echoes */}
      {[34, 58].map((r) => (
        <path key={r} d={arc(624, 140, r, 34, -1)} fill="none" stroke="var(--art-c)" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
      ))}
      {/* the bat */}
      <path d={wing} fill="var(--art-a)" {...INK} />
      <path d={wing} transform="translate(560 0) scale(-1 1)" fill="var(--art-a)" {...INK} />
      <polygon points="268,128 264,104 280,122" fill="var(--art-a)" {...INK} />
      <polygon points="292,128 296,104 280,122" fill="var(--art-a)" {...INK} />
      <ellipse cx="280" cy="150" rx="18" ry="28" fill="var(--art-a)" {...INK} />
      <circle cx="273" cy="140" r="3" fill="var(--art-paper)" />
      <circle cx="287" cy="140" r="3" fill="var(--art-paper)" />
      {/* the moth */}
      <ellipse cx="616" cy="128" rx="14" ry="20" transform="rotate(-30 616 128)" fill="var(--art-b)" {...INK} />
      <ellipse cx="632" cy="128" rx="14" ry="20" transform="rotate(30 632 128)" fill="var(--art-b)" {...INK} />
      <ellipse cx="624" cy="140" rx="5" ry="16" fill="var(--art-ink)" />
    </svg>
  );
};

/** Global workspace: a spotlight on a stage picks out one actor, whose show is broadcast to the whole audience. */
const GlobalWorkspace: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the beam */}
    <polygon points="384,74 416,74 512,182 288,182" fill="var(--art-b)" opacity="0.3" />
    <rect x="90" y="176" width="620" height="28" rx="6" fill="var(--art-c)" {...INK} />
    <ellipse cx="400" cy="180" rx="112" ry="9" fill="var(--art-b)" {...INK} strokeWidth={2} />
    {/* curtains */}
    <path d="M60 56 H176 C150 110 156 156 196 176 H60 Z" fill="var(--art-a)" {...INK} />
    <path d="M740 56 H624 C650 110 644 156 604 176 H740 Z" fill="var(--art-a)" {...INK} />
    <g fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round">
      <path d="M100 64 C96 110 100 150 108 172" />
      <path d="M140 64 C130 110 136 150 150 172" />
      <path d="M700 64 C704 110 700 150 692 172" />
      <path d="M660 64 C670 110 664 150 650 172" />
    </g>
    <rect x="60" y="30" width="680" height="30" rx="8" fill="var(--art-a)" {...INK} />
    <rect x="380" y="58" width="40" height="20" rx="6" fill="var(--art-ink)" />
    {/* the actor in the light, and its broadcast */}
    <rect x="384" y="130" width="32" height="48" rx="14" fill="var(--art-b)" {...INK} />
    <circle cx="400" cy="114" r="14" fill="var(--art-b)" {...INK} />
    {[1, -1].map((d) =>
      [36, 52].map((r) => (
        <path
          key={`${d}${r}`}
          d={`M${400 + d * r * 0.7} ${130 - r * 0.7} A${r} ${r} 0 0 ${d === 1 ? 1 : 0} ${400 + d * r * 0.7} ${130 + r * 0.7}`}
          fill="none"
          stroke="var(--art-b)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )),
    )}
    {/* the audience: every system that can use it */}
    {[150, 250, 350, 450, 550, 650].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy="276" rx="30" ry="22" fill="var(--art-soft)" {...INK} />
        <circle cx={x} cy="238" r="17" fill="var(--art-soft)" {...INK} />
      </g>
    ))}
  </svg>
);

/** Integrated information: a richly cross-wired grid glows, while a computer running a one-way chain stays dim. */
const IntegratedInformation: Art = ({ className }) => {
  const nodes = [160, 230, 300].flatMap((x) => [82, 140, 198].map((y) => [x, y]));
  const links = nodes.flatMap(([x1, y1], i) =>
    nodes.slice(i + 1).filter(([x2, y2]) => Math.abs(x2 - x1) <= 70 && Math.abs(y2 - y1) <= 58).map(([x2, y2]) => [x1, y1, x2, y2]),
  );
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      <rect x="104" y="44" width="252" height="192" rx="20" fill="var(--art-soft)" {...INK} />
      {links.map(([x1, y1, x2, y2]) => (
        <line key={`${x1}${y1}${x2}${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" />
      ))}
      {nodes.map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="13" fill="var(--art-b)" {...INK} />
      ))}
      <line x1="410" y1="70" x2="410" y2="210" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
      {/* the computer: a perfect simulation, wired one way */}
      <rect x="572" y="206" width="36" height="22" fill="var(--art-c)" {...INK} />
      <rect x="530" y="224" width="120" height="14" rx="7" fill="var(--art-c)" {...INK} />
      <rect x="470" y="58" width="240" height="152" rx="14" fill="var(--art-paper)" {...INK} />
      <rect x="486" y="74" width="208" height="120" rx="8" fill="var(--art-wash)" stroke="var(--art-line)" strokeWidth="3" />
      {[516, 566, 616, 666].map((x, i) => (
        <g key={x}>
          {i < 3 && <path d={`M${x + 12} 134 H${x + 34} m-7 -6 l7 6 l-7 6`} fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
          <circle cx={x} cy="134" r="10" fill="var(--art-paper)" stroke="var(--art-line)" strokeWidth="3" />
        </g>
      ))}
    </svg>
  );
};

/** Higher-order theories and illusionism: an inner eye watches a feeling, whose sparkling glow may be a trick of the watcher. */
const HigherOrderIllusionism: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M250 280 C262 238 320 222 400 222 C480 222 538 238 550 280 Z" fill="var(--art-c)" {...INK} />
    <circle cx="400" cy="136" r="100" fill="var(--art-soft)" {...INK} />
    {/* the first-order feeling, with its maybe-illusory glow */}
    <circle cx="362" cy="170" r="46" fill="none" stroke="var(--art-b)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    <path d="M362 142 q14 0 20 10 q12 6 8 20 q2 16 -14 20 q-8 10 -22 4 q-16 0 -18 -16 q-8 -14 4 -24 q6 -14 22 -14 Z" fill="var(--art-b)" {...INK} />
    {[
      [306, 128],
      [420, 204],
      [314, 214],
    ].map(([x, y]) => (
      <polygon key={x} points={star(x, y, 11, 3, 4)} fill="var(--art-c)" {...INK} strokeWidth={2} />
    ))}
    {/* the inner eye: awareness of being in the state */}
    <path d="M440 112 L392 148" stroke="var(--art-a)" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
    <path d="M418 96 Q452 70 486 96 Q452 122 418 96 Z" fill="var(--art-paper)" {...INK} />
    <circle cx="446" cy="100" r="9" fill="var(--art-a)" {...INK} />
  </svg>
);

/** Determinism and compatibilism: a run of falling dominoes leads to a figure standing where the path forks. */
const DeterminismCompatibilism: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <Bar d="M540 212 C610 212 640 140 728 132" color="var(--art-soft)" w={16} />
    <Bar d="M540 212 C610 212 640 240 728 240" color="var(--art-soft)" w={16} />
    <Bar d="M424 212 H540" color="var(--art-soft)" w={16} />
    <line x1="80" y1="212" x2="420" y2="212" {...INK} />
    {/* the chain of causes, falling one after another */}
    {[44, 40, 33, 24, 12, 0, 0].map((a, i) => {
      const x = 100 + i * 50;
      return (
        <g key={x} transform={`rotate(${a} ${x + 20} 212)`}>
          <rect x={x} y="138" width="20" height="74" rx="4" fill={i % 2 ? "var(--art-c)" : "var(--art-a)"} {...INK} />
          <circle cx={x + 10} cy="158" r="3" fill="var(--art-paper)" />
          <circle cx={x + 10} cy="190" r="3" fill="var(--art-paper)" />
        </g>
      );
    })}
    {/* the chooser at the fork */}
    <rect x="544" y="146" width="32" height="58" rx="14" fill="var(--art-b)" {...INK} />
    <circle cx="560" cy="128" r="15" fill="var(--art-b)" {...INK} />
    <circle cx="730" cy="132" r="11" fill="var(--art-a)" {...INK} />
    <circle cx="730" cy="240" r="11" fill="var(--art-c)" {...INK} />
  </svg>
);

/** Libet: a clock marks the moment of the urge, after a slow brain wave has already begun and before a finger presses a button. */
const LibetDecisions: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the clock */}
    <circle cx="180" cy="140" r="80" fill="var(--art-paper)" {...INK} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (Math.PI * i) / 6;
      return <line key={i} x1={180 + 62 * Math.sin(a)} y1={140 - 62 * Math.cos(a)} x2={180 + 70 * Math.sin(a)} y2={140 - 70 * Math.cos(a)} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />;
    })}
    <line x1="180" y1="140" x2="222" y2="104" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="180" cy="140" r="7" fill="var(--art-ink)" />
    <circle cx="234" cy="94" r="10" fill="var(--art-b)" {...INK} />
    {/* the readiness potential, starting before the felt urge */}
    <rect x="310" y="70" width="280" height="140" rx="14" fill="var(--art-paper)" {...INK} />
    <line x1="330" y1="110" x2="570" y2="110" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="4 8" />
    <path d="M330 110 H400 C450 110 486 128 550 186" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    <line x1="504" y1="86" x2="504" y2="196" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
    <circle cx="504" cy="146" r="8" fill="var(--art-b)" {...INK} />
    {/* the press */}
    <rect x="640" y="206" width="112" height="30" rx="10" fill="var(--art-c)" {...INK} />
    <rect x="662" y="186" width="68" height="24" rx="12" fill="var(--art-b)" {...INK} />
    <rect x="678" y="40" width="36" height="140" rx="18" fill="var(--art-soft)" {...INK} />
    <line x1="686" y1="152" x2="706" y2="152" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** Free will and responsibility: a balance weighs a person against the stack of causes behind what they did. */
const FreeWillResponsibility: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="392" y="76" width="16" height="150" fill="var(--art-c)" {...INK} />
    <rect x="326" y="222" width="148" height="20" rx="10" fill="var(--art-c)" {...INK} />
    {/* left pan: the person */}
    <g stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round">
      <line x1="250" y1="100" x2="194" y2="190" />
      <line x1="250" y1="100" x2="306" y2="190" />
      <line x1="550" y1="84" x2="494" y2="174" />
      <line x1="550" y1="84" x2="606" y2="174" />
    </g>
    <rect x="234" y="146" width="32" height="44" rx="14" fill="var(--art-b)" {...INK} />
    <circle cx="250" cy="131" r="13" fill="var(--art-b)" {...INK} />
    <path d="M184 190 H316 Q304 218 250 218 Q196 218 184 190 Z" fill="var(--art-soft)" {...INK} />
    {/* right pan: the causes */}
    <rect x="516" y="150" width="32" height="24" rx="4" fill="var(--art-a)" {...INK} />
    <rect x="552" y="150" width="32" height="24" rx="4" fill="var(--art-c)" {...INK} />
    <rect x="534" y="126" width="32" height="24" rx="4" fill="var(--art-b)" {...INK} />
    <path d="M484 174 H616 Q604 202 550 202 Q496 202 484 174 Z" fill="var(--art-soft)" {...INK} />
    {/* the beam, tipping */}
    <Bar d="M250 100 L550 84" color="var(--art-a)" w={8} />
    <circle cx="400" cy="92" r="12" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Locke and memory: a chain of overlapping memory links runs from a childhood photo to the adult, with one link missing. */
const LockeMemory: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the chain of memories, broken once */}
    {[280, 316, 352, 388, 476, 512, 548].map((x, i) =>
      i % 2 ? (
        <Bar key={x} d={`M${x - 22} 140 H${x + 22}`} color="var(--art-a)" w={6} />
      ) : (
        <g key={x}>
          <ellipse cx={x} cy="140" rx="26" ry="16" fill="none" stroke="var(--art-ink)" strokeWidth="12" />
          <ellipse cx={x} cy="140" rx="26" ry="16" fill="none" stroke="var(--art-a)" strokeWidth="6" />
        </g>
      ),
    )}
    {/* the old photograph */}
    <g transform="translate(170 140) rotate(-8)">
      <rect x="-70" y="-82" width="140" height="164" rx="8" fill="var(--art-paper)" {...INK} />
      <rect x="-56" y="-68" width="112" height="108" rx="4" fill="var(--art-soft)" {...INK} strokeWidth={2} />
      <rect x="-16" y="-8" width="32" height="48" rx="14" fill="var(--art-c)" {...INK} />
      <circle cx="0" cy="-24" r="15" fill="var(--art-b)" {...INK} />
    </g>
    {/* the adult today */}
    <rect x="598" y="132" width="72" height="104" rx="32" fill="var(--art-c)" {...INK} />
    <circle cx="634" cy="102" r="27" fill="var(--art-b)" {...INK} />
    <line x1="580" y1="236" x2="700" y2="236" {...INK} />
  </svg>
);

/** Parfit's teleporter: two booths on two worlds, a faint outline in the first and a solid figure stepping out of the second. */
const ParfitTeleporter: Art = ({ className }) => {
  const booth = (x: number) => (
    <g>
      <path d={`M${x} 232 V124 a60 60 0 0 1 120 0 V232 Z`} fill="var(--art-soft)" {...INK} />
      <path d={`M${x + 20} 232 V128 a40 40 0 0 1 80 0 V232 Z`} fill="var(--art-paper)" {...INK} />
    </g>
  );
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {[
        [80, 60],
        [400, 40],
        [720, 70],
        [330, 220],
        [470, 230],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill="var(--art-ink)" />
      ))}
      <ellipse cx="190" cy="304" rx="180" ry="72" fill="var(--art-c)" {...INK} />
      <ellipse cx="610" cy="304" rx="180" ry="72" fill="var(--art-b)" {...INK} />
      {booth(130)}
      {booth(550)}
      {/* the scan sent across */}
      <path d="M258 116 C340 60 460 60 542 116" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeDasharray="1 16" strokeLinecap="round" />
      <polygon points={star(400, 74, 12, 4, 4)} fill="var(--art-a)" {...INK} strokeWidth={2} />
      {/* the original, fading; the copy, solid */}
      <g fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="3 7" strokeLinecap="round">
        <rect x="174" y="172" width="32" height="56" rx="14" />
        <circle cx="190" cy="154" r="14" />
      </g>
      <rect x="676" y="172" width="34" height="58" rx="15" fill="var(--art-a)" {...INK} />
      <circle cx="693" cy="154" r="15" fill="var(--art-a)" {...INK} />
    </svg>
  );
};

/** The bundle self: a bunch of different perception balloons whose strings meet at an empty knot, with no self holding them. */
const BundleSelf: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <g fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round">
      <path d="M220 196 Q300 220 410 230" />
      <path d="M296 140 Q330 200 412 226" />
      <path d="M410 122 Q404 180 420 224" />
      <path d="M520 146 Q490 200 428 226" />
      <path d="M600 178 Q520 220 432 230" />
    </g>
    {/* a thought */}
    <rect x="176" y="146" width="88" height="50" rx="25" fill="var(--art-paper)" {...INK} />
    {[200, 220, 240].map((x) => (
      <circle key={x} cx={x} cy="171" r="4" fill="var(--art-ink)" />
    ))}
    {/* a sight */}
    <circle cx="296" cy="100" r="38" fill="var(--art-a)" {...INK} />
    {/* a feeling */}
    <path d="M410 122 C370 98 356 76 362 60 C368 42 396 40 410 60 C424 40 452 42 458 60 C464 76 450 98 410 122 Z" fill="var(--art-b)" {...INK} />
    {/* a taste or touch */}
    <path d="M520 54 C540 84 552 100 552 116 A32 32 0 0 1 488 116 C488 100 500 84 520 54 Z" fill="var(--art-c)" {...INK} />
    {/* a sound */}
    <polygon points={star(604, 150, 30, 14, 5)} fill="var(--art-soft)" {...INK} />
    {/* where the self should be: nothing */}
    <circle cx="420" cy="238" r="14" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="3 6" strokeLinecap="round" />
  </svg>
);

/** Theory of mind: a figure pictures the ball in the basket, though it has since been moved into the box. */
const OtherMinds: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the watcher and the belief */}
    <rect x="116" y="140" width="68" height="96" rx="30" fill="var(--art-a)" {...INK} />
    <circle cx="150" cy="110" r="25" fill="var(--art-b)" {...INK} />
    <circle cx="186" cy="88" r="5" fill="var(--art-paper)" {...INK} />
    <circle cx="202" cy="74" r="7" fill="var(--art-paper)" {...INK} />
    <ellipse cx="270" cy="72" rx="58" ry="40" fill="var(--art-paper)" {...INK} />
    <path d="M248 78 H292 L286 100 H254 Z" fill="var(--art-b)" {...INK} strokeWidth={2} />
    <circle cx="270" cy="68" r="9" fill="var(--art-a)" {...INK} strokeWidth={2} />
    {/* the table */}
    <rect x="300" y="200" width="460" height="14" rx="6" fill="var(--art-c)" {...INK} />
    <line x1="330" y1="214" x2="330" y2="246" {...INK} />
    <line x1="730" y1="214" x2="730" y2="246" {...INK} />
    {/* the basket, now empty */}
    <path d="M400 150 C400 110 480 110 480 150" fill="none" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    <path d="M388 150 H492 L480 200 H400 Z" fill="var(--art-b)" {...INK} />
    <g stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round">
      <line x1="394" y1="166" x2="486" y2="166" />
      <line x1="398" y1="184" x2="482" y2="184" />
    </g>
    {/* the box, where the ball really is */}
    <circle cx="640" cy="138" r="16" fill="var(--art-a)" {...INK} />
    <rect x="590" y="140" width="100" height="60" rx="6" fill="var(--art-soft)" {...INK} />
    <rect x="584" y="112" width="112" height="16" rx="5" transform="rotate(-18 584 128)" fill="var(--art-soft)" {...INK} />
  </svg>
);

/** A small fish, facing right, with a coloured mark on its throat. */
function Fish({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <polygon points="-46,0 -82,-28 -82,28" fill="var(--art-b)" {...INK} />
      <path d="M-8 -30 Q6 -48 22 -28" fill="var(--art-b)" {...INK} />
      <ellipse cx="0" cy="0" rx="54" ry="32" fill="var(--art-b)" {...INK} />
      <circle cx="30" cy="-8" r="5" fill="var(--art-ink)" />
      <circle cx="34" cy="18" r="7" fill="var(--art-a)" {...INK} strokeWidth={2} />
    </g>
  );
}

/** The mirror test: a fish with a mark on its throat meets its own marked reflection in an underwater mirror. */
const AnimalMindsTests: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[100, 136].map((x, i) => (
      <path key={x} d={`M${x} 240 C${x - 20} 200 ${x + 20} 170 ${x} ${i ? 110 : 130}`} fill="none" stroke="var(--art-c)" strokeWidth="9" strokeLinecap="round" />
    ))}
    <path d="M0 238 Q200 222 400 238 T800 238 V280 H0 Z" fill="var(--art-soft)" {...INK} />
    {/* the mirror and the reflection */}
    <rect x="470" y="44" width="180" height="200" rx="16" fill="var(--art-c)" {...INK} />
    <rect x="484" y="58" width="152" height="172" rx="10" fill="var(--art-paper)" {...INK} />
    <line x1="500" y1="80" x2="520" y2="64" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
    <Fish x={572} y={146} s={0.78} flip />
    {/* the fish itself */}
    <Fish x={300} y={146} />
    {[
      [364, 102, 6],
      [380, 76, 9],
      [370, 50, 5],
    ].map(([x, y, r]) => (
      <circle key={y} cx={x} cy={y} r={r} fill="var(--art-paper)" {...INK} strokeWidth={2} />
    ))}
  </svg>
);

/** Animal sentience: a wide umbrella shelters a crab, a bee and a snail from the rain, giving the benefit of the doubt. */
const AnimalSentience: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[
      [140, 70],
      [190, 130],
      [120, 180],
      [640, 80],
      [690, 150],
      [620, 196],
      [710, 50],
    ].map(([x, y]) => (
      <line key={x + y} x1={x} y1={y} x2={x - 8} y2={y + 20} stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    ))}
    <line x1="120" y1="236" x2="680" y2="236" {...INK} />
    {/* the umbrella */}
    <path d="M400 140 V214 a14 14 0 0 1 -28 0" fill="none" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <line x1="400" y1="40" x2="400" y2="28" {...INK} />
    <path d="M230 140 A170 100 0 0 1 570 140 Q528 122 485 140 Q443 122 400 140 Q357 122 315 140 Q272 122 230 140 Z" fill="var(--art-a)" {...INK} />
    <g fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round">
      <path d="M400 42 Q340 72 315 140" />
      <path d="M400 42 Q460 72 485 140" />
    </g>
    {/* crab */}
    <g stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round">
      <line x1="280" y1="222" x2="266" y2="236" />
      <line x1="320" y1="222" x2="334" y2="236" />
      <line x1="284" y1="210" x2="266" y2="196" />
      <line x1="316" y1="210" x2="334" y2="196" />
    </g>
    <circle cx="262" cy="190" r="10" fill="var(--art-b)" {...INK} />
    <circle cx="338" cy="190" r="10" fill="var(--art-b)" {...INK} />
    <ellipse cx="300" cy="216" rx="30" ry="17" fill="var(--art-b)" {...INK} />
    <circle cx="292" cy="210" r="3" fill="var(--art-ink)" />
    <circle cx="308" cy="210" r="3" fill="var(--art-ink)" />
    {/* bee */}
    <ellipse cx="444" cy="162" rx="9" ry="13" transform="rotate(-20 444 162)" fill="var(--art-paper)" {...INK} strokeWidth={2} />
    <ellipse cx="460" cy="162" rx="9" ry="13" transform="rotate(20 460 162)" fill="var(--art-paper)" {...INK} strokeWidth={2} />
    <ellipse cx="452" cy="180" rx="18" ry="12" fill="var(--art-b)" {...INK} />
    <line x1="448" y1="170" x2="448" y2="190" stroke="var(--art-ink)" strokeWidth="3" />
    <line x1="458" y1="170" x2="458" y2="190" stroke="var(--art-ink)" strokeWidth="3" />
    {/* snail */}
    <g stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round">
      <line x1="566" y1="220" x2="576" y2="200" />
      <line x1="572" y1="222" x2="586" y2="206" />
    </g>
    <rect x="482" y="220" width="96" height="16" rx="8" fill="var(--art-soft)" {...INK} />
    <circle cx="516" cy="204" r="22" fill="var(--art-c)" {...INK} />
    <path d="M516 204 m-6 0 a6 6 0 1 1 6 6 a12 12 0 1 1 12 -12" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** The Turing test: a judge faces two chat screens, one with a person half-hidden behind it and one with a machine. */
const TuringTest: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="236" x2="740" y2="236" {...INK} />
    {/* the judge */}
    <rect x="102" y="146" width="64" height="90" rx="28" fill="var(--art-a)" {...INK} />
    <circle cx="134" cy="116" r="24" fill="var(--art-b)" {...INK} />
    <circle cx="200" cy="72" r="24" fill="var(--art-paper)" {...INK} />
    <QMark x={200} y={70} />
    {/* who is behind each screen */}
    <circle cx="440" cy="84" r="24" fill="var(--art-b)" {...INK} />
    <line x1="650" y1="56" x2="650" y2="42" {...INK} />
    <circle cx="650" cy="38" r="6" fill="var(--art-b)" {...INK} />
    <rect x="624" y="56" width="52" height="44" rx="8" fill="var(--art-soft)" {...INK} />
    {[360, 570].map((x) => (
      <g key={x}>
        <line x1={x + 80} y1="210" x2={x + 80} y2="236" {...INK} />
        <rect x={x} y="86" width="160" height="124" rx="12" fill="var(--art-paper)" {...INK} />
        <rect x={x + 14} y="102" width="84" height="26" rx="13" fill="var(--art-soft)" {...INK} strokeWidth={2} />
        <rect x={x + 58} y="138" width="88" height="26" rx="13" fill="var(--art-c)" {...INK} strokeWidth={2} />
        <rect x={x + 14} y="174" width="62" height="24" rx="12" fill="var(--art-soft)" {...INK} strokeWidth={2} />
      </g>
    ))}
    <path d="M176 176 C250 176 290 160 352 150" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
  </svg>
);

/** A slip of paper carrying abstract shapes in place of words. */
function Slip({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x="-28" y="-18" width="56" height="36" rx="4" fill="var(--art-paper)" {...INK} />
      <circle cx="-12" cy="-4" r="5" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" />
      <path d="M0 2 L7 -10 L14 2 Z" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="-16" y1="9" x2="14" y2="9" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** The Chinese room: slips of symbols pass in and out of a closed room where a figure follows a rulebook. */
const ChineseRoom: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="250" y="44" width="300" height="196" rx="10" fill="var(--art-paper)" {...INK} />
    <rect x="266" y="60" width="268" height="164" rx="6" fill="var(--art-soft)" />
    {/* the slots */}
    <rect x="243" y="100" width="14" height="30" rx="3" fill="var(--art-ink)" />
    <rect x="543" y="160" width="14" height="30" rx="3" fill="var(--art-ink)" />
    {/* symbols in, symbols out */}
    <Slip x={130} y={96} r={-10} />
    <Slip x={196} y={124} r={6} />
    <Slip x={606} y={168} r={8} />
    <Slip x={680} y={140} r={-6} />
    {/* the rule-follower and the rulebook */}
    <rect x="300" y="146" width="52" height="78" rx="22" fill="var(--art-a)" {...INK} />
    <circle cx="326" cy="124" r="19" fill="var(--art-b)" {...INK} />
    <line x1="384" y1="196" x2="384" y2="224" {...INK} />
    <line x1="500" y1="196" x2="500" y2="224" {...INK} />
    <rect x="368" y="186" width="148" height="12" rx="6" fill="var(--art-c)" {...INK} />
    <path d="M442 182 L388 172 V138 L442 148 Z" fill="var(--art-paper)" {...INK} />
    <path d="M442 182 L496 172 V138 L442 148 Z" fill="var(--art-paper)" {...INK} />
    <g stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round">
      <line x1="398" y1="154" x2="432" y2="160" />
      <line x1="398" y1="164" x2="426" y2="169" />
      <line x1="452" y1="160" x2="486" y2="154" />
      <line x1="452" y1="169" x2="480" y2="164" />
    </g>
  </svg>
);

/** Machine consciousness: a parrot says it has a heart, beside a checklist of indicator properties that is only partly ticked. */
const MachineConsciousness: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* what it says */}
    <path d="M130 52 H310 A30 30 0 0 1 340 82 V100 L394 118 L340 132 V150 A30 30 0 0 1 310 180 H130 A30 30 0 0 1 100 150 V82 A30 30 0 0 1 130 52 Z" fill="var(--art-paper)" {...INK} />
    <path d="M220 152 C190 134 180 118 184 106 C188 92 210 90 220 106 C230 90 252 92 256 106 C260 118 250 134 220 152 Z" fill="var(--art-b)" {...INK} />
    {/* the parrot on its perch */}
    <polygon points="430,206 450,256 470,250 456,206" fill="var(--art-c)" {...INK} />
    <Bar d="M380 228 H520" color="var(--art-c)" w={8} />
    <ellipse cx="444" cy="170" rx="32" ry="48" fill="var(--art-a)" {...INK} />
    <ellipse cx="456" cy="176" rx="16" ry="34" fill="var(--art-c)" {...INK} />
    <circle cx="448" cy="110" r="28" fill="var(--art-a)" {...INK} />
    <path d="M424 102 Q400 108 406 130 Q414 120 426 120 Z" fill="var(--art-b)" {...INK} />
    <circle cx="448" cy="104" r="5" fill="var(--art-ink)" />
    {/* the checklist */}
    <rect x="574" y="50" width="156" height="194" rx="12" fill="var(--art-soft)" {...INK} />
    <rect x="590" y="68" width="124" height="162" rx="6" fill="var(--art-paper)" {...INK} />
    <rect x="622" y="38" width="60" height="22" rx="7" fill="var(--art-c)" {...INK} />
    {[96, 134, 172, 208].map((y, i) => (
      <g key={y}>
        <rect x="602" y={y - 10} width="20" height="20" rx="4" fill="var(--art-paper)" {...INK} strokeWidth={2.5} />
        {i < 2 && <path d={`M606 ${y} l5 5 l9 -11`} fill="none" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
        <line x1="634" y1={y} x2={i % 2 ? 684 : 700} y2={y} stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-mind-body-problem-dualism": MindBodyDualism,
  "w1-l2-physicalism-identity-theory": PhysicalismIdentity,
  "w1-l3-functionalism-multiple-realisability": Functionalism,
  "w2-l1-hard-problem": HardProblem,
  "w2-l2-marys-room-zombies": MarysRoom,
  "w2-l3-bat-explanatory-gap-panpsychism": BatExplanatoryGap,
  "w3-l1-global-workspace": GlobalWorkspace,
  "w3-l2-iit-adversarial-collaboration": IntegratedInformation,
  "w3-l3-higher-order-illusionism": HigherOrderIllusionism,
  "w4-l1-determinism-compatibilism": DeterminismCompatibilism,
  "w4-l2-libet-neuroscience-free-will": LibetDecisions,
  "w4-l3-free-will-belief-responsibility": FreeWillResponsibility,
  "w5-l1-locke-memory-identity": LockeMemory,
  "w5-l2-parfit-teleporter": ParfitTeleporter,
  "w5-l3-bundle-narrative-moral-self": BundleSelf,
  "w6-l1-other-minds-theory-of-mind": OtherMinds,
  "w6-l2-animal-minds-tests": AnimalMindsTests,
  "w6-l3-animal-sentience": AnimalSentience,
  "w7-l1-turing-test": TuringTest,
  "w7-l2-chinese-room": ChineseRoom,
  "w7-l3-llms-machine-consciousness": MachineConsciousness,
};
