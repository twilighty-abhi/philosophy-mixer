import { COVER, INK, type Art } from "../kit";

const rad = (d: number) => (d * Math.PI) / 180;
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Orientation: a research paper with a bell curve and a compass for finding your way through the course. */
const Orientation: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <g transform="rotate(-6 150 122)">
      <rect x="76" y="42" width="150" height="164" rx="10" fill="var(--art-paper)" {...INK} />
      {[66, 82, 98].map((y, i) => (
        <line key={y} x1="96" y1={y} x2={i === 2 ? 170 : 206} y2={y} stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
      ))}
      <path d="M96 184 C130 184 134 120 151 120 C168 120 172 184 206 184 Z" fill="var(--art-soft)" />
      <path d="M96 184 C130 184 134 120 151 120 C168 120 172 184 206 184" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
      <line x1="92" y1="186" x2="210" y2="186" {...INK} />
      <line x1="151" y1="116" x2="151" y2="186" stroke="var(--art-a)" strokeWidth="2" strokeDasharray="3 6" />
    </g>
    <g transform="translate(278 140)">
      <circle r="62" fill="var(--art-paper)" {...INK} />
      <circle r="48" fill="var(--art-soft)" />
      {[0, 90, 180, 270].map((a) => (
        <line key={a} x1={r1(Math.sin(rad(a)) * 52)} y1={r1(-Math.cos(rad(a)) * 52)} x2={r1(Math.sin(rad(a)) * 58)} y2={r1(-Math.cos(rad(a)) * 58)} {...INK} />
      ))}
      <g transform="rotate(30)">
        <path d="M0 -40 L11 0 L-11 0 Z" fill="var(--art-b)" {...INK} />
        <path d="M0 40 L11 0 L-11 0 Z" fill="var(--art-c)" {...INK} />
      </g>
      <circle r="5" fill="var(--art-ink)" />
    </g>
  </svg>
);

/** Foundations: a small temple whose pillars stand for the schools of thought, beside a research flask. */
const Foundations: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <path d="M70 82 L170 36 L270 82 Z" fill="var(--art-soft)" {...INK} />
    <rect x="74" y="82" width="192" height="16" rx="4" fill="var(--art-paper)" {...INK} />
    {[
      [94, "var(--art-a)"],
      [156, "var(--art-b)"],
      [218, "var(--art-c)"],
    ].map(([x, fill]) => (
      <g key={x as number}>
        <rect x={x as number} y="98" width="28" height="90" fill={fill as string} {...INK} />
        <line x1={(x as number) + 10} y1="108" x2={(x as number) + 10} y2="178" stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </g>
    ))}
    <rect x="64" y="188" width="212" height="14" rx="4" fill="var(--art-paper)" {...INK} />
    <line x1="40" y1="210" x2="360" y2="210" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* flask */}
    <g transform="translate(318 120)">
      <path d="M-10 0 L-10 28 L-36 76 C-40 84 -36 90 -28 90 L28 90 C36 90 40 84 36 76 L10 28 L10 0 Z" fill="var(--art-paper)" {...INK} />
      <path d="M-22 58 L22 58 L34 80 C36 84 34 86 30 86 L-30 86 C-34 86 -36 84 -34 80 Z" fill="var(--art-a)" />
      <rect x="-16" y="-8" width="32" height="10" rx="4" fill="var(--art-soft)" {...INK} />
      <circle cx="-6" cy="44" r="5" fill="var(--art-b)" />
      <circle cx="6" cy="30" r="3.5" fill="var(--art-b)" />
    </g>
  </svg>
);

/** Brain and biology: a single neuron, branching dendrites, a myelinated axon and its terminals. */
const BrainBiology: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {[
      "M130 112 C110 100 96 80 70 74",
      "M96 86 C90 70 92 56 84 44",
      "M130 128 C104 134 86 148 60 150",
      "M88 144 C80 160 70 168 56 176",
      "M144 96 C142 76 150 58 140 40",
      "M146 146 C140 168 124 184 120 202",
    ].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-a)" strokeWidth="9" strokeLinecap="round" />
    ))}
    <path d="M180 124 C230 130 260 100 300 112 C320 118 330 128 340 130" fill="none" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    {[
      [206, 126, 4],
      [244, 116, -14],
      [282, 108, 8],
    ].map(([x, y, a]) => (
      <rect key={x} x={x - 15} y={y - 9} width="30" height="18" rx="9" fill="var(--art-b)" transform={`rotate(${a} ${x} ${y})`} {...INK} />
    ))}
    {[
      [340, 130, 360, 104],
      [340, 130, 370, 134],
      [340, 130, 356, 160],
    ].map(([x1, y1, x2, y2]) => (
      <g key={y2}>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
        <circle cx={x2} cy={y2} r="7" fill="var(--art-c)" {...INK} />
      </g>
    ))}
    <circle cx="146" cy="120" r="36" fill="var(--art-a)" {...INK} />
    <circle cx="140" cy="114" r="13" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** Cognition: a spotlight of attention falling on one open drawer of memory. */
const Cognition: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <path d="M93 90 L129 48 L320 140 L222 214 Z" fill="var(--art-b)" opacity="0.35" />
    <line x1="52" y1="22" x2="76" y2="40" {...INK} />
    <g transform="rotate(-50 96 56)">
      <path d="M82 38 L110 38 L124 76 L68 76 Z" fill="var(--art-a)" {...INK} />
      <rect x="86" y="28" width="20" height="12" rx="3" fill="var(--art-soft)" {...INK} />
    </g>
    <rect x="200" y="70" width="140" height="146" rx="10" fill="var(--art-paper)" {...INK} />
    {[84, 128, 172].map((y, i) => (
      <g key={y} transform={i === 1 ? "translate(-30 0)" : undefined}>
        {i === 1 && (
          <g>
            <rect x="226" y={y - 20} width="44" height="32" rx="4" fill="var(--art-b)" transform={`rotate(-8 248 ${y - 4})`} {...INK} />
            <line x1="236" y1={y - 8} x2="258" y2={y - 11} stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        <rect x="212" y={y} width="116" height="34" rx="6" fill={i === 1 ? "var(--art-a)" : "var(--art-soft)"} {...INK} />
        <rect x="256" y={y + 13} width="28" height="8" rx="4" fill="var(--art-paper)" {...INK} />
      </g>
    ))}
  </svg>
);

/** Judgment and decisions: a balance tipping under a heavy loss against a light gain, and a die for chance. */
const JudgmentDecisions: Art = ({ className }) => {
  const L = [r1(200 - 90 * Math.cos(rad(10))), r1(66 + 90 * Math.sin(rad(10)))];
  const R = [r1(200 + 90 * Math.cos(rad(10))), r1(66 - 90 * Math.sin(rad(10)))];
  return (
    <svg {...COVER} className={className}>
      <rect width="400" height="240" fill="var(--art-wash)" />
      <rect x="160" y="196" width="80" height="14" rx="5" fill="var(--art-paper)" {...INK} />
      <rect x="194" y="66" width="12" height="130" rx="4" fill="var(--art-soft)" {...INK} />
      {[L, R].map(([x, y], i) => (
        <g key={x}>
          <path d={`M${x} ${y} L${x - 30} ${y + 56} M${x} ${y} L${x + 30} ${y + 56}`} stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
          <path d={`M${x - 40} ${y + 56} L${x + 40} ${y + 56} C${x + 34} ${y + 76} ${x - 34} ${y + 76} ${x - 40} ${y + 56} Z`} fill="var(--art-paper)" {...INK} />
          {i === 0 ? (
            <path d={`M${x - 20} ${y + 56} L${x - 14} ${y + 26} L${x + 14} ${y + 26} L${x + 20} ${y + 56} Z`} fill="var(--art-c)" {...INK} />
          ) : (
            <circle cx={x} cy={y + 46} r="10" fill="var(--art-b)" {...INK} />
          )}
        </g>
      ))}
      <rect x="104" y="60" width="192" height="12" rx="6" fill="var(--art-a)" transform="rotate(-10 200 66)" {...INK} />
      <circle cx="200" cy="66" r="9" fill="var(--art-paper)" {...INK} />
      <g transform="rotate(14 330 184)">
        <rect x="304" y="158" width="52" height="52" rx="10" fill="var(--art-paper)" {...INK} />
        {[
          [318, 172],
          [330, 184],
          [342, 196],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4.5" fill="var(--art-ink)" />
        ))}
      </g>
    </svg>
  );
};

/** Emotion and motivation: a path climbing a hill to a flag, with a heart rising behind it like a sun. */
const EmotionMotivation: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <path
      d="M296 132 C276 112 250 92 266 66 C276 50 296 54 300 70 C304 54 324 50 334 66 C350 92 324 112 304 132 C301 135 299 135 296 132 Z"
      fill="var(--art-a)"
      {...INK}
    />
    <path d="M-4 216 C70 206 120 112 196 104 C262 98 320 160 404 170 L404 244 L-4 244 Z" fill="var(--art-soft)" {...INK} />
    <path d="M86 214 C116 198 108 182 140 172 C170 162 150 140 176 128 C186 122 190 114 196 106" fill="none" stroke="var(--art-paper)" strokeWidth="7" strokeLinecap="round" strokeDasharray="1 14" />
    <line x1="196" y1="104" x2="196" y2="46" {...INK} />
    <path d="M196 48 L238 60 L196 74 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Development and personality: three pots on a sill, a seedling, a sprout and a young tree, growing over time. */
const DevelopmentPersonality: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <path d="M70 72 C150 30 250 30 330 52" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 12" />
    <rect x="40" y="198" width="320" height="12" rx="5" fill="var(--art-paper)" {...INK} />
    {[96, 200, 304].map((x) => (
      <path key={x} d={`M${x - 28} 160 L${x + 28} 160 L${x + 22} 198 L${x - 22} 198 Z`} fill="var(--art-c)" {...INK} />
    ))}
    {/* seedling */}
    <path d="M96 160 L96 140" {...INK} />
    <path d="M96 142 C86 132 78 136 76 140 C82 146 90 146 96 142 Z M96 142 C106 132 114 136 116 140 C110 146 102 146 96 142 Z" fill="var(--art-a)" {...INK} />
    {/* sprout */}
    <path d="M200 160 L200 104" {...INK} />
    {[
      [200, 140, -1],
      [200, 124, 1],
      [200, 108, -1],
    ].map(([x, y, s]) => (
      <path key={y} d={`M${x} ${y} C${x + s * 14} ${y - 16} ${x + s * 28} ${y - 8} ${x + s * 30} ${y - 2} C${x + s * 22} ${y + 6} ${x + s * 10} ${y + 6} ${x} ${y} Z`} fill="var(--art-a)" {...INK} />
    ))}
    {/* young tree */}
    <path d="M304 160 L304 112 M304 132 L290 118" {...INK} />
    <circle cx="304" cy="92" r="34" fill="var(--art-a)" {...INK} />
    <circle cx="292" cy="82" r="6" fill="var(--art-b)" />
    <circle cx="318" cy="98" r="5" fill="var(--art-b)" />
  </svg>
);

/** Social psychology: a row of people dressed alike, and one who stands out in a different colour. */
const SocialPsychology: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <line x1="40" y1="198" x2="360" y2="198" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <path d="M86 68 Q114 44 142 68 M146 68 Q174 44 202 68 M206 68 Q234 44 262 68" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 8" />
    {[86, 146, 206, 266, 326].map((x, i) => {
      const odd = i === 3;
      const fill = odd ? "var(--art-b)" : "var(--art-a)";
      const top = odd ? 116 : 110;
      return (
        <g key={x}>
          <rect x={x - 22} y={top} width="44" height={198 - top} rx="20" fill={fill} {...INK} />
          <circle cx={x} cy={top - 22} r="18" fill={fill} {...INK} />
          {odd ? (
            <circle cx={x + 7} cy={top - 24} r="2.5" fill="var(--art-ink)" />
          ) : (
            <circle cx={x - 7} cy={top - 24} r="2.5" fill="var(--art-ink)" />
          )}
        </g>
      );
    })}
  </svg>
);

/** Influence and persuasion: a megaphone sending waves towards a person who holds up a shield. */
const InfluencePersuasion: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <g transform="rotate(-8 120 120)">
      <path d="M58 104 L150 70 L150 170 L58 136 Z" fill="var(--art-a)" {...INK} />
      <rect x="40" y="100" width="22" height="40" rx="6" fill="var(--art-soft)" {...INK} />
      <ellipse cx="150" cy="120" rx="14" ry="50" fill="var(--art-b)" {...INK} />
      <path d="M90 146 L84 180 L102 180 L106 152" fill="var(--art-soft)" {...INK} />
    </g>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${184 + i * 22} ${80 - i * 8} C${200 + i * 26} ${100} ${200 + i * 26} ${136} ${184 + i * 22} ${156 + i * 8}`} fill="none" stroke="var(--art-b)" strokeWidth="6" strokeLinecap="round" />
    ))}
    <rect x="304" y="112" width="44" height="92" rx="20" fill="var(--art-c)" {...INK} />
    <circle cx="326" cy="88" r="18" fill="var(--art-c)" {...INK} />
    <path d="M276 96 L310 86 L320 100 C322 136 304 160 288 170 C268 156 260 130 264 102 Z" fill="var(--art-paper)" {...INK} />
    <path d="M276 122 L286 132 L304 110" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Mental health: rain clearing from a soft cloud as the sun comes out and a rainbow forms. */
const MentalHealth: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {[
      ["var(--art-a)", 82],
      ["var(--art-b)", 68],
      ["var(--art-c)", 54],
    ].map(([stroke, r]) => (
      <path key={r} d={`M${284 - (r as number)} 206 A${r} ${r} 0 0 1 ${284 + (r as number)} 206`} fill="none" stroke={stroke as string} strokeWidth="11" strokeLinecap="round" />
    ))}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <line key={a} x1={r1(200 + Math.cos(rad(a)) * 40)} y1={r1(72 + Math.sin(rad(a)) * 40)} x2={r1(200 + Math.cos(rad(a)) * 50)} y2={r1(72 + Math.sin(rad(a)) * 50)} stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    ))}
    <circle cx="200" cy="72" r="30" fill="var(--art-b)" {...INK} />
    <path transform="translate(-10 14)" d="M70 128 C56 128 52 106 70 104 C70 82 100 76 110 94 C122 80 150 86 148 106 C166 106 168 128 150 128 Z" fill="var(--art-paper)" {...INK} />
    {[
      [72, 164],
      [94, 178],
      [116, 162],
    ].map(([x, y]) => (
      <path key={x} d={`M${x} ${y - 10} C${x + 6} ${y - 2} ${x + 6} ${y + 6} ${x} ${y + 6} C${x - 6} ${y + 6} ${x - 6} ${y - 2} ${x} ${y - 10} Z`} fill="var(--art-c)" {...INK} />
    ))}
    <line x1="40" y1="206" x2="360" y2="206" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** Philosophy of mind: a person and a robot face each other across a question about what a mind is. */
const PhilosophyOfMind: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <line x1="40" y1="204" x2="360" y2="204" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* person */}
    <rect x="80" y="124" width="56" height="80" rx="24" fill="var(--art-a)" {...INK} />
    <circle cx="108" cy="96" r="26" fill="var(--art-a)" {...INK} />
    <circle cx="118" cy="92" r="3" fill="var(--art-ink)" />
    {/* robot */}
    <rect x="264" y="124" width="56" height="80" rx="10" fill="var(--art-c)" {...INK} />
    <rect x="262" y="70" width="60" height="50" rx="12" fill="var(--art-c)" {...INK} />
    <line x1="292" y1="70" x2="292" y2="54" {...INK} />
    <circle cx="292" cy="50" r="6" fill="var(--art-b)" {...INK} />
    <rect x="272" y="88" width="10" height="10" rx="2" fill="var(--art-paper)" {...INK} />
    <rect x="280" y="144" width="24" height="10" rx="4" fill="var(--art-paper)" {...INK} />
    {/* the question between them */}
    <circle cx="200" cy="96" r="32" fill="var(--art-paper)" {...INK} />
    <path d="M189 86 C189 72 211 72 211 86 C211 96 200 96 200 106" fill="none" stroke="var(--art-b)" strokeWidth="6" strokeLinecap="round" />
    <circle cx="200" cy="116" r="4" fill="var(--art-b)" />
    <path d="M168 150 C180 160 220 160 232 150" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 9" />
  </svg>
);

/** Philosophy for living and thinking: a figure sitting calmly under a tree beneath a crescent moon. */
const PhilosophyLiving: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {[
      [250, 50],
      [196, 40],
      [340, 104],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="4" fill="var(--art-b)" />
    ))}
    <path d="M316 44 C292 50 284 82 304 98 C318 108 338 102 346 90 C328 94 310 82 312 64 C312 56 314 50 316 44 Z" fill="var(--art-b)" {...INK} />
    <path d="M-4 196 C100 176 300 176 404 196 L404 244 L-4 244 Z" fill="var(--art-soft)" {...INK} />
    <path d="M110 186 L110 120 M110 140 L90 124 M110 150 L132 132" {...INK} />
    <circle cx="96" cy="94" r="34" fill="var(--art-a)" {...INK} />
    <circle cx="130" cy="108" r="24" fill="var(--art-a)" {...INK} />
    <path d="M190 184 C186 160 198 136 224 136 C250 136 262 160 258 184 Z" fill="var(--art-c)" {...INK} />
    <path d="M176 186 C190 172 258 172 272 186 Z" fill="var(--art-c)" {...INK} />
    <circle cx="224" cy="114" r="18" fill="var(--art-c)" {...INK} />
    <line x1="216" y1="114" x2="222" y2="114" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="228" y1="114" x2="234" y2="114" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

/** Capstone: a stone arch with the keystone being set into place, bringing the course together. */
const Capstone: Art = ({ className }) => {
  const cx = 200;
  const cy = 204;
  const a = 64;
  const b = 114;
  const n = 7;
  const step = 180 / n;
  const pt = (r: number, d: number) => `${r1(cx + r * Math.cos(rad(d)))} ${r1(cy - r * Math.sin(rad(d)))}`;
  return (
    <svg {...COVER} className={className}>
      <rect width="400" height="240" fill="var(--art-wash)" />
      <line x1="40" y1="206" x2="360" y2="206" {...INK} />
      {Array.from({ length: n }, (_, i) => {
        const a1 = 180 - i * step - 1.2;
        const a2 = 180 - (i + 1) * step + 1.2;
        const key = i === 3;
        const fill = key ? "var(--art-b)" : i % 2 ? "var(--art-soft)" : "var(--art-paper)";
        return (
          <path
            key={i}
            d={`M${pt(b, a1)} A${b} ${b} 0 0 1 ${pt(b, a2)} L${pt(a, a2)} A${a} ${a} 0 0 0 ${pt(a, a1)} Z`}
            fill={fill}
            transform={key ? "translate(0 -18)" : undefined}
            {...INK}
          />
        );
      })}
      <path d="M186 64 L200 76 L214 64" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {[
        [150, 56],
        [252, 60],
      ].map(([x, y]) => (
        <path key={x} d={`M${x} ${y - 9} Q${x} ${y} ${x + 9} ${y} Q${x} ${y} ${x} ${y + 9} Q${x} ${y} ${x - 9} ${y} Q${x} ${y} ${x} ${y - 9} Z`} fill="var(--art-a)" />
      ))}
    </svg>
  );
};

/** Additional topics: a stack of books with a plus badge and a pencil, for material still being added. */
const AdditionalTopics: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {[
      [92, 168, 170, "var(--art-a)"],
      [108, 136, 148, "var(--art-c)"],
      [86, 104, 160, "var(--art-b)"],
    ].map(([x, y, w, fill]) => (
      <g key={y as number}>
        <rect x={x as number} y={y as number} width={w as number} height="32" rx="6" fill={fill as string} {...INK} />
        <rect x={(x as number) + (w as number) - 30} y={(y as number) + 6} width="22" height="20" rx="3" fill="var(--art-paper)" {...INK} />
        <line x1={(x as number) + 16} y1={(y as number) + 16} x2={(x as number) + 56} y2={(y as number) + 16} stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      </g>
    ))}
    <line x1="60" y1="200" x2="300" y2="200" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <circle cx="304" cy="78" r="34" fill="var(--art-soft)" {...INK} />
    <path d="M304 60 L304 96 M286 78 L322 78" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <g transform="rotate(-40 320 160)">
      <rect x="284" y="150" width="76" height="20" rx="4" fill="var(--art-b)" {...INK} />
      <path d="M360 150 L380 160 L360 170 Z" fill="var(--art-paper)" {...INK} />
      <rect x="276" y="150" width="12" height="20" rx="3" fill="var(--art-a)" {...INK} />
    </g>
  </svg>
);

/** Cover illustration for each module, keyed by module slug. */
export const moduleCovers: Record<string, Art> = {
  "00-orientation": Orientation,
  "01-foundations": Foundations,
  "02-brain-biology": BrainBiology,
  "03-cognition": Cognition,
  "04-judgment-decisions": JudgmentDecisions,
  "05-emotion-motivation": EmotionMotivation,
  "06-development-personality": DevelopmentPersonality,
  "07-social-psychology": SocialPsychology,
  "08-influence-persuasion": InfluencePersuasion,
  "09-mental-health": MentalHealth,
  "10-philosophy-of-mind": PhilosophyOfMind,
  "11-philosophy-living-thinking": PhilosophyLiving,
  "12-capstone": Capstone,
  "13-additional-topics": AdditionalTopics,
};

/** The cover for a module, or undefined if it has none. */
export function getModuleCover(slug: string): Art | undefined {
  return moduleCovers[slug];
}

/** Renders a module's cover by slug, or nothing if it has none. Use this inside pages so no component is chosen during render. */
export function ModuleCover({ slug, className }: { slug: string; className?: string }) {
  const Cover = moduleCovers[slug];
  return Cover ? <Cover className={className} /> : null;
}
