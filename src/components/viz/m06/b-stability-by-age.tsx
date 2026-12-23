"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Real figures: rank-order consistency of personality by age, Roberts and DelVecchio (2000),
// meta-analysis of 152 longitudinal studies, with the gap between tests held at 6.7 years.
// The 50-year figures are from Damian and colleagues (2019), a different and much longer gap.
const SHORT = [
  { label: "Childhood", r: 0.31 },
  { label: "College years", r: 0.54 },
  { label: "Age 30", r: 0.64 },
  { label: "Ages 50 to 70", r: 0.74 },
];
const LONG = [
  { label: "16 to 66, corrected", r: 0.31 },
  { label: "16 to 66, raw", r: 0.23 },
];

const W = 640;
const H = 260;
const PAD = { l: 40, r: 12, t: 16, b: 48 };

export function StabilityByAge() {
  const [showLong, setShowLong] = useState(false);
  const bars = showLong ? [...SHORT, ...LONG] : SHORT;
  const gw = (W - PAD.l - PAD.r) / bars.length;
  const bw = Math.min(70, gw - 24);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const summary = bars.map((b) => `${b.label} ${b.r.toFixed(2)}`).join(", ");
  return (
    <Frame
      title="How well do people keep their rank? Stability correlations by age"
      caption={
        showLong
          ? "Blue bars: Roberts and DelVecchio (2000), 152 studies, tests about 6.7 years apart. Orange bars: Damian and colleagues (2019), 1,795 people tested at about 16 and again 50 years later; 'corrected' adjusts for measurement error. Longer gaps give lower correlations, so the two sets are not directly comparable."
          : "Real figures from Roberts and DelVecchio (2000), a meta-analysis of 152 longitudinal studies, with the gap between tests held at about 6.7 years. 1 would mean everyone kept exactly the same rank."
      }
    >
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={showLong} onChange={(e) => setShowLong(e.target.checked)} />
        Add the 50-year follow-up (Damian and colleagues 2019)
      </label>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Rank-order stability correlations: ${summary}.`}>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g === 0 ? "0" : g.toFixed(2).replace(/^0/, "")}
            </text>
          </g>
        ))}
        {bars.map((b, i) => {
          const cx = PAD.l + gw * i + gw / 2;
          const isLong = i >= SHORT.length;
          const words = b.label.split(", ");
          return (
            <g key={b.label}>
              <rect x={cx - bw / 2} y={y(b.r)} width={bw} height={H - PAD.b - y(b.r)} rx="3" fill={isLong ? C.b : C.a} />
              <text x={cx} y={y(b.r) - 6} textAnchor="middle" fontSize="13" fill="currentColor">
                {b.r.toFixed(2).replace(/^0/, "")}
              </text>
              {words.map((w, k) => (
                <text key={w} x={cx} y={H - PAD.b + 16 + k * 14} textAnchor="middle" fontSize="11" fill="currentColor">
                  {w}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}
