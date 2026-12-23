import { BANNER, INK, type Art } from "../kit";

/** A plain standing person: a rounded body whose base sits on `y`, with a circle head above. */
function Person({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  const w = 30 * s;
  const h = 74 * s;
  return (
    <g>
      <path
        d={`M${x - w} ${y} L${x - w} ${y - h + w} Q${x - w} ${y - h} ${x} ${y - h} Q${x + w} ${y - h} ${x + w} ${y - h + w} L${x + w} ${y} Z`}
        fill={fill}
        {...INK}
      />
      <circle cx={x} cy={y - h - 25 * s} r={21 * s} fill={fill} {...INK} />
    </g>
  );
}

/** A speech bubble with a small tail, centred on (x, y). */
function Bubble({ x, y, w, h, tail, fill, faint }: { x: number; y: number; w: number; h: number; tail: number; fill: string; faint?: boolean }) {
  const stroke = faint ? { stroke: "var(--art-line)", strokeWidth: 3, strokeLinejoin: "round" as const } : INK;
  return (
    <g>
      <path d={`M${x + tail * 6} ${y + h / 2 - 2} L${x + tail * 16} ${y + h / 2 + 16} L${x + tail * 22} ${y + h / 2 - 2} Z`} fill={fill} {...stroke} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} {...stroke} />
    </g>
  );
}

/** Selective attention: two people talk through a party of faint voices, while one bright bubble from behind reaches the listener. */
const SelectiveAttention: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the noise of the room: faint, unattended voices */}
    {[
      [110, 70, 64, -1],
      [250, 52, 52, 1],
      [560, 60, 58, -1],
      [690, 96, 70, 1],
      [612, 150, 46, -1],
    ].map(([x, y, w, t]) => (
      <Bubble key={`${x}-${y}`} x={x} y={y} w={w} h={30} tail={t} fill="none" faint />
    ))}
    <line x1="60" y1="240" x2="740" y2="240" {...INK} />
    {/* the attended conversation */}
    <Person x={350} y={240} s={1} fill="var(--art-a)" />
    <Person x={470} y={240} s={0.95} fill="var(--art-c)" />
    <Bubble x={410} y={78} w={92} h={44} tail={-1} fill="var(--art-paper)" />
    {[390, 410, 430].map((x) => (
      <circle key={x} cx={x} cy="78" r="5" fill="var(--art-a)" />
    ))}
    {/* someone far behind says the listener's name */}
    <Person x={150} y={240} s={0.72} fill="var(--art-soft)" />
    <path d="M196 150 C240 120 270 130 318 132" fill="none" stroke="var(--art-b)" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
    <circle cx="196" cy="150" r="17" fill="var(--art-b)" {...INK} />
    <path d="M196 141 L196 152" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    <circle cx="196" cy="159" r="2.5" fill="var(--art-ink)" />
  </svg>
);

/** Inattentional blindness: an eye's spotlight follows a passed ball, while a large figure strolls by in the dark. */
const InattentionalBlindness: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* the unnoticed visitor, outside the beam */}
    <g>
      <path d="M626 236 L626 150 Q626 96 690 96 Q754 96 754 150 L754 236 Z" fill="var(--art-soft)" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="8 8" strokeLinejoin="round" />
      <circle cx="690" cy="70" r="30" fill="var(--art-soft)" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="8 8" />
      <path d="M626 140 L602 108 M754 140 L766 108" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round" />
    </g>
    {/* beam of attention */}
    <g opacity="0.22">
      <path d="M178 140 L430 44 L430 236 Z" fill="var(--art-b)" />
      <circle cx="430" cy="140" r="96" fill="var(--art-b)" />
    </g>
    <circle cx="430" cy="140" r="96" fill="none" stroke="var(--art-line)" strokeWidth="3" />
    {/* the eye */}
    <path d="M80 140 Q130 92 180 140 Q130 188 80 140 Z" fill="var(--art-paper)" {...INK} />
    <circle cx="136" cy="140" r="18" fill="var(--art-a)" {...INK} />
    <circle cx="140" cy="140" r="7" fill="var(--art-ink)" />
    {/* two players passing */}
    <Person x={382} y={214} s={0.56} fill="var(--art-c)" />
    <Person x={480} y={214} s={0.56} fill="var(--art-c)" />
    <path d="M396 148 Q431 82 466 148" fill="none" stroke="var(--art-a)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    <circle cx="431" cy="104" r="12" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Attention networks and multitasking: two task streams queue at one narrow gate on their way to three linked networks. */
const NetworksMultitasking: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* lanes converging on the bottleneck */}
    <path d="M190 84 C300 84 330 140 430 140 L590 140" fill="none" stroke="var(--art-soft)" strokeWidth="26" strokeLinecap="round" />
    <path d="M190 200 C300 200 330 140 430 140" fill="none" stroke="var(--art-soft)" strokeWidth="26" strokeLinecap="round" />
    {/* steering wheel */}
    <circle cx="130" cy="84" r="42" fill="var(--art-paper)" {...INK} />
    <circle cx="130" cy="84" r="12" fill="var(--art-a)" {...INK} />
    <path d="M90 84 L118 84 M142 84 L170 84 M130 96 L130 124" {...INK} />
    {/* phone */}
    <rect x="104" y="160" width="52" height="84" rx="10" fill="var(--art-c)" {...INK} />
    <rect x="112" y="172" width="36" height="50" rx="4" fill="var(--art-paper)" />
    <circle cx="130" cy="232" r="4" fill="var(--art-paper)" />
    {/* items on the lanes: one gets through, the other waits */}
    <circle cx="262" cy="92" r="11" fill="var(--art-a)" {...INK} />
    <circle cx="300" cy="186" r="11" fill="var(--art-b)" {...INK} />
    <circle cx="372" cy="160" r="11" fill="var(--art-b)" {...INK} />
    <circle cx="506" cy="140" r="11" fill="var(--art-a)" {...INK} />
    {/* the gate */}
    <rect x="418" y="54" width="26" height="66" rx="8" fill="var(--art-paper)" {...INK} />
    <rect x="418" y="160" width="26" height="66" rx="8" fill="var(--art-paper)" {...INK} />
    {/* three linked attention networks */}
    <path d="M640 92 L706 182 L612 190 Z" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinejoin="round" />
    <circle cx="640" cy="92" r="26" fill="var(--art-a)" {...INK} />
    <circle cx="706" cy="182" r="26" fill="var(--art-b)" {...INK} />
    <circle cx="612" cy="190" r="26" fill="var(--art-c)" {...INK} />
  </svg>
);

/** Short-term memory: a person keeps four balls in the air, two more have dropped, and three are tied together as one chunk. */
const ShortTermMemory: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="240" x2="740" y2="240" {...INK} />
    {/* juggling arc */}
    <path d="M336 150 C330 40 470 40 464 150" fill="none" stroke="var(--art-line)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
    {/* arms */}
    <path d="M374 186 L340 152 M426 186 L460 152" {...INK} />
    <Person x={400} y={240} s={1} fill="var(--art-a)" />
    <circle cx="340" cy="152" r="8" fill="var(--art-a)" {...INK} />
    <circle cx="460" cy="152" r="8" fill="var(--art-a)" {...INK} />
    {[
      [340, 104, "var(--art-b)"],
      [374, 62, "var(--art-c)"],
      [428, 62, "var(--art-b)"],
      [460, 106, "var(--art-c)"],
    ].map(([x, y, f]) => (
      <circle key={`${x}`} cx={x} cy={y} r="14" fill={f as string} {...INK} />
    ))}
    {/* the ones that slipped away */}
    <circle cx="568" cy="226" r="14" fill="var(--art-soft)" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="5 6" />
    <circle cx="640" cy="228" r="12" fill="var(--art-soft)" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="5 6" />
    {/* a chunk: three items held as one */}
    <circle cx="180" cy="180" r="46" fill="var(--art-paper)" {...INK} />
    <circle cx="164" cy="166" r="13" fill="var(--art-b)" {...INK} />
    <circle cx="198" cy="168" r="13" fill="var(--art-c)" {...INK} />
    <circle cx="180" cy="198" r="13" fill="var(--art-a)" {...INK} />
    <path d="M180 134 Q176 118 188 108" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** Baddeley's model: a control dial wired to a looping sound store, a dot sketchpad and a small buffer that binds them. */
const BaddeleyModel: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* wiring */}
    <path d="M362 112 L240 168 M438 112 L560 168 M400 140 L400 186" stroke="var(--art-line)" strokeWidth="8" strokeLinecap="round" />
    {/* central executive: a dial */}
    <circle cx="400" cy="92" r="50" fill="var(--art-a)" {...INK} />
    <circle cx="400" cy="92" r="34" fill="var(--art-paper)" {...INK} />
    <path d="M400 92 L420 72" {...INK} strokeWidth="5" />
    <circle cx="400" cy="92" r="5" fill="var(--art-ink)" />
    {/* phonological loop: sound bars inside a looping arrow */}
    <path d="M140 150 A68 52 0 1 1 156 226" fill="none" stroke="var(--art-b)" strokeWidth="8" strokeLinecap="round" />
    <path d="M140 136 L136 160 L158 152" fill="none" stroke="var(--art-b)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    {[16, 34, 24, 44, 20].map((h, i) => (
      <rect key={i} x={164 + i * 16} y={192 - h / 2} width="9" height={h} rx="4.5" fill="var(--art-b)" {...INK} />
    ))}
    {/* visuospatial sketchpad */}
    <rect x="540" y="144" width="160" height="96" rx="10" fill="var(--art-paper)" {...INK} />
    {[0, 1, 2, 3].map((r) =>
      [0, 1, 2, 3, 4].map((c) => <circle key={`${r}-${c}`} cx={570 + c * 25} cy={162 + r * 20} r="3" fill="var(--art-line)" />),
    )}
    {[
      [570, 162],
      [595, 182],
      [620, 202],
      [670, 222],
    ].map(([x, y]) => (
      <circle key={`${x}`} cx={x} cy={y} r="8" fill="var(--art-c)" {...INK} />
    ))}
    {/* episodic buffer: a small tray holding a sound and a shape together */}
    <rect x="364" y="190" width="72" height="50" rx="12" fill="var(--art-soft)" {...INK} />
    <circle cx="386" cy="215" r="10" fill="var(--art-b)" {...INK} />
    <rect x="404" y="205" width="20" height="20" rx="4" fill="var(--art-c)" {...INK} />
  </svg>
);

/** Capacity and cognitive load: a pitcher fills a small glass drop by drop to the brim, while a dumbbell sits unused. */
const CapacityLoad: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="240" x2="740" y2="240" {...INK} />
    {/* pitcher, tilted, pouring in measured drops */}
    <g transform="translate(250 60) rotate(28)">
      <path d="M0 0 L96 0 L88 96 Q86 110 72 110 L24 110 Q10 110 8 96 Z" fill="var(--art-a)" {...INK} />
      <path d="M96 0 L118 -10 L100 18" fill="var(--art-a)" {...INK} />
      <path d="M8 24 Q-30 30 -24 62 Q-20 86 10 82" fill="none" {...INK} strokeWidth="6" />
      <line x1="16" y1="40" x2="80" y2="40" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    </g>
    {[0, 1].map((i) => (
      <path key={i} d={`M362 ${116 + i * 20} q-7 10 0 14 q7 -4 0 -14 Z`} fill="var(--art-b)" {...INK} strokeWidth="2.5" />
    ))}
    {/* the glass, filled to its limit */}
    <path d="M338 176 L432 176 L424 238 L346 238 Z" fill="var(--art-b)" />
    <path d="M330 160 L440 160 L426 240 L344 240 Z" fill="none" {...INK} />
    <line x1="334" y1="176" x2="436" y2="176" stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 8" />
    {/* the dumbbell, set aside */}
    <g transform="translate(600 214)">
      <rect x="-60" y="-6" width="120" height="12" rx="6" fill="var(--art-paper)" {...INK} />
      <rect x="-74" y="-24" width="24" height="48" rx="8" fill="var(--art-b)" {...INK} />
      <rect x="50" y="-24" width="24" height="48" rx="8" fill="var(--art-b)" {...INK} />
    </g>
  </svg>
);

/** Patient H.M.: a star traced through a mirror, with errors falling day after day although each day feels new. */
const HMMemorySystems: Art = ({ className }) => {
  const star = "M0 -56 L14 -18 L54 -18 L22 6 L34 46 L0 22 L-34 46 L-22 6 L-54 -18 L-14 -18 Z";
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* paper with the star and a wobbly trace */}
      <g transform="translate(214 144) rotate(-4)">
        <rect x="-130" y="-92" width="260" height="184" rx="12" fill="var(--art-paper)" {...INK} />
        <path d={star} transform="scale(1.3)" fill="none" stroke="var(--art-ink)" strokeWidth="10" strokeLinejoin="round" opacity="0.18" />
        <path d={star} transform="scale(1.3)" fill="none" {...INK} />
        <path d="M0 -72 Q10 -50 20 -30 Q24 -20 46 -24 Q72 -26 64 -16" fill="none" stroke="var(--art-a)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="64" cy="-16" r="7" fill="var(--art-a)" {...INK} />
      </g>
      {/* standing mirror with the reflected star */}
      <rect x="380" y="58" width="112" height="158" rx="10" fill="var(--art-soft)" {...INK} />
      <path d={star} transform="translate(436 136) scale(0.8)" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="4 6" strokeLinejoin="round" />
      <path d="M398 92 L420 70 M398 120 L444 74" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
      <path d="M406 216 L396 240 M466 216 L476 240" {...INK} />
      {/* learning curve across days */}
      <path d="M560 64 L560 230 L740 230" fill="none" {...INK} />
      <path d="M584 86 C620 150 660 190 720 204" fill="none" stroke="var(--art-b)" strokeWidth="6" strokeLinecap="round" />
      {[
        [584, 86],
        [628, 158],
        [672, 190],
        [720, 204],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="9" fill="var(--art-b)" {...INK} />
      ))}
    </svg>
  );
};

/** Kinds of long-term memory: a birthday cake (an event), a bicycle (a skill) and a pinned globe (a fact), side by side. */
const EpisodicSemanticProcedural: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {[180, 400, 620].map((x) => (
      <circle key={x} cx={x} cy="148" r="92" fill="var(--art-soft)" opacity="0.6" />
    ))}
    <path d="M272 148 L308 148 M492 148 L528 148" stroke="var(--art-line)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    {/* cake */}
    <rect x="124" y="160" width="112" height="56" rx="10" fill="var(--art-b)" {...INK} />
    <rect x="140" y="122" width="80" height="42" rx="8" fill="var(--art-paper)" {...INK} />
    <path d="M124 186 Q152 176 180 186 Q208 196 236 186" fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" />
    <rect x="175" y="92" width="10" height="30" rx="3" fill="var(--art-c)" {...INK} />
    <path d="M180 66 Q192 80 180 88 Q168 80 180 66 Z" fill="var(--art-b)" {...INK} />
    {/* bicycle */}
    <circle cx="350" cy="184" r="36" fill="var(--art-paper)" {...INK} />
    <circle cx="452" cy="184" r="36" fill="var(--art-paper)" {...INK} />
    <path d="M350 184 L384 128 L436 128 L452 184 M384 128 L404 184 L436 128 M350 184 L404 184" fill="none" stroke="var(--art-a)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M376 116 L396 116 M436 128 L430 106 L446 102" {...INK} fill="none" />
    <circle cx="404" cy="184" r="6" fill="var(--art-ink)" />
    {/* globe with a pin */}
    <circle cx="620" cy="140" r="50" fill="var(--art-c)" {...INK} />
    <path d="M620 90 Q590 140 620 190 Q650 140 620 90 M572 126 L668 126 M572 154 L668 154" fill="none" stroke="var(--art-paper)" strokeWidth="3" />
    <path d="M620 190 L620 214 M592 218 L648 218" {...INK} />
    <line x1="644" y1="120" x2="644" y2="96" {...INK} />
    <circle cx="644" cy="90" r="9" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Encoding and retrieval: a star-tipped key heading for the matching star keyhole of a chest, with a flashcard posing a question. */
const EncodingRetrieval: Art = ({ className }) => {
  const star = "M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z";
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      <line x1="60" y1="240" x2="740" y2="240" {...INK} />
      {/* chest */}
      <rect x="420" y="140" width="200" height="100" rx="10" fill="var(--art-a)" {...INK} />
      <path d="M420 140 L420 120 Q420 80 470 80 L570 80 Q620 80 620 120 L620 140 Z" fill="var(--art-b)" {...INK} />
      <line x1="420" y1="140" x2="620" y2="140" {...INK} />
      <rect x="494" y="124" width="52" height="56" rx="8" fill="var(--art-paper)" {...INK} />
      <path d={star} transform="translate(520 152)" fill="var(--art-ink)" />
      {/* key with a matching star tip, on its way */}
      <path d="M300 152 C340 120 380 120 430 140" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
      <g transform="translate(196 150) rotate(-12)">
        <circle cx="-40" cy="0" r="28" fill="var(--art-b)" {...INK} />
        <circle cx="-40" cy="0" r="10" fill="var(--art-wash)" {...INK} />
        <rect x="-12" y="-7" width="84" height="14" rx="7" fill="var(--art-b)" {...INK} />
        <path d={star} transform="translate(88 0) scale(1.1)" fill="var(--art-b)" {...INK} />
      </g>
      {/* flashcard */}
      <g transform="translate(686 104) rotate(8)">
        <rect x="-40" y="-30" width="80" height="60" rx="8" fill="var(--art-paper)" {...INK} />
        <path d="M-9 -9 Q-9 -20 1 -20 Q11 -20 11 -10 Q11 -3 1 0 L1 7" fill="none" stroke="var(--art-c)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="1" cy="17" r="3.5" fill="var(--art-c)" />
      </g>
    </svg>
  );
};

/** Forgetting: a winding path to a memory that is still there, half hidden by fog and crossed by side tracks. */
const Forgetting: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* side tracks: competing memories */}
    <path d="M290 186 C320 236 380 240 420 232" fill="none" stroke="var(--art-soft)" strokeWidth="18" strokeLinecap="round" />
    <path d="M520 118 C540 70 580 56 610 52" fill="none" stroke="var(--art-soft)" strokeWidth="18" strokeLinecap="round" />
    <circle cx="430" cy="232" r="12" fill="var(--art-c)" {...INK} />
    <circle cx="620" cy="50" r="12" fill="var(--art-c)" {...INK} />
    {/* the main path */}
    <path d="M150 224 C220 224 220 160 300 160 C380 160 380 110 460 112 C540 114 560 170 640 150" fill="none" stroke="var(--art-soft)" strokeWidth="26" strokeLinecap="round" />
    <path d="M150 224 C220 224 220 160 300 160 C380 160 380 110 460 112 C540 114 560 170 640 150" fill="none" stroke="var(--art-paper)" strokeWidth="3" strokeDasharray="6 12" strokeLinecap="round" />
    {/* fog over the middle */}
    <path d="M384 154 Q372 120 404 114 Q414 86 448 96 Q478 80 498 106 Q530 110 522 140 Q530 166 496 166 L410 166 Q384 168 384 154 Z" fill="var(--art-paper)" {...INK} />
    {/* the memory, still there */}
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <line
        key={a}
        x1={680 + Math.cos((a * Math.PI) / 180) * 44}
        y1={140 + Math.sin((a * Math.PI) / 180) * 44}
        x2={680 + Math.cos((a * Math.PI) / 180) * 58}
        y2={140 + Math.sin((a * Math.PI) / 180) * 58}
        stroke="var(--art-b)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    ))}
    <circle cx="680" cy="140" r="32" fill="var(--art-b)" {...INK} />
    {/* the person looking for it */}
    <Person x={108} y={240} s={0.8} fill="var(--art-a)" />
  </svg>
);

/** Reconstructive memory: a jigsaw of a remembered street rebuilt piece by piece, with a different piece dropped into the gap. */
const ReconstructionMisinformation: Art = ({ className }) => {
  const cells = [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1],
    [2, 1],
  ];
  return (
    <svg {...BANNER} className={className}>
      <rect width="800" height="280" fill="var(--art-wash)" />
      {/* the gap the new piece will fill */}
      <rect x="406" y="48" width="114" height="88" rx="8" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="6 8" />
      {cells.map(([c, r]) => (
        <rect key={`${c}-${r}`} x={170 + c * 118} y={48 + r * 92} width="114" height="88" rx="8" fill={(c + r) % 2 ? "var(--art-soft)" : "var(--art-paper)"} {...INK} />
      ))}
      {/* knobs joining the pieces */}
      {[
        [284, 92],
        [284, 184],
        [402, 184],
        [227, 138],
        [345, 138],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="var(--art-paper)" {...INK} />
      ))}
      {/* a road and two cars across the remembered scene */}
      <path d="M182 210 C260 200 330 196 506 186" fill="none" stroke="var(--art-line)" strokeWidth="10" strokeLinecap="round" />
      <rect x="226" y="184" width="44" height="22" rx="7" fill="var(--art-a)" {...INK} />
      <rect x="350" y="174" width="44" height="22" rx="7" fill="var(--art-c)" {...INK} />
      {/* the outside piece, a different colour, arriving */}
      <path d="M612 154 C580 160 560 130 540 110" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      <g transform="translate(660 160) rotate(14)">
        <rect x="-57" y="-44" width="114" height="88" rx="8" fill="var(--art-b)" {...INK} />
        <circle cx="0" cy="-44" r="9" fill="var(--art-b)" {...INK} />
        <path d="M-30 6 L30 6" stroke="var(--art-paper)" strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Flashbulb memories and eyewitnesses: a vivid flash-lit snapshot with a missing corner, beside a police-style lineup. */
const FalseMemoryRealWorld: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {/* snapshot */}
    <g transform="translate(196 146) rotate(-6)">
      <rect x="-96" y="-90" width="192" height="180" rx="8" fill="var(--art-paper)" {...INK} />
      <rect x="-80" y="-74" width="160" height="124" rx="4" fill="var(--art-soft)" />
      <path d="M-80 50 L-30 0 L4 30 L36 6 L80 46 L80 50 Z" fill="var(--art-a)" />
      <circle cx="40" cy="-38" r="16" fill="var(--art-b)" />
      <path d="M8 -74 L80 -74 L80 -10 Z" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" strokeDasharray="5 6" strokeLinejoin="round" />
      <rect x="-80" y="-74" width="160" height="124" rx="4" fill="none" {...INK} />
    </g>
    {/* the flash */}
    <path d="M96 52 L108 74 L132 68 L118 88 L136 106 L110 104 L104 128 L94 106 L70 112 L84 92 L66 74 L90 76 Z" fill="var(--art-b)" {...INK} />
    {/* lineup wall */}
    <rect x="388" y="44" width="360" height="196" rx="12" fill="var(--art-paper)" {...INK} />
    {[84, 124, 164, 204].map((y) => (
      <line key={y} x1="404" y1={y} x2="732" y2={y} stroke="var(--art-line)" strokeWidth="3" />
    ))}
    <ellipse cx="568" cy="234" rx="58" ry="10" fill="var(--art-soft)" />
    <Person x={460} y={238} s={0.9} fill="var(--art-c)" />
    <Person x={568} y={238} s={1} fill="var(--art-a)" />
    <Person x={676} y={238} s={0.95} fill="var(--art-c)" />
  </svg>
);

/** Classical conditioning: a ringing bell comes to predict the food bowl, and the dog starts to drool at the bell alone. */
const ClassicalConditioning: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="240" x2="740" y2="240" {...INK} />
    {/* prediction arc: bell to dog */}
    <path d="M206 70 C340 10 520 10 596 82" fill="none" stroke="var(--art-a)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    {/* bell */}
    <line x1="160" y1="40" x2="160" y2="66" {...INK} />
    <path d="M118 150 Q122 72 160 66 Q198 72 202 150 Z" fill="var(--art-b)" {...INK} />
    <rect x="108" y="146" width="104" height="14" rx="7" fill="var(--art-b)" {...INK} />
    <circle cx="160" cy="172" r="10" fill="var(--art-paper)" {...INK} />
    <path d="M228 98 Q240 116 228 134 M244 88 Q264 116 244 144 M92 98 Q80 116 92 134" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    {/* food bowl */}
    <path d="M330 206 Q338 160 380 162 Q400 150 420 162 Q462 160 470 206 Z" fill="var(--art-c)" {...INK} />
    <path d="M316 206 L484 206 Q480 240 448 240 L352 240 Q320 240 316 206 Z" fill="var(--art-a)" {...INK} />
    {/* dog */}
    <path d="M590 92 Q570 100 560 150 Q562 176 584 170 Q596 132 604 110 Z" fill="var(--art-c)" {...INK} />
    <circle cx="640" cy="130" r="50" fill="var(--art-soft)" {...INK} />
    <ellipse cx="628" cy="170" rx="34" ry="22" fill="var(--art-paper)" {...INK} />
    <ellipse cx="626" cy="158" rx="11" ry="8" fill="var(--art-ink)" />
    <circle cx="660" cy="114" r="5" fill="var(--art-ink)" />
    <path d="M614 194 Q602 214 614 222 Q626 214 614 194 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Operant conditioning: a slot machine whose payouts arrive at irregular points along a row of identical lever pulls. */
const OperantConditioning: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="240" x2="740" y2="240" {...INK} />
    {/* slot machine */}
    <path d="M136 84 Q136 44 230 44 Q324 44 324 84 Z" fill="var(--art-b)" {...INK} />
    <rect x="130" y="84" width="200" height="156" rx="14" fill="var(--art-a)" {...INK} />
    <rect x="148" y="104" width="164" height="64" rx="8" fill="var(--art-paper)" {...INK} />
    <line x1="203" y1="104" x2="203" y2="168" stroke="var(--art-line)" strokeWidth="3" />
    <line x1="258" y1="104" x2="258" y2="168" stroke="var(--art-line)" strokeWidth="3" />
    <circle cx="176" cy="136" r="14" fill="var(--art-c)" {...INK} />
    <path d="M230 120 L244 150 L216 150 Z" fill="var(--art-b)" {...INK} />
    <rect x="272" y="122" width="28" height="28" rx="4" fill="var(--art-c)" {...INK} />
    <rect x="166" y="194" width="128" height="26" rx="8" fill="var(--art-paper)" {...INK} />
    <path d="M330 150 L352 150 L352 70" fill="none" {...INK} strokeWidth="5" />
    <circle cx="352" cy="62" r="13" fill="var(--art-b)" {...INK} />
    {/* identical pulls, unpredictable payouts */}
    {[420, 460, 500, 540, 580, 620, 660, 700].map((x) => (
      <line key={x} x1={x} y1="248" x2={x} y2="256" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
    ))}
    {[
      [460, 1],
      [580, 2],
      [620, 1],
      [700, 3],
    ].map(([x, n]) =>
      Array.from({ length: n }, (_, k) => (
        <ellipse key={`${x}-${k}`} cx={x} cy={230 - k * 16} rx="16" ry="8" fill="var(--art-b)" {...INK} />
      )),
    )}
  </svg>
);

/** Observational learning: a child watches an adult tip over a wobbly toy doll with a toy mallet, and pictures doing the same. */
const ObservationalLearning: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <line x1="60" y1="240" x2="740" y2="240" {...INK} />
    {/* adult with a raised toy mallet */}
    <path d="M232 160 L278 112" {...INK} />
    <Person x={210} y={240} s={1.1} fill="var(--art-c)" />
    <line x1="278" y1="112" x2="298" y2="66" stroke="var(--art-ink)" strokeWidth="6" strokeLinecap="round" />
    <rect x="276" y="40" width="50" height="28" rx="8" fill="var(--art-b)" {...INK} transform="rotate(24 301 54)" />
    {/* the wobbly doll, tipping */}
    <g transform="rotate(14 400 236)">
      <path d="M400 236 Q350 236 352 196 Q356 150 400 150 Q444 150 448 196 Q450 236 400 236 Z" fill="var(--art-a)" {...INK} />
      <circle cx="400" cy="124" r="30" fill="var(--art-paper)" {...INK} />
      <circle cx="390" cy="120" r="3.5" fill="var(--art-ink)" />
      <circle cx="410" cy="120" r="3.5" fill="var(--art-ink)" />
    </g>
    {/* the child, watching */}
    <Person x={620} y={240} s={0.72} fill="var(--art-a)" />
    <path d="M598 166 C540 150 490 140 440 140" fill="none" stroke="var(--art-line)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    {/* the copied action, in the child's mind */}
    <circle cx="648" cy="134" r="5" fill="var(--art-paper)" {...INK} />
    <circle cx="662" cy="112" r="8" fill="var(--art-paper)" {...INK} />
    <circle cx="690" cy="72" r="32" fill="var(--art-paper)" {...INK} />
    <line x1="678" y1="88" x2="694" y2="62" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" />
    <rect x="684" y="46" width="28" height="16" rx="5" fill="var(--art-b)" {...INK} transform="rotate(30 698 54)" />
  </svg>
);

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-selective-attention": SelectiveAttention,
  "w1-l2-inattentional-change-blindness": InattentionalBlindness,
  "w1-l3-networks-multitasking": NetworksMultitasking,
  "w2-l1-short-term-memory": ShortTermMemory,
  "w2-l2-baddeley-model": BaddeleyModel,
  "w2-l3-capacity-training-load": CapacityLoad,
  "w3-l1-hm-memory-systems": HMMemorySystems,
  "w3-l2-episodic-semantic-procedural": EpisodicSemanticProcedural,
  "w3-l3-encoding-retrieval": EncodingRetrieval,
  "w4-l1-forgetting": Forgetting,
  "w4-l2-reconstruction-misinformation": ReconstructionMisinformation,
  "w4-l3-false-memory-real-world": FalseMemoryRealWorld,
  "w5-l1-classical-conditioning": ClassicalConditioning,
  "w5-l2-operant-conditioning": OperantConditioning,
  "w5-l3-observational-learning": ObservationalLearning,
};
