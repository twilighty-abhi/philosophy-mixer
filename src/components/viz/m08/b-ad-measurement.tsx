"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

const W = 640;
const H = 150;
const PAD = { l: 20, r: 20 };
const RANGE = 12; // lift axis runs from -12% to +12%
const CV = 10; // coefficient of variation of individual sales (Lewis and Rao 2015)

// Illustrative model. Each person's spending has mean 1 and standard deviation CV.
// With n people per group, the standard error of the difference in mean spending,
// as a share of the mean, is CV * sqrt(2 / n). The estimate is the true lift plus
// normal noise of that size; the 95% interval is the estimate +/- 1.96 standard errors.
function experiments(n: number, lift: number, seed: number, count: number) {
  const se = CV * Math.sqrt(2 / n) * 100;
  const rand = rng(seed);
  const out: { est: number; lo: number; hi: number }[] = [];
  for (let i = 0; i < count; i++) {
    const est = lift + se * gauss(rand);
    out.push({ est, lo: est - 1.96 * se, hi: est + 1.96 * se });
  }
  return { se, out };
}

const fmtN = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)} million` : `${Math.round(n / 1000)} thousand`);

export function AdMeasurementNoise() {
  const [logN, setLogN] = useState(5); // 10^5 people per group
  const [lift, setLift] = useState(2);
  const [seed, setSeed] = useState(3);
  const n = Math.round(10 ** logN);
  const { se, out } = useMemo(() => experiments(n, lift, seed, 8), [n, lift, seed]);
  const x = (v: number) => PAD.l + ((Math.max(-RANGE, Math.min(RANGE, v)) + RANGE) / (2 * RANGE)) * (W - PAD.l - PAD.r);
  const rowH = (H - 30) / out.length;
  const hits = out.filter((o) => o.lo > 0).length;

  return (
    <Frame
      title="Try it: can one ad experiment detect a real effect?"
      caption="An illustrative model, not data from the paper. Only one number comes from Lewis and Rao (2015): individual sales vary so much that the standard deviation is about 10 times the average (a coefficient of variation of 10). The true lift and the sample sizes are yours to choose."
    >
      <div className="space-y-2">
        <Slider label="People in each group" value={logN} min={4} max={7.3} step={0.1} onChange={setLogN} format={() => fmtN(n)} />
        <Slider label="True sales lift from the ad" value={lift} min={0} max={6} step={0.25} onChange={setLift} format={(v) => `${v.toFixed(2)}%`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Eight simulated experiments with ${fmtN(n)} people per group and a true lift of ${lift}%. Each 95% interval is plus or minus ${(1.96 * se).toFixed(1)} percentage points. ${hits} of 8 intervals exclude zero.`}
      >
        {[-10, -5, 0, 5, 10].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={0} y2={H - 22} stroke={g === 0 ? "currentColor" : C.grid} strokeWidth={g === 0 ? 1.5 : 1} />
            <text x={x(g)} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g > 0 ? `+${g}%` : `${g}%`}
            </text>
          </g>
        ))}
        <line x1={x(lift)} x2={x(lift)} y1={0} y2={H - 22} stroke={C.good} strokeDasharray="4 3" strokeWidth="2" />
        {out.map((o, i) => {
          const y = 6 + i * rowH + rowH / 2;
          const sig = o.lo > 0;
          return (
            <g key={i}>
              <line x1={x(o.lo)} x2={x(o.hi)} y1={y} y2={y} stroke={sig ? C.a : C.b} strokeWidth="3" strokeLinecap="round" />
              <circle cx={x(o.est)} cy={y} r="4" fill={sig ? C.a : C.b} />
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          95% interval: <strong className="tabular-nums">±{(1.96 * se).toFixed(1)} points</strong>
          <span className="text-muted"> · {hits} of 8 experiments clearly detect a positive effect (blue)</span>
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          Run 8 new experiments
        </button>
      </div>
      <p className="mt-1 text-xs text-muted">Green dashed line: the true lift. Orange intervals include zero, so that experiment cannot tell the ad apart from no effect.</p>
    </Frame>
  );
}
