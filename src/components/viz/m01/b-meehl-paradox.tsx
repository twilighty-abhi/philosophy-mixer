"use client";

import { useState } from "react";
import { C, Frame, Slider, phi, pct } from "../shared";

const W = 640;
const H = 270;
const PAD = { l: 48, r: 14, t: 14, b: 40 };
const SIZES = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000];
const PRECISE = 0.3; // the precise theory says the difference is exactly 0.3 standard deviations
const Z = 1.96; // two-sided test at the 5% level

// Illustrative model. Two groups of n people each; the true difference between them is
// `d` standard deviations. The estimate of the difference is roughly normal with
// standard error sqrt(2 / n).
function vaguePass(d: number, n: number) {
  // The vague theory "passes" if the test finds a significant difference in the predicted direction.
  return phi(d * Math.sqrt(n / 2) - Z);
}
function precisePass(d: number, n: number) {
  // The precise theory "passes" if the data do not reject the predicted value of 0.3.
  const shift = (d - PRECISE) * Math.sqrt(n / 2);
  return phi(Z - shift) - phi(-Z - shift);
}

export function MeehlParadox() {
  const [d, setD] = useState(0.05);
  const [idx, setIdx] = useState(6);
  const n = SIZES[idx];
  const x = (i: number) => PAD.l + (i / (SIZES.length - 1)) * (W - PAD.l - PAD.r);
  const y = (p: number) => PAD.t + (1 - p) * (H - PAD.t - PAD.b);
  // Smooth curves: interpolate on a log scale between the listed sizes.
  const steps = 120;
  const curve = (f: (d: number, n: number) => number) =>
    Array.from({ length: steps + 1 }, (_, k) => {
      const t = (k / steps) * (SIZES.length - 1);
      const lo = Math.floor(t);
      const hi = Math.min(lo + 1, SIZES.length - 1);
      const nn = Math.exp(Math.log(SIZES[lo]) + (t - lo) * (Math.log(SIZES[hi]) - Math.log(SIZES[lo])));
      return `${x(t)},${y(f(d, nn))}`;
    }).join(" ");
  const v = vaguePass(d, n);
  const p = precisePass(d, n);

  return (
    <Frame
      title="Try it: does more data make a theory easier or harder to pass?"
      caption="An illustrative model, not real data. Differences are in standard deviations, and each 'test' is a standard two-group comparison at the 5% level. Set the true difference to a tiny value such as 0.05 and slide the sample size up: the vague theory passes more and more often, while the precise theory is caught out. Set it to 0.30 and the precise theory survives."
    >
      <div className="space-y-2">
        <Slider label="True difference between groups" value={d} min={0} max={0.4} step={0.01} onChange={setD} format={(v) => v.toFixed(2)} />
        <Slider label="People per group" value={idx} min={0} max={SIZES.length - 1} step={1} onChange={setIdx} format={(i) => SIZES[i].toLocaleString("en-GB")} />
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Vague theory: &ldquo;group A will score higher&rdquo;
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Precise theory: &ldquo;the difference will be 0.30&rdquo;
        </span>
        <span className="text-muted">Height of a line: the chance the theory passes the test.</span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`With a true difference of ${d.toFixed(2)} and ${n.toLocaleString("en-GB")} people per group, the vague theory passes ${pct(v)} of the time and the precise theory passes ${pct(p)} of the time.`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {pct(g)}
            </text>
          </g>
        ))}
        {SIZES.map((s, i) =>
          i % 2 === 0 ? (
            <text key={s} x={x(i)} y={H - 22} textAnchor="middle" fontSize="11" fill={C.soft}>
              {s >= 1000 ? `${s / 1000}k` : s}
            </text>
          ) : null,
        )}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
          people per group (each step multiplies the sample)
        </text>
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={curve(vaguePass)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={curve(precisePass)} />
        <line x1={x(idx)} x2={x(idx)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 4" />
        <circle cx={x(idx)} cy={y(v)} r="5" fill={C.a} />
        <circle cx={x(idx)} cy={y(p)} r="5" fill={C.b} />
      </svg>
      <p className="mt-2 text-sm">
        With <strong className="tabular-nums">{n.toLocaleString("en-GB")}</strong> people per group: vague theory passes{" "}
        <strong className="tabular-nums">{pct(v)}</strong> of the time, precise theory passes{" "}
        <strong className="tabular-nums">{pct(p)}</strong>.
      </p>
    </Frame>
  );
}
