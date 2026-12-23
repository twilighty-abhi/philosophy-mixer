"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// Odds ratios reported in the w5-l2 brief (Varese 2012, Moore 2007, Di Forti 2019). Studies differ in
// design and outcome, so the rows are not directly comparable. The arithmetic panel is illustrative only.
type Row = { id: string; label: string; or: number; lo?: number; hi?: number; source: string; note: string };

const ROWS: Row[] = [
  {
    id: "ever",
    label: "Cannabis, ever used",
    or: 1.41,
    source: "Moore and colleagues 2007",
    note: "Meta-analysis of 35 longitudinal population studies. Pooled adjusted odds ratio for any psychotic outcome. No interval is shown because the brief does not give one.",
  },
  {
    id: "freq",
    label: "Cannabis, most frequent users",
    or: 2.09,
    source: "Moore and colleagues 2007",
    note: "Same meta-analysis. Risk rose with amount used, a dose-response pattern. Confounding could not be ruled out.",
  },
  {
    id: "adv",
    label: "Childhood adversity",
    or: 2.78,
    lo: 2.34,
    hi: 3.31,
    source: "Varese and colleagues 2012",
    note: "Meta-analysis of 36 studies (18 case-control, 10 prospective, 8 cross-sectional) covering abuse, neglect and bullying.",
  },
  {
    id: "daily",
    label: "Cannabis, daily use",
    or: 3.2,
    lo: 2.2,
    hi: 4.1,
    source: "Di Forti and colleagues 2019",
    note: "Case-control study at 11 sites: 901 people with a first psychotic episode and 1,237 controls, compared with never users.",
  },
  {
    id: "hp",
    label: "Cannabis, daily high-potency",
    or: 4.8,
    lo: 2.5,
    hi: 6.3,
    source: "Di Forti and colleagues 2019",
    note: "Same study. The wide interval means the true value could be well below or above 4.8. People at risk may also use more cannabis, so how much is causal is debated.",
  },
];

const W = 640;
const ROW_H = 38;
const PAD = { l: 210, r: 24, t: 14, b: 40 };
const H = PAD.t + ROWS.length * ROW_H + PAD.b;
const MIN = 0.8;
const MAX = 8;
const TICKS = [1, 2, 3, 4, 6, 8];

const x = (v: number) => PAD.l + ((Math.log(v) - Math.log(MIN)) / (Math.log(MAX) - Math.log(MIN))) * (W - PAD.l - PAD.r);

function applyOdds(p: number, or: number) {
  const odds = (p / (1 - p)) * or;
  return odds / (1 + odds);
}

export function PsychosisRiskOdds() {
  const [sel, setSel] = useState("adv");
  const [base, setBase] = useState(1);
  const row = ROWS.find((r) => r.id === sel) ?? ROWS[0];
  const after = applyOdds(base / 100, row.or) * 100;

  return (
    <Frame
      title="Risk factors for psychosis: how big are the odds ratios?"
      caption="Real figures from the studies in this lesson, plotted on a log scale. Lines show 95% intervals where the brief gives them. The studies used different designs and outcomes, so compare rows with care. The arithmetic panel is an illustration of what an odds ratio does, not a risk estimate for any person."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Odds ratios: ${ROWS.map((r) => `${r.label} ${r.or}${r.lo ? ` (interval ${r.lo} to ${r.hi})` : ""}`).join("; ")}. Selected: ${row.label}.`}
      >
        {TICKS.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} stroke={t === 1 ? C.soft : C.grid} strokeDasharray={t === 1 ? "4 4" : undefined} />
            <text x={x(t)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t}
            </text>
          </g>
        ))}
        <text x={x(1) + 4} y={H - 8} fontSize="11" fill={C.soft}>
          1 = no difference in odds
        </text>
        {ROWS.map((r, i) => {
          const cy = PAD.t + i * ROW_H + ROW_H / 2;
          const on = r.id === sel;
          const col = on ? C.b : C.a;
          return (
            <g key={r.id} onClick={() => setSel(r.id)} className="cursor-pointer">
              <rect x={0} y={cy - ROW_H / 2} width={W} height={ROW_H} fill={on ? C.grid : "transparent"} />
              <text x={PAD.l - 10} y={cy + 4} textAnchor="end" fontSize="12" fill="currentColor" fontWeight={on ? 700 : 400}>
                {r.label}
              </text>
              {r.lo && r.hi && <line x1={x(r.lo)} x2={x(r.hi)} y1={cy} y2={cy} stroke={col} strokeWidth="2.5" />}
              <circle cx={x(r.or)} cy={cy} r={on ? 7 : 5.5} fill={col} />
              <text x={x(r.hi ?? r.or) + 10} y={cy + 4} fontSize="11" fill={C.soft}>
                {r.or}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {ROWS.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={r.id === sel}
            onClick={() => setSel(r.id)}
            className={`rounded-full border px-3 py-1 text-xs ${r.id === sel ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        <strong>{row.label}</strong>: odds ratio {row.or}
        {row.lo ? ` (95% interval ${row.lo} to ${row.hi})` : ""}. {row.source}. <span className="text-muted">{row.note}</span>
      </p>
      <div className="mt-4 rounded-lg border border-line p-3">
        <p className="text-sm font-semibold">Illustrative arithmetic: relative versus absolute</p>
        <div className="mt-2">
          <Slider label="Starting risk (made up)" value={base} min={0.5} max={10} step={0.5} onChange={setBase} format={(v) => `${v}%`} />
        </div>
        <p className="mt-2 text-sm">
          If a group&apos;s risk started at <strong>{base}%</strong>, multiplying its odds by {row.or} would give about{" "}
          <strong className="tabular-nums">{after.toFixed(1)}%</strong>. A large ratio on a small starting risk is still a fairly small absolute
          risk, and most people with any one risk factor never develop psychosis.
        </p>
      </div>
    </Frame>
  );
}
