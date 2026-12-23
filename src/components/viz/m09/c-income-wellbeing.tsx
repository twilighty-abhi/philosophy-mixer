"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Schematic shapes of the income and wellbeing findings in the w7-l3 brief: Kahneman and Deaton (2010),
// Killingsworth (2021) and the Killingsworth, Kahneman and Mellers (2023) adversarial collaboration.
// The line shapes follow the papers' descriptions; heights are illustrative, not data.
type View = "kd2010" | "k2021" | "kkm2023";

const W = 640;
const H = 280;
const PAD = { l: 36, r: 120, t: 18, b: 40 };
const XMIN = Math.log(20000);
const XMAX = Math.log(500000);
const TICKS = [25000, 50000, 75000, 100000, 200000, 400000];

const fmt = (v: number) => `$${v / 1000}k`;
const x = (inc: number) => PAD.l + ((Math.log(inc) - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);

type Line = { label: string; col: string; f: (t: number) => number; dash?: string };

// t runs 0..1 across log income.
const T75 = (Math.log(75000) - XMIN) / (XMAX - XMIN);
const T100 = (Math.log(100000) - XMIN) / (XMAX - XMIN);

const VIEWS: Record<View, { label: string; lines: Line[]; text: string }> = {
  kd2010: {
    label: "Kahneman and Deaton 2010",
    lines: [
      { label: "Life evaluation", col: C.a, f: (t) => 0.3 + 0.55 * t },
      { label: "Emotional wellbeing", col: C.b, f: (t) => (t < T75 ? 0.25 + 0.35 * (t / T75) : 0.6) },
    ],
    text: "More than 450,000 Gallup responses. Life evaluation kept rising with log income, but day-to-day emotional wellbeing showed no further progress beyond about $75,000 a year. This is the source of the famous plateau.",
  },
  k2021: {
    label: "Killingsworth 2021",
    lines: [
      { label: "Experienced wellbeing", col: C.b, f: (t) => 0.18 + 0.55 * t },
      { label: "Life evaluation", col: C.a, f: (t) => 0.3 + 0.55 * t, dash: "6 5" },
    ],
    text: "1,725,994 in-the-moment reports from 33,391 employed US adults. Both experienced and evaluative wellbeing rose in a straight line with log income, with no plateau above $75,000.",
  },
  kkm2023: {
    label: "Joint reanalysis 2023",
    lines: [
      { label: "Happiest group", col: C.good, f: (t) => 0.55 + 0.12 * t + 0.28 * t * t },
      { label: "Happier people", col: C.a, f: (t) => 0.35 + 0.35 * t },
      { label: "Least happy 20%", col: C.bad, f: (t) => (t < T100 ? 0.08 + 0.25 * (t / T100) : 0.33) },
    ],
    text: "An adversarial collaboration. Happiness flattened only for the least happy group, about the unhappiest fifth, levelling off around $100,000. Among happier people it rose steadily with log income, and in the happiest group it even accelerated. The authors traced the conflict to how happiness was measured and to assuming everyone follows the same pattern.",
  },
};

export function IncomeWellbeingCurves() {
  const [view, setView] = useState<View>("kd2010");
  const v = VIEWS[view];
  const steps = Array.from({ length: 81 }, (_, i) => i / 80);
  const inc = (t: number) => Math.exp(XMIN + t * (XMAX - XMIN));

  return (
    <Frame
      title="Money and happiness: three studies, three pictures"
      caption="A schematic, not data. The shapes follow how each paper described its results; the heights of the lines are illustrative and the vertical scale has no units. Income is on a log scale, where each step to the right is a multiplication, not an addition."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(VIEWS) as View[]).map((k) => (
          <Pill key={k} active={view === k} onClick={() => setView(k)}>
            {VIEWS[k].label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${v.label}, schematic. ${v.lines.map((l) => l.label).join(", ")}. ${v.text}`}
      >
        {TICKS.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} stroke={t === 75000 ? C.soft : C.grid} strokeDasharray={t === 75000 ? "4 4" : undefined} />
            <text x={x(t)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {fmt(t)}
            </text>
          </g>
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        <text x={14} y={(H - PAD.b + PAD.t) / 2} fontSize="11" fill={C.soft} textAnchor="middle" transform={`rotate(-90 14 ${(H - PAD.b + PAD.t) / 2})`}>
          wellbeing (schematic)
        </text>
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          household income (log scale)
        </text>
        {v.lines.map((l) => (
          <g key={l.label}>
            <polyline fill="none" stroke={l.col} strokeWidth="3" strokeDasharray={l.dash} points={steps.map((t) => `${x(inc(t))},${y(l.f(t))}`).join(" ")} />
            <text x={W - PAD.r + 8} y={y(l.f(1)) + 4} fontSize="12" fill={l.col}>
              {l.label}
            </text>
          </g>
        ))}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {v.text}
      </p>
    </Frame>
  );
}
