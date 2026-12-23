"use client";

import { useState } from "react";
import { C, Frame, Slider, phi } from "../shared";

// The IQ scale: scores are placed on a normal curve with mean 100 and SD 15
// relative to a norm group. Reliability sets the standard error of measurement,
// SEM = 15 * sqrt(1 - reliability), and a 95% band is about +/- 1.96 SEM.
const W = 640;
const H = 260;
const PAD = { l: 20, r: 20, t: 16, b: 40 };
const LO = 40;
const HI = 160;
const x = (iq: number) => PAD.l + ((iq - LO) / (HI - LO)) * (W - PAD.l - PAD.r);
const dens = (iq: number, mean = 100) => Math.exp(-0.5 * ((iq - mean) / 15) ** 2);
const y = (d: number) => H - PAD.b - d * (H - PAD.t - PAD.b);

function curve(mean = 100) {
  const pts: string[] = [];
  for (let iq = LO; iq <= HI; iq += 1) pts.push(`${x(iq).toFixed(1)},${y(dens(iq, mean)).toFixed(1)}`);
  return pts.join(" ");
}

function area(from: number, to: number, mean = 100) {
  const a = Math.max(LO, from);
  const b = Math.min(HI, to);
  if (b <= a) return "";
  const pts = [`${x(a)},${y(0)}`];
  for (let iq = a; iq <= b; iq += 0.5) pts.push(`${x(iq).toFixed(1)},${y(dens(iq, mean)).toFixed(1)}`);
  pts.push(`${x(b)},${y(0)}`);
  return pts.join(" ");
}

function Axis() {
  return (
    <g>
      <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
      {[55, 70, 85, 100, 115, 130, 145].map((v) => (
        <g key={v}>
          <line x1={x(v)} x2={x(v)} y1={y(0)} y2={y(0) + 4} stroke={C.soft} />
          <text x={x(v)} y={y(0) + 17} textAnchor="middle" fontSize="11" fill={C.soft}>
            {v}
          </text>
        </g>
      ))}
    </g>
  );
}

const ord = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

export function IqCurve() {
  const [score, setScore] = useState(115);
  const [rel, setRel] = useState(0.95);
  const p = phi((score - 100) / 15);
  const pctl = Math.max(1, Math.min(99, Math.round(p * 100)));
  const sem = 15 * Math.sqrt(1 - rel);
  const lo = score - 1.96 * sem;
  const hi = score + 1.96 * sem;

  return (
    <Frame
      title="Where a score sits, and how sure you can be of it"
      caption="Mathematics of the scale, not data from a study. IQ scales are set so the norm group averages 100 with a standard deviation of 15. The band shows roughly where the person's score would fall 95% of the time if the test could be repeated, given its reliability."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Normal curve of IQ scores. A score of ${score} is higher than about ${pctl}% of the norm group. With reliability ${rel.toFixed(2)}, the 95% band runs from about ${Math.round(lo)} to ${Math.round(hi)}.`}
      >
        <rect x={x(Math.max(LO, lo))} y={PAD.t} width={Math.max(0, x(Math.min(HI, hi)) - x(Math.max(LO, lo)))} height={y(0) - PAD.t} fill={C.b} opacity="0.13" />
        <polygon points={area(LO, score)} fill={C.a} opacity="0.25" />
        <polyline points={curve()} fill="none" stroke={C.a} strokeWidth="2.5" />
        <line x1={x(score)} x2={x(score)} y1={PAD.t} y2={y(0)} stroke="currentColor" strokeWidth="2" />
        <text x={x(score)} y={PAD.t + 2} dy="-4" textAnchor="middle" fontSize="12" fill="currentColor">
          {score}
        </text>
        <Axis />
        <text x={W / 2} y={H - 4} textAnchor="middle" fontSize="12" fill="currentColor">
          IQ score
        </text>
      </svg>
      <div className="mt-2 space-y-2">
        <Slider label="Score" value={score} min={55} max={145} step={1} onChange={setScore} />
        <Slider label="Test reliability" value={rel} min={0.5} max={0.98} step={0.01} onChange={setRel} format={(v) => v.toFixed(2)} />
      </div>
      <p className="mt-3 text-sm">
        A score of <strong>{score}</strong> is higher than about <strong className="tabular-nums">{pctl}%</strong> of the norm group ({ord(pctl)} percentile). With a reliability of{" "}
        <strong className="tabular-nums">{rel.toFixed(2)}</strong>, the 95% band is about <strong className="tabular-nums">{Math.round(lo)}</strong> to <strong className="tabular-nums">{Math.round(hi)}</strong>
        {rel < 0.8 ? ": too wide to say much about one person." : "."}
      </p>
    </Frame>
  );
}
