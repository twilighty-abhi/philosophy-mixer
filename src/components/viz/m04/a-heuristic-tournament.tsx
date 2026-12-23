"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, gauss, rng } from "../shared";

// Illustrative simulation, not data from a study. Each imaginary world has 60 objects with 6 yes/no cues.
// An object's true size is a weighted sum of its cues plus noise. Each model learns from a small training
// sample, then predicts which of two new objects is larger, for every pair of objects it did not see.
// Take-the-best: cues ordered by validity in the training sample, first discriminating cue decides.
// Tallying: count cues pointing each way (direction from training), no weights.
// Regression: least-squares weights fitted to the training sample (with a tiny ridge so it can be fitted
// to very small samples).

const M = 6;
const OBJ = 60;
const RUNS = 60;
const SIZES = [4, 6, 8, 12, 20, 30, 40];

type Obj = { c: number[]; y: number };

function solve(A: number[][], b: number[]) {
  const n = b.length;
  const a = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let k = i + 1; k < n; k++) if (Math.abs(a[k][i]) > Math.abs(a[p][i])) p = k;
    [a[i], a[p]] = [a[p], a[i]];
    const d = a[i][i] || 1e-9;
    for (let k = i + 1; k < n; k++) {
      const f = a[k][i] / d;
      for (let j = i; j <= n; j++) a[k][j] -= f * a[i][j];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = a[i][n];
    for (let j = i + 1; j < n; j++) s -= a[i][j] * x[j];
    x[i] = s / (a[i][i] || 1e-9);
  }
  return x;
}

function runOnce(weights: number[], noise: number, n: number, seed: number) {
  const r = rng(seed);
  const objs: Obj[] = Array.from({ length: OBJ }, () => {
    const c: number[] = Array.from({ length: M }, () => (r() < 0.5 ? 1 : 0));
    return { c, y: c.reduce((s, v, j) => s + v * weights[j], 0) + noise * gauss(r) };
  });
  for (let i = OBJ - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [objs[i], objs[j]] = [objs[j], objs[i]];
  }
  const train = objs.slice(0, n);
  const test = objs.slice(n);

  // Regression weights.
  const k = M + 1;
  const X = train.map((o) => [1, ...o.c]);
  const XtX = Array.from({ length: k }, (_, i) =>
    Array.from({ length: k }, (_, j) => X.reduce((s, row) => s + row[i] * row[j], 0) + (i === j ? (i === 0 ? 1e-6 : 0.01) : 0)),
  );
  const Xty = Array.from({ length: k }, (_, i) => X.reduce((s, row, t) => s + row[i] * train[t].y, 0));
  const beta = solve(XtX, Xty).slice(1);

  // Cue validities and directions from training pairs.
  const val: number[] = [];
  const dir: number[] = [];
  for (let j = 0; j < M; j++) {
    let right = 0;
    let disc = 0;
    for (let a = 0; a < n; a++)
      for (let b = a + 1; b < n; b++) {
        if (train[a].c[j] !== train[b].c[j]) {
          disc++;
          if (train[a].c[j] > train[b].c[j] === train[a].y > train[b].y) right++;
        }
      }
    let v = disc ? right / disc : 0.5;
    let d = 1;
    if (v < 0.5) {
      v = 1 - v;
      d = -1;
    }
    val.push(v);
    dir.push(d);
  }
  const order = Array.from({ length: M }, (_, j) => j).sort((a, b) => val[b] - val[a]);

  let ttb = 0;
  let tally = 0;
  let reg = 0;
  let count = 0;
  const score = (p: number, truth: boolean) => (truth ? p : 1 - p);
  for (let a = 0; a < test.length; a++)
    for (let b = a + 1; b < test.length; b++) {
      const A = test[a];
      const B = test[b];
      const truth = A.y > B.y;
      count++;
      let t = 0.5;
      for (const j of order) {
        if (A.c[j] !== B.c[j]) {
          t = A.c[j] > B.c[j] === dir[j] > 0 ? 1 : 0;
          break;
        }
      }
      ttb += score(t, truth);
      const ta = A.c.reduce((s, v, j) => s + v * dir[j], 0);
      const tb = B.c.reduce((s, v, j) => s + v * dir[j], 0);
      tally += score(ta === tb ? 0.5 : ta > tb ? 1 : 0, truth);
      const ra = beta.reduce((s, w, j) => s + w * A.c[j], 0);
      const rb = beta.reduce((s, w, j) => s + w * B.c[j], 0);
      reg += score(Math.abs(ra - rb) < 1e-12 ? 0.5 : ra > rb ? 1 : 0, truth);
    }
  return { ttb: ttb / count, tally: tally / count, reg: reg / count };
}

const WORLDS = {
  dominant: { label: "One cue matters most", weights: [8, 4, 2, 1, 0.5, 0.25], noise: 2 },
  equal: { label: "All cues matter equally", weights: [1, 1, 1, 1, 1, 1], noise: 1 },
};

const W = 640;
const H = 280;
const PAD = { l: 44, r: 16, t: 14, b: 40 };
const SERIES = [
  { key: "ttb", label: "Take-the-best", colour: C.a },
  { key: "tally", label: "Tallying", colour: C.good },
  { key: "reg", label: "Regression", colour: C.b },
] as const;

export function HeuristicTournament() {
  const [world, setWorld] = useState<keyof typeof WORLDS>("dominant");

  const results = useMemo(() => {
    const w = WORLDS[world];
    return SIZES.map((n) => {
      const sum = { ttb: 0, tally: 0, reg: 0 };
      for (let i = 0; i < RUNS; i++) {
        const o = runOnce(w.weights, w.noise, n, 1000 + i * 37 + n);
        sum.ttb += o.ttb;
        sum.tally += o.tally;
        sum.reg += o.reg;
      }
      return { n, ttb: sum.ttb / RUNS, tally: sum.tally / RUNS, reg: sum.reg / RUNS };
    });
  }, [world]);

  const yMin = 0.5;
  const yMax = 0.9;
  const x = (i: number) => PAD.l + (i / (SIZES.length - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((yMax - Math.max(yMin, Math.min(yMax, v))) / (yMax - yMin)) * (H - PAD.t - PAD.b);
  const first = results[0];
  const last = results[results.length - 1];
  const fmt = (v: number) => `${(v * 100).toFixed(0)}%`;

  return (
    <Frame
      title="A small tournament: learning from a few cases"
      caption="An illustrative simulation, not data from a study. Each point averages 60 imaginary worlds. Accuracy is measured on pairs the models never saw during training, which is the fair test of prediction."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(WORLDS) as (keyof typeof WORLDS)[]).map((k) => (
          <Pill key={k} active={world === k} onClick={() => setWorld(k)}>
            {WORLDS[k].label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        {SERIES.map((s) => (
          <span key={s.key} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: s.colour }} />
            {s.label}
          </span>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Accuracy on new pairs by training sample size, world: ${WORLDS[world].label}. With 4 training cases: take-the-best ${fmt(first.ttb)}, tallying ${fmt(first.tally)}, regression ${fmt(first.reg)}. With 40: ${fmt(last.ttb)}, ${fmt(last.tally)}, ${fmt(last.reg)}.`}
      >
        {[0.5, 0.6, 0.7, 0.8, 0.9].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {fmt(g)}
            </text>
          </g>
        ))}
        {SIZES.map((n, i) => (
          <text key={n} x={x(i)} y={H - 22} textAnchor="middle" fontSize="11" fill={C.soft}>
            {n}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 5} textAnchor="middle" fontSize="11" fill={C.soft}>
          number of cases the models learned from
        </text>
        {SERIES.map((s) => (
          <g key={s.key}>
            <polyline fill="none" stroke={s.colour} strokeWidth="2.5" points={results.map((r, i) => `${x(i)},${y(r[s.key])}`).join(" ")} />
            {results.map((r, i) => (
              <circle key={i} cx={x(i)} cy={y(r[s.key])} r="3.5" fill={s.colour} />
            ))}
          </g>
        ))}
      </svg>
      <p className="mt-2 text-sm text-muted">
        With 4 cases to learn from: take-the-best {fmt(first.ttb)}, tallying {fmt(first.tally)}, regression {fmt(first.reg)}. With 40: {fmt(last.ttb)},{" "}
        {fmt(last.tally)}, {fmt(last.reg)}. 50% is guessing.
      </p>
    </Frame>
  );
}
