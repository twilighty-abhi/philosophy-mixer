"use client";

import { useState } from "react";
import { C, Frame, Slider, phi } from "../shared";

// Illustrative model, not fitted to data. Two normal curves of reading skill: group A
// (standard, mean 0, spread 1) and group B (mean shifted by `gap`, spread multiplied by
// `spread`). We compare how many of each fall below a low cut-off and above a high one.
// The idea follows Arnett and colleagues (2017), who found that boys' over-representation
// among poor readers was accounted for by differences in average and spread; the numbers
// here are made up.

const W = 640;
const H = 250;
const PAD = { l: 14, r: 14, t: 14, b: 30 };
const LO = -4;
const HI = 4;

const pdf = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

export function ReadingTails() {
  const [gap, setGap] = useState(0.1);
  const [spread, setSpread] = useState(1.1);
  const [cut, setCut] = useState(1.5);

  const mB = -gap;
  const lowA = phi(-cut);
  const lowB = phi((-cut - mB) / spread);
  const highA = 1 - phi(cut);
  const highB = 1 - phi((cut - mB) / spread);
  const lowRatio = lowB / lowA;
  const highRatio = highB / highA;

  const x = (v: number) => PAD.l + ((v - LO) / (HI - LO)) * (W - PAD.l - PAD.r);
  const ymax = 0.42;
  const y = (d: number) => PAD.t + (1 - d / ymax) * (H - PAD.t - PAD.b);
  const curve = (m: number, s: number) =>
    Array.from({ length: 161 }, (_, i) => {
      const v = LO + (i / 160) * (HI - LO);
      return `${x(v)},${y(pdf(v, m, s))}`;
    }).join(" ");
  const tailArea = (m: number, s: number, from: number, to: number) => {
    const pts = Array.from({ length: 41 }, (_, i) => {
      const v = from + (i / 40) * (to - from);
      return `${x(v)},${y(pdf(v, m, s))}`;
    });
    return `M ${x(from)},${y(0)} L ${pts.join(" L ")} L ${x(to)},${y(0)} Z`;
  };

  return (
    <Frame
      title="Try it: why small differences matter most in the tails"
      caption="An illustrative model with made-up numbers, not data from the study. Reading skill is drawn as two bell curves. When one group's average is a little lower and its spread a little wider, it is over-represented among the weakest readers, while the two groups can come out roughly even among the strongest. Arnett and colleagues (2017) found that pattern for boys and girls: over-representation in the low tail, no sex difference in the high tail."
    >
      <div className="grid gap-2">
        <Slider label="Group B average lower by" value={gap} min={0} max={0.3} step={0.01} onChange={setGap} format={(v) => `${v.toFixed(2)} SD`} />
        <Slider label="Group B spread wider by" value={spread} min={1} max={1.3} step={0.01} onChange={setSpread} format={(v) => `x${v.toFixed(2)}`} />
        <Slider label="Cut-off distance from average" value={cut} min={1} max={2.5} step={0.1} onChange={setCut} format={(v) => `${v.toFixed(1)} SD`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Two bell curves of reading skill. Below the low cut-off, group B outnumbers group A by ${lowRatio.toFixed(2)} to 1. Above the high cut-off, the ratio is ${highRatio.toFixed(2)} to 1.`}
      >
        <path d={tailArea(mB, spread, LO, -cut)} fill={C.b} opacity="0.25" />
        <path d={tailArea(0, 1, LO, -cut)} fill={C.a} opacity="0.25" />
        <path d={tailArea(mB, spread, cut, HI)} fill={C.b} opacity="0.25" />
        <path d={tailArea(0, 1, cut, HI)} fill={C.a} opacity="0.25" />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={curve(0, 1)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" strokeDasharray="6 4" points={curve(mB, spread)} />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.soft} />
        {[-cut, cut].map((c) => (
          <line key={c} x1={x(c)} x2={x(c)} y1={PAD.t} y2={y(0)} stroke="currentColor" strokeDasharray="3 3" />
        ))}
        <text x={x(-cut) - 6} y={PAD.t + 12} textAnchor="end" fontSize="12" fill="currentColor">
          weakest readers
        </text>
        <text x={x(cut) + 6} y={PAD.t + 12} fontSize="12" fill="currentColor">
          strongest readers
        </text>
        <text x={x(0)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
          reading skill (average in the middle)
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.a }} /> Group A
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.b }} /> Group B
        </span>
      </div>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        <p>
          Among the weakest readers, B to A: <strong className="tabular-nums">{lowRatio.toFixed(2)} to 1</strong>
        </p>
        <p>
          Among the strongest readers, B to A: <strong className="tabular-nums">{highRatio.toFixed(2)} to 1</strong>
        </p>
      </div>
    </Frame>
  );
}
