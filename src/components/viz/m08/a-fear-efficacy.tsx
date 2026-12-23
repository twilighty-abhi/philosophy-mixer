"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// A two-by-two grid of fear level and efficacy. Example messages are invented. The findings
// shown for each cell come from Witte and Allen (2000) and Tannenbaum and colleagues (2015).

type Cell = { fear: "low" | "high"; eff: "low" | "high" };

const INFO: Record<string, { example: string; tag: string; witte: string }> = {
  "high-high": {
    example: "\"A house fire can trap a sleeping family. A working smoke alarm wakes you in time. Book a free fitting today: it takes ten minutes.\"",
    tag: "Most behaviour change",
    witte: "Strong fear combined with a strong efficacy message produced the greatest behaviour change.",
  },
  "high-low": {
    example: "\"House fires kill. By the time you wake up, it may be too late.\"",
    tag: "Most defensive",
    witte: "Strong fear with low efficacy produced the greatest defensive responses: people dismissed or avoided the message instead of acting.",
  },
  "low-high": {
    example: "\"Smoke alarms are handy. Book a free fitting today.\"",
    tag: "Less persuasive",
    witte: "Weak fear appeals were less persuasive than strong ones. The action is clear, but the threat barely registers.",
  },
  "low-low": {
    example: "\"Kitchens can get a bit smoky sometimes.\"",
    tag: "Less persuasive",
    witte: "Weak fear appeals were less persuasive than strong ones, and this message offers no action either.",
  },
};

const W = 640;
const H = 300;
const X0 = 120;
const Y0 = 20;
const CW = 250;
const CH = 120;

export function FearEfficacy() {
  const [cell, setCell] = useState<Cell>({ fear: "high", eff: "low" });
  const key = `${cell.fear}-${cell.eff}`;
  const info = INFO[key];

  const cells: Cell[] = [
    { fear: "high", eff: "low" },
    { fear: "high", eff: "high" },
    { fear: "low", eff: "low" },
    { fear: "low", eff: "high" },
  ];

  return (
    <Frame
      title="Fear and efficacy: when do scary messages work?"
      caption="Example messages are invented. Cell findings are from Witte and Allen (2000); the panel below adds the later, larger meta-analysis by Tannenbaum and colleagues (2015), which reads the evidence more optimistically."
    >
      <div className="flex flex-wrap gap-2 text-sm" role="group" aria-label="Choose a cell">
        {cells.map((c) => {
          const k = `${c.fear}-${c.eff}`;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={k === key}
              onClick={() => setCell(c)}
              className={`rounded-full border px-3 py-1 ${k === key ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
            >
              {c.fear === "high" ? "Strong" : "Weak"} fear, {c.eff} efficacy
            </button>
          );
        })}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Grid of fear level by efficacy. Selected: ${cell.fear === "high" ? "strong" : "weak"} fear with ${cell.eff} efficacy, which Witte and Allen linked to: ${info.tag.toLowerCase()}.`}
      >
        <text x={X0 + CW / 2} y={Y0 - 4} textAnchor="middle" fontSize="12" fill={C.soft}>
          Low efficacy (no clear, doable action)
        </text>
        <text x={X0 + CW * 1.5} y={Y0 - 4} textAnchor="middle" fontSize="12" fill={C.soft}>
          High efficacy (clear action you can do)
        </text>
        <text x={X0 - 12} y={Y0 + CH / 2 + 4} textAnchor="end" fontSize="12" fill={C.soft}>
          Strong fear
        </text>
        <text x={X0 - 12} y={Y0 + CH * 1.5 + 4} textAnchor="end" fontSize="12" fill={C.soft}>
          Weak fear
        </text>
        {cells.map((c) => {
          const k = `${c.fear}-${c.eff}`;
          const col = c.eff === "high" ? 1 : 0;
          const row = c.fear === "high" ? 0 : 1;
          const x = X0 + col * CW;
          const y = Y0 + 8 + row * CH;
          const sel = k === key;
          const tint = k === "high-high" ? C.good : k === "high-low" ? C.bad : C.soft;
          return (
            <g key={k} onClick={() => setCell(c)} style={{ cursor: "pointer" }}>
              <rect x={x + 4} y={y + 4} width={CW - 8} height={CH - 8} rx={10} fill={sel ? tint : "none"} fillOpacity={sel ? 0.18 : 0} stroke={sel ? tint : C.grid} strokeWidth={sel ? 3 : 1.5} />
              <text x={x + CW / 2} y={y + CH / 2 + 5} textAnchor="middle" fontSize="15" fontWeight={600} fill={sel ? "currentColor" : C.soft}>
                {INFO[k].tag}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="space-y-2 text-sm" aria-live="polite">
        <p className="rounded-lg border border-line p-3 italic">{info.example}</p>
        <p>
          <strong>Witte and Allen (2000).</strong> {info.witte}
        </p>
        <p>
          <strong>Tannenbaum and colleagues (2015).</strong> Across 248 samples and 27,372 people, fear appeals had a positive average effect (d = 0.29), larger with
          efficacy statements, high depicted susceptibility and severity, and one-time actions. The authors found no circumstances in which fear appeals backfired.
          {key === "high-low" && " So on this cell the two meta-analyses disagree: one finds defensive avoidance, the other finds no backfire."}
        </p>
      </div>
    </Frame>
  );
}
