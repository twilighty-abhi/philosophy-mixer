import { BANNER, INK, type Art } from "../kit";

/** Chevron arrowhead path ending at (x, y), pointing along `deg` (0 = right, 90 = down). */
const tip = (x: number, y: number, deg: number, size = 14) => {
  const r = (deg * Math.PI) / 180;
  const wing = (d: number) => `${(x - size * Math.cos(r + d)).toFixed(1)} ${(y - size * Math.sin(r + d)).toFixed(1)}`;
  return `M${wing(0.55)} L${x} ${y} L${wing(-0.55)}`;
};

/** Five-pointed star path centred on (cx, cy). */
const star = (cx: number, cy: number, r: number, turn = 0) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = ((i * 36 + turn - 90) * Math.PI) / 180;
    const d = i % 2 === 0 ? r : r * 0.45;
    return `${i === 0 ? "M" : "L"}${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}`;
  }).join(" ") + " Z";

/** A small question mark centred on (x, y), drawn as a stroke plus a dot. */
const Question = ({ x, y, s = 1, color = "var(--art-ink)" }: { x: number; y: number; s?: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10 -10 C-10 -24 10 -24 10 -10 C10 -2 0 -1 0 8" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
    <circle cx="0" cy="18" r="3.5" fill={color} />
  </g>
);

/** Classic theories of emotion: a figure leaps back from a snake-shaped stick while arrows run both ways between the pounding heart and the feeling. */
const ClassicTheories: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="48" y1="230" x2="752" y2="230" {...INK} />
    {[96, 318, 694].map((x) => (
      <path key={x} d={`M${x} 230 l-6 -14 M${x + 8} 230 l0 -18 M${x + 16} 230 l6 -14`} fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* the stick that looks like a snake */}
    <path d="M470 216 C500 196 520 236 550 216 S600 196 632 214" fill="none" stroke="var(--art-ink)" strokeWidth="20" strokeLinecap="round" />
    <path d="M470 216 C500 196 520 236 550 216 S600 196 632 214" fill="none" stroke="var(--art-b)" strokeWidth="13" strokeLinecap="round" />
    {/* a figure leaping back, with motion lines */}
    {[124, 146, 168].map((y) => (
      <line key={y} x1="120" y1={y} x2="150" y2={y} stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
    ))}
    <g transform="translate(206 160) rotate(-14)">
      <rect x="-24" y="-22" width="48" height="74" rx="24" fill="var(--art-a)" {...INK} />
      <circle cx="0" cy="-46" r="21" fill="var(--art-a)" {...INK} />
    </g>
    {/* the pounding heart */}
    <path d="M370 132 C324 104 328 68 353 68 C364 68 370 78 370 84 C370 78 376 68 387 68 C412 68 416 104 370 132 Z" fill="var(--art-c)" {...INK} />
    <path d="M318 88 L306 82 M314 104 L300 104 M318 120 L306 126 M422 88 L434 82 M426 104 L440 104 M422 120 L434 126" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    {/* the feeling, and which comes first */}
    <ellipse cx="596" cy="96" rx="62" ry="42" fill="var(--art-paper)" {...INK} />
    <Question x={596} y={92} />
    <path d="M426 70 C466 40 500 42 528 62" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
    <path d={tip(528, 62, 35)} fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M530 128 C498 150 462 148 428 126" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    <path d={tip(428, 126, 213)} fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The basic emotions debate: a globe linked to a row of simple faces, with a magnifying glass asking whether one face means the same everywhere. */
const BasicEmotions: Art = ({ className }) => {
  const mouths = ["M-10 8 Q0 17 10 8", "M-9 11 L9 11", "M-10 14 Q0 5 10 14", "M-8 13 L8 8"];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* the globe */}
      <circle cx="150" cy="140" r="76" fill="var(--art-c)" {...INK} />
      <ellipse cx="150" cy="140" rx="30" ry="76" fill="none" stroke="var(--art-paper)" strokeWidth="3" />
      <path d="M78 116 Q150 128 222 116 M74 140 L226 140 M78 164 Q150 152 222 164" fill="none" stroke="var(--art-paper)" strokeWidth="3" />
      <line x1="236" y1="140" x2="284" y2="140" stroke="var(--art-a)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
      {/* a row of face cards */}
      {[330, 446, 562, 678].map((x, i) => {
        const y = i % 2 === 0 ? 132 : 150;
        return (
          <g key={x} transform={`translate(${x} ${y})`}>
            <rect x="-42" y="-50" width="84" height="100" rx="12" fill="var(--art-paper)" {...INK} />
            <circle cx="0" cy="-4" r="28" fill={i % 2 === 0 ? "var(--art-b)" : "var(--art-a)"} {...INK} />
            <circle cx="-9" cy="-10" r="3.5" fill="var(--art-ink)" />
            <circle cx="9" cy="-10" r="3.5" fill="var(--art-ink)" />
            <path d={mouths[i]} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      })}
      {/* the magnifying glass */}
      <line x1="596" y1="102" x2="626" y2="70" stroke="var(--art-ink)" strokeWidth="14" strokeLinecap="round" />
      <line x1="596" y1="102" x2="626" y2="70" stroke="var(--art-c)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="562" cy="128" r="44" fill="none" stroke="var(--art-ink)" strokeWidth="13" />
      <circle cx="562" cy="128" r="44" fill="none" stroke="var(--art-c)" strokeWidth="7" />
      <circle cx="660" cy="52" r="20" fill="var(--art-paper)" {...INK} />
      <Question x={660} y={49} s={0.75} />
    </svg>
  );
};

/** Appraisal and constructed emotion: one envelope, two readings, so one person gets a tangled knot and the other a bright spark. */
const Appraisal: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the same message */}
    <rect x="340" y="52" width="120" height="82" rx="8" fill="var(--art-paper)" {...INK} />
    <path d="M346 60 L400 102 L454 60" fill="none" {...INK} />
    {/* two routes of interpretation */}
    <path d="M346 122 C290 150 250 160 214 184" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeDasharray="3 11" strokeLinecap="round" />
    <path d="M454 122 C510 150 550 160 586 184" fill="none" stroke="var(--art-a)" strokeWidth="4" strokeDasharray="3 11" strokeLinecap="round" />
    {/* the worried reader and a knot of dread */}
    <rect x="148" y="190" width="48" height="56" rx="22" fill="var(--art-c)" {...INK} />
    <circle cx="172" cy="166" r="20" fill="var(--art-c)" {...INK} />
    <path
      d="M116 112 C132 112 140 106 146 92 C150 66 196 62 200 88 C204 114 152 116 152 92 C152 74 188 72 190 90 C192 104 166 106 166 92 C166 84 176 82 180 90 C186 100 208 104 222 96"
      fill="none"
      stroke="var(--art-c)"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* the curious reader and a bright spark */}
    <rect x="604" y="190" width="48" height="56" rx="22" fill="var(--art-a)" {...INK} />
    <circle cx="628" cy="166" r="20" fill="var(--art-a)" {...INK} />
    <circle cx="628" cy="86" r="22" fill="var(--art-b)" {...INK} />
    <rect x="618" y="108" width="20" height="14" rx="4" fill="var(--art-paper)" {...INK} />
    {[200, 245, 295, 340].map((a) => {
      const r = (a * Math.PI) / 180;
      return (
        <line
          key={a}
          x1={628 + 32 * Math.cos(r)}
          y1={86 + 32 * Math.sin(r)}
          x2={628 + 44 * Math.cos(r)}
          y2={86 + 44 * Math.sin(r)}
          stroke="var(--art-b)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);

/** The amygdala and fear: a rustle in the grass races straight to a small almond in the head, while a slower dotted route reaches the question of feeling afraid. */
const AmygdalaFear: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* head in profile */}
    <path
      d="M196 256 L196 216 C152 198 132 162 136 120 C142 70 186 40 238 40 C292 40 330 76 334 122 L352 158 C354 164 350 168 344 168 L336 168 L336 190 C336 204 326 212 312 212 L292 212 L292 256 Z"
      fill="var(--art-soft)"
      {...INK}
    />
    <circle cx="252" cy="140" r="32" fill="none" stroke="var(--art-a)" strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" />
    <ellipse cx="252" cy="140" rx="19" ry="12" transform="rotate(-28 252 140)" fill="var(--art-a)" {...INK} />
    {/* the rustling grass */}
    {[640, 664, 690, 716].map((x, i) => (
      <path key={x} d={`M${x} 236 Q${x - 4} ${204 - i * 4} ${x - 18 + i * 10} ${184 - (i % 2) * 12}`} fill="none" stroke="var(--art-c)" strokeWidth="7" strokeLinecap="round" />
    ))}
    <line x1="604" y1="236" x2="752" y2="236" {...INK} />
    <path d="M634 160 q8 -8 16 0 M672 146 q8 -8 16 0 M708 160 q8 -8 16 0" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    {/* fast route: straight in */}
    <path d="M610 206 L372 178" fill="none" stroke="var(--art-a)" strokeWidth="8" strokeLinecap="round" />
    <path d={tip(372, 178, 187, 18)} fill="none" stroke="var(--art-a)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    {/* slow route: up to a feeling */}
    <path d="M344 100 C380 56 430 44 470 62" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeDasharray="2 11" strokeLinecap="round" />
    <ellipse cx="528" cy="74" rx="50" ry="34" fill="var(--art-paper)" {...INK} />
    <Question x={528} y={70} s={0.85} />
  </svg>
);

/** Wanting versus liking: a figure strains towards a huge promised doughnut, while the real one on the plate is small and ordinary. */
const WantingLiking: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="64" y1="240" x2="736" y2="240" {...INK} />
    {/* the figure, leaning in and reaching */}
    <line x1="210" y1="172" x2="322" y2="140" stroke="var(--art-ink)" strokeWidth="16" strokeLinecap="round" />
    <line x1="210" y1="172" x2="322" y2="140" stroke="var(--art-a)" strokeWidth="10" strokeLinecap="round" />
    <g transform="translate(190 182) rotate(18)">
      <rect x="-24" y="-30" width="48" height="84" rx="24" fill="var(--art-a)" {...INK} />
      <circle cx="0" cy="-56" r="22" fill="var(--art-a)" {...INK} />
    </g>
    {/* what the craving promised */}
    <circle cx="530" cy="102" r="64" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeDasharray="12 10" strokeLinecap="round" />
    <circle cx="530" cy="102" r="22" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeDasharray="8 8" strokeLinecap="round" />
    {[
      [446, 50],
      [622, 70],
      [612, 160],
    ].map(([x, y]) => (
      <path key={x} d={`M${x - 9} ${y} L${x + 9} ${y} M${x} ${y - 9} L${x} ${y + 9}`} stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* what actually arrived */}
    <ellipse cx="530" cy="228" rx="70" ry="12" fill="var(--art-paper)" {...INK} />
    <circle cx="530" cy="204" r="22" fill="var(--art-b)" {...INK} />
    <circle cx="530" cy="204" r="7" fill="var(--art-wash)" {...INK} />
  </svg>
);

/** Dopamine myths: the "pleasure dose" balloon popping next to a phone, while the real molecule sits beside an arrow for a learning signal. */
const DopamineMyths: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* phone with hyped zigzags */}
    <rect x="96" y="66" width="80" height="148" rx="14" fill="var(--art-c)" {...INK} />
    <rect x="106" y="82" width="60" height="108" rx="6" fill="var(--art-paper)" {...INK} />
    {[60, 92].map((y) => (
      <path key={y} d={`M190 ${y + 20} l14 -10 l6 14 l14 -10 l6 14 l14 -10`} fill="none" stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    ))}
    {/* the heart balloon being popped */}
    <path d="M400 180 C326 140 326 70 366 70 C385 70 400 84 400 98 C400 84 415 70 434 70 C474 70 474 140 400 180 Z" fill="var(--art-a)" {...INK} />
    <path d="M400 180 C392 200 410 218 398 244" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    <path d="M386 124 l14 -8 l14 8 l0 16 l-14 8 l-14 -8 Z" fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinejoin="round" />
    <line x1="510" y1="54" x2="466" y2="98" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    <circle cx="512" cy="52" r="9" fill="var(--art-b)" {...INK} />
    <path d="M462 112 l14 6 M456 124 l10 12 M476 96 l14 -2" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    {/* the actual molecule and its signal */}
    <path d="M622 110 l30 -17 l30 17 l0 34 l-30 17 l-30 -17 Z" fill="var(--art-b)" {...INK} />
    <path d="M682 110 L712 92 L736 104" fill="none" {...INK} />
    <circle cx="736" cy="104" r="7" fill="var(--art-c)" {...INK} />
    <path d="M600 214 L712 214" fill="none" stroke="var(--art-c)" strokeWidth="7" strokeLinecap="round" />
    <path d={tip(712, 214, 0, 16)} fill="none" stroke="var(--art-c)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The process model of emotion regulation: a road with five stations, each a different moment to step in, leading to the rising wave of an emotion. */
const ProcessModel: Art = ({ className }) => {
  const fills = ["var(--art-b)", "var(--art-c)", "var(--art-b)", "var(--art-c)", "var(--art-b)"];
  const glyphs = [
    "M-9 14 L-9 -14 L9 -14 L9 14 M-16 14 L16 14 M4 0 L4 1",
    "M-14 2 h14 v12 h-14 Z M-6 -6 C-4 -16 8 -16 12 -6",
    "M-16 0 Q0 -14 16 0 Q0 14 -16 0 Z M0 -4 L0 4",
    "M-16 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M2 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M-2 -2 L2 -2",
    "M0 -14 L0 4 M-8 -4 L0 4 L8 -4 M-14 13 L14 13",
  ];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* the emotion, rising at the end of the road */}
      <path d="M624 214 C664 214 676 64 706 64 C736 64 742 214 760 214 Z" fill="var(--art-a)" {...INK} />
      {/* the road */}
      <rect x="44" y="180" width="604" height="36" rx="18" fill="var(--art-soft)" {...INK} />
      <line x1="72" y1="198" x2="620" y2="198" stroke="var(--art-paper)" strokeWidth="4" strokeDasharray="14 12" strokeLinecap="round" />
      {/* five moments to step in */}
      {[106, 222, 338, 454, 570].map((x, i) => (
        <g key={x}>
          <line x1={x} y1="150" x2={x} y2="180" {...INK} />
          <circle cx={x} cy="116" r="34" fill={fills[i]} {...INK} />
          <path d={glyphs[i]} transform={`translate(${x} 116)`} fill="none" {...INK} />
        </g>
      ))}
    </svg>
  );
};

/** Reappraisal, suppression and affect labelling: three plinths holding a lid pressed on a steaming pot, a picture frame being turned, and a cloud wearing a tag. */
const ThreeStrategies: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[170, 400, 630].map((x) => (
      <rect key={x} x={x - 76} y="218" width="152" height="22" rx="10" fill="var(--art-soft)" {...INK} />
    ))}
    {/* suppression: a lid held down, steam escaping */}
    <path d="M104 132 C90 118 108 108 94 92 M236 132 C250 118 232 108 246 92" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    <rect x="120" y="150" width="100" height="68" rx="16" fill="var(--art-c)" {...INK} />
    <rect x="110" y="136" width="120" height="16" rx="8" fill="var(--art-paper)" {...INK} />
    <path d="M148 136 L156 102 L184 102 L192 136 Z" fill="var(--art-b)" {...INK} />
    {/* reappraisal: turning the frame to see it differently */}
    <g transform="rotate(-9 400 150)">
      <rect x="342" y="104" width="116" height="94" rx="8" fill="var(--art-paper)" {...INK} />
      <circle cx="420" cy="138" r="18" fill="var(--art-b)" {...INK} />
      <path d="M362 178 C352 178 350 160 364 158 C366 144 386 140 394 152 C404 146 418 154 414 166 C426 166 428 178 418 178 Z" fill="var(--art-soft)" {...INK} />
    </g>
    <path d="M338 82 C366 46 434 44 464 76" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
    <path d={tip(464, 76, 48)} fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    {/* affect labelling: a feeling with a name tag */}
    <path d="M584 146 C560 146 558 114 582 112 C582 88 614 80 626 98 C640 76 680 84 676 112 C700 114 700 146 676 146 Z" fill="var(--art-a)" {...INK} />
    <line x1="640" y1="146" x2="648" y2="170" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    <path d="M632 170 L680 170 L680 204 L632 204 L620 187 Z" fill="var(--art-paper)" {...INK} />
    <circle cx="633" cy="187" r="3" fill="var(--art-ink)" />
    <path d="M646 182 L670 182 M646 192 L664 192" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Facial feedback and how findings shrink: a face holding a pen in its teeth beside one tall original bar and a long row of tiny replication results. */
const FacialFeedback: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the face with a pen between the teeth */}
    <circle cx="190" cy="140" r="76" fill="var(--art-b)" {...INK} />
    <circle cx="164" cy="116" r="6" fill="var(--art-ink)" />
    <circle cx="216" cy="116" r="6" fill="var(--art-ink)" />
    <rect x="94" y="156" width="190" height="18" rx="9" fill="var(--art-c)" {...INK} />
    <rect x="94" y="156" width="34" height="18" rx="9" fill="var(--art-a)" {...INK} />
    <path d="M284 158 L308 165 L284 172 Z" fill="var(--art-paper)" {...INK} />
    {/* the original effect and the replications */}
    <line x1="388" y1="232" x2="752" y2="232" {...INK} />
    <rect x="410" y="72" width="56" height="160" rx="10" fill="var(--art-a)" {...INK} />
    {Array.from({ length: 17 }, (_, i) => (
      <circle key={i} cx={524 + i * 13} cy={220 - (i % 3) * 3} r="5" fill="var(--art-c)" />
    ))}
    <path d="M478 74 C560 70 600 120 620 186" fill="none" stroke="var(--art-line)" strokeWidth="5" strokeDasharray="2 11" strokeLinecap="round" />
    <path d={tip(620, 186, 72)} fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Drives, homeostasis and needs: a self-correcting dial with its needle held in the middle, beside a slightly crooked stepped pyramid with a climber. */
const DrivesNeeds: Art = ({ className }) => {
  const tiers = ["var(--art-soft)", "var(--art-b)", "var(--art-a)", "var(--art-c)", "var(--art-b)"];
  const shift = [0, 8, -14, 6, -4];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* homeostasis: a dial with a comfort zone and correcting loop */}
      <circle cx="190" cy="134" r="68" fill="var(--art-paper)" {...INK} />
      <path d="M140 134 A50 50 0 0 1 165 91" fill="none" stroke="var(--art-c)" strokeWidth="10" strokeLinecap="round" />
      <path d="M172 87 A50 50 0 0 1 208 87" fill="none" stroke="var(--art-b)" strokeWidth="10" strokeLinecap="round" />
      <path d="M215 91 A50 50 0 0 1 240 134" fill="none" stroke="var(--art-a)" strokeWidth="10" strokeLinecap="round" />
      <line x1="190" y1="134" x2="190" y2="94" {...INK} strokeWidth="5" />
      <circle cx="190" cy="134" r="8" fill="var(--art-ink)" />
      <path d="M118 214 C150 242 230 242 262 214" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
      <path d={tip(118, 214, 220)} fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M262 54 C230 28 150 28 118 54" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
      <path d={tip(118, 54, 140)} fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {/* the hierarchy of needs, not quite square */}
      {tiers.map((fill, i) => {
        const w = 320 - 66 * i;
        return <rect key={i} x={540 - w / 2 + shift[i]} y={202 - 34 * i} width={w} height="34" rx="6" fill={fill} {...INK} />;
      })}
      <rect x="641" y="140" width="20" height="28" rx="9" fill="var(--art-c)" {...INK} />
      <circle cx="651" cy="128" r="10" fill="var(--art-c)" {...INK} />
    </svg>
  );
};

/** Self-determination theory: a reader on a three-legged stool, one leg per need, between a heavy weight of pressure and a sprouting plant of interest. */
const SelfDetermination: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="84" y1="244" x2="716" y2="244" stroke="var(--art-line)" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />
    {/* pressure: a heavy weight */}
    <path d="M136 186 C136 160 164 160 164 186" fill="none" {...INK} strokeWidth="6" />
    <path d="M104 244 L120 184 L180 184 L196 244 Z" fill="var(--art-soft)" {...INK} />
    {/* three legs, three needs */}
    {(
      [
        [350, 326, "var(--art-a)"],
        [400, 400, "var(--art-b)"],
        [450, 474, "var(--art-c)"],
      ] as const
    ).map(([x1, x2, c]) => (
      <g key={x1}>
        <line x1={x1} y1="182" x2={x2} y2="242" stroke="var(--art-ink)" strokeWidth="16" strokeLinecap="round" />
        <line x1={x1} y1="182" x2={x2} y2="242" stroke={c} strokeWidth="10" strokeLinecap="round" />
      </g>
    ))}
    <rect x="328" y="168" width="144" height="16" rx="8" fill="var(--art-paper)" {...INK} />
    {/* the reader */}
    <rect x="374" y="100" width="48" height="70" rx="22" fill="var(--art-soft)" {...INK} />
    <circle cx="398" cy="76" r="22" fill="var(--art-soft)" {...INK} />
    <path d="M414 120 L440 110 L440 142 L414 152 Z M440 110 L466 120 L466 152 L440 142 Z" fill="var(--art-paper)" {...INK} />
    <path d={star(484, 84, 12)} fill="var(--art-b)" {...INK} />
    {/* interest: a sprouting plant */}
    <path d="M650 204 C650 180 646 160 650 136" fill="none" {...INK} strokeWidth="4" />
    <path d="M650 172 C626 170 614 154 616 140 C636 140 650 154 650 172 Z" fill="var(--art-b)" {...INK} />
    <path d="M650 156 C670 154 684 138 682 122 C662 124 650 138 650 156 Z" fill="var(--art-b)" {...INK} />
    <circle cx="650" cy="128" r="9" fill="var(--art-a)" {...INK} />
    <path d="M622 244 L616 204 L684 204 L678 244 Z" fill="var(--art-a)" {...INK} />
  </svg>
);

/** Rewards and goals: a child's easel with a drawing, gold-star stickers drifting away, and an arrow landing in a target. */
const RewardsGoals: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the easel and drawing */}
    <path d="M214 244 L246 66 M286 244 L254 66 M250 244 L250 200" fill="none" {...INK} strokeWidth="6" />
    <rect x="178" y="78" width="144" height="112" rx="6" fill="var(--art-paper)" {...INK} />
    <circle cx="214" cy="110" r="14" fill="var(--art-b)" {...INK} />
    <path d="M190 178 Q250 120 310 178 Z" fill="var(--art-c)" {...INK} />
    <rect x="170" y="188" width="160" height="12" rx="5" fill="var(--art-b)" {...INK} />
    {/* the stickers drifting away */}
    <path d="M352 70 C400 90 380 150 420 214" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    <path d={star(360, 72, 20, 8)} fill="var(--art-b)" {...INK} />
    <path d={star(396, 140, 16, -14)} fill="var(--art-b)" {...INK} />
    <path d={star(420, 214, 12, 20)} fill="var(--art-b)" {...INK} />
    {/* a goal with an arrow in it */}
    {[80, 56, 32, 12].map((r, i) => (
      <circle key={r} cx="610" cy="140" r={r} fill={["var(--art-a)", "var(--art-paper)", "var(--art-a)", "var(--art-b)"][i]} {...INK} />
    ))}
    <line x1="612" y1="138" x2="704" y2="54" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    <path d="M704 54 L722 52 L712 66 Z M694 62 L712 60 L702 74 Z" fill="var(--art-c)" {...INK} />
  </svg>
);

/** How habits form: a deep, well-worn path from a front door to the old bus stop, with a faint new route branching off. */
const HabitsForm: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* home */}
    <rect x="62" y="122" width="108" height="114" rx="4" fill="var(--art-soft)" {...INK} />
    <path d="M48 128 L116 66 L184 128 Z" fill="var(--art-c)" {...INK} />
    <rect x="98" y="172" width="36" height="64" rx="5" fill="var(--art-paper)" {...INK} />
    <line x1="40" y1="236" x2="760" y2="236" {...INK} />
    {/* the worn groove of habit */}
    <path d="M134 236 C250 236 290 180 400 184 S600 236 690 236" fill="none" stroke="var(--art-ink)" strokeWidth="30" strokeLinecap="round" />
    <path d="M134 236 C250 236 290 180 400 184 S600 236 690 236" fill="none" stroke="var(--art-b)" strokeWidth="24" strokeLinecap="round" />
    {/* a faint new route */}
    <path d="M380 180 C420 140 470 128 512 128" fill="none" stroke="var(--art-a)" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
    <line x1="530" y1="176" x2="530" y2="104" stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="530" cy="92" r="18" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="6 6" />
    {/* the old stop */}
    <line x1="700" y1="226" x2="700" y2="96" {...INK} strokeWidth="6" />
    <circle cx="700" cy="80" r="28" fill="var(--art-a)" {...INK} />
    <rect x="686" y="70" width="28" height="20" rx="5" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** Ego depletion and the willpower debate: a battery nearly drained with a question mark over it, beside cookies and a bowl of radishes. */
const EgoDepletion: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the "limited fuel" battery */}
    <rect x="112" y="82" width="260" height="120" rx="18" fill="var(--art-paper)" {...INK} />
    <rect x="372" y="118" width="20" height="48" rx="6" fill="var(--art-soft)" {...INK} />
    {[0, 1, 2, 3].map((i) =>
      i === 0 ? (
        <rect key={i} x={130 + i * 60} y="100" width="46" height="84" rx="8" fill="var(--art-a)" {...INK} />
      ) : (
        <rect key={i} x={130 + i * 60} y="100" width="46" height="84" rx="8" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeDasharray="6 8" />
      ),
    )}
    <Question x={446} y={92} s={1.8} color="var(--art-c)" />
    {/* the cookies and radishes */}
    <line x1="490" y1="238" x2="752" y2="238" {...INK} />
    {[
      [540, 202],
      [580, 202],
      [560, 172],
    ].map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <circle cx={x} cy={y} r="19" fill="var(--art-b)" {...INK} />
        <circle cx={x - 6} cy={y - 4} r="2.5" fill="var(--art-ink)" />
        <circle cx={x + 6} cy={y + 5} r="2.5" fill="var(--art-ink)" />
      </g>
    ))}
    <ellipse cx="560" cy="226" rx="62" ry="12" fill="var(--art-paper)" {...INK} />
    {[668, 704].map((x) => (
      <g key={x}>
        <path d={`M${x} 170 C${x - 16} 164 ${x - 22} 146 ${x - 14} 136 C${x - 6} 146 ${x - 2} 156 ${x} 170 Z M${x} 170 C${x + 4} 154 ${x + 12} 142 ${x + 22} 140 C${x + 22} 154 ${x + 12} 166 ${x} 170 Z`} fill="var(--art-b)" {...INK} />
        <circle cx={x} cy="184" r="17" fill="var(--art-a)" {...INK} />
      </g>
    ))}
    <path d="M636 190 L736 190 C736 222 708 236 686 236 C664 236 636 222 636 190 Z" fill="var(--art-c)" {...INK} />
  </svg>
);

/** The marshmallow test and if-then plans: one marshmallow now or two later, a clock ticking between them, and a two-way signpost for planning ahead. */
const Marshmallow: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="48" y="206" width="704" height="20" rx="10" fill="var(--art-soft)" {...INK} />
    {/* one now */}
    <ellipse cx="210" cy="200" rx="66" ry="12" fill="var(--art-c)" {...INK} />
    {/* two later */}
    <ellipse cx="490" cy="200" rx="80" ry="12" fill="var(--art-c)" {...INK} />
    {[210, 462, 518].map((x) => (
      <g key={x}>
        <rect x={x - 22} y="156" width="44" height="42" rx="10" fill="var(--art-paper)" {...INK} />
        <ellipse cx={x} cy="158" rx="22" ry="7" fill="var(--art-paper)" {...INK} />
      </g>
    ))}
    {/* waiting */}
    <path d="M276 150 C310 110 370 110 404 146" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" />
    <path d={tip(404, 146, 48)} fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="340" cy="66" r="32" fill="var(--art-paper)" {...INK} />
    <path d="M340 66 L340 46 M340 66 L354 74" fill="none" {...INK} />
    {/* if this, then that */}
    <rect x="654" y="64" width="12" height="142" rx="4" fill="var(--art-b)" {...INK} />
    <path d="M618 74 L700 74 L716 92 L700 110 L618 110 Z" fill="var(--art-a)" {...INK} />
    <path d="M702 124 L620 124 L604 142 L620 160 L702 160 Z" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the lesson's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-classic-theories-of-emotion": ClassicTheories,
  "w1-l2-basic-emotions-debate": BasicEmotions,
  "w1-l3-appraisal-and-constructed-emotion": Appraisal,
  "w2-l1-amygdala-and-fear": AmygdalaFear,
  "w2-l2-reward-prediction-error-wanting-liking": WantingLiking,
  "w2-l3-dopamine-myths": DopamineMyths,
  "w3-l1-process-model-of-emotion-regulation": ProcessModel,
  "w3-l2-reappraisal-suppression-affect-labeling": ThreeStrategies,
  "w3-l3-facial-feedback-and-regulatory-flexibility": FacialFeedback,
  "w4-l1-drives-homeostasis-needs": DrivesNeeds,
  "w4-l2-self-determination-theory": SelfDetermination,
  "w4-l3-rewards-goals-self-efficacy": RewardsGoals,
  "w5-l1-how-habits-form": HabitsForm,
  "w5-l2-ego-depletion-and-willpower": EgoDepletion,
  "w5-l3-self-control-tools-and-the-marshmallow-test": Marshmallow,
};
