"use client";

import { useMemo, useRef, useState } from "react";
import { C, Frame, Pill, Slider, gauss, phi, pct, rng } from "../shared";

const normPdf = (x: number, m: number) => Math.exp(-((x - m) ** 2) / 2) / Math.sqrt(2 * Math.PI);

const OV_LO = -4;
const OV_HI = 6;

// Model, not data: two groups whose scores follow bell curves with the same spread (SD = 1),
// whose averages are d standard deviations apart.
export function EffectSizeOverlap() {
  const [d, setD] = useState(0.5);
  const W = 640;
  const H = 240;
  const PAD = { l: 20, r: 20, t: 16, b: 34 };
  const lo = OV_LO;
  const hi = OV_HI;
  const x = (v: number) => PAD.l + ((v - lo) / (hi - lo)) * (W - PAD.l - PAD.r);
  const peak = normPdf(0, 0);
  const y = (p: number) => PAD.t + (1 - p / (peak * 1.08)) * (H - PAD.t - PAD.b);

  const xs = useMemo(() => Array.from({ length: 201 }, (_, i) => OV_LO + (i / 200) * (OV_HI - OV_LO)), []);
  const curve = (m: number) => xs.map((v) => `${x(v)},${y(normPdf(v, m))}`).join(" ");
  const overlapPath =
    `M ${x(lo)} ${y(0)} ` + xs.map((v) => `L ${x(v)} ${y(Math.min(normPdf(v, 0), normPdf(v, d)))}`).join(" ") + ` L ${x(hi)} ${y(0)} Z`;

  const overlap = 2 * phi(-d / 2);
  const superiority = phi(d / Math.SQRT2);
  const u3 = phi(d);

  return (
    <Frame
      title="Try it: what an effect size looks like"
      caption="A mathematical model, not data from a study: both groups' scores follow bell curves with the same spread. Even large effects leave the two groups overlapping a great deal."
    >
      <Slider label="Effect size (Cohen's d)" value={d} min={0} max={2} step={0.05} onChange={setD} format={(v) => v.toFixed(2)} />
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Two bell curves ${d.toFixed(2)} standard deviations apart. They overlap by ${pct(overlap)}. A random person from the higher group outscores a random person from the lower group ${pct(superiority)} of the time.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((t) => (
          <text key={t} x={x(t)} y={H - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
            {t === 0 ? "0 SD" : t}
          </text>
        ))}
        <path d={overlapPath} fill={C.grid} />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={curve(0)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={curve(d)} />
        <line x1={x(0)} x2={x(0)} y1={y(peak)} y2={y(0)} stroke={C.a} strokeDasharray="4 4" />
        <line x1={x(d)} x2={x(d)} y1={y(peak)} y2={y(0)} stroke={C.b} strokeDasharray="4 4" />
        <text x={x(0) - 6} y={y(peak) - 4} textAnchor="end" fontSize="12" fill={C.a}>
          Group A
        </text>
        <text x={x(d) + 6} y={y(peak) - 4} textAnchor="start" fontSize="12" fill={C.b}>
          Group B
        </text>
      </svg>
      <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg border border-line p-2">
          <dt className="text-muted">The two curves overlap by</dt>
          <dd className="text-lg font-semibold tabular-nums">{pct(overlap)}</dd>
        </div>
        <div className="rounded-lg border border-line p-2">
          <dt className="text-muted">Chance a random B person outscores a random A person</dt>
          <dd className="text-lg font-semibold tabular-nums">{pct(superiority)}</dd>
        </div>
        <div className="rounded-lg border border-line p-2">
          <dt className="text-muted">Share of group B above group A&apos;s average</dt>
          <dd className="text-lg font-semibold tabular-nums">{pct(u3)}</dd>
        </div>
      </dl>
    </Frame>
  );
}

type Run = { est: number; p: number };
const SIZES = [5, 10, 20, 50, 100, 200, 500];
const Z = 1.96;

// Simulation, not data. Each study compares two groups of n people whose true averages differ
// by d standard deviations. Simplified: the spread is treated as known, so the estimate of the
// difference is normal with standard error sqrt(2 / n) and the test is a two-sided z-test.
export function PValueSimulator() {
  const [d, setD] = useState(0.5);
  const [ni, setNi] = useState(2);
  const [runs, setRuns] = useState<Run[]>([]);
  const gen = useRef<() => number>(rng(7));
  const n = SIZES[ni];
  const se = Math.sqrt(2 / n);

  function run(k: number) {
    const out: Run[] = [];
    for (let i = 0; i < k; i++) {
      const est = d + se * gauss(gen.current);
      const p = 2 * (1 - phi(Math.abs(est / se)));
      out.push({ est, p });
    }
    setRuns((r) => [...r, ...out].slice(-5000));
  }
  function reset(nextD: number, nextNi: number) {
    setD(nextD);
    setNi(nextNi);
    setRuns([]);
  }

  const sig = runs.filter((r) => r.p < 0.05);
  const mean = (a: Run[]) => (a.length ? a.reduce((s, r) => s + r.est, 0) / a.length : NaN);
  const power = phi(d / se - Z) + phi(-d / se - Z);
  const recent = runs.slice(-20);

  const W = 640;
  const H = 300;
  const PAD = { l: 14, r: 86, t: 18, b: 30 };
  const lo = -2;
  const hi = 3;
  const x = (v: number) => PAD.l + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (W - PAD.l - PAD.r);
  const rowH = (H - PAD.t - PAD.b) / 20;

  const bins = Array.from({ length: 20 }, () => 0);
  for (const r of runs) bins[Math.min(19, Math.floor(r.p / 0.05))]++;
  const maxBin = Math.max(1, ...bins);
  const HH = 130;
  const HP = { l: 40, r: 14, t: 10, b: 30 };
  const bw = (W - HP.l - HP.r) / 20;

  const fmtP = (p: number) => (p < 0.001 ? "p < .001" : `p = ${p.toFixed(3).replace(/^0/, "")}`);
  const fmt = (v: number) => (Number.isNaN(v) ? "none yet" : v.toFixed(2));

  return (
    <Frame
      title="Try it: run the same experiment many times"
      caption="A simulation, not real data. Each study compares two groups with a known true difference. Simplified: the spread of scores is treated as known, so the test is a z-test. The pattern (jumping p-values, false positives at an effect of 0, and inflated significant estimates in small studies) is what statisticians find with real tests too."
    >
      <div className="space-y-2">
        <Slider label="True effect (d)" value={d} min={0} max={1} step={0.05} onChange={(v) => reset(v, ni)} format={(v) => v.toFixed(2)} />
        <Slider label="People per group" value={ni} min={0} max={SIZES.length - 1} step={1} onChange={(v) => reset(d, v)} format={(v) => String(SIZES[v])} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Pill onClick={() => run(1)}>Run 1 study</Pill>
        <Pill onClick={() => run(20)}>Run 20</Pill>
        <Pill onClick={() => run(500)}>Run 500</Pill>
        <Pill onClick={() => setRuns([])}>Clear</Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`The last ${recent.length} simulated studies, each shown as an estimate with a 95% confidence interval. True effect ${d.toFixed(2)}, ${n} people per group. ${recent.filter((r) => r.p < 0.05).length} of them are significant.`}
      >
        {[-2, -1, 0, 1, 2, 3].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} stroke={t === 0 ? "currentColor" : C.grid} strokeOpacity={t === 0 ? 0.5 : 1} />
            <text x={x(t)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t === 0 ? "0 (no effect)" : t}
            </text>
          </g>
        ))}
        <line x1={x(d)} x2={x(d)} y1={PAD.t - 6} y2={H - PAD.b} stroke={C.b} strokeWidth="2" strokeDasharray="5 4" />
        <text x={x(d)} y={PAD.t - 8} textAnchor="middle" fontSize="11" fill={C.b}>
          true effect
        </text>
        {recent.length === 0 && (
          <text x={(PAD.l + W - PAD.r) / 2} y={H / 2} textAnchor="middle" fontSize="13" fill={C.soft}>
            Press a Run button to simulate studies.
          </text>
        )}
        {recent.map((r, i) => {
          const cy = PAD.t + rowH * i + rowH / 2;
          const s = r.p < 0.05;
          const col = s ? C.a : C.soft;
          return (
            <g key={runs.length - recent.length + i}>
              <line x1={x(r.est - Z * se)} x2={x(r.est + Z * se)} y1={cy} y2={cy} stroke={col} strokeWidth="2" />
              <circle cx={x(r.est)} cy={cy} r={3.5} fill={col} />
              <text x={W - PAD.r + 8} y={cy + 4} fontSize="11" fill={s ? C.a : C.soft} fontWeight={s ? 700 : 400}>
                {fmtP(r.p)}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-xs text-muted">
        Each row is one study: dot = its estimate, line = its 95% confidence interval. Blue = significant (p &lt; .05). Newest at the bottom; only the last 20 are shown.
      </p>

      <svg
        viewBox={`0 0 ${W} ${HH}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Histogram of p-values from all ${runs.length} simulated studies. ${sig.length} fell below .05.`}
      >
        {bins.map((b, i) => {
          const h = (b / maxBin) * (HH - HP.t - HP.b);
          return <rect key={i} x={HP.l + i * bw + 1} y={HH - HP.b - h} width={bw - 2} height={h} fill={i === 0 ? C.a : C.grid} rx="2" />;
        })}
        <line x1={HP.l} x2={W - HP.r} y1={HH - HP.b} y2={HH - HP.b} stroke={C.soft} />
        {[0, 0.05, 0.25, 0.5, 0.75, 1].map((t) => (
          <text key={t} x={HP.l + (t / 0.05) * bw} y={HH - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
            {t === 0 ? "0" : String(t).replace(/^0/, "")}
          </text>
        ))}
        <text x={HP.l - 6} y={HP.t + 10} textAnchor="end" fontSize="11" fill={C.soft}>
          count
        </text>
      </svg>
      <p className="mt-1 text-xs text-muted">All p-values so far. The blue bar is p below .05.</p>

      <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        <div className="rounded-lg border border-line p-2">
          <dt className="text-muted">Significant studies</dt>
          <dd className="font-semibold tabular-nums">
            {sig.length} of {runs.length} {runs.length > 0 && `(${pct(sig.length / runs.length)})`}
          </dd>
          <dd className="text-xs text-muted">Power for this setting: {pct(power)}{d === 0 && " (with no true effect, every significant result is a false positive)"}</dd>
        </div>
        <div className="rounded-lg border border-line p-2">
          <dt className="text-muted">Average estimate, true effect {d.toFixed(2)}</dt>
          <dd className="tabular-nums">
            All studies: <strong>{fmt(mean(runs))}</strong> · significant only: <strong>{fmt(mean(sig))}</strong>
          </dd>
        </div>
      </dl>
    </Frame>
  );
}
