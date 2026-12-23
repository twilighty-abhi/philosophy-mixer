"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Simulation, not real data. 40 simulated people are scored on a trait at time 1 and time 2.
// Time 2 = r x time 1 + noise, so r sets rank-order stability, then everyone shifts by the
// mean change (in standard deviations). The two kinds of stability are set independently.
const N = 40;
const W = 640;
const H = 300;
const PAD = { l: 50, r: 50, t: 20, b: 30 };

const PRESETS = [
  { label: "50 years, adolescence to later life", r: 0.31, shift: 0.5 },
  { label: "Stable ranks, big average change", r: 0.9, shift: 1 },
  { label: "Shuffled ranks, no average change", r: 0.1, shift: 0 },
];

export function RankVsMean() {
  const [r, setR] = useState(0.31);
  const [shift, setShift] = useState(0.5);
  const base = useMemo(() => {
    const rand = rng(1795);
    return Array.from({ length: N }, () => [gauss(rand), gauss(rand)] as [number, number]);
  }, []);
  const t1 = base.map(([a]) => a);
  const t2 = base.map(([a, b]) => r * a + Math.sqrt(1 - r * r) * b + shift);
  const y = (v: number) => PAD.t + ((3.5 - Math.max(-3, Math.min(3.5, v))) / 6.5) * (H - PAD.t - PAD.b);
  const x1 = PAD.l + 60;
  const x2 = W - PAD.r - 60;
  const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
  const top1 = t1.indexOf(Math.max(...t1));
  const rank2 = [...t2].sort((a, b) => b - a).indexOf(t2[top1]) + 1;

  return (
    <Frame
      title="Try it: rank-order stability and mean-level change are different things"
      caption="A simulation, not real data. Each line is one simulated person, from their score at time 1 to time 2. Steep crossings mean people swap ranks; the whole set moving up means the group average changed. The first preset uses Damian and colleagues' figures: 50-year stability of .31 (corrected) and about half a standard deviation of average change."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.label}
            active={Math.abs(r - p.r) < 1e-9 && Math.abs(shift - p.shift) < 1e-9}
            onClick={() => {
              setR(p.r);
              setShift(p.shift);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Rank-order stability (r)" value={r} min={0} max={0.95} step={0.01} onChange={setR} format={(v) => v.toFixed(2)} />
        <Slider label="Average change (SD)" value={shift} min={-1} max={1} step={0.05} onChange={setShift} format={(v) => (v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2))} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Slope chart of 40 simulated people. Rank-order stability ${r.toFixed(2)}, average change ${shift.toFixed(2)} standard deviations. The person ranked first at time 1 is ranked ${rank2} at time 2.`}
      >
        <line x1={x1} x2={x1} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
        <line x1={x2} x2={x2} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
        <text x={x1} y={H - 8} textAnchor="middle" fontSize="12" fill={C.soft}>
          time 1
        </text>
        <text x={x2} y={H - 8} textAnchor="middle" fontSize="12" fill={C.soft}>
          time 2
        </text>
        {[-2, 0, 2].map((g) => (
          <text key={g} x={x1 - 10} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
            {g > 0 ? `+${g}` : g} SD
          </text>
        ))}
        {t1.map((a, i) => (
          <line key={i} x1={x1} x2={x2} y1={y(a)} y2={y(t2[i])} stroke={i === top1 ? C.b : C.a} strokeWidth={i === top1 ? 3 : 1.2} opacity={i === top1 ? 1 : 0.45} />
        ))}
        <line x1={x1 - 30} x2={x1 + 30} y1={y(mean(t1))} y2={y(mean(t1))} stroke="currentColor" strokeWidth="2.5" />
        <line x1={x2 - 30} x2={x2 + 30} y1={y(mean(t2))} y2={y(mean(t2))} stroke="currentColor" strokeWidth="2.5" />
        <text x={x2 + 36} y={y(mean(t2)) + 4} fontSize="11" fill="currentColor">
          average
        </text>
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        The orange line is the person ranked 1st of {N} at time 1. At time 2 they rank <strong className="tabular-nums">{rank2}</strong>. The group average moved{" "}
        <strong className="tabular-nums">{(mean(t2) - mean(t1)).toFixed(2)}</strong> SD.
      </p>
    </Frame>
  );
}
