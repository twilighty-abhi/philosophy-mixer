"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

type Mark = { r: number; label: string };

const W = 640;
const H = 300;
const PAD = { l: 40, r: 16, t: 14, b: 36 };
const N = 200;
const LIM = 3;

/**
 * A seeded scatter of 200 simulated people whose two scores correlate at r. The points are a
 * model, not data. Lessons pass real correlations from their brief as marks.
 */
export function CorrelationScatter({
  title = "What a correlation of r looks like",
  caption,
  marks = [],
  initial = 0.38,
  xLabel = "Attitude score",
  yLabel = "Behaviour score",
}: {
  title?: string;
  caption?: string;
  marks?: Mark[];
  initial?: number;
  xLabel?: string;
  yLabel?: string;
}) {
  const [r, setR] = useState(initial);
  const base = useMemo(() => {
    const rand = rng(42);
    return Array.from({ length: N }, () => [gauss(rand), gauss(rand)] as [number, number]);
  }, []);
  const pts = base.map(([a, b]) => [a, r * a + Math.sqrt(Math.max(0, 1 - r * r)) * b] as [number, number]);
  const x = (v: number) => PAD.l + ((v + LIM) / (2 * LIM)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (v + LIM) / (2 * LIM)) * (H - PAD.t - PAD.b);
  const clamp = (v: number) => Math.max(-LIM, Math.min(LIM, v));

  // Among people in the top quarter on x, what share are above average on y?
  const top = pts.filter(([a]) => a > 0.674);
  const above = top.length ? top.filter(([, b]) => b > 0).length / top.length : 0;

  return (
    <Frame
      title={title}
      caption={
        caption ??
        "A model, not data: 200 simulated people whose two scores correlate at the value you set. The line shows the average trend. Real data are messier."
      }
    >
      <Slider label="Correlation r" value={r} min={0} max={1} step={0.01} onChange={setR} format={(v) => v.toFixed(2)} />
      {marks.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2 text-sm">
          <span className="text-muted">Jump to:</span>
          {marks.map((m) => (
            <button
              key={m.label}
              type="button"
              onClick={() => setR(m.r)}
              className="rounded-full border border-line px-3 py-1 hover:border-foreground/40"
            >
              {m.label} (r = {m.r})
            </button>
          ))}
        </div>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Scatter of 200 simulated people with correlation r = ${r.toFixed(2)}. Of those in the top quarter on ${xLabel.toLowerCase()}, ${Math.round(above * 100)}% are above average on ${yLabel.toLowerCase()}.`}
      >
        <line x1={x(-LIM)} x2={x(LIM)} y1={y(0)} y2={y(0)} stroke={C.grid} />
        <line x1={x(0)} x2={x(0)} y1={y(-LIM)} y2={y(LIM)} stroke={C.grid} />
        <rect x={x(0.674)} y={PAD.t} width={x(LIM) - x(0.674)} height={H - PAD.t - PAD.b} fill={C.a} opacity="0.06" />
        {pts.map(([a, b], i) => (
          <circle key={i} cx={x(clamp(a))} cy={y(clamp(b))} r="3" fill={C.a} opacity="0.6" />
        ))}
        <line x1={x(-LIM)} x2={x(LIM)} y1={y(clamp(-LIM * r))} y2={y(clamp(LIM * r))} stroke={C.b} strokeWidth="2.5" />
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize="12" fill={C.soft}>
          {xLabel}
        </text>
        <text x={12} y={H / 2} textAnchor="middle" fontSize="12" fill={C.soft} transform={`rotate(-90 12 ${H / 2})`}>
          {yLabel}
        </text>
      </svg>
      <p className="mt-2 text-sm">
        At r = <strong className="tabular-nums">{r.toFixed(2)}</strong>, the first score accounts for about{" "}
        <strong className="tabular-nums">{Math.round(r * r * 100)}%</strong> of the spread in the second (r squared). Of the people in the shaded top quarter on {xLabel.toLowerCase()},{" "}
        <strong className="tabular-nums">{Math.round(above * 100)}%</strong> are above average on {yLabel.toLowerCase()} (50% would mean no link).
      </p>
    </Frame>
  );
}
