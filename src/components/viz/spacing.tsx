"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, pct } from "./shared";

const DAYS = 30;
const W = 640;
const H = 260;
const PAD = { l: 44, r: 12, t: 12, b: 34 };

// Illustrative model, not fitted to data. Memory fades exponentially at a rate set
// by its "strength". A review resets recall to 100% and raises strength; the boost
// is larger when the memory had faded more before the review (a harder retrieval).
function simulate(reviews: number[]) {
  const sorted = [...reviews].sort((a, b) => a - b);
  let strength = 1.2;
  let last = 0;
  const pts: [number, number][] = [[0, 1]];
  let next = 0;
  for (let t = 0.1; t <= DAYS + 1e-9; t += 0.1) {
    while (next < sorted.length && sorted[next] <= t) {
      const r = Math.exp(-(sorted[next] - last) / strength);
      pts.push([sorted[next], r]);
      strength *= 1.3 + 3 * (1 - r) * Math.sqrt(r);
      last = sorted[next];
      pts.push([sorted[next], 1]);
      next++;
    }
    pts.push([t, Math.exp(-(t - last) / strength)]);
  }
  return pts;
}

const PRESETS: Record<string, { label: string; reviews: number[] }> = {
  none: { label: "No review", reviews: [] },
  cram: { label: "Cram: 4 reviews on day 1", reviews: [0.2, 0.4, 0.6, 0.8] },
  spaced: { label: "Spaced: days 1, 3, 8, 18", reviews: [1, 3, 8, 18] },
};

export function SpacingSimulator() {
  const [reviews, setReviews] = useState<number[]>(PRESETS.none.reviews);
  const [preset, setPreset] = useState<string>("none");
  const pts = useMemo(() => simulate(reviews), [reviews]);
  const x = (d: number) => PAD.l + (d / DAYS) * (W - PAD.l - PAD.r);
  const y = (r: number) => PAD.t + (1 - r) * (H - PAD.t - PAD.b);
  const final = pts[pts.length - 1][1];

  function addAt(clientX: number, rect: DOMRect) {
    const day = ((clientX - rect.left) / rect.width) * W;
    const d = ((day - PAD.l) / (W - PAD.l - PAD.r)) * DAYS;
    if (d <= 0 || d >= DAYS || reviews.length >= 6) return;
    setReviews((r) => [...r, Math.round(d * 2) / 2]);
    setPreset("custom");
  }

  return (
    <Frame
      title="Try it: when should you review?"
      caption="An illustrative model, not real data. It shows the pattern the research finds: reviews spread out over time leave more in memory a month later than the same number of reviews packed together."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([k, p]) => (
          <Pill
            key={k}
            active={preset === k}
            onClick={() => {
              setReviews(p.reviews);
              setPreset(k);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full cursor-crosshair"
        role="img"
        aria-label={`Forgetting curve over 30 days with ${reviews.length} reviews. Recall on day 30 is ${pct(final)}.`}
        onClick={(e) => addAt(e.clientX, e.currentTarget.getBoundingClientRect())}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {pct(g)}
            </text>
          </g>
        ))}
        {[0, 5, 10, 15, 20, 25, 30].map((d) => (
          <text key={d} x={x(d)} y={H - 12} textAnchor={d === 30 ? "end" : d === 0 ? "start" : "middle"} fontSize="11" fill={C.soft}>
            {d === 0 ? "learned" : `day ${d}`}
          </text>
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pts.map(([d, r]) => `${x(d)},${y(r)}`).join(" ")} />
        {reviews.map((d, i) => (
          <line key={i} x1={x(d)} x2={x(d)} y1={PAD.t} y2={H - PAD.b} stroke={C.b} strokeDasharray="4 4" />
        ))}
        <circle cx={x(DAYS)} cy={y(final)} r="5" fill={C.a} />
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          Recall on day 30: <strong className="tabular-nums">{pct(final)}</strong>
          <span className="text-muted"> · {reviews.length} of 6 reviews used</span>
        </p>
        <div className="flex gap-3">
          <span className="text-muted">Click the chart to add a review.</span>
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setReviews([]);
              setPreset("none");
            }}
          >
            Clear
          </button>
        </div>
      </div>
    </Frame>
  );
}
