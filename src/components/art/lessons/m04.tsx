import { BANNER, INK, type Art } from "../kit";

const round = (n: number) => Math.round(n * 10) / 10;

/** A pie slice from angle a0 to a1, in degrees (0 points right, angles grow clockwise). */
function wedge(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const at = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return `${round(cx + r * Math.cos(rad))} ${round(cy + r * Math.sin(rad))}`;
  };
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${cx} ${cy} L${at(a0)} A${r} ${r} 0 ${large} 1 ${at(a1)} Z`;
}

/** A smooth curve passing through every point (Catmull-Rom turned into cubic Béziers). */
function through(pts: [number, number][]): string {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];
    const c1 = [round(p1[0] + (p2[0] - p0[0]) / 6), round(p1[1] + (p2[1] - p0[1]) / 6)];
    const c2 = [round(p2[0] - (p3[0] - p1[0]) / 6), round(p2[1] - (p3[1] - p1[1]) / 6)];
    d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/** A flat-bottomed cloud, about 100 wide, centred on the origin. */
const CLOUD = "M-50 18 A20 20 0 0 1 -38 -14 A28 28 0 0 1 14 -24 A30 30 0 0 1 50 18 Z";

/** Anchoring: a wheel of fortune whose random number pulls, by a thread, on the needle of an estimate gauge. */
const ThreeShortcuts: Art = ({ className }) => {
  const fills = ["var(--art-a)", "var(--art-paper)", "var(--art-c)", "var(--art-soft)"];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* the wheel on its stand */}
      <rect x="184" y="214" width="72" height="24" rx="8" fill="var(--art-soft)" {...INK} />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={wedge(220, 132, 84, i * 45 - 90, i * 45 - 45)} fill={fills[i % 4]} {...INK} />
      ))}
      <circle cx="220" cy="132" r="13" fill="var(--art-paper)" {...INK} />
      <path d="M206 34 L234 34 L220 60 Z" fill="var(--art-b)" {...INK} />
      {/* the thread from the wheel to the estimate */}
      <path d="M306 132 C380 116 440 146 487 167" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeDasharray="2 11" strokeLinecap="round" />
      {/* the estimate gauge */}
      <rect x="446" y="204" width="248" height="20" rx="8" fill="var(--art-soft)" {...INK} />
      <path d="M458 206 A112 112 0 0 1 682 206 Z" fill="var(--art-paper)" {...INK} />
      {[165, 135, 105, 75, 45, 15].map((a) => {
        const rad = (a * Math.PI) / 180;
        return (
          <line key={a} x1={round(570 + 92 * Math.cos(rad))} y1={round(206 - 92 * Math.sin(rad))} x2={round(570 + 104 * Math.cos(rad))} y2={round(206 - 104 * Math.sin(rad))} {...INK} />
        );
      })}
      <line x1="570" y1="206" x2="487" y2="167" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="570" cy="206" r="11" fill="var(--art-a)" {...INK} />
    </svg>
  );
};

/** A catalogue of biases as four specimen jars on a shelf: a conjunction, a rare base rate, overconfidence, and hindsight looking back. */
const BiasesCatalogue: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* shelf and brackets */}
    {[140, 660].map((x) => (
      <path key={x} d={`M${x} 228 L${x} 252 L${x + 26} 228 Z`} fill="var(--art-soft)" {...INK} />
    ))}
    <rect x="80" y="214" width="640" height="16" rx="6" fill="var(--art-soft)" {...INK} />
    {/* four jars */}
    {[170, 323, 477, 630].map((cx) => (
      <g key={cx}>
        <rect x={cx - 55} y="84" width="110" height="130" rx="20" fill="var(--art-paper)" {...INK} />
        <rect x={cx - 42} y="66" width="84" height="22" rx="7" fill="var(--art-c)" {...INK} />
      </g>
    ))}
    {/* conjunction: the smaller set sits inside the larger one */}
    <circle cx="170" cy="152" r="40" fill="var(--art-soft)" {...INK} />
    <circle cx="184" cy="166" r="16" fill="var(--art-a)" {...INK} />
    {/* base rate: one rare case among many */}
    {[0, 1, 2, 3].flatMap((i) =>
      [0, 1, 2, 3].map((j) => (
        <circle key={`${i}-${j}`} cx={296 + 18 * i} cy={122 + 18 * j} r="5" fill="var(--art-soft)" stroke="var(--art-ink)" strokeWidth="2" />
      )),
    )}
    <circle cx="332" cy="158" r="7" fill="var(--art-b)" {...INK} />
    {/* overconfidence: certainty taller than accuracy */}
    <rect x="447" y="104" width="24" height="96" rx="5" fill="var(--art-b)" {...INK} />
    <rect x="483" y="150" width="24" height="50" rx="5" fill="var(--art-a)" {...INK} />
    {/* hindsight: an arrow looping back */}
    <path d="M664 150 A34 34 0 1 1 630 116" fill="none" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" />
    <path d="M618 104 L632 116 L618 128" fill="none" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="630" cy="150" r="9" fill="var(--art-c)" {...INK} />
  </svg>
);

/** The rationality debate: two people, one thinking in percentages and one in counts, whose speech bubbles overlap in a shared middle. */
const AreBiasesReal: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* two speakers */}
    <rect x="124" y="208" width="72" height="90" rx="28" fill="var(--art-a)" {...INK} />
    <circle cx="160" cy="180" r="24" fill="var(--art-a)" {...INK} />
    <rect x="604" y="208" width="72" height="90" rx="28" fill="var(--art-c)" {...INK} />
    <circle cx="640" cy="180" r="24" fill="var(--art-c)" {...INK} />
    {/* bubbles and their tails */}
    <circle cx="226" cy="178" r="8" fill="var(--art-paper)" {...INK} />
    <circle cx="203" cy="164" r="5" fill="var(--art-paper)" {...INK} />
    <circle cx="574" cy="178" r="8" fill="var(--art-paper)" {...INK} />
    <circle cx="597" cy="164" r="5" fill="var(--art-paper)" {...INK} />
    <ellipse cx="330" cy="110" rx="120" ry="72" fill="var(--art-paper)" />
    <ellipse cx="470" cy="110" rx="120" ry="72" fill="var(--art-paper)" />
    {/* the common ground */}
    <path d="M400 51.5 A120 72 0 0 0 400 168.5 A120 72 0 0 0 400 51.5 Z" fill="var(--art-b)" />
    <ellipse cx="330" cy="110" rx="120" ry="72" fill="none" {...INK} />
    <ellipse cx="470" cy="110" rx="120" ry="72" fill="none" {...INK} />
    {/* a percentage, and the same thing as counts */}
    <circle cx="282" cy="110" r="32" fill="var(--art-soft)" {...INK} />
    <path d={wedge(282, 110, 32, -90, -18)} fill="var(--art-a)" {...INK} />
    {[0, 1, 2].flatMap((i) =>
      [0, 1, 2].map((j) => (
        <circle
          key={`${i}-${j}`}
          cx={496 + 22 * i}
          cy={88 + 22 * j}
          r="7"
          fill={i + j * 3 < 2 ? "var(--art-c)" : "var(--art-soft)"}
          stroke="var(--art-ink)"
          strokeWidth="2.5"
        />
      )),
    )}
  </svg>
);

/** Fast and slow thinking: a head split by a dashed, disputed line into a lightning bolt and a turning gear, beside a bat and a ball. */
const SystemOneSystemTwo: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="196" y="212" width="188" height="100" rx="44" fill="var(--art-c)" {...INK} />
    <circle cx="290" cy="128" r="86" fill="var(--art-soft)" {...INK} />
    {/* the contested boundary */}
    <line x1="290" y1="54" x2="290" y2="204" stroke="var(--art-paper)" strokeWidth="5" strokeDasharray="4 12" strokeLinecap="round" />
    {/* slow: a gear */}
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x="-6" y="-34" width="12" height="14" rx="3" fill="var(--art-a)" {...INK} transform={`translate(248 136) rotate(${i * 45})`} />
    ))}
    <circle cx="248" cy="136" r="24" fill="var(--art-a)" {...INK} />
    <circle cx="248" cy="136" r="8" fill="var(--art-soft)" {...INK} />
    {/* fast: a lightning bolt */}
    <path d="M336 72 L310 126 L330 126 L320 176 L356 110 L336 110 L350 72 Z" fill="var(--art-b)" {...INK} />
    {/* the bat and the ball */}
    <line x1="420" y1="240" x2="740" y2="240" {...INK} />
    <g transform="translate(446 224) rotate(-6)">
      <path d="M0 -5 L100 -13 Q150 -17 150 0 Q150 17 100 13 L0 5 Z" fill="var(--art-paper)" {...INK} />
      <circle cx="-6" cy="0" r="8" fill="var(--art-paper)" {...INK} />
      {[16, 28, 40].map((x) => (
        <line key={x} x1={x} y1="-6" x2={x} y2="6" stroke="var(--art-ink)" strokeWidth="2" strokeLinecap="round" />
      ))}
    </g>
    <circle cx="664" cy="216" r="22" fill="var(--art-b)" {...INK} />
    <path d="M652 200 C660 210 660 222 652 232 M676 200 C668 210 668 222 676 232" fill="none" stroke="var(--art-ink)" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** The value function: an S-shaped curve, gentle over gains with a stack of coins and steep over losses where a coin falls away. */
const ProspectTheory: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="110" y1="150" x2="690" y2="150" {...INK} />
    <line x1="400" y1="40" x2="400" y2="250" {...INK} />
    {/* gains mirrored into the loss side, for comparison */}
    <path d="M400 150 C360 200 260 222 120 230" fill="none" stroke="var(--art-line)" strokeWidth="5" strokeDasharray="3 10" strokeLinecap="round" />
    {/* the value curve: concave for gains, steeper for losses */}
    <path d="M150 246 C300 240 370 214 400 150 C440 100 540 78 680 70" fill="none" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" />
    {/* a stack of gains */}
    {[136, 122, 108].map((y) => (
      <rect key={y} x="562" y={y} width="56" height="13" rx="6" fill="var(--art-b)" {...INK} />
    ))}
    {/* a loss slipping away */}
    <circle cx="312" cy="176" r="17" fill="var(--art-b)" {...INK} />
    <circle cx="312" cy="176" r="7" fill="none" stroke="var(--art-ink)" strokeWidth="2" />
    <path d="M286 168 L276 162 M288 184 L276 186" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    <circle cx="400" cy="150" r="9" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** Framing and endowment: the same half-filled glass hung in two different frames, one marked up and one down, and a cherished mug. */
const FramingLossAversion: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[
      { x: 80, frame: "var(--art-b)", up: true },
      { x: 290, frame: "var(--art-c)", up: false },
    ].map(({ x, frame, up }) => {
      const g = x + 78;
      return (
        <g key={x}>
          <rect x={x} y="52" width="180" height="172" rx="12" fill={frame} {...INK} />
          <rect x={x + 16} y="68" width="148" height="140" rx="6" fill="var(--art-paper)" {...INK} />
          <path d={`M${g - 28} 140 L${g + 28} 140 L${g + 24} 188 L${g - 24} 188 Z`} fill="var(--art-a)" />
          <path d={`M${g - 32} 92 L${g + 32} 92 L${g + 24} 188 L${g - 24} 188 Z`} fill="none" {...INK} />
          <line x1={x + 140} y1="116" x2={x + 140} y2="164" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
          <path
            d={up ? `M${x + 128} 128 L${x + 140} 116 L${x + 152} 128` : `M${x + 128} 152 L${x + 140} 164 L${x + 152} 152`}
            fill="none"
            stroke="var(--art-ink)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    })}
    {/* the mug that is mine */}
    <line x1="530" y1="220" x2="720" y2="220" {...INK} />
    <path d="M660 142 C700 142 700 194 660 194" fill="none" stroke="var(--art-ink)" strokeWidth="17" strokeLinecap="round" />
    <path d="M660 142 C700 142 700 194 660 194" fill="none" stroke="var(--art-a)" strokeWidth="11" strokeLinecap="round" />
    <rect x="560" y="114" width="104" height="106" rx="16" fill="var(--art-a)" {...INK} />
    <line x1="576" y1="140" x2="648" y2="140" stroke="var(--art-paper)" strokeWidth="6" strokeLinecap="round" />
    <path d="M612 94 C578 72 586 42 612 58 C638 42 646 72 612 94 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Satisficing: a person's torch lights only the nearest flats on a long street, and a flag marks the first one that is good enough. */
const BoundedRationality: Art = ({ className }) => {
  const house = (cx: number, lit: boolean) =>
    lit ? (
      <g key={cx}>
        <rect x={cx - 32} y="172" width="64" height="50" rx="4" fill="var(--art-paper)" {...INK} />
        <path d={`M${cx - 40} 172 L${cx} 140 L${cx + 40} 172 Z`} fill="var(--art-a)" {...INK} />
        <rect x={cx - 9} y="196" width="18" height="26" rx="4" fill="var(--art-c)" {...INK} />
      </g>
    ) : (
      <g key={cx} fill="none" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="6 8" strokeLinejoin="round">
        <rect x={cx - 32} y="172" width="64" height="50" rx="4" />
        <path d={`M${cx - 40} 172 L${cx} 140 L${cx + 40} 172 Z`} />
      </g>
    );
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* the torch beam: what can be searched */}
      <path d="M152 150 L470 66 L470 222 L152 158 Z" fill="var(--art-soft)" />
      <line x1="60" y1="222" x2="740" y2="222" {...INK} />
      {[230, 320, 410].map((cx) => house(cx, true))}
      {[540, 630, 720].map((cx) => house(cx, false))}
      {/* good enough */}
      <line x1="320" y1="140" x2="320" y2="98" {...INK} />
      <path d="M320 98 L350 107 L320 116 Z" fill="var(--art-b)" {...INK} />
      {/* the searcher */}
      <rect x="88" y="146" width="48" height="76" rx="22" fill="var(--art-c)" {...INK} />
      <circle cx="112" cy="124" r="20" fill="var(--art-a)" {...INK} />
      <rect x="132" y="146" width="22" height="13" rx="4" fill="var(--art-b)" {...INK} />
    </svg>
  );
};

/** The adaptive toolbox: an open box with three simple tools rising out of it, a ruler, a key and a pie cut into equal shares. */
const FastAndFrugal: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* open lid */}
    <path d="M250 150 L272 112 L528 112 L550 150 Z" fill="var(--art-soft)" {...INK} />
    {/* a ruler: ranking cues */}
    <g transform="translate(300 126) rotate(-30)">
      <rect x="-62" y="-14" width="124" height="28" rx="5" fill="var(--art-paper)" {...INK} />
      {[-45, -30, -15, 0, 15, 30, 45].map((x) => (
        <line key={x} x1={x} y1="-14" x2={x} y2={x % 30 === 0 ? -2 : -6} stroke="var(--art-ink)" strokeWidth="2" strokeLinecap="round" />
      ))}
    </g>
    {/* a key: recognition */}
    <g transform="translate(498 126) rotate(36)">
      <rect x="-6" y="-30" width="12" height="74" rx="4" fill="var(--art-c)" {...INK} />
      <rect x="4" y="22" width="14" height="8" rx="2" fill="var(--art-c)" {...INK} />
      <rect x="4" y="34" width="10" height="8" rx="2" fill="var(--art-c)" {...INK} />
      <circle cx="0" cy="-44" r="18" fill="var(--art-c)" {...INK} />
      <circle cx="0" cy="-44" r="6" fill="var(--art-wash)" {...INK} />
    </g>
    {/* equal shares: 1/N */}
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={wedge(400, 92, 38, i * 90 - 90, i * 90)} fill={i % 2 ? "var(--art-paper)" : "var(--art-b)"} {...INK} />
    ))}
    {/* box front */}
    <rect x="230" y="150" width="340" height="92" rx="14" fill="var(--art-a)" {...INK} />
    <rect x="384" y="162" width="32" height="22" rx="5" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Bias and noise: four targets on stands, with hits that are tight but off, scattered but centred, both off and scattered, and tight on centre. */
const BiasVarianceNoise: Art = ({ className }) => {
  const targets: { cx: number; hits: [number, number][] }[] = [
    { cx: 145, hits: [[26, -22], [36, -14], [20, -12], [32, -30]] },
    { cx: 315, hits: [[-32, -18], [24, 30], [34, -26], [-20, 34], [4, -42]] },
    { cx: 485, hits: [[-44, -38], [-4, -8], [-40, 2], [-12, -44]] },
    { cx: 655, hits: [[-7, 4], [6, -5], [5, 8], [-4, -9]] },
  ];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {targets.map(({ cx, hits }) => (
        <g key={cx}>
          <line x1={cx - 22} y1="180" x2={cx - 42} y2="242" {...INK} />
          <line x1={cx + 22} y1="180" x2={cx + 42} y2="242" {...INK} />
          <circle cx={cx} cy="126" r="62" fill="var(--art-paper)" {...INK} />
          <circle cx={cx} cy="126" r="42" fill="var(--art-soft)" {...INK} />
          <circle cx={cx} cy="126" r="22" fill="var(--art-paper)" {...INK} />
          <circle cx={cx} cy="126" r="8" fill="var(--art-a)" {...INK} />
          {hits.map(([dx, dy]) => (
            <circle key={`${dx}-${dy}`} cx={cx + dx} cy={126 + dy} r="7" fill="var(--art-b)" {...INK} />
          ))}
        </g>
      ))}
    </svg>
  );
};

/** Prior and evidence: a walker at dusk hears a rustle in the long grass, wind or something else, with a question mark above it. */
const BayesFromScratch: Art = ({ className }) => {
  const blades: [number, number, number][] = [
    [462, -10, 140],
    [478, -4, 118],
    [494, 4, 130],
    [510, -2, 108],
    [526, 8, 124],
    [542, 12, 138],
    [556, 16, 152],
  ];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* dusk sky */}
      <circle cx="684" cy="66" r="26" fill="var(--art-b)" {...INK} />
      {[
        [96, 60],
        [180, 44],
        [340, 54],
        [600, 40],
        [740, 120],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" fill="var(--art-c)" />
      ))}
      {/* hill and footpath */}
      <path d="M0 206 C200 172 520 178 800 198 L800 280 L0 280 Z" fill="var(--art-soft)" {...INK} />
      <path d="M100 280 C150 246 250 222 380 212" fill="none" stroke="var(--art-paper)" strokeWidth="18" strokeLinecap="round" />
      {/* the walker */}
      <rect x="228" y="148" width="44" height="66" rx="20" fill="var(--art-c)" {...INK} />
      <circle cx="250" cy="128" r="18" fill="var(--art-a)" {...INK} />
      {/* a gust of wind */}
      <path d="M346 140 C380 140 396 128 388 116 C380 106 366 116 374 124" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
      <path d="M352 162 L420 162" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
      {/* the rustling grass */}
      {blades.map(([x, tilt, top]) => (
        <path key={x} d={`M${x} 196 Q${x + tilt - 4} 160 ${x + tilt} ${top} Q${x + tilt + 6} 160 ${x + 12} 196 Z`} fill="var(--art-a)" {...INK} />
      ))}
      {/* wind, or snake? */}
      <path d="M496 50 C496 30 528 30 528 50 C528 64 512 64 512 80" fill="none" stroke="var(--art-ink)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="512" cy="96" r="4.5" fill="var(--art-ink)" />
    </svg>
  );
};

/** Prediction error: a head sends a guess outwards to a hollow mask while the senses send a wavy signal back, and they clash in the middle. */
const PredictiveBrain: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the perceiver */}
    <rect x="96" y="208" width="168" height="100" rx="44" fill="var(--art-a)" {...INK} />
    <circle cx="180" cy="148" r="64" fill="var(--art-soft)" {...INK} />
    <circle cx="214" cy="138" r="6" fill="var(--art-ink)" />
    {/* the hollow mask on a stick */}
    <rect x="604" y="214" width="12" height="48" rx="4" fill="var(--art-b)" {...INK} />
    <ellipse cx="610" cy="136" rx="62" ry="82" fill="var(--art-paper)" {...INK} />
    <ellipse cx="588" cy="116" rx="13" ry="8" fill="var(--art-c)" {...INK} />
    <ellipse cx="632" cy="116" rx="13" ry="8" fill="var(--art-c)" {...INK} />
    <path d="M610 126 L601 156 L615 156" fill="none" {...INK} />
    <path d="M592 180 Q610 192 628 180" fill="none" {...INK} />
    {/* the guess, going out */}
    <path d="M262 106 C340 82 430 82 520 102" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeDasharray="2 12" strokeLinecap="round" />
    <path d="M504 88 L522 102 L502 114" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    {/* the signal, coming in */}
    <path d="M538 182 q-15 -16 -30 0 t-30 0 t-30 0 t-30 0 t-30 0 t-30 0 t-30 0 t-30 0 t-20 0" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" />
    <path d="M286 168 L268 182 L286 196" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    {/* the mismatch */}
    <path
      d={Array.from({ length: 16 }, (_, i) => {
        const r = i % 2 ? 10 : 22;
        const a = (i * Math.PI) / 8;
        return `${i ? "L" : "M"}${round(400 + r * Math.cos(a))} ${round(142 + r * Math.sin(a))}`;
      }).join(" ") + " Z"}
      fill="var(--art-b)"
      {...INK}
    />
  </svg>
);

/** Too flexible to test: a wiggly curve threads through every scattered point while a plain straight line does not, under a magnifying glass. */
const BayesianBrainCritiques: Art = ({ className }) => {
  const pts: [number, number][] = [
    [90, 190],
    [150, 108],
    [210, 172],
    [270, 94],
    [330, 200],
    [390, 118],
    [450, 178],
    [510, 100],
  ];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* a real test: a straight line that could miss */}
      <line x1="70" y1="168" x2="540" y2="132" stroke="var(--art-c)" strokeWidth="6" strokeDasharray="3 12" strokeLinecap="round" />
      {/* a story told afterwards: hits everything */}
      <path d={through(pts)} fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
      {pts.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="9" fill="var(--art-b)" {...INK} />
      ))}
      {/* the magnifying glass */}
      <line x1="690" y1="180" x2="736" y2="226" stroke="var(--art-ink)" strokeWidth="18" strokeLinecap="round" />
      <line x1="690" y1="180" x2="736" y2="226" stroke="var(--art-c)" strokeWidth="11" strokeLinecap="round" />
      <circle cx="652" cy="140" r="54" fill="var(--art-paper)" {...INK} />
      <path d="M618 124 A36 36 0 0 1 638 104" fill="none" stroke="var(--art-soft)" strokeWidth="6" strokeLinecap="round" />
      <path d="M622 154 q10 -26 20 0 t20 0 t20 0" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
};

/** Counting instead of percentages: a clipboard of dots with one true case and a few false alarms, beside a stethoscope. */
const NaturalFrequencies: Art = ({ className }) => {
  const alarms = [5, 17, 31, 44, 52];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* clipboard */}
      <rect x="196" y="44" width="268" height="210" rx="16" fill="var(--art-a)" {...INK} />
      <rect x="212" y="64" width="236" height="178" rx="8" fill="var(--art-paper)" {...INK} />
      <rect x="290" y="32" width="80" height="26" rx="8" fill="var(--art-c)" {...INK} />
      {/* sixty people, as dots */}
      {Array.from({ length: 60 }, (_, i) => {
        const cx = 231 + 22 * (i % 10);
        const cy = 94 + 22 * Math.floor(i / 10);
        if (i === 23) return <circle key={i} cx={cx} cy={cy} r="8" fill="var(--art-a)" {...INK} />;
        if (alarms.includes(i)) return <circle key={i} cx={cx} cy={cy} r="8" fill="var(--art-b)" {...INK} />;
        return <circle key={i} cx={cx} cy={cy} r="6.5" fill="var(--art-soft)" />;
      })}
      {/* stethoscope */}
      <path d="M524 60 C520 104 544 120 554 124 M584 60 C588 104 564 120 554 124 M554 124 C554 196 600 232 652 206" fill="none" stroke="var(--art-c)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="524" cy="56" r="7" fill="var(--art-paper)" {...INK} />
      <circle cx="584" cy="56" r="7" fill="var(--art-paper)" {...INK} />
      <circle cx="664" cy="194" r="26" fill="var(--art-b)" {...INK} />
      <circle cx="664" cy="194" r="11" fill="var(--art-paper)" {...INK} />
    </svg>
  );
};

/** Feelings and risk: a heart sends its weight towards a cooling tower under a heavy cloud, while a sunny swimming pool barely registers. */
const RiskPerceptionAffect: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="232" x2="760" y2="232" {...INK} />
    {/* dread: the cooling tower and its cloud */}
    <path d="M130 232 C162 178 164 140 146 104 L234 104 C216 140 218 178 250 232 Z" fill="var(--art-paper)" {...INK} />
    <ellipse cx="190" cy="104" rx="44" ry="8" fill="var(--art-soft)" {...INK} />
    <path d={CLOUD} transform="translate(190 64)" fill="var(--art-soft)" {...INK} />
    {/* the feeling that does the judging */}
    <path d="M356 116 C320 92 290 76 252 70" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeDasharray="2 11" strokeLinecap="round" />
    <path d="M400 190 C342 152 344 96 400 118 C456 96 458 152 400 190 Z" fill="var(--art-a)" {...INK} />
    {/* the everyday hazard: a sunny pool */}
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return (
        <line key={i} x1={round(620 + 38 * Math.cos(a))} y1={round(96 + 38 * Math.sin(a))} x2={round(620 + 50 * Math.cos(a))} y2={round(96 + 50 * Math.sin(a))} stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
      );
    })}
    <circle cx="620" cy="96" r="28" fill="var(--art-b)" {...INK} />
    <line x1="702" y1="190" x2="702" y2="156" {...INK} />
    <line x1="722" y1="190" x2="722" y2="156" {...INK} />
    <line x1="702" y1="168" x2="722" y2="168" {...INK} />
    <rect x="530" y="188" width="210" height="44" rx="16" fill="var(--art-c)" {...INK} />
    <path d="M552 210 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Streaks in randomness: a row of coin tosses with a run of five heads bracketed, and a ball arcing towards a basketball hoop. */
const RandomnessHotHand: Art = ({ className }) => {
  const tosses = [0, 1, 0, 0, 0, 0, 0, 1, 0];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* coin tosses */}
      {tosses.map((t, i) => (
        <g key={i}>
          <circle cx={70 + 42 * i} cy="204" r="17" fill={t ? "var(--art-paper)" : "var(--art-b)"} {...INK} />
          <circle cx={70 + 42 * i} cy="204" r="8" fill="none" stroke="var(--art-ink)" strokeWidth="2" />
        </g>
      ))}
      {/* the streak */}
      <path d="M150 174 Q238 146 326 174" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
      {/* the shot */}
      <path d="M420 200 C460 60 580 40 650 124" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeDasharray="2 11" strokeLinecap="round" />
      <circle cx="524" cy="77" r="22" fill="var(--art-a)" {...INK} />
      <path d="M502 77 L546 77 M524 55 C512 66 512 88 524 99 M524 55 C536 66 536 88 524 99" fill="none" stroke="var(--art-ink)" strokeWidth="2" strokeLinecap="round" />
      {/* the hoop */}
      <line x1="620" y1="238" x2="740" y2="238" {...INK} />
      <rect x="664" y="126" width="14" height="112" rx="4" fill="var(--art-soft)" {...INK} />
      <rect x="610" y="46" width="120" height="80" rx="8" fill="var(--art-paper)" {...INK} />
      <rect x="648" y="80" width="44" height="34" rx="3" fill="none" {...INK} />
      <path d="M642 136 L652 172 M656 139 L661 174 M670 140 L670 175 M684 139 L679 174 M698 136 L688 172 M652 172 L688 172" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="670" cy="134" rx="30" ry="7" fill="none" stroke="var(--art-b)" strokeWidth="6" />
    </svg>
  );
};

/** Defaults: a form whose first box is already ticked, and a dotted trail that leads a person towards the open door rather than the closed one. */
const NudgesEvidence: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the form */}
    <rect x="90" y="40" width="220" height="196" rx="14" fill="var(--art-paper)" {...INK} />
    {[78, 128, 178].map((y, i) => (
      <g key={y}>
        <rect x="114" y={y} width="28" height="28" rx="6" fill={i === 0 ? "var(--art-a)" : "var(--art-paper)"} {...INK} />
        <line x1="160" y1={y + 7} x2="286" y2={y + 7} stroke="var(--art-soft)" strokeWidth="8" strokeLinecap="round" />
        <line x1="160" y1={y + 22} x2="240" y2={y + 22} stroke="var(--art-line)" strokeWidth="6" strokeLinecap="round" />
      </g>
    ))}
    <path d="M121 92 L128 99 L136 86" fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {/* the easy way */}
    <line x1="330" y1="230" x2="740" y2="230" {...INK} />
    {[
      [340, 212],
      [372, 220],
      [404, 225],
      [470, 226],
      [502, 224],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="5" fill="var(--art-b)" />
    ))}
    {/* the open door, and the other one */}
    <rect x="520" y="88" width="84" height="142" rx="4" fill="var(--art-b)" {...INK} />
    <path d="M520 88 L552 100 L552 242 L520 230 Z" fill="var(--art-a)" {...INK} />
    <rect x="640" y="88" width="84" height="142" rx="4" fill="var(--art-soft)" {...INK} />
    <circle cx="708" cy="162" r="6" fill="var(--art-paper)" {...INK} />
    {/* the chooser */}
    <rect x="414" y="160" width="44" height="66" rx="20" fill="var(--art-c)" {...INK} />
    <circle cx="436" cy="140" r="18" fill="var(--art-a)" {...INK} />
  </svg>
);

/** A boost: a walker carries a compass of their own towards a fork in the road and a signpost, rather than being steered. */
const BoostsDebiasing: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M0 220 C180 196 380 200 800 214 L800 280 L0 280 Z" fill="var(--art-soft)" {...INK} />
    {/* the road and its fork */}
    <path d="M120 280 C200 244 360 226 520 220 C590 216 650 202 730 190 M520 220 C600 224 670 236 776 250" fill="none" stroke="var(--art-paper)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
    {/* the signpost */}
    <rect x="534" y="96" width="12" height="124" rx="4" fill="var(--art-c)" {...INK} />
    <path d="M546 104 L620 104 L636 118 L620 132 L546 132 Z" fill="var(--art-b)" {...INK} />
    <path d="M534 144 L470 144 L454 158 L470 172 L534 172 Z" fill="var(--art-paper)" {...INK} />
    {/* the walker and the compass they carry */}
    <rect x="256" y="140" width="48" height="80" rx="22" fill="var(--art-c)" {...INK} />
    <circle cx="280" cy="118" r="20" fill="var(--art-a)" {...INK} />
    <line x1="300" y1="170" x2="312" y2="170" {...INK} />
    <circle cx="334" cy="168" r="24" fill="var(--art-paper)" {...INK} />
    <path d="M334 150 L341 168 L327 168 Z" fill="var(--art-a)" stroke="var(--art-ink)" strokeWidth="2" strokeLinejoin="round" />
    <path d="M334 186 L341 168 L327 168 Z" fill="var(--art-soft)" stroke="var(--art-ink)" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

/** Calibration: a weather forecast of mostly rain beside a chart where the forecaster's dots follow the diagonal of perfect calibration. */
const ForecastingExpertJudgment: Art = ({ className }) => {
  const dots: [number, number][] = [
    [454, 200],
    [502, 172],
    [550, 140],
    [598, 110],
    [646, 80],
  ];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* the forecast */}
      <circle cx="168" cy="92" r="32" fill="var(--art-b)" {...INK} />
      <path d={CLOUD} transform="translate(220 122)" fill="var(--art-paper)" {...INK} />
      {[
        [186, 176],
        [222, 194],
        [258, 172],
      ].map(([x, y]) => (
        <path key={x} d="M0 -13 C6 -3 9 1 9 6 A9 9 0 0 1 -9 6 C-9 1 -6 -3 0 -13 Z" transform={`translate(${x} ${y})`} fill="var(--art-c)" {...INK} />
      ))}
      {/* the calibration chart */}
      <rect x="400" y="40" width="300" height="200" rx="14" fill="var(--art-paper)" {...INK} />
      {[490, 550, 610].map((x) => (
        <line key={x} x1={x} y1="60" x2={x} y2="210" stroke="var(--art-line)" strokeWidth="2" />
      ))}
      {[90, 130, 170].map((y) => (
        <line key={y} x1="430" y1={y} x2="670" y2={y} stroke="var(--art-line)" strokeWidth="2" />
      ))}
      <path d="M430 60 L430 210 L670 210" fill="none" {...INK} />
      <line x1="430" y1="210" x2="670" y2="60" stroke="var(--art-c)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
      <polyline points={dots.map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {dots.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="8" fill="var(--art-b)" {...INK} />
      ))}
    </svg>
  );
};

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-three-shortcuts": ThreeShortcuts,
  "w1-l2-biases-catalogue": BiasesCatalogue,
  "w1-l3-are-biases-real": AreBiasesReal,
  "w2-l1-system-1-system-2": SystemOneSystemTwo,
  "w2-l2-prospect-theory": ProspectTheory,
  "w2-l3-framing-loss-aversion": FramingLossAversion,
  "w3-l1-bounded-rationality": BoundedRationality,
  "w3-l2-fast-and-frugal": FastAndFrugal,
  "w3-l3-bias-variance-noise": BiasVarianceNoise,
  "w4-l1-bayes-from-scratch": BayesFromScratch,
  "w4-l2-predictive-brain": PredictiveBrain,
  "w4-l3-bayesian-brain-critiques": BayesianBrainCritiques,
  "w5-l1-natural-frequencies-medicine": NaturalFrequencies,
  "w5-l2-risk-perception-affect": RiskPerceptionAffect,
  "w5-l3-randomness-hot-hand": RandomnessHotHand,
  "w6-l1-nudges-evidence": NudgesEvidence,
  "w6-l2-boosts-debiasing": BoostsDebiasing,
  "w6-l3-forecasting-expert-judgment": ForecastingExpertJudgment,
};
