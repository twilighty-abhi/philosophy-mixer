import { BANNER, INK, type Art } from "../kit";

/* Small shared pieces for this module. Plain functions returning SVG groups. */

/** An abstract person standing with feet at (x, y): a dome body and a round head. */
function Person({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 0 V-38 A30 30 0 0 1 30 -38 V0 Z" fill={fill} {...INK} vectorEffect="non-scaling-stroke" />
      <circle cx="0" cy="-92" r="20" fill={fill} {...INK} vectorEffect="non-scaling-stroke" />
    </g>
  );
}

/** A drawn question mark centred on (x, y). */
function Question({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-11 -12 C-11 -28 13 -28 13 -12 C13 -2 1 0 1 10" fill="none" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <circle cx="1" cy="24" r="3.5" fill="var(--art-ink)" />
    </g>
  );
}

/** A floating swan facing right, waterline at (x, y). */
function Swan({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M22 -16 C44 -38 8 -56 30 -72" fill="none" stroke="var(--art-ink)" strokeWidth="14" strokeLinecap="round" />
      <path d="M22 -16 C44 -38 8 -56 30 -72" fill="none" stroke={fill} strokeWidth="8" strokeLinecap="round" />
      <path d="M38 -76 L54 -70 L38 -64 Z" fill="var(--art-b)" {...INK} />
      <circle cx="31" cy="-72" r="10" fill={fill} {...INK} />
      <path d="M-48 -22 Q-46 -6 -30 2 L18 2 Q40 -4 36 -18 Q14 -30 -16 -24 Q-36 -20 -48 -22 Z" fill={fill} {...INK} />
      <path d="M-18 -14 Q2 -6 20 -14" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** A map pin with its point at (x, y). */
function Pin({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 C-10 -14 -16 -22 -16 -32 A16 16 0 1 1 16 -32 C16 -22 10 -14 0 0 Z" fill={fill} {...INK} />
      <circle cx="0" cy="-32" r="6" fill="var(--art-paper)" {...INK} />
    </g>
  );
}

/** What is psychology: a person's guess (a question cloud) turned into something measured, a button press timed by a stopwatch. */
const WhatIsPsychology: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="70" y1="236" x2="730" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* the everyday guess */}
    <g>
      <circle cx="150" cy="78" r="34" fill="var(--art-paper)" {...INK} />
      <circle cx="196" cy="112" r="7" fill="var(--art-paper)" {...INK} />
      <circle cx="210" cy="132" r="4" fill="var(--art-paper)" {...INK} />
      <Question x={150} y={74} s={0.95} />
    </g>
    <Person x={250} y={236} fill="var(--art-a)" />
    {/* arm reaching to the response key */}
    <path d="M272 196 Q300 196 318 212" fill="none" stroke="var(--art-ink)" strokeWidth="12" strokeLinecap="round" />
    <path d="M272 196 Q300 196 318 212" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    <rect x="300" y="218" width="64" height="18" rx="5" fill="var(--art-c)" {...INK} />
    <ellipse cx="332" cy="216" rx="18" ry="6" fill="var(--art-b)" {...INK} />
    {/* the signal travelling as a timed pulse */}
    <path d="M364 226 C420 226 440 170 500 160" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 12" />
    {[392, 424, 456].map((x, i) => (
      <circle key={x} cx={x} cy={[222, 200, 176][i]} r="6" fill="var(--art-b)" {...INK} />
    ))}
    {/* stopwatch */}
    <g transform="translate(580 140)">
      <rect x="-12" y="-96" width="24" height="18" rx="5" fill="var(--art-c)" {...INK} />
      <line x1="44" y1="-58" x2="56" y2="-70" {...INK} strokeWidth="8" />
      <circle r="78" fill="var(--art-paper)" {...INK} />
      <path d="M0 0 L0 -62 A62 62 0 0 1 59 -19 Z" fill="var(--art-b)" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={Math.sin(a) * 64} y1={-Math.cos(a) * 64} x2={Math.sin(a) * 72} y2={-Math.cos(a) * 72} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />;
      })}
      <line x1="0" y1="0" x2="59" y2="-19" {...INK} strokeWidth="5" />
      <circle r="7" fill="var(--art-a)" {...INK} />
    </g>
  </svg>
);

/** The first laboratories: a metronome and building blocks (what the mind is made of) beside a flowing stream (what the mind is for). */
const WundtJamesFirstLabs: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* lab bench */}
    <rect x="70" y="214" width="320" height="18" rx="6" fill="var(--art-soft)" {...INK} />
    <line x1="100" y1="232" x2="100" y2="258" {...INK} />
    <line x1="360" y1="232" x2="360" y2="258" {...INK} />
    {/* metronome */}
    <path d="M118 214 L150 72 L190 72 L222 214 Z" fill="var(--art-a)" {...INK} />
    <path d="M140 214 L160 120 L180 120 L200 214 Z" fill="var(--art-paper)" {...INK} />
    <line x1="170" y1="196" x2="206" y2="78" {...INK} strokeWidth="5" />
    <rect x="186" y="118" width="22" height="16" rx="4" fill="var(--art-b)" {...INK} transform="rotate(17 197 126)" />
    <path d="M196 62 A44 44 0 0 1 222 76" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 9" />
    {/* elements of experience, stacked like a chemist's compound */}
    <rect x="262" y="170" width="44" height="44" rx="8" fill="var(--art-c)" {...INK} />
    <rect x="310" y="170" width="44" height="44" rx="8" fill="var(--art-b)" {...INK} />
    <rect x="286" y="122" width="44" height="44" rx="22" fill="var(--art-paper)" {...INK} />
    {/* James's stream of consciousness */}
    <path d="M440 244 C520 244 520 170 600 160 C670 152 676 96 724 82" fill="none" stroke="var(--art-ink)" strokeWidth="46" strokeLinecap="round" />
    <path d="M440 244 C520 244 520 170 600 160 C670 152 676 96 724 82" fill="none" stroke="var(--art-c)" strokeWidth="40" strokeLinecap="round" />
    <path d="M462 240 C528 236 524 176 600 166 C656 158 668 108 708 92" fill="none" stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" strokeDasharray="14 16" />
    {/* a paper boat carried along */}
    <g transform="translate(600 150) rotate(-14)">
      <path d="M-30 0 L30 0 L18 14 L-18 14 Z" fill="var(--art-paper)" {...INK} />
      <path d="M-2 0 L-2 -34 L22 0 Z" fill="var(--art-b)" {...INK} />
    </g>
  </svg>
);

/** Freud: an iceberg with a small visible tip and a large hidden part marked with a question, and a boat lantern trying to see below. */
const FreudPsychoanalysis: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="0" y="120" width="800" height="160" fill="var(--art-soft)" />
    {/* hidden part */}
    <path d="M300 120 L258 170 L290 228 L390 252 L500 232 L548 172 L506 120 Z" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" strokeLinejoin="round" strokeDasharray="10 8" />
    <Question x={404} y={182} s={1.5} />
    {/* visible tip */}
    <path d="M326 120 L372 60 L398 78 L424 46 L478 120 Z" fill="var(--art-paper)" {...INK} />
    <path d="M398 78 L404 102 L424 46" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinejoin="round" />
    <line x1="40" y1="120" x2="760" y2="120" {...INK} />
    {/* small waves */}
    {[110, 180, 610, 700].map((x) => (
      <path key={x} d={`M${x} 146 q10 -8 20 0 t20 0`} fill="none" stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" />
    ))}
    {/* boat with a lantern looking down */}
    <path d="M594 106 L606 122 L610 196 L654 196 L670 122 L682 106 Z" fill="var(--art-b)" opacity="0.35" />
    <path d="M590 106 L686 106 L672 122 L604 122 Z" fill="var(--art-a)" {...INK} />
    <line x1="638" y1="106" x2="638" y2="60" {...INK} />
    <line x1="638" y1="60" x2="660" y2="60" {...INK} />
    <circle cx="660" cy="74" r="10" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Behaviourism: a bell that signals food, and a learning box where a small round creature presses a lever for a pellet. */
const Behaviourism: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* bell */}
    <line x1="120" y1="36" x2="240" y2="36" {...INK} />
    <line x1="180" y1="36" x2="180" y2="62" {...INK} />
    <path d="M144 132 Q144 62 180 62 Q216 62 216 132 Z" fill="var(--art-b)" {...INK} />
    <rect x="132" y="128" width="96" height="12" rx="6" fill="var(--art-b)" {...INK} />
    <circle cx="180" cy="152" r="9" fill="var(--art-c)" {...INK} />
    {[0, 1].map((i) => (
      <path key={i} d={`M${240 + i * 18} ${80 - i * 8} q${16 + i * 8} ${26 + i * 8} 0 ${52 + i * 16}`} fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* bell leads to box */}
    <path d="M196 196 C240 236 290 230 320 200" fill="none" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 10" />
    {/* learning box */}
    <rect x="330" y="58" width="300" height="178" rx="16" fill="var(--art-paper)" {...INK} />
    <line x1="330" y1="204" x2="630" y2="204" stroke="var(--art-line)" strokeWidth="3" />
    {/* lever and food dish */}
    <rect x="606" y="96" width="24" height="44" rx="5" fill="var(--art-c)" {...INK} />
    <rect x="560" y="116" width="48" height="10" rx="5" fill="var(--art-b)" {...INK} />
    <path d="M560 204 L566 186 L614 186 L620 204 Z" fill="var(--art-c)" {...INK} />
    <circle cx="590" cy="180" r="7" fill="var(--art-b)" {...INK} />
    {/* the creature */}
    <path d="M410 196 C376 200 370 228 340 222" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="460" cy="168" rx="56" ry="36" fill="var(--art-a)" {...INK} />
    <circle cx="520" cy="136" r="26" fill="var(--art-a)" {...INK} />
    <circle cx="508" cy="106" r="11" fill="var(--art-soft)" {...INK} />
    <circle cx="530" cy="130" r="3.5" fill="var(--art-ink)" />
    <path d="M540 124 L562 120" {...INK} strokeWidth="6" />
    <line x1="440" y1="202" x2="440" y2="204" {...INK} strokeWidth="8" />
    <line x1="484" y1="202" x2="484" y2="204" {...INK} strokeWidth="8" />
  </svg>
);

/** Gestalt and humanistic psychology: three notched circles that the eye completes into a triangle, beside a person and a growing plant. */
const GestaltHumanistic: Art = ({ className }) => {
  const corners = [
    { x: 250, y: 70, dir: 90 },
    { x: 170, y: 208, dir: -30 },
    { x: 330, y: 208, dir: -150 },
  ];
  const r = 36;
  const pt = (cx: number, cy: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  };
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* the triangle nobody drew */}
      <path d="M250 70 L170 208 L330 208 Z" fill="var(--art-paper)" />
      {corners.map((c, i) => (
        <path
          key={i}
          d={`M${c.x} ${c.y} L${pt(c.x, c.y, c.dir + 30)} A${r} ${r} 0 1 1 ${pt(c.x, c.y, c.dir - 30)} Z`}
          fill={["var(--art-a)", "var(--art-c)", "var(--art-b)"][i]}
          {...INK}
        />
      ))}
      {/* the whole person, growing */}
      <line x1="470" y1="236" x2="730" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
      <Person x={520} y={236} fill="var(--art-c)" />
      <path d="M650 200 C646 160 660 130 652 74" fill="none" stroke="var(--art-ink)" strokeWidth="9" strokeLinecap="round" />
      <path d="M650 200 C646 160 660 130 652 74" fill="none" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" />
      <path d="M651 160 C620 156 606 132 612 120 C632 120 650 136 651 160 Z" fill="var(--art-a)" {...INK} />
      <path d="M654 124 C684 122 698 100 694 88 C672 88 656 104 654 124 Z" fill="var(--art-a)" {...INK} />
      <circle cx="652" cy="66" r="18" fill="var(--art-b)" {...INK} />
      <circle cx="652" cy="66" r="6" fill="var(--art-paper)" {...INK} />
      <path d="M616 196 L688 196 L678 236 L626 236 Z" fill="var(--art-soft)" {...INK} />
      <rect x="610" y="188" width="84" height="14" rx="5" fill="var(--art-soft)" {...INK} />
    </svg>
  );
};

/** The cognitive revolution: information flows into a head drawn as a processor with a few short-term memory slots, and out comes an idea. */
const CognitiveRevolution: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* input */}
    {[96, 140, 184, 228, 272].map((x, i) => (
      <circle key={x} cx={x} cy={140 + (i % 2 ? -14 : 14)} r={i % 2 ? 10 : 12} fill={i % 3 === 0 ? "var(--art-b)" : i % 3 === 1 ? "var(--art-c)" : "var(--art-paper)"} {...INK} />
    ))}
    <path d="M276 140 L300 140" {...INK} strokeWidth="4" />
    {/* the head as a system */}
    <rect x="390" y="230" width="20" height="16" fill="var(--art-soft)" {...INK} />
    <circle cx="400" cy="134" r="100" fill="var(--art-paper)" {...INK} />
    <path d="M330 92 L350 92 L350 72 M470 92 L450 92 L450 72 M330 186 L350 186 L350 206 M470 186 L450 186 L450 206" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="320" y="110" width="160" height="50" rx="12" fill="var(--art-soft)" {...INK} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect
        key={i}
        x={331 + i * 24}
        y="123"
        width="18"
        height="24"
        rx="5"
        fill={i < 4 ? "var(--art-a)" : "var(--art-paper)"}
        stroke="var(--art-ink)"
        strokeWidth="3"
        strokeDasharray={i < 4 ? undefined : "3 4"}
      />
    ))}
    {/* output */}
    <path d="M500 134 L590 134" {...INK} strokeWidth="4" />
    <path d="M578 124 L592 134 L578 144" fill="none" {...INK} strokeWidth="4" />
    <g transform="translate(660 124)">
      <circle r="38" fill="var(--art-b)" {...INK} />
      <path d="M-12 30 L-12 50 L12 50 L12 30" fill="var(--art-soft)" {...INK} />
      <path d="M-12 -4 L0 10 L12 -4" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[-60, 0, 60].map((d) => (
        <line key={d} x1="0" y1="-52" x2="0" y2="-64" {...INK} transform={`rotate(${d})`} />
      ))}
    </g>
  </svg>
);

/** Modern perspectives: three overlapping lenses (biological, psychological, social) meeting on one person in the middle. */
const ModernStrands: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <g transform="translate(-70 0)">
    {[
      { cx: 345, cy: 104, fill: "var(--art-a)" },
      { cx: 455, cy: 104, fill: "var(--art-b)" },
      { cx: 400, cy: 180, fill: "var(--art-c)" },
    ].map((c) => (
      <circle key={c.fill} cx={c.cx} cy={c.cy} r="74" fill={c.fill} fillOpacity="0.45" {...INK} />
    ))}
    {/* biology: a strand */}
    <path d="M290 64 C320 80 290 106 320 122 M320 64 C290 80 320 106 290 122" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    {[78, 93, 108].map((y) => (
      <line key={y} x1="296" y1={y} x2="314" y2={y} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    ))}
    {/* mind: a thought */}
    <circle cx="506" cy="88" r="18" fill="var(--art-paper)" {...INK} />
    <circle cx="486" cy="114" r="5" fill="var(--art-paper)" {...INK} />
    {/* society: two others */}
    <Person x={378} y={240} s={0.36} fill="var(--art-paper)" />
    <Person x={422} y={240} s={0.36} fill="var(--art-paper)" />
    {/* one person where the lenses meet */}
    <Person x={400} y={166} s={0.42} fill="var(--art-paper)" />
    </g>
    <path d="M440 140 L540 140" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
    {/* levels of explanation */}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={560 + i * 20} y={186 - i * 44} width={120 - i * 40} height="32" rx="8" fill={["var(--art-c)", "var(--art-b)", "var(--art-a)"][i]} {...INK} />
    ))}
  </svg>
);

/** The map of the field: a folded map with pinned regions and a route between them, beside a test sheet and pencil. */
const SubfieldsAppliedTesting: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* folded map */}
    <path d="M110 62 L250 42 L250 222 L110 242 Z" fill="var(--art-paper)" {...INK} />
    <path d="M250 42 L390 62 L390 242 L250 222 Z" fill="var(--art-soft)" {...INK} />
    <path d="M390 62 L530 42 L530 222 L390 242 Z" fill="var(--art-paper)" {...INK} />
    <path d="M140 120 C150 90 210 84 226 110 C240 134 200 160 170 150 C150 144 134 138 140 120 Z" fill="var(--art-soft)" />
    <path d="M410 150 C420 116 480 110 500 140 C514 168 470 196 440 186 C418 180 404 170 410 150 Z" fill="var(--art-soft)" />
    <path d="M170 196 C230 220 270 120 320 140 C370 160 380 90 460 100" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 11" />
    <Pin x={170} y={196} fill="var(--art-a)" />
    <Pin x={320} y={140} fill="var(--art-b)" />
    <Pin x={460} y={100} fill="var(--art-c)" />
    {/* test sheet */}
    <rect x="590" y="54" width="130" height="178" rx="12" fill="var(--art-paper)" {...INK} />
    <rect x="626" y="44" width="58" height="20" rx="6" fill="var(--art-c)" {...INK} />
    {[0, 1, 2, 3].map((row) => (
      <g key={row}>
        {[0, 1, 2, 3].map((col) => (
          <circle key={col} cx={618 + col * 25} cy={96 + row * 34} r="8" fill={(row * 3 + 1) % 4 === col ? "var(--art-a)" : "var(--art-paper)"} stroke="var(--art-ink)" strokeWidth="2.5" />
        ))}
      </g>
    ))}
    <g transform="translate(724 168) rotate(32)">
      <rect x="-9" y="-56" width="18" height="78" rx="3" fill="var(--art-b)" {...INK} />
      <path d="M-9 22 L0 42 L9 22 Z" fill="var(--art-paper)" {...INK} />
    </g>
  </svg>
);

/** Whose psychology: a spotlight falls on one figure while others in the wider circle hold up their own lanterns. */
const WhosePsychology: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M384 46 L416 46 L470 236 L330 236 Z" fill="var(--art-b)" fillOpacity="0.32" />
    <ellipse cx="400" cy="236" rx="74" ry="10" fill="var(--art-b)" fillOpacity="0.5" {...INK} />
    <path d="M376 24 L424 24 L432 50 L368 50 Z" fill="var(--art-c)" {...INK} />
    <line x1="80" y1="236" x2="720" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <Person x={400} y={232} fill="var(--art-a)" />
    {[
      { x: 130, fill: "var(--art-c)", s: 0.85 },
      { x: 240, fill: "var(--art-b)", s: 0.95 },
      { x: 560, fill: "var(--art-c)", s: 0.9 },
      { x: 670, fill: "var(--art-b)", s: 0.8 },
    ].map((p, i) => {
      const side = i < 2 ? 1 : -1;
      const hx = p.x + side * 40 * p.s;
      const hy = 236 - 62 * p.s;
      return (
        <g key={p.x}>
          <Person x={p.x} y={236} s={p.s} fill={p.fill} />
          <line x1={hx} y1={hy} x2={hx} y2={hy - 26} {...INK} />
          <circle cx={hx} cy={hy - 38} r="18" fill="var(--art-b)" fillOpacity="0.3" />
          <rect x={hx - 8} y={hy - 48} width="16" height="20" rx="5" fill="var(--art-b)" {...INK} />
          <line x1={hx - 10} y1={hy - 50} x2={hx + 10} y2={hy - 50} {...INK} />
        </g>
      );
    })}
  </svg>
);

/** Scientific thinking: a row of pale swans and one dark swan that is enough to break "all swans are white". */
const ScientificThinking: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="0" y="196" width="800" height="84" fill="var(--art-soft)" />
    <line x1="40" y1="196" x2="760" y2="196" {...INK} />
    {[130, 250, 370, 490].map((x) => (
      <Swan key={x} x={x} y={200} s={1.1} fill="var(--art-paper)" />
    ))}
    <ellipse cx="650" cy="206" rx="80" ry="12" fill="none" stroke="var(--art-paper)" strokeWidth="3" />
    <ellipse cx="650" cy="216" rx="104" ry="16" fill="none" stroke="var(--art-paper)" strokeWidth="3" strokeDasharray="10 10" />
    <Swan x={650} y={200} s={1.35} fill="var(--art-c)" />
  </svg>
);

/** Descriptive methods: an observer with binoculars quietly watching people on a hill before trying to explain them. */
const DescriptiveMethods: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M330 236 C390 160 560 140 800 168 L800 236 Z" fill="var(--art-soft)" />
    <path d="M330 236 C390 160 560 140 760 164" fill="none" {...INK} />
    <rect x="0" y="236" width="800" height="44" fill="var(--art-soft)" />
    <line x1="40" y1="236" x2="760" y2="236" {...INK} />
    {/* sightlines */}
    <path d="M232 132 L470 160 M232 132 L560 152" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 12" />
    {/* the watched */}
    <Person x={490} y={198} s={0.55} fill="var(--art-b)" />
    <Person x={540} y={192} s={0.6} fill="var(--art-a)" />
    <Person x={580} y={190} s={0.5} fill="var(--art-paper)" />
    {/* tree */}
    <line x1="680" y1="184" x2="680" y2="140" {...INK} strokeWidth="8" />
    <circle cx="680" cy="112" r="36" fill="var(--art-c)" {...INK} />
    {/* observer with binoculars and notebook */}
    <Person x={160} y={236} fill="var(--art-c)" />
    <rect x="176" y="118" width="54" height="16" rx="6" fill="var(--art-a)" {...INK} />
    <rect x="176" y="138" width="54" height="16" rx="6" fill="var(--art-a)" {...INK} />
    <rect x="70" y="186" width="56" height="44" rx="6" fill="var(--art-paper)" {...INK} transform="rotate(-8 98 208)" />
    <line x1="82" y1="204" x2="114" y2="200" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <line x1="84" y1="216" x2="110" y2="212" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** Correlation and causation: ice cream and swim rings rise together, but a hot sun above drives both. */
const CorrelationExperiments: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the hidden third variable */}
    <g transform="translate(400 76)">
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1="0" y1="-44" x2="0" y2="-56" {...INK} transform={`rotate(${i * 45})`} />
      ))}
      <circle r="34" fill="var(--art-b)" {...INK} />
    </g>
    <path d="M360 106 C300 120 260 130 236 150" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
    <path d="M440 106 C500 120 540 130 566 150" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
    {/* ice cream */}
    <path d="M176 176 L224 176 L200 246 Z" fill="var(--art-b)" {...INK} />
    <path d="M186 192 L212 212 M206 186 L194 220" fill="none" stroke="var(--art-ink)" strokeWidth="2" strokeLinecap="round" />
    <circle cx="200" cy="164" r="26" fill="var(--art-c)" {...INK} />
    <circle cx="200" cy="138" r="20" fill="var(--art-paper)" {...INK} />
    {/* swim ring */}
    <circle cx="600" cy="196" r="48" fill="var(--art-a)" {...INK} />
    <circle cx="600" cy="196" r="20" fill="var(--art-wash)" {...INK} />
    {[45, 135, 225, 315].map((d) => (
      <path key={d} d="M24 -10 L46 -18 L46 18 L24 10 Z" fill="var(--art-paper)" {...INK} transform={`translate(600 196) rotate(${d})`} />
    ))}
    {/* the tempting but wrong link */}
    <path d="M250 200 L330 200 M470 200 L546 200" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 10" />
    <circle cx="400" cy="200" r="32" fill="var(--art-paper)" {...INK} />
    <Question x={399} y={196} s={0.9} />
  </svg>
);

/** Reliability and validity: two targets, one hit consistently but off-centre, the other hit consistently in the middle. */
const MeasurementReliabilityValidity: Art = ({ className }) => {
  const target = (cx: number) =>
    [88, 66, 44, 22].map((r, i) => (
      <circle key={r} cx={cx} cy="140" r={r} fill={i % 2 ? "var(--art-soft)" : "var(--art-paper)"} {...INK} />
    ));
  const hits = (cx: number, cy: number) =>
    [
      [-6, -4],
      [7, -7],
      [2, 8],
      [-8, 6],
      [9, 4],
    ].map(([dx, dy], i) => <circle key={i} cx={cx + dx} cy={cy + dy} r="6" fill="var(--art-b)" stroke="var(--art-ink)" strokeWidth="2.5" />);
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      <line x1="270" y1="232" x2="270" y2="258" {...INK} strokeWidth="6" />
      <line x1="530" y1="232" x2="530" y2="258" {...INK} strokeWidth="6" />
      {target(270)}
      <circle cx="270" cy="140" r="9" fill="var(--art-a)" {...INK} />
      {hits(316, 90)}
      {target(530)}
      <circle cx="530" cy="140" r="9" fill="var(--art-a)" {...INK} />
      {hits(530, 140)}
      {/* a measuring tape unrolling */}
      <path d="M90 236 L170 236" fill="none" stroke="var(--art-c)" strokeWidth="14" strokeLinecap="round" />
      {[100, 116, 132, 148, 164].map((x) => (
        <line key={x} x1={x} y1="231" x2={x} y2="236" stroke="var(--art-paper)" strokeWidth="2" strokeLinecap="round" />
      ))}
      <circle cx="94" cy="214" r="26" fill="var(--art-c)" {...INK} />
      <circle cx="94" cy="214" r="8" fill="var(--art-paper)" {...INK} />
      <path d="M672 70 L690 90 L724 50" fill="none" stroke="var(--art-a)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** Bias in experiments: researcher and participant sit on either side of a screen, each with an identical cup, so neither knows which is which. */
const BiasInExperiments: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <Person x={190} y={200} s={1.05} fill="var(--art-c)" />
    <Person x={610} y={200} s={1.05} fill="var(--art-a)" />
    {/* researcher's clipboard */}
    <rect x="214" y="118" width="40" height="52" rx="5" fill="var(--art-paper)" {...INK} transform="rotate(10 234 144)" />
    <line x1="224" y1="136" x2="244" y2="139" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <line x1="222" y1="148" x2="242" y2="151" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* table */}
    <rect x="110" y="190" width="580" height="18" rx="6" fill="var(--art-soft)" {...INK} />
    <line x1="150" y1="208" x2="150" y2="250" {...INK} />
    <line x1="650" y1="208" x2="650" y2="250" {...INK} />
    {/* folding screen */}
    <path d="M364 72 L400 62 L400 190 L364 190 Z" fill="var(--art-paper)" {...INK} />
    <path d="M400 62 L436 72 L436 190 L400 190 Z" fill="var(--art-b)" {...INK} />
    <line x1="400" y1="62" x2="400" y2="190" {...INK} />
    {/* two identical cups */}
    {[300, 500].map((x) => (
      <g key={x}>
        <path d={`M${x - 20} 152 L${x + 20} 152 L${x + 15} 190 L${x - 15} 190 Z`} fill="var(--art-paper)" {...INK} />
        <path d={`M${x + 20} 160 C${x + 34} 160 ${x + 34} 178 ${x + 17} 178`} fill="none" {...INK} />
        <path d={`M${x - 6} 142 C${x - 12} 132 ${x} 126 ${x - 4} 116`} fill="none" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);

/** Self-report: a person looks into a hand mirror that shows a slightly different self, beside a questionnaire with rating circles. */
const SelfReportSurveys: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="236" x2="440" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    <Person x={180} y={236} s={1.05} fill="var(--art-b)" />
    {/* hand mirror */}
    <path d="M206 196 Q246 200 268 184" fill="none" stroke="var(--art-ink)" strokeWidth="12" strokeLinecap="round" />
    <path d="M206 196 Q246 200 268 184" fill="none" stroke="var(--art-b)" strokeWidth="6" strokeLinecap="round" />
    <line x1="290" y1="178" x2="312" y2="148" {...INK} strokeWidth="12" />
    <line x1="290" y1="178" x2="312" y2="148" stroke="var(--art-c)" strokeWidth="6" strokeLinecap="round" />
    <circle cx="336" cy="108" r="50" fill="var(--art-c)" {...INK} />
    <circle cx="336" cy="108" r="40" fill="var(--art-soft)" {...INK} />
    <path d="M314 146 L314 132 A22 22 0 0 1 358 132 L358 146" fill="var(--art-a)" stroke="var(--art-ink)" strokeWidth="3" strokeLinejoin="round" />
    <circle cx="336" cy="98" r="14" fill="var(--art-a)" {...INK} />
    <path d="M330 102 Q336 107 342 102" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    {/* questionnaire */}
    <rect x="500" y="50" width="210" height="190" rx="14" fill="var(--art-paper)" {...INK} />
    <rect x="570" y="40" width="70" height="20" rx="6" fill="var(--art-a)" {...INK} />
    {[0, 1, 2, 3].map((row) => (
      <g key={row}>
        <line x1="528" y1={86 + row * 40} x2="610" y2={86 + row * 40} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((col) => (
          <circle key={col} cx={536 + col * 36} cy={104 + row * 40} r="8" fill={[3, 4, 3, 4][row] === col ? "var(--art-b)" : "var(--art-paper)"} stroke="var(--art-ink)" strokeWidth="2.5" />
        ))}
      </g>
    ))}
  </svg>
);

/** The history of research ethics: a code written on paper becomes three columns that hold up protection for participants. */
const EthicsHistory: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the written code */}
    <g transform="rotate(-6 170 140)">
      <rect x="110" y="70" width="120" height="150" rx="10" fill="var(--art-paper)" {...INK} />
      {[100, 120, 140, 160].map((y) => (
        <line key={y} x1="130" y1={y} x2="210" y2={y} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
      ))}
      <circle cx="196" cy="192" r="14" fill="var(--art-b)" {...INK} />
    </g>
    <path d="M252 150 C272 150 280 150 296 150" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
    {/* three-columned building */}
    <path d="M316 104 L460 40 L604 104 Z" fill="var(--art-soft)" {...INK} />
    <rect x="322" y="104" width="276" height="16" rx="4" fill="var(--art-paper)" {...INK} />
    {[{ x: 356, f: "var(--art-a)" }, { x: 440, f: "var(--art-b)" }, { x: 524, f: "var(--art-c)" }].map((c) => (
      <rect key={c.x} x={c.x} y="120" width="40" height="88" fill={c.f} {...INK} />
    ))}
    <rect x="322" y="208" width="276" height="14" rx="4" fill="var(--art-paper)" {...INK} />
    <rect x="304" y="222" width="312" height="16" rx="4" fill="var(--art-soft)" {...INK} />
    {/* sheltered figures */}
    <Person x={680} y={238} s={0.7} fill="var(--art-a)" />
    <circle cx="460" cy="80" r="10" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** Ethics in practice: a signed consent form, data locked away, and an open door that means anyone may leave. */
const EthicsInPractice: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* consent form */}
    <rect x="150" y="44" width="160" height="196" rx="12" fill="var(--art-paper)" {...INK} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x="172" y={72 + i * 40} width="22" height="22" rx="5" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" />
        <path d={`M176 ${84 + i * 40} L182 ${90 + i * 40} L192 ${76 + i * 40}`} fill="none" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="206" y1={83 + i * 40} x2="288" y2={83 + i * 40} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
      </g>
    ))}
    <path d="M176 214 C186 196 196 222 206 206 C214 194 220 218 232 208" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(276 200) rotate(38)">
      <rect x="-8" y="-66" width="16" height="70" rx="4" fill="var(--art-b)" {...INK} />
      <path d="M-8 4 L0 20 L8 4 Z" fill="var(--art-paper)" {...INK} />
    </g>
    {/* data under lock */}
    <path d="M400 100 L400 208 A60 14 0 0 0 520 208 L520 100 Z" fill="var(--art-soft)" {...INK} />
    {[136, 172].map((y) => (
      <path key={y} d={`M400 ${y} A60 14 0 0 0 520 ${y}`} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    ))}
    <ellipse cx="460" cy="100" rx="60" ry="14" fill="var(--art-paper)" {...INK} />
    <path d="M444 158 L444 146 A16 16 0 0 1 476 146 L476 158" fill="none" {...INK} strokeWidth="6" />
    <rect x="434" y="156" width="52" height="40" rx="8" fill="var(--art-b)" {...INK} />
    <circle cx="460" cy="174" r="5" fill="var(--art-ink)" />
    {/* open door */}
    <rect x="610" y="60" width="100" height="176" rx="6" fill="var(--art-paper)" {...INK} />
    <path d="M610 60 L668 76 L668 228 L610 236 Z" fill="var(--art-c)" {...INK} />
    <circle cx="656" cy="150" r="5" fill="var(--art-paper)" {...INK} />
    <line x1="580" y1="236" x2="740" y2="236" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** WEIRD samples: a globe with only one thin slice lit up, and two equal lines that do not look equal to everyone. */
const WeirdGeneralisability: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* globe */}
    <line x1="300" y1="240" x2="300" y2="256" {...INK} strokeWidth="6" />
    <rect x="250" y="250" width="100" height="10" rx="5" fill="var(--art-soft)" {...INK} />
    <circle cx="300" cy="140" r="100" fill="var(--art-paper)" {...INK} />
    <path d="M240 90 C262 70 300 76 300 100 C300 124 270 120 260 140 C250 160 226 138 228 118 C228 104 232 96 240 90 Z" fill="var(--art-soft)" />
    <path d="M312 154 C330 140 370 146 376 170 C382 196 350 214 330 206 C312 198 300 168 312 154 Z" fill="var(--art-soft)" />
    <path d="M340 66 C356 60 372 74 366 90 C360 102 340 96 336 84 C334 76 334 70 340 66 Z" fill="var(--art-soft)" />
    <ellipse cx="300" cy="140" rx="50" ry="100" fill="none" stroke="var(--art-line)" strokeWidth="3" />
    <line x1="200" y1="140" x2="400" y2="140" stroke="var(--art-line)" strokeWidth="3" />
    {/* the slice psychology mostly studied */}
    <path d="M300 40 C236 80 236 200 300 240 C270 200 270 80 300 40 Z" fill="var(--art-b)" {...INK} />
    {/* Mueller-Lyer: two equal lines */}
    {[
      { y: 96, out: false },
      { y: 186, out: true },
    ].map(({ y, out }) => {
      const d = out ? -1 : 1;
      return (
        <g key={y}>
          <line x1="520" y1={y} x2="680" y2={y} stroke="var(--art-a)" strokeWidth="8" strokeLinecap="round" />
          <path d={`M${520 + 26 * d} ${y - 24} L520 ${y} L${520 + 26 * d} ${y + 24} M${680 - 26 * d} ${y - 24} L680 ${y} L${680 - 26 * d} ${y + 24}`} fill="none" {...INK} strokeWidth="5" />
        </g>
      );
    })}
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-what-is-psychology": WhatIsPsychology,
  "w1-l2-wundt-james-first-labs": WundtJamesFirstLabs,
  "w1-l3-freud-psychoanalysis": FreudPsychoanalysis,
  "w2-l1-behaviourism": Behaviourism,
  "w2-l2-gestalt-humanistic": GestaltHumanistic,
  "w2-l3-cognitive-revolution": CognitiveRevolution,
  "w3-l1-modern-strands": ModernStrands,
  "w3-l2-subfields-applied-testing": SubfieldsAppliedTesting,
  "w3-l3-whose-psychology": WhosePsychology,
  "w4-l1-scientific-thinking": ScientificThinking,
  "w4-l2-descriptive-methods": DescriptiveMethods,
  "w4-l3-correlation-experiments": CorrelationExperiments,
  "w5-l1-measurement-reliability-validity": MeasurementReliabilityValidity,
  "w5-l2-bias-in-experiments": BiasInExperiments,
  "w5-l3-self-report-surveys": SelfReportSurveys,
  "w6-l1-ethics-history": EthicsHistory,
  "w6-l2-ethics-in-practice": EthicsInPractice,
  "w6-l3-weird-generalisability": WeirdGeneralisability,
};
