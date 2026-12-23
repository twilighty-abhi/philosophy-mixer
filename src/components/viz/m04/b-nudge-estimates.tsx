"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Est = { label: string; d: number; lo?: number; hi?: number; note: string };

// Every figure here is taken from the published papers as summarised in the module's research brief.
const VIEWS: Record<string, { label: string; rows: Est[]; text: string }> = {
  published: {
    label: "1. As published",
    text: "Mertens and colleagues pooled 447 effect sizes from more than 200 studies (2,148,439 people). Their corrected average, d = 0.43, is a small-to-medium effect. It is not adjusted for publication bias.",
    rows: [
      { label: "Mertens et al., original paper", d: 0.45, lo: 0.39, hi: 0.52, note: "first published" },
      { label: "Mertens et al., after correction", d: 0.43, lo: 0.38, hi: 0.48, note: "four observations from a retracted paper removed, coding errors fixed" },
    ],
  },
  types: {
    label: "2. By type of nudge",
    text: "Changing the structure of the choice, especially defaults, had the largest average effects; giving information or assistance (such as reminders) had smaller ones. All of these are still unadjusted for publication bias.",
    rows: [
      { label: "Defaults", d: 0.62, lo: 0.52, hi: 0.73, note: "a kind of structure change" },
      { label: "Decision structure (all)", d: 0.54, note: "" },
      { label: "Information", d: 0.34, note: "" },
      { label: "Assistance (e.g. reminders)", d: 0.28, note: "" },
      { label: "Food choices (domain)", d: 0.65, lo: 0.47, hi: 0.83, note: "" },
    ],
  },
  adjusted: {
    label: "3. Adjusted for publication bias",
    text: "Once the estimates are adjusted for the missing unpublished studies, the average shrinks sharply. How far depends on the method: from Mertens' own moderate-bias estimate of 0.31 down to about zero.",
    rows: [
      { label: "Unadjusted (Mertens, corrected)", d: 0.43, lo: 0.38, hi: 0.48, note: "for comparison" },
      { label: "Mertens: if bias is moderate", d: 0.31, note: "their own sensitivity analysis" },
      { label: "Mertens: if bias is severe", d: 0.08, note: "their own sensitivity analysis" },
      { label: "Maier et al.: robust Bayesian", d: 0.04, lo: 0.0, hi: 0.14, note: "all estimates" },
      { label: "Maier et al.: most precise only", d: 0.11, lo: 0.0, hi: 0.24, note: "" },
      { label: "Szászi et al.: trim and fill", d: 0.08, note: "" },
      { label: "Szászi et al.: well-powered studies", d: 0.07, note: "weighted average" },
      { label: "Szászi et al.: Andrews-Kasy", d: -0.01, note: "" },
    ],
  },
};

const W = 640;
const ROW = 30;
const LABEL_W = 260;
const XMIN = -0.1;
const XMAX = 0.9;

export function NudgeEffectEstimates({ title = "How big is the average nudge effect?" }: { title?: string }) {
  const [view, setView] = useState<keyof typeof VIEWS>("published");
  const v = VIEWS[view];
  const H = v.rows.length * ROW + 44;
  const x = (d: number) => LABEL_W + ((d - XMIN) / (XMAX - XMIN)) * (W - LABEL_W - 16);

  return (
    <Frame
      title={title}
      caption="Real estimates from the papers, shown as Cohen's d, a standard measure of effect size (zero means no effect). Dots are averages; lines are 95% intervals where the paper reports one. Step through the three views in order."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(VIEWS) as (keyof typeof VIEWS)[]).map((k) => (
          <Pill key={k} active={view === k} onClick={() => setView(k)}>
            {VIEWS[k].label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`${v.label}. ${v.rows.map((r) => `${r.label}: d = ${r.d}${r.lo !== undefined ? ` (${r.lo} to ${r.hi})` : ""}`).join(". ")}.`}
      >
        {[0, 0.2, 0.4, 0.6, 0.8].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={8} y2={H - 30} stroke={g === 0 ? C.soft : C.grid} />
            <text x={x(g)} y={H - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        {v.rows.map((r, i) => {
          const cy = 22 + i * ROW;
          const colour = view === "adjusted" && i > 0 ? C.b : C.a;
          return (
            <g key={r.label}>
              <text x={0} y={cy + 4} fontSize="12" fill="currentColor">
                {r.label}
              </text>
              {r.lo !== undefined && r.hi !== undefined && <line x1={x(r.lo)} x2={x(r.hi)} y1={cy} y2={cy} stroke={colour} strokeWidth="2.5" />}
              <circle cx={x(r.d)} cy={cy} r="6" fill={colour} />
              <text x={x(r.d)} y={cy - 9} textAnchor="middle" fontSize="10.5" fill={colour}>
                {r.d.toFixed(2)}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm">{v.text}</p>
    </Frame>
  );
}
