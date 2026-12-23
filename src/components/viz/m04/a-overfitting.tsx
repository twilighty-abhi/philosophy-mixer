"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

// Illustrative model. Ten noisy points are drawn from a smooth curve. A polynomial of the chosen degree
// is fitted by least squares. Error on the training points always falls as the degree rises; error on
// fresh points from the same curve falls, then rises again (overfitting).

const N_TRAIN = 10;
const NOISE = 0.35;
const SETS = 150;
const MAX_DEG = 9;
const truth = (x: number) => 0.9 * Math.sin(Math.PI * x);

function fit(xs: number[], ys: number[], deg: number) {
  const k = deg + 1;
  const A = Array.from({ length: k }, (_, i) =>
    Array.from({ length: k }, (_, j) => xs.reduce((s, x) => s + Math.pow(x, i + j), 0) + (i === j ? 1e-9 : 0)),
  );
  const b = Array.from({ length: k }, (_, i) => xs.reduce((s, x, t) => s + Math.pow(x, i) * ys[t], 0));
  const a = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < k; i++) {
    let p = i;
    for (let r = i + 1; r < k; r++) if (Math.abs(a[r][i]) > Math.abs(a[p][i])) p = r;
    [a[i], a[p]] = [a[p], a[i]];
    for (let r = i + 1; r < k; r++) {
      const f = a[r][i] / a[i][i];
      for (let c = i; c <= k; c++) a[r][c] -= f * a[i][c];
    }
  }
  const coef = new Array(k).fill(0);
  for (let i = k - 1; i >= 0; i--) {
    let s = a[i][k];
    for (let j = i + 1; j < k; j++) s -= a[i][j] * coef[j];
    coef[i] = s / a[i][i];
  }
  return (x: number) => coef.reduce((s, c, i) => s + c * Math.pow(x, i), 0);
}

function sample(seed: number) {
  const r = rng(seed);
  const xs = Array.from({ length: N_TRAIN }, (_, i) => -0.95 + (1.9 * (i + 0.2 + 0.6 * r())) / N_TRAIN);
  const ys = xs.map((x) => truth(x) + NOISE * gauss(r));
  return { xs, ys };
}

const W = 640;
const H = 250;
const PAD = { l: 40, r: 12, t: 12, b: 26 };

export function Overfitting() {
  const [deg, setDeg] = useState(3);
  const [seed, setSeed] = useState(3);

  const errors = useMemo(() => {
    const testR = rng(999);
    const tx = Array.from({ length: 100 }, () => -0.95 + 1.9 * testR());
    return Array.from({ length: MAX_DEG + 1 }, (_, d) => {
      let tr = 0;
      let te = 0;
      for (let s = 0; s < SETS; s++) {
        const { xs, ys } = sample(100 + s);
        const f = fit(xs, ys, d);
        tr += xs.reduce((acc, x, i) => acc + (f(x) - ys[i]) ** 2, 0) / N_TRAIN;
        const r = rng(5000 + s);
        te += tx.reduce((acc, x) => acc + (f(x) - (truth(x) + NOISE * gauss(r))) ** 2, 0) / tx.length;
      }
      return { d, train: tr / SETS, test: te / SETS };
    });
  }, []);

  const { xs, ys } = useMemo(() => sample(seed), [seed]);
  const f = useMemo(() => fit(xs, ys, deg), [xs, ys, deg]);

  const x = (v: number) => PAD.l + ((v + 1) / 2) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((2 - Math.max(-2, Math.min(2, v))) / 4) * (H - PAD.t - PAD.b);
  const curve: string[] = [];
  const truthPts: string[] = [];
  for (let i = 0; i <= 200; i++) {
    const v = -1 + (2 * i) / 200;
    curve.push(`${x(v).toFixed(1)},${y(f(v)).toFixed(1)}`);
    truthPts.push(`${x(v).toFixed(1)},${y(truth(v)).toFixed(1)}`);
  }

  const EH = 190;
  const eMax = 0.6;
  const ex = (d: number) => PAD.l + (d / MAX_DEG) * (W - PAD.l - PAD.r);
  const ey = (v: number) => PAD.t + (1 - Math.min(v, eMax) / eMax) * (EH - PAD.t - 30);
  const best = errors.reduce((p, c) => (c.test < p.test ? c : p));
  const now = errors[deg];

  return (
    <Frame
      title="Overfitting: when a better fit predicts worse"
      caption="A model, not data. Ten noisy points come from the grey curve. The blue curve is a polynomial fitted to them; higher degree means a more flexible curve. The lower chart averages 150 fresh sets of ten points."
    >
      <Slider label="Flexibility (degree)" value={deg} min={0} max={MAX_DEG} step={1} onChange={setDeg} />
      <div className="mt-1 flex justify-end">
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="text-sm text-accent underline underline-offset-2">
          Draw ten new points
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-1 w-full"
        role="img"
        aria-label={`Ten noisy points with a degree ${deg} polynomial fitted to them. Average error on the training points ${now.train.toFixed(2)}, on new points ${now.test.toFixed(2)}.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        <polyline points={truthPts.join(" ")} fill="none" stroke={C.soft} strokeWidth="2" strokeDasharray="5 4" />
        <polyline points={curve.join(" ")} fill="none" stroke={C.a} strokeWidth="2.5" />
        {xs.map((v, i) => (
          <circle key={i} cx={x(v)} cy={y(ys[i])} r={5} fill={C.b} />
        ))}
      </svg>
      <svg
        viewBox={`0 0 ${W} ${EH}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Average error by degree. Training error falls steadily. Error on new points is lowest at degree ${best.d}.`}
      >
        {[0, 0.2, 0.4, 0.6].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={ey(g)} y2={ey(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={ey(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        {errors.map((e) => (
          <text key={e.d} x={ex(e.d)} y={EH - 12} textAnchor="middle" fontSize="11" fill={e.d === deg ? "currentColor" : C.soft} fontWeight={e.d === deg ? 700 : 400}>
            {e.d}
          </text>
        ))}
        <polyline points={errors.map((e) => `${ex(e.d)},${ey(e.train)}`).join(" ")} fill="none" stroke={C.good} strokeWidth="2.5" />
        <polyline points={errors.map((e) => `${ex(e.d)},${ey(e.test)}`).join(" ")} fill="none" stroke={C.bad} strokeWidth="2.5" />
        <line x1={ex(deg)} x2={ex(deg)} y1={PAD.t} y2={EH - 30} stroke="currentColor" strokeOpacity={0.3} />
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.good }} /> error on the ten training points: {now.train.toFixed(2)}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.bad }} /> error on new points: {now.test > eMax ? `${eMax}+` : now.test.toFixed(2)}
        </span>
        <span className="text-muted">Lowest error on new points at degree {best.d}.</span>
      </div>
    </Frame>
  );
}
