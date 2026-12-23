"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, rng } from "../shared";

// An invented illustration, not data from any person or study. Mood is on an arbitrary
// scale from -3 (severe low) to +3 (mania). Episode lengths respect the DSM-5 minimums
// in the lesson (mania at least a week, hypomania at least four days).
type Ep = { start: number; weeks: number; level: number; label: string };

const WEEKS = 156;
const PROFILES: Record<string, { label: string; eps: Ep[]; note: string }> = {
  unipolar: {
    label: "Depression alone",
    eps: [
      { start: 18, weeks: 16, level: -2.3, label: "Depressive episode" },
      { start: 92, weeks: 20, level: -2.2, label: "Depressive episode" },
    ],
    note: "Two depressive episodes and no highs. This is unipolar depression.",
  },
  bp2: {
    label: "Bipolar II",
    eps: [
      { start: 16, weeks: 16, level: -2.3, label: "Depressive episode" },
      { start: 60, weeks: 1, level: 1.5, label: "Hypomania (days)" },
      { start: 88, weeks: 20, level: -2.3, label: "Depressive episode" },
      { start: 132, weeks: 1.2, level: 1.4, label: "Hypomania (days)" },
    ],
    note: "The lows look just like depression alone. The highs are short and milder: at least four days, noticeable to others, not severely impairing.",
  },
  bp1: {
    label: "Bipolar I",
    eps: [
      { start: 10, weeks: 14, level: -2.2, label: "Depressive episode" },
      { start: 52, weeks: 3, level: 2.7, label: "Manic episode" },
      { start: 96, weeks: 18, level: -2.4, label: "Depressive episode" },
    ],
    note: "At least one manic episode: a week or more of elevated or irritable mood and energy, with marked impairment or a hospital admission.",
  },
};

const W = 680;
const H = 280;
const PAD = { l: 92, r: 12, t: 14, b: 34 };
const x = (w: number) => PAD.l + (w / WEEKS) * (W - PAD.l - PAD.r);
const y = (m: number) => PAD.t + ((3 - m) / 6) * (H - PAD.t - PAD.b);

function bump(t: number, e: Ep) {
  // Smooth rise and fall around the episode.
  const ramp = Math.max(0.6, Math.min(3, e.weeks / 4));
  const a = e.start - ramp;
  const b = e.start + e.weeks + ramp;
  if (t <= a || t >= b) return 0;
  if (t < e.start) return 0.5 - 0.5 * Math.cos((Math.PI * (t - a)) / ramp);
  if (t > e.start + e.weeks) return 0.5 - 0.5 * Math.cos((Math.PI * (b - t)) / ramp);
  return 1;
}

function series(eps: Ep[], seed: number) {
  const r = rng(seed);
  const pts: [number, number][] = [];
  let drift = 0;
  for (let t = 0; t <= WEEKS; t += 0.25) {
    drift = drift * 0.92 + (r() - 0.5) * 0.12;
    let m = Math.max(-0.7, Math.min(0.7, drift * 2.2));
    for (const e of eps) {
      const k = bump(t, e);
      if (k > 0) m = m * (1 - k) + e.level * k;
    }
    pts.push([t, m]);
  }
  return pts;
}

const BANDS = [
  { lo: 2, hi: 3, label: "Mania", colour: C.bad },
  { lo: 1, hi: 2, label: "Hypomania", colour: C.b },
  { lo: -1, hi: 1, label: "Everyday range", colour: C.good },
  { lo: -3, hi: -1.5, label: "Depressive", colour: C.a },
];

export function BipolarMoodTimeline() {
  const [key, setKey] = useState("bp2");
  const [clinic, setClinic] = useState(false);
  const p = PROFILES[key];
  const pts = useMemo(() => series(p.eps, key === "unipolar" ? 3 : key === "bp2" ? 7 : 11), [p, key]);
  const lows = p.eps.filter((e) => e.level < 0);
  const highs = p.eps.filter((e) => e.level > 0);
  const path = pts.map(([t, m], i) => `${i ? "L" : "M"}${x(t).toFixed(1)},${y(m).toFixed(1)}`).join(" ");

  return (
    <Frame
      title="Mood over three years: an illustration"
      caption="An invented illustration, not data from any person or study, and not a diagnostic tool. Real courses vary enormously. Episode lengths follow the minimums in the DSM-5 definitions: at least a week for mania, at least four days for hypomania."
    >
      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(PROFILES).map(([k, v]) => (
          <Pill key={k} active={key === k} onClick={() => setKey(k)}>
            {v.label}
          </Pill>
        ))}
        <label className="ml-auto flex items-center gap-2 text-sm">
          <input type="checkbox" checked={clinic} onChange={(e) => setClinic(e.target.checked)} />
          Clinic view: only the times the person seeks help
        </label>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Illustrated mood over 156 weeks for ${p.label}: ${lows.length} depressive episodes and ${highs.length ? highs.map((h) => h.label.toLowerCase()).join(" and ") : "no highs"}.${clinic ? " Clinic view is on, so only the depressive episodes are visible." : ""}`}
      >
        {BANDS.map((b) => (
          <g key={b.label}>
            <rect x={PAD.l} y={y(b.hi)} width={W - PAD.l - PAD.r} height={y(b.lo) - y(b.hi)} fill={b.colour} opacity={0.08} />
            <text x={PAD.l - 8} y={(y(b.hi) + y(b.lo)) / 2 + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {b.label}
            </text>
          </g>
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        {[0, 52, 104, 156].map((w) => (
          <text key={w} x={x(w)} y={H - 12} textAnchor={w === 0 ? "start" : w === 156 ? "end" : "middle"} fontSize="11" fill={C.soft}>
            {w === 0 ? "start" : `year ${w / 52}`}
          </text>
        ))}
        <path d={path} fill="none" stroke="currentColor" strokeWidth="2" opacity={clinic ? 0.08 : 0.85} style={{ transition: "opacity 400ms" }} />
        {clinic &&
          lows.map((e, i) => (
            <g key={i}>
              <rect x={x(e.start)} y={PAD.t} width={x(e.start + e.weeks) - x(e.start)} height={H - PAD.t - PAD.b} fill={C.a} opacity={0.12} />
              <path
                d={pts
                  .filter(([t]) => t >= e.start && t <= e.start + e.weeks)
                  .map(([t, m], j) => `${j ? "L" : "M"}${x(t).toFixed(1)},${y(m).toFixed(1)}`)
                  .join(" ")}
                fill="none"
                stroke={C.a}
                strokeWidth="2.5"
              />
              <text x={x(e.start + e.weeks / 2)} y={PAD.t + 14} textAnchor="middle" fontSize="11" fill={C.a}>
                visit
              </text>
            </g>
          ))}
        {!clinic &&
          p.eps.map((e, i) => {
            const cx = x(e.start + e.weeks / 2);
            const up = e.level > 0;
            const ty = up ? y(e.level) - 10 : y(e.level) + 20;
            return (
              <text key={i} x={cx} y={ty} textAnchor="middle" fontSize="11" fontWeight={600} fill={up ? (e.level > 2 ? C.bad : C.b) : C.a}>
                {e.label}
              </text>
            );
          })}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {clinic
          ? "In the clinic view, all three look alike: low periods and nothing else. The highs only show up if someone asks about them, or a relative describes them."
          : p.note}
      </p>
    </Frame>
  );
}
