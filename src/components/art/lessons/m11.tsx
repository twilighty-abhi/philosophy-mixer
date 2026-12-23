import { BANNER, INK, type Art } from "../kit";

/** An abstract person standing with feet at (x, y): a rounded body and a circle head. */
function Person({ x, y, fill, s = 1, r = 0 }: { x: number; y: number; fill: string; s?: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-20 0 V-28 Q-20 -46 0 -46 Q20 -46 20 -28 V0 Z" fill={fill} {...INK} strokeWidth={3 / s} />
      <circle cx="0" cy="-62" r="14" fill={fill} {...INK} strokeWidth={3 / s} />
    </g>
  );
}

/** A question mark drawn as a path, centred on (x, y). */
function Query({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-12 -14 Q-12 -30 0 -30 Q13 -30 13 -17 Q13 -7 0 -1 V8" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="0" cy="22" r="4.5" fill={color} />
    </g>
  );
}

/** What an argument is: two temples, one standing on solid premise pillars, one identical in form but resting on a hollow, false pillar. */
const WhatIsAnArgument: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="70" y1="236" x2="730" y2="236" {...INK} />
    {/* sound: true premises, valid form */}
    <rect x="186" y="132" width="40" height="104" rx="6" fill="var(--art-a)" {...INK} />
    <rect x="294" y="132" width="40" height="104" rx="6" fill="var(--art-a)" {...INK} />
    <rect x="166" y="108" width="188" height="26" rx="6" fill="var(--art-paper)" {...INK} />
    <path d="M176 108 L260 52 L344 108 Z" fill="var(--art-b)" {...INK} />
    {/* valid but unsound: same shape, one premise is hollow */}
    <rect x="466" y="132" width="40" height="104" rx="6" fill="var(--art-paper)" {...INK} strokeDasharray="8 8" />
    <rect x="574" y="132" width="40" height="104" rx="6" fill="var(--art-a)" {...INK} />
    <rect x="446" y="108" width="188" height="26" rx="6" fill="var(--art-paper)" {...INK} />
    <path d="M456 108 L540 52 L624 108 Z" fill="var(--art-soft)" {...INK} />
  </svg>
);

/** Conditional reasoning: four cards on a table, the two that can break the rule lifted to be turned over. */
const ConditionalReasoning: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="96" y="200" width="608" height="36" rx="12" fill="var(--art-soft)" {...INK} />
    {[
      { x: 160, lift: true, rot: -8 },
      { x: 300, lift: false, rot: 0 },
      { x: 440, lift: false, rot: 0 },
      { x: 580, lift: true, rot: 8 },
    ].map((c, i) => (
      <g key={c.x} transform={`translate(${c.x + 45} ${c.lift ? 128 : 146}) rotate(${c.rot})`}>
        <rect x="-45" y="-62" width="90" height="124" rx="10" fill="var(--art-paper)" {...INK} />
        {i === 0 && <circle cx="0" cy="0" r="20" fill="var(--art-a)" {...INK} />}
        {i === 1 && <circle cx="0" cy="0" r="20" fill="none" {...INK} strokeDasharray="6 7" />}
        {i === 2 && <rect x="-19" y="-19" width="38" height="38" rx="5" fill="var(--art-c)" {...INK} />}
        {i === 3 && <rect x="-19" y="-19" width="38" height="38" rx="5" fill="none" {...INK} strokeDasharray="6 7" />}
      </g>
    ))}
    {/* turn-over arrows above the two cards that matter */}
    {[205, 625].map((x, i) => (
      <g key={x}>
        <path d={i === 0 ? `M${x - 34} 48 Q${x} 24 ${x + 34} 48` : `M${x + 34} 48 Q${x} 24 ${x - 34} 48`} fill="none" stroke="var(--art-b)" strokeWidth="6" strokeLinecap="round" />
        <path d={i === 0 ? `M${x + 22} 44 L${x + 36} 50 L${x + 34} 35` : `M${x - 22} 44 L${x - 36} 50 L${x - 34} 35`} fill="none" stroke="var(--art-b)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ))}
  </svg>
);

/** Informal fallacies: a rope bridge with planks missing, and a walker stopping to look closer before crossing. */
const InformalFallacies: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M-4 284 V160 H226 Q246 160 246 180 V284 Z" fill="var(--art-soft)" {...INK} />
    <path d="M804 284 V160 H574 Q554 160 554 180 V284 Z" fill="var(--art-soft)" {...INK} />
    {/* ropes */}
    <path d="M246 112 Q400 150 554 112" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    <path d="M246 160 Q400 196 554 160" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    {/* planks, with a gap in the middle */}
    {[262, 290, 318, 346, 456, 484, 512, 536].map((x) => {
      const t = (x - 246) / 308;
      const y = 160 + 4 * 36 * t * (1 - t);
      return <rect key={x} x={x - 9} y={y - 6} width="18" height="14" rx="3" fill="var(--art-b)" {...INK} />;
    })}
    {/* the plank that fell */}
    <rect x="392" y="222" width="18" height="40" rx="3" transform="rotate(24 401 242)" fill="var(--art-b)" {...INK} />
    {[240, 548].map((x) => (
      <rect key={x} x={x} y="100" width="12" height="62" rx="4" fill="var(--art-c)" {...INK} />
    ))}
    {/* walker with a magnifying glass */}
    <Person x={150} y={160} fill="var(--art-a)" s={0.95} />
    <line x1="170" y1="116" x2="186" y2="100" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="198" cy="88" r="16" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** Critical thinking: one key fits the door it was cut for, while the differently shaped doors stay shut. Skills do not travel on their own. */
const CriticalThinking: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="740" y2="236" {...INK} />
    {/* key with a round bit */}
    <g transform="translate(96 150) rotate(-10)">
      <circle cx="40" cy="0" r="32" fill="var(--art-b)" {...INK} />
      <circle cx="40" cy="0" r="12" fill="var(--art-wash)" {...INK} />
      <rect x="70" y="-9" width="110" height="18" rx="6" fill="var(--art-b)" {...INK} />
      <circle cx="186" cy="0" r="16" fill="var(--art-b)" {...INK} />
    </g>
    <path d="M300 132 C330 120 352 130 372 150" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    {/* door 1: arched, round keyhole, ajar */}
    <path d="M380 236 V130 Q380 86 425 86 Q470 86 470 130 V236 Z" fill="var(--art-paper)" {...INK} />
    <path d="M380 236 V130 Q380 92 410 88 L440 98 V236 Z" fill="var(--art-a)" {...INK} />
    <circle cx="424" cy="170" r="7" fill="var(--art-ink)" />
    {/* door 2: square, square keyhole */}
    <rect x="510" y="86" width="90" height="150" rx="6" fill="var(--art-soft)" {...INK} />
    <rect x="548" y="164" width="14" height="14" rx="2" fill="var(--art-ink)" />
    {/* door 3: pointed, triangular keyhole */}
    <path d="M640 236 V120 L685 80 L730 120 V236 Z" fill="var(--art-soft)" {...INK} />
    <path d="M685 162 L694 178 H676 Z" fill="var(--art-ink)" />
  </svg>
);

/** Knowledge and Gettier: a stopped clock that happens to show the right time, and the person who trusts it. */
const KnowledgeAndGettier: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="740" y2="236" stroke="var(--art-line)" strokeWidth="3" />
    <circle cx="290" cy="134" r="88" fill="var(--art-a)" {...INK} />
    <circle cx="290" cy="134" r="70" fill="var(--art-paper)" {...INK} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      return (
        <line key={i} x1={290 + 58 * Math.sin(a)} y1={134 - 58 * Math.cos(a)} x2={290 + 64 * Math.sin(a)} y2={134 - 64 * Math.cos(a)} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
      );
    })}
    <line x1="290" y1="134" x2="290" y2="84" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    <line x1="290" y1="134" x2="326" y2="134" stroke="var(--art-ink)" strokeWidth="7" strokeLinecap="round" />
    <circle cx="290" cy="134" r="6" fill="var(--art-b)" {...INK} />
    {/* stopped: a pause mark */}
    <rect x="276" y="158" width="8" height="20" rx="3" fill="var(--art-c)" />
    <rect x="296" y="158" width="8" height="20" rx="3" fill="var(--art-c)" />
    {/* the believer and their belief */}
    <Person x={570} y={236} fill="var(--art-b)" />
    <circle cx="540" cy="146" r="6" fill="var(--art-paper)" {...INK} />
    <circle cx="522" cy="122" r="9" fill="var(--art-paper)" {...INK} />
    <circle cx="468" cy="80" r="40" fill="var(--art-paper)" {...INK} />
    <circle cx="468" cy="80" r="24" fill="var(--art-soft)" {...INK} />
    <line x1="468" y1="80" x2="468" y2="64" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    <line x1="468" y1="80" x2="480" y2="80" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Scepticism: a brain in a jar wired to a screen that shows a sunny landscape. How would it know? */
const Scepticism: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="740" y2="236" stroke="var(--art-line)" strokeWidth="3" />
    {/* jar */}
    <rect x="140" y="92" width="170" height="144" rx="26" fill="var(--art-paper)" {...INK} />
    <path d="M143 150 H307 V210 Q307 233 284 233 H166 Q143 233 143 210 Z" fill="var(--art-soft)" />
    <rect x="130" y="70" width="190" height="26" rx="8" fill="var(--art-c)" {...INK} />
    <g fill="var(--art-b)" {...INK}>
      <circle cx="200" cy="168" r="26" />
      <circle cx="250" cy="168" r="26" />
      <circle cx="225" cy="148" r="28" />
    </g>
    <path d="M214 148 Q222 140 230 150 Q238 160 244 150" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="225" y1="96" x2="225" y2="122" stroke="var(--art-ink)" strokeWidth="3" />
    {/* cable */}
    <path d="M280 70 C300 30 400 30 470 100" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    {/* screen showing the world */}
    <rect x="460" y="76" width="220" height="134" rx="14" fill="var(--art-paper)" {...INK} />
    <rect x="476" y="92" width="188" height="102" rx="6" fill="var(--art-soft)" />
    <path d="M476 194 L476 168 Q530 128 580 162 Q620 140 664 160 V194 Z" fill="var(--art-a)" />
    <circle cx="626" cy="120" r="14" fill="var(--art-b)" />
    <rect x="476" y="92" width="188" height="102" rx="6" fill="none" {...INK} />
    <rect x="556" y="210" width="28" height="26" fill="var(--art-paper)" {...INK} />
    <Query x={730} y={84} color="var(--art-c)" />
  </svg>
);

/** Testimony: something known passes from teller to teller, each speech bubble carrying the same star. */
const Testimony: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="740" y2="236" stroke="var(--art-line)" strokeWidth="3" />
    <Person x={150} y={236} fill="var(--art-c)" s={1.1} />
    <Person x={400} y={236} fill="var(--art-a)" />
    <Person x={640} y={236} fill="var(--art-b)" s={0.78} />
    {/* speech bubbles */}
    {[
      { x: 196, y: 60, tail: "M214 112 L196 132 L232 112" },
      { x: 446, y: 70, tail: "M462 122 L446 142 L480 122" },
    ].map((b) => (
      <g key={b.x}>
        <rect x={b.x} y={b.y} width="104" height="62" rx="18" fill="var(--art-paper)" {...INK} />
        <path d={b.tail} fill="var(--art-paper)" {...INK} />
        <rect x={b.x + 10} y={b.y + 49} width="40" height="10" fill="var(--art-paper)" />
        <path
          transform={`translate(${b.x + 52} ${b.y + 31})`}
          d="M0 -18 L5 -6 L18 -6 L8 2 L12 15 L0 7 L-12 15 L-8 2 L-18 -6 L-5 -6 Z"
          fill="var(--art-b)"
          {...INK}
          strokeWidth="2.5"
        />
      </g>
    ))}
    <path d="M300 82 Q370 40 440 90" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    <path d="M552 98 Q600 80 628 130" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    {/* a book at the first teller's feet */}
    <rect x="40" y="208" width="58" height="28" rx="4" fill="var(--art-a)" {...INK} />
    <line x1="48" y1="218" x2="88" y2="218" stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** A swan on the water, facing left, outlined and filled. */
function Swan({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-24 -20 C-42 -40 -12 -58 -24 -76" fill="none" stroke="var(--art-ink)" strokeWidth="16" strokeLinecap="round" />
      <path d="M-24 -20 C-42 -40 -12 -58 -24 -76" fill="none" stroke={fill} strokeWidth="10" strokeLinecap="round" />
      <path d="M-30 -80 L-46 -74 L-30 -70 Z" fill="var(--art-b)" {...INK} strokeWidth="2.5" />
      <circle cx="-24" cy="-77" r="9" fill={fill} {...INK} />
      <path d="M-38 -8 C-38 -30 0 -32 26 -26 L44 -44 C42 -18 34 8 0 8 C-24 8 -38 4 -38 -8 Z" fill={fill} {...INK} />
    </g>
  );
}

/** Popper and falsification: a row of white swans and one dark swan under a magnifying glass. One counterexample is enough. */
const PopperFalsification: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M-4 200 Q100 190 200 200 T400 200 T600 200 T804 200 V284 H-4 Z" fill="var(--art-soft)" />
    {[120, 240, 360, 480].map((x) => (
      <Swan key={x} x={x} y={206} fill="var(--art-paper)" />
    ))}
    <Swan x={630} y={206} fill="var(--art-c)" />
    {[90, 330, 560].map((x) => (
      <path key={x} d={`M${x} 238 q14 -8 28 0 t28 0`} fill="none" stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" />
    ))}
    {/* magnifying glass */}
    <circle cx="624" cy="150" r="64" fill="none" stroke="var(--art-ink)" strokeWidth="10" />
    <circle cx="624" cy="150" r="64" fill="none" stroke="var(--art-b)" strokeWidth="5" />
    <line x1="672" y1="196" x2="716" y2="240" stroke="var(--art-ink)" strokeWidth="16" strokeLinecap="round" />
    <line x1="672" y1="196" x2="716" y2="240" stroke="var(--art-b)" strokeWidth="10" strokeLinecap="round" />
  </svg>
);

/** Kuhn and Lakatos: a planet's orbit wobbles, and instead of dropping the theory an astronomer searches for an unseen planet further out. */
const ScienceChange: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[130, 250, 380].map((r) => (
      <circle key={r} cx="110" cy="150" r={r} fill="none" stroke="var(--art-line)" strokeWidth="3" strokeDasharray={r === 380 ? "4 10" : undefined} />
    ))}
    <circle cx="110" cy="150" r="52" fill="var(--art-b)" {...INK} />
    <circle cx="234" cy="110" r="14" fill="var(--art-c)" {...INK} />
    {/* the misbehaving planet, with its wobble */}
    <path d="M342 238 q10 -16 22 -10 t20 -12" fill="none" stroke="var(--art-a)" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="350" cy="214" rx="38" ry="10" fill="none" stroke="var(--art-ink)" strokeWidth="3" transform="rotate(-20 350 214)" />
    <circle cx="350" cy="214" r="22" fill="var(--art-a)" {...INK} />
    {/* the predicted, unseen planet */}
    <circle cx="488" cy="100" r="24" fill="var(--art-paper)" {...INK} strokeDasharray="6 7" />
    {/* astronomer and telescope, aimed at the predicted planet */}
    <g transform="rotate(24 610 150)">
      <rect x="540" y="138" width="124" height="26" rx="8" fill="var(--art-c)" {...INK} />
      <rect x="532" y="134" width="18" height="34" rx="6" fill="var(--art-c)" {...INK} />
      <rect x="662" y="142" width="22" height="18" rx="5" fill="var(--art-paper)" {...INK} />
    </g>
    <line x1="640" y1="170" x2="616" y2="236" {...INK} />
    <line x1="640" y1="170" x2="664" y2="236" {...INK} />
    <Person x={720} y={236} fill="var(--art-b)" s={0.95} />
  </svg>
);

/** Consequentialism and deontology: a trolley approaches a fork, with a lever, five markers on one track and one on the other. */
const TrolleyFork: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* tracks: outlined bands */}
    {["var(--art-ink)", "var(--art-soft)"].map((c, i) => (
      <g key={c} fill="none" stroke={c} strokeWidth={i === 0 ? 26 : 20} strokeLinecap="round">
        <path d="M-10 212 H810" />
        <path d="M370 212 C470 212 520 124 810 124" />
      </g>
    ))}
    {[40, 90, 140, 190, 240, 290, 340].map((x) => (
      <line key={x} x1={x} y1="204" x2={x} y2="220" stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
    ))}
    {/* trolley */}
    <rect x="74" y="140" width="150" height="62" rx="12" fill="var(--art-a)" {...INK} />
    <rect x="90" y="152" width="34" height="26" rx="5" fill="var(--art-paper)" {...INK} />
    <rect x="134" y="152" width="34" height="26" rx="5" fill="var(--art-paper)" {...INK} />
    <rect x="178" y="152" width="30" height="26" rx="5" fill="var(--art-paper)" {...INK} />
    <line x1="150" y1="140" x2="150" y2="110" {...INK} />
    {[106, 192].map((x) => (
      <circle key={x} cx={x} cy="206" r="12" fill="var(--art-paper)" {...INK} />
    ))}
    {/* lever at the fork */}
    <rect x="300" y="168" width="52" height="16" rx="5" fill="var(--art-c)" {...INK} />
    <line x1="326" y1="170" x2="356" y2="104" {...INK} strokeWidth="6" />
    <circle cx="358" cy="100" r="11" fill="var(--art-b)" {...INK} />
    {/* five on the main line, one on the branch */}
    {[600, 636, 672, 708, 744].map((x) => (
      <circle key={x} cx={x} cy="190" r="10" fill="var(--art-b)" {...INK} />
    ))}
    <circle cx="700" cy="102" r="10" fill="var(--art-b)" {...INK} />
  </svg>
);

/** A flame of a given scale with its base at (x, y). */
function Flame({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 0 C-22 0 -26 -26 -10 -42 C-8 -30 0 -28 0 -52 C16 -38 24 -20 20 -8 C17 -2 9 0 0 0 Z"
      fill={fill}
      {...INK}
      strokeWidth={3 / s}
    />
  );
}

/** Virtue ethics: a figure balanced on a rope at the mean, between a timid flicker and a reckless blaze. */
const VirtueEthics: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="740" y2="236" {...INK} />
    {[96, 692].map((x) => (
      <rect key={x} x={x} y="80" width="12" height="156" rx="4" fill="var(--art-c)" {...INK} />
    ))}
    <path d="M108 96 Q400 150 692 96" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    <Flame x={200} y={236} s={0.75} fill="var(--art-soft)" />
    <Flame x={600} y={236} s={1.6} fill="var(--art-b)" />
    {/* the walker at the mean, with a balancing pole */}
    <Person x={400} y={123} fill="var(--art-a)" />
    <line x1="300" y1="92" x2="500" y2="84" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="300" cy="92" r="7" fill="var(--art-b)" {...INK} />
    <circle cx="500" cy="84" r="7" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Moral psychology: a small rider on a large elephant. Intuition does most of the steering; reasoning rides on top. */
const MoralPsychology: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="80" y1="242" x2="720" y2="242" stroke="var(--art-line)" strokeWidth="3" />
    {[270, 330, 430, 488].map((x) => (
      <rect key={x} x={x} y="190" width="40" height="52" rx="10" fill="var(--art-soft)" {...INK} />
    ))}
    <path d="M232 160 Q212 180 218 206" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="380" cy="160" rx="150" ry="66" fill="var(--art-soft)" {...INK} />
    <path d="M590 168 C620 198 600 230 628 236" fill="none" stroke="var(--art-ink)" strokeWidth="30" strokeLinecap="round" />
    <path d="M590 168 C620 198 600 230 628 236" fill="none" stroke="var(--art-soft)" strokeWidth="24" strokeLinecap="round" />
    <circle cx="560" cy="140" r="56" fill="var(--art-soft)" {...INK} />
    <path d="M520 106 Q478 120 486 160 Q492 196 530 178 Z" fill="var(--art-a)" {...INK} />
    <circle cx="578" cy="128" r="5" fill="var(--art-ink)" />
    {/* rider with reins */}
    <Person x={380} y={98} fill="var(--art-b)" s={0.72} />
    <path d="M392 72 Q480 70 540 112" fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Stoic psychology: a figure sits calm inside a clear dome while the storm, which is not up to them, rages outside. */
const StoicPsychology: Art = ({ className }) => {
  const rain: { x: number; y: number }[] = [];
  for (let x = 60; x <= 740; x += 44) {
    for (let y = 110; y <= 220; y += 40) {
      const ox = x + ((y / 40) % 2) * 22;
      if (Math.hypot(ox - 400, y - 236) > 136) rain.push({ x: ox, y });
    }
  }
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {rain.map((d) => (
        <line key={`${d.x}-${d.y}`} x1={d.x} y1={d.y} x2={d.x - 8} y2={d.y + 18} stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
      ))}
      {[
        { x: 170, y: 66, s: 1 },
        { x: 400, y: 54, s: 1.15 },
        { x: 630, y: 66, s: 1 },
      ].map((c) => (
        <g key={c.x} transform={`translate(${c.x} ${c.y}) scale(${c.s})`} fill="var(--art-c)" {...INK} strokeWidth={3 / c.s}>
          <path d="M-70 24 Q-74 0 -48 -2 Q-42 -30 -10 -26 Q12 -44 38 -24 Q72 -26 72 4 Q84 24 62 26 Z" />
        </g>
      ))}
      <path d="M612 92 L594 124 H614 L600 156" fill="none" stroke="var(--art-b)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="60" y1="236" x2="740" y2="236" {...INK} />
      {/* the dome of calm */}
      <path d="M284 236 A116 116 0 0 1 516 236 Z" fill="var(--art-paper)" {...INK} />
      <ellipse cx="400" cy="226" rx="52" ry="12" fill="var(--art-a)" {...INK} />
      <path d="M380 220 V186 Q380 170 400 170 Q420 170 420 186 V220 Z" fill="var(--art-a)" {...INK} />
      <circle cx="400" cy="154" r="14" fill="var(--art-a)" {...INK} />
      <path d="M394 158 Q400 162 406 158" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};

/** Stoicism and CBT: an event passes through a lens of judgement, and what comes out the other side depends on the lens. */
const StoicismAndCbt: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="740" y2="236" stroke="var(--art-line)" strokeWidth="3" />
    {/* the event */}
    <g fill="var(--art-c)" {...INK}>
      <path d="M90 150 Q86 124 114 122 Q122 94 154 100 Q176 84 200 104 Q232 104 230 132 Q244 152 222 156 Z" />
    </g>
    <path d="M160 158 L148 182 H164 L154 206" fill="none" stroke="var(--art-b)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    {/* rays into and out of the lens */}
    {[-44, 0, 44].map((dy) => (
      <g key={dy}>
        <line x1="250" y1={140 + dy} x2="384" y2={140 + dy} stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
        <line x1="420" y1={140 + dy} x2="590" y2={140 + dy * 0.15} stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
      </g>
    ))}
    {/* lens on a stand */}
    <rect x="394" y="214" width="16" height="22" fill="var(--art-paper)" {...INK} />
    <rect x="370" y="230" width="64" height="10" rx="4" fill="var(--art-c)" {...INK} />
    <ellipse cx="402" cy="140" rx="30" ry="80" fill="var(--art-soft)" {...INK} />
    <path d="M390 92 Q382 120 386 150" fill="none" stroke="var(--art-paper)" strokeWidth="5" strokeLinecap="round" />
    {/* a calmer result: a small sun */}
    <circle cx="650" cy="140" r="34" fill="var(--art-b)" {...INK} />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return <line key={i} x1={650 + 46 * Math.cos(a)} y1={140 + 46 * Math.sin(a)} x2={650 + 60 * Math.cos(a)} y2={140 + 60 * Math.sin(a)} stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />;
    })}
  </svg>
);

/** Epicurus: two friends in a small garden under a tree, with bread, a cup and a pot of cheese on the table. */
const Epicurus: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M60 236 Q400 220 740 236 V246 H60 Z" fill="var(--art-soft)" {...INK} />
    {/* tree */}
    <rect x="156" y="130" width="22" height="106" rx="6" fill="var(--art-c)" {...INK} />
    <g fill="var(--art-a)" {...INK}>
      <circle cx="130" cy="110" r="40" />
      <circle cx="206" cy="108" r="42" />
      <circle cx="166" cy="76" r="48" />
    </g>
    {/* table and simple food */}
    <rect x="340" y="176" width="160" height="14" rx="5" fill="var(--art-paper)" {...INK} />
    <line x1="360" y1="190" x2="360" y2="232" {...INK} />
    <line x1="480" y1="190" x2="480" y2="232" {...INK} />
    <path d="M356 176 Q356 148 390 148 Q424 148 424 176 Z" fill="var(--art-b)" {...INK} />
    <line x1="376" y1="156" x2="370" y2="168" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="394" y1="154" x2="390" y2="168" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M434 150 H458 L454 176 H438 Z" fill="var(--art-c)" {...INK} />
    <rect x="464" y="156" width="26" height="20" rx="6" fill="var(--art-paper)" {...INK} />
    <rect x="468" y="150" width="18" height="8" rx="3" fill="var(--art-soft)" {...INK} />
    <Person x={290} y={236} fill="var(--art-b)" />
    <Person x={560} y={236} fill="var(--art-a)" />
    {/* a few flowers */}
    {[650, 690, 720].map((x, i) => (
      <g key={x}>
        <line x1={x} y1="234" x2={x} y2={204 - i * 6} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
        <circle cx={x} cy={200 - i * 6} r="8" fill="var(--art-b)" {...INK} />
      </g>
    ))}
  </svg>
);

/** Kierkegaard and Nietzsche: one figure leaves the crowd and leaps up onto higher ground of their own choosing. */
const BecomingWhoYouAre: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="40" y1="236" x2="760" y2="236" {...INK} />
    {/* crowd of alike figures */}
    {[
      { x: 70, s: 0.8 },
      { x: 112, s: 0.86 },
      { x: 154, s: 0.8 },
      { x: 196, s: 0.86 },
      { x: 238, s: 0.8 },
    ].map((p) => (
      <Person key={p.x} x={p.x} y={236} fill="var(--art-soft)" s={p.s} />
    ))}
    {/* rising stones */}
    <rect x="320" y="194" width="76" height="42" rx="8" fill="var(--art-c)" {...INK} />
    <rect x="466" y="150" width="76" height="86" rx="8" fill="var(--art-c)" {...INK} />
    <rect x="620" y="100" width="90" height="136" rx="8" fill="var(--art-a)" {...INK} />
    <path d="M358 186 Q420 92 492 140" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    <path d="M510 140 Q560 30 640 92" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    {/* the leaper, mid-air */}
    <Person x={566} y={118} fill="var(--art-b)" r={18} />
  </svg>
);

/** Sartre and Beauvoir: a figure who has stepped out of a hung-up uniform, facing many open paths. */
const SartreBeauvoir: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="-4" y="120" width="808" height="164" fill="var(--art-soft)" />
    <line x1="-4" y1="120" x2="804" y2="120" {...INK} />
    {/* fan of paths to the horizon */}
    {[230, 340, 450, 560, 670].map((x) => (
      <path key={x} d={`M430 244 L450 244 L${x + 14} 120 L${x - 14} 120 Z`} fill="var(--art-paper)" {...INK} />
    ))}
    {/* coat stand with a uniform hung up */}
    <line x1="120" y1="60" x2="120" y2="236" {...INK} strokeWidth="5" />
    <line x1="96" y1="236" x2="144" y2="236" {...INK} strokeWidth="5" />
    <path d="M120 72 L100 84 M120 72 L140 84" fill="none" {...INK} />
    <path d="M86 92 Q120 78 154 92 L162 172 H78 Z" fill="var(--art-c)" {...INK} />
    <path d="M120 88 L108 118 L120 132 L132 118 Z" fill="var(--art-paper)" {...INK} />
    <Person x={440} y={240} fill="var(--art-b)" />
    <circle cx="660" cy="74" r="26" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Camus and the absurd: a figure pushes a boulder up a long slope, under a sun, and is content. */
const CamusAbsurd: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M-4 260 L560 110 Q616 96 660 112 L804 160 V284 H-4 Z" fill="var(--art-soft)" {...INK} />
    <circle cx="690" cy="62" r="30" fill="var(--art-b)" {...INK} />
    {/* boulder */}
    <circle cx="430" cy="98" r="50" fill="var(--art-c)" {...INK} />
    <path d="M408 82 Q420 92 414 108 M444 70 Q452 84 446 92" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    {/* the pusher, leaning in, smiling */}
    <Person x={322} y={176} fill="var(--art-b)" r={18} s={1.08} />
    <line x1="342" y1="132" x2="384" y2="116" {...INK} strokeWidth="5" />
    <path d="M338 114 Q344 118 349 113" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" />
    {/* a dotted trail of earlier ascents */}
    <path d="M60 236 L290 175" fill="none" stroke="var(--art-a)" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" />
  </svg>
);

/** The Buddhist model of mind: a dashed outline of a person holding five drifting parts, with no solid core inside. */
const NoSelf: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="400" cy="74" r="40" fill="var(--art-paper)" {...INK} strokeDasharray="7 9" />
    <path d="M320 240 V164 Q320 122 400 122 Q480 122 480 164 V240" fill="var(--art-paper)" {...INK} strokeDasharray="7 9" />
    {/* five aggregates */}
    <circle cx="400" cy="74" r="16" fill="var(--art-a)" {...INK} />
    <rect x="348" y="146" width="34" height="34" rx="6" fill="var(--art-c)" {...INK} transform="rotate(12 365 163)" />
    <path d="M430 146 L452 186 H408 Z" fill="var(--art-b)" {...INK} />
    <path d="M346 214 q14 -14 28 0 t28 0" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    <circle cx="440" cy="214" r="12" fill="var(--art-soft)" {...INK} />
    {/* parts drifting in and out */}
    {[
      { x: 220, y: 120, r: 8 },
      { x: 250, y: 190, r: 6 },
      { x: 190, y: 220, r: 5 },
      { x: 570, y: 100, r: 7 },
      { x: 600, y: 180, r: 9 },
      { x: 630, y: 224, r: 5 },
    ].map((d) => (
      <circle key={d.x} cx={d.x} cy={d.y} r={d.r} fill="var(--art-soft)" {...INK} />
    ))}
    <path d="M150 150 Q220 160 290 150" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
    <path d="M510 150 Q580 140 650 150" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Mindfulness research: a leaf resting on a still pond, its ripples spreading gently, under a pale moon. */
const MindfulnessPond: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="200" cy="70" r="30" fill="var(--art-b)" {...INK} />
    <circle cx="216" cy="60" r="26" fill="var(--art-wash)" />
    <ellipse cx="400" cy="196" rx="320" ry="56" fill="var(--art-soft)" {...INK} />
    {[60, 110, 160].map((rx, i) => (
      <ellipse key={rx} cx="420" cy="194" rx={rx} ry={rx * 0.18} fill="none" stroke="var(--art-paper)" strokeWidth={4 - i} />
    ))}
    <ellipse cx="200" cy="190" rx="22" ry="5" fill="var(--art-b)" />
    {/* leaf */}
    <path d="M396 192 Q420 170 446 192 Q420 204 396 192 Z" fill="var(--art-a)" {...INK} />
    <line x1="402" y1="192" x2="440" y2="192" stroke="var(--art-ink)" strokeWidth="2" strokeLinecap="round" />
    {/* reeds */}
    {[
      { x: 640, h: 104 },
      { x: 664, h: 128 },
      { x: 690, h: 92 },
    ].map((r) => (
      <g key={r.x}>
        <line x1={r.x} y1="196" x2={r.x} y2={196 - r.h} stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
        <rect x={r.x - 6} y={196 - r.h + 6} width="12" height="30" rx="6" fill="var(--art-c)" {...INK} />
      </g>
    ))}
  </svg>
);

/** Indian and Chinese traditions: four pictures of the self side by side: a lamp as witness, a drop joining the sea, a web of ties, a flowing stream. */
const TraditionsOfSelf: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[72, 246, 420, 594].map((x) => (
      <rect key={x} x={x} y="48" width="134" height="184" rx="16" fill="var(--art-paper)" {...INK} />
    ))}
    {/* the witness: a lamp */}
    <path d="M104 172 Q139 204 174 172 Z" fill="var(--art-b)" {...INK} />
    <path d="M139 164 C124 150 130 128 139 112 C148 128 154 150 139 164 Z" fill="var(--art-a)" {...INK} />
    <line x1="139" y1="198" x2="139" y2="210" {...INK} />
    <line x1="120" y1="212" x2="158" y2="212" {...INK} />
    {/* one with the whole: a drop and the sea */}
    <path d="M262 182 Q290 170 313 182 T364 182 V216 H262 Z" fill="var(--art-c)" />
    <path d="M262 182 Q290 170 313 182 T364 182" fill="none" {...INK} />
    <path d="M313 92 C300 112 298 124 313 132 C328 124 326 112 313 92 Z" fill="var(--art-c)" {...INK} />
    <path d="M313 146 V164" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
    {/* a web of relationships */}
    {[
      [487, 92],
      [530, 128],
      [516, 190],
      [458, 190],
      [444, 128],
    ].map(([x, y]) => (
      <line key={`${x}-${y}`} x1="487" y1="142" x2={x} y2={y} stroke="var(--art-ink)" strokeWidth="3" />
    ))}
    {[
      [487, 92],
      [530, 128],
      [516, 190],
      [458, 190],
      [444, 128],
    ].map(([x, y]) => (
      <circle key={`n${x}-${y}`} cx={x} cy={y} r="10" fill="var(--art-b)" {...INK} />
    ))}
    <circle cx="487" cy="142" r="16" fill="var(--art-a)" {...INK} />
    {/* less fixed: a stream that keeps changing */}
    {[100, 136, 172].map((y, i) => (
      <path key={y} d={`M612 ${y} q24 -18 48 0 t48 0`} fill="none" stroke={i === 1 ? "var(--art-a)" : "var(--art-c)"} strokeWidth="6" strokeLinecap="round" />
    ))}
    <circle cx="640" cy="204" r="6" fill="var(--art-soft)" {...INK} />
    <circle cx="676" cy="208" r="4" fill="var(--art-soft)" {...INK} />
  </svg>
);

/** Meaning in life: an open experience machine left behind, as a figure walks out toward a real friend under a real sun. */
const MeaningInLife: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="236" x2="740" y2="236" {...INK} />
    {/* the pod, door swung open */}
    <rect x="90" y="62" width="130" height="174" rx="62" fill="var(--art-c)" {...INK} />
    <rect x="110" y="86" width="90" height="126" rx="44" fill="var(--art-soft)" {...INK} />
    {[
      [140, 120],
      [168, 150],
      [146, 180],
    ].map(([x, y]) => (
      <path key={x} transform={`translate(${x} ${y})`} d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="var(--art-b)" />
    ))}
    <path d="M220 110 L262 126 V226 L220 236" fill="var(--art-paper)" {...INK} />
    {/* the path out */}
    <path d="M280 222 Q440 200 590 222" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />
    <Person x={360} y={236} fill="var(--art-a)" />
    <Person x={640} y={236} fill="var(--art-b)" />
    <line x1="660" y1="196" x2="684" y2="166" {...INK} strokeWidth="5" />
    <circle cx="520" cy="80" r="32" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Death: a calm sun setting over still water, its light laid out in a long reflection. */
const Death: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M-4 176 Q80 136 170 156 Q240 126 310 176 Z" fill="var(--art-c)" {...INK} />
    <path d="M330 176 A74 74 0 0 1 478 176 Z" fill="var(--art-b)" {...INK} />
    <rect x="-4" y="176" width="808" height="108" fill="var(--art-soft)" />
    <line x1="-4" y1="176" x2="804" y2="176" {...INK} />
    {[
      { y: 194, w: 130 },
      { y: 212, w: 96 },
      { y: 230, w: 64 },
      { y: 248, w: 34 },
    ].map((b) => (
      <rect key={b.y} x={404 - b.w / 2} y={b.y - 4} width={b.w} height="8" rx="4" fill="var(--art-b)" />
    ))}
    {[
      [600, 80],
      [636, 100],
    ].map(([x, y]) => (
      <path key={x} d={`M${x - 14} ${y} Q${x - 7} ${y - 8} ${x} ${y} Q${x + 7} ${y - 8} ${x + 14} ${y}`} fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    ))}
  </svg>
);

/** The good life: friends holding hands around a flourishing tree on a green rise. */
const TheGoodLife: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M60 256 Q400 150 740 256 Z" fill="var(--art-soft)" {...INK} />
    <rect x="390" y="130" width="20" height="76" rx="6" fill="var(--art-c)" {...INK} />
    <g fill="var(--art-a)" {...INK}>
      <circle cx="350" cy="110" r="38" />
      <circle cx="450" cy="110" r="38" />
      <circle cx="400" cy="84" r="52" />
    </g>
    {[
      [362, 92],
      [410, 64],
      [442, 104],
      [388, 118],
      [460, 80],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="var(--art-b)" {...INK} strokeWidth="2.5" />
    ))}
    {/* linked hands */}
    <line x1="210" y1="196" x2="290" y2="186" {...INK} strokeWidth="4" />
    <line x1="510" y1="186" x2="590" y2="196" {...INK} strokeWidth="4" />
    <Person x={210} y={218} fill="var(--art-b)" s={0.9} />
    <Person x={290} y={208} fill="var(--art-c)" s={0.9} />
    <Person x={510} y={208} fill="var(--art-b)" s={0.9} />
    <Person x={590} y={218} fill="var(--art-paper)" s={0.9} />
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-what-is-an-argument": WhatIsAnArgument,
  "w1-l2-conditional-reasoning-wason": ConditionalReasoning,
  "w1-l3-informal-fallacies": InformalFallacies,
  "w2-l1-critical-thinking": CriticalThinking,
  "w2-l2-knowledge-and-gettier": KnowledgeAndGettier,
  "w2-l3-scepticism": Scepticism,
  "w3-l1-testimony-social-epistemology": Testimony,
  "w3-l2-popper-falsification": PopperFalsification,
  "w3-l3-kuhn-lakatos-science-change": ScienceChange,
  "w4-l1-consequentialism-deontology": TrolleyFork,
  "w4-l2-virtue-ethics-and-others": VirtueEthics,
  "w4-l3-moral-psychology": MoralPsychology,
  "w5-l1-stoic-psychology": StoicPsychology,
  "w5-l2-stoicism-and-cbt": StoicismAndCbt,
  "w5-l3-epicurus-pleasure-and-desire": Epicurus,
  "w6-l1-kierkegaard-nietzsche": BecomingWhoYouAre,
  "w6-l2-sartre-beauvoir-freedom": SartreBeauvoir,
  "w6-l3-camus-absurd-existential-therapy": CamusAbsurd,
  "w7-l1-buddhist-model-of-mind": NoSelf,
  "w7-l2-mindfulness-research": MindfulnessPond,
  "w7-l3-indian-chinese-traditions": TraditionsOfSelf,
  "w8-l1-meaning-in-life": MeaningInLife,
  "w8-l2-death": Death,
  "w8-l3-the-good-life": TheGoodLife,
};
