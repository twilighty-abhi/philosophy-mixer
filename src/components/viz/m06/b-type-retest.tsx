"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Simulation, not real data. Scores on one MBTI-style scale are bell-shaped (centre-weighted,
// as Bess and Harvey 2002 found) and are split at a cut-off into two letters. Retest scores
// correlate with the first test at the chosen r. The r presets are Randall and colleagues'
// (2017) pooled test-retest correlations from three small student studies. How many people
// actually change type on retest was not confirmed in the course's sources: this shows what
// the model implies.
const N = 400;
const W = 360;
const PAD = 26;

const SCALES = [
  { key: "EI", label: "E-I", r: 0.76, low: "I", high: "E" },
  { key: "SN", label: "S-N", r: 0.75, low: "S", high: "N" },
  { key: "TF", label: "T-F", r: 0.61, low: "T", high: "F" },
  { key: "JP", label: "J-P", r: 0.78, low: "J", high: "P" },
];

// Chance that a bell-shaped score lands on the same side of a midpoint cut on both tests.
const sameSide = (r: number) => 0.5 + Math.asin(r) / Math.PI;

export function TypeRetest() {
  const [r, setR] = useState(0.61);
  const [cut, setCut] = useState(0);
  const [scale, setScale] = useState("TF");
  const base = useMemo(() => {
    const rand = rng(2017);
    return Array.from({ length: N }, () => [gauss(rand), gauss(rand)] as [number, number]);
  }, []);
  const s = SCALES.find((x) => x.key === scale) ?? SCALES[2];
  const pts = base.map(([a, b]) => [a, r * a + Math.sqrt(1 - r * r) * b] as [number, number]);
  const flips = pts.filter(([a, b]) => a > cut !== b > cut).length;
  const sc = (v: number) => PAD + ((Math.max(-3, Math.min(3, v)) + 3) / 6) * (W - 2 * PAD);
  const allFour = SCALES.reduce((p, x) => p * sameSide(x.r), 1);

  return (
    <Frame
      title="Try it: why a type can change when the score barely moves"
      caption="A simulation, not real data. The retest correlations are real figures from Randall and colleagues (2017), pooled from three studies of 314 university students. Everything else is a model: bell-shaped scores split at a cut-off. The share of people who really get a different type on retest was not confirmed by the course's sources."
    >
      <div className="flex flex-wrap gap-2">
        {SCALES.map((x) => (
          <Pill
            key={x.key}
            active={scale === x.key && Math.abs(r - x.r) < 1e-9}
            onClick={() => {
              setScale(x.key);
              setR(x.r);
            }}
          >
            {x.label}: r = {x.r.toFixed(2).replace(/^0/, "")}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Test-retest correlation" value={r} min={0.3} max={0.99} step={0.01} onChange={setR} format={(v) => v.toFixed(2)} />
        <Slider label="Cut-off position" value={cut} min={-1} max={1} step={0.05} onChange={setCut} format={(v) => (v === 0 ? "middle" : `${v > 0 ? "+" : ""}${v.toFixed(2)} SD`)} />
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-[1fr_1fr]">
        <svg
          viewBox={`0 0 ${W} ${W}`}
          className="w-full"
          role="img"
          aria-label={`Scatterplot of 400 simulated people, first test against retest, correlation ${r.toFixed(2)}. ${flips} of ${N} land on the other side of the cut-off on retest.`}
        >
          <rect x={sc(-3)} y={W - sc(3)} width={sc(cut) - sc(-3)} height={sc(3) - sc(cut)} fill={C.bad} opacity={0.08} />
          <rect x={sc(cut)} y={W - sc(cut)} width={sc(3) - sc(cut)} height={sc(cut) - sc(-3)} fill={C.bad} opacity={0.08} />
          <line x1={sc(cut)} x2={sc(cut)} y1={sc(-3)} y2={sc(3)} stroke="currentColor" strokeDasharray="4 4" opacity={0.6} />
          <line x1={sc(-3)} x2={sc(3)} y1={W - sc(cut)} y2={W - sc(cut)} stroke="currentColor" strokeDasharray="4 4" opacity={0.6} />
          {pts.map(([a, b], i) => (
            <circle key={i} cx={sc(a)} cy={W - sc(b)} r="2.6" fill={a > cut !== b > cut ? C.bad : C.a} opacity={0.6} />
          ))}
          <text x={W / 2} y={W - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
            first test ({s.low} on the left, {s.high} on the right)
          </text>
          <text x={10} y={W / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 10 ${W / 2})`}>
            retest
          </text>
        </svg>
        <div className="space-y-3 text-sm" aria-live="polite">
          <p>
            Red dots changed letter on retest: <strong className="tabular-nums">{flips}</strong> of {N} (
            <strong className="tabular-nums">{Math.round((flips / N) * 100)}%</strong>).
          </p>
          <p className="text-muted">
            Most of them sat close to the cut-off the first time. Their scores hardly moved, but the label flipped. With scores bunched in the middle, a hard
            cut puts many people right next to the line.
          </p>
          <p>
            If the four scales behaved like this model, using the four real correlations and middle cut-offs, the chance of getting all four letters the same
            on retest would be about <strong className="tabular-nums">{Math.round(allFour * 100)}%</strong>.
          </p>
          <p className="text-muted">A model estimate, not a measured figure. It also assumes the four scales are independent.</p>
        </div>
      </div>
    </Frame>
  );
}
