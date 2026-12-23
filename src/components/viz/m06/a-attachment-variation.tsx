"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

const W = 640;
const H = 240;
const PAD = { l: 30, r: 14, t: 14, b: 34 };
const COUNTRIES = 8;
const PER = 4; // 8 countries x 4 = 32 samples, as in the meta-analysis

// Illustrative simulation. Each country gets a true average, each sample within it varies
// around that average. The slider sets how big the within-country spread is relative to the
// between-country spread. Only the counts (32 samples, 8 countries) and the ratio of about
// 1.5 come from van IJzendoorn and Kroonenberg (1988); the values are invented.
function simulate(ratio: number, seed: number) {
  const r = rng(seed);
  const between = 1;
  const out: { country: number; v: number }[] = [];
  const means: number[] = [];
  for (let c = 0; c < COUNTRIES; c++) {
    const m = gauss(r) * between;
    means.push(m);
    for (let s = 0; s < PER; s++) out.push({ country: c, v: m + gauss(r) * between * ratio });
  }
  return { samples: out, means };
}

export function AttachmentWithinBetween() {
  const [ratio, setRatio] = useState(1.5);
  const [seed, setSeed] = useState(3);
  const { samples, means } = useMemo(() => simulate(ratio, seed), [ratio, seed]);
  const lo = Math.min(...samples.map((s) => s.v), ...means) - 0.3;
  const hi = Math.max(...samples.map((s) => s.v), ...means) + 0.3;
  const colW = (W - PAD.l - PAD.r) / COUNTRIES;
  const y = (v: number) => PAD.t + (1 - (v - lo) / (hi - lo)) * (H - PAD.t - PAD.b);

  // how often a randomly chosen sample from one country sits above a sample from a country whose average is higher
  let flips = 0;
  let pairs = 0;
  for (const a of samples)
    for (const b of samples)
      if (means[a.country] < means[b.country]) {
        pairs++;
        if (a.v > b.v) flips++;
      }
  const flipShare = pairs ? flips / pairs : 0;

  return (
    <Frame
      title="Where do attachment differences lie: between countries or within them?"
      caption="An illustrative simulation, not the real data. Only the structure (32 samples from 8 countries) and the finding that differences within countries were nearly 1.5 times larger than differences between them come from the 1988 meta-analysis. The real paper compared whole distributions of A, B and C classifications; this picture simplifies that to one score."
    >
      <Slider label="Within-country spread ÷ between-country spread" value={ratio} min={0.2} max={3} step={0.1} onChange={setRatio} format={(v) => `${v.toFixed(1)}×`} />
      <div className="mt-1 flex flex-wrap gap-2 text-sm">
        <button type="button" onClick={() => setRatio(1.5)} className="rounded-full border border-line px-3 py-1 hover:border-foreground/40">
          Set to the meta-analysis value (about 1.5)
        </button>
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="text-accent underline underline-offset-2">
          New random samples
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Simulated samples from 8 countries, 4 per country, with within-country spread ${ratio.toFixed(1)} times the between-country spread. A sample from a lower-average country beats a sample from a higher-average country in ${Math.round(flipShare * 100)}% of comparisons.`}
      >
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke={C.soft} />
        <text x={PAD.l - 8} y={PAD.t + 8} textAnchor="end" fontSize="11" fill={C.soft}>
          more
        </text>
        <text x={PAD.l - 8} y={H - PAD.b} textAnchor="end" fontSize="11" fill={C.soft}>
          less
        </text>
        <text x={14} y={H / 2} fontSize="11" fill={C.soft} transform={`rotate(-90 14 ${H / 2})`} textAnchor="middle">
          share secure
        </text>
        {means.map((m, c) => {
          const cx = PAD.l + colW * c + colW / 2;
          return (
            <g key={c}>
              <line x1={cx - colW / 2 + 8} x2={cx + colW / 2 - 8} y1={y(m)} y2={y(m)} stroke={C.b} strokeWidth="2.5" />
              <text x={cx} y={H - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
                Country {c + 1}
              </text>
            </g>
          );
        })}
        {samples.map((s, k) => {
          const cx = PAD.l + colW * s.country + colW / 2 + ((k % PER) - 1.5) * 9;
          return <circle key={k} cx={cx} cy={y(s.v)} r={5} fill={C.a} opacity={0.85} />;
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full" style={{ background: C.a }} /> one sample
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-0.5 w-4" style={{ background: C.b }} /> country average
        </span>
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        Pick a sample from a country with a lower average and one from a country with a higher average. The &quot;lower&quot; country&apos;s sample comes out higher{" "}
        <strong className="tabular-nums">{Math.round(flipShare * 100)}%</strong> of the time.{" "}
        {ratio >= 1
          ? "With this much variation inside each country, one sample tells you little about a country's typical pattern."
          : "With countries this distinct, a single sample would tell you a lot about its country. That is not what the data showed."}
      </p>
    </Frame>
  );
}
