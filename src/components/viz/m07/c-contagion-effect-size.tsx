"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, phi } from "../shared";

const W = 640;
const H = 230;
const PAD = { l: 16, r: 16, t: 16, b: 34 };
const XMIN = -3.5;
const XMAX = 4;

const pdf = (z: number) => Math.exp(-(z * z) / 2) / Math.sqrt(2 * Math.PI);

// Two normal curves separated by Cohen's d. The d values for the Facebook study come from
// lesson brief w7-l2 (Kramer, Guillory and Hancock 2014, read in the paper).
export function ContagionEffectSize() {
  const [d, setD] = useState(0.02);
  const x = (v: number) => PAD.l + ((v - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const y = (v: number) => H - PAD.b - (v / 0.42) * (H - PAD.t - PAD.b);
  const curve = (shift: number) => {
    const pts: string[] = [];
    for (let z = XMIN; z <= XMAX + 1e-9; z += 0.05) pts.push(`${x(z)},${y(pdf(z - shift))}`);
    return pts.join(" ");
  };
  const above = phi(d);
  const presets = [
    { label: "d = 0.001 (smallest Facebook effect)", v: 0.001 },
    { label: "d = 0.02 (largest Facebook effect)", v: 0.02 },
    { label: "d = 0.5, for contrast", v: 0.5 },
    { label: "d = 1, for contrast", v: 1 },
  ];

  return (
    <Frame
      title="How small is d = 0.02?"
      caption="Each curve shows how a measure, such as the share of emotional words in posts, is spread across people in one condition. Cohen's d is the gap between the two averages, measured in units of that spread. The curves are a standard statistical picture, not the study's data; the two Facebook values are from the paper."
    >
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <Pill key={p.label} active={Math.abs(d - p.v) < 1e-9} onClick={() => setD(p.v)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2">
        <Slider label="Effect size (Cohen's d)" value={d} min={0} max={1.5} step={0.01} onChange={setD} format={(v) => (v < 0.01 && v > 0 ? v.toFixed(3) : v.toFixed(2))} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Two bell curves separated by d = ${d}. ${(above * 100).toFixed(1)}% of the shifted group score above the other group's average, where 50% would mean no difference.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={curve(0)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" strokeDasharray={d < 0.05 ? "6 5" : undefined} points={curve(d)} />
        <line x1={x(0)} x2={x(0)} y1={y(pdf(0))} y2={H - PAD.b} stroke={C.a} strokeDasharray="3 3" />
        <line x1={x(d)} x2={x(d)} y1={y(pdf(0))} y2={H - PAD.b} stroke={C.b} strokeDasharray="3 3" />
        <text x={x(XMIN) + 4} y={H - 12} fontSize="11" fill={C.soft}>
          fewer emotional words
        </text>
        <text x={x(XMAX) - 4} y={H - 12} textAnchor="end" fontSize="11" fill={C.soft}>
          more emotional words
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span>
          <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.a }} />
          One condition
        </span>
        <span>
          <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.b }} />
          Other condition, shifted by d
        </span>
      </div>
      <p className="mt-2 text-sm">
        Share of the shifted group above the other group&apos;s average: <strong className="tabular-nums">{(above * 100).toFixed(1)}%</strong>
        <span className="text-muted"> (50% means no difference at all)</span>
      </p>
    </Frame>
  );
}
