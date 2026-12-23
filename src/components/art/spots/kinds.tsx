import { INK, SPOT, type Art } from "../kit";

/** Effect: a drop landing in water and sending out ripples. */
const Effect: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <ellipse cx="48" cy="70" rx="34" ry="11" fill="none" stroke="var(--art-c)" strokeWidth="4" />
    <ellipse cx="48" cy="70" rx="18" ry="5.5" fill="var(--art-soft)" {...INK} />
    <path d="M48 14 Q62 34 62 42 A14 14 0 0 1 34 42 Q34 34 48 14 Z" fill="var(--art-a)" {...INK} />
  </svg>
);

/** Bias: a seesaw tipped down by a weight on one side. */
const Bias: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <path d="M48 60 L34 82 L62 82 Z" fill="var(--art-c)" {...INK} />
    <rect x="12" y="51" width="72" height="9" rx="4.5" fill="var(--art-paper)" transform="rotate(16 48 56)" {...INK} />
    <circle cx="72" cy="50" r="11" fill="var(--art-a)" {...INK} />
    <circle cx="22" cy="38" r="5" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Heuristic: a straight shortcut cutting across a long winding route. */
const Heuristic: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <path d="M20 76 C10 40 56 66 46 40 C38 18 70 16 76 22" fill="none" stroke="var(--art-line)" strokeWidth="5" strokeDasharray="2 8" strokeLinecap="round" />
    <path d="M22 72 L64 32" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" />
    <path d="M50 30 L66 30 L66 46" fill="none" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="20" cy="76" r="8" fill="var(--art-b)" {...INK} />
    <circle cx="76" cy="22" r="8" fill="var(--art-c)" {...INK} />
  </svg>
);

/** Model: three parts joined into a small working diagram. */
const Model: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <path d="M26 30 L70 30 L48 68 Z" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinejoin="round" />
    <circle cx="26" cy="30" r="12" fill="var(--art-a)" {...INK} />
    <circle cx="70" cy="30" r="12" fill="var(--art-c)" {...INK} />
    <rect x="35" y="56" width="26" height="24" rx="6" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Theory: a lit bulb, an explanation that lights things up. */
const Theory: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    {[-60, -30, 0, 30, 60].map((a) => (
      <line key={a} x1="48" y1="10" x2="48" y2="4" stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" transform={`rotate(${a} 48 40)`} />
    ))}
    <circle cx="48" cy="40" r="22" fill="var(--art-b)" {...INK} />
    <path d="M40 44 L44 36 L48 44 L52 36 L56 44" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="37" y="60" width="22" height="18" rx="4" fill="var(--art-soft)" {...INK} />
    <line x1="40" y1="69" x2="56" y2="69" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** Law: points that fall on one smooth curve, a regular pattern in nature. */
const Law: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <path d="M18 16 V78 H82" fill="none" {...INK} />
    <path d="M24 72 Q56 70 76 22" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    {[
      [39, 68],
      [53, 58.5],
      [67.5, 39.4],
    ].map(([cx, cy]) => (
      <circle key={cx} cx={cx} cy={cy} r="6" fill="var(--art-b)" {...INK} />
    ))}
  </svg>
);

/** Paradox: an endless loop that turns back on itself. */
const Paradox: Art = ({ className }) => {
  const d = "M48 48 C38 30 16 30 16 48 C16 66 38 66 48 48 C58 30 80 30 80 48 C80 66 58 66 48 48 Z";
  return (
    <svg {...SPOT} className={className}>
      <rect width="96" height="96" fill="var(--art-wash)" />
      <path d={d} fill="none" stroke="var(--art-ink)" strokeWidth="14" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="var(--art-a)" strokeWidth="8" strokeLinejoin="round" />
      <circle cx="26" cy="40" r="4" fill="var(--art-paper)" />
    </svg>
  );
};

/** Fallacy: a chain whose second link has snapped. */
const Fallacy: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <rect x="12" y="34" width="40" height="26" rx="13" fill="none" stroke="var(--art-ink)" strokeWidth="11" />
    <rect x="12" y="34" width="40" height="26" rx="13" fill="none" stroke="var(--art-c)" strokeWidth="5" />
    <path d="M60 36 H70 A11 11 0 0 1 70 58 H62" fill="none" stroke="var(--art-ink)" strokeWidth="11" strokeLinecap="round" />
    <path d="M60 36 H70 A11 11 0 0 1 70 58 H62" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
    <path d="M52 22 L56 28 M60 72 L56 66 M44 76 L48 70" stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Thought experiment: a flask inside a thought bubble, a test run in the mind. */
const ThoughtExperiment: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <circle cx="22" cy="80" r="4" fill="var(--art-paper)" {...INK} />
    <circle cx="30" cy="70" r="6" fill="var(--art-paper)" {...INK} />
    <rect x="16" y="10" width="68" height="56" rx="24" fill="var(--art-paper)" {...INK} />
    <path d="M45 22 V34 L34 52 Q32 57 37 57 H63 Q68 57 66 52 L55 34 V22" fill="var(--art-c)" {...INK} />
    <line x1="41" y1="22" x2="59" y2="22" {...INK} />
    <circle cx="46" cy="49" r="3" fill="var(--art-paper)" />
    <circle cx="55" cy="44" r="2.5" fill="var(--art-paper)" />
  </svg>
);

/** Technique: a gear, a method you can put to work. */
const Technique: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <rect key={a} x="41" y="12" width="14" height="18" rx="3" fill="var(--art-a)" transform={`rotate(${a} 48 48)`} {...INK} />
    ))}
    <circle cx="48" cy="48" r="25" fill="var(--art-a)" {...INK} />
    <circle cx="48" cy="48" r="10" fill="var(--art-wash)" {...INK} />
  </svg>
);

/** Principle: a compass, a rule that points the way. */
const Principle: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <circle cx="48" cy="48" r="34" fill="var(--art-paper)" {...INK} />
    {[0, 90, 180, 270].map((a) => (
      <line key={a} x1="48" y1="18" x2="48" y2="24" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a} 48 48)`} />
    ))}
    <path d="M48 26 L57 48 L39 48 Z" fill="var(--art-b)" {...INK} />
    <path d="M39 48 L57 48 L48 70 Z" fill="var(--art-c)" {...INK} />
    <circle cx="48" cy="48" r="4" fill="var(--art-ink)" />
  </svg>
);

/** Small illustration for each handbook kind, keyed by kind id. */
export const kindSpots: Record<string, Art> = {
  effect: Effect,
  bias: Bias,
  heuristic: Heuristic,
  model: Model,
  theory: Theory,
  law: Law,
  paradox: Paradox,
  fallacy: Fallacy,
  "thought-experiment": ThoughtExperiment,
  technique: Technique,
  principle: Principle,
};

/** A hue per kind, so a kind keeps the same colours wherever its spot appears. */
export const KIND_HUE: Record<string, number> = {
  effect: 205,
  bias: 20,
  heuristic: 75,
  model: 250,
  theory: 45,
  law: 160,
  paradox: 300,
  fallacy: 350,
  "thought-experiment": 280,
  technique: 130,
  principle: 225,
};

export function getKindSpot(kind: string): Art | null {
  return kindSpots[kind] ?? null;
}
