import { BANNER, INK, type Art } from "../kit";

/** An abstract person: rounded body and circle head, standing with feet at (x, y). Children use a smaller h. */
function Person({ x, y, h = 1, body = "var(--art-a)", head = "var(--art-b)" }: { x: number; y: number; h?: number; body?: string; head?: string }) {
  const w = 52 * h;
  const bh = 72 * h;
  const r = 20 * h;
  return (
    <g>
      <rect x={x - w / 2} y={y - bh} width={w} height={bh} rx={22 * h} fill={body} {...INK} />
      <circle cx={x} cy={y - bh - r - 2 * h} r={r} fill={head} {...INK} />
    </g>
  );
}

/** A thick limb: a coloured line with an ink edge. */
function Limb({ d, color = "var(--art-a)" }: { d: string; color?: string }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="var(--art-ink)" strokeWidth="15" />
      <path d={d} stroke={color} strokeWidth="9" />
    </g>
  );
}

/** A small open arrowhead at (x, y), pointing along angle a (degrees). */
function Head({ x, y, a }: { x: number; y: number; a: number }) {
  return <path d="M-14 -9 L0 0 L-14 9" transform={`translate(${x} ${y}) rotate(${a})`} fill="none" {...INK} />;
}

/** Prenatal and newborn: a curled baby inside a round womb, with a voice's sound waves reaching it from outside. */
const PrenatalAndNewborn: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="290" cy="140" r="104" fill="var(--art-soft)" {...INK} />
    <circle cx="290" cy="140" r="84" fill="none" stroke="var(--art-paper)" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
    {/* the curled baby */}
    <ellipse cx="308" cy="162" rx="46" ry="34" transform="rotate(-20 308 162)" fill="var(--art-a)" {...INK} />
    <circle cx="256" cy="118" r="28" fill="var(--art-b)" {...INK} />
    <path d="M246 120 q6 5 12 0" fill="none" {...INK} />
    {/* the voice outside */}
    {[62, 96, 130].map((r) => (
      <path
        key={r}
        d={`M${640 - r * 0.848} ${118 - r * 0.53} A${r} ${r} 0 0 0 ${640 - r * 0.848} ${118 + r * 0.53}`}
        fill="none"
        stroke="var(--art-b)"
        strokeWidth="6"
        strokeLinecap="round"
      />
    ))}
    <line x1="580" y1="236" x2="700" y2="236" {...INK} />
    <Person x={640} y={236} h={1.25} body="var(--art-c)" head="var(--art-b)" />
  </svg>
);

/** Piaget and infant knowledge: a baby reaches under the first blanket while the toy has visibly moved under the second. */
const PiagetAndInfantKnowledge: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="228" x2="740" y2="228" {...INK} />
    {/* blanket A */}
    <path d="M210 228 C216 150 344 150 350 228 Z" fill="var(--art-c)" {...INK} />
    <path d="M250 200 q30 -18 60 0" fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    {/* blanket B, with the toy peeking out */}
    <circle cx="610" cy="213" r="15" fill="var(--art-b)" {...INK} />
    <path d="M460 228 C466 150 594 150 600 228 Z" fill="var(--art-a)" {...INK} />
    <path d="M500 200 q30 -18 60 0" fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    {/* the move, in full view */}
    <path d="M282 140 Q406 42 520 128" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
    <Head x={520} y={128} a={37} />
    {/* the baby reaching back to A */}
    <Limb d="M130 196 L196 184" color="var(--art-b)" />
    <Person x={112} y={228} h={0.72} body="var(--art-b)" head="var(--art-b)" />
  </svg>
);

/** Vygotsky and theory of mind: a figure thinks the chocolate is still in the first cupboard, though it was moved to the second. */
const VygotskyAndTheoryOfMind: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="750" y2="236" {...INK} />
    {/* cupboard one, closed */}
    <rect x="440" y="120" width="110" height="116" rx="10" fill="var(--art-c)" {...INK} />
    <line x1="495" y1="132" x2="495" y2="224" {...INK} />
    <circle cx="485" cy="178" r="4" fill="var(--art-ink)" />
    <circle cx="505" cy="178" r="4" fill="var(--art-ink)" />
    {/* cupboard two, open, with the chocolate */}
    <rect x="600" y="120" width="110" height="116" rx="10" fill="var(--art-a)" {...INK} />
    <rect x="614" y="134" width="82" height="88" rx="6" fill="var(--art-paper)" {...INK} />
    <path d="M710 124 L738 136 L738 222 L710 234 Z" fill="var(--art-a)" {...INK} />
    <rect x="630" y="190" width="50" height="26" rx="4" fill="var(--art-b)" {...INK} />
    <path d="M647 190 V216 M663 190 V216 M630 203 H680" stroke="var(--art-ink)" strokeWidth="2" />
    <path d="M495 106 Q575 40 650 104" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
    <Head x={650} y={104} a={42} />
    {/* the figure and his belief */}
    <Person x={150} y={236} h={1.2} />
    <circle cx="188" cy="98" r="6" fill="var(--art-paper)" {...INK} />
    <circle cx="210" cy="82" r="9" fill="var(--art-paper)" {...INK} />
    <circle cx="282" cy="80" r="48" fill="var(--art-paper)" {...INK} />
    <rect x="258" y="56" width="48" height="50" rx="5" fill="var(--art-c)" {...INK} />
    <line x1="282" y1="62" x2="282" y2="100" stroke="var(--art-ink)" strokeWidth="2" />
    <rect x="268" y="84" width="28" height="14" rx="3" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Attachment theory: a small figure clings to a soft, cushioned carer rather than the wire frame that holds the bottle. */
const AttachmentTheory: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="140" y1="236" x2="680" y2="236" {...INK} />
    {/* wire frame with bottle */}
    <circle cx="230" cy="82" r="30" fill="var(--art-paper)" {...INK} />
    <rect x="190" y="118" width="80" height="118" rx="14" fill="none" {...INK} />
    <path d="M210 118 V236 M230 118 V236 M250 118 V236 M190 148 H270 M190 178 H270 M190 208 H270" stroke="var(--art-ink)" strokeWidth="2" />
    <rect x="284" y="138" width="14" height="14" rx="5" fill="var(--art-b)" {...INK} />
    <rect x="276" y="150" width="30" height="52" rx="8" fill="var(--art-paper)" {...INK} />
    <rect x="281" y="174" width="20" height="23" rx="4" fill="var(--art-soft)" />
    {/* soft carer */}
    <rect x="480" y="116" width="110" height="120" rx="44" fill="var(--art-b)" {...INK} />
    <rect x="494" y="130" width="82" height="92" rx="34" fill="none" stroke="var(--art-paper)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
    <circle cx="535" cy="82" r="32" fill="var(--art-b)" {...INK} />
    {/* the small one holding on */}
    <ellipse cx="478" cy="190" rx="22" ry="30" fill="var(--art-a)" {...INK} />
    <circle cx="470" cy="146" r="17" fill="var(--art-c)" {...INK} />
    <Limb d="M488 180 L522 172" />
    {/* comfort */}
    <path d="M0 14 C-22 0 -14 -18 0 -8 C14 -18 22 0 0 14 Z" transform="translate(408 92) scale(1.3)" fill="var(--art-c)" {...INK} />
  </svg>
);

/** Attachment evidence and critiques: the thread from child to adult is braided from several strands, not one. */
const AttachmentEvidenceAndCritiques: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="740" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* other strands start from spools along the way */}
    {[
      { x: 260, c: "var(--art-b)", d: "M260 70 C260 150 330 176 410 178 S590 196 662 184" },
      { x: 390, c: "var(--art-ink)", d: "M390 70 C390 140 460 150 520 168 S620 178 662 178" },
      { x: 520, c: "var(--art-c)", d: "M520 70 C520 130 570 196 662 190" },
    ].map((s) => (
      <g key={s.x}>
        <path d={s.d} fill="none" stroke={s.c} strokeWidth={s.c === "var(--art-ink)" ? 4 : 6} strokeLinecap="round" />
        <circle cx={s.x} cy="60" r="13" fill={s.c === "var(--art-ink)" ? "var(--art-paper)" : s.c} {...INK} />
      </g>
    ))}
    {/* the early-attachment strand from the start */}
    <path d="M132 196 C250 120 330 230 430 170 S600 130 662 176" fill="none" stroke="var(--art-a)" strokeWidth="8" strokeLinecap="round" />
    <Person x={110} y={236} h={0.7} body="var(--art-a)" />
    <Person x={692} y={236} h={1.2} body="var(--art-a)" />
  </svg>
);

/** Early adversity and resilience: a thin sprout from a cracked pot, moved to a good pot in the sun, grows strong. */
const EarlyAdversityAndResilience: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="90" y1="236" x2="740" y2="236" {...INK} />
    {/* small, cracked pot */}
    <path d="M190 176 C190 152 186 142 194 124" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="206" cy="128" rx="12" ry="6" transform="rotate(-30 206 128)" fill="var(--art-c)" {...INK} />
    <ellipse cx="178" cy="150" rx="10" ry="5" transform="rotate(25 178 150)" fill="var(--art-c)" {...INK} />
    <path d="M140 184 L240 184 L228 236 L152 236 Z" fill="var(--art-soft)" {...INK} />
    <rect x="134" y="174" width="112" height="16" rx="5" fill="var(--art-soft)" {...INK} />
    <path d="M176 194 L186 207 L178 219 L190 232" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* the move */}
    <path d="M262 150 Q360 56 452 128" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
    <Head x={452} y={128} a={38} />
    {/* strong plant in a good pot */}
    <path d="M550 160 C550 120 546 90 552 56" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" />
    {[
      [524, 124, 30],
      [578, 106, -30],
      [528, 84, 30],
      [574, 68, -30],
    ].map(([x, y, a]) => (
      <ellipse key={y} cx={x} cy={y} rx="24" ry="11" transform={`rotate(${a} ${x} ${y})`} fill="var(--art-c)" {...INK} />
    ))}
    <circle cx="552" cy="48" r="10" fill="var(--art-b)" {...INK} />
    <path d="M470 172 L630 172 L612 236 L488 236 Z" fill="var(--art-a)" {...INK} />
    <rect x="462" y="158" width="176" height="20" rx="6" fill="var(--art-a)" {...INK} />
    {/* sun */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <line key={a} x1="38" y1="0" x2="50" y2="0" transform={`translate(700 76) rotate(${a})`} stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    ))}
    <circle cx="700" cy="76" r="28" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Kohlberg's moral reasoning: a figure partway up a six-step staircase in three tones, beside a balance scale. */
const KohlbergMoralReasoning: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect
        key={i}
        x={100 + 82 * i}
        y={210 - 26 * i}
        width="82"
        height={26 + 26 * i}
        rx="4"
        fill={i < 2 ? "var(--art-soft)" : i < 4 ? "var(--art-b)" : "var(--art-a)"}
        {...INK}
      />
    ))}
    <line x1="60" y1="236" x2="740" y2="236" {...INK} />
    <Person x={305} y={158} h={0.85} body="var(--art-c)" head="var(--art-b)" />
    {/* balance scale */}
    <line x1="680" y1="96" x2="680" y2="228" {...INK} />
    <rect x="644" y="224" width="72" height="12" rx="6" fill="var(--art-c)" {...INK} />
    <line x1="618" y1="96" x2="742" y2="96" {...INK} />
    {[618, 742].map((x) => (
      <g key={x}>
        <path d={`M${x} 96 L${x - 20} 150 M${x} 96 L${x + 20} 150`} stroke="var(--art-ink)" strokeWidth="2" />
        <path d={`M${x - 24} 150 Q${x} 174 ${x + 24} 150 Z`} fill="var(--art-b)" {...INK} />
      </g>
    ))}
    <circle cx="680" cy="92" r="9" fill="var(--art-c)" {...INK} />
  </svg>
);

/** Moral intuition: a track forks at a lever; the quick heart is already ahead of the slower gear of reasoning. */
const MoralIntuitionAndGilligan: Art = ({ className }) => {
  const tracks = ["M0 196 L320 196 C400 196 440 128 540 128 L800 128", "M320 196 L800 196"];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {tracks.map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--art-ink)" strokeWidth="28" strokeLinejoin="round" />
      ))}
      {tracks.map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--art-soft)" strokeWidth="22" strokeLinejoin="round" />
      ))}
      {tracks.map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" />
      ))}
      {/* cart */}
      <rect x="110" y="156" width="96" height="36" rx="10" fill="var(--art-a)" {...INK} />
      <circle cx="134" cy="196" r="10" fill="var(--art-paper)" {...INK} />
      <circle cx="182" cy="196" r="10" fill="var(--art-paper)" {...INK} />
      {/* lever */}
      <line x1="306" y1="148" x2="330" y2="104" {...INK} strokeWidth="6" />
      <rect x="284" y="142" width="46" height="12" rx="5" fill="var(--art-c)" {...INK} />
      <circle cx="332" cy="100" r="10" fill="var(--art-b)" {...INK} />
      {/* fast heart, slow gear */}
      {[50, 66].map((y, i) => (
        <line key={y} x1={514 + i * 10} y1={y} x2={556 + i * 4} y2={y} stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
      ))}
      <path d="M0 14 C-22 0 -14 -18 0 -8 C14 -18 22 0 0 14 Z" transform="translate(600 62) scale(1.7)" fill="var(--art-c)" {...INK} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <rect key={a} x="-6" y="-28" width="12" height="14" rx="3" transform={`translate(700 70) rotate(${a})`} fill="var(--art-paper)" {...INK} />
      ))}
      <circle cx="700" cy="70" r="20" fill="var(--art-paper)" {...INK} />
      <circle cx="700" cy="70" r="7" fill="var(--art-b)" {...INK} />
    </svg>
  );
};

/** Are babies moral: a puppet show of a climber pushed up a hill by a helper while a hinderer waits at the top, watched by a baby. */
const AreBabiesMoral: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M24 236 C200 236 330 96 500 96 C640 96 700 170 776 206 L776 236 Z" fill="var(--art-soft)" {...INK} />
    {/* hinderer at the top */}
    <rect x="470" y="50" width="46" height="46" rx="6" fill="var(--art-c)" {...INK} />
    {/* climber, with eyes */}
    <circle cx="300" cy="120" r="22" fill="var(--art-b)" {...INK} />
    <circle cx="295" cy="116" r="2.5" fill="var(--art-ink)" />
    <circle cx="308" cy="116" r="2.5" fill="var(--art-ink)" />
    {/* helper pushing from below */}
    <path d="M212 178 L238 128 L266 170 Z" fill="var(--art-a)" {...INK} />
    <path d="M318 84 Q350 66 380 76" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
    <Head x={380} y={76} a={18} />
    {/* the baby watching */}
    <Person x={96} y={236} h={0.7} body="var(--art-c)" head="var(--art-b)" />
  </svg>
);

/** The adolescent brain: a car full of friends speeds along, the driver up front and two passengers behind. */
const AdolescentBrainAndBehaviour: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="240" x2="760" y2="240" {...INK} />
    {[
      [110, 194, 150],
      [130, 200, 178],
      [96, 180, 206],
    ].map(([x1, x2, y]) => (
      <line key={y} x1={x1} y1={y} x2={x2} y2={y} stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    ))}
    <path d="M290 144 L338 92 L480 92 L530 144 Z" fill="var(--art-paper)" {...INK} />
    <line x1="420" y1="92" x2="420" y2="144" {...INK} />
    <circle cx="346" cy="126" r="14" fill="var(--art-c)" {...INK} />
    <circle cx="386" cy="126" r="14" fill="var(--art-c)" {...INK} />
    <circle cx="470" cy="124" r="16" fill="var(--art-b)" {...INK} />
    <rect x="220" y="142" width="360" height="70" rx="30" fill="var(--art-a)" {...INK} />
    <circle cx="566" cy="166" r="8" fill="var(--art-b)" {...INK} />
    {[300, 500].map((x) => (
      <g key={x}>
        <circle cx={x} cy="214" r="26" fill="var(--art-paper)" {...INK} />
        <circle cx={x} cy="214" r="8" fill="var(--art-c)" {...INK} />
      </g>
    ))}
  </svg>
);

/** Identity and temperament: before a strange new toy, one toddler hides behind a parent while another reaches for it. */
const IdentityAndTemperament: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="236" x2="700" y2="236" {...INK} />
    {/* the strange toy */}
    <polyline points="402,176 388,164 416,152 388,140 416,128 402,120" fill="none" {...INK} />
    <rect x="360" y="176" width="84" height="60" rx="8" fill="var(--art-c)" {...INK} />
    <circle cx="402" cy="100" r="22" fill="var(--art-b)" {...INK} />
    <circle cx="395" cy="97" r="2.5" fill="var(--art-ink)" />
    <circle cx="409" cy="97" r="2.5" fill="var(--art-ink)" />
    {/* the wary one, behind a parent */}
    <Person x={168} y={236} h={0.68} body="var(--art-c)" head="var(--art-b)" />
    <Person x={218} y={236} h={1.3} body="var(--art-a)" head="var(--art-b)" />
    {/* the bold one, reaching */}
    <Limb d="M548 200 L486 186" color="var(--art-c)" />
    <Person x={566} y={236} h={0.68} body="var(--art-c)" head="var(--art-b)" />
  </svg>
);

/** Adulthood and ageing: a figure walks the low point of a U-shaped curve, over stacks of books that keep growing with age. */
const AdulthoodAndAgeing: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="240" x2="720" y2="240" {...INK} />
    {[150, 290, 480, 620].map((x, i) => (
      <g key={x}>
        {Array.from({ length: i + 1 }, (_, j) => (
          <rect
            key={j}
            x={x - 38 + (j % 2 ? 5 : -3)}
            y={220 - 20 * j}
            width="76"
            height="20"
            rx="4"
            fill={["var(--art-c)", "var(--art-b)", "var(--art-soft)", "var(--art-a)"][j]}
            {...INK}
          />
        ))}
      </g>
    ))}
    <path d="M80 78 C240 236 520 236 720 70" fill="none" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" />
    <Person x={385} y={194} h={0.75} body="var(--art-c)" head="var(--art-b)" />
  </svg>
);

/** Trait theory and the Big Five: a scatter of word tiles feeds a board of five sliders, each set to its own level. */
const TraitTheoryBigFive: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[
      [56, 66, "var(--art-a)"],
      [96, 102, "var(--art-b)"],
      [48, 138, "var(--art-c)"],
      [92, 174, "var(--art-soft)"],
      [56, 210, "var(--art-paper)"],
    ].map(([x, y, c]) => (
      <rect key={y} x={x} y={y} width="48" height="20" rx="10" fill={c as string} {...INK} />
    ))}
    <line x1="160" y1="140" x2="190" y2="140" {...INK} />
    <Head x={192} y={140} a={0} />
    <rect x="210" y="56" width="440" height="168" rx="22" fill="var(--art-paper)" {...INK} />
    {[
      [270, 112, "var(--art-a)"],
      [355, 160, "var(--art-b)"],
      [440, 96, "var(--art-c)"],
      [525, 146, "var(--art-a)"],
      [610, 128, "var(--art-b)"],
    ].map(([x, y, c]) => (
      <g key={x}>
        <line x1={x} y1="84" x2={x} y2="196" stroke="var(--art-line)" strokeWidth="8" strokeLinecap="round" />
        <rect x={(x as number) - 24} y={(y as number) - 12} width="48" height="24" rx="8" fill={c as string} {...INK} />
      </g>
    ))}
    <Person x={716} y={236} h={0.95} body="var(--art-c)" head="var(--art-b)" />
  </svg>
);

/** The person-situation debate: the same figure shown in three settings, a found wallet, a form to fill in and a friend. */
const PersonSituationDebate: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[56, 296, 536].map((x, i) => (
      <g key={x}>
        <rect x={x} y="42" width="208" height="196" rx="18" fill="var(--art-paper)" {...INK} />
        <line x1={x + 20} y1="208" x2={x + 188} y2="208" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
        <Person x={x + 70} y={208} h={0.95} body="var(--art-a)" head="var(--art-b)" />
        {i === 0 && (
          <g>
            <rect x={x + 124} y="184" width="54" height="24" rx="5" fill="var(--art-c)" {...INK} />
            <path d={`M${x + 124} 194 H${x + 162} V202`} fill="none" stroke="var(--art-ink)" strokeWidth="2" />
          </g>
        )}
        {i === 1 && (
          <g>
            <rect x={x + 122} y="104" width="60" height="78" rx="6" fill="var(--art-b)" {...INK} />
            <rect x={x + 130} y="116" width="44" height="58" rx="3" fill="var(--art-paper)" {...INK} />
            {[132, 146, 160].map((y) => (
              <line key={y} x1={x + 138} y1={y} x2={x + 166} y2={y} stroke="var(--art-ink)" strokeWidth="2" strokeLinecap="round" />
            ))}
          </g>
        )}
        {i === 2 && <Person x={x + 150} y={208} h={0.95} body="var(--art-c)" head="var(--art-b)" />}
      </g>
    ))}
  </svg>
);

/** Nature and nurture: two same-coloured twins in two different homes, linked by a double helix between them. */
const NatureAndNurture: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="740" y2="236" {...INK} />
    {/* home one, peaked roof */}
    <rect x="80" y="120" width="170" height="116" fill="var(--art-soft)" {...INK} />
    <path d="M66 124 L165 52 L264 124 Z" fill="var(--art-c)" {...INK} />
    <rect x="188" y="170" width="40" height="66" rx="6" fill="var(--art-paper)" {...INK} />
    <Person x={130} y={236} h={0.8} />
    {/* home two, flat roof */}
    <rect x="680" y="70" width="22" height="34" fill="var(--art-b)" {...INK} />
    <rect x="550" y="116" width="170" height="120" fill="var(--art-paper)" {...INK} />
    <rect x="540" y="98" width="190" height="22" rx="6" fill="var(--art-b)" {...INK} />
    <rect x="656" y="140" width="40" height="36" rx="4" fill="var(--art-soft)" {...INK} />
    <Person x={600} y={236} h={0.8} />
    {/* shared genes */}
    {[317.5, 372.5, 427.5, 482.5].map((x) => (
      <line key={x} x1={x} y1="160" x2={x} y2="200" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    ))}
    <path d="M290 180 Q317.5 140 345 180 T400 180 T455 180 T510 180" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    <path d="M290 180 Q317.5 220 345 180 T400 180 T455 180 T510 180" fill="none" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** Personality stability: a slope chart from young to old where ranks cross over while the whole group rises. */
const PersonalityStability: Art = ({ className }) => {
  const rows = [
    [216, 126, "var(--art-a)"],
    [184, 62, "var(--art-b)"],
    [152, 158, "var(--art-c)"],
    [120, 94, "var(--art-a)"],
    [88, 190, "var(--art-b)"],
  ] as const;
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* each column's spread: the whole group sits higher later in life */}
      <rect x="206" y="64" width="48" height="176" rx="24" fill="var(--art-soft)" {...INK} />
      <rect x="546" y="38" width="48" height="176" rx="24" fill="var(--art-soft)" {...INK} />
      {rows.map(([l, r, c]) => (
        <line key={l} x1="230" y1={l} x2="570" y2={r} stroke={c} strokeWidth="5" strokeLinecap="round" />
      ))}
      {rows.map(([l, r, c]) => (
        <g key={l}>
          <circle cx="230" cy={l} r="13" fill={c} {...INK} />
          <circle cx="570" cy={r} r="13" fill={c} {...INK} />
        </g>
      ))}
      <line x1="80" y1="236" x2="160" y2="236" {...INK} />
      <Person x={120} y={236} h={0.72} body="var(--art-c)" head="var(--art-b)" />
      <line x1="630" y1="236" x2="730" y2="236" {...INK} />
      <Person x={680} y={236} h={1.05} body="var(--art-c)" head="var(--art-b)" />
    </svg>
  );
};

/** Can you change your personality: a figure with a phone checklist crosses stepping stones that shift colour toward a flag. */
const CanYouChangePersonality: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[210, 240].map((y) => (
      <path key={y} d={`M40 ${y} q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0`} fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    ))}
    {[
      [110, 224, "var(--art-soft)"],
      [210, 206, "var(--art-soft)"],
      [310, 190, "var(--art-b)"],
      [410, 174, "var(--art-b)"],
      [510, 158, "var(--art-a)"],
      [610, 142, "var(--art-a)"],
    ].map(([x, y, c]) => (
      <ellipse key={x} cx={x} cy={y} rx="44" ry="14" fill={c as string} {...INK} />
    ))}
    {/* flag */}
    <line x1="630" y1="140" x2="630" y2="62" {...INK} />
    <path d="M630 62 L682 77 L630 92 Z" fill="var(--art-c)" {...INK} />
    {/* figure with phone */}
    <Limb d="M320 154 L344 148" color="var(--art-c)" />
    <Person x={310} y={186} h={0.85} body="var(--art-c)" head="var(--art-b)" />
    <rect x="340" y="124" width="24" height="38" rx="5" fill="var(--art-paper)" {...INK} />
    {[136, 148].map((y) => (
      <path key={y} d={`M346 ${y} l3 3 l6 -6`} fill="none" stroke="var(--art-a)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    ))}
  </svg>
);

/** Types and tests: four boxed types beside a continuous scale, examined through a magnifying glass with a question mark. */
const TypesTestsAndSelfKnowledge: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[
      [90, 62],
      [186, 62],
      [90, 150],
      [186, 150],
    ].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width="88" height="80" rx="10" fill={i === 1 ? "var(--art-a)" : "var(--art-paper)"} {...INK} />
    ))}
    <Person x={134} y={226} h={0.6} body="var(--art-c)" head="var(--art-b)" />
    <line x1="300" y1="146" x2="354" y2="146" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
    <Head x={358} y={146} a={0} />
    {/* continuous scale */}
    <rect x="390" y="160" width="340" height="44" rx="10" fill="var(--art-b)" {...INK} />
    {Array.from({ length: 16 }, (_, i) => (
      <line key={i} x1={410 + i * 20} y1="160" x2={410 + i * 20} y2={i % 5 === 0 ? 184 : 172} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    ))}
    <path d="M600 128 L624 128 L612 150 Z" fill="var(--art-a)" {...INK} />
    {/* magnifier */}
    <line x1="446" y1="118" x2="420" y2="144" stroke="var(--art-ink)" strokeWidth="10" strokeLinecap="round" />
    <circle cx="470" cy="92" r="34" fill="var(--art-paper)" {...INK} />
    <path d="M461 84 C461 72 479 72 479 84 C479 92 470 92 470 100" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="470" cy="110" r="3.5" fill="var(--art-c)" />
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-prenatal-and-newborn": PrenatalAndNewborn,
  "w1-l2-piaget-and-infant-knowledge": PiagetAndInfantKnowledge,
  "w1-l3-vygotsky-and-theory-of-mind": VygotskyAndTheoryOfMind,
  "w2-l1-attachment-theory": AttachmentTheory,
  "w2-l2-attachment-evidence-and-critiques": AttachmentEvidenceAndCritiques,
  "w2-l3-early-adversity-and-resilience": EarlyAdversityAndResilience,
  "w3-l1-kohlberg-moral-reasoning": KohlbergMoralReasoning,
  "w3-l2-moral-intuition-and-gilligan": MoralIntuitionAndGilligan,
  "w3-l3-are-babies-moral": AreBabiesMoral,
  "w4-l1-adolescent-brain-and-behaviour": AdolescentBrainAndBehaviour,
  "w4-l2-identity-and-temperament": IdentityAndTemperament,
  "w4-l3-adulthood-and-ageing": AdulthoodAndAgeing,
  "w5-l1-trait-theory-big-five": TraitTheoryBigFive,
  "w5-l2-person-situation-debate": PersonSituationDebate,
  "w5-l3-nature-and-nurture": NatureAndNurture,
  "w6-l1-personality-stability": PersonalityStability,
  "w6-l2-can-you-change-personality": CanYouChangePersonality,
  "w6-l3-types-tests-and-self-knowledge": TypesTestsAndSelfKnowledge,
};
