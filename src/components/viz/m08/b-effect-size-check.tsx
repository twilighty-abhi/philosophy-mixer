"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Item = { label: string; kind: "classic" | "pooled"; gap: number; note: string; hi?: number; lo?: number };

// Classic gaps are differences between the figures given in the research brief.
// Pooled gaps use the binomial effect size display: an r of .17 is shown as
// 58.5% against 41.5%, a gap of 17 points, assuming a 50% average rate.
const ITEMS: Item[] = [
  { label: "Foot-in-the-door, classic study", kind: "classic", gap: 55.7 - 16.7, hi: 55.7, lo: 16.7, note: "Freedman and Fraser (1966), Exp. 2: 55.7% against 16.7% (secondary figures)." },
  { label: "Door-in-the-face, classic study", kind: "classic", gap: 50 - 17, hi: 50, lo: 17, note: "Cialdini and colleagues (1975): about 50% against about 17% (secondary figures)." },
  { label: "Foot-in-the-door, all studies", kind: "pooled", gap: 17, note: "Dillard, Hunter and Burgoon (1984): r = .17." },
  { label: "Door-in-the-face, all studies", kind: "pooled", gap: 15, note: "Dillard, Hunter and Burgoon (1984): r = .15." },
  { label: "Door-in-the-face, saying yes", kind: "pooled", gap: 12.6, note: "Feeley, Anker and Aloe (2012): r = .126 across 78 studies of verbal agreement." },
  { label: "Door-in-the-face, doing it", kind: "pooled", gap: 5.2, note: "Feeley, Anker and Aloe (2012): r = .052 across 39 studies of actual behaviour, not statistically significant." },
];

const W = 640;
const ROW = 34;
const L = 250;

export function ComplianceEffectSizeCheck() {
  const [sel, setSel] = useState(5);
  const [mode, setMode] = useState<"gap" | "split">("gap");
  const H = ITEMS.length * ROW + 30;
  const x = (v: number) => L + (v / 50) * (W - L - 50);
  const it = ITEMS[sel];
  const hi = it.hi ?? 50 + it.gap / 2;
  const lo = it.lo ?? 50 - it.gap / 2;

  return (
    <Frame
      title="Famous study or average study? The size of the gap"
      caption="Classic gaps come from single studies, using secondary figures. Pooled gaps translate a meta-analysis correlation (r) into percentage points with a standard conversion that assumes a 50% average rate; that translation is an illustration, not a measured result."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "gap"} onClick={() => setMode("gap")}>
          Gap in percentage points
        </Pill>
        <Pill active={mode === "split"} onClick={() => setMode("split")}>
          What the selected gap looks like
        </Pill>
      </div>

      {mode === "gap" ? (
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mt-3 w-full"
          role="img"
          aria-label={`Gap between technique and control in percentage points. ${ITEMS.map((i) => `${i.label}: ${i.gap.toFixed(1)}`).join("; ")}.`}
        >
          {[0, 10, 20, 30, 40, 50].map((g) => (
            <g key={g}>
              <line x1={x(g)} x2={x(g)} y1={0} y2={H - 22} stroke={C.grid} />
              <text x={x(g)} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
                {g}
              </text>
            </g>
          ))}
          {ITEMS.map((i, k) => {
            const y0 = 6 + k * ROW;
            return (
              <g key={i.label} opacity={k === sel ? 1 : 0.75}>
                <text x={L - 10} y={y0 + 15} textAnchor="end" fontSize="12" fill="currentColor" fontWeight={k === sel ? 700 : 400}>
                  {i.label}
                </text>
                <rect x={x(0)} y={y0 + 2} width={x(i.gap) - x(0)} height={18} rx="3" fill={i.kind === "classic" ? C.b : C.a} />
                <text x={x(i.gap) + 6} y={y0 + 15} fontSize="12" fill="currentColor">
                  {i.gap.toFixed(1)}
                </text>
              </g>
            );
          })}
        </svg>
      ) : (
        <svg
          viewBox={`0 0 ${W} 120`}
          className="mt-3 w-full"
          role="img"
          aria-label={`${it.label}: a gap of ${it.gap.toFixed(1)} points, shown as ${hi.toFixed(1)}% with the technique against ${lo.toFixed(1)}% without${it.kind === "pooled" ? ", around an assumed 50% average" : ""}.`}
        >
          {[
            { y: 14, v: hi, c: C.b, t: "With the technique" },
            { y: 62, v: lo, c: C.a, t: "Without" },
          ].map((b) => (
            <g key={b.t}>
              <text x={10} y={b.y + 18} fontSize="12" fill="currentColor">
                {b.t}
              </text>
              <rect x={160} y={b.y} width={W - 220} height={28} rx="4" fill={C.grid} />
              <rect x={160} y={b.y} width={((W - 220) * b.v) / 100} height={28} rx="4" fill={b.c} />
              <text x={W - 52} y={b.y + 19} fontSize="12" fill="currentColor">
                {b.v.toFixed(1)}%
              </text>
            </g>
          ))}
        </svg>
      )}

      <label className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <span className="text-muted">Select a result</span>
        <select className="rounded-md border border-line bg-transparent px-2 py-1" value={sel} onChange={(e) => setSel(Number(e.target.value))}>
          {ITEMS.map((i, k) => (
            <option key={i.label} value={k}>
              {i.label}
            </option>
          ))}
        </select>
      </label>
      <p className="mt-2 text-sm">{it.note}</p>
    </Frame>
  );
}
