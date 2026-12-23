"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Simulation of the cross-validation problem (Heyman and Slep 2001). A linear model is fitted
// to invented "couples" whose measures are random numbers, then tested on the same couples and
// on a fresh sample. Averaged over many runs so the bars are stable.
const N = 73;
const RUNS = 40;

function solve(A: number[][], b: number[]) {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    const piv = M[c][c] || 1e-12;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = M[r][c] / piv;
      if (f === 0) continue;
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  return M.map((row, i) => row[n] / (row[i] || 1e-12));
}

function sample(k: number, base: number, signal: number, rand: () => number) {
  const X: number[][] = [];
  const latent: number[] = [];
  for (let i = 0; i < N; i++) {
    const row = [1];
    for (let j = 0; j < k; j++) row.push(gauss(rand));
    X.push(row);
    latent.push(signal * row[1] + Math.sqrt(1 - signal * signal) * gauss(rand));
  }
  const m = Math.max(1, Math.round(N * base));
  const cut = [...latent].sort((a, b) => b - a)[m - 1];
  const y = latent.map((v) => (v >= cut ? 1 : 0));
  return { X, y, m };
}

function accuracy(scores: number[], y: number[], m: number) {
  const order = scores.map((s, i) => [s, i] as const).sort((a, b) => b[0] - a[0]);
  let tp = 0;
  for (let r = 0; r < m; r++) tp += y[order[r][1]];
  return (N - 2 * (m - tp)) / N;
}

function run(k: number, base: number, signal: number, seed: number) {
  const rand = rng(seed);
  let fitted = 0;
  let fresh = 0;
  let guess = 0;
  for (let r = 0; r < RUNS; r++) {
    const tr = sample(k, base, signal, rand);
    const p = k + 1;
    const XtX = Array.from({ length: p }, (_, a) => Array.from({ length: p }, (_, b) => tr.X.reduce((s, row) => s + row[a] * row[b], 0) + (a === b ? 1e-6 : 0)));
    const Xty = Array.from({ length: p }, (_, a) => tr.X.reduce((s, row, i) => s + row[a] * tr.y[i], 0));
    const beta = solve(XtX, Xty);
    const score = (row: number[]) => row.reduce((s, v, j) => s + v * beta[j], 0);
    fitted += accuracy(tr.X.map(score), tr.y, tr.m);
    const te = sample(k, base, signal, rand);
    fresh += accuracy(te.X.map(score), te.y, te.m);
    guess += 1 - te.m / N;
  }
  return { fitted: fitted / RUNS, fresh: fresh / RUNS, guess: guess / RUNS };
}

const W = 640;
const H = 220;
const PAD = { l: 44, r: 12, t: 20, b: 46 };

export function DivorcePredictionOverfit() {
  const [k, setK] = useState(20);
  const [base, setBase] = useState(0.2);
  const [real, setReal] = useState(false);
  const [seed, setSeed] = useState(5);
  const res = useMemo(() => run(k, base, real ? 0.7 : 0, seed), [k, base, real, seed]);
  const bars = [
    { label: "On the couples the model was built from", v: res.fitted, colour: C.b },
    { label: "On a new sample of couples", v: res.fresh, colour: C.a },
    { label: "Guessing that every couple stays together", v: res.guess, colour: C.soft },
  ];
  const bw = (W - PAD.l - PAD.r) / bars.length;
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  return (
    <Frame
      title="Try it: why a model must be tested on new couples"
      caption={`A simulation with invented couples, not Gottman's data. Each run has ${N} couples (the size of Gottman and Levenson's 1992 sample) and the chosen number of measures, which are pure random numbers unless you add a real predictor. Bars are averages over ${RUNS} runs. The model flags as many couples as actually separated.`}
    >
      <div className="grid gap-2">
        <Slider label="Measures fed into the model" value={k} min={1} max={60} step={1} onChange={setK} />
        <Slider label="Share of couples who separate" value={base} min={0.05} max={0.5} step={0.05} onChange={setBase} format={(v) => `${Math.round(v * 100)}%`} />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Pill active={!real} onClick={() => setReal(false)}>
          All measures are noise
        </Pill>
        <Pill active={real} onClick={() => setReal(true)}>
          One measure genuinely predicts
        </Pill>
        <button type="button" className="text-sm text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          Rerun
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`With ${k} measures and ${Math.round(base * 100)}% of couples separating, accuracy on the couples used to build the model is ${Math.round(res.fitted * 100)}%, on new couples ${Math.round(res.fresh * 100)}%, and guessing that everyone stays together scores ${Math.round(res.guess * 100)}%.`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {Math.round(g * 100)}%
            </text>
          </g>
        ))}
        {bars.map((b, i) => {
          const cx = PAD.l + bw * i + bw / 2;
          return (
            <g key={b.label}>
              <rect x={cx - 50} y={y(b.v)} width={100} height={H - PAD.b - y(b.v)} rx={3} fill={b.colour} opacity={i === 2 ? 0.45 : 0.85} />
              <text x={cx} y={y(b.v) - 6} textAnchor="middle" fontSize="13" fontWeight={600} fill="currentColor">
                {Math.round(b.v * 100)}%
              </text>
              <text x={cx} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
                {b.label.length > 34 ? b.label.slice(0, b.label.lastIndexOf(" ", 34)) : b.label}
              </text>
              <text x={cx} y={H - PAD.b + 30} textAnchor="middle" fontSize="11" fill={C.soft}>
                {b.label.length > 34 ? b.label.slice(b.label.lastIndexOf(" ", 34) + 1) : ""}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-sm">
        Accuracy, averaged over {RUNS} runs. The gap between the first two bars is what cross-validation reveals.
      </p>
    </Frame>
  );
}
