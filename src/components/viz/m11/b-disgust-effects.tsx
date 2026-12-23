"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Row = { label: string; d: number; n?: string; kind: "original" | "replication" | "meta" };

// Effect sizes (Cohen's d) as given in the research brief: Johnson, Cheung and Donnellan (2014) abstract,
// and Landy and Goodwin (2015) abstract. Sign convention follows each source.
const STAGES: { key: string; label: string; rows: Row[]; note: string }[] = [
  {
    key: "orig",
    label: "1. Original cleanliness studies",
    rows: [
      { label: "Cleanliness study 1 (original)", d: -0.6, n: "N = 40", kind: "original" },
      { label: "Cleanliness study 2 (original)", d: -0.85, n: "N = 43", kind: "original" },
    ],
    note: "Two small original studies (Schnall, Benton and Harvey 2008) reported that feeling physically clean made moral judgments less severe: sizeable effects from about 40 people each.",
  },
  {
    key: "rep",
    label: "2. Direct replications",
    rows: [
      { label: "Cleanliness study 1 (original)", d: -0.6, n: "N = 40", kind: "original" },
      { label: "Study 1 replication", d: -0.01, n: "N = 208", kind: "replication" },
      { label: "Cleanliness study 2 (original)", d: -0.85, n: "N = 43", kind: "original" },
      { label: "Study 2 replication", d: 0.01, n: "N = 126", kind: "replication" },
    ],
    note: "Johnson, Cheung and Donnellan (2014) repeated both studies with the original materials and several times as many people. Both effects shrank to about zero.",
  },
  {
    key: "meta",
    label: "3. Disgust meta-analysis",
    rows: [
      { label: "Incidental disgust, 50 studies", d: 0.11, n: "k = 50", kind: "meta" },
      { label: "After correcting for publication bias", d: -0.01, kind: "meta" },
    ],
    note: "Landy and Goodwin (2015) pooled 50 studies of incidental disgust and moral judgment. The average effect was small (d = 0.11), and vanished (d = -0.01) once publication bias was accounted for. Because of confounds, even 0.11 is best read as an upper bound.",
  },
];

const COL = { original: C.b, replication: C.a, meta: C.good };

export function DisgustEffects() {
  const [si, setSi] = useState(0);
  const st = STAGES[si];
  const W = 600;
  const rowH = 34;
  const H = 40 + st.rows.length * rowH + 30;
  const PAD = { l: 230, r: 110 };
  const min = -1;
  const max = 0.5;
  const x = (d: number) => PAD.l + ((d - min) / (max - min)) * (W - PAD.l - PAD.r);

  return (
    <Frame
      title="Watch an effect shrink: cleanliness, disgust and moral judgment"
      caption="Real effect sizes (Cohen's d) from the studies named. d = 0 means no effect, and the further a dot is from zero, the bigger the effect. For the cleanliness studies a negative d means less severe judgments after feeling clean; for the disgust meta-analysis a positive d means harsher judgments after disgust."
    >
      <div className="flex flex-wrap gap-2">
        {STAGES.map((s, i) => (
          <Pill key={s.key} active={si === i} onClick={() => setSi(i)}>
            {s.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${st.label}. ${st.rows.map((r) => `${r.label}: d = ${r.d}${r.n ? `, ${r.n}` : ""}`).join("; ")}.`}
      >
        {[-1, -0.5, 0, 0.5].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={24} y2={H - 26} stroke={g === 0 ? "currentColor" : C.grid} strokeDasharray={g === 0 ? "4 3" : undefined} opacity={g === 0 ? 0.6 : 1} />
            <text x={x(g)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g === 0 ? "0 (no effect)" : g}
            </text>
          </g>
        ))}
        <text x={x(0)} y={16} textAnchor="middle" fontSize="10" fill={C.soft}>
          effect size d
        </text>
        {st.rows.map((r, i) => {
          const y = 40 + i * rowH;
          return (
            <g key={r.label}>
              <text x={PAD.l - 10} y={y + 4} textAnchor="end" fontSize="12" fill="currentColor">
                {r.label}
              </text>
              <line x1={x(0)} x2={x(r.d)} y1={y} y2={y} stroke={COL[r.kind]} strokeWidth="3" opacity="0.5" />
              <circle cx={x(r.d)} cy={y} r="7" fill={COL[r.kind]} />
              <text x={W - PAD.r + 8} y={y + 4} fontSize="11" fill={C.soft}>
                {r.d > 0 ? "+" : ""}
                {r.d.toFixed(2)}
                {r.n ? ` · ${r.n}` : ""}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm text-muted" aria-live="polite">
        {st.note}
      </p>
      <div className="mt-2 flex gap-3">
        <button
          type="button"
          disabled={si === STAGES.length - 1}
          onClick={() => setSi((v) => Math.min(STAGES.length - 1, v + 1))}
          className="rounded-lg border border-foreground px-4 py-2 text-sm disabled:opacity-40"
        >
          Next stage
        </button>
      </div>
    </Frame>
  );
}
