import { BANNER, INK, type Art } from "../kit";

/** Cialdini's framework: seven principles rising from a bestselling book, with a magnifying glass asking for the evidence. */
const CialdiniFramework: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the book */}
    <path d="M196 196 L196 244 C256 234 306 238 350 254 C394 238 444 234 504 244 L504 196" fill="var(--art-a)" {...INK} />
    <path d="M350 196 C310 180 258 178 210 188 L210 236 C258 226 310 228 350 244 Z" fill="var(--art-paper)" {...INK} />
    <path d="M350 196 C390 180 442 178 490 188 L490 236 C442 226 390 228 350 244 Z" fill="var(--art-paper)" {...INK} />
    {[204, 218].map((y) => (
      <g key={y}>
        <path d={`M232 ${y} C268 ${y - 6} 300 ${y - 4} 330 ${y + 4}`} fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
        <path d={`M370 ${y + 4} C400 ${y - 4} 432 ${y - 6} 468 ${y}`} fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    {/* seven principles floating up in an arc */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const x = 230 + i * 40;
      const y = 150 - 62 * Math.sin((Math.PI * i) / 6);
      const fill = ["var(--art-a)", "var(--art-b)", "var(--art-c)"][i % 3];
      return i % 2 === 0 ? (
        <circle key={i} cx={x} cy={y} r="15" fill={fill} {...INK} />
      ) : (
        <rect key={i} x={x - 14} y={y - 14} width="28" height="28" rx="7" fill={fill} {...INK} />
      );
    })}
    {/* the evidence check */}
    <line x1="668" y1="158" x2="712" y2="204" stroke="var(--art-ink)" strokeWidth="16" strokeLinecap="round" />
    <circle cx="630" cy="120" r="54" fill="var(--art-paper)" {...INK} />
    <circle cx="630" cy="120" r="42" fill="var(--art-soft)" />
    <path d="M613 104 C613 84 648 84 648 105 C648 120 630 120 630 136" fill="none" stroke="var(--art-ink)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="630" cy="152" r="4.5" fill="var(--art-ink)" />
  </svg>
);

/** Reciprocity and commitment: an unasked-for gift held out, and a staircase where a small first yes leads up to bigger ones. */
const ReciprocityCommitment: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="240" x2="740" y2="240" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* the giver */}
    <rect x="104" y="146" width="84" height="94" rx="40" fill="var(--art-c)" {...INK} />
    <circle cx="146" cy="112" r="28" fill="var(--art-soft)" {...INK} />
    <path d="M180 178 C210 176 226 170 244 164" fill="none" stroke="var(--art-ink)" strokeWidth="14" strokeLinecap="round" />
    <path d="M180 178 C210 176 226 170 244 164" fill="none" stroke="var(--art-c)" strokeWidth="8" strokeLinecap="round" />
    {/* the gift */}
    <rect x="246" y="134" width="84" height="62" rx="6" fill="var(--art-b)" {...INK} />
    <rect x="238" y="116" width="100" height="24" rx="6" fill="var(--art-a)" {...INK} />
    <rect x="280" y="116" width="16" height="80" fill="var(--art-paper)" {...INK} />
    <path d="M288 116 C270 90 252 100 262 114 Z M288 116 C306 90 324 100 314 114 Z" fill="var(--art-paper)" {...INK} />
    {/* steps of commitment, small yes first */}
    {[
      { x: 440, h: 40 },
      { x: 530, h: 84 },
      { x: 620, h: 132 },
    ].map(({ x, h }, i) => (
      <rect key={x} x={x} y={240 - h} width="90" height={h} rx="8" fill={i === 0 ? "var(--art-soft)" : i === 1 ? "var(--art-a)" : "var(--art-c)"} {...INK} />
    ))}
    <circle cx="485" cy="176" r="16" fill="var(--art-paper)" {...INK} />
    <path d="M477 176 L483 182 L494 170" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M420 150 C450 112 520 104 560 132" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    <path d="M590 92 C620 60 664 56 690 80" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    <line x1="665" y1="108" x2="665" y2="62" {...INK} />
    <path d="M665 62 L700 72 L665 84 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Social proof and the other principles: towels on a hotel rail, with a card showing that most guests reuse theirs. */
const SocialProofTowels: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* tiled wall */}
    {[120, 180].map((y) => (
      <line key={y} x1="60" y1={y} x2="740" y2={y} stroke="var(--art-line)" strokeWidth="2" />
    ))}
    {/* the rail */}
    <line x1="150" y1="64" x2="560" y2="64" stroke="var(--art-ink)" strokeWidth="8" strokeLinecap="round" />
    {[150, 560].map((x) => (
      <circle key={x} cx={x} cy="64" r="10" fill="var(--art-paper)" {...INK} />
    ))}
    {/* three towels */}
    {[
      { x: 184, fill: "var(--art-a)" },
      { x: 300, fill: "var(--art-soft)" },
      { x: 416, fill: "var(--art-c)" },
    ].map(({ x, fill }) => (
      <g key={x}>
        <rect x={x} y="58" width="100" height="160" rx="10" fill={fill} {...INK} />
        <line x1={x + 14} y1="186" x2={x + 86} y2="186" stroke="var(--art-paper)" strokeWidth="6" strokeLinecap="round" />
        <line x1={x + 14} y1="200" x2={x + 86} y2="200" stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    {/* the hanging card: most guests do this */}
    <circle cx="660" cy="56" r="6" fill="var(--art-ink)" />
    <path d="M660 56 L618 110 M660 56 L702 110" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="596" y="108" width="128" height="104" rx="12" fill="var(--art-paper)" {...INK} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <circle cx={620 + i * 27} cy="146" r="9" fill={i === 3 ? "var(--art-soft)" : "var(--art-a)"} stroke="var(--art-ink)" strokeWidth="2" />
        <path d={`M${607 + i * 27} 182 C${607 + i * 27} 162 ${633 + i * 27} 162 ${633 + i * 27} 182 Z`} fill={i === 3 ? "var(--art-soft)" : "var(--art-a)"} stroke="var(--art-ink)" strokeWidth="2" strokeLinejoin="round" />
      </g>
    ))}
  </svg>
);

/** The elaboration likelihood model: a road forks into a careful climb to a solid house and a quick flat road to a balloon that drifts away. */
const TwoRoutes: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the hill of careful thought */}
    <path d="M250 226 C330 120 400 92 460 92 C530 92 590 150 650 226 Z" fill="var(--art-soft)" />
    <path d="M250 226 C330 120 400 92 460 92 C530 92 590 150 650 226" fill="none" {...INK} />
    {/* the message sets off */}
    <circle cx="86" cy="208" r="18" fill="var(--art-b)" {...INK} />
    <path d="M104 208 L196 208" fill="none" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    {/* central route, a winding climb */}
    <path d="M196 208 C250 206 280 198 320 184 C370 166 330 146 384 134 C430 124 410 108 458 102" fill="none" stroke="var(--art-a)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    {/* peripheral route, a flat shortcut */}
    <path d="M196 208 C260 240 520 244 690 244" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeDasharray="14 12" strokeLinecap="round" />
    <circle cx="196" cy="208" r="8" fill="var(--art-paper)" {...INK} />
    {/* a lasting change */}
    <rect x="436" y="62" width="48" height="36" rx="4" fill="var(--art-c)" {...INK} />
    <path d="M428 66 L460 40 L492 66 Z" fill="var(--art-a)" {...INK} />
    <rect x="452" y="78" width="16" height="20" rx="3" fill="var(--art-paper)" {...INK} />
    {/* a passing change */}
    <path d="M700 244 C700 200 716 170 708 138" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    <ellipse cx="712" cy="104" rx="28" ry="34" fill="var(--art-b)" {...INK} />
    <path d="M706 138 L712 132 L718 138 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** The sleeper effect: a doubtful message loses its warning tag over the weeks and grows more convincing. */
const SleeperEffect: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* weeks passing */}
    <line x1="90" y1="236" x2="710" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {[170, 400, 630].map((x) => (
      <line key={x} x1={x} y1="228" x2={x} y2="244" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    ))}
    <path d="M520 40 A24 24 0 1 0 544 74 A18 18 0 1 1 520 40 Z" fill="var(--art-b)" {...INK} />
    {[490, 566].map((x, i) => (
      <circle key={x} cx={x} cy={i === 0 ? 70 : 44} r="4" fill="var(--art-b)" />
    ))}
    {/* three moments of the same message */}
    {[
      { x: 170, s: 0.82, fill: "var(--art-paper)" },
      { x: 400, s: 0.92, fill: "var(--art-soft)" },
      { x: 630, s: 1.04, fill: "var(--art-a)" },
    ].map(({ x, s, fill }) => (
      <g key={x} transform={`translate(${x} 132) scale(${s})`}>
        <path d="M-62 -46 H62 A18 18 0 0 1 80 -28 V22 A18 18 0 0 1 62 40 H-6 L-30 64 L-28 40 H-62 A18 18 0 0 1 -80 22 V-28 A18 18 0 0 1 -62 -46 Z" fill={fill} {...INK} />
        <line x1="-50" y1="-14" x2="50" y2="-14" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
        <line x1="-50" y1="10" x2="24" y2="10" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      </g>
    ))}
    {/* the warning tag: tied on, then fallen away */}
    <path d="M232 150 C246 160 250 172 248 182" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    <g transform="translate(250 196) rotate(12)">
      <path d="M-18 -14 H18 V14 H-18 Z" fill="var(--art-c)" {...INK} />
      <path d="M-7 -5 L7 7 M7 -5 L-7 7" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    </g>
    <path d="M452 160 C470 190 456 206 474 218" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeDasharray="3 7" strokeLinecap="round" />
    <g transform="translate(490 222) rotate(-24)">
      <path d="M-16 -10 H16 V10 H-16 Z" fill="var(--art-c)" {...INK} opacity="0.6" />
    </g>
  </svg>
);

/** Framing: the same half-full glass hung in two very different frames, with an equals sign between them. */
const FramingTwoFrames: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* square, warm frame */}
    <rect x="150" y="52" width="200" height="180" rx="10" fill="var(--art-b)" {...INK} />
    <rect x="170" y="72" width="160" height="140" rx="4" fill="var(--art-paper)" {...INK} />
    {/* round, cool frame */}
    <circle cx="590" cy="142" r="96" fill="var(--art-c)" {...INK} />
    <circle cx="590" cy="142" r="76" fill="var(--art-paper)" {...INK} />
    {/* the identical glass in each */}
    {[250, 590].map((cx) => (
      <g key={cx} transform={`translate(${cx} 0)`}>
        <path d="M-24 148 L24 148 L20 192 L-20 192 Z" fill="var(--art-a)" />
        <path d="M-28 96 L28 96 L20 192 L-20 192 Z" fill="none" {...INK} />
        <line x1="-24" y1="148" x2="24" y2="148" stroke="var(--art-ink)" strokeWidth="2" />
        <line x1="-14" y1="110" x2="-12" y2="134" stroke="var(--art-soft)" strokeWidth="4" strokeLinecap="round" />
      </g>
    ))}
    {/* same facts */}
    <line x1="398" y1="130" x2="446" y2="130" stroke="var(--art-ink)" strokeWidth="7" strokeLinecap="round" />
    <line x1="398" y1="154" x2="446" y2="154" stroke="var(--art-ink)" strokeWidth="7" strokeLinecap="round" />
  </svg>
);

/** Sequential compliance: stepping stones that grow from a tiny first request to a door held ajar by a wedge. */
const FootInTheDoor: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="236" x2="760" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* stepping stones, each a bigger ask */}
    {[
      { x: 118, rx: 28, ry: 11 },
      { x: 224, rx: 38, ry: 14 },
      { x: 344, rx: 48, ry: 17 },
      { x: 474, rx: 56, ry: 20 },
    ].map(({ x, rx, ry }, i) => (
      <ellipse key={x} cx={x} cy={232 - ry / 2} rx={rx} ry={ry} fill={i === 0 ? "var(--art-b)" : "var(--art-soft)"} {...INK} />
    ))}
    <path d="M106 202 L114 210 L130 194" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {/* the doorway with light beyond */}
    <rect x="540" y="44" width="140" height="192" rx="6" fill="var(--art-paper)" {...INK} />
    <rect x="554" y="58" width="112" height="178" fill="var(--art-b)" {...INK} />
    {/* the door swung part-way open */}
    <path d="M666 58 L666 236 L600 248 L600 46 Z" fill="var(--art-a)" {...INK} />
    <circle cx="612" cy="150" r="6" fill="var(--art-paper)" {...INK} />
    {/* the wedge keeping it from closing */}
    <path d="M572 242 L630 242 L630 212 Z" fill="var(--art-c)" {...INK} />
  </svg>
);

/** Advertising: a billboard with a simple bottle and a big heart, passed by someone who feels a little warmth towards it. */
const AdvertisingBillboard: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="240" x2="760" y2="240" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* legs and board */}
    {[250, 450].map((x) => (
      <rect key={x} x={x} y="170" width="16" height="70" rx="3" fill="var(--art-paper)" {...INK} />
    ))}
    <rect x="170" y="44" width="380" height="136" rx="12" fill="var(--art-paper)" {...INK} />
    <rect x="186" y="60" width="348" height="104" rx="6" fill="var(--art-soft)" />
    {/* a plain bottle */}
    <path d="M262 78 H282 V96 C298 104 302 116 302 130 V152 H242 V130 C242 116 246 104 262 96 Z" fill="var(--art-c)" {...INK} />
    <rect x="250" y="122" width="44" height="18" rx="3" fill="var(--art-paper)" {...INK} />
    {/* the feeling it sells */}
    <path d="M420 152 C350 112 352 74 384 74 C402 74 414 86 420 98 C426 86 438 74 456 74 C488 74 490 112 420 152 Z" fill="var(--art-a)" {...INK} />
    {/* a passer-by */}
    <rect x="626" y="148" width="72" height="92" rx="36" fill="var(--art-c)" {...INK} />
    <circle cx="662" cy="118" r="26" fill="var(--art-b)" {...INK} />
    <circle cx="652" cy="114" r="3" fill="var(--art-ink)" />
    {[
      { x: 606, y: 70, s: 0.5 },
      { x: 578, y: 92, s: 0.34 },
    ].map(({ x, y, s }) => (
      <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0 30 C-30 12 -30 -12 -14 -12 C-6 -12 -2 -6 0 0 C2 -6 6 -12 14 -12 C30 -12 30 12 0 30 Z" fill="var(--art-a)" {...INK} strokeWidth="5" />
    ))}
  </svg>
);

/** Pricing psychology: a price tag chained to an anchor, beside a shelf crowded with too many jars. */
const PricingAnchor: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the price tag */}
    <path d="M236 64 H352 A10 10 0 0 1 362 74 V126 A10 10 0 0 1 352 136 H236 L206 100 Z" fill="var(--art-b)" {...INK} />
    <circle cx="228" cy="100" r="7" fill="var(--art-wash)" {...INK} />
    <line x1="252" y1="100" x2="340" y2="100" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    {/* the chain down to the anchor */}
    <path d="M222 104 C200 120 180 132 176 150" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
    <circle cx="176" cy="160" r="11" fill="none" {...INK} strokeWidth="5" />
    <path d="M140 210 C150 242 202 242 212 210" fill="none" stroke="var(--art-ink)" strokeWidth="18" strokeLinecap="round" />
    <path d="M140 210 C150 242 202 242 212 210" fill="none" stroke="var(--art-c)" strokeWidth="11" strokeLinecap="round" />
    <rect x="169" y="170" width="14" height="66" rx="7" fill="var(--art-c)" {...INK} />
    <rect x="150" y="180" width="52" height="12" rx="6" fill="var(--art-c)" {...INK} />
    {/* a shelf of too many choices */}
    {[150, 230].map((y) => (
      <line key={y} x1="430" y1={y} x2="740" y2={y} {...INK} strokeWidth="5" />
    ))}
    {[0, 1].map((row) =>
      [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 442 + i * 42;
        const base = row === 0 ? 150 : 230;
        const fill = ["var(--art-a)", "var(--art-c)", "var(--art-b)", "var(--art-soft)"][(i + row * 2) % 4];
        return (
          <g key={`${row}-${i}`}>
            <rect x={x} y={base - 44} width="32" height="44" rx="6" fill={fill} {...INK} strokeWidth="2.5" />
            <rect x={x + 3} y={base - 54} width="26" height="12" rx="3" fill="var(--art-paper)" {...INK} strokeWidth="2.5" />
          </g>
        );
      }),
    )}
  </svg>
);

/** Nudges: a shelf with fruit placed at eye level and snacks lower down, and someone reaching for the fruit. */
const EyeLevelNudge: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the shelving unit */}
    <rect x="150" y="40" width="380" height="204" rx="10" fill="var(--art-paper)" {...INK} />
    {[116, 180].map((y) => (
      <line key={y} x1="150" y1={y} x2="530" y2={y} {...INK} />
    ))}
    {/* fruit at eye level */}
    {[190, 248, 306, 364, 422, 480].map((x, i) => (
      <g key={x}>
        <circle cx={x} cy="94" r="20" fill={i % 2 === 0 ? "var(--art-a)" : "var(--art-b)"} {...INK} />
        <path d={`M${x} 74 C${x + 2} 66 ${x + 6} 62 ${x + 10} 60`} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    {/* snacks further down */}
    {[176, 236, 296, 356, 416, 476].map((x) => (
      <g key={x}>
        <path d={`M${x} 172 L${x + 4} 140 H${x + 32} L${x + 36} 172 Z`} fill="var(--art-soft)" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d={`M${x} 236 L${x + 4} 204 H${x + 32} L${x + 36} 236 Z`} fill="var(--art-soft)" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    ))}
    {/* a shopper reaching up */}
    <rect x="610" y="130" width="84" height="114" rx="40" fill="var(--art-c)" {...INK} />
    <circle cx="652" cy="98" r="28" fill="var(--art-soft)" {...INK} />
    <circle cx="640" cy="94" r="3" fill="var(--art-ink)" />
    <path d="M620 160 C590 150 570 126 548 108" fill="none" stroke="var(--art-ink)" strokeWidth="16" strokeLinecap="round" />
    <path d="M620 160 C590 150 570 126 548 108" fill="none" stroke="var(--art-c)" strokeWidth="10" strokeLinecap="round" />
  </svg>
);

/** Dark patterns: a screen with a huge bright button and a faint small link that leads into a long maze. */
const DarkPatternMaze: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the screen */}
    <rect x="110" y="40" width="360" height="200" rx="14" fill="var(--art-paper)" {...INK} />
    <line x1="110" y1="74" x2="470" y2="74" {...INK} />
    {[134, 154, 174].map((x) => (
      <circle key={x} cx={x} cy="57" r="5" fill="var(--art-soft)" stroke="var(--art-ink)" strokeWidth="2" />
    ))}
    {/* the big friendly button */}
    <rect x="170" y="104" width="240" height="64" rx="32" fill="var(--art-a)" {...INK} />
    <line x1="230" y1="136" x2="350" y2="136" stroke="var(--art-paper)" strokeWidth="8" strokeLinecap="round" />
    {/* the tiny way out */}
    <line x1="268" y1="204" x2="312" y2="204" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
    {/* the long way round */}
    <path
      d="M318 204 H440 V150 H510 V92 H570 V200 H630 V120 H690 V214 H736"
      fill="none"
      stroke="var(--art-c)"
      strokeWidth="6"
      strokeDasharray="12 10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {[
      [510, 92],
      [570, 200],
      [630, 120],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="9" fill="var(--art-b)" {...INK} />
    ))}
    <rect x="718" y="196" width="36" height="36" rx="8" fill="var(--art-soft)" {...INK} />
  </svg>
);

/** Negotiation: two people at a table, an offer card on it, and above them a range bar where the first offer pulls the deal its way. */
const NegotiationTable: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the range of possible deals */}
    <line x1="260" y1="70" x2="540" y2="70" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    {[260, 540].map((x) => (
      <line key={x} x1={x} y1="56" x2={x} y2="84" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    ))}
    <path d="M318 40 C318 26 346 26 346 40 C346 52 332 60 332 70 C332 60 318 52 318 40 Z" fill="var(--art-a)" {...INK} />
    <circle cx="370" cy="70" r="11" fill="var(--art-b)" {...INK} />
    {/* two negotiators */}
    <rect x="84" y="136" width="90" height="110" rx="42" fill="var(--art-a)" {...INK} />
    <circle cx="129" cy="108" r="28" fill="var(--art-soft)" {...INK} />
    <circle cx="140" cy="104" r="3" fill="var(--art-ink)" />
    <rect x="626" y="136" width="90" height="110" rx="42" fill="var(--art-c)" {...INK} />
    <circle cx="671" cy="108" r="28" fill="var(--art-soft)" {...INK} />
    <circle cx="660" cy="104" r="3" fill="var(--art-ink)" />
    {/* the table and the opening offer */}
    <rect x="190" y="174" width="420" height="16" rx="6" fill="var(--art-b)" {...INK} />
    {[226, 574].map((x) => (
      <line key={x} x1={x} y1="190" x2={x} y2="244" {...INK} strokeWidth="6" />
    ))}
    <g transform="translate(280 160) rotate(-6)">
      <rect x="-30" y="-12" width="60" height="22" rx="4" fill="var(--art-paper)" {...INK} />
      <line x1="-18" y1="-1" x2="18" y2="-1" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" />
    </g>
  </svg>
);

/** Propaganda: a radio mast sends waves across a valley, reaching the near houses while a ridge shades the far ones. */
const RadioReach: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* broadcast waves */}
    {[46, 84, 122, 160].map((r) => (
      <path
        key={r}
        d={`M${150 + r * Math.cos(-0.2)} ${74 + r * Math.sin(-0.2)} A${r} ${r} 0 0 1 ${150 + r * Math.cos(0.45)} ${74 + r * Math.sin(0.45)}`}
        fill="none"
        stroke="var(--art-a)"
        strokeWidth="5"
        strokeLinecap="round"
        opacity={1 - r / 300}
      />
    ))}
    {/* the land and the ridge */}
    <path d="M-10 290 V206 C120 196 300 196 420 214 C460 130 500 96 540 96 C580 96 610 150 640 200 C680 196 740 196 810 200 V290 Z" fill="var(--art-soft)" {...INK} />
    {/* the mast */}
    <path d="M126 204 L150 74 L174 204" fill="none" {...INK} strokeWidth="5" />
    {[110, 146, 178].map((y) => {
      const half = ((y - 74) / 130) * 24;
      return <line key={y} x1={150 - half} y1={y} x2={150 + half} y2={y} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />;
    })}
    <circle cx="150" cy="70" r="10" fill="var(--art-b)" {...INK} />
    {/* houses: two within reach, two behind the ridge */}
    {[
      { x: 262, y: 200, fill: "var(--art-b)" },
      { x: 340, y: 202, fill: "var(--art-a)" },
      { x: 646, y: 200, fill: "var(--art-paper)" },
      { x: 712, y: 200, fill: "var(--art-paper)" },
    ].map(({ x, y, fill }) => (
      <g key={x}>
        <rect x={x - 20} y={y - 28} width="40" height="30" rx="3" fill={fill} {...INK} />
        <path d={`M${x - 26} ${y - 26} L${x} ${y - 48} L${x + 26} ${y - 26} Z`} fill="var(--art-c)" {...INK} />
      </g>
    ))}
  </svg>
);

/** Misinformation: a network of people where one false story branches through a few links while most nodes never see it. */
const SpreadNetwork: Art = ({ className }) => {
  const nodes: [number, number][] = [
    [110, 140], [190, 80], [200, 196], [290, 132], [330, 58], [360, 214], [430, 112], [470, 190],
    [520, 60], [560, 140], [620, 210], [640, 86], [700, 160], [250, 236], [420, 250], [690, 236],
  ];
  const faint: [number, number][] = [
    [0, 1], [0, 2], [1, 4], [2, 13], [3, 5], [4, 8], [5, 14], [6, 8], [7, 10], [8, 11], [9, 12], [10, 15], [11, 12], [12, 15], [2, 5], [6, 9],
  ];
  const cascade: [number, number][] = [
    [0, 3], [3, 6], [3, 4], [6, 7], [6, 9], [9, 11],
  ];
  const lit = new Set([0, 3, 4, 6, 7, 9, 11]);
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {faint.map(([a, b]) => (
        <line key={`f${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
      ))}
      {cascade.map(([a, b]) => (
        <line key={`c${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" />
      ))}
      {nodes.map(([x, y], i) =>
        lit.has(i) ? (
          <circle key={i} cx={x} cy={y} r={i === 0 ? 20 : 15} fill={i === 0 ? "var(--art-b)" : "var(--art-a)"} {...INK} />
        ) : (
          <circle key={i} cx={x} cy={y} r="12" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="2.5" opacity="0.7" />
        ),
      )}
    </svg>
  );
};

/** Correcting false beliefs: a puzzle with a gap where a wrong piece was removed, and a new piece of explanation sliding in to fill it. */
const FillTheGap: Art = ({ className }) => {
  const tiles: [number, number][] = [
    [260, 60], [350, 60], [260, 140], [350, 140], [440, 140],
  ];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* the story so far */}
      <rect x="248" y="48" width="294" height="184" rx="14" fill="var(--art-soft)" {...INK} />
      {tiles.map(([x, y], i) => (
        <rect key={i} x={x + 2} y={y + 2} width="86" height="76" rx="8" fill={["var(--art-a)", "var(--art-c)", "var(--art-c)", "var(--art-a)", "var(--art-c)"][i]} {...INK} />
      ))}
      {/* the gap left by the retracted claim */}
      <rect x="442" y="62" width="86" height="76" rx="8" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round" />
      {/* the discarded piece */}
      <g transform="translate(134 186) rotate(-16)">
        <rect x="-40" y="-34" width="80" height="68" rx="8" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" opacity="0.6" />
        <path d="M-14 -12 L14 12 M14 -12 L-14 12" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      </g>
      {/* the alternative explanation arriving */}
      <path d="M640 106 C626 70 590 62 548 82" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" />
      <path d="M552 68 L540 86 L560 92" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(660 150) rotate(10)">
        <rect x="-43" y="-38" width="86" height="76" rx="8" fill="var(--art-b)" {...INK} />
        <circle cx="0" cy="0" r="14" fill="var(--art-paper)" {...INK} />
      </g>
    </svg>
  );
};

/** Coercive control: a balloon held down by many strings to pegs, two of them already untied and curling free. */
const TetheredBalloon: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="240" x2="720" y2="240" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* strings still holding */}
    {[300, 400, 500].map((x) => (
      <path key={x} d={`M400 160 C${(400 + x) / 2} 190 ${x} 206 ${x} 226`} fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    ))}
    {/* strings already loosened */}
    <path d="M396 160 C360 176 330 170 300 184 C280 194 262 186 248 174" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeDasharray="4 7" strokeLinecap="round" />
    <path d="M404 160 C440 176 470 170 500 184 C520 194 538 186 552 174" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeDasharray="4 7" strokeLinecap="round" />
    {/* pegs */}
    {[200, 300, 400, 500, 600].map((x, i) => (
      <rect key={x} x={x - 11} y="218" width="22" height="28" rx="5" fill={i === 0 || i === 4 ? "var(--art-paper)" : "var(--art-c)"} {...INK} />
    ))}
    {/* the balloon */}
    <ellipse cx="400" cy="96" rx="50" ry="60" fill="var(--art-a)" {...INK} />
    <path d="M392 160 L400 152 L408 160 Z" fill="var(--art-a)" {...INK} />
    {/* open sky ahead */}
    <path d="M470 70 C540 44 600 52 660 76" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    <circle cx="690" cy="88" r="24" fill="var(--art-b)" {...INK} />
  </svg>
);

/** High-control groups: a wide road that narrows towards a closed enclosure, with a side path branching off towards an open tree. */
const NarrowingPath: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* distant hills */}
    <path d="M-10 150 C140 110 260 120 360 140 C460 116 600 104 810 140 V290 H-10 Z" fill="var(--art-soft)" />
    {/* the road narrowing */}
    <path d="M250 252 L550 252 L414 112 L386 112 Z" fill="var(--art-paper)" {...INK} />
    <path d="M400 240 L400 210 M400 186 L400 164 M400 144 L400 130" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
    {/* the enclosure at its end */}
    <rect x="336" y="66" width="128" height="50" rx="8" fill="var(--art-c)" {...INK} />
    {[356, 380, 404, 428, 448].map((x) => (
      <line key={x} x1={x} y1="56" x2={x} y2="74" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    ))}
    <rect x="386" y="88" width="28" height="28" rx="4" fill="var(--art-ink)" opacity="0.7" />
    {/* a way out */}
    <path d="M486 186 C560 170 600 170 650 160" fill="none" stroke="var(--art-b)" strokeWidth="12" strokeLinecap="round" />
    <path d="M486 186 C560 170 600 170 650 160" fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />
    <rect x="680" y="128" width="12" height="40" rx="3" fill="var(--art-c)" {...INK} />
    <circle cx="686" cy="104" r="34" fill="var(--art-a)" {...INK} />
  </svg>
);

/** Gaslighting: a fogged mirror where one clear wiped stripe shows the reflection, beside a notebook of one's own records. */
const FoggedMirror: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <g transform="translate(-70 0)">
      {/* stand */}
      <path d="M360 214 L340 248 M440 214 L460 248" fill="none" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
      {/* the mirror and its reflection */}
      <ellipse cx="400" cy="128" rx="82" ry="94" fill="var(--art-c)" {...INK} />
      <ellipse cx="400" cy="128" rx="66" ry="78" fill="var(--art-paper)" {...INK} />
      <circle cx="400" cy="116" r="22" fill="var(--art-a)" {...INK} />
      <path d="M370 194 C370 162 430 162 430 194 Z" fill="var(--art-a)" {...INK} />
      {/* fog above and below one wiped-clear band */}
      <path d="M339.8 96 A66 78 0 0 1 460.2 96 Z" fill="var(--art-line)" />
      <path d="M334.8 140 A66 78 0 1 0 465.2 140 Z" fill="var(--art-line)" />
      <ellipse cx="400" cy="128" rx="66" ry="78" fill="none" {...INK} />
    </g>
    {/* the notebook */}
    <g transform="translate(540 140) rotate(6)">
      <rect x="-48" y="-62" width="96" height="124" rx="8" fill="var(--art-paper)" {...INK} />
      <line x1="-30" y1="-62" x2="-30" y2="62" stroke="var(--art-a)" strokeWidth="3" />
      {[-34, -14, 6, 26].map((y) => (
        <line key={y} x1="-20" y1={y} x2="32" y2={y} stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
      ))}
    </g>
    <g transform="translate(616 128) rotate(30)">
      <rect x="-6" y="-48" width="12" height="80" rx="4" fill="var(--art-b)" {...INK} />
      <path d="M-6 32 L0 46 L6 32 Z" fill="var(--art-ink)" />
    </g>
  </svg>
);

/** Interrogation: an empty chair at a table under a desk lamp, a clock showing the hours, and a sheet with a pen. */
const LampAndChair: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="244" x2="760" y2="244" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* clock on the wall */}
    <circle cx="140" cy="76" r="34" fill="var(--art-paper)" {...INK} />
    <path d="M140 76 L140 54 M140 76 L156 86" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    {/* the light falling on the table */}
    <path d="M488 112 L532 112 L610 178 L380 178 Z" fill="var(--art-b)" opacity="0.35" />
    {/* the empty chair */}
    <rect x="186" y="84" width="16" height="104" rx="6" fill="var(--art-c)" {...INK} />
    <rect x="186" y="170" width="96" height="16" rx="6" fill="var(--art-c)" {...INK} />
    {[194, 272].map((x) => (
      <line key={x} x1={x} y1="186" x2={x} y2="244" {...INK} strokeWidth="6" />
    ))}
    {/* the table */}
    <rect x="320" y="178" width="320" height="16" rx="6" fill="var(--art-a)" {...INK} />
    {[346, 614].map((x) => (
      <line key={x} x1={x} y1="194" x2={x} y2="244" {...INK} strokeWidth="6" />
    ))}
    {/* the sheet and the pen */}
    <path d="M410 176 L420 160 L500 160 L494 176 Z" fill="var(--art-paper)" {...INK} />
    <line x1="456" y1="168" x2="488" y2="168" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <line x1="430" y1="170" x2="470" y2="150" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    {/* the lamp */}
    <ellipse cx="590" cy="174" rx="28" ry="6" fill="var(--art-c)" {...INK} />
    <path d="M590 170 L600 104 L540 72" fill="none" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="600" cy="104" r="6" fill="var(--art-paper)" {...INK} />
    <path d="M552 62 L524 116 L494 112 L472 84 Z" fill="var(--art-b)" {...INK} transform="rotate(-8 510 90)" />
  </svg>
);

/** Lie detection by people: two identical faces, one honest and one lying, with a coin flipping between them for the near-chance guess. */
const CoinTossFaces: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* two people who look the same */}
    {[
      { x: 170, body: "var(--art-a)" },
      { x: 630, body: "var(--art-c)" },
    ].map(({ x, body }) => (
      <g key={x}>
        <rect x={x - 54} y="168" width="108" height="80" rx="44" fill={body} {...INK} />
        <circle cx={x} cy="116" r="54" fill="var(--art-soft)" {...INK} />
        <circle cx={x - 18} cy="108" r="4.5" fill="var(--art-ink)" />
        <circle cx={x + 18} cy="108" r="4.5" fill="var(--art-ink)" />
        <line x1={x - 14} y1="136" x2={x + 14} y2="136" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
      </g>
    ))}
    {/* the toss */}
    <path d="M326 236 C334 50 466 50 474 236" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
    <g transform="translate(400 108) rotate(-18)">
      <ellipse cx="0" cy="6" rx="40" ry="16" fill="var(--art-ink)" opacity="0.8" />
      <ellipse cx="0" cy="0" rx="40" ry="16" fill="var(--art-b)" {...INK} />
      <ellipse cx="0" cy="0" rx="24" ry="8" fill="none" stroke="var(--art-paper)" strokeWidth="3" />
    </g>
    {[
      [352, 72],
      [448, 66],
    ].map(([x, y]) => (
      <path key={x} d={`M${x} ${y} l${x < 400 ? -12 : 12} -10`} stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" />
    ))}
  </svg>
);

/** Lie detection by instruments: a polygraph drawing wavy lines, and a field of dots where screening flags many innocent people for each real case. */
const PolygraphScreening: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the machine */}
    <rect x="70" y="104" width="180" height="116" rx="14" fill="var(--art-c)" {...INK} />
    {[110, 160].map((x) => (
      <g key={x}>
        <circle cx={x} cy="146" r="18" fill="var(--art-paper)" {...INK} />
        <line x1={x} y1="146" x2={x + 10} y2="134" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    <rect x="98" y="182" width="124" height="14" rx="7" fill="var(--art-soft)" {...INK} />
    {/* the paper strip with three traces */}
    <rect x="250" y="120" width="250" height="84" rx="4" fill="var(--art-paper)" {...INK} />
    {[138, 162, 186].map((y, i) => (
      <path
        key={y}
        d={`M262 ${y} q12 -${8 + i * 2} 24 0 t24 0 t24 0 q12 -${16 + i * 2} 24 0 t24 0 t24 0 t24 0 t24 0 t24 0`}
        fill="none"
        stroke={["var(--art-a)", "var(--art-b)", "var(--art-c)"][i]}
        strokeWidth="3"
        strokeLinecap="round"
      />
    ))}
    {/* screening a crowd: many flags, one real case */}
    {[0, 1, 2, 3, 4].map((row) =>
      [0, 1, 2, 3, 4, 5].map((col) => {
        const x = 570 + col * 34;
        const y = 76 + row * 32;
        const real = row === 2 && col === 3;
        const flagged = real || (row === 0 && col === 1) || (row === 1 && col === 4) || (row === 3 && col === 0) || (row === 4 && col === 2) || (row === 3 && col === 5);
        return (
          <g key={`${row}-${col}`}>
            {flagged && <circle cx={x} cy={y} r="14" fill="none" stroke="var(--art-b)" strokeWidth="4" />}
            <circle cx={x} cy={y} r="7" fill={real ? "var(--art-a)" : "var(--art-soft)"} stroke="var(--art-ink)" strokeWidth="2" />
          </g>
        );
      }),
    )}
  </svg>
);

/** Resisting persuasion: someone under an umbrella as small speech bubbles bounce off it. */
const UmbrellaResistance: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="248" x2="720" y2="248" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* the person */}
    <rect x="356" y="174" width="80" height="74" rx="36" fill="var(--art-c)" {...INK} />
    <circle cx="396" cy="148" r="24" fill="var(--art-soft)" {...INK} />
    {/* the umbrella */}
    <path d="M430 112 L430 196 C430 210 446 210 446 198" fill="none" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <path d="M300 112 C310 60 370 40 430 40 C490 40 550 60 560 112 C538 100 518 100 495 112 C474 100 452 100 430 112 C408 100 386 100 365 112 C344 100 322 100 300 112 Z" fill="var(--art-a)" {...INK} />
    <circle cx="430" cy="36" r="5" fill="var(--art-ink)" />
    {/* incoming messages and their bounce */}
    {[
      { x: 196, y: 56, r: -12 },
      { x: 150, y: 128, r: 8 },
      { x: 640, y: 62, r: 10 },
    ].map(({ x, y, r }) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
        <path d="M-30 -18 H30 A8 8 0 0 1 38 -10 V10 A8 8 0 0 1 30 18 H-6 L-18 30 L-16 18 H-30 A8 8 0 0 1 -38 10 V-10 A8 8 0 0 1 -30 -18 Z" fill="var(--art-b)" {...INK} />
      </g>
    ))}
    <path d="M234 62 C268 60 294 62 312 70 C292 90 240 108 192 122" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="3 8" strokeLinecap="round" opacity="0.6" />
    <path d="M602 68 C580 64 564 66 550 72 C574 94 620 112 692 124" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="3 8" strokeLinecap="round" opacity="0.6" />
  </svg>
);

/** Inoculation: a small weakened dose meets a shield first, so the full-strength version later bounces away. */
const InoculationShield: Art = ({ className }) => {
  const spikes = (cx: number, cy: number, r: number, len: number, fill: string, opacity = 1) => (
    <g opacity={opacity}>
      {Array.from({ length: 10 }, (_, i) => {
        const t = (i / 10) * Math.PI * 2;
        return (
          <g key={i}>
            <line x1={cx + r * Math.cos(t)} y1={cy + r * Math.sin(t)} x2={cx + (r + len) * Math.cos(t)} y2={cy + (r + len) * Math.sin(t)} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
            <circle cx={cx + (r + len) * Math.cos(t)} cy={cy + (r + len) * Math.sin(t)} r={len / 3} fill={fill} stroke="var(--art-ink)" strokeWidth="2" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={r} fill={fill} {...INK} />
    </g>
  );
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* the small, weakened dose */}
      <g transform="translate(130 120) rotate(-30)">
        <rect x="-18" y="-50" width="36" height="92" rx="12" fill="var(--art-paper)" {...INK} />
        <rect x="-18" y="6" width="36" height="36" rx="10" fill="var(--art-soft)" />
        <rect x="-22" y="-62" width="44" height="16" rx="5" fill="var(--art-c)" {...INK} />
      </g>
      <path d="M176 160 C210 180 240 180 270 170" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" />
      {spikes(290, 160, 13, 8, "var(--art-soft)", 0.8)}
      {/* the shield */}
      <path d="M400 46 C440 62 470 64 494 62 C496 140 470 200 400 238 C330 200 304 140 306 62 C330 64 360 62 400 46 Z" fill="var(--art-c)" {...INK} />
      <path d="M400 104 V172 M366 138 H434" stroke="var(--art-paper)" strokeWidth="14" strokeLinecap="round" />
      {/* the full-strength argument turned away */}
      <path d="M560 150 C530 134 520 110 540 84 C556 64 590 58 620 66" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" opacity="0.6" />
      {spikes(660, 90, 30, 14, "var(--art-a)")}
    </svg>
  );
};

/** Media literacy: lateral reading, leaving one page to check it against others open side by side. */
const LateralReading: Art = ({ className }) => {
  const page = (x: number, y: number, w: number, h: number, fill: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill="var(--art-paper)" {...INK} />
      <path d={`M${x} ${y + 28} H${x + w}`} {...INK} />
      <rect x={x + 16} y={y + 44} width={w - 32} height={h * 0.3} rx="6" fill={fill} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={x + 16} y1={y + 60 + h * 0.3 + i * 16} x2={x + w - 16 - i * 18} y2={y + 60 + h * 0.3 + i * 16} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
      ))}
    </g>
  );
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {page(84, 70, 170, 150, "var(--art-c)")}
      {page(546, 70, 170, 150, "var(--art-b)")}
      {page(300, 40, 200, 196, "var(--art-a)")}
      {/* looking sideways */}
      {[
        { d: "M300 120 C286 110 274 110 262 118", tip: "M270 108 L260 119 L274 126" },
        { d: "M500 120 C514 110 526 110 538 118", tip: "M530 108 L540 119 L526 126" },
      ].map(({ d, tip }) => (
        <g key={d}>
          <path d={d} fill="none" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
          <path d={tip} fill="none" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      {/* checked against the others */}
      <circle cx="700" cy="82" r="22" fill="var(--art-a)" {...INK} />
      <path d="M690 82 L698 90 L712 74" fill="none" stroke="var(--art-paper)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-cialdini-framework-and-evidence": CialdiniFramework,
  "w1-l2-reciprocity-and-commitment": ReciprocityCommitment,
  "w1-l3-social-proof-authority-liking-scarcity": SocialProofTowels,
  "w2-l1-elaboration-likelihood-model": TwoRoutes,
  "w2-l2-hsm-source-and-message-factors": SleeperEffect,
  "w2-l3-framing-and-priming": FramingTwoFrames,
  "w3-l1-sequential-compliance-techniques": FootInTheDoor,
  "w3-l2-advertising-psychology": AdvertisingBillboard,
  "w3-l3-pricing-anchoring-choice": PricingAnchor,
  "w4-l1-behavioural-design-and-nudges": EyeLevelNudge,
  "w4-l2-dark-patterns": DarkPatternMaze,
  "w4-l3-negotiation-research": NegotiationTable,
  "w5-l1-propaganda-history-and-mechanisms": RadioReach,
  "w5-l2-why-misinformation-spreads": SpreadNetwork,
  "w5-l3-correcting-false-beliefs": FillTheGap,
  "w6-l1-coercive-control-in-relationships": TetheredBalloon,
  "w6-l2-cults-thought-reform-undue-influence": NarrowingPath,
  "w6-l3-gaslighting": FoggedMirror,
  "w7-l1-interrogation-and-false-confessions": LampAndChair,
  "w7-l2-lie-detection-by-people": CoinTossFaces,
  "w7-l3-lie-detection-by-instruments": PolygraphScreening,
  "w8-l1-resisting-persuasion": UmbrellaResistance,
  "w8-l2-inoculation-theory": InoculationShield,
  "w8-l3-media-literacy-and-ethics-of-influence": LateralReading,
};
