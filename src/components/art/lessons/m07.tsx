import { BANNER, INK, type Art } from "../kit";

/** An abstract person: a rounded body and a circle head, standing with feet at (x, y). */
function Person({ x, y, s = 1, fill, head }: { x: number; y: number; s?: number; fill: string; head?: string }) {
  const w = 20 * s;
  const h = 54 * s;
  const r = 15 * s;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-w} 0 V${-h + w} A${w} ${w} 0 0 1 ${w} ${-h + w} V0 Z`} fill={fill} {...INK} />
      <circle cx="0" cy={-h - r - 4 * s} r={r} fill={head ?? fill} {...INK} />
    </g>
  );
}

/** A drawn question mark centred on (x, y). */
function QMark({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-7 -8 C-7 -17 7 -17 7 -8 C7 -2 0 -1 0 5" fill="none" stroke="var(--art-ink)" strokeWidth={4 / s} strokeLinecap="round" />
      <circle cx="0" cy="13" r={2.6} fill="var(--art-ink)" />
    </g>
  );
}

/** Path for a heart centred on (x, y), k is the half-width. */
const heart = (x: number, y: number, k: number) =>
  `M${x} ${y + k * 0.8} C${x - k * 1.2} ${y + k * 0.1} ${x - k} ${y - k * 0.95} ${x} ${y - k * 0.4} C${x + k} ${y - k * 0.95} ${x + k * 1.2} ${y + k * 0.1} ${x} ${y + k * 0.8} Z`;

/** Asch conformity: a reference card and three comparison lines, a row of people all naming the wrong line, and one person unsure. */
const ConformityAsch: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="236" x2="760" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* the easel with the two cards */}
    <line x1="120" y1="196" x2="104" y2="236" {...INK} />
    <line x1="300" y1="196" x2="316" y2="236" {...INK} />
    <rect x="56" y="186" width="310" height="12" rx="6" fill="var(--art-c)" {...INK} />
    <rect x="64" y="50" width="112" height="128" rx="10" fill="var(--art-paper)" {...INK} />
    <line x1="120" y1="80" x2="120" y2="148" stroke="var(--art-ink)" strokeWidth="7" strokeLinecap="round" />
    <rect x="196" y="50" width="162" height="128" rx="10" fill="var(--art-paper)" {...INK} />
    <line x1="232" y1="70" x2="232" y2="158" stroke="var(--art-c)" strokeWidth="7" strokeLinecap="round" />
    <line x1="277" y1="80" x2="277" y2="148" stroke="var(--art-b)" strokeWidth="7" strokeLinecap="round" />
    <line x1="322" y1="96" x2="322" y2="132" stroke="var(--art-ink)" strokeWidth="7" strokeLinecap="round" />
    {/* the majority, each naming the long wrong line */}
    {[420, 480, 540, 600, 660].map((x) => (
      <g key={x}>
        <Person x={x} y={236} s={0.8} fill="var(--art-c)" />
        <circle cx={x + 6} cy="154" r="4" fill="var(--art-paper)" {...INK} />
        <circle cx={x + 10} cy="126" r="17" fill="var(--art-paper)" {...INK} />
        <line x1={x + 10} y1="116" x2={x + 10} y2="136" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
      </g>
    ))}
    {/* the one real participant */}
    <Person x={730} y={236} s={0.8} fill="var(--art-b)" />
    <circle cx="736" cy="154" r="4" fill="var(--art-paper)" {...INK} />
    <circle cx="740" cy="126" r="17" fill="var(--art-paper)" {...INK} />
    <QMark x={740} y={124} s={0.8} />
  </svg>
);

/** Milgram obedience: a tall figure in authority urging "continue" beside a console of rising steps, and a hesitant participant. */
const MilgramObedience: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="236" x2="760" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* the authority figure with a clipboard */}
    <Person x={140} y={236} s={1.35} fill="var(--art-c)" />
    <rect x="166" y="168" width="32" height="42" rx="5" fill="var(--art-paper)" {...INK} />
    <line x1="174" y1="184" x2="190" y2="184" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <line x1="174" y1="196" x2="190" y2="196" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* speech bubble: keep going */}
    <circle cx="186" cy="112" r="5" fill="var(--art-paper)" {...INK} />
    <rect x="186" y="52" width="96" height="48" rx="22" fill="var(--art-paper)" {...INK} />
    <line x1="208" y1="76" x2="258" y2="76" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    <path d="M248 66 L260 76 L248 86" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {/* the console: a row of steps, each a notch higher */}
    <rect x="290" y="148" width="300" height="88" rx="14" fill="var(--art-paper)" {...INK} />
    {Array.from({ length: 10 }, (_, i) => (
      <g key={i}>
        <rect x={310 + i * 27} y={200 - (10 + i * 4.5)} width="16" height={10 + i * 4.5} rx="4" fill={i < 6 ? "var(--art-a)" : "var(--art-soft)"} />
        <circle cx={318 + i * 27} cy="216" r="5" fill={i < 6 ? "var(--art-ink)" : "var(--art-line)"} />
      </g>
    ))}
    {/* the participant, reaching but turning to ask */}
    <Person x={670} y={236} s={1} fill="var(--art-b)" />
    <line x1="652" y1="202" x2="600" y2="196" {...INK} />
    <QMark x={694} y={110} />
  </svg>
);

const valance = `M40 30 H760 V58 ${Array.from({ length: 12 }, () => "a30 16 0 0 1 -60 0").join(" ")} Z`;

/** Stanford prison critique: a stage under a spotlight where a figure in a role cap reads from a script it was handed. */
const StanfordPrison: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* stage floor */}
    <rect x="40" y="226" width="720" height="22" rx="6" fill="var(--art-soft)" {...INK} />
    {/* spotlight */}
    <polygon points="340,62 420,62 520,226 240,226" fill="var(--art-b)" opacity="0.28" />
    {/* the cast: one in a role cap with a script, one in the other role */}
    <Person x={380} y={226} s={1.1} fill="var(--art-c)" />
    <rect x="360" y="120" width="40" height="13" rx="5" fill="var(--art-ink)" />
    <line x1="398" y1="132" x2="414" y2="132" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    <g transform="rotate(-10 422 186)">
      <rect x="402" y="160" width="40" height="52" rx="4" fill="var(--art-paper)" {...INK} />
      {[174, 184, 194].map((y) => (
        <line key={y} x1="410" y1={y} x2="434" y2={y} stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
      ))}
    </g>
    <Person x={580} y={226} s={0.95} fill="var(--art-b)" />
    {/* curtains and valance */}
    <path d="M40 30 H132 C108 100 96 170 118 226 H40 Z" fill="var(--art-a)" {...INK} />
    <path d="M760 30 H668 C692 100 704 170 682 226 H760 Z" fill="var(--art-a)" {...INK} />
    <path d={valance} fill="var(--art-a)" {...INK} />
  </svg>
);

/** Fundamental attribution error: an observer's magnifying glass fixes on a leaning person while the wind pushing them goes unseen. */
const Attribution: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="236" x2="760" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* observer with magnifying glass */}
    <Person x={140} y={236} fill="var(--art-a)" />
    <line x1="166" y1="196" x2="226" y2="150" stroke="var(--art-ink)" strokeWidth="10" strokeLinecap="round" />
    <circle cx="258" cy="118" r="44" fill="var(--art-paper)" {...INK} strokeWidth="5" />
    <path d="M236 100 A28 28 0 0 1 258 90" fill="none" stroke="var(--art-soft)" strokeWidth="5" strokeLinecap="round" />
    {/* the focus: only the person */}
    <ellipse cx="500" cy="148" rx="74" ry="96" fill="none" stroke="var(--art-a)" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
    <g transform="rotate(14 500 236)">
      <Person x={500} y={236} fill="var(--art-b)" />
    </g>
    {/* the wind, outside the focus */}
    {[
      [92, 760],
      [150, 744],
      [206, 762],
    ].map(([y, x0]) => (
      <path
        key={y}
        d={`M${x0} ${y} C${x0 - 50} ${y - 12} ${x0 - 90} ${y + 12} 616 ${y} c-18 0 -24 -20 -6 -24`}
        fill="none"
        stroke="var(--art-c)"
        strokeWidth="6"
        strokeLinecap="round"
      />
    ))}
    <ellipse cx="664" cy="122" rx="10" ry="5" transform="rotate(-30 664 122)" fill="var(--art-a)" {...INK} />
    <ellipse cx="700" cy="182" rx="10" ry="5" transform="rotate(20 700 182)" fill="var(--art-a)" {...INK} />
  </svg>
);

/** Cognitive dissonance: an action and a belief that do not fit spark against each other, so the belief reshapes until it does. */
const CognitiveDissonance: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the action, with a round tab */}
    <path d="M90 74 H230 V114 a22 22 0 0 1 0 44 V204 H90 Z" fill="var(--art-a)" {...INK} />
    {/* the clash */}
    <path d="M272 104 L288 118 L274 132 L290 146 L276 160" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="268" y1="88" x2="276" y2="76" stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" />
    <line x1="286" y1="182" x2="294" y2="194" stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" />
    {/* the belief as it was: a square notch that cannot take the tab */}
    <path d="M312 74 H452 V204 H312 V158 H336 V114 H312 Z" fill="var(--art-c)" {...INK} />
    {/* reshaping */}
    <path d="M472 139 H556" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 10" />
    <path d="M546 127 L560 139 L546 151" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {/* the belief afterwards, with a round socket that fits */}
    <path d="M580 74 H720 V204 H580 V158 a22 22 0 0 0 0 -44 Z" fill="var(--art-c)" {...INK} />
  </svg>
);

const steps: [number, number][] = [
  [236, 233],
  [292, 238],
  [350, 236],
  [408, 239],
  [466, 232],
  [520, 230],
];

/** Attitudes and behaviour: a person says they love nature, but their footsteps lead to a departing plane rather than the tree. */
const AttitudesBehaviour: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the stated attitude */}
    <Person x={120} y={236} fill="var(--art-a)" />
    <circle cx="154" cy="132" r="5" fill="var(--art-paper)" {...INK} />
    <circle cx="170" cy="112" r="8" fill="var(--art-paper)" {...INK} />
    <circle cx="214" cy="76" r="36" fill="var(--art-paper)" {...INK} />
    <path d={heart(214, 78, 20)} fill="var(--art-c)" {...INK} />
    {/* the path the attitude points to */}
    <path d="M170 222 C300 214 380 150 560 150" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round" />
    <ellipse cx="620" cy="160" rx="62" ry="10" fill="var(--art-soft)" {...INK} />
    <rect x="612" y="110" width="16" height="48" rx="4" fill="var(--art-b)" {...INK} />
    <circle cx="620" cy="90" r="36" fill="var(--art-c)" {...INK} />
    {/* the path actually taken */}
    {steps.map(([x, y], i) => (
      <ellipse key={x} cx={x} cy={y + (i % 2 ? 5 : -5) - 4} rx="9" ry="5" fill="var(--art-a)" />
    ))}
    <polygon points="580,226 690,190 620,244" fill="var(--art-paper)" {...INK} />
    <line x1="690" y1="190" x2="614" y2="226" {...INK} />
  </svg>
);

/** Social loafing: a tug-of-war team where three strain and lean back while one stands upright, effort bars above each. */
const FacilitationLoafing: Art = ({ className }) => {
  const team = [
    { x: 190, h: 56, loaf: false },
    { x: 300, h: 60, loaf: false },
    { x: 410, h: 16, loaf: true },
    { x: 520, h: 58, loaf: false },
  ];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      <line x1="40" y1="236" x2="760" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
      {/* the post the rope is tied to */}
      <rect x="690" y="136" width="26" height="100" rx="6" fill="var(--art-c)" {...INK} />
      {team
        .filter((p) => !p.loaf)
        .map((p) => (
          <g key={p.x} transform={`rotate(-12 ${p.x} 236)`}>
            <Person x={p.x} y={236} fill="var(--art-a)" />
          </g>
        ))}
      <line x1="120" y1="200" x2="700" y2="200" stroke="var(--art-b)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="703" cy="200" r="10" fill="var(--art-b)" {...INK} />
      {team
        .filter((p) => !p.loaf)
        .map((p) => (
          <circle key={p.x} cx={p.x - 8} cy="200" r="7" fill="var(--art-paper)" {...INK} />
        ))}
      {/* the loafer, hands off the rope */}
      <Person x={410} y={236} fill="var(--art-soft)" />
      {/* effort bars */}
      {team.map((p) => (
        <rect key={p.x} x={p.x - (p.loaf ? 11 : 26)} y={134 - p.h} width="22" height={p.h} rx="5" fill={p.loaf ? "var(--art-soft)" : "var(--art-b)"} {...INK} />
      ))}
    </svg>
  );
};

/** Top-down view of a person at a table: shoulders and a head. */
function Seated({ x, y, a, fill }: { x: number; y: number; a: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <ellipse cx="0" cy="0" rx="36" ry="18" fill={fill} {...INK} />
      <circle cx="0" cy="5" r="14" fill={fill} {...INK} />
    </g>
  );
}

/** Hidden profiles: three people round a table all talk about the shared cards in the middle while each keeps a unique card unplayed. */
const GroupDecisions: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <ellipse cx="400" cy="150" rx="190" ry="76" fill="var(--art-soft)" {...INK} />
    {/* talk all flows to the shared pile */}
    {[
      [196, 150, 338, 150],
      [604, 150, 462, 150],
      [400, 76, 400, 112],
    ].map(([x1, y1, x2, y2]) => (
      <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    ))}
    {[-14, 0, 14].map((a) => (
      <rect key={a} x="380" y="124" width="40" height="54" rx="5" transform={`rotate(${a} 400 151)`} fill="var(--art-b)" {...INK} />
    ))}
    {/* unique cards left face down by each person */}
    {[
      [250, 196, -20],
      [540, 102, 16],
      [470, 84, 70],
    ].map(([x, y, a]) => (
      <g key={x} transform={`rotate(${a} ${x} ${y})`}>
        <rect x={x - 16} y={y - 21} width="32" height="42" rx="4" fill="var(--art-paper)" {...INK} />
        <circle cx={x} cy={y} r="6" fill="var(--art-c)" />
      </g>
    ))}
    <Seated x={164} y={150} a={-90} fill="var(--art-a)" />
    <Seated x={636} y={150} a={90} fill="var(--art-a)" />
    <Seated x={400} y={52} a={0} fill="var(--art-c)" />
  </svg>
);

/** Minimal groups: two groups sorted only by which painting they liked, and the shared rewards split in favour of one's own side. */
const SocialIdentity: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="236" x2="760" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <line x1="400" y1="40" x2="400" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
    {/* the two paintings */}
    <rect x="110" y="36" width="120" height="76" rx="6" fill="var(--art-paper)" {...INK} />
    <circle cx="146" cy="78" r="18" fill="var(--art-a)" />
    <circle cx="190" cy="66" r="12" fill="var(--art-a)" />
    <circle cx="200" cy="94" r="8" fill="var(--art-a)" />
    <rect x="570" y="36" width="120" height="76" rx="6" fill="var(--art-paper)" {...INK} />
    <polygon points="590,98 616,52 642,98" fill="var(--art-c)" />
    <polygon points="636,98 656,64 676,98" fill="var(--art-c)" />
    {/* the two groups */}
    {[110, 170, 230].map((x) => (
      <Person key={x} x={x} y={236} s={0.8} fill="var(--art-a)" />
    ))}
    {[570, 630, 690].map((x) => (
      <Person key={x} x={x} y={236} s={0.8} fill="var(--art-c)" />
    ))}
    {/* the rewards: more for one's own */}
    {[0, 1, 2, 3, 4].map((i) => (
      <ellipse key={`l${i}`} cx="350" cy={226 - i * 13} rx="26" ry="8" fill="var(--art-b)" {...INK} />
    ))}
    {[0, 1].map((i) => (
      <ellipse key={`r${i}`} cx="450" cy={226 - i * 13} rx="26" ry="8" fill="var(--art-b)" {...INK} />
    ))}
  </svg>
);

/** Stereotype, prejudice, discrimination: three separate tiles, a label held in a thought, a feeling, and a door half shut. */
const StereotypesPrejudice: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[92, 312, 532].map((x) => (
      <rect key={x} x={x} y="62" width="176" height="156" rx="22" fill="var(--art-paper)" {...INK} />
    ))}
    {/* belief: a label inside a thought */}
    <path d="M148 170 C120 170 120 128 150 132 C152 100 204 96 210 126 C238 122 242 170 212 170 Z" fill="var(--art-soft)" {...INK} />
    <path d="M160 140 H196 L206 150 L196 160 H160 Z" fill="var(--art-c)" {...INK} />
    <circle cx="170" cy="150" r="3.5" fill="var(--art-paper)" />
    {/* feeling */}
    <path d={heart(400, 142, 40)} fill="var(--art-a)" {...INK} />
    {/* behaviour: a door almost closed */}
    <rect x="586" y="90" width="68" height="104" rx="4" fill="var(--art-c)" {...INK} />
    <polygon points="586,90 640,100 640,198 586,194" fill="var(--art-b)" {...INK} />
    <circle cx="630" cy="148" r="4" fill="var(--art-ink)" />
    <line x1="566" y1="196" x2="674" y2="196" {...INK} />
  </svg>
);

const scatter: [number, number][] = [
  [86, 150], [98, 92], [108, 176], [118, 128], [130, 84], [140, 160],
  [152, 110], [162, 182], [172, 96], [184, 140], [194, 74], [200, 170],
];

/** The implicit association test: two keys, a screen flashing an item to sort, a stopwatch, and a loose scatter of retest scores. */
const ImplicitBias: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* loose test-retest scatter */}
    <path d="M70 54 V204 H216" fill="none" {...INK} />
    {scatter.map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="var(--art-c)" />
    ))}
    {/* the screen */}
    <rect x="384" y="178" width="32" height="20" fill="var(--art-c)" {...INK} />
    <rect x="352" y="194" width="96" height="9" rx="4" fill="var(--art-c)" {...INK} />
    <rect x="280" y="40" width="240" height="140" rx="14" fill="var(--art-paper)" {...INK} />
    <rect x="296" y="54" width="208" height="112" rx="8" fill="var(--art-wash)" />
    <rect x="312" y="66" width="20" height="20" rx="4" fill="var(--art-a)" {...INK} />
    <circle cx="478" cy="76" r="10" fill="var(--art-c)" {...INK} />
    <polygon points="400,92 424,118 400,144 376,118" fill="var(--art-b)" {...INK} />
    {/* the keyboard with the two response keys */}
    <rect x="200" y="212" width="400" height="30" rx="10" fill="var(--art-paper)" {...INK} />
    {Array.from({ length: 7 }, (_, i) => (
      <rect key={i} x={282 + i * 34} y="220" width="24" height="14" rx="3" fill="none" stroke="var(--art-line)" strokeWidth="2" />
    ))}
    <rect x="214" y="218" width="58" height="18" rx="4" fill="var(--art-a)" {...INK} />
    <rect x="528" y="218" width="58" height="18" rx="4" fill="var(--art-c)" {...INK} />
    {/* the stopwatch */}
    <rect x="672" y="70" width="16" height="12" rx="3" fill="var(--art-ink)" />
    <circle cx="680" cy="124" r="40" fill="var(--art-paper)" {...INK} />
    {[0, 90, 180, 270].map((a) => (
      <line key={a} x1="680" y1="92" x2="680" y2="98" transform={`rotate(${a} 680 124)`} stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    ))}
    <path d="M680 124 V98 A26 26 0 0 1 703 112 Z" fill="var(--art-b)" />
    <line x1="680" y1="124" x2="703" y2="112" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Intergroup contact: two people from opposite cliffs lay the last plank of a bridge together. */
const ReducingPrejudice: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* water */}
    {[224, 248].map((y) => (
      <path key={y} d={`M260 ${y} q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0`} fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* cliffs */}
    <path d="M-4 170 H254 C266 186 258 230 270 284 H-4 Z" fill="var(--art-soft)" {...INK} />
    <path d="M804 170 H546 C534 186 542 230 530 284 H804 Z" fill="var(--art-soft)" {...INK} />
    {/* the bridge, missing its middle plank */}
    {Array.from({ length: 12 }, (_, i) => 252 + i * 26)
      .filter((x) => x < 380 || x > 410)
      .map((x) => (
        <rect key={x} x={x} y="158" width="22" height="12" rx="3" fill="var(--art-b)" {...INK} />
      ))}
    <rect x="244" y="124" width="10" height="46" rx="3" fill="var(--art-c)" {...INK} />
    <rect x="546" y="124" width="10" height="46" rx="3" fill="var(--art-c)" {...INK} />
    {/* two people from the two sides */}
    <Person x={340} y={158} s={0.85} fill="var(--art-a)" />
    <Person x={460} y={158} s={0.85} fill="var(--art-c)" />
    <rect x="364" y="130" width="72" height="12" rx="3" fill="var(--art-b)" {...INK} />
    <circle cx="364" cy="136" r="6" fill="var(--art-paper)" {...INK} />
    <circle cx="436" cy="136" r="6" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** Attraction: a long checklist of wanted traits with a question mark, set aside while two people at a small table simply hit it off. */
const Attraction: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="236" x2="760" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* the checklist */}
    <g transform="rotate(-6 145 140)">
      <rect x="70" y="44" width="150" height="190" rx="12" fill="var(--art-paper)" {...INK} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="88" y={66 + i * 32} width="16" height="16" rx="3" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" />
          {i < 3 && <path d={`M91 ${74 + i * 32} l4 5 l8 -10`} fill="none" stroke="var(--art-a)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
          <line x1="116" y1={74 + i * 32} x2={196 - (i % 2) * 22} y2={74 + i * 32} stroke="var(--art-line)" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
    </g>
    <QMark x={262} y={70} s={1.3} />
    {/* the meeting */}
    <Person x={450} y={236} fill="var(--art-a)" />
    <Person x={640} y={236} fill="var(--art-c)" />
    <line x1="545" y1="178" x2="545" y2="230" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="545" cy="232" rx="28" ry="6" fill="var(--art-b)" {...INK} />
    <ellipse cx="545" cy="172" rx="72" ry="12" fill="var(--art-b)" {...INK} />
    <path d={heart(545, 96, 24)} fill="var(--art-a)" {...INK} />
    <circle cx="510" cy="124" r="4" fill="var(--art-a)" />
    <circle cx="582" cy="118" r="3" fill="var(--art-a)" />
  </svg>
);

/** Love and conflict: two couples with the same quarrel, one tangled under a rain cloud, one smoothed into a loop under the sun. */
const LoveAttachmentConflict: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="400" y1="48" x2="400" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
    <ellipse cx="210" cy="238" rx="140" ry="12" fill="var(--art-soft)" {...INK} />
    <ellipse cx="590" cy="238" rx="140" ry="12" fill="var(--art-soft)" {...INK} />
    {/* left: tangled, rain */}
    <path d="M154 190 C180 140 206 236 214 180 C222 132 160 168 204 204 C240 232 250 150 266 190" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    <Person x={130} y={236} fill="var(--art-a)" />
    <Person x={290} y={236} fill="var(--art-c)" />
    <path d="M178 96 C156 96 156 66 180 68 C184 44 226 42 232 66 C254 64 258 96 236 96 Z" fill="var(--art-soft)" {...INK} />
    {[188, 208, 228].map((x) => (
      <line key={x} x1={x} y1="108" x2={x - 5} y2="122" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* right: the same thread, smoothed, sun */}
    <path d="M534 196 C560 196 566 156 590 156 C614 156 620 196 646 196" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    <path d={heart(590, 140, 12)} fill="var(--art-a)" {...INK} />
    <Person x={510} y={236} fill="var(--art-a)" />
    <Person x={670} y={236} fill="var(--art-c)" />
    {Array.from({ length: 8 }, (_, i) => (
      <line key={i} x1="590" y1="40" x2="590" y2="48" transform={`rotate(${i * 45} 590 76)`} stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" />
    ))}
    <circle cx="590" cy="76" r="20" fill="var(--art-b)" {...INK} />
  </svg>
);

const waves = `M-4 172 Q48 162 100 172 ${Array.from({ length: 7 }, (_, i) => `T${200 + i * 100} 172`).join(" ")} V284 H-4 Z`;

/** Commitment: a couple in a boat held by an anchor of investments, with other islands, the alternatives, on the horizon. */
const CommitmentBreakups: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* alternatives on the horizon */}
    <path d="M598 176 Q648 92 698 176 Z" fill="var(--art-c)" {...INK} />
    <path d="M684 176 Q718 124 752 176 Z" fill="var(--art-soft)" {...INK} />
    <path d={waves} fill="var(--art-soft)" {...INK} />
    {/* anchor */}
    <line x1="474" y1="180" x2="520" y2="222" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="4 6" strokeLinecap="round" />
    <circle cx="522" cy="222" r="6" fill="none" {...INK} />
    <line x1="522" y1="228" x2="522" y2="252" {...INK} strokeWidth="4" />
    <path d="M504 238 Q522 262 540 238" fill="none" {...INK} strokeWidth="4" />
    {/* the couple and what they have put in */}
    <Person x={350} y={172} s={0.9} fill="var(--art-a)" />
    <Person x={444} y={172} s={0.9} fill="var(--art-c)" />
    <rect x="384" y="132" width="26" height="22" rx="4" fill="var(--art-paper)" {...INK} />
    <rect x="390" y="116" width="18" height="16" rx="3" fill="var(--art-b)" {...INK} />
    <path d="M280 150 H514 L484 196 H312 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** The bystander effect: spilled fruit in the street, onlookers passing responsibility to each other, and one person stepping in. */
const BystanderEffect: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="236" x2="760" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* onlookers looking to one another */}
    {[110, 190, 610, 690].map((x) => (
      <Person key={x} x={x} y={236} s={0.9} fill="var(--art-soft)" />
    ))}
    {[
      [110, 190],
      [690, 610],
    ].map(([a, b]) => (
      <g key={a}>
        <path d={`M${a} 140 Q${(a + b) / 2} 104 ${b} 140`} fill="none" stroke="var(--art-c)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
        <circle cx={b} cy="140" r="4" fill="var(--art-c)" />
      </g>
    ))}
    {/* the spilled bag */}
    <g transform="rotate(-62 340 214)">
      <rect x="318" y="194" width="44" height="40" rx="8" fill="var(--art-c)" {...INK} />
    </g>
    {[
      [390, 227],
      [412, 227],
      [402, 209],
      [434, 227],
      [372, 227],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="var(--art-b)" {...INK} />
    ))}
    {/* the one who helps */}
    <g transform="rotate(-22 500 236)">
      <Person x={500} y={236} fill="var(--art-a)" />
    </g>
    <line x1="486" y1="196" x2="446" y2="216" {...INK} />
  </svg>
);

/** Altruism: one person on a higher ledge reaches down to pull up a stranger, a small heart between them. */
const AltruismCooperation: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="236" x2="430" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* the ledge */}
    <path d="M430 284 V146 Q430 140 436 140 H804 V284 Z" fill="var(--art-soft)" {...INK} />
    <circle cx="140" cy="80" r="28" fill="var(--art-b)" {...INK} />
    {/* the stranger below and the helper above */}
    <Person x={370} y={236} fill="var(--art-c)" />
    <line x1="384" y1="188" x2="424" y2="164" {...INK} />
    <g transform="rotate(-16 510 140)">
      <Person x={510} y={140} fill="var(--art-a)" />
    </g>
    <line x1="484" y1="106" x2="434" y2="160" {...INK} />
    <circle cx="430" cy="162" r="9" fill="var(--art-paper)" {...INK} />
    <path d={heart(400, 104, 16)} fill="var(--art-a)" {...INK} />
  </svg>
);

/** Learning aggression: a child watches a screen where an adult stands by a roly-poly toy, then faces the same toy; a game pad with a question mark. */
const Aggression: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="236" x2="760" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* the screen with a model on it */}
    <line x1="104" y1="196" x2="92" y2="236" {...INK} />
    <line x1="246" y1="196" x2="258" y2="236" {...INK} />
    <rect x="70" y="48" width="210" height="150" rx="16" fill="var(--art-paper)" {...INK} />
    <rect x="88" y="64" width="174" height="118" rx="10" fill="var(--art-soft)" />
    <Person x={146} y={174} s={0.6} fill="var(--art-c)" />
    <circle cx="214" cy="160" r="14" fill="var(--art-b)" {...INK} />
    <circle cx="214" cy="138" r="9" fill="var(--art-b)" {...INK} />
    {/* the watching child */}
    <Person x={380} y={236} s={0.75} fill="var(--art-a)" />
    <path d="M290 110 C330 104 360 130 372 152" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    <path d="M412 196 H488" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    {/* the real roly-poly toy */}
    <circle cx="540" cy="202" r="34" fill="var(--art-b)" {...INK} />
    <circle cx="540" cy="150" r="20" fill="var(--art-b)" {...INK} />
    <circle cx="533" cy="147" r="2.5" fill="var(--art-ink)" />
    <circle cx="547" cy="147" r="2.5" fill="var(--art-ink)" />
    {/* the video game debate */}
    <path d="M652 130 H728 C750 130 758 170 742 180 C730 188 718 170 704 166 H676 C662 170 650 188 638 180 C622 170 630 130 652 130 Z" fill="var(--art-c)" {...INK} />
    <circle cx="660" cy="150" r="5" fill="var(--art-paper)" />
    <circle cx="718" cy="146" r="4" fill="var(--art-paper)" />
    <circle cx="730" cy="156" r="4" fill="var(--art-paper)" />
    <QMark x={690} y={88} s={1.2} />
  </svg>
);

/** Crowds: rows of people at a calm vigil, many holding small lights, orderly rather than wild. */
const CrowdsDeindividuation: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="680" cy="62" r="24" fill="var(--art-soft)" {...INK} />
    <circle cx="140" cy="56" r="3" fill="var(--art-b)" />
    <circle cx="300" cy="40" r="2.5" fill="var(--art-b)" />
    <circle cx="520" cy="52" r="3" fill="var(--art-b)" />
    {Array.from({ length: 8 }, (_, i) => 85 + i * 90).map((x) => (
      <Person key={`back-${x}`} x={x} y={190} s={0.8} fill="var(--art-c)" />
    ))}
    <path d="M-4 186 Q400 174 804 186 V284 H-4 Z" fill="var(--art-soft)" {...INK} />
    {Array.from({ length: 6 }, (_, i) => 130 + i * 110).map((x) => (
      <g key={`front-${x}`}>
        <Person x={x} y={292} s={1.05} fill="var(--art-a)" />
        <line x1={x + 18} y1="254" x2={x + 32} y2="246" {...INK} />
        <rect x={x + 28} y="222" width="10" height="26" rx="2" fill="var(--art-paper)" {...INK} />
        <path d={`M${x + 33} 200 C${x + 41} 209 ${x + 39} 217 ${x + 33} 217 C${x + 27} 217 ${x + 25} 209 ${x + 33} 200 Z`} fill="var(--art-b)" {...INK} strokeWidth="2" />
      </g>
    ))}
  </svg>
);

const nodes: { x: number; y: number; t: 0 | 1 | 2 | 3 }[] = [
  { x: 400, y: 140, t: 0 },
  { x: 282, y: 86, t: 1 },
  { x: 290, y: 206, t: 1 },
  { x: 518, y: 80, t: 1 },
  { x: 528, y: 204, t: 1 },
  { x: 168, y: 132, t: 2 },
  { x: 182, y: 224, t: 2 },
  { x: 640, y: 128, t: 2 },
  { x: 650, y: 222, t: 2 },
  { x: 64, y: 76, t: 3 },
  { x: 72, y: 190, t: 3 },
  { x: 738, y: 60, t: 3 },
  { x: 742, y: 176, t: 3 },
  { x: 170, y: 48, t: 3 },
];
const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [2, 6], [3, 7], [4, 7], [4, 8], [5, 9], [5, 10], [6, 10], [7, 11], [7, 12], [8, 12], [1, 13], [1, 3]];
const tone = ["var(--art-a)", "var(--art-a)", "var(--art-b)", "var(--art-soft)"];

/** Norms and contagion: a behaviour ripples out from one person through a network, colouring near neighbours first. */
const NormsContagion: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {edges.map(([a, b]) => (
      <line key={`${a}-${b}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    ))}
    {[48, 76].map((r) => (
      <circle key={r} cx="400" cy="140" r={r} fill="none" stroke="var(--art-a)" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
    ))}
    {nodes.map((n) => (
      <circle key={`${n.x}-${n.y}`} cx={n.x} cy={n.y} r={n.t === 0 ? 24 : n.t === 3 ? 12 : 16} fill={tone[n.t]} {...INK} />
    ))}
  </svg>
);

/** WEIRD samples and reliability: a globe whose study participants cluster in one small region, and findings sorted into a full, a half and an empty bowl. */
const CultureWeird: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the globe */}
    <circle cx="220" cy="140" r="96" fill="var(--art-soft)" {...INK} />
    <ellipse cx="220" cy="140" rx="40" ry="96" fill="none" stroke="var(--art-line)" strokeWidth="3" />
    <line x1="124" y1="140" x2="316" y2="140" stroke="var(--art-line)" strokeWidth="3" />
    <path d="M160 82 C182 66 214 76 210 100 C206 120 178 122 168 138 C156 128 146 98 160 82 Z" fill="var(--art-c)" {...INK} />
    <path d="M232 86 C256 78 284 92 282 112 C270 124 246 112 236 104 Z" fill="var(--art-c)" {...INK} />
    <path d="M214 160 C236 152 252 172 244 196 C238 212 222 212 216 194 Z" fill="var(--art-c)" {...INK} />
    {/* where most participants came from */}
    {[
      [172, 92],
      [184, 86],
      [190, 100],
      [178, 106],
      [198, 90],
      [246, 96],
      [258, 92],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="var(--art-a)" {...INK} strokeWidth="2" />
    ))}
    {/* findings sorted: trust, hold loosely, discard */}
    {[
      { x: 470, n: 5 },
      { x: 590, n: 2 },
      { x: 710, n: 0 },
    ].map(({ x, n }) => (
      <g key={x}>
        {[
          [-20, 182],
          [0, 182],
          [20, 182],
          [-10, 166],
          [10, 166],
        ]
          .slice(0, n)
          .map(([dx, y]) => (
            <circle key={`${dx}-${y}`} cx={x + dx} cy={y} r="10" fill={n > 2 ? "var(--art-a)" : "var(--art-b)"} {...INK} />
          ))}
        <path d={`M${x - 46} 190 H${x + 46} C${x + 46} 226 ${x - 46} 226 ${x - 46} 190 Z`} fill="var(--art-paper)" {...INK} />
        <rect x={x - 18} y="216" width="36" height="10" rx="4" fill="var(--art-c)" {...INK} />
      </g>
    ))}
    <circle cx="734" cy="96" r="10" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="3 6" />
    <path d="M726 108 Q716 140 712 168" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-conformity-asch": ConformityAsch,
  "w1-l2-milgram-obedience": MilgramObedience,
  "w1-l3-stanford-prison": StanfordPrison,
  "w2-l1-attribution": Attribution,
  "w2-l2-cognitive-dissonance": CognitiveDissonance,
  "w2-l3-attitudes-behaviour": AttitudesBehaviour,
  "w3-l1-facilitation-loafing": FacilitationLoafing,
  "w3-l2-group-decisions": GroupDecisions,
  "w3-l3-social-identity": SocialIdentity,
  "w4-l1-stereotypes-prejudice": StereotypesPrejudice,
  "w4-l2-implicit-bias-iat": ImplicitBias,
  "w4-l3-reducing-prejudice-stereotype-threat": ReducingPrejudice,
  "w5-l1-attraction": Attraction,
  "w5-l2-love-attachment-conflict": LoveAttachmentConflict,
  "w5-l3-commitment-breakups": CommitmentBreakups,
  "w6-l1-bystander-effect": BystanderEffect,
  "w6-l2-altruism-cooperation": AltruismCooperation,
  "w6-l3-aggression": Aggression,
  "w7-l1-crowds-deindividuation": CrowdsDeindividuation,
  "w7-l2-norms-contagion": NormsContagion,
  "w7-l3-culture-weird-reliability": CultureWeird,
};
