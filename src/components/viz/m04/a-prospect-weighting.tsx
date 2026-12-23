"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Probability weighting: the one-parameter inverse-S curve used in cumulative prospect theory,
// w(p) = p^g / (p^g + (1 - p)^g)^(1/g). g = 1 gives no distortion.

const W = 420;
const H = 420;
const PAD = { l: 46, r: 14, t: 14, b: 40 };

const GAMMAS = [
  { key: "gain", label: "Gains (0.61)", g: 0.61 },
  { key: "loss", label: "Losses (0.69)", g: 0.69 },
  { key: "none", label: "No distortion (1)", g: 1 },
];

export function ProspectWeighting() {
  const [g, setG] = useState(0.61);
  const [p, setP] = useState(0.05);

  const w = (q: number) => {
    if (q <= 0) return 0;
    if (q >= 1) return 1;
    const a = Math.pow(q, g);
    return a / Math.pow(a + Math.pow(1 - q, g), 1 / g);
  };
  const sx = (q: number) => PAD.l + q * (W - PAD.l - PAD.r);
  const sy = (q: number) => PAD.t + (1 - q) * (H - PAD.t - PAD.b);

  const pts: string[] = [];
  for (let i = 0; i <= 200; i++) {
    const q = i / 200;
    pts.push(`${sx(q).toFixed(1)},${sy(w(q)).toFixed(1)}`);
  }
  const wp = w(p);
  const certainty = w(1) - w(0.99);
  const middle = w(0.51) - w(0.5);

  return (
    <Frame
      title="Probability weighting: how chances feel"
      caption="A model, not data. The curve uses the one-parameter form from cumulative prospect theory, with the 1992 estimates of 0.61 for gains and 0.69 for losses from one group of participants. Above the diagonal, a chance counts for more than it should; below, for less."
    >
      <div className="flex flex-wrap gap-2">
        {GAMMAS.map((o) => (
          <Pill key={o.key} active={g === o.g} onClick={() => setG(o.g)}>
            {o.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider label="Stated probability" value={p} min={0.01} max={0.99} step={0.01} onChange={setP} format={(x) => `${Math.round(x * 100)}%`} />
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-center">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full max-w-md"
          role="img"
          aria-label={`Inverse-S weighting curve with parameter ${g}. A stated probability of ${Math.round(p * 100)}% gets a decision weight of ${(wp * 100).toFixed(1)}%.`}
        >
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <g key={t}>
              <line x1={sx(0)} x2={sx(1)} y1={sy(t)} y2={sy(t)} stroke={C.grid} />
              <line x1={sx(t)} x2={sx(t)} y1={sy(0)} y2={sy(1)} stroke={C.grid} />
              <text x={sx(0) - 6} y={sy(t) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                {t * 100}%
              </text>
              <text x={sx(t)} y={sy(0) + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
                {t * 100}%
              </text>
            </g>
          ))}
          <text x={(sx(0) + sx(1)) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
            stated probability
          </text>
          <line x1={sx(0)} y1={sy(0)} x2={sx(1)} y2={sy(1)} stroke={C.soft} strokeDasharray="5 5" />
          <polyline points={pts.join(" ")} fill="none" stroke={C.b} strokeWidth="2.5" />
          <line x1={sx(p)} x2={sx(p)} y1={sy(0)} y2={sy(wp)} stroke="currentColor" strokeOpacity={0.5} strokeDasharray="2 3" />
          <line x1={sx(0)} x2={sx(p)} y1={sy(wp)} y2={sy(wp)} stroke="currentColor" strokeOpacity={0.5} strokeDasharray="2 3" />
          <circle cx={sx(p)} cy={sy(wp)} r="6" fill={C.b} />
        </svg>
        <div className="space-y-3 text-sm" aria-live="polite">
          <p>
            Stated chance <strong className="tabular-nums">{Math.round(p * 100)}%</strong> feels like{" "}
            <strong className="tabular-nums">{(wp * 100).toFixed(1)}%</strong>.{" "}
            {Math.abs(wp - p) < 0.005 ? "No distortion here." : wp > p ? "Overweighted." : "Underweighted."}
          </p>
          <p className="text-muted">
            The certainty effect: going from 99% to 100% adds <strong className="tabular-nums">{(certainty * 100).toFixed(1)}</strong> points of weight. Going
            from 50% to 51% adds <strong className="tabular-nums">{(middle * 100).toFixed(1)}</strong>.
          </p>
        </div>
      </div>
    </Frame>
  );
}
