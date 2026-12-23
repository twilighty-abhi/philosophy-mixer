"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const W = 640;
const H = 280;
const PAD = { l: 44, r: 16, t: 14, b: 38 };
const SPEEDS = [2, 4, 6, 8, 10];
const MAX = 12;
// Made-up data: an imaginary observer whose speed estimates come out at 60% of the true speed.
const DATA = SPEEDS.map((s) => s * 0.6);
const MEASURED_NOISE = 6;

// Ideal observer with a prior centred on zero speed (slow motion is more likely) and
// Gaussian measurement noise. Its estimate shrinks the true speed by sp^2 / (sp^2 + sm^2).
const shrink = (sp: number, sm: number) => (sp * sp) / (sp * sp + sm * sm);
function fitError(sp: number, sm: number) {
  const k = shrink(sp, sm);
  const sq = SPEEDS.reduce((acc, s, i) => acc + (s * k - DATA[i]) ** 2, 0);
  return Math.sqrt(sq / SPEEDS.length);
}

export function BayesJustSoFitter({
  title = "Try it: how many priors fit the same data?",
  caption,
}: {
  title?: string;
  caption?: string;
}) {
  const [sp, setSp] = useState(4);
  const [sm, setSm] = useState(10);
  const [locked, setLocked] = useState(false);
  const noise = locked ? MEASURED_NOISE : sm;
  const k = shrink(sp, noise);
  const err = fitError(sp, noise);
  const good = err < 0.15;

  // Every pair of settings on the slider grid that fits about as well as the best possible.
  const fits: [number, number][] = [];
  for (let a = 1; a <= 20; a += 0.5) {
    if (locked) {
      if (fitError(a, MEASURED_NOISE) < 0.15) fits.push([a, MEASURED_NOISE]);
    } else {
      for (let b = 1; b <= 20; b += 0.5) if (fitError(a, b) < 0.15) fits.push([a, b]);
    }
  }

  const x = (v: number) => PAD.l + (v / MAX) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / MAX) * (H - PAD.t - PAD.b);
  const kNoisy = shrink(sp, noise * 2);

  return (
    <Frame
      title={title}
      caption={
        caption ??
        "A model with made-up data, not a real experiment. Only the ratio of prior width to sensory noise affects the fit, so many different priors explain the data equally well. Fix the noise with a separate measurement and only one prior fits, and the model makes a prediction that could fail."
      }
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={!locked} onClick={() => setLocked(false)}>
          Free to tune everything
        </Pill>
        <Pill active={locked} onClick={() => setLocked(true)}>
          Sensory noise measured separately ({MEASURED_NOISE})
        </Pill>
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Prior width (wider means a weaker pull towards slow)" value={sp} min={1} max={20} step={0.5} onChange={setSp} />
        {locked ? (
          <p className="flex flex-wrap items-center gap-3 text-sm">
            <span className="w-40 text-muted">Sensory noise</span>
            <span className="font-mono">fixed at {MEASURED_NOISE} by a separate test</span>
          </p>
        ) : (
          <Slider label="Sensory noise" value={sm} min={1} max={20} step={0.5} onChange={setSm} />
        )}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Estimated speed against true speed. The data points lie at 60% of the true speed. The model with prior width ${sp} and sensory noise ${noise} predicts ${Math.round(k * 100)}% of the true speed, a fit error of ${err.toFixed(2)}. ${fits.length} settings on the grid fit equally well.`}
      >
        {[0, 3, 6, 9, 12].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
            <text x={x(g)} y={H - 20} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <text x={(W + PAD.l) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
          true speed
        </text>
        <text x={12} y={PAD.t + 4} fontSize="11" fill={C.soft}>
          seen
        </text>
        <line x1={x(0)} y1={y(0)} x2={x(MAX)} y2={y(MAX)} stroke={C.soft} strokeDasharray="4 4" />
        <text x={x(11.5)} y={y(11.5) - 6} textAnchor="end" fontSize="11" fill={C.soft}>
          no bias
        </text>
        <line x1={x(0)} y1={y(0)} x2={x(MAX)} y2={y(MAX * k)} stroke={good ? C.good : C.a} strokeWidth="2.5" />
        {locked && <line x1={x(0)} y1={y(0)} x2={x(MAX)} y2={y(MAX * kNoisy)} stroke={C.b} strokeWidth="2" strokeDasharray="6 4" />}
        {SPEEDS.map((s, i) => (
          <circle key={s} cx={x(s)} cy={y(DATA[i])} r="5" fill="currentColor" />
        ))}
      </svg>
      <ul className="mt-2 flex flex-wrap gap-4 text-sm">
        <li className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-current" /> Imaginary data
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: good ? C.good : C.a }} /> Bayesian model {good ? "(fits)" : "(does not fit yet)"}
        </li>
        {locked && (
          <li className="flex items-center gap-2">
            <span className="inline-block h-1 w-5" style={{ background: C.b }} /> Model&apos;s prediction for a display twice as noisy
          </li>
        )}
      </ul>
      <p className="mt-2 text-sm">
        Fit error: <strong className="tabular-nums">{err.toFixed(2)}</strong> {good ? "(a good fit)" : ""}. Settings on the grid that fit just as well:{" "}
        <strong className="tabular-nums">{fits.length}</strong>
        {fits.length > 0 && (
          <span className="text-muted">
            {" "}
            (for example{" "}
            {fits
              .slice(0, 4)
              .map(([a, b]) => `prior ${a}, noise ${b}`)
              .join("; ")}
            {fits.length > 4 ? "; ..." : ""})
          </span>
        )}
        .
      </p>
    </Frame>
  );
}
