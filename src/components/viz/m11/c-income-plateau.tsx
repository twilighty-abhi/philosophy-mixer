"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

const W = 600;
const H = 260;
const PAD = { l: 50, r: 120, t: 16, b: 40 };

// Schematic shapes only, drawn to show the claims in the abstracts of
// Kahneman and Deaton (2010) and Killingsworth, Kahneman and Mellers (2023).
// x runs from 0 to 1 on a log-income scale; the tick at 0.6 marks about $75,000.
const KINK = 0.6;
const lines: Record<string, { label: string; colour: string; f: (x: number) => number }[]> = {
  y2010: [{ label: "Average", colour: C.a, f: (x) => 0.25 + 0.55 * Math.min(x, KINK) / KINK }],
  y2023: [
    { label: "Happiest people", colour: C.good, f: (x) => 0.45 + 0.3 * x + 0.22 * Math.max(0, x - KINK) / (1 - KINK) },
    { label: "Middle", colour: C.a, f: (x) => 0.3 + 0.4 * x },
    { label: "Least happy", colour: C.bad, f: (x) => 0.08 + 0.3 * Math.min(x, KINK) / KINK },
  ],
};

export function IncomePlateau() {
  const [view, setView] = useState<"y2010" | "y2023">("y2010");
  const x = (v: number) => PAD.l + v * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const xs = Array.from({ length: 51 }, (_, i) => i / 50);
  const set = lines[view];

  return (
    <Frame
      title="Does happiness stop rising with income?"
      caption="A schematic of the shapes the two papers describe in their abstracts, not their data; where the lines bend is illustrative. The 2023 authors say the 2010 study overstated the plateau because of a ceiling effect in its measures. Their reanalysis split people by how happy they were."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "y2010"} onClick={() => setView("y2010")}>
          2010 reading (Kahneman and Deaton)
        </Pill>
        <Pill active={view === "y2023"} onClick={() => setView("y2023")}>
          2023 reading (Killingsworth, Kahneman and Mellers)
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          view === "y2010"
            ? "Schematic: average emotional wellbeing rises with log income, then goes flat at about 75,000 dollars a year."
            : "Schematic: for the least happy, wellbeing rises then flattens; for the middle group it keeps rising; for the happiest it rises faster at higher incomes."
        }
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.soft} />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke={C.soft} />
        <line x1={x(KINK)} x2={x(KINK)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} strokeDasharray="4 4" />
        <text x={x(KINK)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
          about $75,000
        </text>
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          household income (log scale)
        </text>
        <text x={14} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 14 ${(PAD.t + H - PAD.b) / 2})`}>
          emotional wellbeing
        </text>
        {set.map((l) => (
          <g key={l.label}>
            <polyline fill="none" stroke={l.colour} strokeWidth={3} points={xs.map((v) => `${x(v)},${y(l.f(v))}`).join(" ")} />
            <text x={x(1) + 8} y={y(l.f(1)) + 4} fontSize="12" fill={l.colour}>
              {l.label}
            </text>
          </g>
        ))}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {view === "y2010"
          ? "More than 450,000 survey responses: life evaluation kept rising with income, but day-to-day emotional wellbeing showed no further progress beyond about $75,000."
          : "The flattening appears only for the least happy group. For happier people wellbeing keeps rising with log income, and it speeds up for the happiest."}
      </p>
    </Frame>
  );
}
