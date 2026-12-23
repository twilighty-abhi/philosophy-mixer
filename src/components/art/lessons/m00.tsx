import { BANNER, INK, type Art } from "../kit";

/** Retrieval practice and spacing: a memory curve that falls, with reviews lifting it back up at widening gaps. */
const RetrievalAndSpacing: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* faint calendar grid */}
    {[160, 260, 360, 460, 560, 660].map((x) => (
      <line key={x} x1={x} y1="40" x2={x} y2="236" stroke="var(--art-line)" strokeWidth="2" />
    ))}
    <line x1="80" y1="236" x2="740" y2="236" {...INK} />
    {/* the forgetting curve with three reviews */}
    <path
      d="M80 70 C120 150 150 190 200 200 L200 74 C250 120 290 150 360 160 L360 76 C440 100 520 122 620 132 L620 78 C670 86 710 92 740 96"
      fill="none"
      stroke="var(--art-a)"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* review markers: closed book, then recall */}
    {[200, 360, 620].map((x, i) => (
      <g key={x}>
        <line x1={x} y1="74" x2={x} y2="236" stroke="var(--art-b)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
        <circle cx={x} cy={74 + i * 2} r="13" fill="var(--art-b)" {...INK} />
      </g>
    ))}
    {/* closed book */}
    <g transform="translate(96 190) rotate(-8)">
      <rect x="0" y="0" width="74" height="34" rx="6" fill="var(--art-c)" {...INK} />
      <rect x="6" y="-12" width="74" height="18" rx="5" fill="var(--art-paper)" {...INK} />
      <line x1="18" y1="17" x2="56" y2="17" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    </g>
    {/* a thought lifting out of the head: recall */}
    <g transform="translate(688 150)">
      <circle cx="0" cy="34" r="26" fill="var(--art-soft)" {...INK} />
      <circle cx="16" cy="-8" r="6" fill="var(--art-paper)" {...INK} />
      <circle cx="30" cy="-30" r="10" fill="var(--art-paper)" {...INK} />
      <circle cx="52" cy="-62" r="20" fill="var(--art-b)" {...INK} />
    </g>
  </svg>
);

/** One of three practice shapes, centred on (cx, cy): 0 square, 1 circle, 2 triangle. */
function practiceShape(kind: number, cx: number, cy: number, key: string) {
  if (kind === 0) return <rect key={key} x={cx - 20} y={cy - 20} width="40" height="40" rx="8" fill="var(--art-c)" {...INK} />;
  if (kind === 1) return <circle key={key} cx={cx} cy={cy} r="21" fill="var(--art-a)" {...INK} />;
  return <path key={key} d={`M${cx} ${cy - 22} L${cx + 23} ${cy + 19} L${cx - 23} ${cy + 19} Z`} fill="var(--art-b)" {...INK} />;
}

/** Interleaving: tidy one-shape stacks on the left give way to a bumpy path of shuffled shapes that asks "which kind is this?". */
const Interleaving: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="64" y1="226" x2="262" y2="226" {...INK} />
    {/* blocked practice: three neat stacks, one kind each */}
    {[0, 1, 2].map((kind, col) => [0, 1, 2].map((row) => practiceShape(kind, 100 + col * 62, 202 - row * 48, `b${col}${row}`)))}
    {/* the switch */}
    <path d="M278 132 C300 108 322 108 342 128" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
    <path d="M330 128 L344 132 L346 117" fill="none" {...INK} />
    {/* interleaved practice: a bumpy road of mixed kinds */}
    <path d="M372 226 C420 214 450 236 500 220 C550 204 580 232 630 216 C670 204 700 222 740 214" fill="none" stroke="var(--art-soft)" strokeWidth="14" strokeLinecap="round" />
    {[1, 0, 2, 1, 2, 0].map((kind, i) => practiceShape(kind, 396 + i * 58, [190, 178, 194, 168, 186, 170][i], `m${i}`))}
    {/* which one is next? */}
    <circle cx="704" cy="118" r="4" fill="var(--art-paper)" {...INK} />
    <circle cx="688" cy="96" r="7" fill="var(--art-paper)" {...INK} />
    <circle cx="648" cy="66" r="28" fill="var(--art-paper)" {...INK} />
    <text x="648" y="78" textAnchor="middle" fontSize="34" fontWeight="700" fill="var(--art-ink)">?</text>
  </svg>
);

/** Reading a paper: a page with three pass tabs and a magnifier on its Method lines, beside a stack of papers (a review) and a clock. */
const ReadingAPaper: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* a stack of papers: reviews pool many studies */}
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${96 + i * 14} ${92 - i * 12}) rotate(${-8 + i * 5})`}>
        <rect width="104" height="136" rx="8" fill="var(--art-paper)" {...INK} />
        {[28, 46, 64].map((y) => (
          <line key={y} x1="18" y1={y} x2="86" y2={y} stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
        ))}
      </g>
    ))}
    {/* three passes: coloured tabs peeking out of the page */}
    {["var(--art-a)", "var(--art-b)", "var(--art-c)"].map((fill, i) => (
      <rect key={fill} x="272" y={74 + i * 44} width="44" height="24" rx="6" fill={fill} {...INK} />
    ))}
    {/* the paper being read */}
    <rect x="300" y="40" width="200" height="206" rx="10" fill="var(--art-paper)" {...INK} />
    <rect x="322" y="60" width="118" height="12" rx="6" fill="var(--art-a)" />
    <rect x="322" y="84" width="156" height="34" rx="6" fill="var(--art-soft)" />
    {[136, 152, 168].map((y) => (
      <line key={y} x1="322" y1={y} x2="478" y2={y} stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
    ))}
    {[[326, 30], [352, 18], [378, 40], [404, 26]].map(([x, h]) => (
      <rect key={x} x={x} y={226 - h} width="16" height={h} rx="3" fill="var(--art-c)" />
    ))}
    {/* magnifier on the Method */}
    <line x1="514" y1="182" x2="556" y2="224" stroke="var(--art-ink)" strokeWidth="16" strokeLinecap="round" />
    <line x1="514" y1="182" x2="556" y2="224" stroke="var(--art-b)" strokeWidth="8" strokeLinecap="round" />
    <circle cx="482" cy="150" r="44" fill="var(--art-paper)" {...INK} strokeWidth="6" />
    <line x1="456" y1="140" x2="508" y2="140" stroke="var(--art-c)" strokeWidth="8" strokeLinecap="round" />
    <line x1="456" y1="162" x2="494" y2="162" stroke="var(--art-c)" strokeWidth="8" strokeLinecap="round" />
    {/* a clock: each pass takes longer */}
    <circle cx="664" cy="122" r="46" fill="var(--art-paper)" {...INK} />
    <path d="M664 122 L664 76 A46 46 0 0 1 704 99 Z" fill="var(--art-soft)" />
    <circle cx="664" cy="122" r="46" fill="none" {...INK} />
    <line x1="664" y1="122" x2="664" y2="90" {...INK} strokeWidth="4" />
    <line x1="664" y1="122" x2="688" y2="134" {...INK} strokeWidth="4" />
    <circle cx="664" cy="122" r="5" fill="var(--art-ink)" />
  </svg>
);

/** Statistics: a forest plot of studies (wide intervals for small ones, a diamond for the pooled result) beside two overlapping curves with the gap measured. */
const PValuesEffectSizes: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* line of no effect */}
    <line x1="230" y1="40" x2="230" y2="240" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" />
    {[
      { y: 62, lo: 150, hi: 350, m: 248, s: 12 },
      { y: 102, lo: 214, hi: 300, m: 258, s: 22 },
      { y: 142, lo: 110, hi: 400, m: 270, s: 10 },
      { y: 182, lo: 232, hi: 292, m: 262, s: 26 },
    ].map(({ y, lo, hi, m, s }) => (
      <g key={y}>
        <line x1={lo} y1={y} x2={hi} y2={y} {...INK} />
        <line x1={lo} y1={y - 9} x2={lo} y2={y + 9} {...INK} />
        <line x1={hi} y1={y - 9} x2={hi} y2={y + 9} {...INK} />
        <rect x={m - s / 2} y={y - s / 2} width={s} height={s} rx="3" fill="var(--art-a)" {...INK} />
      </g>
    ))}
    <path d="M236 224 L260 210 L284 224 L260 238 Z" fill="var(--art-b)" {...INK} />
    {/* how big? two overlapping curves and the gap between their peaks */}
    <line x1="470" y1="222" x2="750" y2="222" {...INK} />
    <path d="M480 222 C548 222 548 98 586 98 C624 98 624 222 692 222 Z" fill="var(--art-soft)" {...INK} />
    <path d="M534 222 C602 222 602 98 640 98 C678 98 678 222 742 222" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" />
    <line x1="586" y1="72" x2="640" y2="72" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    <line x1="586" y1="62" x2="586" y2="82" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    <line x1="640" y1="62" x2="640" y2="82" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    <line x1="586" y1="98" x2="586" y2="222" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="3 7" />
    <line x1="640" y1="98" x2="640" y2="222" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="3 7" />
  </svg>
);

/** A kite diamond centred on (x, y) with a bowed tail. */
function kite(x: number, y: number, fill: string) {
  return (
    <g key={x}>
      <path d={`M${x} ${y + 42} C${x - 10} ${y + 62} ${x + 14} ${y + 70} ${x + 2} ${y + 92}`} fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
      {[62, 80].map((dy) => (
        <path key={dy} d={`M${x - 8} ${y + dy - 6} L${x + 8} ${y + dy + 6} M${x + 8} ${y + dy - 6} L${x - 8} ${y + dy + 6}`} stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
      ))}
      <path d={`M${x} ${y - 36} L${x + 28} ${y} L${x} ${y + 42} L${x - 28} ${y} Z`} fill={fill} {...INK} />
      <path d={`M${x} ${y - 36} L${x} ${y + 42} M${x - 28} ${y} L${x + 28} ${y}`} stroke="var(--art-paper)" strokeWidth="2.5" />
    </g>
  );
}

/** Correlation and causation: a rising scatter plot, and two kites rising together because one hidden hand behind a hedge flies both. */
const CorrelationCausation: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the correlation */}
    <rect x="70" y="44" width="230" height="190" rx="12" fill="var(--art-paper)" {...INK} />
    <path d="M96 64 V210 H280" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {[[118, 188], [134, 196], [146, 170], [164, 178], [176, 150], [190, 162], [204, 136], [214, 154], [230, 118], [244, 128], [256, 98], [266, 112]].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="7" fill="var(--art-a)" />
    ))}
    {/* two kites, both flown from one hidden spool */}
    <line x1="470" y1="124" x2="570" y2="212" stroke="var(--art-ink)" strokeWidth="2" />
    <line x1="660" y1="110" x2="574" y2="212" stroke="var(--art-ink)" strokeWidth="2" />
    {kite(470, 82, "var(--art-a)")}
    {kite(660, 68, "var(--art-c)")}
    <line x1="420" y1="236" x2="740" y2="236" {...INK} />
    <path d="M488 236 C484 206 506 190 530 198 C540 170 590 166 604 194 C630 186 656 206 652 236 Z" fill="var(--art-soft)" {...INK} />
  </svg>
);

/** Replication: a plinth of findings where some pillars stand and others lean or have fallen, beside an open padlock and a sealed, pre-registered envelope. */
const ReplicationOpenScience: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="70" y="214" width="450" height="24" rx="6" fill="var(--art-soft)" {...INK} />
    {/* pillars that held up */}
    {[110, 196].map((x) => (
      <g key={x}>
        <rect x={x} y="82" width="44" height="132" rx="4" fill="var(--art-a)" {...INK} />
        <rect x={x - 8} y="66" width="60" height="18" rx="4" fill="var(--art-paper)" {...INK} />
      </g>
    ))}
    {/* one leaning */}
    <g transform="rotate(16 334 214)">
      <rect x="290" y="82" width="44" height="132" rx="4" fill="var(--art-b)" {...INK} />
      <rect x="282" y="66" width="60" height="18" rx="4" fill="var(--art-paper)" {...INK} />
    </g>
    {/* one that fell */}
    <rect x="372" y="186" width="120" height="28" rx="4" fill="var(--art-b)" {...INK} />
    <rect x="486" y="180" width="18" height="40" rx="4" fill="var(--art-paper)" {...INK} />
    {/* open data: an unlocked padlock */}
    <path d="M574 132 V96 C574 64 626 64 626 96 V104" fill="none" stroke="var(--art-ink)" strokeWidth="10" strokeLinecap="round" />
    <path d="M574 132 V96 C574 64 626 64 626 96 V104" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    <rect x="550" y="130" width="96" height="76" rx="12" fill="var(--art-c)" {...INK} />
    <circle cx="598" cy="160" r="9" fill="var(--art-paper)" {...INK} />
    <line x1="598" y1="168" x2="598" y2="184" stroke="var(--art-paper)" strokeWidth="6" strokeLinecap="round" />
    {/* pre-registration: a plan sealed before the data */}
    <rect x="672" y="138" width="88" height="62" rx="8" fill="var(--art-paper)" {...INK} />
    <path d="M672 144 L716 176 L760 144" fill="none" {...INK} />
    <circle cx="716" cy="176" r="15" fill="var(--art-a)" {...INK} />
    <path d="M709 176 L714 181 L724 170" fill="none" stroke="var(--art-paper)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-retrieval-and-spacing": RetrievalAndSpacing,
  "w1-l2-interleaving-and-learning-myths": Interleaving,
  "w1-l3-reading-a-paper": ReadingAPaper,
  "w2-l1-p-values-effect-sizes-cis": PValuesEffectSizes,
  "w2-l2-correlation-and-causation": CorrelationCausation,
  "w2-l3-replication-crisis-open-science": ReplicationOpenScience,
};
