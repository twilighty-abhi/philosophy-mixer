"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, gauss, pct, rng } from "../shared";

const W = 640;
const H = 300;
const PAD = { l: 40, r: 12, t: 14, b: 36 };
const LIM = 3;

const STRENGTHS = [
  { key: "meta", r: 0.39, label: "r = .39 (meta-analysis average)" },
  { key: "teach", r: 0.76, label: "r = .76 (13 college teachers)" },
  { key: "none", r: 0, label: "r = 0 (no information)" },
];
const SIZES = [13, 200];

function corr(xs: number[], ys: number[]) {
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
    syy += (ys[i] - my) ** 2;
  }
  return sxy / Math.sqrt(sxx * syy);
}

// Simulated people: x is the judge's thin-slice rating, y is the criterion (for example
// end-of-term student ratings), both standardised. The true correlation is set by the learner.
function draw(r: number, n: number, seed: number) {
  const rand = rng(seed);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < n; i++) {
    const x = gauss(rand);
    xs.push(x);
    ys.push(r * x + Math.sqrt(1 - r * r) * gauss(rand));
  }
  return { xs, ys };
}

function topQuarterHit(xs: number[], ys: number[]) {
  const n = xs.length;
  const cut = (v: number[]) => [...v].sort((a, b) => b - a)[Math.max(0, Math.ceil(n / 4) - 1)];
  const cx = cut(xs);
  const cy = cut(ys);
  let picked = 0, hit = 0;
  for (let i = 0; i < n; i++) {
    if (xs[i] >= cx) {
      picked++;
      if (ys[i] >= cy) hit++;
    }
  }
  return picked ? hit / picked : 0;
}

export function ThinSliceScatter() {
  const [sKey, setSKey] = useState("meta");
  const [n, setN] = useState(13);
  const [seed, setSeed] = useState(7);
  const [history, setHistory] = useState<number[]>([]);
  const r = STRENGTHS.find((s) => s.key === sKey)!.r;
  const { xs, ys } = useMemo(() => draw(r, n, seed), [r, n, seed]);
  const sampleR = useMemo(() => corr(xs, ys), [xs, ys]);
  const hit = useMemo(() => topQuarterHit(xs, ys), [xs, ys]);

  const plotW = 420;
  const x = (v: number) => PAD.l + ((Math.max(-LIM, Math.min(LIM, v)) + LIM) / (2 * LIM)) * (plotW - PAD.l);
  const y = (v: number) => PAD.t + (1 - (Math.max(-LIM, Math.min(LIM, v)) + LIM) / (2 * LIM)) * (H - PAD.t - PAD.b);
  const stripX0 = plotW + 40;
  const stripX1 = W - PAD.r - 10;
  const sx = (v: number) => stripX0 + ((v + 1) / 2) * (stripX1 - stripX0);

  function reset(nextKey: string, nextN: number) {
    setSKey(nextKey);
    setN(nextN);
    setHistory([]);
  }

  function resample() {
    setHistory((h) => [...h.slice(-29), sampleR]);
    setSeed((s) => s + 1);
  }

  const shown = [...history, sampleR];

  return (
    <Frame
      title="Try it: accurate on average, or accurate about this person?"
      caption="A simulation, not real data. Each dot is an imaginary person: across is a judge's rating from a short silent clip, up is the yardstick it is checked against. The two correlations are the ones reported by Ambady and Rosenthal (1992, across 38 studies) and their 1993 teacher study (13 teachers). Resample a few times with 13 people to see how much a small study's result can wobble."
    >
      <div className="flex flex-wrap gap-2">
        {STRENGTHS.map((s) => (
          <Pill key={s.key} active={sKey === s.key} onClick={() => reset(s.key, n)}>
            {s.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">People in the study:</span>
        {SIZES.map((s) => (
          <Pill key={s} active={n === s} onClick={() => reset(sKey, s)}>
            {s}
          </Pill>
        ))}
        <button type="button" onClick={resample} className="rounded-full border border-line px-3 py-1 hover:border-foreground/40">
          Run the study again
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Scatter of ${n} simulated people with a true correlation of ${r.toFixed(2)}. This sample's correlation is ${sampleR.toFixed(2)}. Of the people the judge put in the top quarter, ${pct(hit)} were really in the top quarter.`}
      >
        {[-2, 0, 2].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <line x1={PAD.l} x2={plotW} y1={y(g)} y2={y(g)} stroke={C.grid} />
          </g>
        ))}
        <text x={(PAD.l + plotW) / 2} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
          Judge&apos;s rating from a short clip
        </text>
        <text x={14} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 14 ${(PAD.t + H - PAD.b) / 2})`}>
          Yardstick (criterion)
        </text>
        {xs.map((v, i) => (
          <circle key={i} cx={x(v)} cy={y(ys[i])} r={n > 50 ? 3 : 5} fill={C.a} fillOpacity={n > 50 ? 0.55 : 0.8} />
        ))}
        <line x1={x(-LIM)} x2={x(LIM)} y1={y(-LIM * r)} y2={y(LIM * r)} stroke={C.b} strokeWidth="2" strokeDasharray="6 4" />

        <text x={(stripX0 + stripX1) / 2} y={PAD.t + 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          Correlation found in each run
        </text>
        <line x1={stripX0} x2={stripX1} y1={150} y2={150} stroke={C.soft} />
        {[-1, 0, 1].map((t) => (
          <g key={t}>
            <line x1={sx(t)} x2={sx(t)} y1={145} y2={155} stroke={C.soft} />
            <text x={sx(t)} y={172} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t}
            </text>
          </g>
        ))}
        <line x1={sx(r)} x2={sx(r)} y1={110} y2={190} stroke={C.b} strokeDasharray="4 3" />
        <text x={sx(r)} y={204} textAnchor="middle" fontSize="10" fill={C.b}>
          true {r.toFixed(2)}
        </text>
        {shown.map((v, i) => (
          <circle key={i} cx={sx(v)} cy={150 - 10 - (i % 4) * 8} r={i === shown.length - 1 ? 5 : 3.5} fill={i === shown.length - 1 ? C.a : C.soft} />
        ))}
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        <p>
          Correlation in this run: <strong className="tabular-nums">{sampleR.toFixed(2)}</strong>
          <span className="text-muted"> · {shown.length} run{shown.length === 1 ? "" : "s"} shown</span>
        </p>
        <p>
          Judge&apos;s top quarter who really were top quarter: <strong className="tabular-nums">{pct(hit)}</strong>
          <span className="text-muted"> (pure guessing: about 25%)</span>
        </p>
      </div>
    </Frame>
  );
}
