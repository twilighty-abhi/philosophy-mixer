"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Row = { label: string; d: number; lo?: number; hi?: number; colour: string; note?: string };

// All values are from the research brief for this lesson.
const VIEWS: Record<string, { title: string; unit: string; max: number; rows: Row[]; text: string }> = {
  type: {
    title: "Mertens and colleagues (2022, corrected): average effect by nudge type",
    unit: "d",
    max: 0.8,
    rows: [
      { label: "All nudges", d: 0.43, lo: 0.38, hi: 0.48, colour: C.a },
      { label: "Defaults", d: 0.62, colour: C.b },
      { label: "Decision structure", d: 0.54, colour: C.b },
      { label: "Social reference", d: 0.36, colour: C.b },
      { label: "Decision information", d: 0.34, colour: C.b },
      { label: "Decision assistance", d: 0.28, colour: C.b },
      { label: "Commitment", d: 0.23, colour: C.b },
    ],
    text: "Before any correction for publication bias. 447 effect sizes from about 2.15 million participants. Changing the structure of a choice, above all the default, beat giving information or reminders.",
  },
  bias: {
    title: "The same average, before and after adjusting for publication bias",
    unit: "d",
    max: 0.8,
    rows: [
      { label: "Mertens, as published", d: 0.45, lo: 0.39, hi: 0.52, colour: C.soft, note: "pre-correction" },
      { label: "Mertens, corrected", d: 0.43, lo: 0.38, hi: 0.48, colour: C.a },
      { label: "Szaszi: moderate bias", d: 0.31, colour: C.b },
      { label: "Szaszi: severe bias", d: 0.08, colour: C.b },
      { label: "Maier: bias-adjusted", d: 0, colour: C.bad, note: "no evidence for an average effect" },
    ],
    text: "Mertens's 0.45 became 0.43 after a published correction removed a retracted paper and fixed coding errors. Bias adjustments shrink it further, by how much depends on how severe you assume the bias is. Maier and colleagues gave no single number: their adjusted analysis found no evidence of an average effect, while noting that some nudges may still work.",
  },
  scale: {
    title: "Published papers against government nudge units (DellaVigna and Linos 2022)",
    unit: "points",
    max: 10,
    rows: [
      { label: "Academic papers", d: 8.7, colour: C.b },
      { label: "Nudge-unit trials", d: 1.4, colour: C.a },
    ],
    text: "Average increase in take-up, in percentage points. The nudge-unit figure comes from 126 randomised trials covering 23 million people. Selective publication together with low statistical power explained about 70% of the gap.",
  },
};

const W = 640;
const L = 190;
const ROW = 30;

export function NudgeEffectShrinkage() {
  const [key, setKey] = useState("type");
  const v = VIEWS[key];
  const H = v.rows.length * ROW + 34;
  const x = (d: number) => L + (d / v.max) * (W - L - 120);
  const ticks = v.unit === "d" ? [0, 0.2, 0.4, 0.6, 0.8] : [0, 2, 4, 6, 8, 10];
  const fmt = (d: number) => (v.unit === "d" ? d.toFixed(2) : `${d}`);

  return (
    <Frame
      title="How big are nudge effects?"
      caption="Real figures from the meta-analyses and trials described in this lesson. d is a standardised effect size: the difference between groups measured in units of how much people vary. The third view uses percentage points instead, so it cannot be compared directly with the first two."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={key === "type"} onClick={() => setKey("type")}>
          By nudge type
        </Pill>
        <Pill active={key === "bias"} onClick={() => setKey("bias")}>
          After bias correction
        </Pill>
        <Pill active={key === "scale"} onClick={() => setKey("scale")}>
          Papers against real-world units
        </Pill>
      </div>
      <p className="mt-3 text-sm font-semibold">{v.title}</p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`${v.title}. ${v.rows.map((r) => `${r.label}: ${r.note ?? fmt(r.d)}${r.lo !== undefined ? ` (95% interval ${fmt(r.lo)} to ${fmt(r.hi ?? 0)})` : ""}`).join("; ")}.`}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={0} y2={H - 22} stroke={C.grid} />
            <text x={x(t)} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
              {v.unit === "d" ? t.toFixed(1) : t}
            </text>
          </g>
        ))}
        {v.rows.map((r, i) => {
          const y = 8 + i * ROW;
          return (
            <g key={r.label}>
              <text x={L - 10} y={y + 14} textAnchor="end" fontSize="12" fill="currentColor">
                {r.label}
              </text>
              {r.d > 0 && <rect x={x(0)} y={y + 2} width={x(r.d) - x(0)} height={18} rx="3" fill={r.colour} />}
              {r.d === 0 && <circle cx={x(0)} cy={y + 11} r="5" fill={r.colour} />}
              {r.lo !== undefined && r.hi !== undefined && (
                <g stroke="currentColor" strokeWidth="1.5">
                  <line x1={x(r.lo)} x2={x(r.hi)} y1={y + 11} y2={y + 11} />
                  <line x1={x(r.lo)} x2={x(r.lo)} y1={y + 6} y2={y + 16} />
                  <line x1={x(r.hi)} x2={x(r.hi)} y1={y + 6} y2={y + 16} />
                </g>
              )}
              <text x={Math.max(x(r.d), r.hi !== undefined ? x(r.hi) : 0) + 8} y={y + 15} fontSize="12" fill="currentColor">
                {r.note && r.d === 0 ? r.note : fmt(r.d)}
                {r.note && r.d !== 0 ? ` (${r.note})` : ""}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm">{v.text}</p>
    </Frame>
  );
}
