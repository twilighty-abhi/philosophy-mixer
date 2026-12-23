import { COVER, INK, type Art } from "../kit";

/** An abstract person: a round head with its centre at (x, y) and a rounded body below. */
function Person({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  const w = r * 1.6;
  return (
    <g>
      <path
        d={`M${x - w} ${y + r * 3.6} Q${x - w} ${y + r * 1.4} ${x} ${y + r * 1.4} Q${x + w} ${y + r * 1.4} ${x + w} ${y + r * 3.6}Z`}
        fill={fill}
        {...INK}
      />
      <circle cx={x} cy={y} r={r} fill={fill} {...INK} />
    </g>
  );
}

/** Retrieval practice: rereading an open book on one side, pulling a card out of memory on the other. */
const RetrievalPractice: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {/* rereading: an open book and a loop going round again */}
    <path d="M114 106 A30 30 0 1 1 138 90" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" />
    <path d="M124 92 L138 90 L136 76" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M110 200 C92 190 68 190 46 194 L46 146 C68 142 92 142 110 154 Z" fill="var(--art-paper)" {...INK} />
    <path d="M110 200 C128 190 152 190 174 194 L174 146 C152 142 128 142 110 154 Z" fill="var(--art-paper)" {...INK} />
    {[164, 176].map((y) => (
      <g key={y}>
        <line x1="58" y1={y} x2="98" y2={y + 2} stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
        <line x1="122" y1={y + 2} x2="162" y2={y} stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    <line x1="200" y1="44" x2="200" y2="204" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
    {/* recalling: a card lifted out of the mind */}
    <circle cx="272" cy="120" r="5" fill="var(--art-paper)" {...INK} />
    <circle cx="262" cy="102" r="8" fill="var(--art-paper)" {...INK} />
    <rect x="232" y="36" width="120" height="58" rx="26" fill="var(--art-paper)" {...INK} />
    <rect x="268" y="48" width="48" height="34" rx="5" fill="var(--art-b)" {...INK} />
    <line x1="278" y1="60" x2="304" y2="60" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    <line x1="278" y1="70" x2="296" y2="70" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    <Person x={292} y={150} r={20} fill="var(--art-a)" />
  </svg>
);

/** Learning-styles check: the same facts as a picture and as text, with equal scores underneath. */
const LearningStyles: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <rect x="56" y="40" width="124" height="100" rx="12" fill="var(--art-paper)" {...INK} />
    <circle cx="94" cy="84" r="20" fill="var(--art-a)" {...INK} />
    <path d="M118 120 L142 76 L166 120 Z" fill="var(--art-c)" {...INK} />
    <rect x="220" y="40" width="124" height="100" rx="12" fill="var(--art-paper)" {...INK} />
    {[
      [64, 300],
      [82, 322],
      [100, 290],
      [118, 312],
    ].map(([y, x2]) => (
      <line key={y} x1="240" y1={y} x2={x2} y2={y} stroke="var(--art-soft)" strokeWidth="7" strokeLinecap="round" />
    ))}
    {/* equal scores */}
    <line x1="72" y1="208" x2="328" y2="208" {...INK} />
    <rect x="98" y="158" width="40" height="50" rx="5" fill="var(--art-a)" {...INK} />
    <rect x="262" y="158" width="40" height="50" rx="5" fill="var(--art-c)" {...INK} />
    <path d="M186 174 H214 M186 188 H214" stroke="var(--art-b)" strokeWidth="7" strokeLinecap="round" />
  </svg>
);

/** Review schedule builder: a calendar strip with review days spaced further and further apart. */
const ReviewSchedule: Art = ({ className }) => {
  const marked = [0, 1, 3, 6, 11];
  const x = (k: number) => 74 + 23 * k;
  return (
    <svg {...COVER} className={className}>
      <rect width="400" height="240" fill="var(--art-wash)" />
      <rect x="44" y="40" width="312" height="172" rx="14" fill="var(--art-paper)" {...INK} />
      <path d="M58 40 H342 Q356 40 356 54 V72 H44 V54 Q44 40 58 40 Z" fill="var(--art-a)" {...INK} />
      {[120, 280].map((rx) => (
        <rect key={rx} x={rx - 6} y="28" width="12" height="24" rx="6" fill="var(--art-c)" {...INK} />
      ))}
      {/* hops between reviews */}
      {marked.slice(1).map((k, i) => {
        const a = x(marked[i]);
        const b = x(k);
        return (
          <path key={k} d={`M${a} 148 Q${(a + b) / 2} ${148 - (k - marked[i]) * 20} ${b} 148`} fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
        );
      })}
      {Array.from({ length: 12 }, (_, k) =>
        marked.includes(k) ? (
          <rect key={k} x={x(k) - 9} y="151" width="18" height="18" rx="4" fill="var(--art-b)" {...INK} />
        ) : (
          <rect key={k} x={x(k) - 9} y="151" width="18" height="18" rx="4" fill="var(--art-wash)" stroke="var(--art-line)" strokeWidth="3" />
        ),
      )}
      {Array.from({ length: 12 }, (_, k) => (
        <rect key={`r${k}`} x={x(k) - 9} y="182" width="18" height="18" rx="4" fill="var(--art-wash)" stroke="var(--art-line)" strokeWidth="3" />
      ))}
    </svg>
  );
};

/** Fish for significance: a line cast into a pond of random dots, hooking one lucky star. */
const FishForSignificance: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <ellipse cx="226" cy="170" rx="138" ry="44" fill="var(--art-soft)" {...INK} />
    {[
      [120, 160],
      [146, 184],
      [170, 150],
      [192, 196],
      [206, 170],
      [262, 150],
      [276, 190],
      [300, 164],
      [320, 182],
      [338, 160],
      [104, 182],
      [248, 200],
      [160, 204],
      [292, 140],
    ].map(([cx, cy]) => (
      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" fill="var(--art-c)" />
    ))}
    {/* rod and reel */}
    <line x1="40" y1="138" x2="216" y2="40" stroke="var(--art-ink)" strokeWidth="9" strokeLinecap="round" />
    <line x1="40" y1="138" x2="216" y2="40" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" />
    <circle cx="74" cy="118" r="11" fill="var(--art-paper)" {...INK} />
    <line x1="216" y1="40" x2="234" y2="160" stroke="var(--art-ink)" strokeWidth="2" />
    <ellipse cx="231" cy="136" rx="14" ry="4" fill="none" stroke="var(--art-paper)" strokeWidth="3" />
    {/* the catch */}
    <path
      d="M234 158 L239 170 L252 171 L242 179 L246 192 L234 185 L222 192 L226 179 L216 171 L229 170 Z"
      fill="var(--art-b)"
      {...INK}
    />
  </svg>
);

/** Preregistration: a checked plan, a clock and a sealed envelope, all done before the data arrive. */
const Preregistration: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <g transform="rotate(-4 124 124)">
      <rect x="58" y="38" width="132" height="172" rx="10" fill="var(--art-paper)" {...INK} />
      {[62, 96, 130, 164].map((y, i) => (
        <g key={y}>
          <rect x="74" y={y} width="18" height="18" rx="4" fill="var(--art-soft)" {...INK} />
          {i < 3 && <path d={`M77 ${y + 9} L82 ${y + 14} L90 ${y + 3}`} fill="none" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
          <line x1="104" y1={y + 9} x2={i % 2 ? 160 : 172} y2={y + 9} stroke="var(--art-line)" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
    </g>
    {/* clock */}
    <circle cx="298" cy="62" r="24" fill="var(--art-paper)" {...INK} />
    <path d="M298 48 V62 L308 68" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {/* sealed envelope */}
    <rect x="236" y="106" width="124" height="86" rx="8" fill="var(--art-c)" {...INK} />
    <path d="M238 110 L298 152 L358 110" fill="none" {...INK} />
    <circle cx="298" cy="152" r="15" fill="var(--art-b)" {...INK} />
    <circle cx="298" cy="152" r="6" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" />
  </svg>
);

/** Reaction time: a flash on a screen, a button pressed, and the short gap between them on a timeline. */
const ReactionTime: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <rect x="48" y="40" width="156" height="110" rx="12" fill="var(--art-paper)" {...INK} />
    <rect x="62" y="54" width="128" height="82" rx="6" fill="var(--art-soft)" />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <line key={a} x1="126" y1="66" x2="126" y2="74" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" transform={`rotate(${a} 126 95)`} />
    ))}
    <circle cx="126" cy="95" r="15" fill="var(--art-b)" {...INK} />
    {/* button being pressed */}
    <rect x="244" y="156" width="112" height="44" rx="14" fill="var(--art-c)" {...INK} />
    <rect x="266" y="132" width="68" height="32" rx="16" fill="var(--art-a)" {...INK} />
    <path d="M300 96 V114 M268 104 L278 118 M332 104 L322 118" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    {/* the interval */}
    <line x1="56" y1="194" x2="210" y2="194" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <line x1="70" y1="194" x2="184" y2="194" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
    <circle cx="70" cy="194" r="8" fill="var(--art-b)" {...INK} />
    <circle cx="184" cy="194" r="8" fill="var(--art-a)" {...INK} />
  </svg>
);

/** Digit span: a long string of items that is hard to hold, then the same items grouped into chunks. */
const DigitSpan: Art = ({ className }) => {
  const fills = ["a", "b", "c"];
  return (
    <svg {...COVER} className={className}>
      <rect width="400" height="240" fill="var(--art-wash)" />
      {/* one long string, the end slipping away */}
      {Array.from({ length: 9 }, (_, i) =>
        i < 6 ? (
          <rect key={i} x={92 + i * 26} y="50" width="18" height="28" rx="5" fill="var(--art-paper)" {...INK} />
        ) : (
          <rect key={i} x={92 + i * 26} y="50" width="18" height="28" rx="5" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="4 5" />
        ),
      )}
      <path d="M66 70 C40 100 44 138 72 156" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 150 L72 156 L70 142" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* the same string in three chunks */}
      {[0, 1, 2].map((g) => {
        const gx = 92 + g * 84;
        return (
          <g key={g}>
            <rect x={gx - 8} y="138" width="80" height="46" rx="16" fill="var(--art-soft)" {...INK} />
            {[0, 1, 2].map((j) => (
              <rect key={j} x={gx + j * 22} y="147" width="18" height="28" rx="5" fill={`var(--art-${fills[g]})`} {...INK} />
            ))}
          </g>
        );
      })}
    </svg>
  );
};

/** Müller-Lyer: two lines with opposite fins, one being dragged to look equal, over a ruler. */
const MullerLyer: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {[110, 290, 130, 304].map((x, i) => (
      <line key={i} x1={x} y1={i < 2 ? 80 : 146} x2={x} y2="186" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="3 8" strokeLinecap="round" />
    ))}
    {/* arrowheads pointing out */}
    <path d="M110 80 H290 M130 62 L110 80 L130 98 M270 62 L290 80 L270 98" fill="none" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    {/* fins pointing out, line being adjusted */}
    <path d="M130 146 H304 M110 128 L130 146 L110 164 M324 128 L304 146 L324 164" fill="none" stroke="var(--art-c)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="304" cy="146" r="11" fill="var(--art-b)" {...INK} />
    <path d="M340 146 H360 M352 138 L360 146 L352 154" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {/* ruler */}
    <rect x="72" y="186" width="268" height="26" rx="6" fill="var(--art-paper)" {...INK} />
    {Array.from({ length: 19 }, (_, i) => (
      <line key={i} x1={86 + i * 13.3} y1="186" x2={86 + i * 13.3} y2={i % 2 ? 194 : 200} stroke="var(--art-ink)" strokeWidth="2" />
    ))}
  </svg>
);

/** Stroop: a word whose ink matches its meaning, and one whose ink clashes with it. */
const Stroop: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {[
      { y: 46, ink: "a", says: "a" },
      { y: 132, ink: "b", says: "c" },
    ].map(({ y, ink, says }) => (
      <g key={y}>
        <rect x="48" y={y} width="196" height="62" rx="14" fill="var(--art-paper)" {...INK} />
        {[66, 102, 138, 174].map((x, i) => (
          <rect key={x} x={x} y={y + 18} width={i === 3 ? 48 : 28} height="26" rx="6" fill={`var(--art-${ink})`} />
        ))}
        <line x1="250" y1={y + 31} x2="270" y2={y + 31} stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
        <circle cx="292" cy={y + 31} r="19" fill={`var(--art-${says})`} {...INK} />
      </g>
    ))}
    {/* match and clash */}
    <path d="M326 78 L336 88 L354 66" fill="none" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M344 142 L328 168 L342 168 L332 192 L356 160 L342 160 L352 142 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** One small scene for the change-blindness cover: a house, a tree and, optionally, the sun. */
function Scene({ x, sun }: { x: number; sun: boolean }) {
  return (
    <g>
      <rect x={x} y="56" width="124" height="96" rx="10" fill="var(--art-paper)" {...INK} />
      <line x1={x + 10} y1="134" x2={x + 114} y2="134" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
      <rect x={x + 22} y="100" width="40" height="34" rx="3" fill="var(--art-a)" {...INK} />
      <path d={`M${x + 16} 102 L${x + 42} 80 L${x + 68} 102 Z`} fill="var(--art-c)" {...INK} />
      <line x1={x + 92} y1="134" x2={x + 92} y2="114" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
      <circle cx={x + 92} cy="106" r="13" fill="var(--art-soft)" {...INK} />
      {sun && <circle cx={x + 98} cy="74" r="9" fill="var(--art-b)" {...INK} />}
    </g>
  );
}

/** Change blindness: a scene, a blank flash, then the same scene with the sun gone. */
const ChangeBlindness: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <Scene x={30} sun />
    <rect x="174" y="56" width="52" height="96" rx="10" fill="var(--art-paper)" {...INK} />
    <Scene x={246} sun={false} />
    {/* searching */}
    <line x1="210" y1="200" x2="226" y2="216" stroke="var(--art-ink)" strokeWidth="8" strokeLinecap="round" />
    <circle cx="198" cy="188" r="16" fill="var(--art-paper)" {...INK} />
    <circle cx="198" cy="188" r="7" fill="var(--art-b)" />
  </svg>
);

/** Anchoring: an anchor on a rope dragging an estimate along a scale away from where it started. */
const Anchoring: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <line x1="48" y1="80" x2="352" y2="80" {...INK} />
    {Array.from({ length: 13 }, (_, i) => (
      <line key={i} x1={56 + i * 24} y1="74" x2={56 + i * 24} y2={i % 4 ? 80 : 88} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    ))}
    {/* where the estimate would have been, and where it went */}
    <path d="M140 40 L152 40 L146 70 Z" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinejoin="round" />
    <path d="M162 50 H214 M204 42 L214 50 L204 58" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M222 36 L246 36 L234 72 Z" fill="var(--art-b)" {...INK} />
    {/* rope */}
    <path d="M234 72 C236 104 290 92 296 124" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    {/* anchor */}
    <circle cx="298" cy="130" r="8" fill="none" stroke="var(--art-ink)" strokeWidth="4" />
    <path d="M298 138 V204 M280 150 H316 M264 176 Q270 208 298 206 Q326 208 332 176" fill="none" stroke="var(--art-ink)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M298 138 V204 M280 150 H316 M264 176 Q270 208 298 206 Q326 208 332 176" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Prisoner's dilemma: two players facing each other over a two-by-two grid of outcomes, round after round. */
const PrisonersDilemma: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <Person x={70} y={118} r={18} fill="var(--art-a)" />
    <Person x={330} y={118} r={18} fill="var(--art-c)" />
    {[
      [152, 96, "b"],
      [200, 96, "paper"],
      [152, 140, "paper"],
      [200, 140, "soft"],
    ].map(([x, y, k]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="48" height="44" rx="6" fill={`var(--art-${k})`} {...INK} />
    ))}
    {/* repeated rounds */}
    <path d="M160 80 Q200 40 240 80" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    <path d="M226 76 L240 80 L242 66" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    {/* each player's move */}
    <circle cx="122" cy="140" r="11" fill="var(--art-b)" {...INK} />
    <circle cx="278" cy="140" r="11" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** Labs header: a screen with a target, a stopwatch and a flask, the tools for testing yourself. */
export const LabsHeader: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <line x1="40" y1="206" x2="360" y2="206" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* screen */}
    <rect x="132" y="160" width="26" height="28" fill="var(--art-c)" {...INK} />
    <rect x="108" y="186" width="74" height="16" rx="7" fill="var(--art-c)" {...INK} />
    <rect x="62" y="52" width="166" height="112" rx="12" fill="var(--art-paper)" {...INK} />
    <rect x="76" y="66" width="138" height="84" rx="6" fill="var(--art-soft)" />
    <circle cx="145" cy="108" r="22" fill="var(--art-paper)" {...INK} />
    <circle cx="145" cy="108" r="10" fill="var(--art-b)" {...INK} />
    {/* stopwatch */}
    <rect x="282" y="34" width="18" height="14" rx="4" fill="var(--art-a)" {...INK} />
    <circle cx="291" cy="86" r="38" fill="var(--art-paper)" {...INK} />
    {[0, 90, 180, 270].map((a) => (
      <line key={a} x1="291" y1="54" x2="291" y2="60" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a} 291 86)`} />
    ))}
    <path d="M291 86 L312 70" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="291" cy="86" r="4" fill="var(--art-ink)" />
    {/* flask */}
    <path d="M300 142 V156 L274 198 Q272 204 278 204 H340 Q346 204 344 198 L318 156 V142" fill="var(--art-paper)" {...INK} />
    <path d="M285 180 H333 L343 198 Q345 202 340 202 H278 Q273 202 275 198 Z" fill="var(--art-a)" />
    <line x1="296" y1="142" x2="322" y2="142" {...INK} />
    <circle cx="304" cy="190" r="4" fill="var(--art-paper)" />
    <circle cx="318" cy="186" r="3" fill="var(--art-paper)" />
  </svg>
);

/** Cover illustration for each lab, keyed by lab id from src/lib/labs.ts. */
export const labCovers: Record<string, Art> = {
  "retrieval-practice": RetrievalPractice,
  "learning-styles-check": LearningStyles,
  "review-schedule-builder": ReviewSchedule,
  "fish-for-significance": FishForSignificance,
  "preregistration-writer": Preregistration,
  "reaction-time": ReactionTime,
  "digit-span": DigitSpan,
  "muller-lyer": MullerLyer,
  stroop: Stroop,
  "change-blindness": ChangeBlindness,
  anchoring: Anchoring,
  "prisoners-dilemma": PrisonersDilemma,
};

export function getLabCover(id: string): Art | null {
  return labCovers[id] ?? null;
}
