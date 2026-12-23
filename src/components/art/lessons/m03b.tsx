import { BANNER, INK, type Art } from "../kit";

/** Path for a simple gear with square teeth, centred on (cx, cy). */
function gearPath(cx: number, cy: number, r: number, teeth: number): string {
  const step = (Math.PI * 2) / teeth;
  const inner = r * 0.78;
  const pt = (rad: number, a: number) => `${(cx + rad * Math.cos(a)).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`;
  const parts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    parts.push(pt(inner, a), pt(r, a + step * 0.15), pt(r, a + step * 0.45), pt(inner, a + step * 0.6));
  }
  return `M${parts.join(" L")} Z`;
}

/** A small side-on bird facing right, used for category membership. */
function Bird({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <g>
      <line x1={x - 6 * s} y1={y + 20 * s} x2={x - 9 * s} y2={y + 40 * s} {...INK} />
      <line x1={x + 8 * s} y1={y + 20 * s} x2={x + 8 * s} y2={y + 40 * s} {...INK} />
      <path d={`M${x - 28 * s} ${y - 4 * s} L${x - 56 * s} ${y - 16 * s} L${x - 50 * s} ${y + 8 * s} Z`} fill={fill} {...INK} />
      <ellipse cx={x} cy={y} rx={34 * s} ry={24 * s} fill={fill} {...INK} />
      <path d={`M${x + 42 * s} ${y - 26 * s} L${x + 60 * s} ${y - 19 * s} L${x + 42 * s} ${y - 12 * s} Z`} fill="var(--art-b)" {...INK} />
      <circle cx={x + 30 * s} cy={y - 20 * s} r={15 * s} fill={fill} {...INK} />
      <path d={`M${x - 18 * s} ${y - 4 * s} Q${x} ${y + 16 * s} ${x + 16 * s} ${y - 2 * s}`} fill="none" {...INK} />
      <circle cx={x + 34 * s} cy={y - 23 * s} r={2.6} fill="var(--art-ink)" />
    </g>
  );
}

/** Understanding language: a continuous sound wave is cut into word pieces, which build a sentence tree up to one meaning. */
const HowLanguageIsUnderstood: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* speaker */}
    <rect x="42" y="146" width="56" height="90" rx="28" fill="var(--art-a)" {...INK} />
    <circle cx="70" cy="116" r="22" fill="var(--art-soft)" {...INK} />
    {/* the unbroken stream of sound, with boundaries the listener supplies */}
    <path
      d="M108 150 C123 118 138 118 153 150 S183 182 198 150 S228 118 243 150 S273 182 288 150 S318 118 333 150"
      fill="none"
      stroke="var(--art-c)"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {[198, 288].map((x) => (
      <line key={x} x1={x} y1="104" x2={x} y2="196" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    ))}
    {/* the sentence tree */}
    {[
      [402, 449],
      [496, 449],
      [586, 633],
      [680, 633],
    ].map(([x, top]) => (
      <line key={x} x1={x} y1="160" x2={top} y2="112" {...INK} />
    ))}
    <line x1="449" y1="112" x2="541" y2="70" {...INK} />
    <line x1="633" y1="112" x2="541" y2="70" {...INK} />
    {[449, 633].map((x) => (
      <circle key={x} cx={x} cy="112" r="8" fill="var(--art-paper)" {...INK} />
    ))}
    <circle cx="541" cy="64" r="18" fill="var(--art-b)" {...INK} />
    {/* word pieces */}
    {[
      [370, 64, "var(--art-paper)"],
      [448, 96, "var(--art-b)"],
      [558, 56, "var(--art-paper)"],
      [628, 104, "var(--art-a)"],
    ].map(([x, w, fill]) => (
      <g key={x}>
        <rect x={x} y="160" width={w} height="44" rx="10" fill={fill as string} {...INK} />
        <line x1={(x as number) + 16} y1="182" x2={(x as number) + (w as number) - 16} y2="182" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);

/** Children learning language: sounds from an adult drift down, grow into blocks, and a small child stacks them into a structure. */
const HowChildrenLearnLanguage: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="90" y1="236" x2="720" y2="236" {...INK} />
    {/* adult speaking */}
    <rect x="610" y="110" width="76" height="126" rx="38" fill="var(--art-c)" {...INK} />
    <circle cx="648" cy="78" r="28" fill="var(--art-soft)" {...INK} />
    {/* a stream of sounds that becomes blocks */}
    {[
      [596, 70, 10],
      [556, 56, 12],
      [512, 50, 14],
      [466, 52, 16],
      [420, 62, 18],
      [378, 80, 20],
    ].map(([x, y, s], i) => (
      <rect
        key={x}
        x={x - s / 2}
        y={y - s / 2}
        width={s}
        height={s}
        rx={s / 4}
        fill={i % 2 ? "var(--art-b)" : "var(--art-a)"}
        transform={`rotate(${i * 12 - 30} ${x} ${y})`}
        {...INK}
      />
    ))}
    {/* the child */}
    <rect x="228" y="178" width="52" height="58" rx="26" fill="var(--art-b)" {...INK} />
    <circle cx="254" cy="156" r="20" fill="var(--art-soft)" {...INK} />
    {/* the growing structure */}
    <rect x="304" y="196" width="50" height="40" rx="6" fill="var(--art-a)" {...INK} />
    <rect x="358" y="196" width="50" height="40" rx="6" fill="var(--art-paper)" {...INK} />
    <rect x="331" y="152" width="50" height="40" rx="6" fill="var(--art-c)" {...INK} />
    <rect x="344" y="120" width="24" height="28" rx="5" fill="var(--art-b)" {...INK} />
    {/* loose blocks still to place */}
    <rect x="132" y="210" width="34" height="26" rx="5" fill="var(--art-paper)" transform="rotate(-10 149 223)" {...INK} />
    <rect x="176" y="214" width="26" height="22" rx="5" fill="var(--art-a)" transform="rotate(14 189 225)" {...INK} />
  </svg>
);

/** Language and thought: the same row of blue shades, divided by one speaker's single word and by another's two words. */
const DoesLanguageShapeThought: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* two speakers, each matched to the brackets in their colour */}
    <rect x="68" y="146" width="56" height="90" rx="28" fill="var(--art-a)" {...INK} />
    <circle cx="96" cy="116" r="22" fill="var(--art-soft)" {...INK} />
    <rect x="676" y="146" width="56" height="90" rx="28" fill="var(--art-b)" {...INK} />
    <circle cx="704" cy="116" r="22" fill="var(--art-soft)" {...INK} />
    {/* one word for the whole range */}
    <path d="M194 144 Q194 128 210 128 L590 128 Q606 128 606 144" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    {/* two words for the same range */}
    {[
      [194, 366],
      [374, 606],
    ].map(([a, b]) => (
      <path key={a} d={`M${a} 100 Q${a} 84 ${a + 16} 84 L${b - 16} 84 Q${b} 84 ${b} 100`} fill="none" stroke="var(--art-b)" strokeWidth="6" strokeLinecap="round" />
    ))}
    {/* the swatches, light to dark */}
    {[16, 30, 44, 58, 72, 86, 100].map((p, i) => (
      <rect
        key={p}
        x={194 + i * 60}
        y="156"
        width="52"
        height="68"
        rx="10"
        fill={`color-mix(in oklab, var(--art-c) ${p}%, var(--art-paper))`}
        {...INK}
      />
    ))}
  </svg>
);

/** Concepts and categories: rings of typicality, with a typical bird at the centre and a penguin out at the fuzzy edge. */
const ConceptsAndCategories: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <ellipse cx="400" cy="144" rx="300" ry="104" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="3 12" strokeLinecap="round" />
    <ellipse cx="400" cy="144" rx="196" ry="70" fill="none" stroke="var(--art-line)" strokeWidth="3" />
    <ellipse cx="400" cy="144" rx="96" ry="40" fill="var(--art-soft)" />
    {/* the prototype */}
    <Bird x={392} y={140} s={1} fill="var(--art-b)" />
    {/* a less typical member */}
    <Bird x={236} y={112} s={0.72} fill="var(--art-a)" />
    {/* a penguin straddling the edge */}
    <g transform="translate(690 150)">
      <ellipse cx="0" cy="0" rx="26" ry="40" fill="var(--art-c)" {...INK} />
      <ellipse cx="4" cy="8" rx="14" ry="26" fill="var(--art-paper)" />
      <circle cx="0" cy="-44" r="18" fill="var(--art-c)" {...INK} />
      <path d="M14 -48 L28 -42 L14 -37 Z" fill="var(--art-b)" {...INK} />
      <circle cx="6" cy="-48" r="2.6" fill="var(--art-ink)" />
      <path d="M-24 -6 Q-36 10 -28 26" fill="none" {...INK} />
      <path d="M-12 40 L-20 50 L-2 50 Z M10 40 L4 50 L22 50 Z" fill="var(--art-b)" {...INK} />
    </g>
  </svg>
);

/** Reasoning: four cards on a table, with the two that can break the rule being turned over. */
const ReasoningAndRationality: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="96" y="212" width="608" height="30" rx="10" fill="var(--art-soft)" {...INK} />
    {/* first card, lifting */}
    <g transform="rotate(-8 190 140)">
      <rect x="140" y="72" width="100" height="136" rx="12" fill="var(--art-paper)" {...INK} />
      <circle cx="190" cy="140" r="22" fill="var(--art-a)" {...INK} />
    </g>
    {/* the two cards that do not matter */}
    <rect x="290" y="80" width="100" height="136" rx="12" fill="var(--art-paper)" {...INK} />
    <rect x="320" y="128" width="40" height="40" rx="6" fill="var(--art-c)" {...INK} />
    <rect x="430" y="80" width="100" height="136" rx="12" fill="var(--art-paper)" {...INK} />
    {[462, 498].map((x) => (
      <circle key={x} cx={x} cy="148" r="11" fill="var(--art-b)" {...INK} />
    ))}
    {/* last card, mid flip */}
    <rect x="594" y="80" width="56" height="136" rx="10" fill="var(--art-c)" {...INK} />
    <rect x="606" y="94" width="32" height="108" rx="6" fill="none" stroke="var(--art-paper)" strokeWidth="3" />
    {/* turn-over arrows */}
    {[
      [156, 220, 50],
      [586, 658, 56],
    ].map(([a, b, y]) => (
      <g key={a}>
        <path d={`M${a} ${y + 10} Q${(a + b) / 2} ${y - 24} ${b} ${y + 4}`} fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
        <path d={`M${b - 12} ${y - 4} L${b} ${y + 4} L${b - 13} ${y + 10}`} fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ))}
  </svg>
);

/** Problem solving and insight: the two-string problem, solved by swinging the pliers as a pendulum, with a light bulb of sudden insight. */
const ProblemSolvingAndInsight: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="120" y="32" width="560" height="14" rx="5" fill="var(--art-soft)" {...INK} />
    {/* the string the person holds */}
    <line x1="330" y1="46" x2="330" y2="176" {...INK} />
    {/* the person reaching */}
    <rect x="236" y="158" width="58" height="84" rx="29" fill="var(--art-a)" {...INK} />
    <circle cx="265" cy="128" r="22" fill="var(--art-soft)" {...INK} />
    <line x1="288" y1="176" x2="330" y2="170" {...INK} />
    {/* swing path of the second string */}
    <path d="M600 200 A170 170 0 0 1 460 200" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    <line x1="530" y1="46" x2="468" y2="186" {...INK} />
    {/* the pliers tied on as a weight */}
    <g transform="translate(468 192) rotate(24)">
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 4} 0 L${d * 20} 52`} fill="none" stroke="var(--art-ink)" strokeWidth="14" strokeLinecap="round" />
          <path d={`M${d * 4} 0 L${d * 20} 52`} fill="none" stroke="var(--art-b)" strokeWidth="8" strokeLinecap="round" />
          <path d={`M${d * 2} -4 L${-d * 6} -24`} fill="none" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="0" cy="-2" r="9" fill="var(--art-c)" {...INK} />
    </g>
    {/* insight */}
    <g transform="translate(166 92)">
      {[-90, -40, -140, 10, -190].map((a) => (
        <line
          key={a}
          x1={Math.cos((a * Math.PI) / 180) * 34}
          y1={Math.sin((a * Math.PI) / 180) * 34}
          x2={Math.cos((a * Math.PI) / 180) * 46}
          y2={Math.sin((a * Math.PI) / 180) * 46}
          stroke="var(--art-b)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      <circle cx="0" cy="0" r="24" fill="var(--art-b)" {...INK} />
      <rect x="-10" y="22" width="20" height="16" rx="4" fill="var(--art-paper)" {...INK} />
    </g>
  </svg>
);

/** Expertise: a game board whose pieces an expert sees as a few meaningful chunks, held in a thought bubble. */
const ExpertiseAndDeliberatePractice: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the board */}
    {Array.from({ length: 25 }, (_, i) => (
      <rect
        key={i}
        x={140 + (i % 5) * 40}
        y={40 + Math.floor(i / 5) * 40}
        width="40"
        height="40"
        fill={((i % 5) + Math.floor(i / 5)) % 2 ? "var(--art-soft)" : "var(--art-paper)"}
      />
    ))}
    <rect x="140" y="40" width="200" height="200" rx="4" fill="none" {...INK} />
    {/* chunks drawn around groups of pieces */}
    <rect x="146" y="46" width="108" height="68" rx="16" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="8 7" />
    <rect x="226" y="166" width="108" height="68" rx="16" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeDasharray="8 7" />
    {[
      [160, 60, "var(--art-b)"],
      [200, 60, "var(--art-b)"],
      [200, 100, "var(--art-b)"],
      [280, 180, "var(--art-c)"],
      [320, 180, "var(--art-c)"],
      [240, 220, "var(--art-c)"],
    ].map(([x, y, fill]) => (
      <g key={`${x}-${y}`}>
        <path d={`M${(x as number) - 11} ${(y as number) + 14} L${(x as number) - 6} ${(y as number) - 2} L${(x as number) + 6} ${(y as number) - 2} L${(x as number) + 11} ${(y as number) + 14} Z`} fill={fill as string} {...INK} />
        <circle cx={x} cy={(y as number) - 8} r="7" fill={fill as string} {...INK} />
      </g>
    ))}
    {/* the expert */}
    <rect x="590" y="172" width="64" height="70" rx="32" fill="var(--art-a)" {...INK} />
    <circle cx="622" cy="140" r="26" fill="var(--art-soft)" {...INK} />
    <circle cx="572" cy="112" r="6" fill="var(--art-paper)" {...INK} />
    <circle cx="552" cy="98" r="9" fill="var(--art-paper)" {...INK} />
    <rect x="404" y="40" width="148" height="66" rx="33" fill="var(--art-paper)" {...INK} />
    {/* two chunks in mind */}
    <rect x="426" y="56" width="46" height="34" rx="10" fill="var(--art-b)" {...INK} />
    <rect x="486" y="56" width="46" height="34" rx="10" fill="var(--art-c)" {...INK} />
  </svg>
);

/** Measuring intelligence: four different tests all linked by spokes to one shared general factor at the hub. */
const MeasuringIntelligence: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="400" cy="142" r="66" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
    {[
      [190, 80],
      [610, 80],
      [190, 204],
      [610, 204],
    ].map(([x, y]) => (
      <line key={`${x}-${y}`} x1="400" y1="142" x2={x} y2={y} stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" />
    ))}
    {[
      [190, 80],
      [610, 80],
      [190, 204],
      [610, 204],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x - 48} y={y - 34} width="96" height="68" rx="14" fill="var(--art-paper)" {...INK} />
    ))}
    {/* words: an open book */}
    <path d="M190 64 Q172 58 160 62 L160 98 Q172 94 190 100 Q208 94 220 98 L220 62 Q208 58 190 64 Z" fill="var(--art-soft)" {...INK} />
    <line x1="190" y1="64" x2="190" y2="100" {...INK} />
    {/* shapes */}
    <path d="M590 96 L606 66 L622 96 Z" fill="var(--art-b)" {...INK} />
    <circle cx="636" cy="84" r="12" fill="var(--art-c)" {...INK} />
    {/* memory: a grid with one remembered square */}
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={168 + (i % 2) * 24} y={182 + Math.floor(i / 2) * 24} width="20" height="20" rx="4" fill={i === 1 ? "var(--art-b)" : "var(--art-soft)"} {...INK} />
    ))}
    {/* speed: a stopwatch */}
    <circle cx="610" cy="208" r="20" fill="var(--art-soft)" {...INK} />
    <rect x="604" y="178" width="12" height="8" rx="2" fill="var(--art-c)" {...INK} />
    <line x1="610" y1="208" x2="620" y2="198" {...INK} />
    {/* the common factor */}
    <circle cx="400" cy="142" r="40" fill="var(--art-b)" {...INK} />
    <circle cx="400" cy="142" r="14" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** Origins of intelligence differences: the same mix of seeds in two pots, one with sun and one under cloud, so variation within each says nothing about the gap between them. */
const OriginsOfIntelligence: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* sun over the rich pot, cloud over the poor one */}
    <g transform="translate(108 68)">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1={Math.cos((a * Math.PI) / 180) * 32} y1={Math.sin((a * Math.PI) / 180) * 32} x2={Math.cos((a * Math.PI) / 180) * 42} y2={Math.sin((a * Math.PI) / 180) * 42} stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" />
      ))}
      <circle cx="0" cy="0" r="24" fill="var(--art-b)" {...INK} />
    </g>
    <path d="M626 96 Q626 72 650 72 Q660 50 686 56 Q710 52 716 76 Q736 80 732 96 Z" fill="var(--art-soft)" {...INK} />
    {/* plants: same relative spread in each pot */}
    {[
      [200, 120],
      [235, 96],
      [270, 140],
      [305, 108],
      [500, 62],
      [535, 48],
      [570, 72],
      [605, 54],
    ].map(([x, h]) => (
      <g key={x}>
        <line x1={x} y1="184" x2={x} y2={184 - h} stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx={x + 10} cy={184 - h * 0.55} rx="11" ry="5" fill="var(--art-a)" transform={`rotate(-30 ${x + 10} ${184 - h * 0.55})`} {...INK} />
        <circle cx={x} cy={184 - h} r="8" fill="var(--art-b)" {...INK} />
      </g>
    ))}
    {[170, 470].map((x) => (
      <g key={x}>
        <path d={`M${x} 194 L${x + 160} 194 L${x + 146} 246 L${x + 14} 246 Z`} fill="var(--art-c)" {...INK} />
        <rect x={x - 8} y="180" width="176" height="18" rx="6" fill="var(--art-c)" {...INK} />
      </g>
    ))}
    {/* one shared bag of seed */}
    <path d="M372 246 L372 212 Q372 198 386 198 L414 198 Q428 198 428 212 L428 246 Z" fill="var(--art-paper)" {...INK} />
    <path d="M380 198 L390 184 L410 184 L420 198" fill="none" {...INK} />
    {[388, 400, 412].map((x) => (
      <circle key={x} cx={x} cy="226" r="4" fill="var(--art-b)" />
    ))}
  </svg>
);

/** Creativity: one ordinary brick, with branches to its unusual uses: a bridge for ants, red pigment, a doorstop. */
const Creativity: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the obvious use, faint */}
    {[0, 1, 2].map((row) =>
      [0, 1].map((col) => (
        <rect key={`${row}-${col}`} x={64 + col * 46 + (row % 2) * 23} y={176 + row * 22} width="42" height="18" rx="3" fill="var(--art-soft)" stroke="var(--art-line)" strokeWidth="3" />
      )),
    )}
    {/* branches outward */}
    {["M396 132 C450 120 470 82 522 78", "M396 144 C470 144 530 140 592 140", "M396 156 C450 170 480 214 560 218"].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
    ))}
    {/* the brick */}
    <rect x="236" y="114" width="156" height="60" rx="8" fill="var(--art-c)" {...INK} />
    {[268, 314, 360].map((x) => (
      <rect key={x} x={x - 12} y="134" width="24" height="20" rx="6" fill="var(--art-paper)" {...INK} />
    ))}
    {/* a bridge for ants over a puddle */}
    <ellipse cx="600" cy="86" rx="66" ry="16" fill="var(--art-soft)" {...INK} />
    <rect x="556" y="62" width="88" height="18" rx="4" fill="var(--art-c)" {...INK} />
    {[578, 598, 618].map((x) => (
      <circle key={x} cx={x} cy="55" r="4" fill="var(--art-ink)" />
    ))}
    {/* ground into pigment */}
    <path d="M604 132 L700 132 A48 32 0 0 1 604 132 Z" fill="var(--art-paper)" {...INK} />
    <ellipse cx="652" cy="132" rx="42" ry="7" fill="var(--art-b)" {...INK} />
    {/* propping a door */}
    <line x1="560" y1="244" x2="720" y2="244" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <rect x="616" y="188" width="52" height="56" rx="4" fill="var(--art-soft)" {...INK} />
    <path d="M668 188 L702 198 L702 244 L668 244 Z" fill="var(--art-a)" {...INK} />
    <rect x="700" y="228" width="30" height="16" rx="3" fill="var(--art-c)" {...INK} />
  </svg>
);

/** The unconscious: a duck gliding calmly on the surface while gears turn below, one of them only a ghost outline of a claim that did not hold. */
const WhatTheUnconsciousCanDo: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="0" y="130" width="800" height="150" fill="var(--art-soft)" />
    <path d="M0 130 Q25 122 50 130 T100 130 T150 130 T200 130 T250 130 T300 130 T350 130 T400 130 T450 130 T500 130 T550 130 T600 130 T650 130 T700 130 T750 130 T800 130" fill="none" stroke="var(--art-c)" strokeWidth="5" />
    {/* gears at work below awareness */}
    <path d={gearPath(220, 200, 42, 10)} fill="var(--art-a)" {...INK} />
    <circle cx="220" cy="200" r="11" fill="var(--art-paper)" {...INK} />
    <path d={gearPath(296, 222, 28, 8)} fill="var(--art-c)" {...INK} />
    <circle cx="296" cy="222" r="8" fill="var(--art-paper)" {...INK} />
    {/* a claimed power that did not replicate */}
    <path d={gearPath(600, 202, 44, 10)} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="4 8" strokeLinecap="round" />
    {/* paddling feet */}
    {[388, 418].map((x, i) => (
      <g key={x}>
        <line x1={x} y1="136" x2={x + (i ? 10 : -10)} y2="170" {...INK} />
        <path d={`M${x + (i ? 10 : -10)} 170 l-12 8 l24 0 Z`} fill="var(--art-b)" {...INK} />
      </g>
    ))}
    {/* the calm duck */}
    <path d="M352 108 L330 90 L346 122 Z" fill="var(--art-b)" {...INK} />
    <ellipse cx="402" cy="114" rx="58" ry="24" fill="var(--art-b)" {...INK} />
    <path d="M372 108 Q398 132 426 106" fill="var(--art-paper)" {...INK} />
    <circle cx="452" cy="80" r="20" fill="var(--art-b)" {...INK} />
    <path d="M470 76 L492 82 L470 90 Z" fill="var(--art-c)" {...INK} />
    <circle cx="458" cy="76" r="2.6" fill="var(--art-ink)" />
    {/* ripples */}
    {[316, 488].map((x) => (
      <path key={x} d={`M${x - 18} 122 Q${x} 114 ${x + 18} 122`} fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    ))}
  </svg>
);

/** Introspection: four identical items on a table; the shopper takes the rightmost and gives a glowing reason, while the real cause, position, runs unnoticed underneath. */
const IntrospectionAndItsLimits: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="96" y1="206" x2="560" y2="206" {...INK} />
    {/* the unnoticed cause: position */}
    <line x1="120" y1="230" x2="500" y2="230" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    <path d="M490 220 L504 230 L490 240" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {/* three identical items left behind */}
    {[120, 225, 330].map((x) => (
      <g key={x}>
        <rect x={x} y="156" width="90" height="50" rx="10" fill="var(--art-a)" {...INK} />
        <line x1={x + 14} y1="176" x2={x + 76} y2="176" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
      </g>
    ))}
    {/* where the chosen one sat */}
    <rect x="435" y="156" width="90" height="50" rx="10" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="3 8" strokeLinecap="round" />
    {/* the chosen one, lifted */}
    <g transform="rotate(-8 500 116)">
      <rect x="455" y="92" width="90" height="50" rx="10" fill="var(--art-a)" {...INK} />
      <line x1="469" y1="112" x2="531" y2="112" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    </g>
    {/* the shopper and the reason given */}
    <rect x="614" y="164" width="64" height="80" rx="32" fill="var(--art-c)" {...INK} />
    <circle cx="646" cy="136" r="24" fill="var(--art-soft)" {...INK} />
    <line x1="620" y1="186" x2="546" y2="128" {...INK} />
    <path d="M620 36 L732 36 Q748 36 748 52 L748 76 Q748 92 732 92 L676 92 L660 108 L660 92 L636 92 Q620 92 620 76 L620 52 Q620 36 636 36 Z" fill="var(--art-paper)" {...INK} />
    <path d="M684 46 L690 58 L703 60 L693 69 L696 82 L684 75 L672 82 L675 69 L665 60 L678 58 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** The science of consciousness: a person in a scanner imagines playing tennis, and a screen shows the matching region light up. */
const TheScienceOfConsciousness: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the scanner */}
    <circle cx="270" cy="142" r="102" fill="var(--art-soft)" {...INK} />
    <circle cx="270" cy="142" r="52" fill="var(--art-paper)" {...INK} />
    {/* bed and the person lying still */}
    <line x1="400" y1="176" x2="400" y2="240" {...INK} />
    <line x1="520" y1="176" x2="520" y2="240" {...INK} />
    <rect x="240" y="160" width="300" height="16" rx="6" fill="var(--art-paper)" {...INK} />
    <rect x="300" y="132" width="180" height="28" rx="14" fill="var(--art-a)" {...INK} />
    <circle cx="276" cy="140" r="18" fill="var(--art-soft)" {...INK} />
    {/* imagined tennis */}
    <circle cx="318" cy="104" r="5" fill="var(--art-paper)" {...INK} />
    <circle cx="336" cy="84" r="8" fill="var(--art-paper)" {...INK} />
    <ellipse cx="430" cy="66" rx="72" ry="40" fill="var(--art-paper)" {...INK} />
    <g transform="rotate(30 414 64)">
      <ellipse cx="414" cy="56" rx="14" ry="20" fill="var(--art-soft)" {...INK} />
      <line x1="414" y1="76" x2="414" y2="98" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    </g>
    <circle cx="460" cy="58" r="10" fill="var(--art-b)" {...INK} />
    {/* the screen reading activity */}
    <rect x="606" y="130" width="124" height="86" rx="10" fill="var(--art-paper)" {...INK} />
    <line x1="668" y1="216" x2="668" y2="238" {...INK} />
    <line x1="644" y1="240" x2="692" y2="240" {...INK} />
    <path d="M630 182 Q626 150 662 148 Q700 144 706 172 Q710 196 676 198 Q640 202 630 182 Z" fill="var(--art-soft)" {...INK} />
    <circle cx="668" cy="160" r="9" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Metacognition: a person thinking about a smaller self who is checking a gauge of how well they know something. */
const Metacognition: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the thinker */}
    <rect x="132" y="176" width="76" height="66" rx="34" fill="var(--art-a)" {...INK} />
    <circle cx="170" cy="144" r="30" fill="var(--art-soft)" {...INK} />
    <circle cx="222" cy="112" r="7" fill="var(--art-paper)" {...INK} />
    <circle cx="250" cy="94" r="11" fill="var(--art-paper)" {...INK} />
    {/* thinking about thinking */}
    <ellipse cx="470" cy="132" rx="196" ry="94" fill="var(--art-paper)" {...INK} />
    <rect x="374" y="158" width="48" height="52" rx="24" fill="var(--art-b)" {...INK} />
    <circle cx="398" cy="138" r="18" fill="var(--art-soft)" {...INK} />
    <circle cx="430" cy="114" r="5" fill="var(--art-wash)" {...INK} />
    <circle cx="448" cy="100" r="7" fill="var(--art-wash)" {...INK} />
    <ellipse cx="540" cy="96" rx="70" ry="42" fill="var(--art-wash)" {...INK} />
    {/* the feeling-of-knowing gauge */}
    <path d="M504 112 A36 36 0 0 1 576 112 Z" fill="var(--art-soft)" {...INK} />
    {[-150, -120, -90, -60, -30].map((a) => (
      <line key={a} x1={540 + Math.cos((a * Math.PI) / 180) * 28} y1={112 + Math.sin((a * Math.PI) / 180) * 28} x2={540 + Math.cos((a * Math.PI) / 180) * 34} y2={112 + Math.sin((a * Math.PI) / 180) * 34} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    ))}
    <line x1="540" y1="112" x2="556" y2="88" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="540" cy="112" r="5" fill="var(--art-ink)" />
  </svg>
);

/** Calibration and overconfidence: confidence plotted against accuracy sagging below the ideal line, beside a half-open zip that is harder to explain than it feels. */
const CalibrationAndOverconfidence: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the gap between feeling sure and being right */}
    <path d="M140 226 L410 66 L410 152 L350 164 L290 178 L230 196 Z" fill="var(--art-soft)" />
    <line x1="140" y1="226" x2="410" y2="66" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
    <path d="M120 44 L120 236 L440 236" fill="none" {...INK} />
    <path d="M170 212 L230 196 L290 178 L350 164 L410 152" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    {[
      [170, 212],
      [230, 196],
      [290, 178],
      [350, 164],
      [410, 152],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="9" fill="var(--art-a)" {...INK} />
    ))}
    {/* a zip, half open */}
    <path d="M590 140 L540 40 L574 40 L606 120 Z" fill="var(--art-c)" {...INK} />
    <path d="M638 140 L688 40 L654 40 L622 120 Z" fill="var(--art-c)" {...INK} />
    <rect x="574" y="140" width="80" height="102" rx="6" fill="var(--art-c)" {...INK} />
    {[156, 172, 188, 204, 220].map((y, i) => (
      <rect key={y} x={i % 2 ? 610 : 602} y={y} width="16" height="10" rx="3" fill="var(--art-paper)" {...INK} />
    ))}
    {[56, 80, 104].map((y, i) => (
      <g key={y}>
        <rect x={570 + i * 10} y={y} width="14" height="9" rx="3" fill="var(--art-paper)" transform={`rotate(-26 ${577 + i * 10} ${y + 4})`} {...INK} />
        <rect x={644 - i * 10} y={y} width="14" height="9" rx="3" fill="var(--art-paper)" transform={`rotate(26 ${651 - i * 10} ${y + 4})`} {...INK} />
      </g>
    ))}
    <rect x="592" y="118" width="44" height="36" rx="10" fill="var(--art-b)" {...INK} />
    <rect x="606" y="148" width="16" height="44" rx="8" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w6-l1-how-language-is-understood": HowLanguageIsUnderstood,
  "w6-l2-how-children-learn-language": HowChildrenLearnLanguage,
  "w6-l3-does-language-shape-thought": DoesLanguageShapeThought,
  "w7-l1-concepts-and-categories": ConceptsAndCategories,
  "w7-l2-reasoning-and-rationality": ReasoningAndRationality,
  "w7-l3-problem-solving-and-insight": ProblemSolvingAndInsight,
  "w8-l1-expertise-and-deliberate-practice": ExpertiseAndDeliberatePractice,
  "w8-l2-measuring-intelligence": MeasuringIntelligence,
  "w8-l3-origins-and-controversies-of-intelligence": OriginsOfIntelligence,
  "w9-l1-creativity": Creativity,
  "w9-l2-what-the-unconscious-can-and-cannot-do": WhatTheUnconsciousCanDo,
  "w9-l3-introspection-and-its-limits": IntrospectionAndItsLimits,
  "w10-l1-the-science-of-consciousness": TheScienceOfConsciousness,
  "w10-l2-metacognition": Metacognition,
  "w10-l3-calibration-overconfidence-and-dunning-kruger": CalibrationAndOverconfidence,
};
