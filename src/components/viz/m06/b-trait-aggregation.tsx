"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Simulation, not real data. 200 simulated people each have a trait score. On each day their
// behaviour = (trait x weight) + day-to-day noise, with the weight chosen so that one day's
// behaviour correlates with the trait at the chosen value. Averaging over more days cancels
// noise. Assumes everything except the trait is random noise, which real situations are not.
const N = 200;
const MAXDAYS = 30;
const W = 640;
const H = 300;
const PAD = { l: 40, r: 14, t: 14, b: 36 };

const MARKS = [
  { r: 0.21, label: "typical social psychology effect (.21)" },
  { r: 0.3, label: "Mischel's 'personality coefficient' (.30)" },
];

function corr(xs: number[], ys: number[]) {
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
    syy += (ys[i] - my) ** 2;
  }
  return sxy / Math.sqrt(sxx * syy);
}

export function TraitAggregation() {
  const [r1, setR1] = useState(0.3);
  const [days, setDays] = useState(1);

  const base = useMemo(() => {
    const rand = rng(61);
    const trait = Array.from({ length: N }, () => gauss(rand));
    const noise = Array.from({ length: N }, () => Array.from({ length: MAXDAYS }, () => gauss(rand)));
    return { trait, noise };
  }, []);

  const { ys, r } = useMemo(() => {
    const a = r1;
    const s = Math.sqrt(1 - a * a);
    const raw = base.trait.map((t, i) => {
      let sum = 0;
      for (let d = 0; d < days; d++) sum += a * t + s * base.noise[i][d];
      return sum / days;
    });
    const m = raw.reduce((p, q) => p + q, 0) / N;
    const sd = Math.sqrt(raw.reduce((p, q) => p + (q - m) ** 2, 0) / N);
    return { ys: raw.map((v) => (v - m) / sd), r: corr(base.trait, raw) };
  }, [r1, days, base]);

  const theory = r1 / Math.sqrt(r1 * r1 + (1 - r1 * r1) / days);
  const x = (v: number) => PAD.l + ((Math.max(-3, Math.min(3, v)) + 3) / 6) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((3 - Math.max(-3, Math.min(3, v))) / 6) * (H - PAD.t - PAD.b);

  return (
    <Frame
      title="Try it: what does a correlation of .30 look like, and what does averaging do?"
      caption="A simulation, not real data. Each dot is a simulated person: their trait score against their behaviour on one day, or averaged over many days. It assumes everything other than the trait is random day-to-day noise; in real life situations add systematic effects too, so real gains from averaging are smaller."
    >
      <div className="flex flex-wrap gap-2">
        {MARKS.map((m) => (
          <Pill key={m.r} active={Math.abs(r1 - m.r) < 1e-9} onClick={() => setR1(m.r)}>
            {m.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="One-day correlation" value={r1} min={0.05} max={0.6} step={0.01} onChange={setR1} format={(v) => v.toFixed(2)} />
        <Slider label="Days averaged" value={days} min={1} max={MAXDAYS} step={1} onChange={setDays} format={(v) => `${v}`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Scatterplot of 200 simulated people. One-day correlation ${r1.toFixed(2)}, averaged over ${days} day${days === 1 ? "" : "s"}. The correlation between trait and behaviour is now ${r.toFixed(2)}.`}
      >
        {[-2, -1, 0, 1, 2].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 10} textAnchor="middle" fontSize="12" fill={C.soft}>
          trait score (for example, self-rated talkativeness)
        </text>
        <text x={14} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="12" fill={C.soft} transform={`rotate(-90 14 ${(PAD.t + H - PAD.b) / 2})`}>
          {days === 1 ? "behaviour on one day" : `average behaviour over ${days} days`}
        </text>
        {base.trait.map((t, i) => (
          <circle key={i} cx={x(t)} cy={y(ys[i])} r="3.5" fill={C.a} opacity={0.55} />
        ))}
        <line x1={x(-3)} x2={x(3)} y1={y(-3 * r)} y2={y(3 * r)} stroke={C.b} strokeWidth="2.5" />
      </svg>
      <div className="mt-1 flex flex-wrap gap-x-6 gap-y-1 text-sm" aria-live="polite">
        <p>
          Correlation now: <strong className="tabular-nums">{r.toFixed(2)}</strong>
          <span className="text-muted"> (model expects {theory.toFixed(2)})</span>
        </p>
        <p>
          Share of variation: <strong className="tabular-nums">{(r * r * 100).toFixed(0)}%</strong>
        </p>
      </div>
    </Frame>
  );
}
