import { BANNER, INK, type Art } from "../kit";

/** Hue for the home hero: close to the app's blue accent. */
export const HOME_HUE = 245;

const HEAD =
  "M122 300 L122 254 C110 252 101 246 101 236 L103 226 C93 225 89 219 91 212 L93 200 L82 199 C74 199 70 193 74 187 L97 146 C99 90 146 38 214 38 C292 38 336 92 332 158 C328 206 302 228 300 258 L300 300 Z";
const FACE =
  "M122 284 L122 254 C110 252 101 246 101 236 L103 226 C93 225 89 219 91 212 L93 200 L82 199 C74 199 70 193 74 187 L97 146 C99 90 146 38 214 38 C262 38 298 58 318 92";
const ROADS = [
  "M176 292 C196 262 250 252 310 246 C380 238 430 222 470 204 C510 186 546 160 588 146",
  "M470 204 C540 210 610 214 676 200",
];
const STARS = [
  [420, 70, 7],
  [500, 44, 5],
  [690, 70, 8],
  [760, 112, 4],
];

/** The mind as a place to explore: a head in profile whose back opens onto hills, a sun rising inside it, forking paths, a walker with a lantern and an open book. */
export const HomeHero: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <defs>
      <clipPath id="home-hero-land">
        <path d={HEAD} />
        <rect x="290" y="0" width="510" height="280" />
      </clipPath>
    </defs>
    <rect width="800" height="280" fill="var(--art-wash)" />
    {STARS.map(([x, y, r]) => (
      <path
        key={x}
        d={`M${x} ${y - r * 1.6} Q${x} ${y} ${x + r * 1.6} ${y} Q${x} ${y} ${x} ${y + r * 1.6} Q${x} ${y} ${x - r * 1.6} ${y} Q${x} ${y} ${x} ${y - r * 1.6} Z`}
        fill="var(--art-b)"
      />
    ))}
    {/* the head, its inner sky lighter than the world outside, with a sun rising in it */}
    <path d={HEAD} fill="var(--art-paper)" />
    {[-50, -20, 10, 40].map((a) => (
      <line
        key={a}
        x1={214 + Math.sin((a * Math.PI) / 180) * 44}
        y1={204 - Math.cos((a * Math.PI) / 180) * 44}
        x2={214 + Math.sin((a * Math.PI) / 180) * 58}
        y2={204 - Math.cos((a * Math.PI) / 180) * 58}
        stroke="var(--art-b)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    ))}
    <circle cx="214" cy="204" r="32" fill="var(--art-b)" {...INK} />
    {/* hills that run through the head and out of it */}
    <g clipPath="url(#home-hero-land)">
      <path d="M0 214 C100 202 200 198 290 204 C380 210 440 152 540 142 C640 132 720 148 800 156 L800 280 L0 280 Z" fill="var(--art-soft)" {...INK} />
      <path d="M392 290 C470 250 560 240 660 244 C720 246 770 252 800 256 L800 290 Z" fill="var(--art-a)" {...INK} />
      {ROADS.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="var(--art-ink)" strokeWidth={i ? 13 : 17} strokeLinecap="round" />
          <path d={d} fill="none" stroke="var(--art-paper)" strokeWidth={i ? 7 : 11} strokeLinecap="round" />
        </g>
      ))}
    </g>
    {/* face outline, and the back of the head left open */}
    <path d={FACE} fill="none" {...INK} />
    <path d="M318 92 C330 116 334 140 331 166" fill="none" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
    {/* a walker holding a lantern at the end of the path */}
    <g transform="translate(590 84)">
      <circle cx="44" cy="22" r="26" fill="var(--art-b)" opacity="0.3" />
      <rect x="-12" y="20" width="26" height="40" rx="12" fill="var(--art-c)" {...INK} />
      <circle cx="1" cy="6" r="12" fill="var(--art-c)" {...INK} />
      <path d="M8 34 L30 30 L44 8" fill="none" {...INK} />
      <rect x="35" y="14" width="18" height="22" rx="6" fill="var(--art-b)" {...INK} />
      <line x1="44" y1="8" x2="44" y2="14" {...INK} />
    </g>
    {/* an open book where the other path leads */}
    <g transform="translate(690 178) rotate(-4)">
      <path d="M0 0 C12 -8 26 -8 34 0 C42 -8 56 -8 68 0 L68 20 C56 12 42 12 34 20 C26 12 12 12 0 20 Z" fill="var(--art-paper)" {...INK} />
      <line x1="34" y1="0" x2="34" y2="20" {...INK} />
    </g>
  </svg>
);
