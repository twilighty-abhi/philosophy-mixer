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

/** Banner illustration for each lesson, keyed by lesson id (the brief's file name without .md). */
export const lessonArt: Record<string, Art> = {
  "w1-l1-retrieval-and-spacing": RetrievalAndSpacing,
};
