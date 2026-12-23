"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, pct, phi } from "../shared";

const W = 640;
const H = 250;
const PAD = { l: 16, r: 16, t: 16, b: 34 };
const XMIN = -3.5;
const XMAX = 6.5;

const pdf = (x: number, mu: number) => Math.exp(-((x - mu) ** 2) / 2) / Math.sqrt(2 * Math.PI);

/** Inverse of the standard normal CDF (Acklam's rational approximation). */
export function zOf(p: number) {
  const q = Math.min(Math.max(p, 1e-6), 1 - 1e-6);
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const lo = 0.02425;
  if (q < lo) {
    const t = Math.sqrt(-2 * Math.log(q));
    return (((((c[0] * t + c[1]) * t + c[2]) * t + c[3]) * t + c[4]) * t + c[5]) / ((((d[0] * t + d[1]) * t + d[2]) * t + d[3]) * t + 1);
  }
  if (q > 1 - lo) {
    const t = Math.sqrt(-2 * Math.log(1 - q));
    return -(((((c[0] * t + c[1]) * t + c[2]) * t + c[3]) * t + c[4]) * t + c[5]) / ((((d[0] * t + d[1]) * t + d[2]) * t + d[3]) * t + 1);
  }
  const t = q - 0.5;
  const r = t * t;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * t) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

const PAYOFFS: { key: string; label: string; ratio: number }[] = [
  { key: "fa", label: "False alarms cost 5 times more", ratio: 5 },
  { key: "even", label: "Both errors cost the same", ratio: 1 },
  { key: "miss", label: "Misses cost 5 times more", ratio: 1 / 5 },
];

/** Two overlapping bell curves with a movable criterion, plus the ROC curve. */
export function SignalDetectionCriterion() {
  const [dprime, setDprime] = useState(1.5);
  const [crit, setCrit] = useState(0);
  const [payoff, setPayoff] = useState<string | null>(null);

  const k = dprime / 2 + crit;
  const hit = 1 - phi(k - dprime);
  const fa = 1 - phi(k);
  const x = (v: number) => PAD.l + ((v - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const yMax = pdf(0, 0) * 1.1;
  const y = (v: number) => PAD.t + (1 - v / yMax) * (H - PAD.t - PAD.b);

  const curve = (mu: number) => {
    const pts: string[] = [];
    for (let v = XMIN; v <= XMAX + 1e-9; v += 0.05) pts.push(`${x(v).toFixed(1)},${y(pdf(v, mu)).toFixed(1)}`);
    return pts.join(" ");
  };
  const tail = (mu: number) => {
    const pts: string[] = [`${x(k).toFixed(1)},${y(0).toFixed(1)}`];
    for (let v = k; v <= XMAX + 1e-9; v += 0.05) pts.push(`${x(v).toFixed(1)},${y(pdf(v, mu)).toFixed(1)}`);
    pts.push(`${x(XMAX).toFixed(1)},${y(0).toFixed(1)}`);
    return pts.join(" ");
  };

  // ROC
  const R = 220;
  const RP = 30;
  const rx = (p: number) => RP + p * (R - RP - 8);
  const ry = (p: number) => R - RP - p * (R - RP - 8);
  const roc: string[] = [];
  for (let kk = 6; kk >= -4; kk -= 0.1) roc.push(`${rx(1 - phi(kk)).toFixed(1)},${ry(1 - phi(kk - dprime)).toFixed(1)}`);

  const bias = crit > 0.15 ? "cautious (says no more)" : crit < -0.15 ? "liberal (says yes more)" : "neutral";

  return (
    <Frame
      title="Try it: sensitivity and criterion are separate"
      caption="A model, not real data. The left curve is internal activity on noise-only trials, the right curve on signal trials. Sensitivity (d-prime) is the distance between them. The criterion is where you draw the line for saying yes. Moving the criterion slides your point along the same ROC curve; only more sensitivity lifts the curve itself."
    >
      <div className="flex flex-col gap-2">
        <Slider label="Sensitivity (d-prime)" value={dprime} min={0} max={3} step={0.1} onChange={setDprime} format={(v) => v.toFixed(1)} />
        <Slider
          label="Criterion (c)"
          value={crit}
          min={-2}
          max={2}
          step={0.05}
          onChange={(v) => {
            setCrit(v);
            setPayoff(null);
          }}
          format={(v) => v.toFixed(2)}
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Set the best criterion when:</span>
        {PAYOFFS.map((p) => (
          <Pill
            key={p.key}
            active={payoff === p.key}
            onClick={() => {
              setPayoff(p.key);
              setCrit(dprime > 0.05 ? Math.max(-2, Math.min(2, Math.log(p.ratio) / dprime)) : 0);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-[1fr_220px]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          aria-label={`Noise and signal distributions with d-prime ${dprime.toFixed(1)} and criterion ${crit.toFixed(2)}. Hit rate ${pct(hit)}, false-alarm rate ${pct(fa)}.`}
        >
          <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
          <polygon points={tail(dprime)} fill={C.a} opacity="0.28" />
          <polygon points={tail(0)} fill={C.b} opacity="0.4" />
          <polyline points={curve(0)} fill="none" stroke={C.b} strokeWidth="2.5" />
          <polyline points={curve(dprime)} fill="none" stroke={C.a} strokeWidth="2.5" />
          <text x={x(0)} y={y(pdf(0, 0)) - 6} textAnchor="middle" fontSize="12" fill={C.b}>
            noise only
          </text>
          <text x={x(dprime)} y={y(pdf(0, 0)) + (dprime < 0.8 ? 14 : -6)} textAnchor="middle" fontSize="12" fill={C.a}>
            signal + noise
          </text>
          <line x1={x(k)} x2={x(k)} y1={PAD.t} y2={y(0)} stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
          <text x={x(k) + 6} y={PAD.t + 10} fontSize="11" fill="currentColor">
            say yes →
          </text>
          <text x={x(k) - 6} y={PAD.t + 10} fontSize="11" fill="currentColor" textAnchor="end">
            ← say no
          </text>
          <text x={W / 2} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
            internal activity on one trial
          </text>
        </svg>
        <svg viewBox={`0 0 ${R} ${R}`} className="w-full max-w-[260px]" role="img" aria-label={`ROC curve for d-prime ${dprime.toFixed(1)}, current point at false-alarm rate ${pct(fa)} and hit rate ${pct(hit)}.`}>
          <rect x={rx(0)} y={ry(1)} width={rx(1) - rx(0)} height={ry(0) - ry(1)} fill="none" stroke={C.grid} />
          <line x1={rx(0)} y1={ry(0)} x2={rx(1)} y2={ry(1)} stroke={C.grid} strokeDasharray="3 3" />
          <polyline points={roc.join(" ")} fill="none" stroke={C.a} strokeWidth="2" />
          <circle cx={rx(fa)} cy={ry(hit)} r="5" fill="currentColor" />
          <text x={(rx(0) + rx(1)) / 2} y={R - 8} textAnchor="middle" fontSize="10" fill={C.soft}>
            false-alarm rate
          </text>
          <text x={10} y={(ry(0) + ry(1)) / 2} textAnchor="middle" fontSize="10" fill={C.soft} transform={`rotate(-90 10 ${(ry(0) + ry(1)) / 2})`}>
            hit rate
          </text>
          <text x={rx(0)} y={ry(0) + 12} fontSize="9" fill={C.soft} textAnchor="middle">
            0
          </text>
          <text x={rx(1)} y={ry(0) + 12} fontSize="9" fill={C.soft} textAnchor="middle">
            1
          </text>
        </svg>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        <p>
          Hits: <strong className="tabular-nums">{pct(hit)}</strong>
        </p>
        <p>
          Misses: <strong className="tabular-nums">{pct(1 - hit)}</strong>
        </p>
        <p>
          False alarms: <strong className="tabular-nums">{pct(fa)}</strong>
        </p>
        <p>
          Correct rejections: <strong className="tabular-nums">{pct(1 - fa)}</strong>
        </p>
      </div>
      <p className="mt-1 text-sm text-muted">Your observer is {bias}.</p>
    </Frame>
  );
}

/** Enter a hit rate and false-alarm rate, get d-prime and criterion. */
export function SignalDetectionCalculator() {
  const [hit, setHit] = useState(0.9);
  const [fa, setFa] = useState(0.4);
  const zh = zOf(hit);
  const zf = zOf(fa);
  const d = zh - zf;
  const c = -(zh + zf) / 2;
  return (
    <Frame
      title="Calculator: from hits and false alarms to d-prime and criterion"
      caption="The standard formulas: d-prime = z(hit rate) minus z(false-alarm rate); criterion c = minus the average of the two z-scores. A z-score turns a percentage into a distance on the bell curve. Rates of exactly 0% or 100% cannot be converted, so the sliders stop at 1% and 99%."
    >
      <div className="flex flex-col gap-2">
        <Slider label="Hit rate" value={hit} min={0.01} max={0.99} step={0.01} onChange={setHit} format={(v) => pct(v)} />
        <Slider label="False-alarm rate" value={fa} min={0.01} max={0.99} step={0.01} onChange={setFa} format={(v) => pct(v)} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Pill
          active={hit === 0.9 && fa === 0.4}
          onClick={() => {
            setHit(0.9);
            setFa(0.4);
          }}
        >
          Guard A: 90% and 40%
        </Pill>
        <Pill
          active={hit === 0.7 && fa === 0.1}
          onClick={() => {
            setHit(0.7);
            setFa(0.1);
          }}
        >
          Guard B: 70% and 10%
        </Pill>
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        d-prime: <strong className="tabular-nums">{d.toFixed(2)}</strong>
        <span className="text-muted"> · </span>
        criterion c: <strong className="tabular-nums">{c.toFixed(2)}</strong>
        <span className="text-muted"> ({c > 0.15 ? "cautious" : c < -0.15 ? "liberal" : "about neutral"}{d < 0 ? "; d-prime below zero means more yeses on noise than on signal" : ""})</span>
      </p>
    </Frame>
  );
}
