"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Ratios (odds ratios, hazard ratios, relative risks) reported in the lesson's sources,
// drawn on a log scale. Intervals are shown only where the source gives them.
type Row = { label: string; sub: string; value: number; lo?: number; hi?: number; kind: string };

const ROWS: Row[] = [
  { label: "Stronger social relationships: survival", sub: "Holt-Lunstad 2010, 148 studies", value: 1.5, lo: 1.42, hi: 1.59, kind: "OR" },
  { label: "Social isolation: death", sub: "Holt-Lunstad 2015", value: 1.29, kind: "OR" },
  { label: "Loneliness: death", sub: "Holt-Lunstad 2015", value: 1.26, kind: "OR" },
  { label: "Living alone: death", sub: "Holt-Lunstad 2015", value: 1.32, kind: "OR" },
  { label: "Job strain: coronary heart disease", sub: "Kivimaki 2012, 13 cohorts", value: 1.23, lo: 1.1, hi: 1.37, kind: "HR" },
  { label: "High-strain job: coronary heart disease", sub: "Xu 2015, 14 cohorts", value: 1.26, kind: "RR" },
];

// Largest cohort in a 2026 cardiovascular review: 43% excess risk of heart attack,
// attenuated by about 84% after full adjustment. The adjusted value is computed from those two figures.
const RAW = 1.43;
const ADJ = 1 + 0.43 * (1 - 0.84);

const W = 640;
const ROW_H = 40;
const PAD = { l: 270, r: 24, t: 26, b: 34 };
const MIN = 0.9;
const MAX = 1.7;

export function HealthRiskRatios() {
  const [adjusted, setAdjusted] = useState(false);
  const rows: Row[] = [
    ...ROWS,
    {
      label: "Heart attack, largest cohort",
      sub: adjusted ? "after full adjustment (computed)" : "before full adjustment",
      value: adjusted ? ADJ : RAW,
      kind: "ratio",
    },
  ];
  const H = PAD.t + rows.length * ROW_H + PAD.b;
  const x = (v: number) => PAD.l + ((Math.log(v) - Math.log(MIN)) / (Math.log(MAX) - Math.log(MIN))) * (W - PAD.l - PAD.r);
  const ticks = [0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7];

  return (
    <Frame
      title="How big are the associations? Ratios from the studies in this lesson"
      caption="Real figures from observational studies; lines show 95% confidence intervals where the source gave them. A ratio of 1 means no association. Different rows use different measures (odds ratio, hazard ratio, relative risk) and different outcomes, so compare their rough size, not exact values. The adjusted heart-attack value is computed from the reported 43% excess risk and the reported attenuation of about 84%; after adjustment it was not statistically significant."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={!adjusted} onClick={() => setAdjusted(false)}>
          Largest heart-attack cohort: basic analysis
        </Pill>
        <Pill active={adjusted} onClick={() => setAdjusted(true)}>
          Same cohort: after full adjustment
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Ratios for social and work factors and health outcomes. ${rows.map((r) => `${r.label}, ${r.sub}: ${r.value.toFixed(2)}${r.lo ? ` (95% CI ${r.lo.toFixed(2)} to ${r.hi?.toFixed(2)})` : ""}`).join(". ")}.`}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t - 8} y2={H - PAD.b} stroke={t === 1 ? C.soft : C.grid} strokeDasharray={t === 1 ? "4 4" : undefined} />
            <text x={x(t)} y={H - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t.toFixed(1)}
            </text>
          </g>
        ))}
        <text x={x(1)} y={14} textAnchor="middle" fontSize="11" fill={C.soft}>
          no association
        </text>
        {rows.map((r, i) => {
          const cy = PAD.t + i * ROW_H + ROW_H / 2;
          const last = i === rows.length - 1;
          const colour = last ? C.b : C.a;
          return (
            <g key={r.label}>
              <text x={PAD.l - 10} y={cy - 2} textAnchor="end" fontSize="12" fill="currentColor">
                {r.label}
              </text>
              <text x={PAD.l - 10} y={cy + 12} textAnchor="end" fontSize="10" fill={C.soft}>
                {r.sub}
              </text>
              {r.lo !== undefined && r.hi !== undefined && <line x1={x(r.lo)} x2={x(r.hi)} y1={cy} y2={cy} stroke={colour} strokeWidth={2} />}
              <rect x={x(r.value) - 6} y={cy - 6} width={12} height={12} fill={colour} />
              <text x={x(r.value) + 10} y={cy - 8} fontSize="11" fill="currentColor">
                {last && adjusted ? `about ${r.value.toFixed(2)}` : r.value.toFixed(2)} {r.kind}
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}
