import { ArtScope, COVER, INK, type Art } from "../kit";

/** Review: a stack of flashcards with one card flipping over, inside a loop that brings cards back. */
const Review: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <path d="M246 168 C318 160 330 54 234 46 C170 40 116 66 104 110" fill="none" stroke="var(--art-a)" strokeWidth="7" strokeLinecap="round" />
    <path d="M90 104 L104 128 L120 106 Z" fill="var(--art-a)" {...INK} />
    <rect x="96" y="130" width="136" height="76" rx="10" fill="var(--art-soft)" transform="rotate(7 164 168)" {...INK} />
    <rect x="96" y="130" width="136" height="76" rx="10" fill="var(--art-c)" transform="rotate(-4 164 168)" {...INK} />
    <rect x="96" y="130" width="136" height="76" rx="10" fill="var(--art-paper)" {...INK} />
    <line x1="116" y1="156" x2="196" y2="156" stroke="var(--art-line)" strokeWidth="6" strokeLinecap="round" />
    <line x1="116" y1="178" x2="172" y2="178" stroke="var(--art-line)" strokeWidth="6" strokeLinecap="round" />
    <g transform="rotate(18 298 98)">
      <rect x="262" y="76" width="72" height="44" rx="8" fill="var(--art-b)" {...INK} />
      <line x1="276" y1="98" x2="316" y2="98" stroke="var(--art-paper)" strokeWidth="5" strokeLinecap="round" />
    </g>
  </svg>
);

/** Journal: an open notebook with a ribbon marker and a pen resting across the page. */
const Journal: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <path d="M200 60 C170 48 120 46 82 56 L82 196 C120 186 170 188 200 200 Z" fill="var(--art-paper)" {...INK} />
    <path d="M200 60 C230 48 280 46 318 56 L318 196 C280 186 230 188 200 200 Z" fill="var(--art-paper)" {...INK} />
    <line x1="200" y1="60" x2="200" y2="200" {...INK} />
    {[86, 110, 134, 158].map((y) => (
      <g key={y}>
        <line x1="100" y1={y} x2="184" y2={y + 2} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
        <line x1="216" y1={y + 2} x2={y === 158 ? 260 : 300} y2={y} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
      </g>
    ))}
    <path d="M212 54 L212 104 L222 94 L232 104 L232 50" fill="var(--art-a)" {...INK} />
    <g transform="rotate(-36 290 166)">
      <rect x="236" y="158" width="100" height="16" rx="8" fill="var(--art-c)" {...INK} />
      <rect x="306" y="158" width="30" height="16" rx="8" fill="var(--art-b)" {...INK} />
      <path d="M236 160 L218 166 L236 172 Z" fill="var(--art-ink)" />
    </g>
  </svg>
);

/** Progress: bars rising like steps, a dotted trail across their tops and a flag on the highest. */
const Progress: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    <circle cx="96" cy="66" r="22" fill="var(--art-b)" {...INK} />
    <line x1="60" y1="202" x2="340" y2="202" {...INK} />
    {[
      [90, 46, "var(--art-soft)"],
      [150, 76, "var(--art-soft)"],
      [210, 108, "var(--art-a)"],
      [270, 140, "var(--art-a)"],
    ].map(([x, h, fill]) => (
      <rect key={x as number} x={x as number} y={202 - (h as number)} width="44" height={h as number} rx="8" fill={fill as string} {...INK} />
    ))}
    <path d="M112 146 C140 140 150 118 172 116 C200 114 210 90 232 84 C258 78 270 64 292 58" fill="none" stroke="var(--art-ink)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 11" />
    <line x1="292" y1="62" x2="292" y2="28" {...INK} />
    <path d="M292 30 L326 40 L292 52 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Library: a two-shelf bookcase of papers and books, one volume leaning on its neighbours. */
const Library: Art = ({ className }) => {
  const shelf = (base: number, books: [number, number, number, string][]) =>
    books.map(([x, w, h, fill]) => (
      <g key={`${base}-${x}`}>
        <rect x={x} y={base - h} width={w} height={h} rx="4" fill={fill} {...INK} />
        <line x1={x + 6} y1={base - h + 12} x2={x + w - 6} y2={base - h + 12} stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>
    ));
  return (
    <svg {...COVER} className={className}>
      <rect width="400" height="240" fill="var(--art-wash)" />
      <rect x="92" y="34" width="216" height="180" rx="10" fill="var(--art-paper)" {...INK} />
      <line x1="92" y1="122" x2="308" y2="122" {...INK} />
      {shelf(122, [
        [108, 24, 70, "var(--art-a)"],
        [132, 20, 60, "var(--art-b)"],
        [152, 28, 74, "var(--art-c)"],
        [180, 22, 56, "var(--art-soft)"],
      ])}
      <rect x="216" y="56" width="22" height="66" rx="4" fill="var(--art-b)" transform="rotate(-18 238 122)" {...INK} />
      <path d="M274 104 L274 84" {...INK} />
      <path d="M274 92 C262 78 250 84 250 90 C256 98 266 98 274 92 Z M274 86 C284 70 298 74 298 82 C292 90 282 92 274 86 Z" fill="var(--art-a)" {...INK} />
      <path d="M260 122 L262 102 L286 102 L288 122 Z" fill="var(--art-soft)" {...INK} />
      {shelf(208, [
        [108, 30, 64, "var(--art-soft)"],
        [138, 22, 72, "var(--art-a)"],
        [160, 22, 58, "var(--art-c)"],
        [222, 26, 70, "var(--art-b)"],
        [248, 22, 62, "var(--art-a)"],
        [270, 24, 54, "var(--art-c)"],
      ])}
      <rect x="182" y="190" width="40" height="18" rx="4" fill="var(--art-b)" {...INK} />
      <rect x="186" y="172" width="34" height="18" rx="4" fill="var(--art-soft)" {...INK} />
    </svg>
  );
};

/** Glossary and concept map: an open book with linked ideas rising out of it as a small network. */
const Glossary: Art = ({ className }) => {
  const nodes: [number, number, number, string][] = [
    [142, 84, 16, "var(--art-a)"],
    [214, 54, 20, "var(--art-b)"],
    [282, 94, 15, "var(--art-c)"],
    [200, 116, 12, "var(--art-paper)"],
    [104, 46, 10, "var(--art-soft)"],
  ];
  const links = [
    [0, 1],
    [1, 2],
    [0, 3],
    [3, 2],
    [0, 4],
    [1, 3],
  ];
  return (
    <svg {...COVER} className={className}>
      <rect width="400" height="240" fill="var(--art-wash)" />
      {links.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} {...INK} />
      ))}
      <path d="M200 150 L200 128" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 7" />
      {nodes.map(([x, y, r, fill]) => (
        <circle key={x} cx={x} cy={y} r={r} fill={fill} {...INK} />
      ))}
      <path d="M200 158 C170 146 126 146 96 154 L96 204 C126 196 170 196 200 208 Z" fill="var(--art-paper)" {...INK} />
      <path d="M200 158 C230 146 274 146 304 154 L304 204 C274 196 230 196 200 208 Z" fill="var(--art-paper)" {...INK} />
      <line x1="200" y1="158" x2="200" y2="208" {...INK} />
      {[172, 188].map((y) => (
        <g key={y}>
          <line x1="114" y1={y - 4} x2="182" y2={y} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
          <line x1="218" y1={y} x2="286" y2={y - 4} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
};

/** Evidence: the same experiment run in three tubes, two results matching and one falling short. */
const Evidence: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {[
      [140, 96, "var(--art-a)"],
      [200, 96, "var(--art-a)"],
      [260, 146, "var(--art-b)"],
    ].map(([x, top, fill]) => (
      <g key={x as number}>
        <rect x={(x as number) - 18} y="44" width="36" height="148" rx="18" fill="var(--art-paper)" {...INK} />
        <path d={`M${(x as number) - 15} ${top} L${(x as number) + 15} ${top} L${(x as number) + 15} 174 A15 15 0 0 1 ${(x as number) - 15} 174 Z`} fill={fill as string} />
        <rect x={(x as number) - 18} y="44" width="36" height="148" rx="18" fill="none" {...INK} />
        <rect x={(x as number) - 24} y="36" width="48" height="12" rx="5" fill="var(--art-soft)" {...INK} />
        <circle cx={(x as number) - 4} cy={(top as number) + 22} r="4" fill="var(--art-paper)" opacity="0.8" />
        <circle cx={(x as number) + 5} cy={(top as number) + 40} r="3" fill="var(--art-paper)" opacity="0.8" />
      </g>
    ))}
    <line x1="110" y1="96" x2="290" y2="96" stroke="var(--art-ink)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 8" />
    <rect x="96" y="132" width="208" height="16" rx="5" fill="var(--art-soft)" {...INK} />
    <path d="M110 148 L104 206 M290 148 L296 206" {...INK} />
    <line x1="70" y1="206" x2="330" y2="206" stroke="var(--art-line)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** Search: a magnifying glass passing over scattered notes and enlarging the one it has found. */
const Search: Art = ({ className }) => (
  <svg {...COVER} className={className}>
    <rect width="400" height="240" fill="var(--art-wash)" />
    {[
      [62, 52, -8],
      [282, 44, 6],
      [70, 156, 5],
      [296, 136, -6],
    ].map(([x, y, a]) => (
      <g key={x + y} transform={`rotate(${a} ${x + 30} ${y + 20})`}>
        <rect x={x} y={y} width="60" height="40" rx="6" fill="var(--art-paper)" {...INK} />
        <line x1={x + 10} y1={y + 15} x2={x + 46} y2={y + 15} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
        <line x1={x + 10} y1={y + 27} x2={x + 34} y2={y + 27} stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
      </g>
    ))}
    <line x1="240" y1="154" x2="282" y2="196" stroke="var(--art-ink)" strokeWidth="28" strokeLinecap="round" />
    <line x1="240" y1="154" x2="282" y2="196" stroke="var(--art-c)" strokeWidth="22" strokeLinecap="round" />
    <circle cx="190" cy="104" r="62" fill="var(--art-soft)" />
    <rect x="148" y="78" width="84" height="54" rx="8" fill="var(--art-b)" {...INK} />
    <line x1="162" y1="98" x2="214" y2="98" stroke="var(--art-paper)" strokeWidth="6" strokeLinecap="round" />
    <line x1="162" y1="114" x2="196" y2="114" stroke="var(--art-paper)" strokeWidth="6" strokeLinecap="round" />
    <circle cx="190" cy="104" r="62" fill="none" stroke="var(--art-a)" strokeWidth="12" />
    <circle cx="190" cy="104" r="68" fill="none" {...INK} />
    <circle cx="190" cy="104" r="56" fill="none" {...INK} />
  </svg>
);

export type PageKey = "review" | "journal" | "progress" | "library" | "glossary" | "evidence" | "search";

/** Palette hue for each page's header illustration. */
export const PAGE_HUES: Record<PageKey, number> = {
  review: 215,
  journal: 45,
  progress: 150,
  library: 28,
  glossary: 260,
  evidence: 172,
  search: 238,
};

/** Header illustration for each top-level page. */
export const pageCovers: Record<PageKey, Art> = {
  review: Review,
  journal: Journal,
  progress: Progress,
  library: Library,
  glossary: Glossary,
  evidence: Evidence,
  search: Search,
};

/**
 * A page's header illustration in its palette, as a framed panel to sit beside the title.
 * Hidden on narrow screens so it never pushes the page content down.
 */
export function PageCover({ page, className = "" }: { page: PageKey; className?: string }) {
  const Cover = pageCovers[page];
  return (
    <ArtScope
      hue={PAGE_HUES[page]}
      className={`hidden w-44 shrink-0 overflow-hidden rounded-2xl border border-line bg-card sm:block md:w-56 ${className}`}
    >
      <Cover className="block h-auto w-full" />
    </ArtScope>
  );
}
