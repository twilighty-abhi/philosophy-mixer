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

/** Memory and learning: index cards filed into a box, one arriving and one fading away. */
const MemoryLearning: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <line x1="56" y1="204" x2="344" y2="204" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* cards standing in the box */}
    <rect x="172" y="66" width="42" height="56" rx="5" fill="var(--art-paper)" transform="rotate(-7 193 94)" {...INK} />
    <rect x="204" y="58" width="42" height="62" rx="5" fill="var(--art-b)" transform="rotate(6 225 89)" {...INK} />
    <rect x="232" y="74" width="34" height="46" rx="5" fill="var(--art-c)" transform="rotate(14 249 97)" {...INK} />
    {/* the box */}
    <rect x="156" y="104" width="124" height="100" rx="12" fill="var(--art-soft)" {...INK} />
    <rect x="198" y="140" width="40" height="16" rx="5" fill="var(--art-paper)" {...INK} />
    {/* a new card flying in */}
    <g transform="rotate(-12 98 104)">
      <rect x="74" y="86" width="48" height="36" rx="5" fill="var(--art-a)" {...INK} />
      <line x1="84" y1="100" x2="110" y2="100" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    </g>
    {[110, 124].map((y, i) => (
      <line key={y} x1={40 + i * 8} y1={y} x2={62 + i * 4} y2={y - 4} stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* a card fading away */}
    <rect
      x="298"
      y="54"
      width="44"
      height="34"
      rx="5"
      fill="none"
      stroke="var(--art-line)"
      strokeWidth="3"
      strokeDasharray="6 6"
      transform="rotate(14 320 71)"
    />
    {[
      [292, 104, 4],
      [284, 118, 3],
    ].map(([cx, cy, r]) => (
      <circle key={cx} cx={cx} cy={cy} r={r} fill="var(--art-line)" />
    ))}
  </svg>
);

/** Attention and perception: an eye whose beam of attention lights one shape and leaves the rest dim. */
const AttentionPerception: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <path d="M136 120 L344 58 L344 182 Z" fill="var(--art-soft)" />
    {/* unattended shapes */}
    <rect x="176" y="38" width="26" height="26" rx="5" fill="none" stroke="var(--art-line)" strokeWidth="3" />
    <circle cx="256" cy="40" r="11" fill="none" stroke="var(--art-line)" strokeWidth="3" />
    <path d="M200 206 L216 180 L232 206 Z" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinejoin="round" />
    <rect x="292" y="194" width="22" height="22" rx="5" fill="none" stroke="var(--art-line)" strokeWidth="3" transform="rotate(12 303 205)" />
    {/* the attended shape */}
    <circle cx="292" cy="120" r="26" fill="var(--art-b)" {...INK} />
    <circle cx="284" cy="112" r="6" fill="var(--art-paper)" />
    {/* the eye */}
    <path d="M40 120 Q90 66 140 120 Q90 174 40 120 Z" fill="var(--art-paper)" {...INK} />
    <circle cx="94" cy="120" r="22" fill="var(--art-a)" {...INK} />
    <circle cx="96" cy="120" r="9" fill="var(--art-ink)" />
    <circle cx="102" cy="113" r="4" fill="var(--art-paper)" />
  </svg>
);

/** Thinking and language: a speaker's bubble and a puzzle piece dropping into the gap it fits. */
const ThinkingLanguage: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {/* speaker */}
    <path d="M84 134 L74 160 L104 134 Z" fill="var(--art-paper)" {...INK} />
    <rect x="44" y="54" width="128" height="84" rx="20" fill="var(--art-paper)" {...INK} />
    {[
      [64, 140, 82],
      [64, 120, 98],
      [64, 100, 118],
    ].map(([x1, x2, y]) => (
      <line key={y} x1={x1} y1={y} x2={x2} y2={y} stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" />
    ))}
    <Person x={78} y={176} r={13} fill="var(--art-c)" />
    {/* puzzle board with one gap */}
    <rect x="206" y="104" width="54" height="54" rx="6" fill="var(--art-a)" {...INK} />
    <rect x="206" y="158" width="54" height="54" rx="6" fill="var(--art-c)" {...INK} />
    <rect x="260" y="158" width="54" height="54" rx="6" fill="var(--art-soft)" {...INK} />
    <rect x="262" y="106" width="50" height="50" rx="6" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" />
    {/* the piece that fits */}
    <g transform="translate(296 32) rotate(16 27 27)">
      <circle cx="27" cy="56" r="9" fill="var(--art-b)" {...INK} />
      <rect x="0" y="0" width="54" height="54" rx="6" fill="var(--art-b)" {...INK} />
    </g>
    <path d="M300 96 Q292 100 290 108" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
  </svg>
);

/** Brain and body: a neuron passing a signal, with the moon for sleep and a strand of DNA. */
const BrainBody: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {/* dendrites and axon */}
    {[
      "M152 104 L124 86 L110 62",
      "M124 86 L98 88",
      "M150 136 L122 152 L112 178",
      "M122 152 L96 150",
      "M168 94 L164 64",
      "M196 122 C232 128 262 150 300 146",
      "M300 146 L322 128",
      "M300 146 L328 152",
      "M300 146 L314 172",
    ].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    ))}
    {[
      [322, 128],
      [328, 152],
      [314, 172],
    ].map(([cx, cy]) => (
      <circle key={cx} cx={cx} cy={cy} r="7" fill="var(--art-b)" {...INK} />
    ))}
    {/* signal pulse along the axon */}
    <circle cx="246" cy="138" r="8" fill="var(--art-paper)" {...INK} />
    {/* cell body */}
    <circle cx="172" cy="118" r="28" fill="var(--art-a)" {...INK} />
    <circle cx="172" cy="118" r="10" fill="var(--art-paper)" {...INK} />
    {/* moon */}
    <path d="M329.7 40 A22 22 0 1 0 350.8 69.1 A18 18 0 0 1 329.7 40 Z" fill="var(--art-b)" {...INK} />
    <circle cx="296" cy="48" r="3" fill="var(--art-b)" />
    <circle cx="360" cy="94" r="3" fill="var(--art-b)" />
    {/* DNA */}
    <path d="M60 204 Q76 188 92 204 T124 204 T156 204 T188 204" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    <path d="M60 204 Q76 220 92 204 T124 204 T156 204 T188 204" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    {[68, 84, 100, 116, 132, 148, 164, 180].map((x) => (
      <line key={x} x1={x} y1="199" x2={x} y2="209" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    ))}
  </svg>
);

/** Judgment and probability: a jar of mixed marbles, a pair of dice and a question of how likely. */
const JudgmentProbability: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {/* jar */}
    <rect x="66" y="78" width="116" height="130" rx="24" fill="var(--art-paper)" {...INK} />
    <rect x="90" y="58" width="68" height="24" rx="7" fill="var(--art-soft)" {...INK} />
    {[
      [96, 182, "a"],
      [124, 186, "a"],
      [152, 180, "c"],
      [108, 158, "a"],
      [136, 158, "a"],
      [162, 154, "b"],
      [94, 134, "c"],
      [122, 132, "a"],
      [150, 132, "a"],
    ].map(([cx, cy, k]) => (
      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="12" fill={`var(--art-${k})`} {...INK} />
    ))}
    {/* dice */}
    <g transform="translate(226 126) rotate(-10 27 27)">
      <rect width="54" height="54" rx="10" fill="var(--art-paper)" {...INK} />
      {[14, 27, 40].map((p) => (
        <circle key={p} cx={p} cy={p} r="4.5" fill="var(--art-ink)" />
      ))}
    </g>
    <g transform="translate(298 148) rotate(14 24 24)">
      <rect width="48" height="48" rx="9" fill="var(--art-c)" {...INK} />
      {[13, 35].map((p) => (
        <circle key={p} cx={p} cy={p} r="4.5" fill="var(--art-paper)" />
      ))}
    </g>
    {/* how likely? */}
    <path d="M282 60 Q282 40 302 40 Q322 40 322 58 Q322 72 304 78 L304 90" fill="none" stroke="var(--art-b)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="304" cy="108" r="5.5" fill="var(--art-b)" />
  </svg>
);

/** Decisions and choices: a path that forks at a signpost, one way to a gift, the other to a flag. */
const DecisionChoice: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <path d="M200 240 L200 146" stroke="var(--art-soft)" strokeWidth="40" strokeLinecap="round" />
    <path d="M200 146 Q170 104 108 82" fill="none" stroke="var(--art-soft)" strokeWidth="28" strokeLinecap="round" />
    <path d="M200 146 Q230 104 292 82" fill="none" stroke="var(--art-soft)" strokeWidth="28" strokeLinecap="round" />
    {/* gift at the end of the left path */}
    <rect x="74" y="50" width="48" height="40" rx="6" fill="var(--art-c)" {...INK} />
    <line x1="98" y1="50" x2="98" y2="90" stroke="var(--art-paper)" strokeWidth="5" />
    <path d="M98 50 Q86 32 80 44 Q84 50 98 50 Q110 32 116 44 Q112 50 98 50" fill="var(--art-b)" {...INK} />
    {/* flag at the end of the right path */}
    <line x1="300" y1="92" x2="300" y2="36" {...INK} />
    <path d="M300 36 L336 46 L300 58 Z" fill="var(--art-b)" {...INK} />
    {/* signpost */}
    <line x1="200" y1="184" x2="200" y2="98" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <path d="M196 104 L150 104 L138 117 L150 130 L196 130 Z" fill="var(--art-a)" {...INK} />
    <path d="M204 136 L250 136 L262 149 L250 162 L204 162 Z" fill="var(--art-paper)" {...INK} />
    <Person x={132} y={168} r={12} fill="var(--art-a)" />
  </svg>
);

/** Self-knowledge: a small figure facing a mirror that shows a bigger version of them. */
const SelfKnowledge: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {/* mirror stand */}
    <line x1="262" y1="204" x2="262" y2="214" {...INK} />
    <line x1="226" y1="214" x2="298" y2="214" {...INK} />
    {/* mirror */}
    <ellipse cx="262" cy="118" rx="64" ry="88" fill="var(--art-c)" {...INK} />
    <ellipse cx="262" cy="118" rx="50" ry="74" fill="var(--art-soft)" {...INK} />
    {/* the flattering reflection */}
    <path d="M232 168 Q232 126 262 126 Q292 126 292 168 Z" fill="var(--art-b)" {...INK} />
    <circle cx="262" cy="100" r="20" fill="var(--art-b)" {...INK} />
    <line x1="232" y1="62" x2="244" y2="50" stroke="var(--art-paper)" strokeWidth="5" strokeLinecap="round" />
    <line x1="226" y1="80" x2="250" y2="56" stroke="var(--art-paper)" strokeWidth="5" strokeLinecap="round" />
    {/* the real, smaller figure */}
    <Person x={118} y={142} r={14} fill="var(--art-a)" />
    <line x1="80" y1="214" x2="160" y2="214" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** Emotion and motivation: a mountain path climbing to a flag, with a heart and a habit loop. */
const EmotionMotivation: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <path d="M36 212 L170 62 L304 212 Z" fill="var(--art-soft)" {...INK} />
    <path d="M140 96 L170 62 L200 96 L184 90 L170 100 L156 90 Z" fill="var(--art-paper)" {...INK} />
    <path d="M104 208 L150 178 L118 152 L158 124 L166 104" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeDasharray="1 10" strokeLinecap="round" strokeLinejoin="round" />
    {/* flag on the summit */}
    <line x1="170" y1="62" x2="170" y2="30" {...INK} />
    <path d="M170 30 L198 39 L170 48 Z" fill="var(--art-b)" {...INK} />
    {/* heart */}
    <path d="M318 98 C288 78 288 50 306 48 C314 47 318 54 318 58 C318 54 322 47 330 48 C348 50 348 78 318 98 Z" fill="var(--art-a)" {...INK} />
    {/* habit loop */}
    <path d="M300 172 A22 22 0 1 1 316 192" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" />
    <path d="M304 186 L316 192 L312 178" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** How we see others: two people, each picturing the other as a simpler shape than they are. */
const SocialPerception: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {/* thought bubbles */}
    <circle cx="128" cy="124" r="5" fill="var(--art-paper)" {...INK} />
    <circle cx="140" cy="104" r="8" fill="var(--art-paper)" {...INK} />
    <circle cx="160" cy="64" r="34" fill="var(--art-paper)" {...INK} />
    <circle cx="272" cy="124" r="5" fill="var(--art-paper)" {...INK} />
    <circle cx="260" cy="104" r="8" fill="var(--art-paper)" {...INK} />
    <circle cx="240" cy="64" r="34" fill="var(--art-paper)" {...INK} />
    {/* each sees the other as a plain block */}
    <rect x="148" y="54" width="24" height="26" rx="3" fill="var(--art-c)" {...INK} />
    <circle cx="160" cy="44" r="7" fill="var(--art-c)" {...INK} />
    <path d="M228 80 L240 54 L252 80 Z" fill="var(--art-a)" {...INK} />
    <circle cx="240" cy="44" r="7" fill="var(--art-a)" {...INK} />
    {/* the two people */}
    <Person x={100} y={150} r={18} fill="var(--art-a)" />
    <Person x={300} y={150} r={18} fill="var(--art-c)" />
  </svg>
);

/** Social influence and groups: a row of matching people and one who stands out, before a board of lines. */
const SocialInfluence: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {/* the line-judging board */}
    <rect x="130" y="30" width="140" height="74" rx="8" fill="var(--art-paper)" {...INK} />
    <line x1="152" y1="52" x2="152" y2="90" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    <line x1="176" y1="44" x2="176" y2="92" stroke="var(--art-line)" strokeWidth="3" />
    {[
      [204, 64],
      [228, 52],
      [252, 42],
    ].map(([x, y]) => (
      <line key={x} x1={x} y1={y} x2={x} y2="90" stroke="var(--art-b)" strokeWidth="6" strokeLinecap="round" />
    ))}
    {/* the group */}
    {[80, 140, 200, 260].map((x) => (
      <Person key={x} x={x} y={150} r={15} fill="var(--art-soft)" />
    ))}
    <Person x={320} y={150} r={15} fill="var(--art-b)" />
  </svg>
);

/** Persuasion and manipulation: a megaphone sending waves at a person who holds up a shield. */
const PersuasionManipulation: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <g transform="rotate(-10 110 120)">
      <rect x="96" y="134" width="16" height="32" rx="5" fill="var(--art-c)" {...INK} />
      <rect x="60" y="106" width="24" height="28" rx="6" fill="var(--art-c)" {...INK} />
      <path d="M82 104 L150 76 L150 164 L82 136 Z" fill="var(--art-a)" {...INK} />
      <ellipse cx="150" cy="120" rx="11" ry="44" fill="var(--art-b)" {...INK} />
    </g>
    {/* sound waves */}
    {[
      "M184 92 Q196 120 186 148",
      "M204 80 Q220 118 208 158",
      "M224 70 Q244 118 230 168",
    ].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    ))}
    {/* person with a shield */}
    <Person x={322} y={104} r={18} fill="var(--art-c)" />
    <path d="M250 104 Q266 102 278 94 Q290 102 306 104 L306 142 Q306 174 278 190 Q250 174 250 142 Z" fill="var(--art-paper)" {...INK} />
    <path d="M262 116 Q272 114 278 108 Q284 114 294 116 L294 142 Q294 164 278 174 Q262 164 262 142 Z" fill="var(--art-b)" />
    {/* deflected waves */}
    <path d="M246 84 L238 70 M244 172 L234 184" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Development and personality: three people growing taller as they climb three steps. */
const DevelopmentPersonality: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <rect x="60" y="178" width="92" height="38" rx="6" fill="var(--art-soft)" {...INK} />
    <rect x="152" y="150" width="92" height="66" rx="6" fill="var(--art-soft)" {...INK} />
    <rect x="244" y="120" width="96" height="96" rx="6" fill="var(--art-soft)" {...INK} />
    <Person x={106} y={146} r={9} fill="var(--art-b)" />
    <Person x={198} y={106} r={12} fill="var(--art-a)" />
    <Person x={292} y={64} r={15} fill="var(--art-c)" />
    {/* a sprout on the first step */}
    <path d="M78 178 L78 160" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" />
    <path d="M78 164 Q66 160 66 150 Q76 150 78 162" fill="var(--art-a)" {...INK} />
  </svg>
);

/** Mental health and therapy: a rain cloud giving way to sun, and a tangled thread smoothing out. */
const MentalHealth: Art = ({ className }) => {
  const cloud = [
    [96, 86, 24],
    [128, 70, 32],
    [162, 84, 24],
  ] as const;
  return (
    <svg {...COVER} className={className}>
      <rect width="400" height="240" fill="var(--art-wash)" />
      {/* sun */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1="300" y1="34" x2="300" y2="22" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" transform={`rotate(${a} 300 70)`} />
      ))}
      <circle cx="300" cy="70" r="26" fill="var(--art-b)" {...INK} />
      {/* rain */}
      {[100, 124, 148].map((x) => (
        <line key={x} x1={x} y1="118" x2={x - 6} y2="132" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
      ))}
      {/* cloud: outlines first, then fills on top so only the outer edge shows */}
      {cloud.map(([cx, cy, r]) => (
        <circle key={cx} cx={cx} cy={cy} r={r} fill="var(--art-soft)" {...INK} />
      ))}
      <rect x="80" y="82" width="98" height="28" rx="14" fill="var(--art-soft)" {...INK} />
      {cloud.map(([cx, cy, r]) => (
        <circle key={`f${cx}`} cx={cx} cy={cy} r={r - 1.5} fill="var(--art-soft)" />
      ))}
      <rect x="82" y="84" width="94" height="24" rx="12" fill="var(--art-soft)" />
      {/* a thread that untangles */}
      <path
        d="M48 186 C64 150 100 214 108 176 C116 140 70 156 94 196 C116 228 140 156 152 184 C170 224 196 172 226 178 C264 186 300 172 344 164"
        fill="none"
        stroke="var(--art-a)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="346" cy="164" r="8" fill="var(--art-a)" {...INK} />
    </svg>
  );
};

/** Research methods and statistics: a clipboard of bar charts and a magnifier over scattered data. */
const ResearchMethods: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <rect x="66" y="42" width="152" height="172" rx="12" fill="var(--art-paper)" {...INK} />
    <rect x="116" y="30" width="52" height="22" rx="6" fill="var(--art-c)" {...INK} />
    <path d="M88 76 L88 190 L198 190" fill="none" {...INK} />
    {[
      [98, 140, "a"],
      [128, 100, "b"],
      [158, 120, "a"],
    ].map(([x, y, k]) => (
      <g key={x}>
        <rect x={x} y={y} width="24" height={190 - Number(y)} rx="4" fill={`var(--art-${k})`} {...INK} />
        <path d={`M${Number(x) + 12} ${Number(y) - 18} V${Number(y) - 4} M${Number(x) + 6} ${Number(y) - 18} H${Number(x) + 18}`} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    {/* magnifier over a scatter of points */}
    <line x1="306" y1="142" x2="344" y2="184" stroke="var(--art-ink)" strokeWidth="16" strokeLinecap="round" />
    <line x1="306" y1="142" x2="344" y2="184" stroke="var(--art-b)" strokeWidth="9" strokeLinecap="round" />
    <circle cx="278" cy="112" r="44" fill="var(--art-paper)" {...INK} />
    {[
      [252, 132],
      [262, 118],
      [272, 124],
      [282, 104],
      [292, 96],
      [300, 86],
      [270, 92],
    ].map(([cx, cy]) => (
      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="var(--art-a)" />
    ))}
    <circle cx="298" cy="132" r="5" fill="var(--art-c)" />
  </svg>
);

/** Logic and knowledge: two premises joining to support a checked conclusion, beside a broken chain. */
const LogicKnowledge: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <path d="M100 158 L150 112 L200 158" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="56" y="158" width="88" height="46" rx="10" fill="var(--art-a)" {...INK} />
    <rect x="156" y="158" width="88" height="46" rx="10" fill="var(--art-c)" {...INK} />
    <rect x="102" y="54" width="96" height="56" rx="12" fill="var(--art-b)" {...INK} />
    <path d="M132 82 L146 96 L170 68" fill="none" stroke="var(--art-paper)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    {/* chain with a broken link */}
    <rect x="286" y="34" width="36" height="58" rx="18" fill="none" stroke="var(--art-ink)" strokeWidth="12" />
    <rect x="286" y="34" width="36" height="58" rx="18" fill="none" stroke="var(--art-soft)" strokeWidth="6" />
    <rect x="286" y="78" width="36" height="58" rx="18" fill="none" stroke="var(--art-ink)" strokeWidth="12" />
    <rect x="286" y="78" width="36" height="58" rx="18" fill="none" stroke="var(--art-soft)" strokeWidth="6" />
    <path d="M292 182 L292 172 A12 12 0 0 1 316 172 L316 162" fill="none" stroke="var(--art-ink)" strokeWidth="12" strokeLinecap="round" />
    <path d="M292 182 L292 172 A12 12 0 0 1 316 172 L316 162" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    <path d="M286 146 L276 138 M330 150 L342 144 M332 166 L344 168" stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Philosophy of mind: a person and a robot facing each other across a question. */
const PhilosophyOfMind: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {/* person with a light inside */}
    <path d="M58 216 Q58 164 110 164 Q162 164 162 216 Z" fill="var(--art-a)" {...INK} />
    <circle cx="110" cy="108" r="42" fill="var(--art-a)" {...INK} />
    <circle cx="110" cy="102" r="14" fill="var(--art-b)" {...INK} />
    {/* robot */}
    <rect x="252" y="162" width="74" height="54" rx="12" fill="var(--art-soft)" {...INK} />
    <rect x="280" y="146" width="18" height="18" fill="var(--art-c)" {...INK} />
    <line x1="289" y1="70" x2="289" y2="50" {...INK} />
    <circle cx="289" cy="44" r="7" fill="var(--art-b)" {...INK} />
    <rect x="246" y="70" width="86" height="78" rx="14" fill="var(--art-c)" {...INK} />
    <circle cx="272" cy="104" r="7" fill="var(--art-paper)" {...INK} />
    <circle cx="306" cy="104" r="7" fill="var(--art-paper)" {...INK} />
    <line x1="278" y1="128" x2="300" y2="128" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    {/* the question between them */}
    <path d="M182 88 Q182 68 200 68 Q218 68 218 86 Q218 98 202 104 L202 116" fill="none" stroke="var(--art-b)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="202" cy="134" r="5.5" fill="var(--art-b)" />
  </svg>
);

/** Ethics and the good life: a level balance with a heart in one pan and a book in the other, before a low sun. */
const EthicsLiving: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <circle cx="200" cy="132" r="76" fill="var(--art-soft)" />
    {/* strings */}
    {[
      [118, 92],
      [118, 144],
      [282, 256],
      [282, 308],
    ].map(([x1, x2]) => (
      <line key={x2} x1={x1} y1="70" x2={x2} y2="136" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    ))}
    {/* post, beam and base */}
    <line x1="200" y1="66" x2="200" y2="196" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <line x1="110" y1="70" x2="290" y2="70" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <circle cx="200" cy="64" r="10" fill="var(--art-b)" {...INK} />
    <rect x="156" y="194" width="88" height="18" rx="7" fill="var(--art-c)" {...INK} />
    {/* pans */}
    <path d="M86 136 Q118 162 150 136 Z" fill="var(--art-a)" {...INK} />
    <path d="M250 136 Q282 162 314 136 Z" fill="var(--art-a)" {...INK} />
    {/* heart and book */}
    <path d="M118 132 C102 122 102 106 112 106 C116 106 118 110 118 112 C118 110 120 106 124 106 C134 106 134 122 118 132 Z" fill="var(--art-b)" {...INK} />
    <rect x="266" y="112" width="34" height="22" rx="3" fill="var(--art-paper)" {...INK} />
    <line x1="283" y1="112" x2="283" y2="134" stroke="var(--art-ink)" strokeWidth="3" />
  </svg>
);

/** Handbook header: an open book with ideas rising out of it as simple shapes. */
export const HandbookHeader: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {/* rising trail */}
    <path d="M200 130 C188 110 212 98 200 80" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
    <path d="M160 132 C150 118 156 110 146 96" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
    <path d="M240 132 C250 118 244 110 256 98" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
    {/* book */}
    <rect x="72" y="126" width="256" height="84" rx="12" fill="var(--art-a)" {...INK} />
    <path d="M200 200 C170 184 128 182 86 190 L86 122 C128 114 170 116 200 132 Z" fill="var(--art-paper)" {...INK} />
    <path d="M200 200 C230 184 272 182 314 190 L314 122 C272 114 230 116 200 132 Z" fill="var(--art-paper)" {...INK} />
    {[146, 160, 174].map((y) => (
      <g key={y}>
        <path d={`M104 ${y - 6} C132 ${y - 12} 160 ${y - 10} 184 ${y - 2}`} fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
        <path d={`M296 ${y - 6} C268 ${y - 12} 240 ${y - 10} 216 ${y - 2}`} fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    <path d="M250 196 L250 222 L258 214 L266 222 L266 194" fill="var(--art-b)" {...INK} />
    {/* ideas */}
    <circle cx="200" cy="56" r="20" fill="var(--art-b)" {...INK} />
    <rect x="191" y="74" width="18" height="12" rx="3" fill="var(--art-paper)" {...INK} />
    <circle cx="140" cy="80" r="12" fill="var(--art-c)" {...INK} />
    <path d="M250 92 L264 68 L278 92 Z" fill="var(--art-a)" {...INK} />
    <path d="M100 56 V76 M90 66 H110" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
    <rect x="296" y="46" width="20" height="20" rx="4" fill="var(--art-paper)" transform="rotate(14 306 56)" {...INK} />
  </svg>
);

/** Cover illustration for each handbook group, keyed by category id from content/handbook/categories.json. */
export const handbookCovers: Record<string, Art> = {
  "memory-learning": MemoryLearning,
  "attention-perception": AttentionPerception,
  "thinking-language": ThinkingLanguage,
  "brain-body": BrainBody,
  "judgment-probability": JudgmentProbability,
  "decision-choice": DecisionChoice,
  "self-knowledge": SelfKnowledge,
  "emotion-motivation": EmotionMotivation,
  "social-perception": SocialPerception,
  "social-influence": SocialInfluence,
  "persuasion-manipulation": PersuasionManipulation,
  "development-personality": DevelopmentPersonality,
  "mental-health": MentalHealth,
  "research-methods": ResearchMethods,
  "logic-knowledge": LogicKnowledge,
  "philosophy-of-mind": PhilosophyOfMind,
  "ethics-living": EthicsLiving,
};

export function getHandbookCover(id: string): Art | null {
  return handbookCovers[id] ?? null;
}
