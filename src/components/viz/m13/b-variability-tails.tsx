"use client";

import { useState } from "react";
import { C, Frame, Slider, phi } from "../shared";

// Illustrative model: two normal curves with the SAME average but different spread.
// No variance ratio here comes from a study; the point is the logic of tails.
const W = 640;
const H = 230;
const PAD = { l: 16, r: 16, t: 16, b: 36 };
const LIM = 4;

export function VariabilityTailsModel() {
  const [ratio, setRatio] = useState(1.15);
  const [cut, setCut] = useState(2);

  const x = (v: number) => PAD.l + ((v + LIM) / (2 * LIM)) * (W - PAD.l - PAD.r);
  const peak = 1 / Math.sqrt(2 * Math.PI);
  const y = (v: number) => H - PAD.b - (v / peak) * (H - PAD.t - PAD.b);
  const curve = (sd: number) => {
    const pts: string[] = [];
    for (let v = -LIM; v <= LIM + 1e-9; v += 0.05) pts.push(`${x(v).toFixed(1)},${y((Math.exp(-((v / sd) ** 2) / 2) * peak) / sd).toFixed(1)}`);
    return pts.join(" ");
  };

  // Share of each group beyond the cut-off, measured in units of the less variable group's spread.
  const narrowTail = 1 - phi(cut);
  const wideTail = 1 - phi(cut / ratio);
  const tailRatio = wideTail / narrowTail;

  return (
    <Frame
      title="Same average, different spread: what happens in the tails?"
      caption="An illustrative model, not real data, and not set to any measured difference between men and women. It shows only the logic: when one group is more spread out, it has more people at both extremes, and the imbalance grows the further out you look, even though the averages are identical."
    >
      <div className="grid gap-2">
        <Slider label="Spread of group A vs group B" value={ratio} min={1} max={1.4} step={0.01} onChange={setRatio} format={(v) => `${v.toFixed(2)}×`} />
        <Slider label="How far out to look" value={cut} min={0.5} max={3} step={0.1} onChange={setCut} format={(v) => `${v.toFixed(1)} SD`} />
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Group A (more spread out)
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Group B
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Two bell curves with the same average. Group A is ${ratio.toFixed(2)} times as spread out. Beyond ${cut.toFixed(1)} standard deviations from the average, at either end, there are ${tailRatio.toFixed(2)} people from group A for every one from group B.`}
      >
        <rect x={x(cut)} y={PAD.t} width={x(LIM) - x(cut)} height={H - PAD.b - PAD.t} fill={C.grid} />
        <rect x={x(-LIM)} y={PAD.t} width={x(-cut) - x(-LIM)} height={H - PAD.b - PAD.t} fill={C.grid} />
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        <polyline points={curve(1)} fill={C.b} fillOpacity={0.15} stroke={C.b} strokeWidth={2} />
        <polyline points={curve(ratio)} fill={C.a} fillOpacity={0.15} stroke={C.a} strokeWidth={2} />
        <line x1={x(0)} x2={x(0)} y1={PAD.t} y2={H - PAD.b} stroke={C.soft} strokeDasharray="4 4" />
        <text x={x(0)} y={H - 12} textAnchor="middle" fontSize="12" fill={C.soft}>
          same average
        </text>
        <text x={x(-cut) - 4} y={PAD.t + 14} textAnchor="end" fontSize="11" fill={C.soft}>
          low tail
        </text>
        <text x={x(cut) + 4} y={PAD.t + 14} fontSize="11" fill={C.soft}>
          high tail
        </text>
      </svg>
      <div className="mt-2 grid gap-2 text-sm sm:grid-cols-3">
        <p>
          Group A beyond the line, each end: <strong className="tabular-nums">{(wideTail * 100).toFixed(1)}%</strong>
        </p>
        <p>
          Group B beyond the line, each end: <strong className="tabular-nums">{(narrowTail * 100).toFixed(1)}%</strong>
        </p>
        <p>
          Ratio in the shaded tails: <strong className="tabular-nums">{tailRatio.toFixed(2)} to 1</strong>
        </p>
      </div>
    </Frame>
  );
}
