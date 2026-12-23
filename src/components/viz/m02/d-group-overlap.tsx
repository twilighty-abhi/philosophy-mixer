"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, pct, phi } from "../shared";

// Model, not data: two normal distributions with equal spread whose averages differ by d
// standard deviations. Overlap is the overlapping coefficient 2 * phi(-d / 2). The chance
// that a random member of the higher group beats a random member of the other is phi(d / sqrt 2).

const W = 640;
const H = 240;
const PAD = { l: 16, r: 16, t: 14, b: 30 };
const XMIN = -4;
const XMAX = 5.5;

function pdf(x: number, m: number) {
  return Math.exp(-((x - m) ** 2) / 2) / Math.sqrt(2 * Math.PI);
}

export function EvopsychGroupOverlap({ groupA = "Group A", groupB = "Group B" }: { groupA?: string; groupB?: string }) {
  const [d, setD] = useState(0.5);
  const x = (v: number) => PAD.l + ((v - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const y = (p: number) => H - PAD.b - (p / 0.42) * (H - PAD.t - PAD.b);
  const xs: number[] = [];
  for (let v = XMIN; v <= XMAX + 1e-9; v += 0.05) xs.push(v);
  const curve = (m: number) => xs.map((v) => `${x(v)},${y(pdf(v, m))}`).join(" ");
  const overlapPath =
    `M${x(XMIN)},${y(0)} ` + xs.map((v) => `L${x(v)},${y(Math.min(pdf(v, 0), pdf(v, d)))}`).join(" ") + ` L${x(XMAX)},${y(0)} Z`;
  const overlap = 2 * phi(-d / 2);
  const beat = phi(d / Math.SQRT2);

  return (
    <Frame
      title="An average difference is not a difference between everyone"
      caption="A model, not data. Two groups with the same spread and averages that differ by the amount on the slider, measured in standard deviations (the typical distance of a person from their group's average). It shows what a given average difference means for individuals; it does not show the size of any particular real sex difference."
    >
      <div className="flex flex-wrap gap-2">
        {[0, 0.2, 0.5, 1, 2].map((v) => (
          <Pill key={v} active={Math.abs(d - v) < 1e-9} onClick={() => setD(v)}>
            {v === 0 ? "No difference" : `${v} SD`}
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider label="Difference in averages" value={d} min={0} max={2.5} step={0.05} onChange={setD} format={(v) => `${v.toFixed(2)} SD`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Two overlapping bell curves whose averages differ by ${d.toFixed(2)} standard deviations. They overlap by ${pct(overlap)}. A random member of ${groupB} scores higher than a random member of ${groupA} ${pct(beat)} of the time.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        <path d={overlapPath} fill={C.grid} />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={curve(0)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={curve(d)} />
        <line x1={x(0)} x2={x(0)} y1={y(0)} y2={y(pdf(0, 0))} stroke={C.a} strokeDasharray="4 4" />
        <line x1={x(d)} x2={x(d)} y1={y(0)} y2={y(pdf(0, 0))} stroke={C.b} strokeDasharray="4 4" />
        <text x={x(XMIN) + 4} y={H - 10} fontSize="11" fill={C.soft}>
          lower scores
        </text>
        <text x={x(XMAX) - 4} y={H - 10} textAnchor="end" fontSize="11" fill={C.soft}>
          higher scores
        </text>
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          {groupA}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          {groupB}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.grid }} />
          Shared ground
        </span>
      </div>
      <p className="mt-2 text-sm">
        The two groups overlap by <strong className="tabular-nums">{pct(overlap)}</strong>. Pick one person from each at random: the one from {groupB} scores higher{" "}
        <strong className="tabular-nums">{pct(beat)}</strong> of the time (50% would mean no difference at all).
      </p>
    </Frame>
  );
}
