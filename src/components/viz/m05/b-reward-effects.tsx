"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Effect sizes (d) from the abstract of Deci, Koestner and Ryan (1999), 128 studies.
// null means the abstract gives no figure for that combination.
const ROWS: { label: string; detail: string; free: number | null; interest: number | null }[] = [
  { label: "Engagement-contingent", detail: "a reward just for doing the task", free: -0.4, interest: -0.15 },
  { label: "Completion-contingent", detail: "a reward for finishing it", free: -0.36, interest: -0.17 },
  { label: "Performance-contingent", detail: "a reward for doing it well", free: -0.28, interest: null },
  { label: "Positive feedback", detail: "verbal praise", free: 0.33, interest: 0.31 },
];

type Measure = "free" | "interest";
const MEASURES: Record<Measure, string> = {
  free: "Free-choice behaviour",
  interest: "Self-reported interest",
};

export function RewardEffects() {
  const [m, setM] = useState<Measure>("free");
  const W = 640;
  const rowH = 52;
  const top = 24;
  const H = top + ROWS.length * rowH + 30;
  const L = 250;
  const R = W - 20;
  const zero = (L + R) / 2;
  const scale = (R - L) / 2 / 0.5;
  const xd = (d: number) => zero + d * scale;

  const summary = ROWS.map((r) => `${r.label}: ${r[m] === null ? "no figure given" : `d = ${r[m]!.toFixed(2)}`}`).join(". ");

  return (
    <Frame
      title="How rewards changed intrinsic motivation (Deci, Koestner and Ryan 1999, 128 studies)"
      caption="Real effect sizes from the meta-analysis abstract. Negative values mean the reward lowered later intrinsic motivation compared with no reward; positive values mean it raised it. 'Free-choice behaviour' is how much people chose to keep doing the task when they were free to stop. Expected, tangible rewards undermined it; praise did the opposite."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(MEASURES) as Measure[]).map((k) => (
          <Pill key={k} active={m === k} onClick={() => setM(k)}>
            {MEASURES[k]}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`${MEASURES[m]}. ${summary}.`}>
        {[-0.5, -0.25, 0, 0.25, 0.5].map((g) => (
          <g key={g}>
            <line x1={xd(g)} x2={xd(g)} y1={top - 6} y2={H - 26} stroke={g === 0 ? "currentColor" : C.grid} strokeWidth={g === 0 ? 1.5 : 1} />
            <text x={xd(g)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g > 0 ? `+${g}` : g}
            </text>
          </g>
        ))}
        <text x={xd(-0.25)} y={top - 10} textAnchor="middle" fontSize="11" fill={C.bad}>
          ← lowered motivation
        </text>
        <text x={xd(0.25)} y={top - 10} textAnchor="middle" fontSize="11" fill={C.good}>
          raised motivation →
        </text>
        {ROWS.map((r, i) => {
          const y = top + i * rowH + 8;
          const v = r[m];
          return (
            <g key={r.label}>
              <text x={L - 10} y={y + 14} textAnchor="end" fontSize="13" fill="currentColor">
                {r.label}
              </text>
              <text x={L - 10} y={y + 30} textAnchor="end" fontSize="11" fill={C.soft}>
                {r.detail}
              </text>
              {v === null ? (
                <text x={zero + 8} y={y + 22} fontSize="12" fill={C.soft}>
                  no figure in the abstract
                </text>
              ) : (
                <g>
                  <rect
                    x={Math.min(zero, xd(v))}
                    y={y + 4}
                    width={Math.abs(xd(v) - zero)}
                    height={26}
                    rx={3}
                    fill={v < 0 ? C.bad : C.good}
                    style={{ transition: "all 400ms ease" }}
                  />
                  <text x={v < 0 ? xd(v) - 6 : xd(v) + 6} y={y + 22} textAnchor={v < 0 ? "end" : "start"} fontSize="12" fill="currentColor">
                    {v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2)}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        {m === "free"
          ? "On free-choice behaviour, all three kinds of tangible reward lowered later motivation, and praise raised it."
          : "On what people said about their interest, the drops from rewards were smaller, while praise still raised it."}
      </p>
    </Frame>
  );
}
