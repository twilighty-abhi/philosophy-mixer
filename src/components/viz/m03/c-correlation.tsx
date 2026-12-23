"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, gauss, rng } from "../shared";

// Shows what a correlation of a given size looks like. The r values are passed in
// from the lesson (taken from studies); the dots are simulated people with exactly
// that correlation, so the learner can see how much scatter remains.
type Option = { label: string; r: number; note?: string };

const N = 200;
const W = 640;
const H = 300;
const PAD = { l: 40, r: 12, t: 12, b: 36 };
const LIM = 3;

export function CorrelationScatter({
  title = "What a correlation looks like",
  caption,
  options = [{ label: "r = .5", r: 0.5 }],
  xLabel = "test score",
  yLabel = "outcome",
}: {
  title?: string;
  caption?: string;
  options?: Option[];
  xLabel?: string;
  yLabel?: string;
}) {
  const [i, setI] = useState(0);
  const o = options[Math.min(i, options.length - 1)];
  const r = Math.max(-0.99, Math.min(0.99, o.r));
  const base = useMemo(() => {
    const rand = rng(11);
    return Array.from({ length: N }, () => [gauss(rand), gauss(rand)] as const);
  }, []);
  const pts = base.map(([a, e]) => [a, r * a + Math.sqrt(1 - r * r) * e] as const);
  const x = (v: number) => PAD.l + ((Math.max(-LIM, Math.min(LIM, v)) + LIM) / (2 * LIM)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (Math.max(-LIM, Math.min(LIM, v)) + LIM) / (2 * LIM)) * (H - PAD.t - PAD.b);
  // Of people in the top quarter on the test, what share are in the top quarter on the outcome?
  const q = 0.674;
  const topX = pts.filter(([a]) => a > q);
  const both = topX.filter(([, b]) => b > q).length;
  const shareTop = topX.length ? Math.round((both / topX.length) * 100) : 0;
  const shared = Math.round(r * r * 100);

  return (
    <Frame title={title} caption={caption ?? "The r values are from the studies named. The dots are simulated people, not data, built to have exactly that correlation."}>
      <div className="flex flex-wrap gap-2">
        {options.map((op, k) => (
          <Pill key={op.label} active={k === i} onClick={() => setI(k)}>
            {op.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Simulated scatter with correlation ${o.r}. About ${shared}% of the variation in ${yLabel} is shared with ${xLabel}. Of people in the top quarter on ${xLabel}, ${shareTop}% are also in the top quarter on ${yLabel}.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
        <line x1={x(q)} x2={x(q)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} strokeDasharray="3 4" />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(q)} y2={y(q)} stroke={C.grid} strokeDasharray="3 4" />
        {pts.map(([a, b], k) => {
          const top = a > q;
          return <circle key={k} cx={x(a)} cy={y(b)} r="3.5" fill={top ? (b > q ? C.good : C.b) : C.a} opacity={top ? 0.9 : 0.45} />;
        })}
        <line x1={x(-LIM)} y1={y(-LIM * r)} x2={x(LIM)} y2={y(LIM * r)} stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
        <text x={PAD.l} y={H - 12} fontSize="11" fill={C.soft}>
          lower {xLabel}
        </text>
        <text x={W - PAD.r} y={H - 12} textAnchor="end" fontSize="11" fill={C.soft}>
          higher {xLabel}
        </text>
        <text x={PAD.l + 6} y={PAD.t + 12} fontSize="11" fill={C.soft}>
          higher {yLabel}
        </text>
        <text x={PAD.l + 6} y={H - PAD.b - 6} fontSize="11" fill={C.soft}>
          lower {yLabel}
        </text>
      </svg>
      <p className="mt-2 text-sm">
        <strong>r = {o.r}</strong>. {o.note ? `${o.note} ` : ""}Squaring r gives the share of variation the two have in common: about <strong className="tabular-nums">{shared}%</strong>. Of the people in the top quarter on {xLabel} (right of the dashed line), <strong className="tabular-nums">{shareTop}%</strong> are also in the top quarter on {yLabel} (green); the rest (orange) are not. With no correlation at all it would be about 25%.
      </p>
    </Frame>
  );
}
