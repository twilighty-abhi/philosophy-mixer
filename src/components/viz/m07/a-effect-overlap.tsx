"use client";

import { useState } from "react";
import { C, Frame, Slider, phi } from "../shared";

type Mark = { d: number; label: string };

const W = 640;
const H = 220;
const PAD = { l: 16, r: 16, t: 14, b: 30 };
const XMIN = -4;
const XMAX = 5;

const dens = (x: number, m: number) => Math.exp(-((x - m) ** 2) / 2) / Math.sqrt(2 * Math.PI);

/**
 * Two normal curves separated by a standardised difference d (Cohen's d). The overlap figure is
 * pure arithmetic (overlapping coefficient = 2 * phi(-|d|/2)), not data. Lessons pass real effect
 * sizes from their brief as marks.
 */
export function EffectSizeOverlap({
  title = "What a difference of size d looks like",
  caption,
  marks = [],
  initial = 0.1,
  groupA = "Group A",
  groupB = "Group B",
  maxD = 1.5,
}: {
  title?: string;
  caption?: string;
  marks?: Mark[];
  initial?: number;
  groupA?: string;
  groupB?: string;
  maxD?: number;
}) {
  const [d, setD] = useState(initial);
  const x = (v: number) => PAD.l + ((v - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const peak = dens(0, 0);
  const y = (p: number) => PAD.t + (1 - p / peak) * (H - PAD.t - PAD.b);
  const pts = (m: number) => {
    const out: string[] = [];
    for (let v = XMIN; v <= XMAX + 1e-9; v += 0.05) out.push(`${x(v)},${y(dens(v, m))}`);
    return out.join(" ");
  };
  const overlapPts = () => {
    const top: string[] = [];
    for (let v = XMIN; v <= XMAX + 1e-9; v += 0.05) top.push(`${x(v)},${y(Math.min(dens(v, 0), dens(v, d)))}`);
    return `${x(XMIN)},${y(0)} ${top.join(" ")} ${x(XMAX)},${y(0)}`;
  };
  const overlap = 2 * phi(-Math.abs(d) / 2);
  const superiority = phi(d / Math.SQRT2);

  return (
    <Frame
      title={title}
      caption={
        caption ??
        "A model, not data: two idealised bell curves whose averages differ by d standard deviations. The overlap and the 'random pick' figures are arithmetic from d."
      }
    >
      <Slider label="Effect size d" value={d} min={-0.2} max={maxD} step={0.005} onChange={setD} format={(v) => v.toFixed(3)} />
      {marks.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2 text-sm">
          <span className="text-muted">Jump to:</span>
          {marks.map((m) => (
            <button
              key={m.label}
              type="button"
              onClick={() => setD(m.d)}
              className="rounded-full border border-line px-3 py-1 hover:border-foreground/40"
            >
              {m.label} (d = {m.d})
            </button>
          ))}
        </div>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Two bell curves separated by d = ${d.toFixed(3)}. They overlap by ${(overlap * 100).toFixed(0)}%.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        <polygon points={overlapPts()} fill={C.soft} opacity="0.25" />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pts(0)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={pts(d)} />
        <text x={x(0) - 6} y={y(peak) + 14} textAnchor="end" fontSize="12" fill={C.a}>
          {groupA}
        </text>
        <text x={x(d) + 6} y={y(peak) + 14} fontSize="12" fill={C.b}>
          {groupB}
        </text>
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
          shaded area: where the two groups overlap
        </text>
      </svg>
      <p className="mt-2 text-sm">
        At d = <strong className="tabular-nums">{d.toFixed(3)}</strong>, the curves overlap by{" "}
        <strong className="tabular-nums">{(overlap * 100).toFixed(0)}%</strong>. Pick one person from each group at random: the one from &quot;{groupB}&quot; scores higher{" "}
        <strong className="tabular-nums">{(superiority * 100).toFixed(0)}%</strong> of the time (50% would mean no difference at all).
      </p>
    </Frame>
  );
}
