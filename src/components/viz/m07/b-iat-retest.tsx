"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Simulation of test-retest reliability: each invented person takes the same test twice and
// the two scores correlate at the chosen r. Shows how much individual standings move.
const N = 200;

function simulate(r: number, seed: number) {
  const rand = rng(seed);
  const pts: [number, number][] = [];
  const a = Math.sqrt(r);
  const b = Math.sqrt(1 - r);
  for (let i = 0; i < N; i++) {
    const trait = gauss(rand);
    pts.push([a * trait + b * gauss(rand), a * trait + b * gauss(rand)]);
  }
  const rankCut = (vals: number[]) => [...vals].sort((p, q) => p - q)[Math.floor(N * 0.75)];
  const c1 = rankCut(pts.map((p) => p[0]));
  const c2 = rankCut(pts.map((p) => p[1]));
  const top1 = pts.filter((p) => p[0] >= c1);
  const stay = top1.filter((p) => p[1] >= c2).length;
  const median2 = [...pts.map((q) => q[1])].sort((x, y) => x - y)[N / 2];
  const bottomHalf = top1.filter((p) => p[1] < median2).length;
  return { pts, c1, c2, top: top1.length, stay, bottomHalf };
}

const PRESETS = [
  { label: "Implicit measures, r = .54", r: 0.54 },
  { label: "Explicit measures, r = .75", r: 0.75 },
  { label: "IAT summary value, r = .44", r: 0.44 },
];

const W = 360;
const H = 300;
const PAD = 26;

export function IatRetestNoise() {
  const [r, setR] = useState(0.54);
  const [seed, setSeed] = useState(3);
  const s = useMemo(() => simulate(r, seed), [r, seed]);
  const lim = 3.2;
  const sx = (v: number) => PAD + ((Math.max(-lim, Math.min(lim, v)) + lim) / (2 * lim)) * (W - 2 * PAD);
  const sy = (v: number) => H - PAD - ((Math.max(-lim, Math.min(lim, v)) + lim) / (2 * lim)) * (H - 2 * PAD);
  const pctStay = Math.round((s.stay / s.top) * 100);
  return (
    <Frame
      title="Try it: take the same test twice"
      caption="A simulation of 200 invented people, not real IAT data. The .54 and .75 values are the weighted averages Gawronski and colleagues (2017) found for implicit and explicit measures; .44 is a test-retest value for the IAT listed in a replication database (a secondary source). Orange dots were in the top quarter the first time."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill key={p.label} active={Math.abs(r - p.r) < 0.001} onClick={() => setR(p.r)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider label="Test-retest correlation" value={r} min={0.1} max={0.95} step={0.01} onChange={setR} format={(v) => v.toFixed(2)} />
      </div>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[3fr_2fr]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          aria-label={`Simulated first and second test scores for ${N} people with test-retest correlation ${r.toFixed(2)}. Of the ${s.top} people in the top quarter the first time, ${s.stay} (${pctStay}%) were in the top quarter again.`}
        >
          <rect x={PAD} y={PAD} width={W - 2 * PAD} height={H - 2 * PAD} fill="none" stroke={C.grid} />
          <line x1={sx(s.c1)} x2={sx(s.c1)} y1={PAD} y2={H - PAD} stroke={C.soft} strokeDasharray="3 4" />
          <line x1={PAD} x2={W - PAD} y1={sy(s.c2)} y2={sy(s.c2)} stroke={C.soft} strokeDasharray="3 4" />
          {s.pts.map(([x, y], i) => (
            <circle key={i} cx={sx(x)} cy={sy(y)} r={2.8} fill={x >= s.c1 ? C.b : C.a} opacity={x >= s.c1 ? 0.85 : 0.4} />
          ))}
          <text x={W / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
            first score →
          </text>
          <text x={10} y={H / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 10 ${H / 2})`}>
            second score →
          </text>
          <text x={W - PAD - 4} y={PAD + 14} textAnchor="end" fontSize="11" fill={C.soft}>
            top quarter both times
          </text>
        </svg>
        <div className="text-sm">
          <p>
            Of the <strong className="tabular-nums">{s.top}</strong> people in the top quarter the first time,
          </p>
          <p className="mt-1">
            <strong className="text-lg tabular-nums">{pctStay}%</strong> were in the top quarter again,
          </p>
          <p className="mt-1">
            and <strong className="tabular-nums">{s.bottomHalf}</strong> dropped into the bottom half.
          </p>
          <button type="button" className="mt-3 text-accent underline underline-offset-2" onClick={() => setSeed((v) => v + 1)}>
            Run with new people
          </button>
        </div>
      </div>
    </Frame>
  );
}
