"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const DAYS = 260;
const STUDY_END = 84;
const W = 640;
const H = 270;
const PAD = { l: 48, r: 14, t: 18, b: 36 };

// Illustrative model, not fitted to anyone's data. Each day the behaviour is done,
// automaticity closes a fixed share of the gap to the person's own plateau, so the
// curve rises fast and then levels off. The share is chosen so the person reaches
// 95% of their plateau on the chosen day. A missed day simply adds nothing.
function curve(target: number, missed: Set<number>) {
  const r = 1 - Math.pow(0.05, 1 / target);
  const pts: [number, number][] = [[0, 0]];
  let a = 0;
  let reached: number | null = null;
  for (let d = 1; d <= DAYS; d++) {
    if (!missed.has(d)) a += r * (1 - a);
    pts.push([d, a]);
    if (reached === null && a >= 0.95 - 1e-9) reached = d;
  }
  return { pts, reached };
}

const PRESETS = [
  { label: "Fastest person: 18 days", days: 18 },
  { label: "Average: 66 days", days: 66 },
  { label: "Slowest estimate: 254 days", days: 254 },
];

export function HabitCurve() {
  const [target, setTarget] = useState(66);
  const [missed, setMissed] = useState<number[]>([]);
  const missedSet = useMemo(() => new Set(missed), [missed]);
  const { pts, reached } = useMemo(() => curve(target, missedSet), [target, missedSet]);
  const base = useMemo(() => curve(target, new Set()), [target]);
  const x = (d: number) => PAD.l + (d / DAYS) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);

  function missOne() {
    // Miss the next day not yet missed, spread through the early weeks.
    const order = [10, 25, 40, 55, 70, 17, 32, 47, 62, 77];
    const next = order.find((d) => !missedSet.has(d));
    if (next !== undefined) setMissed((m) => [...m, next]);
  }

  const delay = reached !== null && base.reached !== null ? reached - base.reached : 0;

  return (
    <Frame
      title="Try it: how long until a habit feels automatic?"
      caption="An illustrative model, not real data. The range is real: in Lally and colleagues' study, the time for people to reach 95% of their own plateau of automaticity ranged from 18 to 254 days, and the lead author describes 66 days as the average. The study ran for 84 days, so anything later than that was an estimate projected from each person's curve."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill key={p.days} active={target === p.days} onClick={() => setTarget(p.days)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider label="Days to reach 95% of plateau" value={target} min={18} max={254} step={1} onChange={setTarget} format={(v) => `${v} days`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Automaticity curve for a person who reaches 95% of their plateau in ${target} days, with ${missed.length} missed days. With the misses, 95% is reached on day ${reached ?? "beyond 260"}.`}
      >
        <rect x={x(STUDY_END)} y={PAD.t} width={x(DAYS) - x(STUDY_END)} height={H - PAD.t - PAD.b} fill="currentColor" opacity={0.05} />
        <text x={x(STUDY_END) + 6} y={PAD.t + 12} fontSize="11" fill={C.soft}>
          after day 84: beyond the study, estimated
        </text>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g * 100}%
            </text>
          </g>
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0.95)} y2={y(0.95)} stroke={C.good} strokeDasharray="5 4" />
        <rect x={x(18)} y={y(0.95) - 4} width={x(254) - x(18)} height={8} fill={C.b} opacity={0.35} rx={4} />
        <text x={x(254)} y={y(0.95) + 18} textAnchor="end" fontSize="11" fill={C.b}>
          range across people: 18 to 254 days
        </text>
        {[0, 50, 100, 150, 200, 250].map((d) => (
          <text key={d} x={x(d)} y={H - 14} textAnchor={d === 0 ? "start" : "middle"} fontSize="11" fill={C.soft}>
            {d === 0 ? "start" : `day ${d}`}
          </text>
        ))}
        {missed.length > 0 && (
          <polyline fill="none" stroke={C.soft} strokeWidth="1.5" strokeDasharray="4 4" points={base.pts.map(([d, v]) => `${x(d)},${y(v)}`).join(" ")} />
        )}
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pts.map(([d, v]) => `${x(d)},${y(v)}`).join(" ")} />
        {missed.map((d) => (
          <line key={d} x1={x(d)} x2={x(d)} y1={y(0)} y2={y(0) - 10} stroke={C.bad} strokeWidth="2" />
        ))}
        {reached !== null && <circle cx={x(reached)} cy={y(0.95)} r="5" fill={C.a} />}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p aria-live="polite">
          95% of plateau on <strong className="tabular-nums">day {reached ?? "260+"}</strong>
          {missed.length > 0 && (
            <span className="text-muted">
              {" "}
              · {missed.length} missed {missed.length === 1 ? "day" : "days"} cost {delay} {delay === 1 ? "day" : "days"}
            </span>
          )}
        </p>
        <div className="flex gap-3">
          <button type="button" className="text-accent underline underline-offset-2" onClick={missOne} disabled={missed.length >= 10}>
            Miss a day
          </button>
          <button type="button" className="text-accent underline underline-offset-2" onClick={() => setMissed([])}>
            Reset
          </button>
        </div>
      </div>
    </Frame>
  );
}
