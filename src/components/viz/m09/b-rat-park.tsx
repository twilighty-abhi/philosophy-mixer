"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// The Rat Park record as described in lesson w4-l2: what the papers reported, what later
// work found, and which popular claims they do and do not support.
type Verdict = "shown" | "partly" | "not";
const V: Record<Verdict, { label: string; colour: string }> = {
  shown: { label: "Shown in the original papers", colour: C.good },
  partly: { label: "Partly supported", colour: C.b },
  not: { label: "Not shown", colour: C.bad },
};

const TIMELINE = [
  { year: "1978", kind: "Original", text: "Plain morphine solution: isolated rats drank significantly more than rats in a large open box (8.8 square metres); females more than males." },
  { year: "1979", kind: "Original", text: "Morphine-sucrose solutions: isolated females drank 5 times and isolated males 16 times as much morphine per kilogram as colony rats." },
  { year: "1981", kind: "Original", text: "Colony rats drank less morphine solution (in 10% sucrose) than isolated rats, but no less of the control solutions." },
  { year: "1996", kind: "Failed replication", text: "Petrie, two studies in Wistar rats: no colony advantage, because the isolated rats drank less than expected. Strain differences suggested." },
  { year: "2020", kind: "Review", text: "Khoo: never successfully replicated directly; serious methodological criticisms; methods not reliable by current standards; but enrichment reduces drug intake in other rodent work, with some null results." },
];

const CLAIMS: { c: string; v: Verdict; why: string }[] = [
  { c: "Isolated rats drank more morphine solution than rats in the colony.", v: "shown", why: "All three original papers reported this, with large differences (5 and 16 times in 1979)." },
  { c: "Rats in the colony did not take morphine at all.", v: "not", why: "Colony rats' intake was lower, not zero. The 5- and 16-fold ratios only make sense if they drank some." },
  { c: "The finding has been directly replicated.", v: "not", why: "The one direct attempt found here (Petrie 1996) failed, and the 2020 review found no successful direct replication." },
  { c: "Enriched, social housing can reduce drug intake in rodents.", v: "partly", why: "Later rodent research repeatedly supports this idea, with some null results and caveats about genes, age, sex and the drug." },
  { c: "The studies used methods that meet current standards.", v: "not", why: "The 2020 review says they did not, and notes several serious methodological criticisms. Critics have also questioned the sucrose in the solutions." },
  { c: "Human addiction is caused by social disconnection.", v: "not", why: "These were rat studies of morphine intake. They say nothing direct about people. Environment likely matters, but that needs human evidence." },
];

export function RatParkClaimCheck() {
  const [year, setYear] = useState("1978");
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const t = TIMELINE.find((d) => d.year === year) ?? TIMELINE[0];
  const W = 640;
  const H = 90;
  const step = (W - 80) / (TIMELINE.length - 1);
  const kindColour = (k: string) => (k === "Original" ? C.a : k === "Failed replication" ? C.bad : C.b);

  return (
    <Frame
      title="Rat Park: what the studies did and did not show"
      caption="Built from the original papers' summaries, the Petrie (1996) replication attempt and the Khoo (2020) review. Group sizes in the original studies were not checked for this course."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Timeline of Rat Park research: ${TIMELINE.map((d) => `${d.year} ${d.kind}`).join(", ")}. Selected: ${t.year}.`}
      >
        <line x1={40} x2={W - 40} y1={36} y2={36} stroke={C.soft} strokeWidth="2" />
        {TIMELINE.map((d, i) => (
          <g key={d.year}>
            <circle cx={40 + i * step} cy={36} r={d.year === year ? 11 : 8} fill={kindColour(d.kind)} opacity={d.year === year ? 1 : 0.55} />
            <text x={40 + i * step} y={16} textAnchor="middle" fontSize="12" fontWeight={d.year === year ? 700 : 400} fill="currentColor">
              {d.year}
            </text>
            <text x={40 + i * step} y={66} textAnchor="middle" fontSize="11" fill={C.soft}>
              {d.kind}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Choose a year">
        {TIMELINE.map((d) => (
          <button
            key={d.year}
            type="button"
            onClick={() => setYear(d.year)}
            aria-pressed={year === d.year}
            className={`rounded-full border px-3 py-1 text-sm ${year === d.year ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {d.year}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        <strong style={{ color: kindColour(t.kind) }}>{t.kind}.</strong> {t.text}
      </p>
      <p className="mt-4 font-semibold">Claim check</p>
      <p className="text-sm text-muted">Decide for yourself, then reveal the verdict.</p>
      <ul className="mt-2 space-y-2">
        {CLAIMS.map((c, i) => (
          <li key={i} className="rounded-lg border border-line p-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>{c.c}</span>
              <button
                type="button"
                className="text-accent underline underline-offset-2"
                aria-expanded={!!open[i]}
                onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
              >
                {open[i] ? "Hide" : "Reveal verdict"}
              </button>
            </div>
            {open[i] && (
              <p className="mt-2">
                <span className="mr-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold text-white" style={{ background: V[c.v].colour }}>
                  {V[c.v].label}
                </span>
                {c.why}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Frame>
  );
}
