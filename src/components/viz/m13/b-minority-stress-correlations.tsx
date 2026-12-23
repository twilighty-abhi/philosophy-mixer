"use client";

import { C, Frame } from "../shared";

// Pooled correlations (r) reported in two meta-analyses of transgender and gender-diverse samples.
const ROWS = [
  { label: "Rejection and post-traumatic stress symptoms", r: 0.39, src: "Kassing and colleagues 2026" },
  { label: "Violence and post-traumatic stress symptoms", r: 0.36, src: "Kassing and colleagues 2026" },
  { label: "Discrimination and post-traumatic stress symptoms", r: 0.25, src: "Kassing and colleagues 2026" },
  { label: "Distal stress and drug use frequency", r: 0.16, src: "Pellicane and colleagues 2025" },
  { label: "Distal stress and alcohol use frequency", r: 0.13, src: "Pellicane and colleagues 2025" },
];

const W = 640;
const ROW_H = 44;
const PAD = { l: 300, r: 40, t: 24, b: 28 };
const MAX = 0.5;

export function MinorityStressCorrelations() {
  const H = PAD.t + ROWS.length * ROW_H + PAD.b;
  const x = (v: number) => PAD.l + (v / MAX) * (W - PAD.l - PAD.r);
  return (
    <Frame
      title="Gender minority stressors and health: pooled correlations"
      caption="Real pooled correlations (r) from two meta-analyses: Kassing and colleagues (2026), 13 sources from 10 samples, and Pellicane and colleagues (2025), 36 studies with 76 effect sizes. Most studies measured stress and symptoms at the same time, so these show how strongly the two go together, not that one causes the other. An r of 0 means no relationship and 1 a perfect one."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Bar chart of pooled correlations. ${ROWS.map((r) => `${r.label}: r = ${r.r.toFixed(2)}`).join(". ")}.`}
      >
        {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t - 6} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(g)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        <text x={W - PAD.r} y={12} textAnchor="end" fontSize="11" fill={C.soft}>
          correlation (r)
        </text>
        {ROWS.map((row, i) => {
          const yTop = PAD.t + i * ROW_H;
          const colour = row.src.startsWith("Kassing") ? C.a : C.b;
          return (
            <g key={row.label}>
              <text x={PAD.l - 10} y={yTop + 16} textAnchor="end" fontSize="12" fill="currentColor">
                {row.label}
              </text>
              <text x={PAD.l - 10} y={yTop + 31} textAnchor="end" fontSize="10" fill={C.soft}>
                {row.src}
              </text>
              <rect x={x(0)} y={yTop + 6} width={x(row.r) - x(0)} height={24} rx={3} fill={colour} />
              <text x={x(row.r) + 6} y={yTop + 23} fontSize="12" fill="currentColor">
                {row.r.toFixed(2)}
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}
