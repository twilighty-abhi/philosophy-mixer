"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

// Simulation of regression to the mean: people with a stable true severity are measured twice with
// random noise and no treatment. Those enrolled for scoring high the first time look better the second time.
const N = 240;
const W = 640;
const H = 300;
const PAD = { l: 44, r: 16, t: 14, b: 40 };
const LO = 15;
const HI = 85;

export function RegressionToMean() {
  const [noise, setNoise] = useState(8);
  const [cut, setCut] = useState(62);

  const people = useMemo(() => {
    const rand = rng(20240607);
    return Array.from({ length: N }, () => {
      const t = 50 + 8 * gauss(rand);
      return { t, e1: gauss(rand), e2: gauss(rand) };
    });
  }, []);

  const pts = people.map((p) => ({ a: p.t + noise * p.e1, b: p.t + noise * p.e2 }));
  const enrolled = pts.filter((p) => p.a >= cut);
  const mean = (xs: number[]) => (xs.length ? xs.reduce((s, v) => s + v, 0) / xs.length : 0);
  const m1 = mean(enrolled.map((p) => p.a));
  const m2 = mean(enrolled.map((p) => p.b));

  const sx = (v: number) => PAD.l + ((Math.min(HI, Math.max(LO, v)) - LO) / (HI - LO)) * (W - PAD.l - PAD.r);
  const sy = (v: number) => PAD.t + (1 - (Math.min(HI, Math.max(LO, v)) - LO) / (HI - LO)) * (H - PAD.t - PAD.b);

  return (
    <Frame
      title="Try it: improvement with no treatment at all"
      caption="A simulation, not data. Each dot is a person whose true symptom level never changes. They are measured twice with some random day-to-day variation. Only people scoring above the entry line the first time are enrolled (orange). With no treatment, their average falls at the second measurement, because the first score was partly bad luck."
    >
      <div className="space-y-1">
        <Slider label="Day-to-day variation" value={noise} min={0} max={15} step={1} onChange={setNoise} />
        <Slider label="Entry threshold" value={cut} min={50} max={72} step={1} onChange={setCut} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${enrolled.length} people enrolled. Their average symptom score was ${m1.toFixed(1)} at entry and ${m2.toFixed(1)} at retest, with no treatment.`}
      >
        {[20, 40, 60, 80].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={sy(g)} y2={sy(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={sy(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
            <text x={sx(g)} y={H - 22} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <line x1={sx(LO)} y1={sy(LO)} x2={sx(HI)} y2={sy(HI)} stroke={C.soft} strokeDasharray="4 4" />
        <line x1={sx(cut)} x2={sx(cut)} y1={PAD.t} y2={H - PAD.b} stroke={C.b} strokeWidth="1.5" />
        <text x={sx(cut) + 4} y={PAD.t + 12} fontSize="11" fill={C.b}>
          entry line
        </text>
        {pts.map((p, i) => (
          <circle key={i} cx={sx(p.a)} cy={sy(p.b)} r="3.2" fill={p.a >= cut ? C.b : C.soft} fillOpacity={p.a >= cut ? 0.9 : 0.35} />
        ))}
        {enrolled.length > 0 && (
          <g>
            <circle cx={sx(m1)} cy={sy(m2)} r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          </g>
        )}
        <text x={(W + PAD.l) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          symptom score at entry (higher is worse)
        </text>
        <text x={12} y={H / 2} fontSize="11" fill={C.soft} transform={`rotate(-90 12 ${H / 2})`} textAnchor="middle">
          score at retest
        </text>
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        Enrolled: <strong className="tabular-nums">{enrolled.length}</strong> people. Average at entry{" "}
        <strong className="tabular-nums">{m1.toFixed(1)}</strong>, at retest <strong className="tabular-nums">{m2.toFixed(1)}</strong>
        {enrolled.length > 0 ? ` (an apparent improvement of ${(m1 - m2).toFixed(1)} points with no treatment).` : "."}
        {noise === 0 ? " With no day-to-day variation, the effect disappears." : ""}
      </p>
    </Frame>
  );
}
