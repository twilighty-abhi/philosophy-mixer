"use client";

import { useState } from "react";
import { C, Frame, Pill, phi } from "../shared";

type Item = { label: string; d: number; note?: string };

// Two normal curves separated by an effect size d (in standard deviations). The d values
// come from the lesson. The percentages are worked out from the normal curve: the share of
// the comparison group that the average person in the changed group now scores above.
const W = 640;
const H = 230;
const PAD = { l: 16, r: 16, t: 16, b: 34 };
const XMIN = -3.5;
const XMAX = 4;

const pdf = (z: number) => Math.exp(-(z * z) / 2) / Math.sqrt(2 * Math.PI);

export function EffectSizeCurves({
  title = "What does an effect of this size look like?",
  caption,
  items,
  baseLabel = "Before, or comparison group",
  shiftLabel = "After the intervention",
}: {
  title?: string;
  caption?: string;
  items: Item[];
  baseLabel?: string;
  shiftLabel?: string;
}) {
  const [i, setI] = useState(0);
  const item = items[Math.min(i, items.length - 1)];
  const d = Math.abs(item.d);
  const shift = item.d;
  const dir = item.d < 0 ? "below" : "above";
  const x = (z: number) => PAD.l + ((z - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const y = (p: number) => H - PAD.b - (p / 0.42) * (H - PAD.t - PAD.b);
  const path = (shift: number) => {
    const pts: string[] = [];
    for (let z = XMIN; z <= XMAX + 1e-9; z += 0.05) pts.push(`${x(z)},${y(pdf(z - shift))}`);
    return `M${x(XMIN)},${y(0)} L${pts.join(" L")} L${x(XMAX)},${y(0)} Z`;
  };
  const above = phi(d);
  const overlap = 2 * phi(-d / 2);

  return (
    <Frame title={title} caption={caption}>
      <div className="flex flex-wrap gap-2">
        {items.map((it, k) => (
          <Pill key={it.label} active={k === i} onClick={() => setI(k)}>
            {it.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.soft }} />
          {baseLabel}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          {shiftLabel}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Two bell curves ${d.toFixed(2)} standard deviations apart. The average person in the changed group scores ${dir} ${Math.round(above * 100)}% of the comparison group, and the curves overlap by about ${Math.round(overlap * 100)}%.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        <path d={path(0)} fill={C.soft} opacity={0.25} stroke={C.soft} />
        <path d={path(shift)} fill={C.a} opacity={0.3} stroke={C.a} strokeWidth="2" style={{ transition: "d 300ms ease" }} />
        <line x1={x(0)} x2={x(0)} y1={y(0)} y2={y(pdf(0))} stroke={C.soft} strokeDasharray="4 4" />
        <line x1={x(shift)} x2={x(shift)} y1={y(0)} y2={y(pdf(0))} stroke={C.a} strokeDasharray="4 4" />
        {[-3, -2, -1, 0, 1, 2, 3].map((g) => (
          <text key={g} x={x(g)} y={H - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
            {g > 0 ? `+${g}` : g} SD
          </text>
        ))}
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        d = <strong className="tabular-nums">{item.d.toFixed(2)}</strong>. The average person in the changed group scores {dir} about{" "}
        <strong className="tabular-nums">{Math.round(above * 100)}%</strong> of the comparison group, and the two curves overlap by about{" "}
        <strong className="tabular-nums">{Math.round(overlap * 100)}%</strong>.
        {item.note && <span className="text-muted"> {item.note}</span>}
      </p>
    </Frame>
  );
}
