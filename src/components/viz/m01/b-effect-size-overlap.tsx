"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, phi, pct } from "../shared";

// Two normal curves whose means differ by d standard deviations. This is the mathematics of
// Cohen's d, not data from any study.
const PRESETS = [
  { d: 0.001, label: "d = 0.001 (Facebook study, negative words)" },
  { d: 0.02, label: "d = 0.02 (Facebook study, positive words)" },
  { d: 0.5, label: "d = 0.5, for comparison" },
  { d: 1, label: "d = 1, for comparison" },
];

const W = 640;
const H = 220;
const PAD = { l: 20, r: 20, t: 14, b: 30 };
const X0 = -4;
const X1 = 5;

const pdf = (x: number) => Math.exp(-(x * x) / 2) / Math.sqrt(2 * Math.PI);

export function EffectSizeOverlap() {
  const [d, setD] = useState(0.02);
  const x = (v: number) => PAD.l + ((v - X0) / (X1 - X0)) * (W - PAD.l - PAD.r);
  const y = (p: number) => PAD.t + (1 - p / 0.42) * (H - PAD.t - PAD.b);
  const curve = (shift: number) =>
    Array.from({ length: 181 }, (_, k) => {
      const v = X0 + (k / 180) * (X1 - X0);
      return `${x(v)},${y(pdf(v - shift))}`;
    }).join(" ");
  const sup = phi(d / Math.SQRT2);

  return (
    <Frame
      title="How big is a tiny effect?"
      caption="The mathematics of an effect size, not data. Cohen's d is the gap between two groups' averages measured in standard deviations. The percentage is the chance that a randomly chosen person from the shifted group scores higher than a randomly chosen person from the other group; 50% means no difference at all."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill key={p.d} active={d === p.d} onClick={() => setD(p.d)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider label="Effect size d" value={d} min={0} max={1.5} step={0.01} onChange={setD} format={(v) => (v < 0.01 && v > 0 ? v.toFixed(3) : v.toFixed(2))} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Two bell curves separated by d = ${d}. A random person from the shifted group outscores one from the other group ${pct(sup, 1)} of the time.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.soft} />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={curve(0)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" strokeDasharray={d < 0.05 ? "6 4" : undefined} points={curve(d)} />
        <text x={x(-2.6)} y={y(0.2)} fontSize="12" fill={C.a}>
          comparison group
        </text>
        <text x={x(d + 1.3)} y={y(0.2)} fontSize="12" fill={C.b}>
          shifted group
        </text>
      </svg>
      <p className="mt-2 text-sm">
        A random person from the shifted group scores higher <strong className="tabular-nums">{pct(sup, 1)}</strong> of the time.
      </p>
    </Frame>
  );
}
