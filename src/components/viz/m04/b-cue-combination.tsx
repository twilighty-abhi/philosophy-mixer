"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

const W = 640;
const H = 250;
const PAD = { l: 16, r: 16, t: 14, b: 34 };
const XMIN = 0;
const XMAX = 100;

const normal = (x: number, mu: number, sd: number) => Math.exp(-((x - mu) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));

/**
 * Two noisy estimates of one quantity (or a prior and some evidence), each a bell curve.
 * The ideal combination weights each by its reliability, 1 / variance. Illustrative units.
 */
export function CueCombination({
  title = "Try it: combining two noisy estimates",
  caption,
  labelA = "Prior (what you expected)",
  labelB = "Evidence (what you sensed)",
  meanA = 35,
  meanB = 65,
  sdA = 12,
  sdB = 12,
}: {
  title?: string;
  caption?: string;
  labelA?: string;
  labelB?: string;
  meanA?: number;
  meanB?: number;
  sdA?: number;
  sdB?: number;
}) {
  const [sa, setSa] = useState(sdA);
  const [sb, setSb] = useState(sdB);
  const [mb, setMb] = useState(meanB);
  const ma = meanA;

  const ra = 1 / (sa * sa);
  const rb = 1 / (sb * sb);
  const wa = ra / (ra + rb);
  const mPost = wa * ma + (1 - wa) * mb;
  const sPost = Math.sqrt(1 / (ra + rb));

  const x = (v: number) => PAD.l + ((v - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const peak = normal(0, 0, Math.min(sa, sb, sPost));
  const y = (d: number) => H - PAD.b - (d / peak) * (H - PAD.t - PAD.b);
  const curve = (mu: number, sd: number) => {
    const pts: string[] = [];
    for (let v = XMIN; v <= XMAX; v += 0.5) pts.push(`${x(v).toFixed(1)},${y(normal(v, mu, sd)).toFixed(1)}`);
    return pts.join(" ");
  };

  return (
    <Frame
      title={title}
      caption={
        caption ??
        "A model, not data. The green curve is the ideal combination. Each input is weighted by its reliability (one over its variance), so the result sits closer to the sharper curve and is narrower than either input."
      }
    >
      <div className="space-y-2">
        <Slider label={`Spread of ${labelA.split(" (")[0].toLowerCase()}`} value={sa} min={3} max={30} step={1} onChange={setSa} />
        <Slider label={`Spread of ${labelB.split(" (")[0].toLowerCase()}`} value={sb} min={3} max={30} step={1} onChange={setSb} />
        <Slider label={`Where ${labelB.split(" (")[0].toLowerCase()} points`} value={mb} min={10} max={90} step={1} onChange={setMb} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`${labelA} centred at ${ma} with spread ${sa}. ${labelB} centred at ${mb} with spread ${sb}. The combined estimate is ${mPost.toFixed(1)} with spread ${sPost.toFixed(1)}, giving ${Math.round(wa * 100)}% of the weight to the first.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        {[0, 25, 50, 75, 100].map((v) => (
          <text key={v} x={x(v)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
            {v}
          </text>
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2" points={curve(ma, sa)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2" points={curve(mb, sb)} />
        <polyline fill="none" stroke={C.good} strokeWidth="3" points={curve(mPost, sPost)} />
        <line x1={x(mPost)} x2={x(mPost)} y1={PAD.t} y2={H - PAD.b} stroke={C.good} strokeDasharray="4 4" />
      </svg>
      <ul className="mt-2 flex flex-wrap gap-4 text-sm">
        <li className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.a }} /> {labelA}
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.b }} /> {labelB}
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.good }} /> Ideal combination
        </li>
      </ul>
      <p className="mt-2 text-sm">
        Weight on the first: <strong className="tabular-nums">{Math.round(wa * 100)}%</strong>. Weight on the second:{" "}
        <strong className="tabular-nums">{Math.round((1 - wa) * 100)}%</strong>. Combined estimate{" "}
        <strong className="tabular-nums">{mPost.toFixed(1)}</strong>, spread <strong className="tabular-nums">{sPost.toFixed(1)}</strong> (narrower than{" "}
        {Math.min(sa, sb)}, the sharper input).
      </p>
    </Frame>
  );
}
