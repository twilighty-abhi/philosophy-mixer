"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// The six needs measured by Tay and Diener (2011), placed in a Maslow-style order.
const NEEDS = ["Basic needs", "Safety", "Social support", "Respect", "Mastery", "Autonomy"];

// Illustrative model, not fitted to data. Each met need is worth one point.
// Strict ladder: a need only counts if every need below it is also met.
// Independent: every met need counts, whatever else is met.
function ladder(met: boolean[]) {
  let s = 0;
  for (const m of met) {
    if (!m) break;
    s++;
  }
  return s;
}
const independent = (met: boolean[]) => met.filter(Boolean).length;

export function NeedsLadder() {
  const [met, setMet] = useState<boolean[]>([false, true, true, true, false, true]);
  const a = ladder(met);
  const b = independent(met);
  const W = 640;
  const H = 150;
  const bar = (v: number) => (v / NEEDS.length) * (W - 200);

  return (
    <Frame
      title="Try it: a strict ladder or separate contributions?"
      caption="An illustrative model, not real data: every need is given equal weight for simplicity. In Tay and Diener's 123-country data, each need's link to well-being was largely independent of whether the others were met, which looks much more like the second bar than the first."
    >
      <fieldset>
        <legend className="text-sm text-muted">Tick the needs that are met for an imaginary person (listed in a Maslow-style order, bottom rung first):</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {NEEDS.map((n, i) => (
            <label key={n} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={met[i]}
                onChange={(e) => setMet((m) => m.map((v, j) => (j === i ? e.target.checked : v)))}
              />
              <span>
                {i + 1}. {n}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Strict ladder model gives ${a} of ${NEEDS.length} points. Independent model gives ${b} of ${NEEDS.length} points.`}
      >
        {[0, 1, 2, 3, 4, 5, 6].map((g) => (
          <g key={g}>
            <line x1={190 + bar(g)} x2={190 + bar(g)} y1={10} y2={120} stroke={C.grid} />
            <text x={190 + bar(g)} y={138} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <text x={180} y={42} textAnchor="end" fontSize="13" fill="currentColor">
          Strict ladder
        </text>
        <rect x={190} y={22} width={Math.max(bar(a), 1)} height={30} rx={4} fill={C.b} />
        <text x={180} y={97} textAnchor="end" fontSize="13" fill="currentColor">
          Separate contributions
        </text>
        <rect x={190} y={77} width={Math.max(bar(b), 1)} height={30} rx={4} fill={C.a} />
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        {a === b
          ? "Both models agree here, because the met needs form an unbroken run from the bottom."
          : `The ladder ignores ${b - a} met ${b - a === 1 ? "need" : "needs"} because a lower rung is missing. The second model counts them.`}
      </p>
    </Frame>
  );
}
