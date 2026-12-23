"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Ranges from Zanarini and colleagues (2012), 16-year follow-up of 290 inpatients with borderline personality
// disorder and 72 comparison patients, as given in the w5-l3 brief. Each range spans the different
// definitions used (for example how long a remission had to last). No comparison range for remission is
// given in the brief, so none is drawn.
type Outcome = {
  id: string;
  label: string;
  bpd: [number, number];
  comp?: [number, number];
  meaning: string;
};

const OUTCOMES: Outcome[] = [
  {
    id: "rem",
    label: "Remission",
    bpd: [78, 99],
    meaning:
      "Symptomatic remission: no longer meeting the criteria for the diagnosis. The range covers different required lengths of remission. Most people in the borderline group got here.",
  },
  {
    id: "rec",
    label: "Recovery",
    bpd: [40, 60],
    comp: [75, 85],
    meaning:
      "Recovery also required good social and work functioning, not just fewer symptoms. This was clearly harder to reach, and lower than in the comparison group.",
  },
  {
    id: "recur",
    label: "Symptoms returned",
    bpd: [10, 36],
    comp: [4, 7],
    meaning: "Recurrence after a remission. Symptoms came back more often in the borderline group than in the comparison group.",
  },
];

const W = 640;
const ROW = 70;
const PAD = { l: 150, r: 20, t: 16, b: 36 };
const H = PAD.t + OUTCOMES.length * ROW + PAD.b;
const x = (v: number) => PAD.l + (v / 100) * (W - PAD.l - PAD.r);

export function BpdOutcomeRanges() {
  const [sel, setSel] = useState("rem");
  const o = OUTCOMES.find((d) => d.id === sel) ?? OUTCOMES[0];

  return (
    <Frame
      title="Borderline personality disorder over 16 years (Zanarini and colleagues 2012)"
      caption="Real ranges from one long-term study: 290 inpatients with borderline personality disorder and 72 comparison patients with other personality disorders. Each bar spans a range, not a single value, because the figure depends on the definition used. The brief gives no comparison figure for remission."
    >
      <div className="flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Borderline group
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Comparison group
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={OUTCOMES.map(
          (d) => `${d.label}: borderline group ${d.bpd[0]} to ${d.bpd[1]} percent${d.comp ? `, comparison group ${d.comp[0]} to ${d.comp[1]} percent` : ""}`,
        ).join(". ")}
      >
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}%
            </text>
          </g>
        ))}
        {OUTCOMES.map((d, i) => {
          const y0 = PAD.t + i * ROW;
          const on = d.id === sel;
          return (
            <g key={d.id} opacity={on ? 1 : 0.55}>
              <text x={PAD.l - 10} y={y0 + ROW / 2 + 4} textAnchor="end" fontSize="13" fill="currentColor" fontWeight={on ? 700 : 400}>
                {d.label}
              </text>
              <rect x={x(d.bpd[0])} y={y0 + 12} width={x(d.bpd[1]) - x(d.bpd[0])} height={18} rx="4" fill={C.a} />
              <text x={x(d.bpd[1]) + 6} y={y0 + 25} fontSize="11" fill="currentColor">
                {d.bpd[0]}-{d.bpd[1]}%
              </text>
              {d.comp && (
                <>
                  <rect x={x(d.comp[0])} y={y0 + 38} width={Math.max(3, x(d.comp[1]) - x(d.comp[0]))} height={18} rx="4" fill={C.b} />
                  <text x={x(d.comp[1]) + 6} y={y0 + 51} fontSize="11" fill="currentColor">
                    {d.comp[0]}-{d.comp[1]}%
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {OUTCOMES.map((d) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={d.id === sel}
            onClick={() => setSel(d.id)}
            className={`rounded-full border px-3 py-1 text-sm ${d.id === sel ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {d.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        <strong>{o.label}.</strong> {o.meaning}
      </p>
    </Frame>
  );
}
