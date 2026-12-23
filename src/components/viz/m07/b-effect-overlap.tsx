"use client";

import { useState } from "react";
import { C, Frame, Pill, phi } from "../shared";

// Two normal curves shifted by a standardised effect size d. The curves are idealised;
// only the d values passed in come from studies.
type Preset = { label: string; d: number; note?: string };

const DEFAULT_PRESETS: Preset[] = [
  { label: "Pooled effect, 0.39", d: 0.39, note: "Paluck, Green and Green (2019), 27 randomised contact studies" },
  { label: "Low end of the 95% interval, 0.23", d: 0.23, note: "The smallest effect the interval allows" },
  { label: "High end of the 95% interval, 0.55", d: 0.55, note: "The largest effect the interval allows" },
];

const W = 640;
const H = 230;
const PAD = { l: 16, r: 16, t: 16, b: 36 };
const LIM = 3.6;

export function PrejudiceEffectOverlap({
  title = "What does a 0.39 standard deviation shift look like?",
  caption = "Idealised bell curves, not real survey data: the shift between them is set to the pooled effect and its 95% confidence interval from Paluck, Green and Green (2019). The percentages assume both groups' scores are normally spread with the same width.",
  aLabel = "Comparison group",
  bLabel = "Contact group",
  xLabel = "less prejudice →",
  presets = DEFAULT_PRESETS,
}: {
  title?: string;
  caption?: string;
  aLabel?: string;
  bLabel?: string;
  xLabel?: string;
  presets?: Preset[];
}) {
  const [i, setI] = useState(0);
  const p = presets[i] ?? presets[0];
  const d = p.d;
  const x = (v: number) => PAD.l + ((v + LIM) / (2 * LIM)) * (W - PAD.l - PAD.r);
  const peak = 1 / Math.sqrt(2 * Math.PI);
  const y = (v: number) => H - PAD.b - (v / peak) * (H - PAD.t - PAD.b);
  const curve = (mu: number) => {
    const pts: string[] = [];
    for (let v = -LIM; v <= LIM + 1e-9; v += 0.05) pts.push(`${x(v)},${y(Math.exp(-((v - mu) ** 2) / 2) * peak)}`);
    return pts.join(" ");
  };
  const muA = -d / 2;
  const muB = d / 2;
  const overlap = 2 * phi(-Math.abs(d) / 2);
  const superiority = phi(d / Math.SQRT2);
  const aboveMean = phi(d);
  return (
    <Frame title={title} caption={caption}>
      <div className="flex flex-wrap gap-2">
        {presets.map((q, k) => (
          <Pill key={q.label} active={k === i} onClick={() => setI(k)}>
            {q.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          {aLabel}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          {bLabel}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Two bell curves shifted by ${d} standard deviations. They overlap by ${Math.round(overlap * 100)}%. A random person from the ${bLabel.toLowerCase()} scores better than a random person from the ${aLabel.toLowerCase()} ${Math.round(superiority * 100)}% of the time.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        <polyline points={curve(muA)} fill={C.b} fillOpacity={0.18} stroke={C.b} strokeWidth={2} />
        <polyline points={curve(muB)} fill={C.a} fillOpacity={0.18} stroke={C.a} strokeWidth={2} />
        <line x1={x(muA)} x2={x(muA)} y1={y(peak)} y2={H - PAD.b} stroke={C.b} strokeDasharray="4 4" />
        <line x1={x(muB)} x2={x(muB)} y1={y(peak)} y2={H - PAD.b} stroke={C.a} strokeDasharray="4 4" />
        <text x={W - PAD.r} y={H - 10} textAnchor="end" fontSize="12" fill={C.soft}>
          {xLabel}
        </text>
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-3">
        <p>
          Overlap: <strong className="tabular-nums">{Math.round(overlap * 100)}%</strong>
        </p>
        <p>
          Random pair, {bLabel.toLowerCase()} ahead: <strong className="tabular-nums">{Math.round(superiority * 100)}%</strong>
          <span className="text-muted"> (50% = no effect)</span>
        </p>
        <p>
          {bLabel} above the other group&apos;s average: <strong className="tabular-nums">{Math.round(aboveMean * 100)}%</strong>
        </p>
      </div>
      {p.note && <p className="mt-1 text-xs text-muted">{p.note}</p>}
    </Frame>
  );
}
