"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, pct, rng } from "../shared";

// Model, not data. Part 1: each simulated person carries 0, 1 or 2 copies of the
// "raising" version of each variant (each copy 50% likely), and every copy adds the same
// tiny amount. Part 2: an outcome is built so that the score explains a chosen share of
// its variance; the rest is everything else (other genes, environment, chance).

const PEOPLE = 1500;
const COUNTS = [1, 2, 5, 20, 100, 1000];

function scoreHistogram(m: number) {
  const rand = rng(7 + m);
  const sums = new Array<number>(PEOPLE);
  for (let i = 0; i < PEOPLE; i++) {
    let s = 0;
    for (let j = 0; j < 2 * m; j++) if (rand() < 0.5) s++;
    sums[i] = s;
  }
  // standardise to mean 0, sd 1 for display: mean m, variance m/2
  const sd = Math.sqrt(m / 2);
  const z = sums.map((s) => (s - m) / sd);
  const BINS = 31;
  const lo = -3.5;
  const hi = 3.5;
  const bins = new Array<number>(BINS).fill(0);
  if (m <= 5) {
    // few possible values: one bar per value
    const vals = Array.from({ length: 2 * m + 1 }, (_, k) => k);
    const counts = vals.map((v) => sums.filter((s) => s === v).length);
    return { discrete: true as const, vals: vals.map((v) => (v - m) / sd), counts };
  }
  for (const v of z) {
    const b = Math.floor(((v - lo) / (hi - lo)) * BINS);
    if (b >= 0 && b < BINS) bins[b]++;
  }
  return { discrete: false as const, bins, lo, hi };
}

function people(r2: number) {
  const rand = rng(99);
  const r = Math.sqrt(r2);
  const out: [number, number][] = [];
  for (let i = 0; i < 400; i++) {
    const g = gauss(rand);
    const y = r * g + Math.sqrt(1 - r2) * gauss(rand);
    out.push([g, y]);
  }
  return out;
}

export function PolygenicScoreSimulator() {
  const [m, setM] = useState(1);
  const [r2, setR2] = useState(0.12);
  const hist = useMemo(() => scoreHistogram(m), [m]);
  const pts = useMemo(() => people(r2), [r2]);

  // Part 1 geometry
  const W = 640;
  const H = 200;
  const PAD = { l: 20, r: 20, t: 10, b: 28 };
  const xs = (v: number) => PAD.l + ((v + 3.5) / 7) * (W - PAD.l - PAD.r);

  // Part 2 stats
  const sorted = [...pts].sort((a, b) => a[0] - b[0]);
  const fifth = Math.floor(sorted.length / 5);
  const bottom = sorted.slice(0, fifth);
  const top = sorted.slice(-fifth);
  const share = (g: [number, number][]) => g.filter((p) => p[1] > 0).length / g.length;
  const topAbove = share(top);
  const bottomAbove = share(bottom);
  const S = 300;
  const m2 = 24;
  const sc = (v: number) => m2 + ((Math.max(-3, Math.min(3, v)) + 3) / 6) * (S - 2 * m2);
  const cut = { lo: sorted[fifth - 1][0], hi: sorted[sorted.length - fifth][0] };

  return (
    <Frame
      title="Try it: how a polygenic score is built, and how much it predicts"
      caption="A model, not data. Part 1 shows why adding up many tiny genetic effects produces a smooth bell curve of scores. Part 2 builds people whose outcome is only partly predicted by their score. The 12% and 16% buttons mark the range of the share of variation in educational attainment that the best score explained in people of European ancestry (Okbay and colleagues 2022)."
    >
      <p className="text-sm font-semibold">1. Add variants</p>
      <p className="mt-1 text-sm text-muted">Each person carries 0, 1 or 2 copies of the score-raising version of each variant. Every copy adds the same tiny amount.</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {COUNTS.map((c) => (
          <Pill key={c} active={m === c} onClick={() => setM(c)}>
            {c === 1 ? "1 variant" : `${c.toLocaleString()} variants`}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Histogram of simulated scores for ${PEOPLE} people with ${m} variant${m === 1 ? "" : "s"}. ${m <= 5 ? "Only a few distinct score values are possible." : "The scores form a smooth bell curve."}`}>
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        {hist.discrete
          ? (() => {
              const max = Math.max(...hist.counts);
              return hist.vals.map((v, i) => {
                const h = (hist.counts[i] / max) * (H - PAD.t - PAD.b);
                return <rect key={i} x={xs(v) - 14} y={H - PAD.b - h} width={28} height={h} fill={C.a} rx={3} />;
              });
            })()
          : (() => {
              const max = Math.max(...hist.bins);
              const bw = (W - PAD.l - PAD.r) / hist.bins.length;
              return hist.bins.map((n, i) => {
                const h = (n / max) * (H - PAD.t - PAD.b);
                return <rect key={i} x={PAD.l + i * bw + 1} y={H - PAD.b - h} width={bw - 2} height={h} fill={C.a} rx={2} />;
              });
            })()}
        <text x={PAD.l} y={H - 8} fontSize="11" fill={C.soft}>
          lower score
        </text>
        <text x={W - PAD.r} y={H - 8} textAnchor="end" fontSize="11" fill={C.soft}>
          higher score
        </text>
      </svg>

      <p className="mt-5 text-sm font-semibold">2. Predict an outcome</p>
      <p className="mt-1 text-sm text-muted">Each dot is a person. Across is their score; up is the outcome. Set how much of the variation in the outcome the score explains.</p>
      <div className="mt-2">
        <Slider label="Variance explained by the score" value={r2} min={0.01} max={0.6} step={0.01} onChange={setR2} format={(v) => pct(v)} />
      </div>
      <div className="mt-1 flex flex-wrap gap-2 text-sm">
        <Pill active={Math.abs(r2 - 0.12) < 1e-9} onClick={() => setR2(0.12)}>
          12% (low end for education today)
        </Pill>
        <Pill active={Math.abs(r2 - 0.16) < 1e-9} onClick={() => setR2(0.16)}>
          16% (high end)
        </Pill>
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-[minmax(0,300px)_1fr]">
        <svg viewBox={`0 0 ${S} ${S}`} className="w-full" role="img" aria-label={`Scatter of 400 simulated people. The score explains ${pct(r2)} of the outcome. ${pct(topAbove)} of the top fifth by score are above average on the outcome, and so are ${pct(bottomAbove)} of the bottom fifth.`}>
          <rect x={m2} y={m2} width={S - 2 * m2} height={S - 2 * m2} fill="none" stroke={C.grid} />
          <line x1={m2} x2={S - m2} y1={S - sc(0)} y2={S - sc(0)} stroke={C.soft} strokeDasharray="4 4" />
          <rect x={m2} y={m2} width={sc(cut.lo) - m2} height={S - 2 * m2} fill={C.grid} />
          <rect x={sc(cut.hi)} y={m2} width={S - m2 - sc(cut.hi)} height={S - 2 * m2} fill={C.grid} />
          {pts.map(([g, y], i) => (
            <circle key={i} cx={sc(g)} cy={S - sc(y)} r={2.6} fill={g >= cut.hi ? C.a : g <= cut.lo ? C.b : C.soft} opacity={0.7} />
          ))}
          <text x={S / 2} y={S - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
            polygenic score
          </text>
          <text x={10} y={S / 2} transform={`rotate(-90 10 ${S / 2})`} textAnchor="middle" fontSize="11" fill={C.soft}>
            outcome
          </text>
        </svg>
        <div className="space-y-3 text-sm">
          <p>
            <span className="inline-block h-3 w-3 rounded-full align-middle" style={{ background: C.a }} /> Top fifth by score: <strong className="tabular-nums">{pct(topAbove)}</strong> are above average on the
            outcome.
          </p>
          <p>
            <span className="inline-block h-3 w-3 rounded-full align-middle" style={{ background: C.b }} /> Bottom fifth by score: <strong className="tabular-nums">{pct(bottomAbove)}</strong> are{" "}
            <em>also</em> above average.
          </p>
          <p className="text-muted">The dashed line is the average outcome. The groups differ on average, but at realistic values many people with low scores outdo many with high scores.</p>
        </div>
      </div>
    </Frame>
  );
}
