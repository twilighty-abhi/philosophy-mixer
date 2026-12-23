import { ArtScope, INK, SPOT, type Art } from "../kit";

/** No cards due: two flashcards resting under a crescent moon. */
const NoCardsDue: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <path d="M70 14 C60 16 56 30 64 36 C70 40 78 38 82 32 C74 34 66 28 68 20 C68 18 69 16 70 14 Z" fill="var(--art-b)" {...INK} />
    <circle cx="50" cy="20" r="2.5" fill="var(--art-b)" />
    <rect x="14" y="44" width="54" height="34" rx="6" fill="var(--art-soft)" transform="rotate(-8 41 61)" {...INK} />
    <rect x="24" y="50" width="54" height="34" rx="6" fill="var(--art-paper)" {...INK} />
    <line x1="32" y1="62" x2="62" y2="62" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
    <line x1="32" y1="72" x2="52" y2="72" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Session finished: a reviewed card with a tick badge and two sparkles. */
const SessionDone: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <rect x="12" y="24" width="56" height="40" rx="6" fill="var(--art-paper)" transform="rotate(-8 40 44)" {...INK} />
    <line x1="22" y1="40" x2="52" y2="36" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
    <line x1="24" y1="50" x2="44" y2="47" stroke="var(--art-line)" strokeWidth="4" strokeLinecap="round" />
    <circle cx="64" cy="64" r="18" fill="var(--art-a)" {...INK} />
    <path d="M56 64 L62 70 L73 58" fill="none" stroke="var(--art-paper)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    {[
      [78, 22, 6],
      [24, 78, 4],
    ].map(([x, y, r]) => (
      <path key={x} d={`M${x} ${y - r * 1.6} Q${x} ${y} ${x + r * 1.6} ${y} Q${x} ${y} ${x} ${y + r * 1.6} Q${x} ${y} ${x - r * 1.6} ${y} Q${x} ${y} ${x} ${y - r * 1.6} Z`} fill="var(--art-b)" />
    ))}
  </svg>
);

/** Empty journal: an open notebook with blank pages and a pen ready beside it. */
const EmptyJournal: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <path d="M46 26 C36 20 22 20 12 24 L12 72 C22 68 36 68 46 74 Z" fill="var(--art-paper)" {...INK} />
    <path d="M46 26 C56 20 70 20 80 24 L80 72 C70 68 56 68 46 74 Z" fill="var(--art-paper)" {...INK} />
    <line x1="46" y1="26" x2="46" y2="74" {...INK} />
    <g transform="rotate(-40 70 70)">
      <rect x="54" y="64" width="40" height="11" rx="5.5" fill="var(--art-a)" {...INK} />
      <rect x="82" y="64" width="12" height="11" rx="5" fill="var(--art-b)" {...INK} />
      <path d="M54 66 L46 69.5 L54 73 Z" fill="var(--art-ink)" />
    </g>
  </svg>
);

/** No search results: a magnifying glass looking at an empty spot. */
const NoResults: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <line x1="58" y1="58" x2="78" y2="78" stroke="var(--art-ink)" strokeWidth="15" strokeLinecap="round" />
    <line x1="58" y1="58" x2="78" y2="78" stroke="var(--art-c)" strokeWidth="9" strokeLinecap="round" />
    <circle cx="40" cy="40" r="24" fill="var(--art-paper)" stroke="var(--art-a)" strokeWidth="7" />
    <circle cx="40" cy="40" r="28" fill="none" {...INK} />
    <circle cx="40" cy="40" r="20" fill="none" {...INK} />
    <path d="M30 34 C32 30 36 28 40 28" fill="none" stroke="var(--art-soft)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Nothing completed yet: a seedling just coming up in its pot. */
const NothingYet: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <path d="M48 62 L48 44" {...INK} />
    <path d="M48 48 C40 34 26 36 24 44 C30 52 42 52 48 48 Z M48 44 C54 28 70 28 72 36 C68 46 56 48 48 44 Z" fill="var(--art-a)" {...INK} />
    <path d="M28 62 L68 62 L63 84 L33 84 Z" fill="var(--art-b)" {...INK} />
    <rect x="24" y="58" width="48" height="10" rx="4" fill="var(--art-paper)" {...INK} />
    <circle cx="76" cy="18" r="3" fill="var(--art-b)" />
    <circle cx="18" cy="26" r="2.5" fill="var(--art-b)" />
  </svg>
);

/** Streak: a steady flame. */
const Streak: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <path d="M48 10 C60 28 76 38 74 60 C72 78 60 86 48 86 C36 86 22 78 22 60 C22 46 32 40 36 28 C42 38 44 40 46 44 C50 32 44 22 48 10 Z" fill="var(--art-a)" {...INK} />
    <path d="M48 50 C55 58 61 63 61 71 C61 78 55 82 48 82 C41 82 35 78 35 71 C35 63 42 58 48 50 Z" fill="var(--art-b)" {...INK} />
  </svg>
);

/** Page not found: a signpost with a question mark on a small hill, the path running off. */
const NotFound: Art = ({ className }) => (
  <svg {...SPOT} className={className}>
    <rect width="96" height="96" fill="var(--art-wash)" />
    <path d="M-2 82 C22 70 70 70 98 80 L98 98 L-2 98 Z" fill="var(--art-soft)" {...INK} />
    <path d="M14 90 C30 84 34 78 52 78 C64 78 70 74 84 74" fill="none" stroke="var(--art-paper)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 8" />
    <line x1="48" y1="34" x2="48" y2="76" {...INK} />
    <path d="M22 14 L68 14 L78 26 L68 38 L22 38 Z" fill="var(--art-b)" {...INK} />
    <path d="M42 22 C42 17 52 17 52 22 C52 26 47 26 47 30" fill="none" stroke="var(--art-ink)" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="47" cy="34" r="2" fill="var(--art-ink)" />
  </svg>
);

export type SpotKey = "noCardsDue" | "sessionDone" | "emptyJournal" | "noResults" | "nothingYet" | "streak" | "notFound";

/** Palette hue for each state spot. */
export const SPOT_HUES: Record<SpotKey, number> = {
  noCardsDue: 215,
  sessionDone: 150,
  emptyJournal: 45,
  noResults: 238,
  nothingYet: 150,
  streak: 45,
  notFound: 245,
};

/** Spot illustrations for empty and status states. */
export const stateSpots: Record<SpotKey, Art> = {
  noCardsDue: NoCardsDue,
  sessionDone: SessionDone,
  emptyJournal: EmptyJournal,
  noResults: NoResults,
  nothingYet: NothingYet,
  streak: Streak,
  notFound: NotFound,
};

/** A state spot in its own palette, as a small rounded tile. Size it with className (for example "w-20"). */
export function StateSpot({ name, className = "" }: { name: SpotKey; className?: string }) {
  const Spot = stateSpots[name];
  return (
    <ArtScope hue={SPOT_HUES[name]} className={`shrink-0 overflow-hidden rounded-2xl ${className}`}>
      <Spot className="block h-auto w-full" />
    </ArtScope>
  );
}
