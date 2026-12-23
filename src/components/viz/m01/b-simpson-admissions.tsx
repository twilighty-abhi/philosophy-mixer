"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, pct } from "../shared";

// Invented numbers that reproduce the shape of the pattern Bickel and colleagues described.
// Two departments: one easy to enter, one hard. 1,000 men and 1,000 women apply in total.
const RATES = {
  easy: { men: 0.62, women: 0.68 },
  hard: { men: 0.2, women: 0.24 },
};
const MEN_HARD = 0.2; // share of men who apply to the hard department

const W = 640;
const H = 230;
const PAD = { l: 44, r: 12, t: 14, b: 40 };

export function SimpsonAdmissions() {
  const [view, setView] = useState<"pooled" | "split">("pooled");
  const [womenHard, setWomenHard] = useState(0.8);

  const pooled = {
    men: (1 - MEN_HARD) * RATES.easy.men + MEN_HARD * RATES.hard.men,
    women: (1 - womenHard) * RATES.easy.women + womenHard * RATES.hard.women,
  };
  const groups =
    view === "pooled"
      ? [{ label: "All applicants", men: pooled.men, women: pooled.women }]
      : [
          { label: `Easy: ${Math.round((1 - MEN_HARD) * 1000)} men, ${Math.round((1 - womenHard) * 1000)} women apply`, ...RATES.easy },
          { label: `Hard: ${Math.round(MEN_HARD * 1000)} men, ${Math.round(womenHard * 1000)} women apply`, ...RATES.hard },
        ];

  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const gw = (W - PAD.l - PAD.r) / groups.length;
  const bw = 64;
  const summary = groups.map((g) => `${g.label}: men ${pct(g.men)}, women ${pct(g.women)}`).join(". ");

  return (
    <Frame
      title="Simpson's paradox: the same admissions, grouped two ways"
      caption="Invented numbers, not the Berkeley data. They copy the shape of the pattern: within each department women are admitted at a slightly higher rate, yet pooled together women look disadvantaged, because more of them apply to the department that rejects most people. Slide the share of women applying to the hard department down to 20%, the same as men, and the pooled gap reverses."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "pooled"} onClick={() => setView("pooled")}>
          Pooled
        </Pill>
        <Pill active={view === "split"} onClick={() => setView("split")}>
          By department
        </Pill>
      </div>
      <div className="mt-3">
        <Slider label="Women applying to the hard department" value={womenHard} min={0.1} max={0.9} step={0.05} onChange={setWomenHard} format={(v) => pct(v)} />
        <p className="mt-1 text-sm text-muted">Men applying to the hard department: fixed at {pct(MEN_HARD)}.</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Men admitted
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Women admitted
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={`${view === "pooled" ? "Pooled" : "By department"}. ${summary}.`}>
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {pct(t)}
            </text>
          </g>
        ))}
        {groups.map((g, i) => {
          const cx = PAD.l + gw * i + gw / 2;
          return (
            <g key={g.label}>
              {[
                { v: g.men, c: C.a },
                { v: g.women, c: C.b },
              ].map((b, j) => {
                const x0 = cx - bw + j * bw + 4;
                return (
                  <g key={j}>
                    <rect x={x0} y={y(b.v)} width={bw - 8} height={H - PAD.b - y(b.v)} rx={3} fill={b.c} />
                    <text x={x0 + (bw - 8) / 2} y={y(b.v) - 5} textAnchor="middle" fontSize="12" fill="currentColor">
                      {pct(b.v)}
                    </text>
                  </g>
                );
              })}
              <text x={cx} y={H - 16} textAnchor="middle" fontSize="11" fill="currentColor">
                {g.label}
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}
