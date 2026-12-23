import { BANNER, INK, type Art } from "../kit";

/** Person perception: a stranger, a stopwatch showing a thin slice of time, and an observer whose impression is only half filled in. */
const PersonPerception: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="70" y1="248" x2="730" y2="248" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
    {/* the stranger: outgoing signals radiate, the inner worry is hidden */}
    {["M112 92 Q98 116 112 140", "M90 78 Q66 116 90 154"].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" />
    ))}
    <rect x="130" y="148" width="100" height="100" rx="40" fill="var(--art-b)" {...INK} />
    <circle cx="180" cy="112" r="30" fill="var(--art-b)" {...INK} />
    <circle cx="180" cy="196" r="15" fill="none" stroke="var(--art-paper)" strokeWidth="3" strokeDasharray="4 6" strokeLinecap="round" />
    {/* stopwatch with a thin wedge of time */}
    <rect x="391" y="106" width="18" height="14" rx="4" fill="var(--art-c)" {...INK} />
    <circle cx="400" cy="160" r="38" fill="var(--art-paper)" {...INK} />
    <path d="M400 160 L400 128 A32 32 0 0 1 418 134 Z" fill="var(--art-a)" />
    <line x1="400" y1="160" x2="400" y2="130" {...INK} />
    <circle cx="400" cy="160" r="5" fill="var(--art-ink)" />
    {/* the observer and an impression that is only half right */}
    <rect x="592" y="184" width="96" height="64" rx="32" fill="var(--art-c)" {...INK} />
    <circle cx="640" cy="152" r="28" fill="var(--art-c)" {...INK} />
    <circle cx="606" cy="122" r="6" fill="var(--art-paper)" {...INK} />
    <circle cx="588" cy="108" r="4" fill="var(--art-paper)" {...INK} />
    <rect x="420" y="30" width="160" height="72" rx="34" fill="var(--art-paper)" {...INK} />
    <circle cx="500" cy="50" r="14" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeDasharray="4 5" />
    <rect x="476" y="69" width="48" height="25" rx="12" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeDasharray="4 5" />
    <path d="M500 36 A14 14 0 0 0 500 64 Z" fill="var(--art-b)" {...INK} />
    <path d="M500 69 H488 Q476 69 476 81 V94 H500 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Nonverbal cues: crossed arms among snowflakes (context matters) beside a gauge whose needle only nudges the odds. */
const NonverbalCues: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* snowflakes: maybe the arms are crossed because it is cold */}
    {[
      [100, 76],
      [130, 168],
      [372, 62],
      [392, 156],
      [82, 226],
    ].map(([x, y]) => (
      <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} stroke="var(--art-c)" strokeWidth="3.5" strokeLinecap="round">
        <line x1="-10" y1="0" x2="10" y2="0" />
        <line x1="-5" y1="-8.7" x2="5" y2="8.7" />
        <line x1="-5" y1="8.7" x2="5" y2="-8.7" />
      </g>
    ))}
    {/* the figure with crossed arms */}
    <rect x="195" y="132" width="110" height="116" rx="44" fill="var(--art-a)" {...INK} />
    <circle cx="250" cy="96" r="30" fill="var(--art-a)" {...INK} />
    <rect x="203" y="168" width="94" height="20" rx="10" fill="var(--art-soft)" transform="rotate(10 250 178)" {...INK} />
    <rect x="203" y="168" width="94" height="20" rx="10" fill="var(--art-soft)" transform="rotate(-10 250 178)" {...INK} />
    <line x1="170" y1="248" x2="330" y2="248" {...INK} />
    {/* a probability gauge: the cue shifts the needle a little, it does not settle it */}
    <path d="M470 220 A130 130 0 0 1 730 220 Z" fill="var(--art-paper)" {...INK} />
    <path d="M496 220 A104 104 0 0 1 600 116" fill="none" stroke="var(--art-soft)" strokeWidth="16" />
    <path d="M600 116 A104 104 0 0 1 704 220" fill="none" stroke="var(--art-b)" strokeWidth="16" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const a = Math.PI - (i * Math.PI) / 6;
      return (
        <line
          key={i}
          x1={600 + 118 * Math.cos(a)}
          y1={220 - 118 * Math.sin(a)}
          x2={600 + 128 * Math.cos(a)}
          y2={220 - 128 * Math.sin(a)}
          stroke="var(--art-ink)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      );
    })}
    <line x1="600" y1="220" x2="632" y2="132" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <circle cx="600" cy="220" r="12" fill="var(--art-c)" {...INK} />
  </svg>
);

/** Faces and cold reading: a face flashed on a card, a row of judges sharing the same impression, and a crystal ball with a question mark. */
const FacesColdReading: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the face, seen in a flash */}
    <rect x="90" y="44" width="150" height="180" rx="20" fill="var(--art-paper)" {...INK} />
    <path d="M110 224 Q110 180 165 180 Q220 180 220 224 Z" fill="var(--art-a)" {...INK} />
    <ellipse cx="165" cy="118" rx="42" ry="52" fill="var(--art-b)" {...INK} />
    <circle cx="151" cy="112" r="4" fill="var(--art-ink)" />
    <circle cx="179" cy="112" r="4" fill="var(--art-ink)" />
    <line x1="155" y1="140" x2="175" y2="140" {...INK} />
    {["M252 52 L270 38", "M256 74 L280 72", "M246 32 L252 14"].map((d) => (
      <path key={d} d={d} stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
    ))}
    {/* judges who all agree, with the same small thought */}
    {[320, 385, 450].map((x) => (
      <g key={x}>
        <rect x={x - 22} y="212" width="44" height="36" rx="18" fill="var(--art-c)" {...INK} />
        <circle cx={x} cy="194" r="17" fill="var(--art-c)" {...INK} />
        <circle cx={x + 10} cy="166" r="4" fill="var(--art-paper)" {...INK} />
        <circle cx={x + 18} cy="138" r="15" fill="var(--art-paper)" {...INK} />
        <path d={`M${x + 11} ${138} l5 5 l9 -10`} fill="none" {...INK} />
      </g>
    ))}
    {/* the cold reader's crystal ball */}
    <path d="M594 214 H706 L718 244 H582 Z" fill="var(--art-a)" {...INK} />
    <circle cx="650" cy="150" r="62" fill="var(--art-soft)" {...INK} />
    <path d="M612 126 Q622 104 646 98" fill="none" stroke="var(--art-paper)" strokeWidth="6" strokeLinecap="round" />
    <path d="M634 136 Q634 116 652 116 Q670 116 670 132 Q670 146 652 152 V164" fill="none" stroke="var(--art-ink)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="652" cy="182" r="5" fill="var(--art-ink)" />
  </svg>
);

/** The intention-action gap: a leap of intention falls short between two cliffs while three planks wait to become a bridge. */
const WhyChangeIsHard: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M-10 178 H318 L296 290 H-10 Z" fill="var(--art-soft)" {...INK} />
    <path d="M482 160 H810 V290 H504 Z" fill="var(--art-soft)" {...INK} />
    {/* the person who wants to change */}
    <rect x="194" y="128" width="72" height="50" rx="24" fill="var(--art-a)" {...INK} />
    <circle cx="230" cy="102" r="25" fill="var(--art-a)" {...INK} />
    {/* the goal on the far side */}
    <line x1="650" y1="160" x2="650" y2="62" {...INK} />
    <path d="M650 64 L716 82 L650 100 Z" fill="var(--art-b)" {...INK} />
    {/* the intention arc drops into the gap */}
    <path d="M270 112 Q360 20 418 170" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeDasharray="3 12" strokeLinecap="round" />
    <path d="M410 160 L419 176 L428 158" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    {/* capability, opportunity, motivation: the planks that could span it */}
    <rect x="330" y="214" width="58" height="20" rx="6" fill="var(--art-c)" transform="rotate(-12 359 224)" {...INK} />
    <rect x="384" y="236" width="58" height="20" rx="6" fill="var(--art-b)" transform="rotate(8 413 246)" {...INK} />
    <rect x="428" y="200" width="58" height="20" rx="6" fill="var(--art-a)" transform="rotate(-4 457 210)" {...INK} />
  </svg>
);

/** Plans and habits: a coffee mug chained to a dumbbell (if this, then that), with repetitions growing into a habit below. */
const PlansAndHabits: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the cue: morning coffee */}
    {["M146 66 Q136 52 146 40 Q156 28 146 16", "M178 66 Q168 52 178 40 Q188 28 178 16"].map((d) => (
      <path key={d} d={d} fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" />
    ))}
    <path d="M208 98 Q246 98 246 128 Q246 158 208 158" fill="none" stroke="var(--art-ink)" strokeWidth="14" strokeLinecap="round" />
    <path d="M208 98 Q246 98 246 128 Q246 158 208 158" fill="none" stroke="var(--art-b)" strokeWidth="8" strokeLinecap="round" />
    <rect x="116" y="80" width="96" height="104" rx="14" fill="var(--art-b)" {...INK} />
    <rect x="128" y="92" width="72" height="12" rx="6" fill="var(--art-paper)" />
    {/* the link between cue and response */}
    {["M302 112 H358 A20 20 0 0 1 358 152 H302 A20 20 0 0 1 302 112 Z", "M366 112 H422 A20 20 0 0 1 422 152 H366 A20 20 0 0 1 366 112 Z", "M352 152 H358 A20 20 0 0 0 378 132"].map(
      (d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="var(--art-ink)" strokeWidth="16" strokeLinecap="round" />
          <path d={d} fill="none" stroke={i === 1 ? "var(--art-c)" : "var(--art-a)"} strokeWidth="10" strokeLinecap="round" />
        </g>
      ),
    )}
    {/* the response: ten squats */}
    <rect x="508" y="124" width="124" height="16" rx="8" fill="var(--art-paper)" {...INK} />
    <rect x="488" y="94" width="28" height="76" rx="9" fill="var(--art-c)" {...INK} />
    <rect x="624" y="94" width="28" height="76" rx="9" fill="var(--art-c)" {...INK} />
    {/* repetitions: each one strengthens the habit, then it levels off */}
    {[6, 8, 10, 11.5, 12.5, 13, 13.5, 14, 14].map((r, i) => (
      <circle key={i} cx={130 + i * 66} cy="228" r={r} fill={i < 3 ? "var(--art-paper)" : "var(--art-a)"} {...INK} />
    ))}
  </svg>
);

/** Goals, tracking and environment: fruit within reach and the snack jar shelved up high, a target on the wall and a tracking card of ticks. */
const GoalsMonitoring: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the arranged kitchen */}
    <rect x="80" y="212" width="370" height="80" fill="var(--art-soft)" {...INK} />
    <rect x="60" y="196" width="410" height="18" rx="6" fill="var(--art-c)" {...INK} />
    <circle cx="150" cy="160" r="17" fill="var(--art-b)" {...INK} />
    <circle cx="210" cy="160" r="17" fill="var(--art-b)" {...INK} />
    <circle cx="180" cy="150" r="19" fill="var(--art-a)" {...INK} />
    <path d="M116 166 H244 Q238 196 180 196 Q122 196 116 166 Z" fill="var(--art-paper)" {...INK} />
    <rect x="300" y="84" width="140" height="12" rx="4" fill="var(--art-paper)" {...INK} />
    <rect x="344" y="36" width="52" height="48" rx="12" fill="var(--art-soft)" {...INK} />
    <rect x="338" y="30" width="64" height="12" rx="6" fill="var(--art-c)" {...INK} />
    {/* the goal on the wall */}
    <circle cx="610" cy="96" r="58" fill="var(--art-paper)" {...INK} />
    <circle cx="610" cy="96" r="38" fill="var(--art-soft)" {...INK} />
    <circle cx="610" cy="96" r="18" fill="var(--art-a)" {...INK} />
    <line x1="612" y1="94" x2="694" y2="44" {...INK} />
    <path d="M694 44 l14 -2 M694 44 l2 -14" {...INK} />
    {/* the tracking card */}
    <rect x="520" y="176" width="180" height="64" rx="10" fill="var(--art-paper)" {...INK} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={538 + i * 30} y="198" width="22" height="22" rx="5" fill={i < 4 ? "var(--art-b)" : "var(--art-paper)"} {...INK} />
        {i < 4 && <path d={`M${543 + i * 30} 209 l4 5 l9 -10`} fill="none" {...INK} />}
      </g>
    ))}
  </svg>
);

/** A model of the mind as a metro map: three coloured lines meeting at an interchange, with a pencil extending a new route. */
const ModelOfMind: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <rect x="90" y="40" width="560" height="200" rx="14" fill="var(--art-paper)" transform="rotate(-2 370 140)" {...INK} />
    {[
      ["M140 92 H310 L370 152 H520", "var(--art-a)"],
      ["M370 64 V152 L430 212 H600", "var(--art-b)"],
      ["M150 212 H250 L310 152 H370", "var(--art-c)"],
    ].map(([d, c]) => (
      <path key={d} d={d} fill="none" stroke={c} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    ))}
    {/* the route still being drawn */}
    <path d="M520 152 H570 L604 118" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeDasharray="2 12" strokeLinecap="round" />
    {[
      [140, 92],
      [225, 92],
      [450, 152],
      [520, 152],
      [370, 64],
      [520, 212],
      [600, 212],
      [150, 212],
      [210, 212],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="var(--art-paper)" {...INK} />
    ))}
    <circle cx="370" cy="152" r="17" fill="var(--art-paper)" {...INK} />
    <circle cx="370" cy="152" r="6" fill="var(--art-ink)" />
    {/* the pencil */}
    <g transform="translate(610 112) rotate(-40)">
      <path d="M0 0 L24 -10 L24 10 Z" fill="var(--art-paper)" {...INK} />
      <rect x="24" y="-10" width="74" height="20" rx="3" fill="var(--art-b)" {...INK} />
      <rect x="98" y="-10" width="18" height="20" rx="6" fill="var(--art-c)" {...INK} />
    </g>
  </svg>
);

/** Introspection: a head whose thoughts are visible above a line while the gears that caused them are hidden below, and a friend's magnifier sees one clearly. */
const KnowingYourself: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <path d="M190 290 Q190 222 330 222 Q470 222 470 290 Z" fill="var(--art-a)" {...INK} />
    <circle cx="330" cy="128" r="100" fill="var(--art-paper)" {...INK} />
    {/* below the line: the processes, hidden */}
    <path d="M230 138 A100 100 0 0 0 430 138 Z" fill="var(--art-soft)" />
    <line x1="230" y1="138" x2="430" y2="138" {...INK} />
    <circle cx="330" cy="128" r="100" fill="none" {...INK} />
    {[
      [296, 180, 20],
      [352, 188, 14],
    ].map(([x, y, r]) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeDasharray="4 6" strokeLinecap="round" />
        <circle cx={x} cy={y} r={r / 3} fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeDasharray="3 5" strokeLinecap="round" />
      </g>
    ))}
    {/* above the line: the contents, plain to see */}
    <path
      d="M290 116 Q272 116 272 102 Q272 88 288 88 Q292 70 312 72 Q324 58 342 66 Q364 60 370 80 Q390 80 390 98 Q390 116 372 116 Z"
      fill="var(--art-b)"
      {...INK}
    />
    {/* the friend's outside view */}
    <rect x="574" y="152" width="84" height="96" rx="34" fill="var(--art-c)" {...INK} />
    <circle cx="616" cy="120" r="27" fill="var(--art-c)" {...INK} />
    <line x1="514" y1="198" x2="572" y2="176" stroke="var(--art-ink)" strokeWidth="9" strokeLinecap="round" />
    <circle cx="494" cy="204" r="28" fill="var(--art-paper)" {...INK} />
    <circle cx="494" cy="204" r="12" fill="none" stroke="var(--art-a)" strokeWidth="7" strokeDasharray="4 3.5" />
    <circle cx="494" cy="204" r="3.5" fill="var(--art-a)" />
  </svg>
);

/** Calibration and forecasting: overconfident guesses nudged up onto the diagonal of a calibration chart, beside a sun half behind a cloud. */
const UpdatingCalibration: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[90, 150, 210, 270, 330, 390].map((x) => (
      <line key={x} x1={x + 60} y1="44" x2={x + 60} y2="236" stroke="var(--art-line)" strokeWidth="2" />
    ))}
    <path d="M120 40 V236 H470" fill="none" {...INK} />
    <line x1="120" y1="236" x2="452" y2="44" stroke="var(--art-a)" strokeWidth="5" strokeDasharray="10 10" strokeLinecap="round" />
    {/* old estimates below the line, updated onto it */}
    {[
      [250, 216, 161],
      [320, 196, 120],
      [390, 166, 80],
    ].map(([x, from, to]) => (
      <g key={x}>
        <circle cx={x} cy={from} r="9" fill="none" stroke="var(--art-ink)" strokeWidth="2.5" strokeDasharray="3 4" />
        <line x1={x} y1={from - 14} x2={x} y2={to + 18} stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" />
        <path d={`M${x - 7} ${to + 24} L${x} ${to + 16} L${x + 7} ${to + 24}`} fill="none" stroke="var(--art-c)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={x} cy={to} r="11" fill="var(--art-b)" {...INK} />
      </g>
    ))}
    <circle cx="180" cy="201" r="11" fill="var(--art-b)" {...INK} />
    {/* the forecast: partly sunny, a chance of rain */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const a = Math.PI * (0.92 - i * 0.14);
      return (
        <line key={i} x1={640 + 52 * Math.cos(a)} y1={112 - 52 * Math.sin(a)} x2={640 + 68 * Math.cos(a)} y2={112 - 68 * Math.sin(a)} stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
      );
    })}
    <circle cx="640" cy="112" r="40" fill="var(--art-b)" {...INK} />
    <path d="M572 178 Q546 178 546 156 Q546 134 572 136 Q580 108 612 114 Q630 96 656 108 Q690 104 694 136 Q718 138 718 158 Q718 178 694 178 Z" fill="var(--art-paper)" {...INK} />
    {[590, 632, 674].map((x, i) => (
      <path key={x} d={`M${x} ${196 + i * 6} q-6 10 0 14 q6 -4 0 -14 Z`} fill="var(--art-c)" {...INK} />
    ))}
  </svg>
);

/** Braid of three strands: points along one sine strand, offset by phase so the three cross each other. */
const strand = (phase: number) =>
  Array.from({ length: 47 }, (_, i) => {
    const x = 450 + i * 6;
    const y = 140 + 20 * Math.sin(i / 3.6 + phase);
    return `${i === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`;
  }).join(" ");

/** Synthesis: threads from three different spools are gathered by a clasp and braided into one rope that keeps each colour visible. */
const Synthesis: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[
      [70, "var(--art-a)", 0],
      [140, "var(--art-b)", 2.09],
      [210, "var(--art-c)", 4.19],
    ].map(([y, c, p]) => (
      <g key={y as number}>
        <path d={`M150 ${y} C290 ${y} 330 140 430 140`} fill="none" stroke={c as string} strokeWidth="6" strokeLinecap="round" />
        <path d={strand(p as number)} fill="none" stroke="var(--art-ink)" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
        <path d={strand(p as number)} fill="none" stroke={c as string} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        {/* the spool */}
        <rect x="96" y={(y as number) - 22} width="12" height="44" rx="4" fill="var(--art-paper)" {...INK} />
        <rect x="108" y={(y as number) - 16} width="40" height="32" rx="4" fill={c as string} {...INK} />
        <rect x="148" y={(y as number) - 22} width="12" height="44" rx="4" fill="var(--art-paper)" {...INK} />
      </g>
    ))}
    <rect x="420" y="116" width="34" height="48" rx="12" fill="var(--art-paper)" {...INK} />
    <circle cx="738" cy="140" r="14" fill="var(--art-paper)" {...INK} />
  </svg>
);

/** The essay prompt bank: a box of question cards, one lifted out, travelling to a page and pen where the argument gets written. */
const EssayPromptBank: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the card box */}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={104 + i * 6} y={124 + i * 10} width="142" height="70" rx="8" fill="var(--art-paper)" {...INK} />
    ))}
    <rect x="90" y="158" width="176" height="86" rx="12" fill="var(--art-a)" {...INK} />
    <rect x="152" y="186" width="52" height="12" rx="6" fill="var(--art-paper)" {...INK} />
    {/* the chosen question */}
    <g transform="rotate(10 300 78)">
      <rect x="240" y="40" width="120" height="76" rx="10" fill="var(--art-paper)" {...INK} />
      <rect x="240" y="40" width="20" height="76" rx="6" fill="var(--art-b)" {...INK} />
      <path d="M290 70 Q290 54 304 54 Q318 54 318 67 Q318 78 304 82 V90" fill="none" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="304" cy="103" r="5" fill="var(--art-a)" />
    </g>
    <path d="M378 92 Q420 70 448 98" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeDasharray="2 11" strokeLinecap="round" />
    {/* the page being written */}
    <g transform="rotate(3 540 140)">
      <rect x="450" y="40" width="190" height="200" rx="10" fill="var(--art-paper)" {...INK} />
      <line x1="476" y1="72" x2="560" y2="72" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" />
      {[104, 132, 160, 188].map((y, i) => (
        <line key={y} x1="476" y1={y} x2={i === 3 ? 552 : 614} y2={y} stroke="var(--art-line)" strokeWidth="5" strokeLinecap="round" />
      ))}
    </g>
    {/* the pen */}
    <g transform="translate(588 214) rotate(-52)">
      <path d="M0 0 L18 -8 L18 8 Z" fill="var(--art-ink)" {...INK} />
      <rect x="18" y="-9" width="104" height="18" rx="8" fill="var(--art-c)" {...INK} />
      <line x1="44" y1="-9" x2="44" y2="9" {...INK} />
    </g>
  </svg>
);

/** Ethics and next steps: a figure carrying a lantern sets off on a winding path towards a rising sun. */
const EthicsNextSteps: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the horizon and the year ahead */}
    {[0, 1, 2, 3, 4].map((i) => {
      const a = Math.PI * (0.2 + i * 0.15);
      return (
        <line key={i} x1={610 + 56 * Math.cos(a)} y1={150 - 56 * Math.sin(a)} x2={610 + 76 * Math.cos(a)} y2={150 - 76 * Math.sin(a)} stroke="var(--art-b)" strokeWidth="5" strokeLinecap="round" />
      );
    })}
    <circle cx="610" cy="150" r="44" fill="var(--art-b)" {...INK} />
    <path d="M-10 176 Q200 128 420 160 Q620 190 810 150 V290 H-10 Z" fill="var(--art-soft)" {...INK} />
    {/* the path winding away */}
    <path d="M330 290 Q380 236 470 206 Q536 186 578 170 L590 172 Q552 190 496 214 Q430 246 430 290 Z" fill="var(--art-paper)" {...INK} />
    {/* the walker with a lantern: knowledge used as light, not a label */}
    <circle cx="272" cy="184" r="52" fill="none" stroke="var(--art-b)" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
    <rect x="160" y="150" width="68" height="80" rx="28" fill="var(--art-a)" {...INK} />
    <circle cx="194" cy="124" r="24" fill="var(--art-a)" {...INK} />
    <line x1="222" y1="172" x2="266" y2="154" {...INK} />
    <path d="M260 168 Q272 146 284 168" fill="none" {...INK} />
    <rect x="256" y="166" width="32" height="38" rx="8" fill="var(--art-b)" {...INK} />
    <line x1="272" y1="176" x2="272" y2="194" stroke="var(--art-paper)" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-person-perception-accuracy": PersonPerception,
  "w1-l2-nonverbal-cues-evidence": NonverbalCues,
  "w1-l3-faces-first-impressions-cold-reading": FacesColdReading,
  "w2-l1-why-change-is-hard": WhyChangeIsHard,
  "w2-l2-plans-and-habits": PlansAndHabits,
  "w2-l3-goals-monitoring-environment": GoalsMonitoring,
  "w3-l1-what-is-a-model-of-mind": ModelOfMind,
  "w3-l2-knowing-yourself-introspection": KnowingYourself,
  "w3-l3-updating-calibration-forecasting": UpdatingCalibration,
  "w4-l1-synthesis-thinking": Synthesis,
  "w4-l2-essay-prompt-bank": EssayPromptBank,
  "w4-l3-ethics-limits-next-steps": EthicsNextSteps,
};
