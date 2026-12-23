"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, phi, rng } from "../shared";

const N = 2000;
const W = 640;
const H = 300;
const PAD = { l: 48, r: 16, t: 16, b: 44 };
const QUARTERS = ["Bottom", "Second", "Third", "Top"];

// Simulated people, not data. Each has a true skill. The test score is skill plus test noise.
// The self-estimate is a noisy reading of skill (the correlation slider), turned into a
// percentile and pushed up by a better-than-average shift. With the extra-noise option on,
// people in the lower half of skill read their own skill less accurately.
function simulate(r: number, shift: number, lowWorse: boolean, seed: number) {
  const rand = rng(seed);
  const people = Array.from({ length: N }, () => {
    const skill = gauss(rand);
    const score = skill + 0.5 * gauss(rand);
    const rr = lowWorse && skill < 0 ? r * 0.35 : r;
    const est = rr * skill + Math.sqrt(1 - rr * rr) * gauss(rand);
    return { score, perceived: Math.max(1, Math.min(99, 100 * phi(est) + shift)) };
  });
  const sorted = [...people].sort((a, b) => a.score - b.score);
  const withPct = sorted.map((p, i) => ({ ...p, actual: ((i + 0.5) / N) * 100 }));
  return QUARTERS.map((_, q) => {
    const xs = withPct.slice((q * N) / 4, ((q + 1) * N) / 4);
    return {
      actual: xs.reduce((s, p) => s + p.actual, 0) / xs.length,
      perceived: xs.reduce((s, p) => s + p.perceived, 0) / xs.length,
    };
  });
}

const PRESETS = [
  { label: "Noise only: everyone equally (in)accurate", r: 0.3, shift: 15, low: false },
  { label: "No better-than-average shift", r: 0.3, shift: 0, low: false },
  { label: "Accurate self-knowledge", r: 0.95, shift: 0, low: false },
  { label: "Low performers judge worse", r: 0.6, shift: 15, low: true },
];

export function DunningKrugerNoise() {
  const [r, setR] = useState(0.3);
  const [shift, setShift] = useState(15);
  const [low, setLow] = useState(false);
  const qs = useMemo(() => simulate(r, shift, low, 42), [r, shift, low]);
  const x = (q: number) => PAD.l + ((q + 0.5) / 4) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);

  return (
    <Frame
      title="Model: can noise alone draw the Dunning-Kruger graph?"
      caption="A simulation of 2,000 imaginary people, not real data. They are sorted into quarters by test score, as in the original paper. With the extra option off, every simulated person reads their own skill with exactly the same accuracy, yet the bottom quarter still overestimates and the top quarter underestimates. The grey marks show the original paper's bottom-quarter figures (12th percentile actual, 62nd estimated) for comparison."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.label}
            active={r === p.r && shift === p.shift && low === p.low}
            onClick={() => {
              setR(p.r);
              setShift(p.shift);
              setLow(p.low);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Self-estimate tracks skill (r)" value={r} min={0} max={0.95} step={0.05} onChange={setR} format={(v) => v.toFixed(2)} />
        <Slider label="Better-than-average shift" value={shift} min={0} max={25} step={1} onChange={setShift} format={(v) => `+${v}`} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={low} onChange={(e) => setLow(e.target.checked)} />
          <span>Lower-skill people also read their own skill less accurately</span>
        </label>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Mean percentile by test-score quarter. ${qs
          .map((d, q) => `${QUARTERS[q]} quarter: actual ${Math.round(d.actual)}, self-estimated ${Math.round(d.perceived)}`)
          .join(". ")}.`}
      >
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <text x={14} y={(H - PAD.b + PAD.t) / 2} fontSize="11" fill={C.soft} transform={`rotate(-90 14 ${(H - PAD.b + PAD.t) / 2})`} textAnchor="middle">
          percentile
        </text>
        {QUARTERS.map((qn, q) => (
          <text key={qn} x={x(q)} y={H - 24} textAnchor="middle" fontSize="11" fill={C.soft}>
            {qn} quarter
          </text>
        ))}
        <text x={(W + PAD.l) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          grouped by actual test score
        </text>
        <line x1={x(0) - 14} x2={x(0) + 14} y1={y(12)} y2={y(12)} stroke={C.soft} strokeWidth="3" />
        <line x1={x(0) - 14} x2={x(0) + 14} y1={y(62)} y2={y(62)} stroke={C.soft} strokeWidth="3" strokeDasharray="4 3" />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={qs.map((d, q) => `${x(q)},${y(d.actual)}`).join(" ")} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={qs.map((d, q) => `${x(q)},${y(d.perceived)}`).join(" ")} />
        {qs.map((d, q) => (
          <g key={q}>
            <circle cx={x(q)} cy={y(d.actual)} r="5" fill={C.a} />
            <circle cx={x(q)} cy={y(d.perceived)} r="5" fill={C.b} />
          </g>
        ))}
        <text x={x(3) + 10} y={y(qs[3].actual) - 8} fontSize="11" fill={C.a} textAnchor="end">
          actual
        </text>
        <text x={x(3) + 10} y={y(qs[3].perceived) + 16} fontSize="11" fill={C.b} textAnchor="end">
          self-estimate
        </text>
      </svg>
      <p className="mt-2 text-sm">
        Bottom quarter: actual <strong className="tabular-nums">{Math.round(qs[0].actual)}</strong>, self-estimate <strong className="tabular-nums">{Math.round(qs[0].perceived)}</strong>
        <span className="text-muted">
          {" "}
          · Top quarter: actual {Math.round(qs[3].actual)}, self-estimate {Math.round(qs[3].perceived)}
        </span>
      </p>
    </Frame>
  );
}
