import { BANNER, INK, type Art } from "../kit";

/** Small cloud outline, base at (0, 0), about 104 wide and 60 tall. */
const CLOUD = "M0 0 a20 20 0 0 1 8 -38 a30 30 0 0 1 56 -10 a24 24 0 0 1 40 18 a18 18 0 0 1 -4 30 Z";

/** Crescent moon opening to the right, with its tips at (0, -32) and (0, 32). */
const MOON = "M0 -32 A34 34 0 1 0 0 32 A40 40 0 0 1 0 -32 Z";

/** Transduction and signal detection: a flash of light becomes a spike train, then two overlapping curves split by a movable criterion. */
const TransductionPsychophysics: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the faint flash */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <line
        key={a}
        x1={100 + Math.cos((a * Math.PI) / 180) * 34}
        y1={140 + Math.sin((a * Math.PI) / 180) * 34}
        x2={100 + Math.cos((a * Math.PI) / 180) * 48}
        y2={140 + Math.sin((a * Math.PI) / 180) * 48}
        stroke="var(--art-b)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    ))}
    <circle cx="100" cy="140" r="24" fill="var(--art-b)" {...INK} />
    {/* light travelling as a wave into a receptor */}
    <path d="M160 140 Q172 118 184 140 T208 140 T232 140" fill="none" stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    <rect x="240" y="98" width="84" height="84" rx="32" fill="var(--art-a)" {...INK} />
    <circle cx="290" cy="140" r="13" fill="var(--art-paper)" {...INK} />
    {[116, 140, 164].map((y) => (
      <circle key={y} cx="244" cy={y} r="7" fill="var(--art-c)" {...INK} />
    ))}
    {/* out comes the neural signal */}
    <path
      d="M326 140 H350 L358 104 L366 168 L374 140 H392 L400 104 L408 168 L416 140 H432"
      fill="none"
      {...INK}
      strokeWidth="4"
    />
    {/* noise and signal-plus-noise distributions */}
    <line x1="470" y1="228" x2="752" y2="228" {...INK} />
    <path d="M478 228 C530 228 536 96 572 96 C608 96 614 228 666 228 Z" fill="var(--art-soft)" {...INK} />
    <path d="M560 228 C612 228 618 96 654 96 C690 96 696 228 748 228" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    {/* the criterion: where you decide to say yes */}
    <line x1="618" y1="70" x2="618" y2="228" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
    <circle cx="618" cy="62" r="12" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Vision from eye to cortex: rays from a tree cross in the eye, then the signal relays to cortex and splits into two streams. */
const VisionEyeToCortex: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the object */}
    <rect x="104" y="140" width="12" height="46" rx="4" fill="var(--art-ink)" />
    <circle cx="110" cy="122" r="28" fill="var(--art-c)" {...INK} />
    {/* the eye */}
    <circle cx="300" cy="140" r="70" fill="var(--art-paper)" {...INK} />
    <path d="M356 98 A70 70 0 0 1 356 182" fill="none" stroke="var(--art-c)" strokeWidth="8" strokeLinecap="round" />
    {/* light rays crossing at the lens */}
    {[
      [110, 96, 350, 181],
      [110, 184, 350, 99],
    ].map(([x1, y1, x2, y2]) => (
      <line key={y1} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--art-b)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
    ))}
    <ellipse cx="236" cy="140" rx="12" ry="26" fill="var(--art-a)" {...INK} />
    {/* optic nerve, thalamus relay, cortex */}
    <path d="M370 140 C420 140 430 140 470 140 S540 140 560 140" fill="none" stroke="var(--art-a)" strokeWidth="10" strokeLinecap="round" />
    <circle cx="460" cy="140" r="16" fill="var(--art-b)" {...INK} />
    <path
      d="M560 104 C590 84 640 92 650 118 C664 150 640 182 604 182 C576 182 552 164 552 140 C552 122 552 112 560 104 Z"
      fill="var(--art-soft)"
      {...INK}
    />
    <path d="M582 120 Q600 112 616 124 M578 150 Q600 140 626 154" fill="none" {...INK} />
    {/* two streams: where and how (up), what (down) */}
    <path d="M648 116 C680 96 700 82 716 70" fill="none" stroke="var(--art-b)" strokeWidth="7" strokeLinecap="round" />
    <path d="M640 166 C676 186 696 196 716 208" fill="none" stroke="var(--art-c)" strokeWidth="7" strokeLinecap="round" />
    <circle cx="730" cy="62" r="16" fill="var(--art-b)" {...INK} />
    <circle cx="730" cy="62" r="5" fill="var(--art-ink)" />
    <rect x="716" y="202" width="28" height="28" rx="6" fill="var(--art-c)" {...INK} />
  </svg>
);

/** Perception as inference: three notched discs that the mind completes into a triangle nobody drew. */
const PerceptionAsInference: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the Kanizsa figure: each disc has a wedge cut toward the centre */}
    {[
      "M250 70 L230 104.6 A40 40 0 1 1 270 104.6 Z",
      "M175 200 L215 200 A40 40 0 1 1 195 165.4 Z",
      "M325 200 L305 165.4 A40 40 0 1 1 285 200 Z",
    ].map((d) => (
      <path key={d} d={d} fill="var(--art-a)" {...INK} />
    ))}
    {/* the observer */}
    <path d="M500 250 V196 Q500 166 534 166 Q568 166 568 196 V250 Z" fill="var(--art-c)" {...INK} />
    <circle cx="534" cy="134" r="26" fill="var(--art-c)" {...INK} />
    <circle cx="520" cy="130" r="3.5" fill="var(--art-ink)" />
    {/* the guess, complete */}
    <circle cx="574" cy="98" r="6" fill="var(--art-paper)" {...INK} />
    <circle cx="594" cy="78" r="10" fill="var(--art-paper)" {...INK} />
    <circle cx="672" cy="96" r="56" fill="var(--art-paper)" {...INK} />
    <path d="M672 62 L704 118 L640 118 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Hearing and the auditory scene: one voice's wave picked out of a babbling group and carried into the spiral cochlea. */
const Hearing: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the party */}
    {[
      { x: 84, y: 142, fill: "var(--art-c)" },
      { x: 166, y: 112, fill: "var(--art-b)" },
      { x: 248, y: 128, fill: "var(--art-a)" },
    ].map(({ x, y, fill }) => (
      <g key={x}>
        <path d={`M${x - 28} 256 V${y + 58} Q${x - 28} ${y + 30} ${x} ${y + 30} Q${x + 28} ${y + 30} ${x + 28} ${y + 58} V256 Z`} fill={fill} {...INK} />
        <circle cx={x} cy={y} r="22" fill={fill} {...INK} />
      </g>
    ))}
    {/* background babble */}
    {[
      "M110 120 q12 22 0 44",
      "M122 110 q18 32 0 64",
      "M192 90 q12 22 0 44",
      "M204 80 q18 32 0 64",
      "M372 84 q10 -14 20 0 t20 0",
      "M436 176 q10 -14 20 0 t20 0",
      "M500 74 q10 -14 20 0 t20 0",
    ].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* the one voice you follow */}
    <path
      d="M280 128 Q300 100 320 128 T360 128 T400 128 T440 128 T480 128 T520 128 T560 128 T600 128 L624 128"
      fill="none"
      stroke="var(--art-a)"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* the cochlea */}
    <circle cx="660" cy="128" r="60" fill="var(--art-soft)" {...INK} />
    <path
      d="M660 128 A6 6 0 0 1 672 128 A12 12 0 0 1 648 128 A18 18 0 0 1 684 128 A24 24 0 0 1 636 128 A30 30 0 0 1 696 128 A36 36 0 0 1 624 128"
      fill="none"
      stroke="var(--art-a)"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);

/** Touch and the body model: the rubber hand illusion, with the real hand hidden behind a screen and both hands brushed at once. */
const TouchAndBody: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the person, with an arm reaching behind the screen */}
    <path d="M354 200 V136 Q354 104 400 104 Q446 104 446 136 V200 Z" fill="var(--art-c)" {...INK} />
    <circle cx="400" cy="72" r="26" fill="var(--art-c)" {...INK} />
    <path d="M440 140 Q520 150 586 182" fill="none" stroke="var(--art-c)" strokeWidth="16" strokeLinecap="round" />
    <rect x="90" y="196" width="620" height="44" rx="10" fill="var(--art-soft)" {...INK} />
    {/* the real hand, hidden from view */}
    <rect x="574" y="170" width="84" height="28" rx="14" fill="var(--art-a)" {...INK} />
    <ellipse cx="596" cy="168" rx="14" ry="7" fill="var(--art-a)" {...INK} />
    <rect x="510" y="96" width="16" height="102" rx="5" fill="var(--art-paper)" {...INK} />
    {/* the rubber hand in plain sight */}
    <rect x="226" y="170" width="84" height="28" rx="14" fill="var(--art-paper)" {...INK} />
    <ellipse cx="288" cy="168" rx="14" ry="7" fill="var(--art-paper)" {...INK} />
    {/* gaze */}
    <path d="M384 90 Q320 120 284 160" fill="none" stroke="var(--art-a)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    {/* two brushes, stroking in time */}
    {[250, 620].map((x) => (
      <g key={x} transform={`translate(${x} 160) rotate(-35)`}>
        <rect x="-6" y="-70" width="12" height="52" rx="6" fill="var(--art-b)" {...INK} />
        <path d="M-12 -18 H12 L9 2 Q0 8 -9 2 Z" fill="var(--art-paper)" {...INK} />
      </g>
    ))}
    {[200, 570].map((x) => (
      <path key={x} d={`M${x} 112 q-14 14 -10 32`} fill="none" stroke="var(--art-b)" strokeWidth="4" strokeLinecap="round" />
    ))}
  </svg>
);

/** Pain and gate control: danger signals travel a road toward the brain, and a half-closed gate lets only some through. */
const Pain: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the road from body to brain */}
    <path d="M110 212 C250 212 300 182 400 182 C520 182 560 124 630 110" fill="none" stroke="var(--art-ink)" strokeWidth="40" strokeLinecap="round" />
    <path d="M110 212 C250 212 300 182 400 182 C520 182 560 124 630 110" fill="none" stroke="var(--art-paper)" strokeWidth="34" strokeLinecap="round" />
    {/* the spark of danger */}
    <path d="M100 178 L110 200 L134 204 L116 220 L122 244 L100 232 L78 244 L84 220 L66 204 L90 200 Z" fill="var(--art-b)" {...INK} />
    {/* signals queued, few get past */}
    {[
      [176, 210],
      [222, 206],
      [266, 198],
      [308, 189],
      [490, 170],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="8" fill="var(--art-b)" {...INK} />
    ))}
    {/* gentle touch signals help close the gate */}
    <path d="M248 72 Q268 56 288 72 T328 72 T358 96" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    {/* the gate */}
    <rect x="356" y="104" width="14" height="96" rx="5" fill="var(--art-c)" {...INK} />
    <rect x="432" y="104" width="14" height="96" rx="5" fill="var(--art-c)" {...INK} />
    <path d="M370 118 L414 128 V196 L370 190 Z" fill="var(--art-a)" {...INK} />
    {[384, 399].map((x) => (
      <line key={x} x1={x} y1={124 + (x - 370) * 0.22} x2={x} y2={186 + (x - 370) * 0.14} stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* the brain that builds the experience */}
    <ellipse cx="680" cy="100" rx="64" ry="46" fill="var(--art-soft)" {...INK} />
    <path d="M640 92 Q660 76 680 92 T720 92 M648 118 Q668 104 690 118 T724 114" fill="none" {...INK} />
  </svg>
);

/** Sleep architecture: a moonlit sleeper beside a hypnogram, with deep sleep early in the night and longer REM bouts later. */
const SleepArchitecture: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d={MOON} transform="translate(100 74)" fill="var(--art-b)" {...INK} />
    {[
      [158, 48],
      [204, 70],
      [62, 150],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="4" fill="var(--art-b)" />
    ))}
    {/* the sleeper */}
    <ellipse cx="104" cy="234" rx="46" ry="14" fill="var(--art-paper)" {...INK} />
    <circle cx="96" cy="212" r="20" fill="var(--art-c)" {...INK} />
    <path d="M86 210 q5 4 10 0" fill="none" {...INK} strokeWidth="2.5" />
    {/* stage guide lines */}
    {[105, 130, 165, 205].map((y) => (
      <line key={y} x1="190" y1={y} x2="740" y2={y} stroke="var(--art-line)" strokeWidth="2" />
    ))}
    {/* the night's hypnogram */}
    <path
      d="M190 86 H208 V130 H226 V165 H248 V205 H300 V165 H322 V105 H342 V165 H364 V205 H408 V165 H430 V105 H460 V165 H482 V196 H510 V165 H536 V105 H580 V165 H610 V130 H632 V105 H696 V86 H740"
      fill="none"
      stroke="var(--art-a)"
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    {/* REM bouts grow through the night */}
    {[
      [322, 342],
      [430, 460],
      [536, 580],
      [632, 696],
    ].map(([x1, x2]) => (
      <line key={x1} x1={x1} y1="105" x2={x2} y2="105" stroke="var(--art-b)" strokeWidth="14" strokeLinecap="round" />
    ))}
  </svg>
);

/** Why we sleep: sleep pressure fills up vial by vial through the waking day and drains away overnight. */
const WhySleepDeprivation: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* day */}
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <line
        key={a}
        x1={130 + Math.cos((a * Math.PI) / 180) * 26}
        y1={58 + Math.sin((a * Math.PI) / 180) * 26}
        x2={130 + Math.cos((a * Math.PI) / 180) * 36}
        y2={58 + Math.sin((a * Math.PI) / 180) * 36}
        stroke="var(--art-b)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    ))}
    <circle cx="130" cy="58" r="18" fill="var(--art-b)" {...INK} />
    {/* pressure building, then released */}
    {[
      { x: 130, top: 196 },
      { x: 210, top: 168 },
      { x: 290, top: 138 },
      { x: 370, top: 112 },
      { x: 490, top: 212 },
    ].map(({ x, top }) => (
      <g key={x}>
        <path d={`M${x - 18} ${top} H${x + 18} V212 A18 18 0 0 1 ${x - 18} 212 Z`} fill="var(--art-a)" />
        <rect x={x - 20} y="100" width="40" height="132" rx="20" fill="none" {...INK} />
      </g>
    ))}
    <circle cx="364" cy="160" r="5" fill="var(--art-paper)" />
    <circle cx="376" cy="186" r="4" fill="var(--art-paper)" />
    {/* night and the bed */}
    <path d={MOON} transform="translate(690 76) scale(0.8)" fill="var(--art-b)" {...INK} />
    <rect x="566" y="198" width="176" height="38" rx="12" fill="var(--art-soft)" {...INK} />
    <ellipse cx="604" cy="190" rx="30" ry="12" fill="var(--art-paper)" {...INK} />
    <circle cx="606" cy="172" r="19" fill="var(--art-c)" {...INK} />
    <rect x="628" y="174" width="110" height="30" rx="15" fill="var(--art-a)" {...INK} />
  </svg>
);

/** The body clock: a day-and-night clock face reset by a beam of morning light, with a lark and an owl on either side. */
const CircadianRhythms: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* morning light resets the clock */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <line
        key={a}
        x1={150 + Math.cos((a * Math.PI) / 180) * 30}
        y1={96 + Math.sin((a * Math.PI) / 180) * 30}
        x2={150 + Math.cos((a * Math.PI) / 180) * 42}
        y2={96 + Math.sin((a * Math.PI) / 180) * 42}
        stroke="var(--art-b)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    ))}
    <circle cx="150" cy="96" r="22" fill="var(--art-b)" {...INK} />
    <line x1="200" y1="104" x2="300" y2="122" stroke="var(--art-b)" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
    {/* the clock: day above, night below */}
    <circle cx="400" cy="140" r="92" fill="var(--art-paper)" {...INK} />
    <path d="M308 140 A92 92 0 0 0 492 140 Z" fill="var(--art-soft)" {...INK} />
    {Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6).map((a) => (
      <line key={a} x1={400 + Math.cos(a) * 72} y1={140 + Math.sin(a) * 72} x2={400 + Math.cos(a) * 82} y2={140 + Math.sin(a) * 82} {...INK} />
    ))}
    <line x1="400" y1="140" x2="400" y2="86" {...INK} strokeWidth="6" />
    <line x1="400" y1="140" x2="440" y2="164" {...INK} strokeWidth="6" />
    <circle cx="400" cy="140" r="8" fill="var(--art-a)" {...INK} />
    <path d={MOON} transform="translate(652 92) scale(0.8)" fill="var(--art-b)" {...INK} />
    {/* branches */}
    <line x1="100" y1="232" x2="240" y2="232" {...INK} strokeWidth="5" />
    <line x1="560" y1="232" x2="700" y2="232" {...INK} strokeWidth="5" />
    {/* the lark, up early */}
    <path d="M150 212 L126 196 L132 214 Z" fill="var(--art-c)" {...INK} />
    <ellipse cx="166" cy="212" rx="24" ry="17" fill="var(--art-c)" {...INK} />
    <circle cx="186" cy="192" r="12" fill="var(--art-c)" {...INK} />
    <path d="M197 189 L210 193 L197 197 Z" fill="var(--art-b)" {...INK} strokeWidth="2" />
    <circle cx="189" cy="189" r="2.5" fill="var(--art-ink)" />
    {/* the owl, up late */}
    <path d="M610 230 V188 L616 166 L628 178 H652 L664 166 L670 188 V230 Z" fill="var(--art-a)" {...INK} />
    {[628, 652].map((x) => (
      <g key={x}>
        <circle cx={x} cy="194" r="10" fill="var(--art-paper)" {...INK} />
        <circle cx={x} cy="194" r="3.5" fill="var(--art-ink)" />
      </g>
    ))}
    <path d="M636 206 L640 214 L644 206 Z" fill="var(--art-b)" {...INK} strokeWidth="2" />
  </svg>
);

/** Hormones and stress: two routes from brain to adrenal gland, a fast nerve spark above and slow hormone drops in the blood below. */
const HormonesStressResponse: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the person, with the hypothalamus marked */}
    <path d="M64 280 V200 Q64 152 120 152 Q176 152 176 200 V280 Z" fill="var(--art-c)" {...INK} />
    <circle cx="120" cy="100" r="36" fill="var(--art-c)" {...INK} />
    <circle cx="128" cy="104" r="10" fill="var(--art-b)" {...INK} />
    {/* fast arm: a nerve signal */}
    <path
      d="M168 90 L220 70 L250 102 L300 66 L336 100 L384 64 L420 98 L468 62 L506 94 L556 64 L600 92 L628 84"
      fill="none"
      stroke="var(--art-b)"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* slow arm: hormones carried in the blood */}
    <path d="M176 206 C260 250 330 168 420 204 S566 226 656 168" fill="none" stroke="var(--art-ink)" strokeWidth="32" strokeLinecap="round" />
    <path d="M176 206 C260 250 330 168 420 204 S566 226 656 168" fill="none" stroke="var(--art-soft)" strokeWidth="26" strokeLinecap="round" />
    {[
      [256, 214],
      [348, 196],
      [452, 212],
      [548, 208],
    ].map(([x, y]) => (
      <path key={x} transform={`translate(${x} ${y})`} d="M0 -12 C5 -5 8 -1 8 3 A8 8 0 0 1 -8 3 C-8 -1 -5 -5 0 -12 Z" fill="var(--art-a)" {...INK} strokeWidth="2.5" />
    ))}
    {/* kidney with the adrenal gland on top */}
    <path
      d="M680 98 C714 98 734 132 732 168 C730 204 708 230 680 230 C652 230 640 210 648 192 C654 180 666 176 666 164 C666 152 654 146 648 134 C640 116 654 98 680 98 Z"
      fill="var(--art-soft)"
      {...INK}
    />
    <path d="M652 106 Q664 70 692 74 Q718 80 718 108 Q686 92 652 106 Z" fill="var(--art-a)" {...INK} />
  </svg>
);

/** Stress, health and resilience: a young tree on a hill bends in a storm wind but holds by its roots, with the sun behind. */
const StressHealthResilience: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the sun, still there */}
    <circle cx="650" cy="92" r="34" fill="var(--art-b)" {...INK} />
    {/* storm cloud and rain */}
    <path d={CLOUD} transform="translate(92 98)" fill="var(--art-c)" {...INK} />
    {[110, 140, 170].map((x) => (
      <line key={x} x1={x} y1="114" x2={x - 8} y2="134" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
    ))}
    {/* wind */}
    {[
      "M230 120 H300 q18 0 18 -14 q0 -12 -12 -12",
      "M246 160 H330",
    ].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
    ))}
    {/* the hill and roots */}
    <path d="M0 280 V244 C200 182 600 182 800 244 V280 Z" fill="var(--art-soft)" {...INK} />
    {["M400 198 q-24 18 -56 24", "M400 198 q6 26 -4 46", "M400 198 q28 16 58 22"].map((d) => (
      <path key={d} d={d} fill="none" {...INK} />
    ))}
    {/* the bending tree */}
    <path d="M400 200 Q394 150 434 112" fill="none" stroke="var(--art-ink)" strokeWidth="14" strokeLinecap="round" />
    <path d="M400 200 Q394 150 434 112" fill="none" stroke="var(--art-paper)" strokeWidth="8" strokeLinecap="round" />
    <ellipse cx="462" cy="96" rx="58" ry="38" transform="rotate(18 462 96)" fill="var(--art-a)" {...INK} />
  </svg>
);

/** Evolutionary psychology: a walker on the path from an ancestral campfire under an acacia to a modern city. */
const EvolutionaryPsychology: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="340" cy="200" r="64" fill="var(--art-b)" {...INK} />
    <rect x="0" y="200" width="800" height="80" fill="var(--art-soft)" />
    <line x1="0" y1="200" x2="800" y2="200" {...INK} />
    {/* the acacia */}
    <path d="M140 202 V140 L112 112 M140 140 L176 110" fill="none" stroke="var(--art-ink)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="142" cy="100" rx="82" ry="22" fill="var(--art-c)" {...INK} />
    {/* the campfire */}
    <line x1="226" y1="230" x2="266" y2="218" {...INK} strokeWidth="6" />
    <line x1="226" y1="218" x2="266" y2="230" {...INK} strokeWidth="6" />
    <path d="M246 182 C258 196 262 206 256 216 C252 222 240 222 236 216 C230 206 236 196 246 182 Z" fill="var(--art-b)" {...INK} />
    {/* the footpath */}
    <path d="M290 240 C370 254 450 226 570 238" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeDasharray="2 16" strokeLinecap="round" />
    {/* the walker */}
    <path d="M426 214 V168 Q426 150 446 150 Q466 150 466 168 V214 Z" fill="var(--art-a)" {...INK} />
    <circle cx="446" cy="128" r="18" fill="var(--art-a)" {...INK} />
    <circle cx="453" cy="125" r="3" fill="var(--art-ink)" />
    {/* the modern city */}
    {[
      { x: 590, y: 116, w: 46, fill: "var(--art-paper)" },
      { x: 642, y: 82, w: 52, fill: "var(--art-c)" },
      { x: 700, y: 136, w: 44, fill: "var(--art-paper)" },
    ].map(({ x, y, w, fill }) => (
      <g key={x}>
        <rect x={x} y={y} width={w} height={214 - y} rx="5" fill={fill} {...INK} />
        {Array.from({ length: Math.floor((190 - y) / 26) }, (_, r) => (
          <g key={r}>
            <rect x={x + 10} y={y + 14 + r * 26} width="10" height="10" rx="2" fill="var(--art-soft)" />
            <rect x={x + w - 20} y={y + 14 + r * 26} width="10" height="10" rx="2" fill="var(--art-soft)" />
          </g>
        ))}
      </g>
    ))}
  </svg>
);

/** Twins and heritability: identical twins in front of two different homes, joined by a strand of DNA. */
const TwinsHeritability: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="70" y1="234" x2="730" y2="234" {...INK} />
    {/* two homes, two environments */}
    {[
      { x: 100, roof: "var(--art-c)" },
      { x: 600, roof: "var(--art-b)" },
    ].map(({ x, roof }) => (
      <g key={x}>
        <rect x={x} y="150" width="100" height="84" rx="4" fill="var(--art-paper)" {...INK} />
        <path d={`M${x - 12} 156 L${x + 50} 102 L${x + 112} 156 Z`} fill={roof} {...INK} />
        <rect x={x + 38} y="188" width="24" height="46" rx="4" fill="var(--art-soft)" {...INK} />
      </g>
    ))}
    {/* identical twins */}
    {[246, 554].map((x) => (
      <g key={x}>
        <path d={`M${x - 22} 234 V200 Q${x - 22} 182 ${x} 182 Q${x + 22} 182 ${x + 22} 200 V234 Z`} fill="var(--art-a)" {...INK} />
        <circle cx={x} cy="160" r="18" fill="var(--art-a)" {...INK} />
      </g>
    ))}
    {/* the shared genes */}
    {[310, 370, 430, 490].map((c) =>
      [-15, 0, 15].map((dx) => (
        <line key={`${c}${dx}`} x1={c + dx} y1={dx === 0 ? 90 : 95} x2={c + dx} y2={dx === 0 ? 130 : 125} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
      )),
    )}
    <path d="M280 110 Q310 70 340 110 T400 110 T460 110 T520 110" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    <path d="M280 110 Q310 150 340 110 T400 110 T460 110 T520 110" fill="none" stroke="var(--art-b)" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** Dots for the genome-wide plot: low scattered noise in every band, and towers in two bands that clear the threshold. */
const GWAS_DOTS = Array.from({ length: 8 }, (_, band) => {
  const noise = Array.from({ length: 10 }, (_, i) => ({
    x: 82 + band * 54 + i * 4.4,
    y: 220 - (6 + ((i * 29 + band * 17 + i * i * 7) % 52)),
    band,
  }));
  const top = band === 2 ? 150 : band === 5 ? 166 : 0;
  const tower = Array.from({ length: top ? 8 : 0 }, (_, i) => ({
    x: 100 + band * 54 + (i % 2 ? 4 : -4),
    y: 220 - (62 + ((top - 62) * i) / 7),
    band,
  }));
  return [...noise, ...tower];
}).flat();

/** GWAS and polygenic scores: a genome-wide plot with a few peaks over the threshold, and a stack of many tiny effects summed. */
const GwasPolygenic: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="70" y1="230" x2="520" y2="230" {...INK} />
    <line x1="70" y1="230" x2="70" y2="48" {...INK} />
    {GWAS_DOTS.map(({ x, y, band }) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={band % 2 ? "var(--art-c)" : "var(--art-a)"} />
    ))}
    {/* the genome-wide significance threshold */}
    <line x1="74" y1="104" x2="520" y2="104" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
    {/* many small effects, summed */}
    <path d="M552 140 H592 M572 120 V160" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    {Array.from({ length: 11 }, (_, i) => (
      <rect
        key={i}
        x={640 + ((i * 7) % 3) * 4 - 4}
        y={214 - i * 15}
        width="92"
        height="14"
        rx="7"
        fill={i % 2 ? "var(--art-c)" : "var(--art-a)"}
        {...INK}
      />
    ))}
  </svg>
);

/** Genes and environment: one seed sown in two pots, one thriving in the sun, one stunted under cloud. */
const GeneEnvironment: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the same seed for both */}
    <path d="M390 66 Q320 96 290 162" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    <path d="M410 66 Q480 96 510 162" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    <ellipse cx="400" cy="56" rx="16" ry="10" fill="var(--art-b)" {...INK} />
    {/* sunlight on the left */}
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <line
        key={a}
        x1={110 + Math.cos((a * Math.PI) / 180) * 28}
        y1={70 + Math.sin((a * Math.PI) / 180) * 28}
        x2={110 + Math.cos((a * Math.PI) / 180) * 40}
        y2={70 + Math.sin((a * Math.PI) / 180) * 40}
        stroke="var(--art-b)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    ))}
    <circle cx="110" cy="70" r="20" fill="var(--art-b)" {...INK} />
    {/* a cloud on the right */}
    <path d={CLOUD} transform="translate(600 104)" fill="var(--art-paper)" {...INK} />
    {/* the thriving plant */}
    <path d="M240 172 C232 140 250 110 240 74" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    {[
      { cx: 222, cy: 142, r: -30 },
      { cx: 258, cy: 120, r: 30 },
      { cx: 224, cy: 98, r: -30 },
    ].map(({ cx, cy, r }) => (
      <ellipse key={cy} cx={cx} cy={cy} rx="18" ry="9" transform={`rotate(${r} ${cx} ${cy})`} fill="var(--art-a)" {...INK} />
    ))}
    <circle cx="240" cy="64" r="14" fill="var(--art-b)" {...INK} />
    <circle cx="240" cy="64" r="5" fill="var(--art-paper)" />
    {/* the stunted plant */}
    <path d="M560 172 V150" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="548" cy="150" rx="12" ry="6" transform="rotate(-25 548 150)" fill="var(--art-a)" {...INK} />
    <ellipse cx="572" cy="150" rx="12" ry="6" transform="rotate(25 572 150)" fill="var(--art-a)" {...INK} />
    {/* two pots */}
    {[240, 560].map((x) => (
      <g key={x}>
        <path d={`M${x - 46} 180 H${x + 46} L${x + 36} 236 H${x - 36} Z`} fill="var(--art-c)" {...INK} />
        <rect x={x - 54} y="166" width="108" height="18" rx="6" fill="var(--art-c)" {...INK} />
      </g>
    ))}
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w6-l1-transduction-psychophysics": TransductionPsychophysics,
  "w6-l2-vision-eye-to-cortex": VisionEyeToCortex,
  "w6-l3-perception-as-inference": PerceptionAsInference,
  "w7-l1-hearing": Hearing,
  "w7-l2-touch-and-body": TouchAndBody,
  "w7-l3-pain": Pain,
  "w8-l1-sleep-architecture": SleepArchitecture,
  "w8-l2-why-sleep-deprivation": WhySleepDeprivation,
  "w8-l3-circadian-rhythms": CircadianRhythms,
  "w9-l1-hormones-stress-response": HormonesStressResponse,
  "w9-l2-stress-health-resilience": StressHealthResilience,
  "w9-l3-evolutionary-psychology": EvolutionaryPsychology,
  "w10-l1-twins-heritability": TwinsHeritability,
  "w10-l2-gwas-polygenic": GwasPolygenic,
  "w10-l3-gene-environment": GeneEnvironment,
};
