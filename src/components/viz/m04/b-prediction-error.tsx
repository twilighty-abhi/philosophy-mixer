"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

const T = 60;
const CHANGE = 30;
const W = 640;
const TOP_H = 220;
const BOT_H = 80;
const GAP = 18;
const H = TOP_H + GAP + BOT_H + 24;
const PAD = { l: 40, r: 12 };

// Illustrative model, not data. A hidden cause sits at one value, then jumps.
// Each step the senses report it with noise. The belief predicts the next signal,
// computes the prediction error, and moves by (weight x error).
function run(noise: number, weight: number, seed: number, low: number, high: number) {
  const rand = rng(seed);
  const truth: number[] = [];
  const obs: number[] = [];
  const belief: number[] = [];
  const error: number[] = [];
  let b = low;
  for (let t = 0; t < T; t++) {
    const h = t < CHANGE ? low : high;
    const o = h + noise * gauss(rand);
    const e = o - b;
    b = b + weight * e;
    truth.push(h);
    obs.push(o);
    error.push(e);
    belief.push(b);
  }
  return { truth, obs, belief, error };
}

function meanGap(a: number[], b: number[], from: number, to: number) {
  let s = 0;
  for (let i = from; i < to; i++) s += Math.abs(a[i] - b[i]);
  return s / (to - from);
}

export function PredictionErrorUpdater({
  title = "Try it: a belief that learns from prediction errors",
  caption,
}: {
  title?: string;
  caption?: string;
}) {
  const [noise, setNoise] = useState(8);
  const [weight, setWeight] = useState(0.3);
  const [seed, setSeed] = useState(7);
  const low = 30;
  const high = 70;

  const sim = useMemo(() => run(noise, weight, seed, low, high), [noise, weight, seed]);
  const best = useMemo(() => {
    let bestK = 0.05;
    let bestScore = Infinity;
    for (let k = 0.05; k <= 1.0001; k += 0.05) {
      const r = run(noise, k, seed, low, high);
      const score = meanGap(r.belief, r.truth, 0, T);
      if (score < bestScore) {
        bestScore = score;
        bestK = k;
      }
    }
    return bestK;
  }, [noise, seed]);

  const before = meanGap(sim.belief, sim.truth, 5, CHANGE);
  const after = meanGap(sim.belief, sim.truth, CHANGE, CHANGE + 10);

  const x = (t: number) => PAD.l + (t / (T - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => 8 + (1 - v / 100) * (TOP_H - 16);
  const maxErr = 60;
  const yb0 = TOP_H + GAP;
  const eh = (e: number) => (Math.min(Math.abs(e), maxErr) / maxErr) * BOT_H;

  const presets = [
    { label: "Balanced", noise: 8, weight: 0.3 },
    { label: "Trusts the senses too much", noise: 8, weight: 0.95 },
    { label: "Prior too strong", noise: 8, weight: 0.05 },
  ];

  return (
    <Frame
      title={title}
      caption={
        caption ??
        "A simplified model, not real data. The hidden cause jumps halfway through. A high weight on errors tracks the jump fast but jitters with every noisy signal. A low weight is steady but slow, and clings to the old belief. The best weight goes down as the signals get noisier."
      }
    >
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <Pill
            key={p.label}
            active={noise === p.noise && weight === p.weight}
            onClick={() => {
              setNoise(p.noise);
              setWeight(p.weight);
            }}
          >
            {p.label}
          </Pill>
        ))}
        <Pill onClick={() => setSeed((s) => s + 1)}>New random noise</Pill>
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Noise in the senses" value={noise} min={1} max={25} step={1} onChange={setNoise} />
        <Slider label="Weight on errors (precision)" value={weight} min={0.05} max={1} step={0.05} onChange={setWeight} format={(v) => v.toFixed(2)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Over ${T} steps a hidden cause jumps from ${low} to ${high} at step ${CHANGE}. With sensory noise ${noise} and weight ${weight.toFixed(2)} on prediction errors, the belief is off by ${before.toFixed(1)} on average before the jump and ${after.toFixed(1)} in the 10 steps after it.`}
      >
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <polyline
          fill="none"
          stroke={C.soft}
          strokeWidth="2"
          strokeDasharray="6 4"
          points={sim.truth.map((v, t) => `${x(t)},${y(v)}`).join(" ")}
        />
        {sim.obs.map((v, t) => (
          <circle key={t} cx={x(t)} cy={y(Math.max(0, Math.min(100, v)))} r="3" fill={C.b} opacity="0.75" />
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={sim.belief.map((v, t) => `${x(t)},${y(Math.max(0, Math.min(100, v)))}`).join(" ")} />
        <text x={PAD.l} y={yb0 - 5} fontSize="11" fill={C.soft}>
          Size of the prediction error at each step
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={yb0 + BOT_H} y2={yb0 + BOT_H} stroke={C.grid} />
        {sim.error.map((e, t) => (
          <rect key={t} x={x(t) - 3} y={yb0 + BOT_H - eh(e)} width="6" height={eh(e)} fill={t >= CHANGE && t < CHANGE + 3 ? C.bad : C.soft} opacity="0.8" />
        ))}
        <line x1={x(CHANGE)} x2={x(CHANGE)} y1={4} y2={yb0 + BOT_H} stroke={C.bad} strokeDasharray="3 4" />
        <text x={x(CHANGE) + 4} y={16} fontSize="11" fill={C.bad}>
          the world changes
        </text>
        <text x={PAD.l} y={H - 4} fontSize="11" fill={C.soft}>
          step 1
        </text>
        <text x={W - PAD.r} y={H - 4} textAnchor="end" fontSize="11" fill={C.soft}>
          step {T}
        </text>
      </svg>
      <ul className="mt-2 flex flex-wrap gap-4 text-sm">
        <li className="flex items-center gap-2">
          <span className="inline-block h-0.5 w-5" style={{ background: C.soft }} /> Hidden cause
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: C.b }} /> Noisy sensory signal
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.a }} /> Belief (the prediction for the next step)
        </li>
      </ul>
      <p className="mt-2 text-sm">
        Average miss while the world is stable: <strong className="tabular-nums">{before.toFixed(1)}</strong>. Average miss in the 10 steps after the change:{" "}
        <strong className="tabular-nums">{after.toFixed(1)}</strong>. Best single weight for this noise level: <strong className="tabular-nums">{best.toFixed(2)}</strong>.
      </p>
    </Frame>
  );
}
