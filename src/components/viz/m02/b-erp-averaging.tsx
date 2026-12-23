"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

const T0 = -100;
const T1 = 800;
const STEP = 4;
const TIMES = Array.from({ length: (T1 - T0) / STEP + 1 }, (_, i) => T0 + i * STEP);
const MAX_TRIALS = 200;
const W = 640;
const H = 260;
const PAD = { l: 48, r: 12, t: 14, b: 34 };
const YMAX = 14;

const bump = (t: number, mu: number, sd: number, a: number) => a * Math.exp(-((t - mu) ** 2) / (2 * sd * sd));

// Invented waveform with an N400-like dip, in microvolts. Not real data.
function trueWave(t: number, odd: boolean) {
  if (t < 0) return 0;
  return bump(t, 100, 25, 2) + bump(t, 170, 30, -2.5) + bump(t, 260, 50, 2) + bump(t, 400, 75, odd ? -6 : -1.5);
}

function makeTrials(seed: number, odd: boolean) {
  const r = rng(seed);
  const trials: number[][] = [];
  for (let k = 0; k < MAX_TRIALS; k++) {
    let v = gauss(r) * 9;
    trials.push(
      TIMES.map((t) => {
        v = 0.92 * v + 0.39 * 9 * gauss(r); // slow, wandering background activity
        return trueWave(t, odd) + v;
      }),
    );
  }
  return trials;
}

function average(trials: number[][], n: number) {
  return TIMES.map((_, i) => {
    let s = 0;
    for (let k = 0; k < n; k++) s += trials[k][i];
    return s / n;
  });
}

export function ErpAveraging() {
  const [n, setN] = useState(1);
  const [seed, setSeed] = useState(7);
  const [showTrue, setShowTrue] = useState(false);
  const [both, setBoth] = useState(false);
  const odd = useMemo(() => makeTrials(seed, true), [seed]);
  const exp = useMemo(() => makeTrials(seed + 1000, false), [seed]);
  const avgOdd = useMemo(() => average(odd, n), [odd, n]);
  const avgExp = useMemo(() => average(exp, n), [exp, n]);

  const x = (t: number) => PAD.l + ((t - T0) / (T1 - T0)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((YMAX - Math.max(-YMAX, Math.min(YMAX, v))) / (2 * YMAX)) * (H - PAD.t - PAD.b);
  const path = (vals: number[]) => vals.map((v, i) => `${x(TIMES[i])},${y(v)}`).join(" ");
  const at400 = avgOdd[TIMES.indexOf(400)];

  return (
    <Frame
      title="The averaging trick: an ERP emerges from noise"
      caption="A simulation, not real recordings. Each trial is an invented N400-like waveform buried in random background activity. Averaging shrinks the noise roughly in proportion to one over the square root of the number of trials, while the response locked to the word stays."
    >
      <Slider label="Trials averaged" value={n} min={1} max={MAX_TRIALS} step={1} onChange={setN} />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Pill active={both} onClick={() => setBoth(!both)}>
          {both ? "Hide" : "Compare with"} expected-word trials
        </Pill>
        <Pill active={showTrue} onClick={() => setShowTrue(!showTrue)}>
          {showTrue ? "Hide" : "Reveal"} the hidden true signal
        </Pill>
        <Pill onClick={() => setSeed(seed + 1)}>New random trials</Pill>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Average of ${n} trial${n === 1 ? "" : "s"} for an odd final word. At 400 milliseconds the average is ${at400.toFixed(1)} microvolts.`}
      >
        {[-10, -5, 0, 5, 10].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={g === 0 ? C.soft : C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {[0, 200, 400, 600, 800].map((t) => (
          <text key={t} x={x(t)} y={H - 16} textAnchor="middle" fontSize="11" fill={C.soft}>
            {t} ms
          </text>
        ))}
        <line x1={x(0)} x2={x(0)} y1={PAD.t} y2={H - PAD.b} stroke={C.soft} strokeDasharray="3 3" />
        <text x={x(0) + 4} y={PAD.t + 10} fontSize="10" fill={C.soft}>word appears</text>
        <rect x={x(330)} y={PAD.t} width={x(470) - x(330)} height={H - PAD.t - PAD.b} fill={C.b} fillOpacity="0.07" />
        <text x={x(400)} y={H - PAD.b - 4} textAnchor="middle" fontSize="10" fill={C.soft}>N400 window</text>
        <text x="8" y={PAD.t + 10} fontSize="10" fill={C.soft}>µV</text>

        {n <= 20 &&
          odd.slice(0, Math.min(n, 8)).map((tr, k) => <polyline key={k} fill="none" stroke={C.b} strokeOpacity="0.18" strokeWidth="1" points={path(tr)} />)}
        {both && <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={path(avgExp)} />}
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={path(avgOdd)} />
        {showTrue && (
          <>
            <polyline fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" points={path(TIMES.map((t) => trueWave(t, true)))} />
            {both && <polyline fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="5 4" points={path(TIMES.map((t) => trueWave(t, false)))} />}
          </>
        )}
      </svg>

      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: C.b }} /> Odd final word (&quot;...bread with socks&quot;)
        </span>
        {both && (
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: C.a }} /> Expected final word
          </span>
        )}
        <span className="text-muted">Noise left: about {Math.round(100 / Math.sqrt(n))}% of a single trial&apos;s</span>
      </div>
    </Frame>
  );
}
